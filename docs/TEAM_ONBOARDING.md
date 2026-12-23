# Team Onboarding — Thennan Cholai Website

Welcome to the **Thennan Cholai (தென்னஞ்சோலை)** repository.

## Quick Setup
1. Ensure Node.js `20+` and `npm` `10+` are installed.
2. Clone and install dependencies:
   ```bash
   git clone https://github.com/code-aarush/Thennan-Cholai.git
   cd Thennan-Cholai
   npm ci
   ```
3. Start the local dev server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`.

## Essential Reading Before Coding
1. **[`context.md`](../context.md)** — Canonical project memory (approved **Enter the Grove** baseline vs. preserved research).
2. **[`AGENTS.md`](../AGENTS.md)** — Mandatory workspace engineering rules and design governance.
3. **[`CONTRIBUTING.md`](../CONTRIBUTING.md)** — Branching, commit conventions, and Pull Request workflow.
4. **[`docs/DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md)** — Active **Enter the Grove** design system (Forest, Deep Canopy, Cream, Sand, Burgundy, Gold).
5. **[`docs/RESEARCH_KNOWLEDGE_INDEX.md`](./RESEARCH_KNOWLEDGE_INDEX.md)** — Separate Rameshwaram Cafe & competitor research knowledge base (reference only; does not supersede the active design).

## Required Verification Before Merging
```bash
npm run lint
npm run typecheck
npm run build
```
