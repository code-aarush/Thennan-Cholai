# Contributing to Thennan Cholai (தென்னஞ்சோலை)

Thank you for contributing to the **Thennan Cholai** website demonstration project. Please read [AGENTS.md](./AGENTS.md) and [context.md](./context.md) before making changes.

---

## 1. Branch Naming Convention
Always create a dedicated branch from `main` — never commit directly to `main`.

- `feature/<feature-name>` — New functionality or page sections (e.g., `feature/menu-development`)
- `fix/<issue-name>` — Bug fixes (e.g., `fix/animation-bug`)
- `design/<design-change>` — Visual, layout, or motion refinements (e.g., `design/hero-transitions`)
- `docs/<documentation-change>` — Documentation updates (e.g., `docs/team-onboarding`)

---

## 2. Commit Message Convention
Use concise, imperative [Conventional Commits](https://www.conventionalcommits.org/):

- `feat: add immersive gallery`
- `fix: correct mobile navigation`
- `design: refine hero transitions`
- `docs: update project documentation`
- `chore: update dependencies`

---

## 3. Code & Content Conventions
- **TypeScript Strict Mode:** Avoid `any`; define domain types in `src/types/` and centralise content in `src/data/`.
- **Design System:** Follow [`docs/design/DESIGN_SYSTEM.md`](./docs/design/DESIGN_SYSTEM.md) (`Temple Red #80210D`, `Saffron Gold #EA9044`, `Cream Peach #FFE8C2`, `Ivory-Peach #FDF5EC`, `Sand-Peach #F5E6D6`, `Forest #18362B`, `Deep Forest #11261E`, `Obsidian-Crimson #120705`, `Teakwood Ink #23130E`, `Stone Ink #5E473E`).
- **Content Integrity:** Never fabricate menu prices, dish descriptions, reviews, ratings, addresses, or phone numbers. Preserve unknown fields as `null` or explicit pending placeholders.
- **Media:** Use genuine local assets in `public/media/`. Do not introduce generic stock photography.

---

## 4. Pull Request & Review Workflow
1. Pull the latest `main` branch and create your feature branch.
2. Implement changes in small, coherent increments.
3. Update `context.md`, `implementation_plan.md`, or `docs/architecture/DECISIONS.md` if architectural decisions or milestone statuses change.
4. Run all verification checks locally before pushing:
   ```bash
   npm run lint
   npm run typecheck
   npm run build
   ```
5. Push your branch and open a Pull Request detailing summary, tests run, responsive checks, and known limitations.
6. Obtain at least one peer review before merging into `main`.
