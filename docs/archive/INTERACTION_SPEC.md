# Interaction Specification — Signature Interactions

---

## Signature Interaction 1: Dimensional Hero Perspective Stage (Act 01)
- **Purpose:** Create immediate spatial depth upon arrival without obscuring restaurant photography.
- **Behaviour:**
  - Desktop (fine pointer, motion enabled): Moving the cursor gently shifts the background garden (`01-garden-at-night.webp`), foreground botanical palm silhouettes, and the central typographic lockup at subtly different Z-depths.
  - Mobile / Reduced Motion: Renders as a composed, static-depth editorial frame with a subtle warm lantern ambience.
- **Fallback:** Fully readable and navigable with zero JS.

## Signature Interaction 2: Scroll-Driven Grove Depth Reveal (Act 02)
- **Purpose:** Visually enact *Entering the Grove* as the visitor scrolls from the twilight hero into the daylight garden (`05-garden-daylight.webp`) and private tent dining (`03-tent-dining.webp`, `06-tent-view.webp`).
- **Behaviour:**
  - Tracks element scroll progress (`0 → 1`) via `requestAnimationFrame` passive scroll listener.
  - Smoothly transitions `05-garden-daylight.webp` from a slightly recessed perspective plane (`scale(0.93)`, `rotateX(3deg)`) to full-plane alignment (`scale(1)`, `rotateX(0deg)`), while offsetting the paired tent photographs on distinct vertical speeds.
- **Fallback:** Under `prefers-reduced-motion`, frames render at resting `scale(1)` with no 3D rotation.

## Signature Interaction 3: Spatial Culinary & Dining Explorer (Act 03)
- **Purpose:** Allow visitors to explore Thennan Cholai's signature offerings (`Traditional Banana Leaf Meals`, `Dragon Chicken`, `House Curries`, `Private Tent Dining`) through an interactive dimensional stage rather than a static 3-card row.
- **Behaviour:**
  - Left column: Interactive selector list with keyboard arrow/tab support (`aria-selected`), dietary/category tags, and factual source notes (signage/reel).
  - Right column: Large dimensional photograph frame with subtle 3D hover tilt (`±3deg` on desktop), warm brass corner accents, and smooth cross-fade between selected items.
  - Mobile: Clean horizontal/stacked selector pills above a `4:3` photograph frame.
- **Content Integrity:** Displays only confirmed dishes and genuine client media; pricing is honestly marked as *Pending Client Confirmation*.

