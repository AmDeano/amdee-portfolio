# Security policy

## Reporting a vulnerability

Please **do not open a public issue**. Report privately through
[GitHub Security Advisories](https://github.com/AmDeano/amdee-portfolio/security/advisories/new).
<!-- TODO: add contact email once decided -->

You can expect an acknowledgement within 72 hours. Once a fix ships, I'm happy to credit you.

## Scope

The site at the production domain and this repository. Out of scope: third-party services
(Vercel, Cloudflare, Resend, Neon, Upstash), denial of service, and reports from automated scanners
without a demonstrated impact.

## What is in place

- Strict, nonce-based Content-Security-Policy (no inline or eval scripts in production), set per request in `src/proxy.ts`.
- HSTS, `nosniff`, `frame-ancestors 'none'`, COOP, Referrer-Policy and Permissions-Policy headers.
- Secrets only on the server; env vars validated at build time (`src/lib/env.ts`).
- CI: dependency audit, CodeQL, gitleaks secret scanning, Dependabot, all Actions pinned by commit SHA.
