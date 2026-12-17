---
version: 1
slug: "src-app-locale-page-tsx"
primary_target: "src/app/[locale]/page.tsx"
related_targets: []
---

# Home (/[locale]) — Phase 1.5 redesign

Scope: design system + hero first; remaining sections after user OK.
Mode: Persuade. Audience: freelance clients first (recruiters second). Job: believe "this person ships serious infrastructure" in 5 seconds, then hire via Fiverr/Upwork.
Proof: a CI/CD pipeline run, real employer (TYTHON), real stack names. No invented metrics.
Constraints: terminal identity (amdee@casa:~$), one amber accent, green only for passing states, light "paper" + dark "ink" themes, no glassmorphism/gradients/3D blobs, strict prod CSP, Lighthouse >= 95, WCAG 2.2 AA.
Open decisions: Fiverr/Upwork URLs (TODO), domain (amdee.dev in the demo is the brief's wording).

## Direction contract

THESIS: The page is a deploy log, not a brochure. The hero's proof is a pipeline that actually runs to green; it refuses the dark-SaaS hero of blurred blobs and gradient headline.
OWN-WORLD: Blue-black ink with faint rack-grid lines, cool paper in light. Amber is the only accent (actions, running state, cursor); green appears only on passed stages. Archivo at expanded width for headings like stencilled equipment labels; Martian Mono for anything a machine would print. Square-ish 4px radii, hairline rules, offset shadows only on raised terminal frames.
STORY: Visitor reads what AmDee does, watches six stages pass, sees "deployed amdee.dev", clicks Hire me (Fiverr/Upwork) or See my work.
FIRST VIEWPORT: 12-col, 1200px. Cols 1-7: availability line, H1 value prop (clamp up to ~5rem, expanded width), lede naming Abdelilah Melhaoui and stack, two CTAs. Cols 8-12: pipeline terminal card, stages animate in sequence, rerun button. Mobile: text then card.
FORM: seed: none (pinned) "Keep the terminal/DevOps identity already started (amdee@casa:~$, mono accents, amber)"; "animated CI/CD pipeline card (lint → test → SonarQube → Trivy → build → deploy)".
FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
