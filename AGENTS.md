# AGENTS.md — Workspace Instructions for AI Coding Agents

Welcome to the **Thennan Cholai (தென்னஞ்சோலை)** restaurant website demonstration repository.

## Mandatory Pre-Work Protocol
1. **Read `context.md` first** before undertaking any significant task. It is the canonical source of truth for confirmed facts, proposed decisions, and unknown/pending items.
2. **Read `implementation_plan.md`** to understand the current phase, dependencies, and acceptance criteria.
3. **Inspect existing implementations** before modifying files. Respect the established Next.js App Router architecture and directory boundaries.

## Engineering & Architecture Standards
- **Modularity:** Build small, reusable, single-purpose components under `src/components/`. Keep business data centralised in `src/data/` and types in `src/types/`.
- **Minimal Dependencies:** Avoid adding new packages unless clearly justified. Use Tailwind CSS, `lucide-react`, and native web APIs first.
- **Core Quality Pillars:** Visual quality, performance, accessibility (WCAG AA, semantic HTML, keyboard navigation), and long-term maintainability are non-negotiable.
- **Scope Discipline:** Do not introduce databases, authentication, payments, admin dashboards, or real backend reservation systems in this demo phase.
- **Design Governance:** The active approved theme is **Enter the Grove** (`docs/DESIGN_SYSTEM.md`). External research under `docs/research/rameshwaram-cafe/` (indexed in `docs/RESEARCH_KNOWLEDGE_INDEX.md`) is inspiration only and must **not** overwrite the active design without explicit owner approval.

## Media & Content Integrity
- **Preserve Client Media:** Never modify, delete, rename, or compress files inside `Thennan_Cholai_Media/`. Serve web-ready copies from `public/media/` when implementing UI features.
- **Use Genuine Assets:** Always use the supplied Thennan Cholai photographs and reels. Never use generic stock photos or AI-generated food/ambience replacements.
- **Zero Fabrication:** Never invent prices, full menu items, reviews, ratings, phone numbers, addresses, operating hours, API credentials, or environment variables.

## Workflow & Verification
- Work in small, coherent increments.
- After making code changes, run:
  - `npm run lint`
  - `npm run typecheck`
  - `npm run build`
- Update `context.md`, `implementation_plan.md`, and `docs/DECISIONS.md` whenever meaningful architectural decisions or milestone statuses change.
- Report incomplete work, failed checks, or missing client information honestly.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
