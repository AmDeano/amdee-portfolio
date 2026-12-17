import type { Localized } from "./types";

export type Service = {
  slug: string;
  icon: "pipeline" | "bot" | "workflow" | "wrench" | "search" | "layers";
  title: Localized;
  outcome: Localized;
  stack: string[];
  /** Bento emphasis: wide cards span two columns on large screens. */
  wide?: boolean;
};

// Order = sales priority. CI/CD leads: the current TYTHON role is its proof.
export const services: Service[] = [
  {
    slug: "docker-ci-cd",
    icon: "pipeline",
    wide: true,
    title: { en: "Docker and CI/CD pipelines", fr: "Pipelines Docker et CI/CD" },
    outcome: {
      en: "Every push is linted, tested, scanned and shipped the same way, so releases stop depending on one person's laptop.",
      fr: "Chaque push est vérifié, testé, scanné et livré de la même façon : les mises en production ne dépendent plus d'un seul poste.",
    },
    stack: ["GitHub Actions", "GitLab CI", "Jenkins", "Docker", "SonarQube", "Trivy"],
  },
  {
    slug: "fix-deploy-vibe-coded-apps",
    icon: "wrench",
    title: { en: "Fix and deploy vibe-coded apps", fr: "Corriger et déployer des apps vibe-codées" },
    outcome: {
      en: "I audit the app an AI tool wrote, fix what breaks or leaks, and put it in production with a pipeline behind it.",
      fr: "J'audite l'application écrite par une IA, je corrige ce qui casse ou fuit, et je la mets en production avec un pipeline.",
    },
    stack: ["Audit", "Security fixes", "Docker", "Vercel"],
  },
  {
    slug: "claude-code-mcp-setup",
    icon: "bot",
    title: { en: "Claude Code and MCP for dev teams", fr: "Claude Code et MCP pour les équipes" },
    outcome: {
      en: "Your team gets Claude Code wired to your repos, tools and rules, with permissions that keep it safe.",
      fr: "Votre équipe obtient Claude Code branché sur vos dépôts, vos outils et vos règles, avec des permissions sûres.",
    },
    stack: ["Claude Code", "MCP", "Hooks", "CI"],
  },
  {
    slug: "n8n-ai-automations",
    icon: "workflow",
    title: { en: "Self-hosted n8n AI automations", fr: "Automatisations IA n8n auto-hébergées" },
    outcome: {
      en: "Repetitive work runs on its own, on a server you own, with your data staying in your hands.",
      fr: "Les tâches répétitives tournent seules, sur un serveur à vous, et vos données restent chez vous.",
    },
    stack: ["n8n", "Docker", "LLM APIs", "Webhooks"],
  },
  {
    slug: "shopify-wordpress-ai-seo",
    icon: "search",
    title: { en: "Shopify and WordPress AI SEO (GEO)", fr: "SEO IA Shopify et WordPress (GEO)" },
    outcome: {
      en: "Your store is structured so search engines and AI assistants can find, read and recommend it.",
      fr: "Votre boutique est structurée pour que les moteurs de recherche et les assistants IA la trouvent et la recommandent.",
    },
    stack: ["Shopify", "WordPress", "WooCommerce", "Schema.org"],
  },
  {
    slug: "full-stack-web-apps",
    icon: "layers",
    wide: true,
    title: { en: "Full stack web apps", fr: "Applications web full stack" },
    outcome: {
      en: "From database to interface: business apps built to be maintained, tested and deployed from day one.",
      fr: "De la base de données à l'interface : des applications métier pensées pour être maintenues, testées et déployées dès le départ.",
    },
    stack: ["Spring Boot", "Angular", "Next.js", "React", "Django"],
  },
];
