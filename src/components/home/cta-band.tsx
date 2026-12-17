import { getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { links } from "@/lib/links";
import { cn } from "@/lib/utils";

export async function CtaBand() {
  const t = await getTranslations("home");
  return (
    <section aria-labelledby="cta-title" className="bg-foreground text-background">
      <div className="mx-auto grid max-w-site gap-8 px-5 py-20 sm:py-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2 id="cta-title" className="text-display font-extrabold tracking-[-0.015em]">
            {t("cta.title")}
          </h2>
          <p className="mt-4 max-w-[58ch] text-lg leading-relaxed opacity-80">{t("cta.body")}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <a href={links.fiverr} className={buttonVariants({ size: "xl" })}>
            {t("hire")}
          </a>
          <a
            href={links.upwork}
            className={cn(
              buttonVariants({ variant: "secondary", size: "xl" }),
              "border-background/60 text-background hover:bg-background hover:text-foreground",
            )}
          >
            {t("cta.upwork")}
          </a>
        </div>
      </div>
    </section>
  );
}
