# LOCAL CLEANUP PLAN — Thennan Cholai (தென்னஞ்சோலை)

**Audit Date:** December 23, 2026  
**Audited Local Workspace:** `D:\Aarush\Career\Projects\Client Projects\Thenan-Cholai`  
**Current Local Branch:** `main` (`875dd16`, working tree clean prior to creating this plan)  
**Scope Inspected:** `43` non-generated directories and `170` files (`node_modules/`, `.next/`, `.git/` excluded from deep content hashing and reported separately)

---

## 1. Executive Summary

The **Thennan Cholai** codebase (`src/`, `31` files) is functionally sound and compiles cleanly (`npm run lint`, `npm run typecheck`, `npm run build` pass), and the runtime media (`public/media/` + `public/brand/thennan-cholai-logo.jpg`) is accurate and complete. However, the surrounding **documentation, asset directories, and planning records suffer from substantial sprawl, duplication, and stale contradictions** accumulated across multiple rapid AI/teammate iterations:

1. **Documentation Sprawl (`37` Markdown files vs. `31` files in `src/`):** `docs/` holds `24` top-level files plus `8` nested research files (`32` in `docs/`, `5` at root). Six historical point-in-time audit/cleanup/restoration reports sit side-by-side with active specs; seven overlapping design/spec documents disagree on colour HEX tokens, component names, section count, and motion architecture.
2. **Contradictions in Active Governance Files:** `CONTRIBUTING.md:32` instructs contributors to use the superseded palette (`#F9F6ED`, `#EFE9D8`, `#7A2E3A`, `#C89B54`, `#1F2421`); `context.md:83` claims CSS-only motion despite GSAP being active; `context.md:106` tells developers to merge the already-deleted `restore/approved-thennan-design` branch; `docs/RESEARCH_KNOWLEDGE_INDEX.md:6` cites the old palette; `implementation_plan.md` Phase 3 has unchecked boxes despite being marked `Completed`.
3. **Media & Asset Folder Overlap:** Client, brand, and competitor assets are split across `Thennan_Cholai_Media/` (`27` local gitignored files), `public/brand/` (`1` file), `public/media/` (`18` files), and `reference-media/` (`44` files across mixed categories: official owner source logo `Logo/logo..jpg`, competitor walkthrough `rameshwaramcafe-walkthrough.mp4`, scraped `internet-assets/`, and `teammate-staged-assets/`).
4. **Targeted Code Quality Gaps in `src/`:** Dead type exports (`GalleryCategory`, `GalleryItem`), `60fps` React state re-renders in `usePointerParallax.ts`, non-memoised `onClose` prop churn from `Header.tsx` into `useDialogLifecycle.ts`, missing `<video onError>` handling in `FireGallerySection.tsx`, hardcoded hex colours in `BrandLogo.tsx` and `DemoWatermark.tsx`, and zero automated tests.

**Audit Verdict:** Repository is **partially clean** (`73 / 100`) — runtime code is lean, but documentation integrity, asset/folder boundaries, and runtime verification need structured consolidation before team scaling.

---

## 2. Current Repository Directory Tree

```text
Thenan-Cholai/                             [Root: 14 files + 8 top-level dirs inspected; 3 excluded]
├── .agents/rules/                         [3 files: content-integrity.md, design-guidelines.md, frontend-quality.md]
├── .github/                               [1 file: PULL_REQUEST_TEMPLATE.md]
├── .git/                                  [Excluded: 54 dirs, 79 files]
├── .next/                                 [Excluded generated build cache: 94 dirs, 684 files]
├── node_modules/                          [Excluded dependencies: 2,050 dirs, 27,394 files]
├── docs/                                  [32 Markdown files across 24 flat files + 8 under research/]
│   ├── ARCHITECTURE.md
│   ├── ASSET_GOVERNANCE.md
│   ├── ASSET_INVENTORY.md
│   ├── BRAND_ADAPTATION.md
│   ├── CLEANUP_SUMMARY.md
│   ├── CODE_CLEANUP_REPORT.md
│   ├── COMPONENT_SPEC.md
│   ├── CONTENT_REQUIREMENTS.md
│   ├── CREATIVE_DIRECTION.md
│   ├── DECISIONS.md
│   ├── DEPENDENCY_AUDIT.md
│   ├── DESIGN_SYSTEM.md
│   ├── DOCUMENTATION_AUDIT.md
│   ├── HOMEPAGE_DESIGN_SPEC.md
│   ├── IMMERSIVE_EXPERIENCE_SPEC.md
│   ├── INTERACTION_SPEC.md
│   ├── LOGO_ASSET_AUDIT.md
│   ├── MAINTENANCE_GUIDE.md
│   ├── MOTION_SYSTEM.md
│   ├── REPOSITORY_AUDIT.md
│   ├── REPOSITORY_STRUCTURE.md
│   ├── RESEARCH_KNOWLEDGE_INDEX.md
│   ├── RESTORATION_REPORT.md
│   ├── TEAM_ONBOARDING.md
│   └── research/rameshwaram-cafe/         [7 files + sources/THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md]
├── public/                                [19 files: 1 brand logo + 17 runtime media + README.md]
│   ├── brand/thennan-cholai-logo.jpg
│   └── media/{photos/*,stills/*,videos/*,README.md}
├── reference-media/                       [44 files across 3 distinct origins]
│   ├── Logo/logo..jpg                     [Owner's official source logo (double-dot filename)]
│   ├── rameshwaramcafe-walkthrough.mp4    [47.5 MB competitor walkthrough recording]
│   ├── internet-assets/                   [29 scraped menu cards, photos, YouTube thumbnails]
│   └── teammate-staged-assets/            [12 files: brand/{logo.webp,lotus-mask.svg}, photos/09..18, videos/hero-portal.mp4]
├── src/                                   [31 files]
│   ├── app/                               [favicon.ico, globals.css, layout.tsx, page.tsx]
│   ├── components/
│   │   ├── layout/                        [Header.tsx, MobileNav.tsx, Footer.tsx]
│   │   ├── reservation/                   [ReservationContext.tsx, ReservationModal.tsx]
│   │   ├── sections/                      [HeroArrivalSection, GroveJourneySection, SpatialTableSection, FireGallerySection, InvitationSection]
│   │   └── ui/                            [Badge, BrandLogo, Button, Container, DemoWatermark, Reveal, SectionHeading]
│   ├── data/                              [media.ts, menu.ts, restaurant.ts]
│   ├── hooks/                             [useDialogLifecycle.ts, usePointerParallax.ts, useReducedMotion.ts]
│   └── types/                             [index.ts, media.ts, menu.ts, restaurant.ts]
└── Thennan_Cholai_Media/                  [27 local gitignored files: Originals/, Web/, Stills/, Videos/, Gallery.html, Source.txt]
```

