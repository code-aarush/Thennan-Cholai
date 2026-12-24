# Video Asset Forensic Analysis (`Phase 01`)

> **Methodology:** Every local `.mp4` container (`6` total files across `public/media/videos/` and `reference-media/`) was structurally parsed for codec/resolution/FPS/duration AND inspected visually frame-by-frame to evaluate hero suitability, burned-in overlays, motion quality, and web delivery constraints.

---

## 1. Complete Empirical Video Inventory

| Asset Path | File Size | Duration | Resolution | Aspect Ratio | Codec | Frames | FPS | Category |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `reference-media/rameshwaramcafe-walkthrough.mp4` | `47,511,133 B` (`45.3 MB`) | `186.47s` (`03:06`) | `1600×850` | `~1.88:1` | `avc1` (H.264) | `5,594` | `30.00` | Reference Walkthrough (Benchmark Only) |
| `reference-media/teammate-staged-assets/videos/hero-portal.mp4` | `4,471,689 B` (`4.26 MB`) | `14.37s` | `1080×720` | `3:2` | `avc1` (H.264) | `431` | `30.00` | Teammate-Staged Loop (Derived from `02-dragon-chicken.mp4` `18.3s–32.6s`) |
| `public/media/videos/01-restaurant-tour.mp4` | `20,250,129 B` (`19.31 MB`) | `31.88s` | `1080×1920` | `9:16` | `avc1` (H.264) | `956` | `30.00` | Approved Runtime Reel (`@thefoodiechefff`) |
| `public/media/videos/02-dragon-chicken.mp4` | `28,230,882 B` (`26.92 MB`) | `35.99s` | `1080×1920` | `9:16` | `avc1` (H.264) | `1,798` | `50.00` | Approved Runtime Reel (`@thennancholai`) |
| `public/media/videos/03-elaneer-payasam.mp4` | `5,134,425 B` (`4.90 MB`) | `27.98s` | `720×1280` | `9:16` | `avc1` (H.264) | `839` | `30.00` | Approved Runtime Reel (`@thennancholai`) |
| `public/media/videos/04-betel-drink.mp4` | `3,284,896 B` (`3.13 MB`) | `17.81s` | `1080×1920` | `9:16` | `avc1` (H.264) | `534` | `30.00` | Approved Runtime Reel (`@thennancholai`) |

---

## 2. Scene-by-Scene Visual & Quality Breakdown

