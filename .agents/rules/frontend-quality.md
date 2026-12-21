---
trigger: always_on
---

# Frontend Quality Standards

## TypeScript & React
- Use TypeScript in strict mode. Avoid `any`; define explicit interfaces/types in `src/types/` for menu items, media assets, reservations, and restaurant metadata.
- Prefer Server Components by default in the Next.js App Router. Add `'use client'` only for interactive leaf components (e.g., reservation form, media lightbox, menu filters, mobile navigation drawer).
- Keep components small, single-purpose, and modular under `src/components/` (`layout/`, `sections/`, `ui/`, `menu/`, `gallery/`, `reservation/`).
- Separate presentation from data: store all restaurant content and menu items in `src/data/`, never hardcoded inside JSX components.

## Accessibility & Semantics
- Use semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- Ensure every interactive control has an accessible name, keyboard focusability, and visible focus indicator.
- Maintain WCAG AA contrast ratios across all text and interactive states.
- Provide meaningful `alt` text for all photographs and accessible captions/controls for video reels.

## Responsive Design & States
- Build mobile-first (`320px`+) and scale cleanly to tablet and desktop viewports.
- Handle loading, empty, and error states gracefully for interactive UI (reservation submission, gallery filtering, video playback).
- Do not introduce unnecessary third-party libraries; prefer native browser APIs, Tailwind CSS utilities, and `lucide-react` icons.

## Verification
- Run `npm run lint`, `npm run typecheck`, and `npm run build` after meaningful code changes and resolve all errors before reporting completion.

