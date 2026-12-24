# Responsive, Accessibility & Performance Specification (`Phase 02`)

> **Scope:** Cross-viewport responsive architecture, WCAG AA accessibility standards, media loading protections, GSAP lifecycle stability, and reduced-motion rules governing **Phases 03–14**.

---

## 1. Breakpoint Adaptation Matrix

| Viewport Range | Label | Layout & Behaviour Rules |
| :--- | :--- | :--- |
| **`320px – 639px`** | **Mobile (`default` / `sm`)** | Single-column editorial flow (`px-5 py-16`); Header collapses to symmetric bar (`Menu \| Crest \| Reserve`) + full-screen `#120705` `MobileNav`; Hero canopy viewport stationary (`260–340px`, **zero GSAP pin**); Collage removes negative margins; Mosaic turns into horizontal snap strip (`78vw` tiles); Timeline un-pins cleanly into vertical milestone clusters; Guest Voices renders un-pinned header above 1-col `#F5E6D6` cards; Footer centers cleanly. Zero horizontal overflow (`scrollWidth <= innerWidth`). |
| **`640px – 1023px`** | **Tablet (`sm` / `md`)** | Balanced 2-column content grids (`px-8 py-20`); Mosaic may hold clean 2-col or 2+4 alignment smoothly; Hero and Timeline remain **un-pinned** (`< 1024px` guard) so iPad scroll inertia and portrait rotations remain glitch-free. |
| **`1024px – 1279px`** | **Compact Laptop (`lg`)** | Desktop layouts engage (`gsap.matchMedia('(min-width: 1024px)')` activates Hero Canopy pin & Timeline horizontal pin); Bilateral Header switches to `grid-cols-[1fr_auto_1fr]`; negative-margin Collage tightens (`lg:-ml-24`) and Guest Voices center gutter preserves `>= 48px` clearance so cards never touch center headline (`01:55` guard). |
| **`1280px – 1600px+`** | **Full Editorial Desktop (`xl`)** | Reference `1600×850` / `1440×900` benchmark proportions (`max-w-[1280px]`, `120–150px` section padding, `200px` Timeline numerals, `2+4+4` Mosaic grid, generous breathing whitespace). |

---

## 2. Accessibility & WCAG AA Compliance

1. **Keyboard Navigation & Focus Management:**
   - Every modal (`ReservationModal`, Gallery/Video lightbox, Dish modal) and `MobileNav` **must** use [`useDialogLifecycle.ts`](../../src/hooks/useDialogLifecycle.ts) for `Escape` closing, initial focus placement, background scroll lock, and return-focus restoration.
   - Carousel controls (`Phase 07` Dish Carousel, `/about` Philosophy Carousel & Monogram Stepper) support `ArrowLeft` / `ArrowRight` keyboard switching, `aria-live="polite"` status text, and visible `focus-visible:ring-2` outlines matching surface polarity (`ring-burgundy` on light, `ring-gold` on dark).
   - Skip-to-main-content (`Skip to main content`, `#main-content`) visually hidden until focused at top of DOM order before fixed `<Header>`.
   - Pinned Timeline CTAs remain `Tab`-reachable without trapping focus behind off-screen horizontal overflows (on focus of any Timeline item, gently align/scroll if inside ScrollTrigger bounds or preserve valid sequential focus order).
2. **Colour Contrast Rules (`WCAG AA`):**
   - Body copy (`Plus Jakarta Sans` `16px`) maintains `>= 4.5:1` (`#23130E` & `#5E473E` on `#FDF5EC` / `#F5E6D6`; `#FFFDF9` & `#D6C3B6` on `#120705`).
   - Display serif text floating above bright food/panorama media (`Hero Canopy` & `Phase 06 Panorama`) must sit above an explicit localized contrast scrim (`rgba(18,7,5,0.46–0.58)`). **Never rely on unguarded `mix-blend-mode: difference`.**
3. **Interactive Hit Targets & Semantic Landmarks:**
   - All buttons, circular `<`/`>` controls, Ghost CTAs, social icon links, and menu tabs enforce minimum `44×44px` hit dimensions (`min-h-[44px] min-w-[44px]`).
   - One `<h1>` per route; sequential `<h2>` → `<h3>` hierarchy; meaningful non-generic `alt` text for every photograph.

---

## 3. Reduced Motion Policy (`prefers-reduced-motion: reduce`)

1. All GSAP `ScrollTrigger` pinning (`Phase 04 Hero Portal`, `Phase 09 Horizontal Timeline`) and rotation/scrub tweens are **completely bypassed** when `useReducedMotion()` is `true`.
2. Sections reveal instantly at `opacity: 1` and `transform: none` without hidden content locked behind scroll intersections.
3. CSS smooth scrolling (`html { scroll-behavior: smooth }`) disables cleanly (`scroll-behavior: auto`), and Hero looping video switches cleanly to static high-resolution photography (`01-garden-at-night.webp` / `09-lawn-golden-hour.webp`) inside the stationary Coconut Canopy aperture.

---

## 4. Performance, Media Loading & Lifecycle Engineering

1. **GSAP ScrollTrigger Hygiene Across App Router Navigation:**
   - Wrap all ScrollTriggers in `gsap.context(() => { ... }, containerRef)` paired with `gsap.matchMedia()`. Always return `() => ctx.revert()` in `useEffect` cleanup so client `<Link>` navigation cleanly removes injected `pin-spacer` wrappers before painting the next page.
   - Avoid mixing CSS `transition-transform` on the exact same DOM node scrubbed by GSAP (`Lesson confirmed in Operation Clean Slate 2.2`).
2. **Sticky Container Overflow Rule (`Guest Voices`):**
   - Page/section wrappers enclosing `position: sticky` columns **must use `overflow-x: clip`** (never `overflow-x: hidden`), preventing broken sticky pins while blocking accidental horizontal scrollbars.
3. **Image & Video Budgeting:**
   - **Above-the-fold priority (`priority`):** Set `priority` strictly on Header logo and Hero fallback poster/first view image (and first hero image on `/about` / `/menu`). Keep every gallery/mosaic/timeline `Next/Image` lazy with accurate responsive `sizes` strings matching actual column layout widths.
   - **Video Guards:** Gallery `9:16` reels (`54.27 MB` combined) use `preload="none"` + local `.jpg` posters, loading streams strictly on user click inside the lightbox; Hero loop video uses muted `preload="metadata"` + explicit Pause toggle + `<video onError>` poster fallback (`<= 4.5 MB` size cap).
4. **Touch Ergonomics:**
   - Horizontal swipe galleries (`Mosaic Mobile`, `Carousel`, `Video Strip`) preserve vertical page scroll with `touch-action: pan-y` + native CSS scroll snap (`snap-x snap-mandatory`), avoiding JS event traps that block browser scroll.