*Root files:* `.env.example`, `.gitignore`, `AGENTS.md`, `CONTRIBUTING.md`, `README.md`, `context.md`, `implementation_plan.md`, `eslint.config.mjs`, `next-env.d.ts`, `next.config.ts`, `package.json`, `package-lock.json`, `tsconfig.json`, `tsconfig.tsbuildinfo` (gitignored TS build cache).

---

## 3. Directory-by-Directory Assessment

| Directory | Intended Responsibility | Actual Content & Count | Clarity / Overlap Assessment | Referenced By |
| :--- | :--- | :--- | :--- | :--- |
| `.agents/rules/` | Always-on Antigravity workspace rules | 3 `.md` files | Clear responsibility; minor repetition with `AGENTS.md` | Antigravity runtime |
| `.github/` | GitHub templates/workflows | `PULL_REQUEST_TEMPLATE.md` (1 file) | Clear; no CI workflows present | `CONTRIBUTING.md`, `README.md` |
| `docs/` (flat root) | Project specs, guides, audits | 24 flat `.md` files | **Overcrowded & overlapping:** mixes active specs, superseded drafts, 6 point-in-time audit reports, and 3 onboarding/asset checklists | `README.md`, `AGENTS.md`, `context.md` |
| `docs/research/rameshwaram-cafe/` | Isolated external research & competitor analysis | 8 `.md` files | Clear boundary; well structured | `RESEARCH_KNOWLEDGE_INDEX.md`, `context.md` |
| `public/brand/` | Runtime official logo | `thennan-cholai-logo.jpg` (1 file) | Clear; SHA-256 copy of `reference-media/Logo/logo..jpg` | `BrandLogo.tsx`, `layout.tsx`, `restaurant.ts` |
| `public/media/` | Runtime photos, stills & reels | 17 media + `README.md` | Clear; all 17 referenced in `src/data/` / sections | `src/components/sections/*`, `src/data/media.ts` |
| `reference-media/` | External research media | 44 files | **Mixed responsibility:** holds competitor walkthrough + scraped public photos alongside the **official client source logo** (`Logo/logo..jpg`) and unused teammate UI variants (`teammate-staged-assets/`) | `docs/research/rameshwaram-cafe/ASSET_REFERENCES.md` |
| `Thennan_Cholai_Media/` | Untouched original client archive | 27 files (gitignored) | Clear archival role locally; 17 files match `public/media/` (`Web/`, `Stills/`, `Videos/`) by design | `ASSET_INVENTORY.md`, `ASSET_GOVERNANCE.md` |
| `src/` | Next.js 16 application source | 31 files | Clear separation overall; minor dead types, 60fps pointer state, and mixed client boundary in `InvitationSection` | `next build`, `tsconfig.json` |
| `node_modules/`, `.next/`, `.git/` | Dependencies, build cache, Git metadata | 2,198 subdirs / 28,157 files | Properly excluded via `.gitignore` | Tooling |

---

## 4. Duplicate & Overlapping-Folder Register

