# Motion System Specification

> **Architecture Decision:** Built with **GSAP + ScrollTrigger** (`src/components/sections/HeroArrivalSection.tsx`, `GroveJourneySection.tsx`), native **CSS 3D Transforms**, **`IntersectionObserver`** (`Reveal`), and **`requestAnimationFrame`-throttled pointer hooks** (`usePointerParallax`).

---

## 1. Responsibility Matrix
| Mechanism | Responsibility | Where Used |
| :--- | :--- | :--- |
| **GSAP + ScrollTrigger** | Entrance choreography and desktop pinned Day-to-Dusk lawn transition | `HeroArrivalSection`, `GroveJourneySection` |
| **CSS 3D (`perspective`, `translate3d`, `rotateX/Y`)** | Hardware-accelerated spatial depth and interactive dish card tilt | Hero layers, `SpatialTableSection` |
| **Pointer Parallax Hook (`usePointerParallax`)** | Smooth damped `-1 -> 1` cursor offset (desktop fine-pointer only) | `HeroArrivalSection`, `SpatialTableSection` |
| **IntersectionObserver (`Reveal`)** | One-shot editorial entrance reveals (`translateY` + `opacity`) | Section headings and secondary copy |

---

## 2. Timing, Easing & Restraint (`MOTION 2` Dial)
- **Primary Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` / GSAP `power3.out`.
- **Reveal Durations:** `450ms–700ms` for editorial typography; `200ms–250ms` for UI controls and header scroll transitions.
- **Pointer Damping:** Clamped to max `+-3.5deg` tilt and `+-14px` translation so text stays legible.
- **No Perpetual Loops:** Zero infinite bounce, pulse, or ambient floating loops.

---

## 3. Reduced Motion & Mobile Safeguards
- Every hook, GSAP context, and CSS transition honors `window.matchMedia('(prefers-reduced-motion: reduce)')` and `@media (prefers-reduced-motion: reduce)`.
- On coarse-pointer touch devices, pointer-tracking tilt disables automatically.
- Only `transform` and `opacity` are animated to preserve `CLS = 0`.
