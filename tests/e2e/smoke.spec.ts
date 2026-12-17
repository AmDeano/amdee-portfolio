import { expect, test, type Page } from "@playwright/test";

// Fail on any console error (catches CSP violations and hydration errors).
function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

test("home renders with strict CSP and no console errors", async ({ page }) => {
  const errors = trackErrors(page);
  const res = await page.goto("/");
  expect(page.url()).toMatch(/\/en$/);

  const csp = res!.headers()["content-security-policy"];
  expect(csp).toMatch(/script-src 'self' 'nonce-[^']+' 'strict-dynamic'/);
  expect(csp).not.toMatch(/script-src[^;]*unsafe-inline/);

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("I build, secure and ship your apps.");
  await page.waitForLoadState("networkidle");
  expect(errors).toEqual([]);
});

test("locale switch keeps the current page", async ({ page }) => {
  await page.goto("/en/about");
  await page.getByRole("link", { name: "Français" }).click();
  await expect(page).toHaveURL(/\/fr\/about$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("À propos");
});

test("theme toggle switches to dark", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en");
  await page.getByRole("button", { name: "Toggle theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("unknown pages return a localized 404", async ({ page }) => {
  const res = await page.goto("/fr/nope");
  expect(res!.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("rien de déployé");
});