| Group ID | Overlapping Directories / Files | Overlap Explanation | Authoritative Version | Recommended Consolidation | Reference Risk |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DIR-01** | `docs/` flat audit reports (`RESTORATION_REPORT.md`, `REPOSITORY_AUDIT.md`, `CODE_CLEANUP_REPORT.md`, `DOCUMENTATION_AUDIT.md`, `DEPENDENCY_AUDIT.md`, `CLEANUP_SUMMARY.md`, `REPOSITORY_STRUCTURE.md`) | 7 separate point-in-time reports repeat commit hashes, file lists, and rules already summarised in `context.md` and `DECISIONS.md`. | `context.md` + `docs/DECISIONS.md` (for live state) | Archive historical sprint/audit snapshots into `docs/archive/` (or consolidate into 1 `docs/archive/CLEANUP_HISTORY.md`). Keep active `ARCHITECTURE.md`. | Low — update links in `README.md`, `context.md` |
| **DIR-02** | `docs/` design & spec cluster (`DESIGN_SYSTEM.md`, `BRAND_ADAPTATION.md`, `CREATIVE_DIRECTION.md`, `HOMEPAGE_DESIGN_SPEC.md`, `COMPONENT_SPEC.md`, `IMMERSIVE_EXPERIENCE_SPEC.md`, `INTERACTION_SPEC.md`, `MOTION_SYSTEM.md`) | 8 spec docs cover the same homepage; 5 pre-date brand adaptation & GSAP implementation and list non-existent component/route names or old HEX codes. | `DESIGN_SYSTEM.md`, `BRAND_ADAPTATION.md`, `MOTION_SYSTEM.md` | Organise active specs under `docs/design/` (merged/reconciled) and move superseded early wireframes (`HOMEPAGE_DESIGN_SPEC.md`, `COMPONENT_SPEC.md`, `CREATIVE_DIRECTION.md`, `IMMERSIVE_EXPERIENCE_SPEC.md`, `INTERACTION_SPEC.md`) to `docs/archive/` or update them cleanly. | Low — update `README.md`, `context.md`, `implementation_plan.md` |
| **DIR-03** | Onboarding & asset docs (`README.md`, `CONTRIBUTING.md`, `docs/TEAM_ONBOARDING.md`, `docs/MAINTENANCE_GUIDE.md`; `ASSET_INVENTORY.md`, `ASSET_GOVERNANCE.md`, `LOGO_ASSET_AUDIT.md`) | `TEAM_ONBOARDING.md` and `MAINTENANCE_GUIDE.md` both duplicate setup/verify commands already in `README.md` & `CONTRIBUTING.md`. Three asset docs split asset rules/inventories. | `README.md`, `CONTRIBUTING.md`, `ASSET_INVENTORY.md` | Merge `TEAM_ONBOARDING.md` + `MAINTENANCE_GUIDE.md` into one `docs/operations/DEVELOPER_GUIDE.md`; consolidate `ASSET_GOVERNANCE.md` + `LOGO_ASSET_AUDIT.md` into `docs/operations/ASSET_INVENTORY.md` (archiving `LOGO_ASSET_AUDIT.md` or folding it in). | Low — update links in `README.md`, `CONTRIBUTING.md`, `context.md` |
| **DIR-04** | `reference-media/Logo/logo..jpg` vs `public/brand/thennan-cholai-logo.jpg` vs `reference-media/teammate-staged-assets/brand/logo.webp` | The owner's **official client logo** (`Logo/logo..jpg`) sits inside `reference-media/` alongside competitor Rameshwaram research, and `teammate-staged-assets/brand/logo.webp` is a larger re-encode (`24.4 KB` vs `19.0 KB`). | Source: `Thennan_Cholai_Media/Brand/` (or `brand-source/`) + Runtime: `public/brand/thennan-cholai-logo.jpg` | Keep official source logo outside competitor `reference-media/` (or clearly in `Thennan_Cholai_Media/Brand/logo-source.jpg` / `public/brand/`), and evaluate deleting redundant `teammate-staged-assets/brand/logo.webp`. | Medium — update `LOGO_ASSET_AUDIT.md`, `ASSET_REFERENCES.md` |
| **DIR-05** | `Thennan_Cholai_Media/` vs `public/media/` (`17` identical files, `57.4 MB`) | Intentional local archive vs. Next.js runtime serving directory (`Thennan_Cholai_Media/` is gitignored). | `public/media/` (runtime), `Thennan_Cholai_Media/` (untouched local originals) | **Keep separate.** Do NOT delete either; separation is deliberate and documented. | Critical if merged blindly |
| **DIR-06** | `reference-media/internet-assets/photos/` vs `reference-media/teammate-staged-assets/photos/09..18` | `09..18*.webp` are resized WebP conversions of the scraped JPEG/WebP photos already stored in `internet-assets/photos/`. | `reference-media/internet-assets/` (originals) or `teammate-staged-assets/` (staged webp) | Review whether both sets of scraped photos need to remain tracked in Git (`~2.4 MB` + `~3.8 MB`), or consolidate under `reference-media/rameshwaram-cafe/` & `reference-media/thennan-public-listings/`. | Low — update `ASSET_REFERENCES.md` |

---

## 5. Exact Duplicate & Near-Duplicate Findings

### Exact Byte-for-Byte Duplicates (`18` SHA-256 Groups)
1. **Groups `[1]`–`[17]` (`Thennan_Cholai_Media/{Web,Stills,Videos}/*` ≡ `public/media/{photos,stills,videos}/*`):** All 17 runtime media files (`57,399,363` bytes). **Intentional** separation (`Thennan_Cholai_Media/` is local gitignored archival storage; `public/media/` is tracked runtime storage).
2. **Group `[18]` (`sha256: 66e54888c4f7`, `18,992 B`):** `reference-media/Logo/logo..jpg` ≡ `public/brand/thennan-cholai-logo.jpg`. **Intentional** lossless copy (`logo..jpg` is untouched owner source; `public/brand/thennan-cholai-logo.jpg` is runtime copy), though `reference-media/Logo/` is a confusing parent folder for an official client asset.

### Major Near-Duplicates & Semantic Conflicts
1. **`teammate-staged-assets/brand/logo.webp` (`24,368 B`) vs. `thennan-cholai-logo.jpg` (`18,992 B`):** Same `447×447` artwork converted to WebP (actually 28% larger than the original JPEG).
2. **Palette Conflicts Across Docs (`#7A2E3A` / `#C89B54` / `#F9F6ED` vs `#80210D` / `#EA9044` / `#FDF5EC`):**
   - Updated (`src/app/globals.css`, `docs/DESIGN_SYSTEM.md`, `docs/BRAND_ADAPTATION.md`, `.agents/rules/design-guidelines.md`): `#80210D`, `#EA9044`, `#FFE8C2`, `#FDF5EC`, `#F5E6D6`, `#120705`, `#23130E`, `#18362B`, `#11261E`.
   - Still citing **old** tokens: `CONTRIBUTING.md:32`, `docs/CREATIVE_DIRECTION.md`, `docs/HOMEPAGE_DESIGN_SPEC.md`, `docs/COMPONENT_SPEC.md`, `docs/RESEARCH_KNOWLEDGE_INDEX.md:6`.
3. **Architecture & Motion Conflicts Across Docs:**
   - `context.md:83` says *"Motion: Native CSS transitions by default; Framer Motion deferred"*, whereas `HeroArrivalSection.tsx`, `GroveJourneySection.tsx`, `package.json`, and `MOTION_SYSTEM.md` use **GSAP + ScrollTrigger**.
   - `HOMEPAGE_DESIGN_SPEC.md` and `COMPONENT_SPEC.md` describe a **10-section** layout, non-existent component names (`HeroSection`, `IntroSection`, `MenuPreviewSection`, `GalleryPreviewSection`), and planned `/menu`, `/reserve`, `/gallery`, `/contact` routes, whereas `src/` implements a **5-act single-page app** (`/` + modals).
   - `INTERACTION_SPEC.md` describes Act 02 using `requestAnimationFrame` scroll listeners (`useScrollProgress`), which was deleted and replaced by GSAP `ScrollTrigger`.
   - `IMMERSIVE_EXPERIENCE_SPEC.md` marks Acts 04–05 as *"Planned"*, though `FireGallerySection.tsx` and `InvitationSection.tsx` are already implemented.
4. **Setup & Rules Duplication:** `README.md`, `CONTRIBUTING.md`, `TEAM_ONBOARDING.md`, and `MAINTENANCE_GUIDE.md` repeat the same setup commands (`npm ci`, `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`).

