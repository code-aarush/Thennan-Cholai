# Motion System Specification

> **Architecture Decision:** Zero external animation libraries required for Slice 1. Built with native **CSS 3D Transforms**, **`IntersectionObserver`**, and **`requestAnimationFrame`-throttled scroll/pointer hooks** for 60fps performance and minimal JS bundle size.

---

## 1. Responsibility Matrix
| Mechanism | Responsibility | Where Used |
| :--- | :--- | :--- |
| **CSS 3D (`perspective`, `translate3d`, `rotateX/Y`)** | Hardware-accelerated spatial depth and card tilt | Hero layers, Interactive Spatial Showcase |
| **Scroll Progress Hook (`useScrollProgress`)** | Continuous `0 → 1` progress for scroll-linked plane scaling & parallax | Act 02 Grove Depth Stage |
| **Pointer Parallax Hook (`usePointerParallax`)** | Smooth damped `-1 → 1` cursor offset (desktop fine-pointer only) | Act 01 Dimensional Hero & Foreground Palms |
| **IntersectionObserver (`Reveal`)** | One-shot staggered editorial entrance reveals | Section headings, narrative copy |

---

## 2. Timing, Easing & Restraint
- **Primary Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (unhurried, natural deceleration).
- **Reveal Durations:** `500ms–700ms` for editorial typography; `250ms` for UI controls and header transitions.
- **Pointer Damping:** Clamped to max `±4deg` tilt and `±14px` translation so text remains razor-sharp and readable.

---

## 3. Reduced Motion & Mobile Safeguards
- Every hook and CSS transition checks `window.matchMedia('(prefers-reduced-motion: reduce)')` and CSS `@media (prefers-reduced-motion: reduce)`.
- On touch/coarse-pointer devices (`(pointer: coarse)`), pointer-tracking 3D tilt is disabled automatically; mobile relies on clean scroll reveals and tap interactions.
- Zero layout-shifting animations (`width`/`height`/`top`/`left` are never animated; only `transform` and `opacity`).

