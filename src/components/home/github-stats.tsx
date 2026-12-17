import { getFormatter, getTranslations } from "next-intl/server";
import { githubSnapshot as gh } from "@content/github-snapshot";
import { Section, SectionHeader } from "@/components/site/section-header";
import { TerminalFrame } from "@/components/site/terminal-frame";
import { links } from "@/lib/links";

export async function GithubStats() {
  const [t, format] = await Promise.all([getTranslations("home.github"), getFormatter()]);
  const max = Math.max(...gh.languages.map((l) => l.repos));

  return (
    <Section id="github" labelledBy="github-title">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeader id="github-title" command={t("command")} title={t("title")} />
          <p className="mt-6 text-sm text-muted-foreground">{t("snapshot")}</p>
          <a
            href={links.github}
            className="mt-4 inline-block text-sm font-medium underline decoration-signal underline-offset-4"
          >
            {t("profile")}
          </a>
        </div>
        <TerminalFrame command="gh api users/AmDeano --jq '.public_repos'" className="lg:col-span-8">
          <div className="grid gap-8 p-5 sm:grid-cols-[auto_1fr] sm:gap-10 sm:p-6">
            <p className="flex flex-col">
              <span className="text-5xl font-bold text-foreground">{gh.publicRepos}</span>
              <span className="mt-1 text-muted-foreground">{t("repos")}</span>
            </p>
            <div>
              <h3 className="text-muted-foreground">{t("languages")}</h3>
              <ul className="mt-3 grid gap-1.5">
                {gh.languages.map((l) => (
                  <li key={l.name} className="grid grid-cols-[9rem_1fr_1.5rem] items-center gap-3">
                    <span className="truncate">{l.name}</span>
                    <span aria-hidden className="h-1.5 rounded-full bg-foreground/10">
                      <span
                        className="block h-full rounded-full bg-signal"
                        style={{ width: `${(l.repos / max) * 100}%` }}
                      />
                    </span>
                    <span className="text-end text-muted-foreground">{l.repos}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:col-span-2">
              <h3 className="text-muted-foreground">{t("recent")}</h3>
              <ul className="mt-3 grid gap-1.5">
                {gh.recent.map((r) => (
                  <li key={r.repo} className="flex justify-between gap-4">
                    <span className="truncate text-foreground">{r.repo}</span>
                    <time dateTime={r.pushedAt} className="shrink-0 text-muted-foreground">
                      {format.dateTime(new Date(r.pushedAt), { dateStyle: "medium" })}
                    </time>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </TerminalFrame>
      </div>
    </Section>
  );
}
