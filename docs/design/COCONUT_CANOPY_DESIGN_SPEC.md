# Coconut Canopy Silhouette Mask Design Specification (`Phase 01`)

> **Objective:** Replace Rameshwaram Cafe's proprietary 8-petal floral lotus cutout (`lotus-mask.svg`) with an **authentic, original twin coconut-palm & *sikku kolam* silhouette mask (`public/brand/coconut-canopy-mask.svg`)** grounded in Thennan Cholai's verified brand emblem and Tamil hospitality identity.  
> **IP & Licensing Integrity:** No separate watermarked twin-palm reference file exists on disk in the repository or user upload cache; **no watermarked stock silhouette may ever be traced verbatim or shipped in runtime assets**. All vector paths below are original geometric specifications derived directly from Thennan Cholai's verified brand mark and coconut-grove photography.

---

## 1. Visual Forensic Inspection of Brand & Grove References

### 1.1 Official Brand Logo & Reel End-Cards (`public/brand/thennan-cholai-logo.jpg`, `district-bar-menu-2.webp`, `03/04.mp4` outros)
Visual inspection of the `447×447` JPEG logo and high-resolution bar-menu print proves Thennan Cholai's visual emblem follows clear proportional rules:
- **Asymmetric Twin Palms:** Two adjacent coconut palms grow from a narrow paired base:
  - **Primary (Left) Palm:** Taller slender trunk arching gracefully upward (`~8–12°` S-bend leaning gently right at crown height), supporting **`8–9` radiating feathery pinnate fronds** drooping outward around the apex plus small clustered coconut fruit nodes beneath the petiole base.
  - **Secondary (Right) Palm:** Shorter companion palm (`~70–75%` height of left trunk), leaning subtly rightward (`~18–24°` natural outward curve), crowning just below the right skirt of the taller palm with **`7–8` radiating fronds**.
- **Framing Motif:** Official brand cards frame this twin-palm mark inside a continuous rounded **Tamil *sikku kolam* double-loop border**.

### 1.2 Teammate-Staged `lotus-mask.svg` Audit (`940 B`, `1000×1000` viewBox)
Inspection of `reference-media/teammate-staged-assets/brand/lotus-mask.svg` confirms:
- Comprises concentric `<circle r="245/355">` cores surrounded by 8 symmetric rotated `<ellipse rx="145" ry="230">` petals (`45°` increments).
- **Verdict — REJECT FOR FINAL PRODUCTION:** Geometrically mirrors Rameshwaram Cafe's trademark floral crest (`00:00–00:25`) rather than Thennan Cholai's coastal/coconut grove brand (`தென்னஞ்சோலை` = "Coconut Grove").

### 1.3 Garden Coconut Photographs (`01`, `05`, `08`, `09`, `13`, `18`)
Across all courtyard photos, Thennan Cholai's real physical silhouette combines tall vertical/gently curved trunks rising from landscaped grass mounds into overlapping umbrella-like frond fans high above guests (`~60%` upper canopy zone, `~40%` open-air trunk & lawn zone).

---

## 2. Geometric Challenge: Why Tree Silhouettes Differ From Compact Floral Masks

A compact 8-petal lotus (`r ≈ 485` inside `1000×1000`) has **`> 70%` continuous central open area**, making `scale(1) → scale(3.8)` trivial around `(50%, 50%)`.

By contrast, two realistic palms painted strictly as **thin spiky leaves and thin skinny trunks** would cause **two fatal defects** when used as a video portal mask:
1. **Before Scrolling (`scale = 1`):** Thin trunks/fronds allow only fragmented hairline slivers of video to show through — hiding the footage and breaking contrast behind the large serif H1.
2. **During Scroll Expansion (`scale = 1 → 4.5+`):** Scaling an asymmetric tree from dead center (`50% 50%`) zooms onto gaps *between* separated trunk stalks, leaving awkward black/cream pillars blocking viewport corners!

**Engineered Geometric Solution — The Unified Lush Coconut Canopy Silhouette:**
Instead of spindly skeleton twigs, sculpt an **expansive, lush, continuous intertwined canopy + broad grounded hillock silhouette** (`solid opaque black #000` alpha interior) framed with crisp pinnate outer frond serrations, uniting both palms across a generous central overlapping crown:

```text
  viewBox = "0 0 1000 1000"  (Safe hero aperture zone)

         . * ` ~ (Pinnate Frond Tips Top Edge) ~ ` * .
      *    - _   -  *  Solid Continuous Upper  *  -   _ -    *
    *  Left Crown      Overlapping Lush Canopy     Right Crown *
   *   (9 Fronds)    <--- Dense Open Window --->   (7 Fronds)   *
    ` * .  \_    __     [Transform-Origin]     __    _/  . * `
             \  /   `-.      (50%, 38%)      .-`   \  /
              | |      \   Tapered Twins    /      | |
              | |       |  (Curved Trunks) |       | |
             /   \     /                    \     /   \
        ____/_____\___/______Grounded Mound__\___/_____\____
```

---

## 3. Exact Vector Morphology Specification (`coconut-canopy-mask.svg`)