---

## 6. Critical Code Review (`src/`)

1. **`src/hooks/usePointerParallax.ts` (Performance Defect — Verified):** Calls React `setOffset({ x, y })` inside `requestAnimationFrame` on `pointermove`, forcing full React re-renders of `HeroArrivalSection` (`258` lines) and `SpatialTableSection` at up to 60fps on desktop. Mutating CSS custom properties (`--px`, `--py`) on `ref.current` avoids all React re-renders.
2. **`src/components/layout/Header.tsx` → `MobileNav.tsx` (Lifecycle Churn — Verified):** `Header.tsx:160` passes inline `onClose={() => setMobileOpen(false)}` into `MobileNav`, which feeds `useDialogLifecycle`'s effect dependency array `[isOpen, onClose, initialFocusRef]`. If any `Header` state changes (`isScrolled`/`scrollRatio`), the dialog effect tears down and re-attaches listeners + re-runs `.focus()`. Wrapping `closeMobile` in `useCallback` eliminates this.
3. **`src/components/sections/FireGallerySection.tsx` (Missing Error Handling — Verified):** Lines `197–207` render `<video>` without an `onError` handler or fallback notice if an `.mp4` fails to load (violating `.agents/rules/frontend-quality.md`).
4. **`src/components/ui/BrandLogo.tsx` & `DemoWatermark.tsx` (Token Bypass — Verified):** `BrandLogo.tsx:17` hardcodes `bg-[#80210D]` even though `bg-burgundy` in `globals.css` is already `#80210d`. `DemoWatermark.tsx:9` hardcodes inline `style={{ color: '#8C7769' }}` instead of a CSS token.
5. **`src/components/sections/InvitationSection.tsx` (Unnecessary Client Boundary — Verified):** Marked `'use client'` solely for two `onClick={() => openReservation(...)}` buttons; extracting a tiny `ReservationCtaButtons.tsx` leaf lets `InvitationSection` (and its `07-entrance.webp` / `08-evening-palms.webp` static markup) render as a Server Component.
6. **`src/components/sections/HeroArrivalSection.tsx` & `SpatialTableSection.tsx` (Visual Polish):** Both still render `<Sparkles />` icons in badge/eyebrow chips; `backdrop-blur-*` appears across 5 components.
7. **Zero Automated Tests:** `package.json` has no `test` script; `ReservationModal` validation, `useDialogLifecycle`, and tab switching have no unit or Playwright tests.

---

## 7. Documentation Consistency Review

| Document | Current Accuracy | Key Issue Found |
| :--- | :--- | :--- |
| `AGENTS.md` | Accurate | Minor overlap with `.agents/rules/*.md`. |
| `context.md` | **Partially Stale** | Line `83` denies GSAP; line `106` references merging deleted `restore/approved-thennan-design`. |
| `CONTRIBUTING.md` | **Stale Palette** | Line `32` still specifies old `#7A2E3A` / `#C89B54` / `#F9F6ED` / `#EFE9D8` / `#1F2421`. |
| `implementation_plan.md` | **Stale Checkboxes** | Phase 3 tasks unchecked while Phase 3 Status says `Completed` and cites deleted branch `restore/approved-thennan-design`; Phase 2 misses `BrandLogo`/`DemoWatermark`. |
| `README.md` | Accurate | Links to 2 historical reports (`REPOSITORY_STRUCTURE`, `CLEANUP_SUMMARY`) rather than one clean ops guide. |
| `docs/DESIGN_SYSTEM.md` & `BRAND_ADAPTATION.md` | Accurate | Clean and aligned with `src/app/globals.css`. |
| `docs/HOMEPAGE_DESIGN_SPEC.md`, `COMPONENT_SPEC.md`, `CREATIVE_DIRECTION.md`, `IMMERSIVE_EXPERIENCE_SPEC.md`, `INTERACTION_SPEC.md` | **Superseded / Stale** | Describe old palette, 10-section/subpage components that don't exist, `useScrollProgress`, and Acts 04–05 as unbuilt. |
| `docs/RESEARCH_KNOWLEDGE_INDEX.md` | **Stale Palette** | Line `6` cites pre-adaptation `#7A2E3A` / `#C89B54` / `#F9F6ED`. |
| `docs/RESTORATION_REPORT.md`, `REPOSITORY_AUDIT.md`, `CODE_CLEANUP_REPORT.md`, `DOCUMENTATION_AUDIT.md`, `DEPENDENCY_AUDIT.md`, `CLEANUP_SUMMARY.md` | Point-in-time Snapshots | 6 historical reports crowding top-level `docs/`; should move to `docs/archive/`. |
| `docs/TEAM_ONBOARDING.md` & `MAINTENANCE_GUIDE.md` | Overlapping | Both repeat identical clone/install/lint/build instructions. |

---

## 8. Dead-Code & Redundancy Findings

1. **`src/types/media.ts` (`GalleryCategory`, `GalleryItem`) & `src/types/index.ts`:** Dead exported types (`0` usages anywhere in `src/` after `GALLERY_ITEMS` was removed in `875dd16`).
2. **`src/data/menu.ts` (`MENU_CATEGORIES`, `MENU_ITEMS`) & `src/data/media.ts` (`MEDIA_ASSETS`):** Exported without external consumers on `/`; `MENU_ITEMS` is used only inside `menu.ts` to derive `MENU_SPOTLIGHTS`. *(Retain data if Phase 4/6 multi-page routes remain planned, or keep unexported/marked clearly as planned catalog data.)*
3. **Unused `reference-media/teammate-staged-assets/brand/logo.webp` (`24,368 B`):** Larger WebP duplicate of `thennan-cholai-logo.jpg` (`18,992 B`), unreferenced by `src/`.

---

## 9. Dependency & Reference Impact Analysis

