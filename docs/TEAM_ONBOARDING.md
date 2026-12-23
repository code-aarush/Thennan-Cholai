# Team Onboarding — Thennan Cholai Website

Welcome to the **Thennan Cholai (தென்னஞ்சோலை)** repository.

## Quick Setup (Next Computer)
1. Ensure Node.js `20+` and `npm` `10+` are installed.
2. Install dependencies:
   ```bash
   npm ci
   ```
3. Start the local dev server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`.

## Essential Reading Before Coding
1. **[`RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md`](../RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md)** — Primary architectural & visual plan merging `https://therameshwaramcafe.org/` (watch [`reference-media/rameshwaramcafe-walkthrough.mp4`](../reference-media/rameshwaramcafe-walkthrough.mp4)) with Thennan Cholai's official assets.
2. **[`docs/THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md`](./THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md)** — Full external restaurant facts, corporate registry, Zomato/Swiggy prices, and Google Maps metrics.
3. **[`context.md`](../context.md)** — Canonical business facts (`CONFIRMED` / `VERIFY WITH CLIENT`).
4. **[`AGENTS.md`](../AGENTS.md)** — Workspace engineering rules and Next.js 16 practices.
5. **[`docs/DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md)** & **[`docs/ASSET_INVENTORY.md`](./ASSET_INVENTORY.md)** — Verified asset catalog (`18` photos, `4` stills, `4` reels, plus `hero-portal.mp4` and `lotus-mask.svg`).

## Required Verification Before Merging
```bash
npm run lint
npm run typecheck
npm run build
```
All three checks must pass cleanly without TypeScript errors, broken `<Image>` attributes, or ungrounded business claims.
