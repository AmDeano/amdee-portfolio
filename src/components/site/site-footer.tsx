import { getTranslations } from "next-intl/server";

export async function SiteFooter() {
  const t = await getTranslations("footer");

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-site flex-wrap justify-between gap-2 px-5 py-6 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Abdelilah Melhaoui</p>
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
