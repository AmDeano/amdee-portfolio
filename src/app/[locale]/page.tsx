import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  // Phase 1 hero stub. Full home (services, projects, timeline, CTA) lands in phase 2.
  return (
    <section className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{t("name")}</h1>
      <p className="mt-4 text-xl text-primary sm:text-2xl">{t("role")}</p>
      <p className="mt-8 flex items-baseline gap-2 font-mono text-sm">
        <span aria-hidden className="size-2 shrink-0 -translate-y-px rounded-full bg-signal" />
        {t("status")}
      </p>
      <p className="mt-1 ps-4 font-mono text-sm text-muted-foreground">{t("availability")}</p>
    </section>
  );
}
