# Theme Context — Preserved External & Teammate Research

> **Status:** **SUPPORTING RESEARCH ARCHIVE** — Preserved verbatim from teammate commit `21340cf` (`Anush <anushwastaken@gmail.com>`). Used alongside [`REFERENCE_STORYBOARD.md`](../../architecture/REFERENCE_STORYBOARD.md) and [`DESIGN_SYSTEM.md`](../../design/DESIGN_SYSTEM.md) for the 15-phase Thennan Cholai recreation roadmap (`implementation_plan.md`).
> **Brand Palette Baseline:** Official logo palette (`Temple Red #80210D`, `Saffron Gold #EA9044`, `Cream Peach #FFE8C2`, `Ivory-Peach #FDF5EC`, `Sand-Peach #F5E6D6`, `Obsidian-Crimson #120705`); see [`DESIGN_SYSTEM.md`](../../design/DESIGN_SYSTEM.md).

---

## 1. The Rameshwaram Cafe Reference Palette (`therameshwaramcafe.org` — `post-6.css`)
- **Canvas Light BG:** `#FAF5EF`
- **Subtle Tonal Plane:** `#F6EFE5`
- **Canvas Dark BG & Footer:** `#020202`
- **Primary Accent:** `#D97200` (Footer emblem in burnt copper `#9F4D1D`)
- **Primary Text (Light):** `#2B2825` | **Secondary Text (Light):** `#6E6E6E`
- **Primary Text (Dark):** `#FFFFFF` | **Secondary Text (Dark):** `#B9B9B9`
- **Footer Top Hairline:** `#3E3E3E`

## 2. Teammate V1 Baseline Palette (White, Peach & Temple Red — from `21340cf` `docs/DESIGN_SYSTEM.md`)
Observed from official `logo.jpg` (`#80210D` terracotta, `#EA9044` saffron amber, `#FFE8C2` cream peach):

| Token | Role | HEX | Contrast Observation (from `21340cf`) |
| :--- | :--- | :--- | :--- |
| `--color-white-canvas` | Primary Light Canvas | `#FFFDF9` | `17.16:1` with `#2A140E` |
| `--color-peach-soft` | Alternating Section Surface | `#FDF1E6` | `15.69:1` with `#2A140E` |
| `--color-peach-warm` | Elevated Peach / Hover | `#F8DEC7` | `13.50:1` with `#2A140E` |
| `--color-peach-border` | Hairline Peach Rule | `#E5C2A4` | Subtle rules |
| `--color-peach-glow` | Logo Cream Peach (Text on Red) | `#FFE8C2` | `8.21:1` on `#80210D` · `12.57:1` on `#4D1106` |
| `--color-peach-accent` | Logo Saffron Peach | `#EA9044` | `7.11:1` with `#2A140E` ink |
| `--color-red-brand` | Official Logo Temple Red | `#80210D` | `9.65:1` on White · `8.83:1` on Soft Peach |
| `--color-red-deep` | Deep Roasted Crimson | `#4D1106` | `14.78:1` with White |
| `--color-ink` | Primary Teakwood Ink | `#2A140E` | `17.16:1` on White |
| `--color-ink-muted` | Secondary Cinnamon Ink | `#6B4236` | `8.41:1` on White |
| `--color-veg` | Vegetarian Indicator Dot/Badge | `#276238` | `7.15:1` on White |

## 3. Teammate V2 Calibrated Target Palette (Obsidian-Crimson & Ivory-Peach)
Proposed in `RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md` to improve contrast over dark red:
- `--color-cream-peach`: `#FDF5EC` (`16.4:1` with `#23130E`)
- `--color-peach-tint`: `#F5E6D6` (`14.5:1`)
- `--color-ivory-white`: `#FFFDF9` (`18.6:1` on `#120705`)
- `--color-temple-red`: `#80210D` (`9.1:1` on `#FDF5EC`)
- `--color-obsidian-crimson`: `#120705` (Dark vision/timeline bands & Footer BG)
- `--color-peach-accent`: `#EA9044` (`7.3:1` on `#120705`)
- `--color-peach-glow`: `#FFE8C2` (`15.6:1` on `#120705`)
- `--color-teak-ink`: `#23130E`
- `--color-stone-ink`: `#5E473E` (`7.8:1` AA)
- `--color-peach-silver`: `#D6C3B6` (`11.2:1` AA on `#120705`)

## 4. Typography References
- Reference site uses **`Ivy Ora Medium`** (`500`) + **`Ivy Ora Light Italic`** (`300`, italic) paired with **`Manrope`** (`300` body, `500` nav/buttons).
- Mapped Google Font equivalents: **`Cormorant Garamond`** (`400–700`, normal & italic) + **`Noto Serif Tamil`** (`400–700`) + **`Plus Jakarta Sans`** (`300–600`).
- Reference desktop scale: `h1`: `80px` (`1.25`), `h2`: `48px` (`1.25`), italic mood captions: `56px`, timeline numerals: `200px`, quotes: `28px`, footer links: `24px`, body: `16px`.

## 5. Surface, Material & Anti-Slop Observations
- Avoid boxy rectangular borders and heavy dot-tile backgrounds behind dark text.
- Note from `21340cf` `.agents/rules/design-guidelines.md`: cap `backdrop-blur` to sticky scrolled header (`<= 1`), zero `<Sparkles />` badges, zero em dashes (`—`) in UI prose, and ensure WCAG AA contrast on all dark/light pairings.
- Observed official logo (`reference-media/teammate-staged-assets/brand/logo-original.jpg`, `447×447`): two cream coconut palms + serif "Thennan Cholai / SUVAIYIN SORGAM" on `#80210D` terracotta.