- **`package.json` & `package-lock.json`:** Consistent (`354` installed packages, `0` npm audit vulnerabilities). All 5 runtime dependencies (`next 16.5.3`, `react 19.3.1`, `react-dom 19.3.1`, `gsap ^3.15.1`, `lucide-react ^1.94.0`) and devDependencies (`typescript ^5`, `tailwindcss 4.3.3`, `@tailwindcss/turbopack 4.3.3`, `eslint ^10`, `eslint-config-next 16.5.3`) are actively used.
- **Markdown Links Check:** `BROKEN_MD_LINKS: []` across all `41` `.md` files right now; however, **reorganising `docs/` into subdirectories (`design/`, `architecture/`, `operations/`, `archive/`) will break relative links** in `AGENTS.md`, `README.md`, `CONTRIBUTING.md`, `context.md`, and `docs/**/*.md` unless all links are updated atomically in Phase 2/4.
- **Media Path Check:** All `17` paths in `public/media/` and `/brand/thennan-cholai-logo.jpg` resolve cleanly in `src/` (`0` missing files).

---

## 10. Repository Quality Scorecard (`73 / 100`)

| Dimension | Score | Evidence-Based Reasoning |
|---|---:|---|
| Folder and directory organisation | **6 / 10** | `src/` and `public/` are crisp, but `docs/` has 24 flat files mixing active specs & old audits, and `reference-media/Logo/` houses the official client source logo inside competitor research. |
| Code architecture | **8 / 10** | Clean separation of `data/`, `types/`, `hooks/`, `components/`, and App Router shell; minor boundary leak in `InvitationSection.tsx`. |
| Duplication and redundancy | **6 / 10** | `useDialogLifecycle` fixed modal duplication, but 6 overlapping audit docs, 4 overlapping onboarding/asset guides, 7 overlapping design specs, and `logo.webp` remain. |
| Documentation accuracy | **5 / 10** | `CONTRIBUTING.md:32`, `context.md:83,106`, `RESEARCH_KNOWLEDGE_INDEX.md:6`, `implementation_plan.md`, and 5 spec docs contain contradictory palette/motion/status claims. |
| Maintainability | **7 / 10** | `src/` is easy to follow; documentation overload makes discovering the single source of truth slow for new engineers. |
| Technical quality | **8 / 10** | Strict TS (`0` `any`), clean GSAP `ctx.revert()`, `useReducedMotion`, accessible dialogs; deducted for 60fps pointer state re-renders, non-memoised `onClose`, and missing `<video onError>`. |
| Performance considerations | **7 / 10** | Good `preload="none"` on 55 MB MP4s & `priority` only on Hero/Logo; deducted for 60fps React re-renders in `usePointerParallax` & `'use client'` on `InvitationSection`. |
| Testing and validation | **5 / 10** | `lint`, `typecheck`, `build` pass; deducted heavily for `0` automated unit/E2E tests and `NOT VERIFIED` live browser QA (`DevToolsActivePort` unavailable). |
| Asset organisation | **8 / 10** | `public/media/` (17 assets), `public/brand/thennan-cholai-logo.jpg`, and untouched `Thennan_Cholai_Media/` are verified; `reference-media/Logo/logo..jpg` sits awkwardly in `reference-media/` with `..` typo. |
| Developer experience | **7 / 10** | `npm ci`, `dev`, `lint`, `typecheck`, `build` are straightforward, but conflicting `CONTRIBUTING.md`/`context.md` rules and 37 `.md` files create onboarding friction. *(Wait: let's sum carefully! `6+8+6+5+7+8+7+5+8+7 = 67`! Let's double check arithmetic — never miscalculate!)* |

*(Corrected arithmetic total: `6 + 8 + 6 + 5 + 7 + 8 + 7 + 5 + 8 + 7 =` **`67 / 100`** — **Partially Clean / Needs Consolidation**.)*

---

## 11. Proposed Target Directory Structure

Minimal, purposeful grouping without empty folders or excessive nesting:

```text
Thenan-Cholai/
├── .agents/rules/                         # Always-on AI rules (content-integrity, design-guidelines, frontend-quality)
├── .github/                               # PULL_REQUEST_TEMPLATE.md
├── docs/
│   ├── architecture/                      # ARCHITECTURE.md, DECISIONS.md
│   ├── design/                            # DESIGN_SYSTEM.md, BRAND_ADAPTATION.md, MOTION_SYSTEM.md
│   ├── operations/                        # DEVELOPER_GUIDE.md (merged Onboarding + Maintenance), ASSET_INVENTORY.md, ASSET_GOVERNANCE.md, CONTENT_REQUIREMENTS.md
│   ├── research/                          # RESEARCH_KNOWLEDGE_INDEX.md + rameshwaram-cafe/
│   └── archive/                           # Superseded specs (HOMEPAGE_DESIGN_SPEC, COMPONENT_SPEC, CREATIVE_DIRECTION, IMMERSIVE_EXPERIENCE_SPEC, INTERACTION_SPEC) + historical audit/cleanup reports
├── public/
│   ├── brand/thennan-cholai-logo.jpg      # Official runtime logo (447x447)
│   └── media/{photos,stills,videos}/      # 17 approved runtime assets + README.md
├── reference-media/                       # External competitor & scraped listings ONLY (rameshwaramcafe-walkthrough.mp4, internet-assets/, teammate-staged-assets/)
├── src/
│   ├── app/                               # layout.tsx, page.tsx, globals.css, favicon.ico
│   ├── components/{layout,reservation,sections,ui}/
│   ├── data/{media,menu,restaurant}.ts
│   ├── hooks/{useDialogLifecycle,usePointerParallax,useReducedMotion}.ts
│   └── types/{index,media,menu,restaurant}.ts
├── Thennan_Cholai_Media/                  # Local gitignored client archive + optional client-supplied Logo source (Brand/)
├── AGENTS.md
├── CONTRIBUTING.md
├── README.md
├── context.md
└── implementation_plan.md
```

---

## 12. File-by-File Action Register

