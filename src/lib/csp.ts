// Content-Security-Policy builder. Pure function so it can be unit-tested.
// Third parties allowed: Cloudflare Turnstile (contact form) and, optionally, a self-hosted Umami.
// Vercel Web Analytics is served from /_vercel/insights on our own origin, so 'self' covers it.

const TURNSTILE = "https://challenges.cloudflare.com";

export function buildCsp({
  nonce,
  isDev,
  umamiOrigin,
}: {
  nonce: string;
  isDev: boolean;
  umamiOrigin?: string;
}): string {
  const extra = umamiOrigin ? ` ${umamiOrigin}` : "";

  const directives = [
    "default-src 'self'",
    // 'strict-dynamic' lets nonce'd scripts load their own deps; host list is a CSP2 fallback.
    // 'unsafe-eval' only in dev: React uses eval for error overlays.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' ${TURNSTILE}${extra}${isDev ? " 'unsafe-eval'" : ""}`,
    // Dev tools (indicator, error overlay) inject un-nonced <style> tags. A nonce makes browsers
    // ignore 'unsafe-inline', so dev drops the nonce; production stays nonce-only.
    `style-src 'self' ${isDev ? "'unsafe-inline'" : `'nonce-${nonce}'`}`,
    // style="" attributes (React/Framer Motion inline styles). Not scripts; low risk.
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    `connect-src 'self' ${TURNSTILE}${extra}`,
    `frame-src ${TURNSTILE}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ];

  return directives.join("; ");
}

export function generateNonce(): string {
  return btoa(crypto.randomUUID());
}
