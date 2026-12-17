import { getTranslations, setRequestLocale } from "next-intl/server";
import { CtaBand } from "@/components/home/cta-band";
import { ExperienceLog } from "@/components/home/experience-log";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { GithubStats } from "@/components/home/github-stats";
import { ServicesGrid } from "@/components/home/services-grid";
import { TrustStrip } from "@/components/home/trust-strip";
import { PipelineCard } from "@/components/site/pipeline-card";
import { buttonVariants } from "@/components/ui/button";
import { links } from "@/lib/links";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <>
      <section className="relative isolate border-b">
        <div aria-hidden className="absolute inset-0 -z-10 hero-grid" />
        <div className="mx-auto grid max-w-site grid-cols-1 gap-x-8 gap-y-14 px-5 pt-14 pb-20 sm:pt-20 lg:grid-cols-12 lg:items-center lg:pt-24 lg:pb-28">
          <div className="lg:col-span-7">
            <h1 className="text-hero font-extrabold tracking-[-0.02em] [font-stretch:125%]">{t("title")}</h1>

            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">
              {t.rich("lede", {
                name: (c) => <strong className="font-semibold text-foreground">{c}</strong>,
              })}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={links.fiverr} className={buttonVariants({ size: "xl" })}>
                {t("hire")}
              </a>
              <a href="#work" className={buttonVariants({ variant: "secondary", size: "xl" })}>
                {t("work")}
              </a>
            </div>
            <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2 text-foreground">
                <span aria-hidden className="relative flex size-2">
                  <span className="absolute inset-0 rounded-full bg-pass motion-safe:animate-ping motion-safe:[animation-iteration-count:3]" />
                  <span className="relative size-2 rounded-full bg-pass" />
                </span>
                {t("available")}
              </span>
              <a
                href={links.upwork}
                className="underline decoration-signal underline-offset-4 hover:text-foreground"
              >
                {t("upwork")}
              </a>
            </p>
          </div>

          <PipelineCard className="lg:col-span-5" />
        </div>
      </section>
      <TrustStrip />
      <ServicesGrid />
      <FeaturedProjects />
      <ExperienceLog />
      <GithubStats />
      <CtaBand />
    </>
  );
}