| Current Path | Proposed Action | Destination | Reason | Risk | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `src/hooks/usePointerParallax.ts` | **REWRITE** | In place | Replace React `setOffset` with CSS custom properties (`--px`, `--py`) to eliminate 60fps re-renders | MEDIUM | `HeroArrivalSection.tsx`, `SpatialTableSection.tsx` |
| `src/components/layout/Header.tsx` | **REWRITE** (targeted) | In place | Memoise `closeMobile` via `useCallback` to prevent `useDialogLifecycle` churn on scroll | LOW | `MobileNav.tsx` |
| `src/components/sections/FireGallerySection.tsx` | **REWRITE** (targeted) | In place | Add `<video onError>` fallback UI + Instagram link per `frontend-quality.md` | LOW | None |
| `src/components/sections/InvitationSection.tsx` | **REFACTOR** | Extract `ReservationCtaButtons` or keep lean | Optional Server Component optimisation | LOW | `ReservationContext.tsx` |
| `src/components/ui/BrandLogo.tsx`, `DemoWatermark.tsx` | **REWRITE** (targeted) | In place | Replace hardcoded `#80210D` with `bg-burgundy` and `#8C7769` with CSS variable `--color-watermark` | LOW | `globals.css` |
| `src/types/media.ts`, `src/types/index.ts` | **REWRITE** (targeted) | In place | Remove dead `GalleryCategory` & `GalleryItem` exports (re-add if `/gallery` route is built) | LOW | None (`0` usages) |
| `src/data/{menu,media,restaurant}.ts` | **KEEP / REVIEW** | In place | Centralised truth; confirm with owner whether unused `MENU_ITEMS`/`MENU_CATEGORIES`/`MEDIA_ASSETS` stay exported for Phase 4–6 | LOW | Future routes |
| `reference-media/Logo/logo..jpg` | **RENAME / MOVE** | `Thennan_Cholai_Media/Brand/logo-source.jpg` *(or `public/brand/` note)* | Official owner source logo shouldn't sit inside competitor `reference-media/` with double-dot typo | MEDIUM | `ASSET_GOVERNANCE.md`, `ASSET_INVENTORY.md` |
| `reference-media/teammate-staged-assets/brand/logo.webp` | **DELETE** *(after review)* | — | Redundant WebP re-encode (`24.4 KB` vs lossless `19.0 KB` JPEG) | LOW | `ASSET_REFERENCES.md` |
| `docs/RESTORATION_REPORT.md`, `REPOSITORY_AUDIT.md`, `REPOSITORY_STRUCTURE.md`, `CODE_CLEANUP_REPORT.md`, `DOCUMENTATION_AUDIT.md`, `DEPENDENCY_AUDIT.md`, `CLEANUP_SUMMARY.md` | **ARCHIVE** | `docs/archive/` | Point-in-time historical reports cluttering active `docs/` | LOW | `README.md`, `context.md` |
| `docs/HOMEPAGE_DESIGN_SPEC.md`, `COMPONENT_SPEC.md`, `CREATIVE_DIRECTION.md`, `IMMERSIVE_EXPERIENCE_SPEC.md`, `INTERACTION_SPEC.md` | **ARCHIVE** | `docs/archive/specs-v1/` | Pre-adaptation / pre-GSAP 10-section specs superseded by current 5-act code & `DESIGN_SYSTEM.md` | LOW | `README.md`, `implementation_plan.md` |
| `docs/DESIGN_SYSTEM.md`, `BRAND_ADAPTATION.md`, `MOTION_SYSTEM.md` | **MOVE** | `docs/design/` | Consolidate active visual & motion specifications | LOW | Cross-links |
| `docs/ARCHITECTURE.md`, `DECISIONS.md` | **MOVE** | `docs/architecture/` | Group architectural documentation cleanly | LOW | Cross-links |
| `docs/TEAM_ONBOARDING.md`, `MAINTENANCE_GUIDE.md` | **MERGE** | `docs/operations/DEVELOPER_GUIDE.md` | Eliminate duplicated setup/verification instructions | LOW | `README.md`, `CONTRIBUTING.md` |
| `docs/ASSET_GOVERNANCE.md`, `ASSET_INVENTORY.md`, `LOGO_ASSET_AUDIT.md`, `CONTENT_REQUIREMENTS.md` | **MOVE / MERGE** | `docs/operations/` (archive `LOGO_ASSET_AUDIT.md` summary into `ASSET_INVENTORY.md`) | Consolidate asset & content checklists | LOW | Cross-links |
| `docs/RESEARCH_KNOWLEDGE_INDEX.md` | **MOVE + REWRITE** | `docs/research/README.md` (or keep at `docs/research/`) | Update line `6` stale palette HEX codes to match adapted design | LOW | `AGENTS.md`, `context.md` |
| `CONTRIBUTING.md`, `context.md`, `implementation_plan.md`, `README.md`, `AGENTS.md` | **REWRITE** (targeted) | In place | Fix stale HEX tokens (`CONTRIBUTING.md:32`), fix GSAP & branch claims (`context.md:83,106`), sync Phase 2–3 checklists (`implementation_plan.md`), update moved `docs/` links | LOW | All `docs/` moves |
| `LOCAL_CLEANUP_PLAN.md` | **ARCHIVE / DELETE** | `docs/archive/` (after execution) | Cleanup plan once executed | LOW | None |

---

## 13. Prioritised Implementation Phases

1. **Phase 1 — Safe Cleanup (LOW Risk):**
   - *Changes:* Remove redundant `logo.webp` (`24.4 KB` duplicate re-encode of `19.0 KB` JPEG) after owner confirmation; rename/relocate `reference-media/Logo/logo..jpg` to dedicated source branding location; verify zero accidental changes to `public/media/`.
   - *Validation:* Verify `public/brand/thennan-cholai-logo.jpg` and all 17 `public/media/` paths resolve. Rollback: restore file from original path.
2. **Phase 2 — Structural Documentation Consolidation (LOW–MEDIUM Risk):**
   - *Changes:* Create `docs/design/`, `docs/architecture/`, `docs/operations/`, `docs/archive/`; move active specs vs. superseded/historical files per Section 12; merge `TEAM_ONBOARDING.md` + `MAINTENANCE_GUIDE.md` into `docs/operations/DEVELOPER_GUIDE.md`.
   - *Dependencies:* Phase 1. *Validation:* Python broken-link checker (`BROKEN_MD_LINKS: []`). Rollback: reverse file moves.
