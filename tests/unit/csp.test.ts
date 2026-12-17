import { describe, expect, it } from "vitest";
import { buildCsp, generateNonce } from "@/lib/csp";

const directive = (csp: string, name: string) => csp.split("; ").find((d) => d.split(" ")[0] === name);

describe("buildCsp", () => {
  it("never allows inline or eval scripts in production", () => {
    const csp = buildCsp({ nonce: "abc", isDev: false });
    const scriptSrc = directive(csp, "script-src")!;
    expect(scriptSrc).toContain("'nonce-abc'");
    expect(scriptSrc).toContain("'strict-dynamic'");
    expect(scriptSrc).not.toContain("unsafe-inline");
    expect(scriptSrc).not.toContain("unsafe-eval");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("upgrade-insecure-requests");
  });

  it("allows eval only in development", () => {
    expect(directive(buildCsp({ nonce: "abc", isDev: true }), "script-src")).toContain("'unsafe-eval'");
  });

  it("allows inline styles only in development", () => {
    expect(directive(buildCsp({ nonce: "abc", isDev: false }), "style-src")).toBe(
      "style-src 'self' 'nonce-abc'",
    );
    expect(directive(buildCsp({ nonce: "abc", isDev: true }), "style-src")).toBe(
      "style-src 'self' 'unsafe-inline'",
    );
  });

  it("adds Umami only when configured", () => {
    expect(buildCsp({ nonce: "a", isDev: false })).not.toContain("umami");
    const csp = buildCsp({ nonce: "a", isDev: false, umamiOrigin: "https://umami.example.com" });
    expect(directive(csp, "script-src")).toContain("https://umami.example.com");
    expect(directive(csp, "connect-src")).toContain("https://umami.example.com");
  });
});

describe("generateNonce", () => {
  it("is unique and base64", () => {
    const a = generateNonce();
    expect(a).not.toBe(generateNonce());
    expect(a).toMatch(/^[A-Za-z0-9+/]+=*$/);
  });
});
