# Interaction & Motion Patterns — Rameshwaram Cafe Study

> **Research Only:** Reference interaction mechanics extracted from commit `21340cf`.

1. **GSAP ScrollTrigger Pinned Lotus-Mask Portal:** Hero clips looping culinary video inside an 8-petal floral SVG mask (`reference-media/teammate-staged-assets/brand/lotus-mask.svg`) and scales from `scale(1)` → `scale(3.8)` on scroll (`pin: true, scrub: true`), respecting `prefers-reduced-motion`.
2. **`mix-blend-mode: difference` Contrast Lesson:** Mobile testing (`375×812`) showed white text with `mix-blend-mode: difference` turning periwinkle-blue over saturated orange/yellow food footage; prefer crisp ink with a directional dark scrim instead.
3. **Ghost Circular Stroke CTA (`( ↗ ) Label`):** Unfilled `40px` circular `1px` outline badge with `ArrowUpRight` (`16px`) shifting colour and nudging diagonally on hover.
4. **Lotus-Halo Dish Carousel:** Centered dish plate floating over a floral silhouette + pale outer halo ring, flanked by circular `<` / `>` controls and floating italic serif mood captions.
5. **Horizontal Pinned Scrub Timeline (`xPercent`):** Vertical scroll drives a dark horizontal track carrying oversized `200px` numerals, a `1px` connecting axis, and rotating node icons; degrades to stacked vertical cards on `< 1024px` via `gsap.matchMedia()`.
6. **Interactive Monogram Pillars Stepper:** Clickable horizontal letter tiles stepping through brand pillars on a dark section.
7. **Motion Restraint (`MOTION 2`):** Primary easing `cubic-bezier(0.22, 1, 0.36, 1)` / `power3.out`, `450ms–700ms` editorial reveals, `200ms–250ms` UI controls, zero perpetual idle loops, `transform` and `opacity` only.
