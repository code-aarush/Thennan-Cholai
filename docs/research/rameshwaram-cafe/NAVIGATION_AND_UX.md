# Navigation & UX Patterns — Rameshwaram Cafe Study

> **Research Only:** Reference navigation and multi-page UX observations from commit `21340cf`.

1. **Split Centered-Logo Bilateral Header (`grid-template-columns: 1fr auto 1fr`):** Symmetrical links left and right around a centered circular crest (`Home · About · Gallery` — `[Crest]` — `Menu · Reserve · Contact`).
2. **Directional Scroll-Hide Header:** Transparent at `scrollY === 0`, translates upward (`-translate-y-full`) on scroll-down to keep pinned storytelling unobstructed, glides back (`translateY(0)`) with frosted backdrop on scroll-up.
3. **Diagonal Mirror-Balanced 3-Column Footer:** `self-start` top-left vertical serif links | centered crest + 4 circular social icons | `self-end` bottom-right vertical serif links, closed by a `1px` hairline and 3-column utility/copyright strip.
4. **Multi-Page Route Concept (Future Consideration):** `/about`, `/menu` (unboxed 3-column dish showcase + search + dish inquiry tray), `/gallery`, `/reserve`, `/inquiries`, and `/contact` (full-width dark inquiry band).
5. **Static Inquiry Dispatch Pattern (`src/lib/inquiries.ts` in `21340cf`):** Client-side validation producing actionable WhatsApp prefill URL, clipboard copy, direct `tel:` link, and optional `NEXT_PUBLIC_INQUIRY_ENDPOINT` webhook without pretending a database confirmed the booking.
