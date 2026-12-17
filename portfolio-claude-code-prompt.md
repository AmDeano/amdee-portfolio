# Prompt for Claude Code — AmDee personal portfolio / resume website

> Paste everything below the line into Claude Code, run from an empty folder (e.g. `~/projects/amdee-portfolio`).
> Fill the `TODO:` values first (or let Claude Code ask you for them).

---

## Role & goal

You are a senior full-stack + DevOps engineer. Build my **personal portfolio / resume website** — production-grade, secure, fast, and designed to **win freelance clients** (Fiverr, Upwork, direct) and **impress recruiters** (DevOps / Full Stack roles in Morocco, France, Germany, remote).

It must deploy to **two targets from the same codebase**:

1. **Vercel** (primary, now) — Git integration, preview deployments per PR.
2. **Oracle Cloud (OCI) Always Free VM** (later) — Docker container behind **Traefik v3** with my own **TLS certificate**, deployed by GitHub Actions.

**Do not use Caddy anywhere in this project.** The reverse proxy is Traefik.

Work in phases (see bottom). Before writing code, read this whole prompt, then show me a short plan + the folder tree and wait for my OK.

## About me (content source)

- **Name:** Abdelilah Melhaoui — goes by **AmDee**
- **Title:** DevOps / DevSecOps Engineer & Full Stack Developer — Bac+5 Software Engineering, EHEI Oujda (2026)
- **Current position:** **DevOps / DevSecOps Engineer at TYTHON** (Casablanca) — GitLab CI/CD pipelines with merge-request gates, SonarQube, GitLab Container Registry, Dockerfiles + dev/test/prod Docker Compose, deployment on Proxmox VMs behind a reverse proxy, K3s pilot. Show it first in the experience timeline as "Present", and use it as the main credibility signal for the DevOps services. Describe only my role and the tools — no internal names, IPs, client data or architecture details.
- **Location:** Casablanca, Morocco — open to remote / relocation (France, Germany)
- **Languages:** Arabic (native), French (DELF B2), English (fluent), German (Goethe B1, B2 level)
- **Experience:** DevOps/DevSecOps Engineer at TYTHON (current); ~5 years freelance Full Stack (Shopify, WordPress/WooCommerce, brand design); DevOps/DevSecOps internship at i-gouvernancia (Cyber Range on OpenStack); Python/Django REST internship at AGH Data Holding; PFE at RS Moto (Inventra SaaS)
- **Freelance note:** I freelance alongside my job — the site must present freelance work as "available for selected projects", never as competing with or representing TYTHON
- **Links:** GitHub `AmDeano` · LinkedIn `abdelilah-melhaoui` · Behance `AmDee` · Fiverr `TODO: profile URL` · Upwork `TODO: profile URL`
- **Contact email:** `TODO`
- **Domain:** `TODO` (until bought, use the Vercel `*.vercel.app` URL)

### Services to sell (Services section + one landing block each, each with a CTA to Fiverr / Upwork / contact form)

1. Claude Code / MCP setup for dev teams
2. Self-hosted n8n AI automations
3. Fixing & deploying vibe-coded apps (audit → fix → deploy)
4. Docker + CI/CD pipelines (GitHub Actions, GitLab CI, Jenkins), SonarQube, Trivy
5. Shopify / WordPress AI SEO (GEO)
6. Full Stack web apps (Spring Boot / Angular, Next.js / React, Django)

### Projects (case studies) — verify each one by reading its repo / README before writing copy

My GitHub is `AmDeano`. Read the repos (use `gh` if available) and write **honest** case studies: problem → my role → stack → architecture → results. Never invent metrics; put `TODO` where a number is needed.

| Project                                                                                                                                                         | Repo                                                    | Visibility | Notes                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ---------- | ----------------------------------------------------------------------------------------- |
| **Doclock** — doctor/dentist booking platform (web + mobile), live                                                                                              | `AmDeano/doclock`                                       | private    | Show screenshots + live link, **no code link**                                            |
| **Inventra** — multi-tenant SaaS inventory (4 Spring Boot microservices + Gateway, Angular 18 + NgRx, PostgreSQL, invoices/PDF, barcode scanner)                | `AmDeano/System_gestion_stock` (confirmed)              | private    | No code link                                                                              |
| **Cyber Range** (internship) — OpenStack, Keycloak, Jenkins 10-stage pipeline, SonarQube/Trivy/Harbor, Terraform+Ansible, k3s+ArgoCD, Wazuh, Prometheus/Grafana | `AmDeano/cyber`                                         | private    | Company work: describe my part only (SOC/SIEM + PNetLab integration), no internal details |
| **TYTHON — DevOps/DevSecOps (current job)**                                                                                                                     | no public repo                                          | —          | Experience entry, not a code case study; generic description only                         |
| **DevOps technical test** — CI/CD, Docker, Proxmox deploy, monitoring                                                                                           | `AmDeano/tython-devops-test`                            | public     | Link code                                                                                 |
| **Hospital Management System** (2024)                                                                                                                           | `AmDeano/hospital-management-system`                    | public     |                                                                                           |
| **Trading bot / platform** (2025, AI/ML)                                                                                                                        | `AmDeano/Trading-bot`                                   | public     |                                                                                           |
| **CRM** (Hahn internship test)                                                                                                                                  | `AmDeano/CRM`, `hahn-crm-internship-2026(-frontend)`    | public     |                                                                                           |
| **Ramadan Halal AI API** — Django REST, 58 endpoints, Celery                                                                                                    | no repo listed — ask me                                 | —          |                                                                                           |
| Team projects (IoT DHT, EHEI Connect)                                                                                                                           | `IlyasDev-Quest/iot-dht-*`, `Ossama-Saidi/ehei-connect` | public     | Label as "team project — contributor"                                                     |

