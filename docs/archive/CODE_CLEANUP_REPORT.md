# Code Cleanup Report

Summary of dead-code elimination, component consolidation, and data centralisation executed on `chore/repository-cleanup`.

---

## 1. Dead Code & Unused Assets Removed
| Item Removed | Type | Proof of Non-Use / Redundancy |
| :--- | :--- | :--- |
| `src/hooks/useScrollProgress.ts` | Unused Hook | `0` imports anywhere in `src/` after `GroveJourneySection` migrated to GSAP `ScrollTrigger`. |
| `public/{file,globe,next,vercel,window}.svg` | Unused Starter Assets | `0` references anywhere in `src/` (leftover `create-next-app` files). |
| `GALLERY_ITEMS` in `src/data/media.ts` | Unused Data Export | Replaced with actively consumed `VIDEO_REELS` export. |
| `export` on `ButtonProps` in `src/components/ui/Button.tsx` | Unused Export | Type was only needed internally within `Button.tsx`. |

## 2. Duplicated Logic Consolidated
- **Created [`src/hooks/useDialogLifecycle.ts`](../../src/hooks/useDialogLifecycle.ts):** Consolidated identical `Escape`-key listener, `document.body.style.overflow = 'hidden'` scroll lock, initial focus placement, and focus restoration on close across **4 components**:
  1. `src/components/layout/MobileNav.tsx` (also gained focus restoration on close)
  2. `src/components/reservation/ReservationModal.tsx`
  3. `src/components/sections/FireGallerySection.tsx`
  4. `src/components/sections/SpatialTableSection.tsx`
- **Centralised Spotlight Menu Data:** Moved the hardcoded `SPOTLIGHTS` array out of `SpatialTableSection.tsx` into `MENU_SPOTLIGHTS` inside [`src/data/menu.ts`](../../src/data/menu.ts) (typed via `MenuSpotlight` in [`src/types/menu.ts`](../../src/types/menu.ts)) and derived item lists directly from `MENU_ITEMS`.
- **Centralised Reel Filter:** Exported `VIDEO_REELS` directly from [`src/data/media.ts`](../../src/data/media.ts) for `FireGallerySection.tsx`.

## 3. Preserved Intact
All 5 homepage acts, GSAP staggered entrance & pinned Day-to-Dusk `ScrollTrigger` sequence, CSS 3D pointer parallax & dish card tilt, `DemoWatermark`, official `BrandLogo`, and `prefers-reduced-motion` safeguards remain functionally and visually identical.
