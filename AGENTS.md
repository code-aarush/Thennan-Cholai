# AGENTS.md — Workspace Instructions for AI Coding Agents

Welcome to the **Thennan Cholai (தென்னஞ்சோலை)** restaurant website repository.

## Mandatory Pre-Work Protocol
1. **Read `context.md` and `implementation_plan.md` first** before undertaking any task.
2. **Respect Next.js 16 conventions:** Read `node_modules/next/dist/docs/` before changing Next.js APIs (e.g., use `preload` + `fetchPriority="high"` instead of deprecated `priority` on `next/image`).
3. **Follow `.agents/rules/`** (`content-integrity.md`, `design-guidelines.md`, `frontend-quality.md`) and `miqdadbadjuber/anti-slop` principles (zero fabricated data, zero `<Sparkles />` badges, capped blur, accessible controls, zero AI copy tells or em dashes in UI prose).

## Engineering & Architecture Standards
- **Modularity:** Keep UI components modular under `src/components/`, business data centralised in `src/data/`, shared formatters in `src/lib/`, and strict domain types in `src/types/`.
- **Minimal Dependencies:** Avoid adding external runtime libraries unless clearly justified.
- **Core Quality Pillars:** Visual craft, performance (`preload="none"` on MP4 reels, sized images), WCAG AA contrast, keyboard accessibility, and mobile reflow (`320px`+ with `>= 44px` tap targets).
- **Static Scope:** All routes stay static (`○ Static`) with WhatsApp/clipboard/call/optional-webhook inquiry dispatch in `src/lib/inquiries.ts` (no database or server auth).

## Media & Content Integrity
- **Preserve Originals:** Never modify or delete source files in `Thennan_Cholai_Media/`. Serve web-ready copies from `public/media/`.
- **Zero Fabrication:** Use only verified business details (`No. 6, Oor Gounder Thottam, Velappanaickanpudur, Chinnavedampatti, Coimbatore`, `+91 93637 72939`, `11:00 AM – 11:00 PM`, menu items and INR prices from official cards).

## Workflow & Verification
- After making code changes, run:
  - `npm run lint`
  - `npm run typecheck`
  - `npm run build`
- Verify interactive UI across desktop and mobile viewports before completing work.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
