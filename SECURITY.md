# Security

Found a vulnerability? Please report it privately, not in a public issue:

- **[Report it on GitHub](https://github.com/KrArjan/Portfolio-V2/security/advisories/new)** (preferred), or
- email krarjanwork@gmail.com with "Security" in the subject.

Include the steps to reproduce it and what someone could do with it. You'll get a reply within a few days.

Only the latest version on `main` is supported. Please don't run load tests or send bulk messages through the live contact form.

## What protects the contact form

Requests to `/api/contact` are checked in this order, cheapest first: same-origin and JSON only → 12 KB limit → honeypot → field validation → per-visitor rate limit → Cloudflare Turnstile (verified on the server, for this site and this form) → daily cap. Emails are plain text, and visitor IP addresses are only ever stored as a keyed hash that expires within a day.
