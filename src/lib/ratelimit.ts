/**
 * Fixed-window rate limits. Counts live in Upstash Redis when it is configured, which every
 * server instance shares. Without it they live in this instance's memory: still useful
 * against a simple flood, but each instance counts on its own.
 */
type Rule = { key: string; max: number; seconds: number };

const memory = new Map<string, { n: number; until: number }>();

export function hitMemory({ key, max, seconds }: Rule, now = Date.now()) {
  if (memory.size > 5000) for (const [k, v] of memory) if (v.until <= now) memory.delete(k);
  const cur = memory.get(key);
  const entry = cur && cur.until > now ? cur : { n: 0, until: now + seconds * 1000 };
  entry.n++;
  memory.set(key, entry);
  return { ok: entry.n <= max, retryAfter: Math.ceil((entry.until - now) / 1000) };
}

async function hitRedis(rules: Rule[], url: string, token: string) {
  const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(rules.flatMap((r) => [["INCR", r.key], ["EXPIRE", r.key, r.seconds, "NX"], ["TTL", r.key]])),
    signal: AbortSignal.timeout(2500),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`redis ${res.status}`);
  const out = (await res.json()) as { result?: number; error?: string }[];
  return rules.map((r, i) => {
    const n = out[i * 3]?.result;
    if (typeof n !== "number") throw new Error("redis reply");
    return { ok: n <= r.max, retryAfter: Math.max(1, out[i * 3 + 2]?.result ?? r.seconds) };
  });
}

/** Counts a hit against every rule; returns seconds to wait if any is over its limit */
export async function limited(rules: Rule[]): Promise<number | null> {
  // the second pair of names is what Vercel's Upstash integration creates
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  let hits;
  try {
    hits = url && token ? await hitRedis(rules, url, token) : rules.map((r) => hitMemory(r));
  } catch (e) {
    console.error("rate limit store unavailable, using memory:", (e as Error).message);
    hits = rules.map((r) => hitMemory(r));
  }
  const over = hits.filter((h) => !h.ok);
  return over.length ? Math.max(...over.map((h) => h.retryAfter)) : null;
}
