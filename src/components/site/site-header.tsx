import { Link } from "@/i18n/navigation";
import { CommandPalette } from "./command-palette";
import { LocaleSwitcher } from "./locale-switcher";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-site flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
        {/* Shell-prompt wordmark: the one terminal motif in the chrome. */}
        <Link href="/" className="font-mono text-sm font-medium">
          <span className="text-signal-ink">amdee</span>
          <span className="text-muted-foreground">@casa:~$</span>
          <span
            aria-hidden
            className="ms-1 inline-block h-4 w-2 translate-y-0.5 bg-signal motion-safe:animate-pulse"
          />
        </Link>
        <div className="order-last w-full sm:order-none sm:w-auto sm:flex-1">
          <NavLinks />
        </div>
        <div className="ms-auto flex items-center gap-1 sm:ms-0">
          <CommandPalette />
          <LocaleSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
