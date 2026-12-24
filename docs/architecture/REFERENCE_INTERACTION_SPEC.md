# Reference Interaction & Motion Specification (`Phase 00`)

> **Purpose:** Documents the interactive mechanics, scroll choreography, pointer/touch behaviour, state machines, and technical edge-case protections observed across `reference-media/rameshwaramcafe-walkthrough.mp4` (`00:00–03:06`).  
> **Companion Specs:** [`REFERENCE_STORYBOARD.md`](./REFERENCE_STORYBOARD.md) · [`REFERENCE_GAP_ANALYSIS.md`](./REFERENCE_GAP_ANALYSIS.md) · [`COCONUT_CANOPY_MOTION_SPEC.md`](../design/COCONUT_CANOPY_MOTION_SPEC.md).

---

## 1. Motion Architecture & Global Rules

| Dimension | Reference Observation (`00:00–03:06`) | Thennan Cholai Engineering Standard |
| :--- | :--- | :--- |
| **Scroll Choreography Engine** | GSAP + `ScrollTrigger` handles viewport pinning (`pin: true, scrub: true`), Hero mask scaling, and horizontal storytelling timeline (`xPercent`). | Keep GSAP `ScrollTrigger` strictly scoped via `gsap.context()` inside `useEffect`, gated on desktop (`>= 1024px`) via `gsap.matchMedia()`, with mandatory `ctx.revert()` on unmount/route switch. |
| **Smooth Momentum vs Native** | Gentle Inertia/Lenis-like wheel glide during long horizontal and vertical storytelling. | Prefer clean native vertical scroll with `ScrollTrigger` scrub interpolation (`scrub: 0.65`–`1`) over heavy third-party scroll hijacking unless justified; disable smooth scroll automatically under `prefers-reduced-motion: reduce`. |
| **GPU-Only Animated Properties** | Scales, vertical/horizontal translates, opacity fades, gentle node rotation (`Transform` + `Opacity` + `SVG/CSS Mask`). | Animate **only** `transform`, `opacity`, and SVG/CSS `clip`/`mask` transforms. Never animate `width`, `height`, `top`, `left`, or `margin` during 60fps scroll scrubs. |
| **Easing & Timing** | Editorial reveals `~500–750ms`; crisp control hover transitions `~200ms`; continuous linear (`ease: 'none'`) inside ScrollTrigger scrubbers. | Use `power3.out` / `cubic-bezier(0.22, 1, 0.36, 1)` for entrances and `ease: 'none'` for all `scrub: true` ScrollTrigger timelines. |
| **Reduced-Motion Compliance** | Non-pinned static alternatives required for accessibility. | Reuse `src/hooks/useReducedMotion.ts` to skip pinning/scrubbing/rotations and render readable, full-opacity resting compositions immediately. |

---

## 2. Feature-by-Feature Interaction Specifications

### 2.1 Bilateral Scroll-Hide Header (`00:00–00:25`, `02:05–02:16`)
- **State Machine (`4` states):**
  1. `AT_TOP` (`scrollY <= 12` on `/`): `translateY(0)`, fully transparent surface (`bg-transparent`), sits cleanly over Hero flanks without visual bar edge.
  2. `INITIAL_SCROLL` (subtle transition as Hero scrolls): Brief frosted veil or immediate transition threshold.
  3. `SCROLL_DOWN` (`deltaY > +8px && scrollY > 80`): `-translate-y-full pointer-events-none` — hides cleanly upward so pinned ScrollTrigger Hero mask expansion (`00:05–00:25`) and Timeline `200px` numerals (`00:48–01:52`) never collide with fixed chrome.
  4. `SCROLL_UP` (`deltaY < -8px && scrollY > 80`): `translate-y-0 bg-cream/92 backdrop-blur-sm border-b border-sand-border/60` — re-appears cleanly with high contrast.
- **Route Change Safety:** Reset visibility cleanly (`translateY(0)`) whenever `usePathname()` changes so navigating to `/about`, `/menu`, or `/contact` never leaves the header stuck hidden.
- **Active Link Feedback:** Active route (`pathname === link.href`) receives `#80210D` (light bar) / `#EA9044` (dark overlay) indicator; never rely solely on colour (add `aria-current="page"` and subtle underline/weight emphasis).
- **Mobile Drawer Interaction:** Below `1024px`, single left toggle opens `#120705` Obsidian-Crimson full-screen drawer via `useDialogLifecycle` (auto-focus close button, `Escape` closes, body scroll locks, focus restores to trigger button on close).

### 2.2 Pinned Hero Silhouette Video Portal (`00:00–00:25`)
- **Preloader / Entrance Sequence (`00:00–00:04`):** Subtle central crest reveal transitions quickly (`< 600ms`) so LCP/Hero headline renders without artificial blocking spinners.
- **Looping Video Controls:** `<video autoPlay muted loop playsInline>` inside center silhouette mask paired with an accessible bottom-corner Pause/Play button (`aria-pressed`, `aria-label="Pause ambient video"`) and `<video onError>` poster still fallback.
- **Pinned Scrub Behaviour (`00:05–00:25`):**
  - Desktop (`>= 1024px`, `!reducedMotion`): Outer hero stage (`100svh`) pins via `ScrollTrigger` (`pin: true, scrub: 0.65, anticipatePin: 1`) while the silhouette mask layer scales smoothly (`scale(1)` → `scale(4.5+)`, `transform-origin` centered inside open canopy core — detailed geometrically in [`COCONUT_CANOPY_MOTION_SPEC.md`](../design/COCONUT_CANOPY_MOTION_SPEC.md)), expanding the culinary/garden footage cleanly to `100vw × 100svh` edge-to-edge before releasing downward.
  - Contrast Protection: Replace the walkthrough's broken `mix-blend-mode: difference` (`00:14`, `00:23–00:24`) with static `#FFFDF9`/`#FFE8C2` display ink layered above a soft localized central dark gradient scrim (`rgba(18,7,5,0.45) → transparent`) so readability never shifts blue.

