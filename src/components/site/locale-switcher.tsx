"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LocaleSwitcher() {
  const t = useTranslations("locale");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <ul aria-label={t("label")} className="flex font-mono text-sm">
      {routing.locales.map((locale) => (
        <li key={locale}>
          <Link
            href={pathname}
            locale={locale}
            hrefLang={locale}
            lang={locale}
            aria-label={t(locale)}
            aria-current={locale === current ? "true" : undefined}
            className={cn(
              "inline-flex size-8 items-center justify-center rounded-md text-muted-foreground uppercase hover:text-foreground",
              locale === current && "text-foreground",
            )}
          >
            {locale}
          </Link>
        </li>
      ))}
    </ul>
  );
}
