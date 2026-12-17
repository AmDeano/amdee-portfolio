import { Bot, GitBranch, Layers, Search, Workflow, Wrench } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { services, type Service } from "@content/services";
import { pick } from "@content/types";
import { Section, SectionHeader } from "@/components/site/section-header";
import { Badge } from "@/components/ui/badge";
import { links } from "@/lib/links";
import { cn } from "@/lib/utils";

const ICONS: Record<Service["icon"], typeof Bot> = {
  pipeline: GitBranch,
  bot: Bot,
  workflow: Workflow,
  wrench: Wrench,
  search: Search,
  layers: Layers,
};

const linkClass = "underline decoration-signal underline-offset-4 hover:text-foreground";

export async function ServicesGrid() {
  const [t, locale] = await Promise.all([getTranslations("home.services"), getLocale()]);

  return (
    <Section id="services" labelledBy="services-title">
      <SectionHeader id="services-title" command={t("command")} title={t("title")} lede={t("lede")} />
      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => {
          const Icon = ICONS[s.icon];
          const title = pick(s.title, locale);
          return (
            <li
              key={s.slug}
              className={cn("flex lift flex-col rounded-lg border bg-card p-6", s.wide && "lg:col-span-2")}
            >
              <Icon aria-hidden className="size-5 text-signal-ink" />
              <h3 className="mt-5 text-xl font-bold [font-stretch:112%]">{title}</h3>
              <p className="mt-2 max-w-[56ch] leading-relaxed text-muted-foreground">
                {pick(s.outcome, locale)}
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {s.stack.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
              <p className="mt-auto flex flex-wrap gap-x-4 pt-6 text-sm font-medium">
                <span className="text-muted-foreground">{t("hire")}:</span>
                <a href={links.fiverr} className={linkClass} aria-label={`${title}, Fiverr`}>
                  Fiverr
                </a>
                <a href={links.upwork} className={linkClass} aria-label={`${title}, Upwork`}>
                  Upwork
                </a>
              </p>
            </li>
          );
        })}
        <li className="flex flex-col justify-between rounded-lg border border-dashed border-foreground/25 p-6">
          <div>
            <h3 className="text-xl font-bold [font-stretch:112%]">{t("other")}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{t("otherBody")}</p>
          </div>
          <a href={links.fiverr} className={cn(linkClass, "mt-6 self-start text-sm font-medium")}>
            {t("ask")}
          </a>
        </li>
      </ul>
    </Section>
  );
}
