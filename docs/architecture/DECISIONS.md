# Architectural Decision Log

Lightweight record of key technical and design decisions for the Thennan Cholai demonstration project.

---

## ADR-001: Next.js 16 App Router + TypeScript + Tailwind CSS v4 + `lucide-react`
- **Context:** Need a fast, maintainable frontend foundation for a restaurant demonstration website.
- **Chosen Approach:** Next.js `16.5.3` (App Router), React `19.3.1`, TypeScript (`strict: true`), Tailwind CSS `4.3.3`, and `lucide-react` managed via `npm`.
- **Consequences:** Static `○` prerendering with zero server database requirements.

## ADR-002: Preserve Raw Archives Untouched & Serve Optimised Copies from `public/`
- **Context:** Client media arrived in `Thennan_Cholai_Media/` (`Originals/`, `Web/`, `Stills/`, `Videos/`) and `reference-media/Logo/logo..jpg`.
- **Chosen Approach:** Keep originals untouched; serve web-optimised copies from `public/media/` (`.gitignore` excludes `Thennan_Cholai_Media/`) and `public/brand/thennan-cholai-logo.jpg`.
- **Consequences:** Fast runtime delivery with zero risk to source originals.

## ADR-003: Static Local Data Layer & Simulated Reservations for Demo
- **Context:** Prospective-client sales demonstration with unconfirmed pricing/contact details.
- **Chosen Approach:** Store verified items in `src/data/*.ts` with `null` placeholders for unknown fields, and implement `ReservationModal` as an explicit frontend simulation.
- **Consequences:** Zero fabricated claims and straightforward future production wiring.

## ADR-004: GSAP + ScrollTrigger + Native CSS 3D for Immersive Storytelling
- **Context:** Need reliable pinned Day-to-Dusk scroll choreography and staggered hero reveals without WebGL overhead.
- **Chosen Approach:** Use `gsap` (`ScrollTrigger` with `gsap.context()` & `gsap.matchMedia()`) alongside native CSS 3D transforms and `usePointerParallax`, bypassing animations under `prefers-reduced-motion`.
- **Consequences:** Smooth 60fps desktop storytelling with safe mobile and reduced-motion fallbacks.

## ADR-005: Brand Identity Adaptation Using Official Logo & Harmonised Palette
- **Context:** Owner supplied `reference-media/Logo/logo..jpg` (`#80210D` Temple Red, `#EA9044` Saffron Gold, `#FFE8C2` Cream Peach) alongside teammate theme research (`docs/research/rameshwaram-cafe/THEME_CONTEXT.md`).
- **Chosen Approach:** Integrate the official logo via `BrandLogo.tsx` and adapt global tokens (`#FDF5EC` Cream-Peach, `#F5E6D6` Sand-Peach, `#80210D` Temple Red, `#EA9044` Saffron Gold, `#120705` Obsidian-Crimson, retaining `#18362B`/`#11261E` Forest Canopy for garden/hero bands) while preserving the 5-act **Enter the Grove** composition.
- **Consequences:** Authentic brand alignment without discarding the approved spatial layout.

## ADR-006: Shared `useDialogLifecycle` Hook for Modals & Drawers
- **Context:** `MobileNav`, `ReservationModal`, `FireGallerySection`, and `SpatialTableSection` duplicated identical `Escape`, body scroll-lock, and focus-restoration logic.
- **Chosen Approach:** Consolidate into `src/hooks/useDialogLifecycle.ts`.
- **Consequences:** Single accessible implementation across all dialogs and drawers.

## ADR-007: CSS-Variable Pointer Parallax & Consolidated Documentation Structure
- **Context:** `usePointerParallax` previously called `setState` inside `requestAnimationFrame`, causing 60fps React re-renders; meanwhile `docs/` accumulated 24 flat files with stale specs and historical reports mixed together.
- **Chosen Approach:** Update `usePointerParallax` to mutate `--px` / `--py` CSS custom properties directly on `ref.current`, and organise `docs/` into `design/`, `architecture/`, `operations/`, `research/`, and `archive/`.
- **Consequences:** Zero React re-renders on pointer movement and clear single-source-of-truth documentation paths.

## ADR-008: Rameshwaram Cafe Reference Recreation Programme (Phases 00–14)
- **Context:** Project direction evolved from retaining the pre-existing *Enter the Grove* layout (`04d666a` / `9a3a148`) to recreating the visual rhythm, layout structure, bilateral header/footer geometry, pinned animations, horizontal storytelling track, and multi-page routes shown in `reference-media/rameshwaramcafe-walkthrough.mp4` using authentic Thennan Cholai branding and assets.
- **Chosen Approach:** Inspect the complete `03:06` walkthrough video in two passes (`docs/architecture/REFERENCE_STORYBOARD.md`), audit every existing file in `src/` against the walkthrough, and replace the temporary *Enter the Grove* governance restriction with a single canonical 15-phase roadmap (`implementation_plan.md`, `PHASE-00` through `PHASE-14`). Keep `src/` stable until Phase 01 and Phase 02 complete sequentially.
- **Consequences:** Single unified recreation target across docs and code, explicit separation from competitor branding/assets (`0%` copied competitor imagery/copy/logos), and dependency-gated iterative execution.
