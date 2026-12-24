# Immersive Experience Specification — Enter the Grove

> **Scope:** Five-act spatial narrative for the Thennan Cholai homepage, with **Acts 01–03** prioritised for the first live visual slice.

---

## Act Structure

### ACT 01: THE ARRIVAL (Implemented in Slice 1)
- **Atmosphere:** Full-viewport (`100svh`) twilight garden immersion.
- **Spatial Composition:**
  - **Layer 0 (Deep Background):** `01-garden-at-night.webp` with subtle `translate3d` depth parallax.
  - **Layer 1 (Atmospheric Lighting):** Soft radial warm-gold lantern glow (`rgba(200, 155, 84, 0.16)`) + directional `#11261E` forest scrim for WCAG AA contrast.
  - **Layer 2 (Botanical Depth Frame):** Subtle foreground palm-frond silhouettes at viewport corners moving at a slightly higher parallax factor (`1.4x`) than the background photo, creating unmistakable 3D depth without obscuring the restaurant.
  - **Layer 3 (Dimensional Typography Plane):** Oversized `Cormorant Garamond` headline (`Thennan Cholai`), `Noto Sans Tamil` script (`தென்னஞ்சோலை`), and `Suvaiyin Sorgam` tagline with subtle `perspective(1200px)` response on desktop pointer movement.
- **Entry & Prompt:** Restrained vertical scroll cue inviting the visitor to *Enter the Grove*.

### ACT 02: ENTER THE GROVE (Implemented in Slice 1)
- **Atmosphere:** Transition from twilight arrival into the lush daylight garden and private tent sanctuary.
- **Spatial Composition:**
  - Scroll-driven **Grove Depth Stage**: As the user scrolls into Act 02, `05-garden-daylight.webp` (`16:9`) expands smoothly from a framed perspective plane (`scale(0.92)` / `rotateX(3deg)`) into full editorial presence, revealing the tropical coconut-grove lawn.
  - **Asymmetric Tent & Garden Split:** Paired `03-tent-dining.webp` (`3:4` portrait) and `06-tent-view.webp` (`3:2` landscape) arranged on distinct Z-planes with subtle scroll-linked vertical offset.

### ACT 03: THE TABLE (Implemented as Interactive Spatial Preview in Slice 1)
- **Atmosphere:** Warm `#18362B` Deep Forest dining room showcasing culinary craft.
- **Spatial Composition:**
  - **Interactive Spatial Dish & Zone Explorer:** Visitors can switch between signature dining highlights (`Traditional Banana Leaf Meals`, `Dragon Chicken`, `House Curries & Gravies`, and `Private Tent Dining`) with 3D perspective card tilt and smooth cross-fade transitions, using strictly verified client media and zero fabricated prices.

### ACT 04: THE FIRE (Planned — Next Milestone)
- Integration of vertical `9:16` cooking & tour reels (`01-restaurant-tour.mp4`, `02-dragon-chicken.mp4`, `03-elaneer-payasam.mp4`, `04-betel-drink.mp4`) with `preload="none"` and `Stills/*.jpg` posters.

### ACT 05: THE EXPERIENCE (Planned — Next Milestone)
- Direct pathways to Digital Menu (`/menu`), Simulated Table Reservation (`/reserve`), Full Gallery (`/gallery`), and Coimbatore Location (`/contact`).

