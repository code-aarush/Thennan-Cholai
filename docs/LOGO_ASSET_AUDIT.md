# Logo Asset Audit — Thennan Cholai (தென்னஞ்சோலை)

**Audit Date:** December 23, 2026  
**Branch:** `design/brand-identity-adaptation`

---

## 1. Candidate Logo Assets Discovered in Workspace

| Candidate Path | File Format | Size | Dimensions | Transparency | Visual Content & Ownership | Disposition |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `reference-media/Logo/logo..jpg` *(untracked, added by owner)* | JPEG (`RGB`) | 18,992 B | `447 × 447` (`1:1`) | None (solid `#80210D` bg) | Official Thennan Cholai emblem: two cream (`#FBE0B8`) coconut palms, serif `"Thennan Cholai"` in saffron (`#EA9044` / `#DA8662`), `"SUVAIYIN SORGAM"`, framed in a Tamil *sikku kolam* border. | **SELECTED (Source Original)** — Preserved untouched. |
| `reference-media/teammate-staged-assets/brand/logo-original.jpg` | JPEG (`RGB`) | 18,992 B | `447 × 447` (`1:1`) | None | Byte-for-byte duplicate (`sha256: 66e54888c4f70595`) of `reference-media/Logo/logo..jpg`. | Duplicate of selected source. |
| `reference-media/teammate-staged-assets/brand/logo.webp` | WebP (`RGB`) | 24,368 B | `447 × 447` (`1:1`) | None | WebP conversion of the official logo (larger file size than the original JPEG). | Alternate format in research folder. |
| `reference-media/teammate-staged-assets/brand/lotus-mask.svg` | SVG | 940 B | `1000 × 1000` | Alpha mask shape | Teammate-created 8-petal floral mask inspired by Rameshwaram Cafe. | **Rejected for brand logo** (external research reference). |
| `reference-media/internet-assets/menu-cards/district/district-bar-menu-2.webp` | WebP | 72,590 B | `2380 × 1684` | None | Co-branded bar cover containing a gold/cream palm logo alongside *Ribu Social Welfare Club*. | Reference only (co-branded print scan). |
| `public/{file,globe,next,vercel,window}.svg` | SVG | ~1 KB | Various | Yes | Default Next.js starter icons. | Not brand logos. |

---

## 2. Selected Official Logo Details
- **Original Location:** `reference-media/Logo/logo..jpg` (preserved untouched)
- **Runtime Location:** `public/brand/thennan-cholai-logo.jpg` (lossless 1:1 copy, zero re-compression)
- **Format & Dimensions:** JPEG (`RGB`), `447 × 447 px`, `1:1` aspect ratio, `18,992 bytes`
- **Transparency:** Opaque solid `#80210D` background; no alpha channel.
- **Sampled Brand Colours:**
  - Background: `#80210D` (Temple Red / Terracotta)
  - Primary Cream Palms & Subtitle: `#FBE0B8` / `#FFE8C2`
  - Saffron Wordmark: `#EA9044` / `#DA8662`
- **Intended Website Usage:** Desktop `Header`, `MobileNav` drawer, `Footer`, `ReservationModal`, and app metadata `icons` via `src/components/ui/BrandLogo.tsx`.
- **Framing & Limitations:** Because the logo contains an inner rectangular *sikku kolam* border on an opaque `#80210D` square, it is rendered with crisp `rounded-sm` (`4px`) corners and a subtle `#EA9044/40` border (`object-contain`), never circularly cropped (`rounded-full` would clip the kolam corners). No transparent SVG vector variant exists yet (noted for future client handoff).
