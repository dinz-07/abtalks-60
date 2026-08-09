# ABTalks — 60-Day Challenge

> **60 days. 60 builds. One version of you that didn't quit.**

A premium, mobile-first web experience for the ABTalks 60-day coding challenge — designed for Indian college students who build, prove, and share something public every day, usually on their phones late at night.

## Routes

```
/
/dashboard
/day/12
```

| Route | Page |
| --- | --- |
| `/` | Landing — hero with 3D progress core, problem → builder loop, the 01→60 Arc, how it works, tracks, public proof chain, final CTA |
| `/dashboard` | Mission control — greeting, DAY 12/60 hero card with live 3D core, today's mission, 60-day arc, momentum recovery demo, milestones, standing |
| `/day/12` | Challenge day — mission brief, build checklist, ship checklist, GitHub + LinkedIn proof verification, completion state |

## The concept

The student's journey is visualized as a **60-day Energy Core**:

- Day 1 → a small glowing core
- Day 12 → visibly energized
- Day 60 → fully charged

Every completed day adds energy. The core is a lightweight WebGL scene (React Three Fiber + Drei): a low-poly distort core, three orbital rings, additive glow sprites, and a low particle count — with an automatic **CSS fallback orb** when WebGL is unavailable, and full `prefers-reduced-motion` support.

The site is designed mobile-first at **390px**, with a bottom navigation bar, large tap targets, and a desktop experience that expands gracefully.

## Feature highlights

- **The 60-day arc** — 60 progress nodes: illuminated (shipped), pulsing (today), amber (recovered), dim (upcoming).
- **Momentum recovery** — missed days show *"Momentum paused"*, never *"streak broken"*. A small recovery mission restores the streak. Interactive demo on the dashboard.
- **Proof of work** — GitHub and LinkedIn verification flow with satisfying success states.
- **Completion moment** — after both proofs verify: confetti, a brighter core, and a "DAY 12 SHIPPED" state with a 12 → 13 streak animation.
- **Edge cases** — first-day state ("Every streak starts with one build"), empty-profile fallback ("BUILDER"), recovered-day badge.
- **Mock data** — everything lives in `src/data/mock.ts`; no backend, no auth, no database.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (CSS-first theme in `src/index.css`)
- Framer Motion (scroll reveals, page transitions, micro-interactions)
- React Three Fiber + Drei (3D energy core, lazy-loaded)
- React Router v7 (hash-based routing so the build runs anywhere)
- canvas-confetti (completion celebration)

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (Vite dev server). Production build:

```bash
npm run build
npm run preview
```

## Quality checks

A headless-browser audit suite is included (requires Edge/Chrome via puppeteer-core):

```bash
npm run build
npm run preview -- --port 4173 --strictPort
# in a second terminal:
node scripts/audit.mjs
```

It verifies all three routes at 390px and 1440px: no horizontal overflow, no console errors, WebGL canvas rendering, minimum font sizes, tap-target sizes, and the full interactive flows (recovery demo, proof submission, completion, first-day state).

## Design notes

- Type: Space Grotesk (display) + Inter (body), loaded from Google Fonts with system fallbacks.
- Color: deep black `#05060a`, panel surfaces, electric cyan accent `#3ee0ff`, violet energy `#8a7bff`, amber for recovery, green for success.
- The 3D scene is capped at ~300 particles, runs at capped DPR, and is code-split into its own lazy chunk — the UI stays fast on student laptops and phones.

© 2026 ABTalks. Built for builders.
