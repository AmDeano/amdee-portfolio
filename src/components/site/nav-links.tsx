"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/projects", key: "projects" },
  { href: "/services", key: "services" },
  { href: "/about", key: "about" },
  { href: "/resume", key: "resume" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

export function NavLinks() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")} className="-mx-1.5 overflow-x-auto sm:-mx-2">
      <ul className="flex text-sm whitespace-nowrap sm:gap-1">
        {items.map(({ href, key }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={key}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-8 items-center rounded-md px-1.5 text-muted-foreground transition-colors hover:text-foreground sm:px-2",
                  active && "text-foreground underline decoration-signal decoration-2 underline-offset-[6px]",
                )}
              >
                {t(key)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