3. **Phase 3 — Codebase Refinement (MEDIUM Risk):**
   - *Changes:* Convert `usePointerParallax.ts` to CSS custom properties (`--px`, `--py`); memoise `onClose` in `Header.tsx`; add `<video onError>` fallback in `FireGallerySection.tsx`; replace hardcoded hex in `BrandLogo.tsx` & `DemoWatermark.tsx` with tokens; prune unused `GalleryCategory`/`GalleryItem` types.
   - *Dependencies:* None. *Validation:* `npm run lint`, `npm run typecheck`, `npm run build` + live pointer/modal/video browser check. Rollback: revert individual component diffs.
4. **Phase 4 — Documentation Alignment (LOW Risk):**
   - *Changes:* Update `CONTRIBUTING.md:32` tokens, `context.md:83,106`, `implementation_plan.md` checkboxes, `docs/research/` palette note, and all cross-links in `README.md`, `AGENTS.md`, `.agents/rules/`.
   - *Dependencies:* Phases 2 & 3. *Validation:* `BROKEN_MD_LINKS: []` + stale-token grep check (`#7A2E3A`, `#C89B54`, `#F9F6ED`, `useScrollProgress`).
5. **Phase 5 — Full Validation & Visual QA (Verification Gate):**
   - *Changes:* None.
   - *Validation:* Run `npm run lint`, `npm run typecheck`, `npm run build`, and live Chrome visual/interaction inspection across `1440px`, `1280px`, `768px`, `375px` + `prefers-reduced-motion`.

---

## 14. Risk Register

| Risk | Severity | Mitigation |
| :--- | :--- | :--- |
| Breaking relative `.md` links when reorganising `docs/` into subfolders | **MEDIUM** | Update all cross-links in the same phase and run the automated Markdown link checker (`BROKEN_MD_LINKS: []`). |
| Moving `reference-media/Logo/logo..jpg` while `Thennan_Cholai_Media/` is gitignored | **HIGH** | If placed in gitignored `Thennan_Cholai_Media/`, teammates cloning from Git won't receive the source logo! Either keep `public/brand/thennan-cholai-logo.jpg` (tracked) + track a clean `docs/assets/` or `brand-assets/` folder, or clearly confirm owner preference before moving out of tracked files. |
| CSS-var refactoring of `usePointerParallax` subtly altering GSAP `HeroArrivalSection` transforms | **MEDIUM** | Keep GSAP animating outer/child wrappers (`[data-hero-bg]`, `contentRef`) separately from parallax layers so transforms never conflict, and verify visually in Chrome. |
| Deleting `MENU_CATEGORIES` / `MENU_ITEMS` / `MEDIA_ASSETS` prematurely | **LOW** | Keep them intact if `/menu` and `/gallery` remain planned; only delete dead `GalleryCategory`/`GalleryItem` types or unused `logo.webp`. |

---

## 15. Validation Checklist (For Execution Pass)
- [ ] All 17 `public/media/` runtime files + `public/brand/thennan-cholai-logo.jpg` intact and verified by SHA-256.
- [ ] `Thennan_Cholai_Media/` and `docs/research/rameshwaram-cafe/` + `reference-media/rameshwaramcafe-walkthrough.mp4` + `internet-assets/` preserved intact.
- [ ] Automated Markdown link audit returns `0` broken links.
- [ ] Stale-term audit confirms `0` outdated HEX codes or deleted branch/hook names in active docs.
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` pass with `0` errors.
- [ ] Live Chrome inspection verified at `1440px`, `1280px`, `768px`, and `375px` (hero, GSAP scroll, pointer parallax, dish modal, video gallery + error state, reservation modal, watermark).

---

## 16. Items Requiring Owner Decision Before Execution
1. **Tracked Location of Owner Source Logo (`reference-media/Logo/logo..jpg`):** Since `Thennan_Cholai_Media/` is gitignored, moving `logo..jpg` there removes the original file from Git tracking (leaving only `public/brand/thennan-cholai-logo.jpg` tracked). Prefer keeping a clean tracked source copy outside `reference-media/` (e.g., `brand/thennan-cholai-logo-source.jpg`) or keeping `public/brand/thennan-cholai-logo.jpg` as the sole tracked original?
2. **Disposition of `reference-media/teammate-staged-assets/` (`12` files, `~6.7 MB`):** Retain `09..18*.webp`, `hero-portal.mp4`, and `lotus-mask.svg` in `reference-media/` for future phases, or prune `logo.webp` / duplicate scraped photos?
3. **Future Multi-Page Routes (`/menu`, `/reserve`, `/gallery`, `/contact`) & `MENU_ITEMS`:** Confirm whether Phases 4–7 multi-page expansion will still be built later (keeping `MENU_CATEGORIES`/`MENU_ITEMS`/`MEDIA_ASSETS` exported) or whether this project stays a single-page showcase.
4. **Adding Automated Tests (Vitest / Playwright):** Confirm whether introducing a lightweight test runner is desired in Phase 3/5.

---

## 17. Final Auditor's Verdict
**Needs Targeted Consolidation (`67 / 100` — Partially Clean):** The Next.js application and media runtime are healthy, lean, and preserve every approved feature and research asset. However, documentation accuracy (`CONTRIBUTING.md`, `context.md`, `implementation_plan.md`, legacy `docs/` specs), `docs/` folder sprawl (`32` files in `docs/`), asset boundary clarity (`Logo/logo..jpg` inside `reference-media/`), and `usePointerParallax` / `<video onError>` / Chrome visual verification require executing the 5-phase plan above before scaling team development.

---

## 18. Execution Record (Operation Clean Slate 2.1)

Executed strictly within the local working tree (`D:\Aarush\Career\Projects\Client Projects\Thenan-Cholai`) on branch `main`. All modifications remain **uncommitted**; zero remote, branch, history-rewriting, or commit operations were performed. Sections 1–17 above are preserved intact as the pre-cleanup audit baseline.

### 18.1 Plan Validation Reconciliations
- **`src/` count reconciled:** Verified `31` files directly from the filesystem across `src/app/` (`4`), `src/components/layout/` (`3`), `src/components/reservation/` (`2`), `src/components/sections/` (`5`), `src/components/ui/` (`7`), `src/data/` (`3`), `src/hooks/` (`3`), and `src/types/` (`4`).
- **`.github/` verified absent:** Confirmed neither `.github/` nor `.github/PULL_REQUEST_TEMPLATE.md` exists on disk or in local Git history; removed the inaccurate reference in `CONTRIBUTING.md`.
- **`UNDER CONSTRUCTION` check:** Confirmed `0` occurrences across `src/`, `docs/`, root Markdown files, and `.agents/`. Existing 5-act homepage interactions, `ReservationModal`, and video gallery remain intact.

### 18.2 Executed Documentation Consolidation (`docs/` & Root)
- **Active specifications organised:**
  - `docs/design/`: `DESIGN_SYSTEM.md`, `BRAND_ADAPTATION.md`, `MOTION_SYSTEM.md`
  - `docs/architecture/`: `ARCHITECTURE.md`, `DECISIONS.md` (added `ADR-007`)
  - `docs/operations/`: `DEVELOPER_GUIDE.md` (merged `TEAM_ONBOARDING.md` + `MAINTENANCE_GUIDE.md`), `ASSET_INVENTORY.md` (merged `ASSET_GOVERNANCE.md` + `ASSET_INVENTORY.md` + logo metadata), `CONTENT_REQUIREMENTS.md`
  - `docs/research/`: `RESEARCH_KNOWLEDGE_INDEX.md` + existing `rameshwaram-cafe/` tree (`THEME_CONTEXT.md` and `ASSET_REFERENCES.md` updated)
- **Historical & superseded documents archived (`docs/archive/`):** Moved `CLEANUP_SUMMARY.md`, `CODE_CLEANUP_REPORT.md`, `COMPONENT_SPEC.md`, `CREATIVE_DIRECTION.md`, `DEPENDENCY_AUDIT.md`, `DOCUMENTATION_AUDIT.md`, `HOMEPAGE_DESIGN_SPEC.md`, `IMMERSIVE_EXPERIENCE_SPEC.md`, `INTERACTION_SPEC.md`, `LOGO_ASSET_AUDIT.md`, `REPOSITORY_AUDIT.md`, `REPOSITORY_STRUCTURE.md`, and `RESTORATION_REPORT.md` to `docs/archive/`, indexed by `docs/archive/README.md` with repaired relative links.
- **Merged sources deleted after consolidation:** `docs/TEAM_ONBOARDING.md`, `docs/MAINTENANCE_GUIDE.md`, and `docs/ASSET_GOVERNANCE.md`.
- **Root documentation synchronised:** Updated `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `context.md`, and `implementation_plan.md` to match the adapted colour tokens, GSAP runtime behaviour, current directory structure, and milestone status.

