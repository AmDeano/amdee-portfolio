# amdee-portfolio

Personal portfolio and resume site of **Abdelilah Melhaoui (AmDee)**, Full Stack & DevOps engineer.

Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind CSS v4 + shadcn/ui · next-intl (en, fr).
Deploys to Vercel (primary) and, later, to an Oracle Cloud VM with Docker behind Traefik v3 (own TLS certificate).

## Local setup

```bash
# 🖥️ PC — ~/Projects/My_resume
corepack enable pnpm        # pnpm version is pinned in package.json ("packageManager")
pnpm install
cp .env.example .env.local  # optional in phase 1, every value has a safe default
pnpm dev                    # http://localhost:3000
```

## Scripts

| Script                                         | What it does                                                     |
| ---------------------------------------------- | ---------------------------------------------------------------- |
| `pnpm dev`                                     | Dev server (Turbopack)                                           |
| `pnpm build` / `pnpm start`                    | Production build / serve it                                      |
| `pnpm lint` / `pnpm format` / `pnpm typecheck` | ESLint, Prettier, `tsc --noEmit`                                 |
| `pnpm test`                                    | Vitest unit tests (`tests/unit`)                                 |
| `pnpm test:e2e`                                | Playwright against the production build (run `pnpm build` first) |

Commits follow [Conventional Commits](https://www.conventionalcommits.org) (enforced by commitlint in a Husky hook).

## Environment variables

Validated at build time by `src/lib/env.ts`. See `.env.example`.

| Name                                                                                                                                               | Phase | Exposed to browser | Purpose                                       |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ------------------ | --------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                                                                                                             | 1     | yes                | Base URL for metadata, canonical, sitemap     |
| `NEXT_PUBLIC_UMAMI_ORIGIN`                                                                                                                         | 4     | yes                | Self-hosted Umami origin, added to the CSP    |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`                                                                                                                   | 3     | yes                | Turnstile widget                              |
| `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `DATABASE_URL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `GITHUB_TOKEN` | 3     | no                 | Contact form, leads, rate limit, GitHub stats |

## Architecture

```mermaid
flowchart LR
  U[Visitor] --> CF[Cloudflare DNS]
  CF --> V[Vercel]
  CF -.phase 4.-> C[Traefik v3 on OCI VM] -.-> D[Docker: Next standalone]
  subgraph App [Next.js app]
    P[proxy.ts<br/>locale + CSP nonce] --> R[Server-rendered pages /en /fr]
    A[Route handlers<br/>/api/health, contact, cv]
  end
  V --> App
  D --> App
  A -.phase 3.-> N[(Neon Postgres)]
  A -.phase 3.-> UR[(Upstash Redis)]
  A -.phase 3.-> RS[Resend]
  R -.phase 3.-> GH[GitHub API]
```

- `src/proxy.ts`: locale routing (next-intl) and a fresh CSP nonce per request. Because of the nonce,
  every page renders per request; Cache Components / PPR are off on purpose.
- `next.config.ts`: static security headers (HSTS, nosniff, COOP, Referrer/Permissions-Policy).
- `src/i18n/`: locales. Add a language by adding it to `routing.ts` and creating `messages/<locale>.json`.

## Deploy

- Vercel: [docs/DEPLOY-VERCEL.md](docs/DEPLOY-VERCEL.md)
- Oracle Cloud: phase 4

## Security

See [SECURITY.md](SECURITY.md).
