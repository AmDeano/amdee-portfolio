import { getLocale, getTranslations } from "next-intl/server";
import { experience } from "@content/experience";
import { pick } from "@content/types";
import { Section, SectionHeader } from "@/components/site/section-header";

// Stable 7-char "commit hash" per entry (FNV-1a). Decorative, part of the git-log motif.
function shortHash(input: string) {
  let h = 0x811c9dc5;
  for (const c of input) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193);
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}

export async function ExperienceLog() {
  const [t, locale] = await Promise.all([getTranslations("home.experience"), getLocale()]);

  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHeader id="experience-title" command={t("command")} title={t("title")} />
      <ol className="mt-12 max-w-4xl">
        {experience.map((e, i) => (
          <li key={e.company} className="relative grid grid-cols-[1.5rem_1fr] gap-x-3 pb-10 last:pb-0">
            {/* graph rail: dot per commit, line to the next */}
            <span aria-hidden className="relative flex justify-center">
              <span
                className={
                  e.current
                    ? "mt-1.5 size-3 rounded-full border-2 border-signal bg-signal"
                    : "mt-1.5 size-3 rounded-full border-2 border-foreground/40 bg-background"
                }
              />
              {i < experience.length - 1 && (
                <span className="absolute top-6 -bottom-10 w-px bg-foreground/20" />
              )}
            </span>
            <div>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                <span className="text-signal-ink" aria-hidden>
                  {shortHash(e.company + e.role.en)}
                </span>
                {e.current && (
                  <span className="rounded-sm border border-pass/50 px-1.5 py-0.5 text-pass">
                    {t("head")} → {t("current")}
                  </span>
                )}
                <span className="text-muted-foreground">{pick(e.period, locale)}</span>
              </p>
              <h3 className="mt-2 text-lg font-bold">
                {pick(e.role, locale)}{" "}
                <span className="font-normal text-muted-foreground">· {e.company}</span>
              </h3>
              <p className="mt-1.5 max-w-[68ch] leading-relaxed text-muted-foreground">
                {pick(e.summary, locale)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
