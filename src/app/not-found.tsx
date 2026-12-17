import Link from "next/link";
import "./globals.css";

// Fallback for requests that never reach a locale (e.g. a matcher miss). Localized 404s
// are handled by src/app/[locale]/not-found.tsx.
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="grid min-h-dvh place-items-center p-6">
        <main className="max-w-prose">
          <h1 className="text-2xl font-semibold">404 — nothing deployed here</h1>
          <p className="mt-2 text-muted-foreground">
            This path doesn&apos;t match any page.{" "}
            <Link className="underline" href="/">
              Go to the home page
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