| Parameter | Specification Value | Geometric & Visual Rationale |
| :--- | :--- | :--- |
| **`viewBox` & Alignment** | `0 0 1000 1000`, `preserveAspectRatio="xMidYMid meet"` | Matches square wrapper dimensions cleanly (`1:1`) with predictable zoom math. |
| **Overall Bounding Envelope** | Width: `880px` (`x: 60–940`) · Height: `880px` (`y: 55–935`) | Reserves `>= 5.5%` breathable inner safety margin on all 4 sides inside SVG edges. |
| **Interconnected Canopy Fill Area** | **Upper Crown Core (`y: 120–560`, `x: 160–840`)** merges left & right inner frond arches cleanly without hollow internal cutouts inside the core | Guarantees crisp, readable, unbroken hero video playback directly behind `Thennan Cholai` centered typography and clears `100%` of viewport corners when scaled from upper-center `(50%, 34%)`. |
| **Frond Count & Distribution** | **Primary Left Palm (`cx ≈ 395, cy ≈ 255`):** `9` arched fronds radiating `215°` (left outer droop to inner top-right merge).<br>**Secondary Right Palm (`cx ≈ 635, cy ≈ 330`):** `7` arched fronds radiating `200°` (sweeping downward-right + interlocking left canopy). | Preserves unmistakable **two-palm family asymmetry** echoing `thennan-cholai-logo.jpg` while reading boldly as a coconut grove. |
| **Leaflet & Notch Separation** | Crisp serrated outer feather notches (`depth: 32–58px`, `pitch: 24–38px`, smooth Bézier arcs, min valley stroke `>= 10px`) | Reads clearly as tropical coconut fronds even at mobile `280px` thumbnail size without muddy pixel aliasing or micro-spikes. |
| **Trunk Curvature & Stance** | **Left Trunk:** Smooth S-taper from `44px` neck (`y=300`) widening to `88px` base (`y=835`), slight graceful S-curve rightward lean.<br>**Right Trunk:** Emerges at shared base (`y=835`), curves smoothly outward right (`38px` neck → `74px` base).<br>**Inter-Trunk Window:** Either clean shaded coastal hillock (`y: 775–935`, soft gentle dome) + optional subtle lower crescent gap OR filled unified twin-stem plinth. *(Recommend clean low-arch hillock at `y: 760–920` joining trunks seamlessly so NO separate detached islands exist anywhere in mask!)* | Thin hairlines never get pixelated; curved silhouettes feel organic and distinctly South Indian. |
| **Grounded Base / Root Structure** | Curved earth-mound / tufted grass hillock base (`x: 240–760, y: 785–925`) with subtle grass blade contours at edges | Grounds both palm trunks cleanly so the silhouette sits intentionally on `#FDF5EC` without floating or terminating in flat straight cuts. |
| **Negative Space Around Portal (Hero Top Screen)** | `~26%–30%` uninterrupted `#FDF5EC` cream canvas flanks on left/right at `1440×900` (`min(62vw, 560px)`) | Recreates the calm, airy gallery-like landing elegance (`00:00–00:05`) before scrolling. |
| **Transform Origin for Expansion** | **`transform-origin: 50% 34%`** *(exact optical centroid of solid merged upper canopy core!)* | Scaling `scale(1) → scale(4.8–5.5)` expands straight out through solid opaque crown core (`y=120–560`, `x=160–840`) rather than thin lower trunk gap! Exact factor verified geometrically in [`COCONUT_CANOPY_MOTION_SPEC.md`](./COCONUT_CANOPY_MOTION_SPEC.md). |
| **Responsive Adaptation** | **Desktop (`>= 1024px`):** `clamp(380px, 42vw, 580px)` centered silhouette inside `100svh` pinned stage.<br>**Mobile (`<= 767px`):** `clamp(260px, 78vw, 360px)` cleanly framing title without clipping palm crowns at `375×812`. | Keeps unmistakable silhouette identity across `320px–1600px` without overflowing viewport edges. |

---

## 4. Supporting Original Vector Motifs Needed (`Phase 01` Deliverable Checklist for SVG Authoring)

Alongside `public/brand/coconut-canopy-mask.svg`, three lightweight original vectors keep all visual slots `100%` authentic to Thennan Cholai:
1. **`public/brand/sikku-kolam-rosette.svg`** — Symmetrical square/8-loop South Indian *sikku kolam* line-art disc for the Dish Carousel halo interior (`Phase 07`) and horizontal Timeline rotating node icons (`Phase 09`).
2. **`public/brand/kolam-watermark.svg`** — Delicate `1px`-stroke left-cropped architectural *sikku kolam* + twin-palm corner motif (`<= 10%` opacity on `#FDF5EC`) for the Heritage Story left edge (`Phase 06`) and `/menu` hero heading backdrop (`Phase 12`).
3. **`public/brand/organic-horizon-blend.svg`** — Asymmetric hand-drawn torn/deckled horizontal contour mask (`100%` width seamless viewBox) bridging `#FDF5EC` cream → `09-lawn-golden-hour.webp` twilight grove → `#120705` Obsidian-Crimson (`Phase 06`).
