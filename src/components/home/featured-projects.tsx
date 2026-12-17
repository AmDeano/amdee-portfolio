import { ArrowUpRight, Lock } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { featuredProjects, type Project } from "@content/projects";
import { pick } from "@content/types";
import { Section, SectionHeader } from "@/components/site/section-header";
import { Badge } from "@/components/ui/badge";

/** Architecture as stacked tiers joined by a spine; text is exposed once via the figure label. */
function Diagram({ project, label }: { project: Project; label: string }) {
  return (
    <figure
      role="img"
      aria-label={`${label}: ${project.diagram.map((row) => row.join(", ")).join(" → ")}`}
      className="flex h-full flex-col justify-center overflow-x-auto rounded-md border bg-background p-5 font-mono text-[0.6875rem]"
    >
      {project.diagram.map((row, i) => (
        <div key={i} aria-hidden>
          {i > 0 && <div className="mx-auto h-4 w-px bg-foreground/25" />}
          <div className="mx-auto flex w-max justify-center gap-1.5">
            {row.map((box) => (
              <span
                key={box}
                className={
                  i === 0
                    ? "rounded-sm border border-signal-ink/60 px-2 py-1.5 text-foreground"
                    : "rounded-sm border border-foreground/20 bg-card px-2 py-1.5 text-muted-foreground"
                }
              >
                {box}
              </span>
            ))}
          </div>
        </div>
      ))}
    </figure>
  );
}

export async function FeaturedProjects() {
  const [t, locale] = await Promise.all([getTranslations("home.projects"), getLocale()]);

  return (
    <Section id="work" labelledBy="work-title">
      <SectionHeader id="work-title" command={t("command")} title={t("title")} lede={t("lede")} />
      <ul className="mt-12 grid gap-6">
        {featuredProjects.map((p) => (
          <li
            key={p.slug}
            className="grid lift gap-6 rounded-lg border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-muted-foreground">{pick(p.kind, locale)}</p>
                {p.code ? (
                  <a
                    href={p.code}
                    className="inline-flex items-center gap-1 text-sm font-medium underline decoration-signal underline-offset-4"
                    aria-label={`${t("code")}: ${p.name}`}
                  >
                    {t("code")}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                ) : (
                  <Badge className="gap-1">
                    <Lock aria-hidden className="size-3" />
                    {t("private")}
                  </Badge>
                )}
              </div>
              <h3 className="mt-3 text-[1.75rem] leading-tight font-extrabold [font-stretch:118%]">
                {p.name}
              </h3>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-semibold">{t("problem")}</dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">{pick(p.problem, locale)}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold">{t("result")}</dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">{pick(p.result, locale)}</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {p.stack.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <Diagram project={p} label={t("architecture", { name: p.name })} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