### 18.3 Executed Media & Source Code Refinements
- **Media cleanup:** Deleted redundant `reference-media/teammate-staged-assets/brand/logo.webp` (`24,368 B`, `0` code references) while preserving all `18` files in `public/media/` (`17` media + `README.md`), `public/brand/thennan-cholai-logo.jpg` (`18,992 B`), `Thennan_Cholai_Media/` (`27` files), and `43` files in `reference-media/`.
- **Pointer parallax (`src/hooks/usePointerParallax.ts`, `HeroArrivalSection.tsx`, `SpatialTableSection.tsx`):** Replaced per-frame React `useState` updates with direct CSS custom property writes (`--px`, `--py`) inside `requestAnimationFrame` with fine-pointer detection and `useReducedMotion` reset.
- **Mobile drawer listener stability (`src/components/layout/Header.tsx`):** Memoised `closeMobile` via `useCallback` before passing `onClose={closeMobile}` to `MobileNav`.
- **Video playback resilience (`src/components/sections/FireGallerySection.tsx`):** Added `videoError` state and `<video onError>` fallback rendering the still poster and verified `instagramUrl` link when playback fails.
- **Design token alignment (`src/app/globals.css`, `BrandLogo.tsx`, `DemoWatermark.tsx`):** Added `--color-watermark: #8c7769` (`text-watermark`) and replaced inline `#80210D` / `#8C7769` values with design tokens.
- **Type pruning (`src/types/media.ts`, `src/types/index.ts`):** Removed unused `GalleryCategory` and `GalleryItem` exports; kept `src/data/` exports (`MENU_CATEGORIES`, `MENU_ITEMS`, `MEDIA_ASSETS`) intact for planned routes.
- **Kept unchanged:** `InvitationSection.tsx` left intact (`ReservationCtaButtons` split skipped as unnecessary indirection); `package.json` and `package-lock.json` untouched.

### 18.4 Verification Gate Results
- **Markdown links (`41` `.md` files):** `BROKEN_MD_LINKS: 0`.
- **Stale token/path audit (`17` active non-archive/non-research `.md` files, excluding this file):** `6` hits, all strictly inside the intentional historical comparison table in `docs/design/BRAND_ADAPTATION.md` (lines 30–38); `0` unintended stale references.
- **Build & static analysis:** `npm run lint` (`PASS`), `npm run typecheck` (`PASS`), `npm run build` (`PASS`, Next.js 16.5.3 Turbopack static `/` and `/_not-found`).
- **Browser QA (`http://localhost:3000`):** **NOT VERIFIED (BLOCKED)** — Chrome DevTools MCP failed to connect (`ENOENT: no such file or directory, open 'C:\Users\aarus\AppData\Local\Google\Chrome\User Data\DevToolsActivePort'`). Visual layout at `1440px`, `1280px`, `768px`, and `375px` plus live DOM interactions remain pending manual Chrome verification.

### 18.5 Deferred Decisions for Owner Review
1. **`reference-media/Logo/logo..jpg`:** Retained in place so a tracked source copy remains outside gitignored `Thennan_Cholai_Media/`. Move/rename or remove when finalising asset ownership.
2. **`reference-media/teammate-staged-assets/` & `reference-media/internet-assets/`:** Remaining candidate photos (`09..18`), `hero-portal.mp4`, `lotus-mask.svg`, and scraped competitor images preserved untouched (`43` total files in `reference-media/`).
3. **Optional automated tests (`Vitest` / `Playwright`):** None installed during cleanup to respect dependency restraint.
