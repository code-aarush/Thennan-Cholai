# Documentation Audit & Authority Hierarchy

---

## 1. Documentation Authority Hierarchy
| Authority | Purpose |
| :--- | :--- |
| `AGENTS.md` + `.agents/rules/*.md` | Repository-wide engineering, design, and content-integrity rules for AI agents |
| `context.md` | Canonical project memory (confirmed facts, adopted brand identity, current status) |
| `README.md` | Repository overview, quick start, and documentation index |
| `CONTRIBUTING.md` | Branch naming, commit conventions, and PR review rules |
| `implementation_plan.md` | Phased roadmap (`Phases 0–9`) and milestone status |
| `docs/DESIGN_SYSTEM.md` & `docs/BRAND_ADAPTATION.md` | Active adapted brand palette, logo usage, and visual tokens |
| `docs/ARCHITECTURE.md` & `docs/DECISIONS.md` | System architecture, hook/component boundaries, and ADRs |
| `docs/RESEARCH_KNOWLEDGE_INDEX.md` & `docs/research/rameshwaram-cafe/` | Preserved external competitor research (reference only) |

---

## 2. Reconciled, Deduplicated & Fixed Documents
- **Exact Duplicates Removed:**
  - `RAMESHWARAM_CAFE_REFERENCE_ANALYSIS.md` (root copy removed; canonical file lives at `docs/research/rameshwaram-cafe/REFERENCE_ANALYSIS.md`).
  - `docs/THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md` (duplicate removed; canonical file lives at `docs/research/rameshwaram-cafe/sources/THENNAN_CHOLAI_RESEARCH_AND_REPO_ANALYSIS.md`).
- **Broken Links Fixed:** Updated 3 relative links inside `docs/research/rameshwaram-cafe/REFERENCE_ANALYSIS.md` (`../../../reference-media/...`, `./sources/...`, `../../../context.md`).
- **Stale Docs Reconciled:**
  - `docs/MOTION_SYSTEM.md` updated to document **GSAP + ScrollTrigger** instead of the removed `useScrollProgress` hook.
  - `docs/ARCHITECTURE.md` updated to match actual `src/` and `public/` directories and active `/` route vs. planned Phases 4–7.
  - `docs/DECISIONS.md` updated with **ADR-004 (GSAP + ScrollTrigger)**, **ADR-005 (Brand Adaptation)**, and **ADR-006 (`useDialogLifecycle`)**.
  - `docs/LOGO_ASSET_AUDIT.md` & `docs/research/rameshwaram-cafe/ASSET_REFERENCES.md` updated after removing the duplicate `logo-original.jpg`.
