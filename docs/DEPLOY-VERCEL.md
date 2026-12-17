# Deploy to Vercel

Production deploys from `main`. Every pull request gets a preview URL.

## 1. Import the repository (once)

In the browser:

1. Go to <https://vercel.com/new> and import `AmDeano/amdee-portfolio`.
2. Framework preset: **Next.js** (auto-detected). Leave build and install commands at their defaults.
   Vercel reads the pnpm version from `packageManager` in `package.json`.
3. Settings → **Node.js Version**: `24.x`.
4. Deploy.

## 2. Environment variables

Settings → Environment Variables. Set each one per environment.

| Name                   | Production                                                                   | Preview                                                       | Development             |
| ---------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------- | ----------------------- |
| `NEXT_PUBLIC_SITE_URL` | `https://TODO-domain` (or the `*.vercel.app` URL until the domain is bought) | leave empty (defaults to localhost; previews are not indexed) | `http://localhost:3000` |

Phase 3 adds the server secrets (Turnstile, Resend, Neon, Upstash, GitHub). Never prefix a secret with `NEXT_PUBLIC_`.

## 3. Pull env vars locally (optional)

```bash
# 🖥️ PC — ~/Projects/My_resume
pnpm dlx vercel link
pnpm dlx vercel env pull .env.local   # .env* is git-ignored
```

## 4. Check a deployment

```bash
# 🖥️ PC — any folder
curl -sI https://<deployment-url>/en | grep -i -E "content-security-policy|strict-transport"
curl -s https://<deployment-url>/api/health    # {"status":"ok"}
```

## 5. Custom domain (later)

Settings → Domains → add the domain. In Cloudflare DNS, follow the record Vercel shows
(CNAME `cname.vercel-dns.com`). Then update `NEXT_PUBLIC_SITE_URL` and the `Canonical:` line in
`public/.well-known/security.txt`.
