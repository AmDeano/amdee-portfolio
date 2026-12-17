import type { Localized } from "./types";

export type Experience = {
  company: string;
  role: Localized;
  /** Display period. TODO values stay visible until the owner confirms dates. */
  period: Localized;
  summary: Localized;
  current?: boolean;
};

// Newest first. Company work: role and tools only, no internal names or client data.
export const experience: Experience[] = [
  {
    company: "TYTHON",
    current: true,
    role: { en: "DevOps / DevSecOps Engineer", fr: "Ingénieur DevOps / DevSecOps" },
    period: { en: "TODO – Present", fr: "TODO – Aujourd'hui" },
    summary: {
      en: "GitLab CI/CD with merge-request gates, SonarQube, GitLab Container Registry, Dockerfiles and dev/test/prod Compose, deployments on Proxmox VMs behind a reverse proxy, K3s pilot.",
      fr: "CI/CD GitLab avec contrôles sur merge requests, SonarQube, GitLab Container Registry, Dockerfiles et Compose dev/test/prod, déploiements sur VM Proxmox derrière un reverse proxy, pilote K3s.",
    },
  },
  {
    company: "RS Moto",
    role: {
      en: "Final-year project (PFE), Inventra SaaS",
      fr: "Projet de fin d'études (PFE), SaaS Inventra",
    },
    period: { en: "TODO", fr: "TODO" },
    summary: {
      en: "Multi-tenant stock and invoicing SaaS: Spring Boot microservices behind a gateway, Angular 18 with NgRx, PostgreSQL.",
      fr: "SaaS multi-tenant de stock et facturation : microservices Spring Boot derrière une gateway, Angular 18 avec NgRx, PostgreSQL.",
    },
  },
  {
    company: "i-gouvernancia",
    role: { en: "DevOps / DevSecOps intern", fr: "Stagiaire DevOps / DevSecOps" },
    period: { en: "TODO", fr: "TODO" },
    summary: {
      en: "Cyber Range on OpenStack: SOC/SIEM with Wazuh and PNetLab integration.",
      fr: "Cyber Range sur OpenStack : SOC/SIEM avec Wazuh et intégration PNetLab.",
    },
  },
  {
    company: "AGH Data Holding",
    role: { en: "Python / Django REST intern", fr: "Stagiaire Python / Django REST" },
    period: { en: "TODO", fr: "TODO" },
    summary: {
      en: "REST APIs with Python and Django REST Framework.",
      fr: "API REST avec Python et Django REST Framework.",
    },
  },
  {
    company: "Freelance",
    role: { en: "Full stack developer", fr: "Développeur full stack" },
    period: { en: "About 5 years, TODO dates", fr: "Environ 5 ans, dates TODO" },
    summary: {
      en: "Shopify, WordPress and WooCommerce builds, plus brand design, for direct clients.",
      fr: "Boutiques Shopify, WordPress et WooCommerce, et identité visuelle, pour des clients directs.",
    },
  },
  {
    company: "EHEI Oujda",
    role: { en: "Bac+5 Software Engineering", fr: "Bac+5 Génie logiciel" },
    period: { en: "2026", fr: "2026" },
    summary: {
      en: "Engineering degree in software development.",
      fr: "Diplôme d'ingénieur en développement logiciel.",
    },
  },
];
