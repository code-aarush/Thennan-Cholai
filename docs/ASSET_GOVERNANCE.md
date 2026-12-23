# Asset Governance Rules — Thennan Cholai

Strict separation between archival originals, active runtime media, official brand logos, and external research assets.

---

## 1. Four-Tier Asset Separation
| Category | Location | Tracked in Git | Serving Policy |
| :--- | :--- | :--- | :--- |
| **A. Original Client Archive** | `Thennan_Cholai_Media/` (`Originals/`, `Web/`, `Stills/`, `Videos/`, `Source.txt`, `Gallery.html`) | Excluded via `.gitignore` | **Never modify, rename, compress, or delete.** Local archival backup only. |
| **B. Runtime Client Media** | `public/media/` (`8` `.webp` photos, `5` `.jpg` stills, `4` `.mp4` reels) | Yes (17 files) | Served at `/media/...`. Videos must use `preload="none"` + `Stills/*.jpg` poster. |
| **C. Official Brand Logo** | Source: `reference-media/Logo/logo..jpg`<br>Runtime: `public/brand/thennan-cholai-logo.jpg` | Yes | Rendered via `src/components/ui/BrandLogo.tsx` (`1:1`, `rounded-sm`, no circular crop). |
| **D. External Research Media** | `reference-media/rameshwaramcafe-walkthrough.mp4`, `internet-assets/`, `teammate-staged-assets/` | Yes | **Reference only.** Never serve competitor images or unapproved assets on the live website. |

## 2. Licensing & Client Clearance
Per `Thennan_Cholai_Media/Source.txt` and `Gallery.html`, confirm photographer, footage, and music permissions with the client before any public production launch.
