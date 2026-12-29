import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";
const CAPTCHA = "https://challenges.cloudflare.com";

// Pages are prerendered, so a per-request nonce isn't possible and Next's own inline
// scripts need 'unsafe-inline'. Everything else is locked to this origin and Turnstile.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${CAPTCHA}${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  `frame-src ${CAPTCHA}`,
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // changes with the logo file, so returning visitors get new logos straight away
  env: { LOGOS: createHash("md5").update(readFileSync("public/stack.svg")).digest("hex").slice(0, 8) },
  // opt-in source maps for profiling builds: PROFILE_MAPS=1 npm run build
  productionBrowserSourceMaps: process.env.PROFILE_MAPS === "1",
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: csp },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
      ],
    },
    {
      // unhashed files: reuse for a day, then refresh in the background
      source: "/:file(avatar.jpg|stack.svg)",
      headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
    },
  ],
};

export default nextConfig;