Skip `octicode`, `comp`, `2025-ehei-repositoy`, `Web-Tech`, `Sessions-cockies` unless I say otherwise.

## Stack (use exactly this unless you have a strong reason — then ask)

**Frontend**

- **Next.js 16 (App Router, `proxy.ts`) + React 19 + TypeScript (strict)**, pnpm
- **Tailwind CSS v4 + shadcn/ui**, `lucide-react` icons, **Framer Motion** (respect `prefers-reduced-motion`)
- **next-intl** for i18n: **English (default) + French** (structure ready for German/Arabic-RTL later)
- Content as **MDX / typed content files** in `content/` (projects, services, experience) — no CMS
- Light + dark theme (`next-themes`), fully responsive, WCAG 2.2 AA
- Load the `frontend-design` skill if available: I want a distinctive, non-template look (developer/DevOps feel, e.g. subtle terminal motifs), not a generic SaaS landing page

**Backend (inside Next.js — no separate server)**

- **Route Handlers / Server Actions** only for: contact form, CV download tracking, GitHub stats
- **Zod** validation on every input; env vars validated at boot with **`@t3-oss/env-nextjs`**
- **Contact form:** Zod + honeypot field + **Cloudflare Turnstile** (server-side verification) + **rate limiting with Upstash Redis** (`@upstash/ratelimit`, works on Vercel and OCI) → email via **Resend**
- **Leads storage (for prospecting):** **Neon Postgres (free) + Drizzle ORM**, table `leads` (name, email, company, budget range, service, message, source/UTM, created_at). Same DB works from Vercel and OCI.
- **GitHub data:** server-side fetch with a **fine-grained, read-only, public-repos-only token**, cached with ISR (`revalidate: 3600`); only repos on an **allowlist** in config are ever shown
- No auth, no admin panel in v1 (smaller attack surface). I read leads in Neon console / email.

**SEO & conversion**

- Metadata API, `sitemap.ts`, `robots.ts`, canonical + hreflang (en/fr), dynamic **OG images** (`next/og`)
- **JSON-LD**: `Person` + `ProfessionalService` + `CreativeWork` per project
- UTM-aware CTAs ("Hire me on Fiverr", "Hire me on Upwork", "Book a call" → `TODO: Cal.com link`)
- Downloadable CV PDFs (EN + FR) from `public/cv/`
- Analytics: **Vercel Web Analytics** on Vercel; self-hosted **Umami** on OCI later (cookieless → no cookie banner)
- Targets: Lighthouse ≥ 95 on all 4 categories, LCP < 2.0 s, no layout shift

**Security (non-negotiable)**

- Strict **Content-Security-Policy with nonces** set in `proxy.ts` (relax `style-src` in development only so Next.js dev tools render; production stays strict) (allow only self, Turnstile, Vercel analytics/Umami); no `unsafe-inline` scripts
- Headers: HSTS (preload-ready), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera/mic/geo off), `frame-ancestors 'none'`, `Cross-Origin-Opener-Policy: same-origin`
- No secret ever reaches the client (`NEXT_PUBLIC_` only for Turnstile site key); `.env.example` documented, `.env*` git-ignored
- Contact form: escape/strip HTML in emails, max lengths, reject URLs-only spam, generic error messages (no stack traces)
- `server-only` imports for DB/email/GitHub modules
- Dependencies: pnpm lockfile, `pnpm audit` in CI, **Dependabot** (npm + GitHub Actions + Docker), **CodeQL**, **gitleaks** secret scan, pin GitHub Actions by SHA
- Docker image: multi-stage, `output: 'standalone'`, **distroless or node:alpine non-root user**, read-only filesystem, `HEALTHCHECK`, scanned with **Trivy** in CI (fail on HIGH/CRITICAL)
- Add `SECURITY.md` and a `security.txt` at `/.well-known/security.txt`

**Infra**

