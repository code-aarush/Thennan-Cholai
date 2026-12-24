# Signature Coconut Canopy Motion & Reveal Specification (`Phase 02`)

> **Scope:** Rigorous engineering & geometric blueprint for **Phase 04 (Cinematic Hero Portal)** (`00:00–00:25`), replacing Rameshwaram's expanding 8-petal lotus video portal with Thennan Cholai's original twin coconut-palm silhouette (`COCONUT_CANOPY_DESIGN_SPEC.md`).  
> **Mandate:** Eliminate arbitrary guesswork before Phase 04 implementation by defining exact container geometry, SVG masking architecture, transform-origin mathematics, ScrollTrigger scrub tuning, and fallback safeguards.

---

## 1. Visual Anatomy & Key States

```text
STATE 1: LANDING (progress = 0.0)        STATE 2: MID SCRUB (progress = 0.45)    STATE 3: FULL BLEED (progress = 0.85..1.0)
┌──────────────────────────────┐        ┌──────────────────────────────┐        ┌──────────────────────────────┐
│ Home · About  [C]  Menu · Ct │        │        (Header Hidden)       │        │        (Header Hidden)       │
│                              │        │     \  /   \  *  /   \  /    │        │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│       \  /      \  /         │        │    __\/_____\/____\/__       │        │▓▓▓▓▓▓   Welcome to    ▓▓▓▓▓▓▓│
│     (░░Video░░Canopy░░)      │        │  /▓▓▓▓▓  Welcome to  ▓▓▓▓▓\  │        │▓▓▓▓▓  Thennan Cholai  ▓▓▓▓▓▓▓│
│       `░░Welcome░to░░`       │        │ │▓▓▓▓  Thennan Cholai  ▓▓▓▓│ │        │▓▓▓▓▓ Suvaiyin Sorgam  ▓▓▓▓▓▓▓│
│      ░░Thennan░Cholai░░      │        │  \▓▓▓▓ Suvaiyin Sorgam▓▓▓▓/  │        │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│         │ │      │ │         │        │      │ │          │ │        │        │▓▓▓▓▓  Unpins cleanly  ▓▓▓▓▓▓▓│
│        _/_\_    _/_\_        │        │      │ │          │ │        │        │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│       SCROLL TO EXPLORE      │        └──────────────────────────────┘        └──────────────────────────────┘
└──────────────────────────────┘
  #FDF5EC wide cream flanks                Canopy crown window expands             100vw × 100svh crisp full video
```

---

## 2. Container Geometry & Aspect Ratios

| Element | Desktop (`>= 1024px`) | Tablet (`768px–1023px`) | Mobile (`<= 767px`) |
| :--- | :--- | :--- | :--- |
| **Pinned Outer Stage (`section`)** | `h-[100svh] w-full relative overflow-hidden bg-cream` | `min-h-[92svh] w-full relative overflow-hidden bg-cream` | `min-h-[85svh] w-full relative overflow-hidden bg-cream` |
| **Video Media Layer** | `inset-0 w-full h-full object-cover` (`16:9` / `3:2` `hero-portal.mp4`, `1080×720`) | `inset-0 w-full h-full object-cover` | `h-[62svh]` or `aspect-[4/5]` cleanly framed within cream flanks |
| **Contrast Scrim Overlay** | Subtle centered radial gradient inside canopy bounds (`rgba(18,7,5,0.46) 0% → rgba(18,7,5,0.18) 52% → transparent`) keeping edge-flank `#FDF5EC` bright and typography razor-sharp! | Same | Soft scrim (`rgba(18,7,5,0.45)`) inside video/card frame |
| **Initial Canopy Mask Aperture** | `w-[min(46vw, 560px)] aspect-square` (`380px–560px` range across `1024px–1600px`) | `w-[min(58vw, 480px)] aspect-square` | `w-[clamp(260px, 78vw, 360px)] aspect-square` |
| **Hero Typography Overlay** | Dead-center `z-20` flex column (`max-w-3xl text-center`), static `#FFFDF9` H1 + `#FFE8C2` italic *Suvaiyin Sorgam* (NO `mix-blend-mode: difference`) | Same (`h1: 52px`) | `z-20` crisp `#FFFDF9` over silhouette / high-contrast `#23130E` if styled below mask on narrow static fallback |

---

## 3. SVG Masking Strategy Evaluation (No Raster Blur or Scale Distortion)

Look closely at **3 architectural candidates** evaluated for scaling an intricate jagged tree silhouette from `scale(1)` to `scale(5+)`:

| Strategy | Mechanism | Advantages | Critical Flaw / Constraint |
| :--- | :--- | :--- | :--- |
| **Option A: CSS `mask-image: url(...)` on Video Wrapper** | Animates `transform: scale(1 → 5)` on outer wrapper holding `<video>` + CSS `mask-image`. | Zero inline DOM bloat. | **Two defects:** (1) Scaling the wrapper ALSO scales the `<video>` `5×`, pixelating `1080×720` footage; (2) Chrome/Safari frequently cache `mask-image` as a `~560px` bitmap texture at frame 0, blurring palm fronds badly when zoomed `4–5×`! |
| **Option B: Animated CSS `mask-size`** | Keeps `<video>` at `100vw×100svh` stationary and scrubs `mask-size: 520px → 3200px`. | Video resolution remains crisp `100%`. | Triggers non-composited CSS `mask-size` **paint/re-rasterization** every scroll frame; janky on Retina/4K panels. |
| **Option C (RECOMMENDED): Full-Viewport Composited `#FDF5EC` Overlay Curtain Using Vector `<svg><mask><g>` Transform** | `<video>` sits cleanly stationary at `inset-0 w-full h-full object-cover`. Directly over it sits a lightweight `100vw × 100svh` `#FDF5EC` curtain whose transparency hole is cut by `public/brand/coconut-canopy-mask` `<g>` geometry scaled via GPU `transform` inside SVG coordinate space (`will-change: transform`) — OR inverted `<svg viewBox>` outer cream layer whose inner cut path scales natively as crisp vector geometry (`<= 12` DOM nodes). | **Zero video zooming (`1:1` native pixels always crisp!)**, **razor-sharp infinite vector frond edges at `scale = 5x`**, **GPU `transform`-only scrub**, zero pixelation or seam clipping across `16:9` / `1600×850` / ultrawide screens! | Must verify cross-browser SVG `<mask>` / even-odd compound `<path d="M outer-rect ... M inner-canopy ...">` performance in Chromium + WebKit cleanly using an even-odd `<path fill="#FDF5EC" fill-rule="evenodd">`! *(Even better: single `<svg className="w-full h-full">` using a cream overlay `<path>` for the outer screen + `translate/scale` group around the vector canopy cutout! Wait — testing both `evenodd` `<svg>` path vs SVG `<mask>` in Phase 04 visual QA confirms smoothness immediately!)* |

