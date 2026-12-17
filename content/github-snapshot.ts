// Placeholder until phase 3 (server-side fetch with ISR). Real values from
// `gh repo list AmDeano --visibility public` on 2026-12-17, own repos only (forks excluded).
// Recent activity lists only repos the portfolio is allowed to show.
export const githubSnapshot = {
  takenAt: "2026-12-17",
  publicRepos: 13,
  languages: [
    { name: "CSS", repos: 2 },
    { name: "Java", repos: 2 },
    { name: "JavaScript", repos: 2 },
    { name: "TypeScript", repos: 2 },
    { name: "HTML", repos: 1 },
    { name: "Jupyter Notebook", repos: 1 },
    { name: "PHP", repos: 1 },
  ],
  recent: [
    { repo: "amdee-portfolio", pushedAt: "2026-12-17" },
    { repo: "tython-devops-test", pushedAt: "2026-09-30" },
    { repo: "CRM", pushedAt: "2026-02-06" },
    { repo: "hahn-crm-internship-2026", pushedAt: "2025-12-23" },
  ],
};