### 2.3 Ghost Circular Outline CTA (`( ↗ ) Label` — Global)
- **Resting State:** Inline `flex items-center gap-3`; `40×40px` rounded-full `1px solid` hairline outline circle containing `ArrowUpRight` (`16×16px`), beside clean medium `Plus Jakarta Sans` label.
- **Hover / Focus-Visible State:** Border fills subtle tint or shifts colour to `#80210D` (light canvas) / `#EA9044` (dark canvas), text shifts matching colour, arrow icon translates diagonally (`translate-x-0.5 -translate-y-0.5`, `duration-200`). Minimum interactive target height `44px`.

### 2.4 Centered Dish Carousel (`00:39–00:43`)
- **Controls:** Circular prev (`<`) / next (`>`) outline buttons (`44×44px` minimum accessible target), keyboard `ArrowLeft`/`ArrowRight` support when focused inside carousel region, plus horizontal touch swipe (`touchAction: 'pan-y'`) on mobile.
- **Transition Choreography:** Slide index wraps smoothly (`(index ± 1 + len) % len`); active dish crossfades (`opacity` + crisp `translateX(±16px -> 0)`), diagonal `56px` italic phrases swap gracefully, and `aria-live="polite"` region announces the active dish title without interrupting focus.

### 2.5 Photography Mosaic (`00:43–00:48`)
- **Desktop (`>= 768px`):** Static `2 + 4 + 4` sharp grid (`0px` radius); pointer hover triggers gentle internal image zoom (`scale-[1.03] duration-500 ease-out`) inside `overflow-hidden` clip strictly under `@media (hover: hover)`.
- **Mobile (`<= 767px`):** Transforms seamlessly into horizontal snap track (`flex overflow-x-auto snap-x snap-mandatory`) allowing natural horizontal touch swiping without clipping text.

### 2.6 Horizontal Pinned Storytelling Timeline (`00:48–01:52`)
- **Desktop Track (`>= 1024px`, `!reducedMotion`):**
  - Pin outer `100svh` section (`ScrollTrigger pin: true, scrub: 1, invalidateOnRefresh: true`).
  - Calculate exact `scrollDistance = track.scrollWidth - viewportWidth` dynamically so zero blank dark margin trails after the final cluster.
  - Scrub `x: -scrollDistance` along horizontal track containing alternating above/below axis cards, continuous `1px` axis rule, and circular node badges whose *sikku kolam* SVG glyphs rotate slowly (`rotation: 360 * scrubProgress`) synchronously with scroll.
  - **Keyboard & Focus Rule:** Focusing any `( ↗ )` CTA inside the horizontal track via `Tab` must remain reachable (avoid offscreen negative visibility traps; scroll or sync active item into view if focused).
- **Tablet / Mobile & Reduced Motion (`< 1024px`):** Vertical card flow arranged chronologically/spatially along a subtle vertical or clean stacked layout (`no pin`, zero horizontal body overflow).

### 2.7 Guest Voices Staggered Dual Columns (`01:52–02:01`)
- **Sticky Center Lock:** Parent container uses **`overflow-x: clip`** (critical: `overflow-x: hidden` breaks `position: sticky` in CSS!) so the center column (`top: 28vh`) stays pinned smoothly while left & right columns of `#F5E6D6` borderless cards scroll asymmetrically past it.
- **Collision Guard:** Enforce explicit `min-width` / `gap-8 lg:gap-14` horizontal margin between center sticky text and outer columns so quotes never touch sticky typography at `1280px`.

### 2.8 Multi-Page Interactive Patterns (`/about`, `/menu`, `/gallery`, `/contact`, `/reserve`)
- **Monogram Pillars Stepper (`/about`, `02:20–02:27`):** Horizontal `T · H · E · N · N · A · N` button track centered through a static golden `#EA9044` double-diamond *sikku kolam* frame (`role="tablist"` / `role="tab"`, `aria-selected`, keyboard arrow support). Selecting/activating any letter slides/centers that letter inside the frame and transitions the pillar title and concise summary below.
- **Philosophy Carousel (`/about`, `02:31`):** 2-column image+text switcher with dot pagination indicators + prev/next circular buttons.
- **Menu Alternating Strips & Dish Inquiry Tray (`/menu`, `02:37–02:57`):** Cream & dark category strips paired with unobtrusive underlined search/dietary filters; optional non-transactional `"Inquiry List"` drawer allowing guests to collect preferred dishes for WhatsApp/phone consultation if approved in Phase 01.
- **Contact Form & Reel Feature Strip (`/contact`, `02:58–03:02`):** Accessible client-validated dark `#120705` form (`1px solid rgba(255,255,255,0.2)` bottom/outline inputs, clear `DEMO PREVIEW` / static dispatch options) + horizontal featured video carousel playing genuine `.mp4` reels (`preload="none"`, `onError` Instagram fallback) inside accessible `useDialogLifecycle` modal.
