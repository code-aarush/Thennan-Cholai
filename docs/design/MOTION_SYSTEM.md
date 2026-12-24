# Motion System Specification

> **Architecture Decision:** **GSAP + ScrollTrigger** handles entrance choreography and the Act 02 pinned Day-to-Dusk lawn transition, paired with hardware-accelerated **CSS 3D Transforms**, **`requestAnimationFrame`-throttled pointer parallax** (`usePointerParallax`), and **`IntersectionObserver`** (`Reveal`).

---

## 1. Responsibility Matrix
| Mechanism | Responsibility | Where Used |
| :--- | :--- | :--- |
| **GSAP + ScrollTrigger** | Staggered entrance timeline, scroll handoff, and desktop pinned Day-to-Dusk grove sequence (`gsap.context()` + `gsap.matchMedia()`) | `HeroArrivalSection`, `GroveJourneySection` |
| **CSS 3D (`perspective`, `translate3d`, `rotateX/Y`)** | Hardware-accelerated spatial depth and interactive dish card tilt | `HeroArrivalSection`, `SpatialTableSection` |
| **Pointer Parallax Hook (`usePointerParallax`)** | Smooth damped `-1 → 1` CSS custom properties (`--px`, `--py`) updated via `requestAnimationFrame` with zero React re-renders (desktop fine-pointer only) | `HeroArrivalSection`, `SpatialTableSection` |
| **IntersectionObserver (`Reveal`)** | One-shot staggered editorial entrance reveals (`translateY` + `opacity`) | `InvitationSection` |

---

## 2. Timing, Easing & Restraint
- **Primary Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` / GSAP `power3.out`.
- **Reveal Durations:** `450ms–700ms` for editorial typography; `200ms–300ms` for UI controls and header scroll transitions.
- **Pointer Damping:** Clamped to max `±3.5deg` tilt and `±22px` foreground palm depth shift so text remains legible.

---

## 3. Reduced Motion & Mobile Safeguards
- `useReducedMotion` checks `window.matchMedia('(prefers-reduced-motion: reduce)')` to bypass GSAP timelines, ScrollTrigger pinning, and pointer tilt when requested.
- On coarse-pointer touch devices, `usePointerParallax` disables automatically; `gsap.matchMedia('(min-width: 1024px)')` restricts ScrollTrigger pinning to desktop.
- Only `transform` and `opacity` are animated to avoid layout shift.