**Recommended Winner for Phase 04:**
Use a **two-layer Stationary Video + Scaled Vector Cream Curtain** (`#FDF5EC` background overlay with crisp vector cutout driven by `GSAP ScrollTrigger`), **paired with `transform-origin: 50% 34%`** targeting the solid merged upper palm crown!

---

## 4. Scroll Mathematics, Pinning & Transition Choreography

### Geometric Expansion Formula (Why Fixed Numbers Are Avoided)
Instead of hardcoding an arbitrary magic scale like `3.8`, calculate required final expansion cleanly from actual viewport geometry at resize/`ScrollTrigger.refresh()`:
- Let initial canopy bounding circle inside `1000×1000` have minimum clear crown radius `R_core ≈ 220` units centered around `(500, 340)`.
- Let rendered square aperture box at `progress = 0` have pixel width `W_box = min(viewportWidth * 0.46, 560)`.
- To guarantee the solid core completely covers the farthest viewport corner (`dx = viewportWidth / 2`, `dy = viewportHeight * 0.66` from canopy crown `(50vw, 34vh)`):
  - **`R_pixel_core = W_box * (220 / 1000)`**
  - **`D_max = hypot(viewportWidth * 0.5, viewportHeight * 0.66)`**
  - **`targetScale = (D_max / R_pixel_core) * 1.15`** *(~`4.6` at `1600×850`, automatically adapting cleanly on `1280×720`, `1920×1080`, and `2560×1440` monitors without leaving cream corners visible!)*
- Plus, in final tail (`progress: 0.78 → 1.0`), crossfade the cream curtain's `opacity: 1 → 0` over the top/edge corners as a secondary safety guarantee so `100%` of the frame is open video before unpinning!

### Timeline Parameters (`gsap.matchMedia('(min-width: 1024px)')`)
- **Trigger & Pin:** `trigger: stageRef`, `start: 'top top'`, `end: '+=150%'` *(equivalent ~`1.5×` viewport scroll height yielding smooth `~4–6s` deliberate scroll pacing without sluggish trapping; finalize feel visually against `00:05–00:25`)*, `pin: true`, `scrub: 0.65`, `anticipatePin: 1`, `invalidateOnRefresh: true`.
- **Parallax Layer Harmony During Expansion:**
  - `0.00 → 0.12`: Bottom `SCROLL TO EXPLORE` micro-copy fades (`opacity: 1 → 0`, `y: 0 → 10`).
  - `0.05 → 0.85`: Canopy vector curtain group scales cleanly (`scale(1) → scale(targetScale)` around `(50%, 34%)`), smoothly expanding fiery culinary wok / grove motion across viewport while video remains stationary `scale(1) → scale(1.06)` slight breathe.
  - `0.78 → 0.96`: Any residual curtain border fades smoothly (`opacity: 1 → 0`), guaranteeing `100%` full-bleed motion frame.
  - `0.96 → 1.00`: Hold brief beat edge-to-edge, then ScrollTrigger unpins cleanly into **Phase 05 Asymmetric Culinary Collage** (`bg-[#FDF5EC]` scrolls naturally up over bottom edge or slides cleanly below Hero bottom border).

---

## 5. Mobile, Video Playback & Accessibility Fallbacks

1. **Tablet & Mobile (`< 1024px`):**
   - `gsap.matchMedia()` bypasses sticky vertical pinning (`pin: false`) to prevent iOS/Android Safari scrollbar height thrashing.
   - Displays static full-opacity `#FDF5EC` frame showcasing the centered crisp Coconut Canopy silhouette filled with muted looping `hero-portal.mp4` (or poster photo on cellular save-data/error), centered typography stack cleanly readable, and clean vertical scroll directly to Section 2.
2. **`prefers-reduced-motion: reduce`:**
   - Skips `ScrollTrigger` pin and animated curtain scale completely.
   - Pauses `<video>` autoplay cleanly and displays high-res crisp poster photography (`01-garden-at-night.webp` or `09-lawn-golden-hour.webp`) framed thoughtfully inside the full static Coconut Canopy artwork + legible serif title.
3. **Playback Controls & Video Error Resilience:**
   - Provide a subtle bottom-right circular `36–44px` Pause/Play button (`Pause` / `Play` icon from `lucide-react`, `aria-label`, `aria-pressed`) while video plays; clicking switches video pause state seamlessly.
   - Wire `<video onError>` directly to state so corrupted codecs / offline blocks seamlessly render crisp `<Image src="/media/photos/01-garden-at-night.webp" priority />` inside the exact canopy aperture without blank black holes.
