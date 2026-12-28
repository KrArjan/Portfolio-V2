import { createHmac } from "node:crypto";
import { LIMITS, validate } from "@/lib/contact";
import { limited } from "@/lib/ratelimit";

/**
 * Contact form endpoint. Cheap checks run first, so junk never reaches the paid-for steps:
 * origin → size → honeypot → fields → rate limit → Turnstile → daily cap → email.
 */
const reply = (status: number, body: object, headers?: HeadersInit) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const tooMany = (wait: number) => reply(429, { error: "rate_limited", retryAfter: wait }, { "Retry-After": String(wait) });

export async function POST(req: Request) {
  const { RESEND_API_KEY, TURNSTILE_SECRET_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  // refuses to run half-configured: without Turnstile this would be an open mail relay to your inbox
  if (!RESEND_API_KEY || !TURNSTILE_SECRET_KEY || !CONTACT_TO) return reply(503, { error: "unconfigured" });

  // only this site's own pages may post here
  const host = req.headers.get("host");
  const origin = req.headers.get("origin");
  let sameSite = false;
  try {
    sameSite = !!origin && new URL(origin).host === host;
  } catch {}
  if (!sameSite || !req.headers.get("content-type")?.startsWith("application/json")) return reply(403, { error: "forbidden" });

  if (Number(req.headers.get("content-length") ?? 0) > LIMITS.body) return reply(413, { error: "too_large" });
  let input: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > LIMITS.body) return reply(413, { error: "too_large" });
    input = JSON.parse(raw);
    if (!input || typeof input !== "object" || Array.isArray(input)) throw 0;
  } catch {
    return reply(400, { error: "bad_request" });
  }

  // honeypot: people never see this field. Answer normally so bots learn nothing
  if (input.website) return reply(200, { ok: true });

  const { data, errors } = validate(input);
  if (errors) return reply(422, { error: "invalid", fields: errors });

  // x-real-ip is set by the host (Vercel overwrites whatever a client sends). Only a keyed hash is stored
  const ip = req.headers.get("x-real-ip") ?? "local";
  const who = createHmac("sha256", TURNSTILE_SECRET_KEY).update(ip).digest("base64url").slice(0, 22);
  const wait = await limited([
    { key: `contact:10m:${who}`, max: 5, seconds: 600 },
    { key: `contact:day:${who}`, max: 12, seconds: 86_400 },
  ]);
  if (wait) return tooMany(wait);

  const token = typeof input.token === "string" ? input.token : "";
  if (!token || token.length > 2048 || !(await human(token, TURNSTILE_SECRET_KEY, ip, host))) return reply(403, { error: "captcha" });

  // everyone together, to stay inside the free email quota. Counted only for verified people,
  // so a bot can't use it up and lock real visitors out
  const full = await limited([{ key: "contact:day:all", max: 80, seconds: 86_400 }]);
  if (full) return tooMany(full);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
        // the same verified submission can never be delivered twice
        "Idempotency-Key": createHmac("sha256", TURNSTILE_SECRET_KEY).update(token).digest("hex"),
      },
      body: JSON.stringify({
        from: CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [CONTACT_TO],
        reply_to: data.email,
        subject: `Portfolio: ${data.name}`,
        // plain text only, so nothing a visitor types can run or hide in the email
        text: `${data.message}\n\n—\nFrom: ${data.name}\nEmail: ${data.email}\nSent from ${host}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`resend ${res.status}`);
  } catch (e) {
    console.error("contact email failed:", (e as Error).message);
    return reply(502, { error: "send_failed" });
  }
  return reply(200, { ok: true });
}

async function human(token: string, secret: string, ip: string, host: string | null) {
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token, ...(ip === "local" ? {} : { remoteip: ip }) }),
      signal: AbortSignal.timeout(6000),
    });
    const r = (await res.json()) as { success?: boolean; hostname?: string; action?: string };
    if (!r.success) return false;
    // Cloudflare's public test keys answer with fixed values, and only count outside production
    if (/^[123]x0+A+$/.test(secret)) return process.env.VERCEL_ENV !== "production";
    // a token solved on another site, or for another form, is not valid here
    return r.action === "contact" && r.hostname === host?.split(":")[0];
  } catch (e) {
    console.error("turnstile check failed:", (e as Error).message);
    return false;
  }
}
