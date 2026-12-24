# Asset Governance & Inventory — Thennan Cholai

Unified governance policy and verified inventory for client media, official branding, and external research assets.

---

## 1. Four-Tier Asset Separation Policy
| Tier | Location | Tracked in Git | Serving & Modification Policy |
| :--- | :--- | :--- | :--- |
| **A. Original Client Archive** | `Thennan_Cholai_Media/` (`Originals/`, `Web/`, `Stills/`, `Videos/`, `Source.txt`, `Gallery.html`) | Excluded via `.gitignore` | **Never modify, rename, compress, or delete.** Local archival backup only. |
| **B. Runtime Client Media** | `public/media/` (`8` `.webp` photos, `5` `.jpg` stills, `4` `.mp4` reels) | Yes (`17` media + `README.md`) | Served at `/media/...`. Videos must use `preload="none"` + `Stills/*.jpg` poster + fallback UI on error. |
| **C. Official Brand Logo** | Source: `reference-media/Logo/logo..jpg`<br>Runtime: `public/brand/thennan-cholai-logo.jpg` | Yes | Rendered via `src/components/ui/BrandLogo.tsx` (`447×447` JPEG `RGB`, `1:1`, `rounded-sm`, no circular crop). |
| **D. External Research Media** | `reference-media/rameshwaramcafe-walkthrough.mp4`, `internet-assets/`, `teammate-staged-assets/` | Yes | **Reference only.** Never serve competitor images or unapproved assets on the live website. |

> **Rights & Attribution Note:** `Thennan_Cholai_Media/Source.txt` and `Gallery.html` flag photos (Google Maps) and reels (`@thennancholai`, `@thefoodiechefff`) as requiring client confirmation of photographer, footage, and music permissions before public production launch.

---

## 2. Official Brand Logo Details
- **Owner Source File:** `reference-media/Logo/logo..jpg` (preserved untouched; note original double-dot filename).
- **Runtime File:** `public/brand/thennan-cholai-logo.jpg` (`18,992 B`, `447 × 447 px`, `1:1`, JPEG `RGB`, `sha256: 66e54888c4f7`, zero transparency).
- **Artwork:** Two cream coconut palms (`#FBE0B8`), serif `"Thennan Cholai"` in saffron (`#EA9044`), `"SUVAIYIN SORGAM"`, inside a Tamil *sikku kolam* border on Temple Red (`#80210D`).

---

## 3. Client Photographs (`Originals/` & `Web/` → `public/media/photos/`)
*(Format note: Initial brief listed `04-curry` as `.jpg` and reel stills as `.webp`; in the actual archive `04-curry.webp` is in `Web/`/`public/media/photos/` and all 5 reel stills are `.jpg`. Zero assets are missing.)*

| # | Filename | Orig → WebP Size | Dimensions (Orig → WebP) | Aspect Ratio | Category | Placement & Quality Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `01-garden-at-night` | 3,615.6 KB → 521.3 KB | 4000×3000 → 1920×1440 | 4:3 | Exterior / Night | Hero arrival background (`priority`). Crisp landscape. |
| 2 | `02-banana-leaf-meal` | 10,704.1 KB → 371.1 KB | 5120×3635 → 1920×1363 | ~1.41:1 | Food / Meals | Act 03 Spatial Dish Explorer (`Meals`). |
| 3 | `03-tent-dining` | 2,842.6 KB → 185.3 KB | 3072×4096 → 1200×1600 | 3:4 | Private Tent | Act 02 asymmetric tent card (portrait). |
| 4 | `04-curry` | 360.4 KB → 257.6 KB | 1518×1365 → 1518×1365 | ~1.11:1 | Food / Non-Veg | Act 03 Dish Explorer (`Nallampatti Naatukozhi`). Lower-res source; keep in medium cards. |
| 5 | `05-garden-daylight` | 3,780.5 KB → 552.3 KB | 4160×2340 → 1920×1080 | 16:9 | Exterior / Daylight | Act 02 pinned Grove Day-to-Dusk stage. |
| 6 | `06-tent-view` | 1,063.7 KB → 247.6 KB | 3600×2401 → 1920×1281 | 3:2 | Private Tent | Act 02 paired tent card. |
| 7 | `07-entrance` | 1,787.4 KB → 476.0 KB | 3600×2401 → 1920×1281 | 3:2 | Exterior / Entrance | Act 05 Coimbatore Location section. |
| 8 | `08-evening-palms` | 2,969.4 KB → 258.3 KB | 4096×3072 → 1920×1440 | 4:3 | Exterior / Palms | Act 02 pinned Dusk state & Act 05 Reservation banner. |

---

## 4. Reel Still Frames (`Stills/` → `public/media/stills/`)

| # | Filename | File Size | Dimensions | Aspect Ratio | Usage & Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 9 | `dragon-chicken.jpg` | 236.1 KB | 1080×1920 | 9:16 | Poster for `02-dragon-chicken.mp4` + Act 03 Dragon Chicken dish spotlight. |
| 10 | `evening-refreshment.jpg` | 156.3 KB | 1080×1920 | 9:16 | Poster for `04-betel-drink.mp4` + Act 03 beverages spotlight. |
| 11 | `night-tour.jpg` | 112.3 KB | 1080×1920 | 9:16 | Poster for `01-restaurant-tour.mp4`. |
| 12 | `tent-lawn.jpg` | 134.1 KB | 720×1280 | 9:16 | Poster for `03-elaneer-payasam.mp4` (720p HD). |
| 13 | `wok.jpg` | 210.9 KB | 1080×1920 | 9:16 | Kitchen action frame (available for future `/gallery` route). |

---

## 5. Client Videos (`Videos/` → `public/media/videos/`)

| # | Filename | File Size | Dimensions | Duration | Creator (`Gallery.html`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `01-restaurant-tour.mp4` | 19.3 MB (20,250,129 B) | 1080×1920 (9:16) | 31.88s | `@thefoodiechefff` |
| 2 | `02-dragon-chicken.mp4` | 26.9 MB (28,230,882 B) | 1080×1920 (9:16) | 35.99s | `@thennancholai` |
| 3 | `03-elaneer-payasam.mp4` | 4.9 MB (5,134,425 B) | 720×1280 (9:16) | 27.98s | `@thennancholai` |
| 4 | `04-betel-drink.mp4` | 3.1 MB (3,284,896 B) | 1080×1920 (9:16) | 17.81s | `@thennancholai` |
