# Architectural Decision Log

---

## ADR-001: Next.js 16 App Router + TypeScript + Tailwind CSS v4 + `lucide-react`
- **Context:** Need a fast, maintainable, static-first foundation for a multi-page restaurant website.
- **Chosen Approach:** Next.js `16.5.3` App Router, React `19.3.1`, TypeScript (`strict: true`), Tailwind CSS `4.3.3`, and `lucide-react`.
- **Consequences:** Static `○` prerendering across all routes with zero server database requirements.

## ADR-002: Preserve Raw Archives Untouched & Serve Optimised Web Assets from `public/media/`
- **Context:** Original photos, reel stills, and MP4 reels reside in `Thennan_Cholai_Media/` plus newly curated internet assets outside the repo.
- **Chosen Approach:** Never modify originals; export web-optimised `.webp` photos and `logo.jpg` copies to `public/media/`.
- **Consequences:** Clean repository footprint and fast page loads while preserving archival files.

## ADR-003: Static Inquiry Dispatch (WhatsApp + Clipboard + Direct Call + Optional Webhook)
- **Context:** The restaurant needs working reservation and business/event inquiry forms on a static frontend without backend hosting overhead.
- **Chosen Approach:** Centralize payload formatting in `src/lib/inquiries.ts` so `/reserve`, `ReservationModal`, `/inquiries`, and `/contact` validate client-side and provide immediate **Send via WhatsApp (`+91 93637 72939`)**, **Copy Summary**, **Call**, and optional `NEXT_PUBLIC_INQUIRY_ENDPOINT` webhook submission.
- **Consequences:** Zero dead controls (`antislop` R-26 compliant), zero fake instant-confirmation claims, immediate real-world usability.

## ADR-004: GSAP + ScrollTrigger for Hero & Pinned Lawn Story
- **Context:** Earlier specs proposed CSS-only motion while the initial implementation installed `gsap` (`^3.15.1`) for the Act 01 entrance and Act 02 pinned Day-to-Dusk lawn transition.
- **Chosen Approach:** Retain `gsap` + `ScrollTrigger` where already implemented with strict `prefers-reduced-motion` bypass, and use native CSS transitions elsewhere.

## ADR-005: Brand Harmonization Around Official `logo.jpg`
- **Context:** The official logo (`447x447` JPEG) uses `#80210D` terracotta, `#EA9044` amber, and `#FFE8C2` cream, matching the printed menus.
- **Chosen Approach:** Replace provisional `#7A2E3A` burgundy with official `#80210D` terracotta while keeping `#18362B` / `#11261E` coconut-canopy dark bands and `#F9F6ED` / `#EFE9D8` parchment grounds (every pairing WCAG AA verified).

## ADR-006: Exclude Co-Branded Liquor Menu from Public Restaurant Routes by Default
- **Context:** District catalog shows a `Ribu Social Welfare Club` bar menu alongside Thennan Cholai. Google Maps and Reddit feedback emphasize family and kid-friendly dining.
- **Chosen Approach:** Keep `/menu` focused on food, tiffins, juices, mocktails, and desserts until the client explicitly confirms whether club bar offerings belong on the public site.
