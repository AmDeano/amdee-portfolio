import { getTranslations } from "next-intl/server";
import { links } from "@/lib/links";

const SOCIALS = [
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "Behance", href: links.behance },
  { label: "Fiverr", href: links.fiverr },
  { label: "Upwork", href: links.upwork },
];

export async function SiteFooter() {
  const t = await getTranslations("footer");

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-site flex-wrap justify-between gap-x-6 gap-y-3 px-5 py-8 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Abdelilah Melhaoui</p>
        <nav aria-label={t("social")}>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="underline-offset-4 hover:text-foreground hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p>
          {t("built")}{" "}
          <a
            className="underline underline-offset-4 hover:text-foreground"
            href="https://github.com/AmDeano/amdee-portfolio"
          >
            {t("source")}
          </a>
        </p>
      </div>
    </footer>
  );
}