### 1. `reference-media/teammate-staged-assets/videos/hero-portal.mp4` (`14.37s`, `1080×720`)
- **Subject & Scene:** Clean horizontal `3:2` kitchen action sequence extracted directly from `02-dragon-chicken.mp4` (`18s–33s`): shimmering oil inside black cast wok → julienned onions & green peppers sautéed by ladle → crimson chilli/sauce paste bubbling → open amber gas flame wok flare-up → toasted cashews, sesame seeds, cilantro & spring onions showering down → crisp ladle plating on white porcelain platter.
- **Camera Movement:** Tight, dynamic culinary close-ups with smooth rack focus and minimal shake.
- **Image Quality:** High sharpness, rich amber/ruby heat saturation, **zero text overlays, zero social watermarks, zero talking-head intros**.
- **Suitability for Hero (Phase 04):** **STRONGEST EXISTING LOCAL VIDEO FOR HERO PORTAL** (`1080×720` landscape matches desktop `16:9`/`3:2` viewport expansion without upscaling portrait stripes, weighs a practical `4.26 MB`, and visually echoes Rameshwaram's visceral kitchen-craft hero energy).
- **Caution / Improvement Opportunity:** Because it shows indoor wok flames rather than outdoor coconut trees, the **Coconut Canopy silhouette mask** (`COCONUT_CANOPY_DESIGN_SPEC.md`) supplies the palm identity immediately in the silhouette framing — OR, if a client shoots/supplies a horizontal `16:9` dusk walk-through of the swaying coconut lawn without burned-in social captions, that would serve as an equally atmospheric alternative.
- **Suitability for Other Sections:** Also works cleanly as an optional motion inset on `/about` or `/menu` kitchen section.

### 2. `public/media/videos/01-restaurant-tour.mp4` (`31.88s`, `1080×1920`, `@thefoodiechefff`)
- **Subject & Scene:** Multi-cut social review tour: evening lawn tents (`00:00–00:05`), projection screen (`00:05`), influencer greeting (`00:08–00:10`), close-ups of **Nallampatti Chicken Rice**, **Thool Parotta**, **Japan Paneer**, **Mutton Chukka**, **Nei Podi Kozhi**, **Idli Chinthamani Gravy**, **Pacha Milagai Chicken**, **Kuzhambu Kalaki**, and tent walk (`00:25–00:31`).
- **Camera Movement:** Handheld influencer pan/tracking + rapid food montage cuts (`< 1.5s` each).
- **Image Quality:** Crisp `1080p` mobile footage, **heavy burned-in social overlays** (`"Thennan cholai [palm emoji]"`, `"JUNE 8 5PM"`, `"MUST TRY ★★★★★"`, dish labels, and ending `"FOLLOW FOR MORE"`).
- **Suitability for Hero:** **UNSUITABLE** — `9:16` vertical frame clips severely when expanded across `16:9` desktop viewports, and large social text captions clash with hero serif titles.
- **Suitability for Other Sections:** **EXCELLENT** for `/gallery` vertical reel deck and `/contact` `"Because Words Aren't Always Enough"` creator video showcase strip (poster: `public/media/stills/night-tour.jpg`; attribution: `@thefoodiechefff`).

### 3. `public/media/videos/02-dragon-chicken.mp4` (`35.99s`, `1080×1920`, `50 fps`, `@thennancholai`)
- **Subject & Scene:** `00:00–00:17`: Guest seated at bamboo tent table browsing `THENNAN CHOLAI` menu book with `"Dragon Chicken Ah"` overlay (`00:10–00:11`). `00:18–00:33`: High-heat wok cooking & garnish plating. `00:34–00:35`: Official Temple Red outro card bearing twin coconut palms + *sikku kolam* crest.
- **Camera Movement:** Controlled shallow-DOF table portrait transitioning into dynamic culinary wok tracking (`50 fps` silky motion).
- **Image Quality:** Very clean, bright natural tent daylight transitioning to moody high-contrast kitchen lights. Note `26.92 MB` is the largest file — strictly require `preload="none"` and lightbox playback-on-demand!
- **Suitability for Hero:** Unsuitable directly (`9:16`, 17-second talking-guest intro + text overlay + static red outro card), **already cropped cleanly into `hero-portal.mp4`**.
- **Suitability for Other Sections:** Ideal in `/gallery` and `/contact` reel showcase (`poster: public/media/stills/dragon-chicken.jpg`).

### 4. `public/media/videos/03-elaneer-payasam.mp4` (`27.98s`, `720×1280`, `@thennancholai`)
- **Subject & Scene:** `00:00–00:11`: Guest strolling past sunlit white private tents, lawn, and green ride-on toy beneath tall palms (`00:04–00:11`). `00:12–00:19`: Close-up unsealing and tasting chilled bottled **Elaneer Payasam** outdoors. `00:21–00:27`: Official Temple Red *sikku kolam* outro (`"Feel the weather, taste the calm"` + twin-palm logo).
- **Camera Movement:** Smooth rear/side tracking shots on lawn + static portrait close-up.
- **Image Quality:** Moderate `720×1280` compressed reel (`4.90 MB`), bright saturated daytime greens.
- **Suitability for Hero:** **UNSUITABLE** (`720px` vertical width blurs above ~900px, creator focus + static outro card).
- **Suitability for Other Sections:** Suitable exclusively for vertical `9:16` reel cards in `/gallery` & `/contact` (`poster: public/media/stills/tent-lawn.jpg`).

### 5. `public/media/videos/04-betel-drink.mp4` (`17.81s`, `1080×1920`, `@thennancholai`)
- **Subject & Scene:** `00:00–00:11`: Guest standing on paved stone walkway beside evening-lit white tents enjoying a chilled **Betel Drink / Beeda Shot** against deep night backdrop. `00:12–00:17`: Temple Red *sikku kolam* outro (`"Beeda shot - A south Indian Afterglow"` + twin-palm logo).
- **Camera Movement:** Static evening low-light tripod/handheld cuts (`00:02–00:04` tight sip close-up; `00:05–00:11` medium-wide turn toward tents).
- **Image Quality:** Clean `1080×1920`, lightest size (`3.13 MB`), dramatic evening rim lighting across walkway leaves.
- **Suitability for Hero:** **UNSUITABLE** (`9:16` portrait + dark black upper sky + 6s static title outro).
- **Suitability for Other Sections:** Suitable for `/gallery` & `/contact` evening refreshment reel showcase (`poster: public/media/stills/evening-refreshment.jpg`).

---

## 3. Hero & Gallery Playback Governance

1. **Hero Autoplay Safety (Phase 04):** If `hero-portal.mp4` (`4.26 MB`) is approved in Phase 01 for promotion to `public/media/videos/hero-portal.mp4`, serve with `muted loop playsInline preload="metadata"`, an explicit Pause/Play toggle button, `01-garden-at-night.webp` / `wok.jpg` poster image, `<video onError>` fallback, and **bypass video autoplay** (render crisp static poster inside full-bleed hero) when `prefers-reduced-motion: reduce` is enabled.
2. **Reel Gallery Bandwidth Protection (Phases 08 / 12):** Total size of the 4 `9:16` reels is **`54.27 MB`** (`26.92 + 19.31 + 4.90 + 3.13 MB`). Never mount auto-loading `<video>` elements inside listing cards; always render `public/media/stills/*.jpg` `<Image>` posters and mount `<video controls autoPlay playsInline onError={...}>` only inside the interactive lightbox upon explicit user click.
3. **Rights Reminder:** Confirm written music & creator permissions (`@thennancholai`, `@thefoodiechefff`) before enabling audio playback on a public live domain.