- **Vercel:** Git integration, env vars per environment, preview deploys on PRs, production on `main`
- **OCI (phase 4):** Ampere A1 (arm64) Ubuntu VM → Docker + Docker Compose → **Traefik v3** → app container. Image built **multi-arch (amd64 + arm64)** in GitHub Actions, pushed to **GHCR**, deployed via SSH action (`docker compose pull && up -d`) only after CI passes on `main`
- **Traefik setup (security first):**
  - Entrypoints `web` (:80, permanent redirect to HTTPS only) and `websecure` (:443). Only Traefik publishes ports; the app container has no published ports and sits on an internal Docker network.
  - **TLS with my own certificate** via the file provider: `traefik/dynamic/tls.yml` loads `/certs/fullchain.pem` + `/certs/privkey.pem` (mounted **read-only**, `chmod 600`, owned by root, **never committed** — `.gitignore` + gitleaks). Default certificate set, `sniStrict: true`, TLS options `minVersion: VersionTLS12` (prefer 1.3), modern cipher suites only, `curvePreferences` X25519/P-256.
  - If Cloudflare proxy is on: use a **Cloudflare Origin CA certificate**, SSL mode **Full (strict)**, and configure `forwardedHeaders.trustedIPs` with Cloudflare IP ranges so real client IPs reach logs/rate limits. Keep a commented ACME (Let's Encrypt DNS-01 via Cloudflare) alternative in the config, disabled.
  - Docker provider with `exposedByDefault: false`; routers/services defined by labels on the app only. Docker socket **not mounted into Traefik directly** — go through `tecnativa/docker-socket-proxy` (read-only, CONTAINERS=1 only) on a separate internal network.
  - Middlewares: HTTPS redirect, `rateLimit` (global safety net; app-level Upstash limit stays), HSTS + `X-Content-Type-Options` as defense in depth (the app keeps the CSP — don't set it twice).
  - **Dashboard and API disabled** in production (if enabled for debugging: bound to localhost only, reached via SSH tunnel, basic auth with hashed password).
  - Access logs in JSON, Docker log rotation, Traefik container runs read-only with `no-new-privileges`.
  - **Certificate expiry check:** GitHub Actions weekly cron (or script) using `openssl s_client` that fails/notifies 30 days before expiry, plus a documented renewal procedure.
- VM hardening script/doc: SSH key-only, no root login, non-default user, **UFW** (22 from my IP only, 80 and 443 for Traefik), OCI Security List matching, **fail2ban**, `unattended-upgrades`, Docker log rotation
- **Cloudflare** DNS (proxy on) in front of both; plan: `domain.tld` → Vercel, `oci.domain.tld` (or failover) → OCI
- Uptime check: GitHub Actions cron or UptimeRobot hitting `/api/health`

**Quality**

- ESLint + Prettier, `tsc --noEmit`, **Vitest** (unit: validation, rate limit, content loaders), **Playwright** (e2e: home, project page, contact form happy path + spam rejection, locale switch), **Lighthouse CI**
- Husky + lint-staged, conventional commits
- GitHub Actions CI: lint → typecheck → test → build → e2e → Trivy (Docker) on every PR

## Pages

`/` (hero + value prop, services, featured projects, tech stack, experience timeline, testimonials placeholder, CTA) · `/projects` + `/projects/[slug]` · `/services` + `/services/[slug]` (landing pages for prospecting, each with FAQ + JSON-LD) · `/about` (story, languages, certifications) · `/resume` (web CV + PDF download) · `/contact` · `/blog` (MDX, ready but empty) · custom 404. All under `/[locale]`.

## Deliverables & docs

- `README.md`: local setup, env vars table, scripts, architecture diagram (Mermaid)
- `docs/DEPLOY-VERCEL.md` and `docs/DEPLOY-OCI.md`
- **In every deploy guide, label each command block with WHERE it runs (my PC / OCI VM / GitHub Actions) and WHICH folder** — e.g. `# 🖥️ PC — ~/projects/amdee-portfolio` or `# ☁️ OCI VM — /opt/portfolio`
- `docker-compose.yml` (traefik, socket-proxy, app) + `traefik/traefik.yml` (static) + `traefik/dynamic/tls.yml` + `traefik/dynamic/middlewares.yml` + `scripts/harden-vm.sh` (idempotent, commented) + `scripts/check-cert-expiry.sh`
- `docs/DEPLOY-OCI.md` must include: where to place the certificate files on the VM (`/opt/portfolio/certs`), permissions, how to replace/renew the certificate and reload Traefik without downtime, and how to verify TLS (`openssl s_client`, SSL Labs grade A+ target)

## Phases (stop after each one, summarise, and wait for my OK)

1. **Scaffold** — repo, tooling, CI, security headers/CSP, i18n, theme, empty pages. Deploy to Vercel preview.
2. **Content** — read my GitHub repos, draft all copy (EN then FR), case studies, services. Show me drafts with `TODO`s before building pages.
3. **Features** — contact form (Turnstile + rate limit + Resend + Neon), GitHub stats, OG images, JSON-LD, sitemap, analytics. Tests + Lighthouse ≥ 95.
4. **OCI** — Dockerfile, compose, Traefik + TLS certificate, GHCR multi-arch build, SSH deploy workflow, cert-expiry check, VM hardening script and guide.

Rules: never commit secrets; never fabricate clients, testimonials, numbers or certifications; ask me when information is missing.
