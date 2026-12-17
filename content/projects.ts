import type { Localized } from "./types";

export type Project = {
  slug: string;
  name: string;
  kind: Localized;
  problem: Localized;
  result: Localized;
  stack: string[];
  /** Public repo URL, or null for private work (shown as "Private repo"). */
  code: string | null;
  /** Architecture drawn as rows of boxes, top (client) to bottom (data). */
  diagram: string[][];
};

// Sources: each repo's README (read 2026-12-17). No metrics are claimed; numbers stay TODO until confirmed.
export const featuredProjects: Project[] = [
  {
    slug: "inventra",
    name: "Inventra",
    kind: { en: "Multi-tenant SaaS, PFE at RS Moto", fr: "SaaS multi-tenant, PFE chez RS Moto" },
    problem: {
      en: "Shops tracked stock, quotes and invoices by hand, with no shared view across sales staff.",
      fr: "Les boutiques suivaient stock, devis et factures à la main, sans vue partagée entre vendeurs.",
    },
    result: {
      en: "A subscription SaaS: barcode scan to sale, low-stock alerts, PDF invoices and quotes, admin and agent roles, monitored with Prometheus and Grafana.",
      fr: "Un SaaS par abonnement : scan code-barres vers vente, alertes de stock bas, factures et devis PDF, rôles admin et agent, supervisé avec Prometheus et Grafana.",
    },
    stack: ["Spring Boot 3", "Spring Cloud Gateway", "Angular 18", "NgRx", "PostgreSQL", "Docker"],
    code: null,
    diagram: [
      ["Angular 18"],
      ["API Gateway"],
      ["auth", "product", "stock", "invoice"],
      ["PostgreSQL 16, one DB per service"],
    ],
  },
  {
    slug: "cyber-range",
    name: "Cyber Range",
    kind: { en: "Internship at i-gouvernancia", fr: "Stage chez i-gouvernancia" },
    problem: {
      en: "Security students needed isolated lab environments for CTF and red/blue team scenarios, monitored like a real SOC.",
      fr: "Les étudiants en sécurité avaient besoin d'environnements isolés pour des CTF et scénarios red/blue team, supervisés comme un vrai SOC.",
    },
    result: {
      en: "My part: the SOC/SIEM layer with Wazuh and the PNetLab integration for network labs, inside a platform built on OpenStack, Jenkins and k3s.",
      fr: "Ma part : la couche SOC/SIEM avec Wazuh et l'intégration PNetLab pour les labs réseau, dans une plateforme sur OpenStack, Jenkins et k3s.",
    },
    stack: ["OpenStack", "PNetLab", "Wazuh", "Keycloak", "Jenkins", "k3s"],
    code: null,
    diagram: [
      ["Angular UI"],
      ["auth", "admin", "lab-session"],
      ["Keycloak", "OpenStack", "PNetLab"],
      ["Wazuh SIEM"],
    ],
  },
  {
    slug: "doclock",
    name: "Doclock",
    kind: { en: "Healthcare booking, web and mobile", fr: "Prise de rendez-vous santé, web et mobile" },
    problem: {
      en: "Patients in Morocco book doctors and dentists by phone; practices manage agendas on paper.",
      fr: "Au Maroc, les patients réservent médecins et dentistes par téléphone ; les cabinets gèrent l'agenda sur papier.",
    },
    result: {
      en: "A microservices platform with a FR/AR/EN website, patient mobile app, practitioner agenda and admin verification. TODO: live link and screenshots.",
      fr: "Une plateforme microservices avec site FR/AR/EN, app mobile patient, agenda praticien et vérification admin. TODO : lien en ligne et captures.",
    },
    stack: ["NestJS", "Next.js", "Expo", "Vault", "Prometheus", "Grafana"],
    code: null,
    diagram: [
      ["Web", "Mobile"],
      ["Gateway"],
      ["identity", "directory", "scheduling", "records"],
      ["one DB per service"],
    ],
  },
  {
    slug: "devops-technical-test",
    name: "DevOps pipeline demo",
    kind: { en: "Technical test, public", fr: "Test technique, public" },
    problem: {
      en: "Show a full chain from commit to monitored production for a small web app, end to end.",
      fr: "Montrer une chaîne complète du commit à la production supervisée pour une petite application web.",
    },
    result: {
      en: "Build, test, package and deploy to a Proxmox VM over SSH with rollback, TLS proxy, and Prometheus and Grafana monitoring.",
      fr: "Build, tests, packaging et déploiement sur une VM Proxmox via SSH avec rollback, proxy TLS, et supervision Prometheus et Grafana.",
    },
    stack: ["GitHub Actions", "GitLab CI", "Docker Compose", "Proxmox", "nginx", "Prometheus"],
    code: "https://github.com/AmDeano/tython-devops-test",
    diagram: [["nginx TLS proxy"], ["React frontend"], ["Express API", "Prometheus"], ["PostgreSQL"]],
  },
];
