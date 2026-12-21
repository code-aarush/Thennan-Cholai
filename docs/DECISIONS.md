# Architectural Decision Log

Lightweight record of key technical and structural decisions made for the Thennan Cholai demonstration project.

---

## ADR-001: Next.js App Router + TypeScript + Tailwind CSS + `lucide-react`
- **Context:** Need a modern, fast, maintainable frontend foundation for a multi-page restaurant demonstration website.
- **Chosen Approach:** Next.js (App Router), React, TypeScript (`strict: true`), Tailwind CSS, and `lucide-react` managed with `npm`.
- **Alternatives Considered:** Plain Vite + React SPA; Astro; installing Framer Motion upfront.
- **Reasoning:** Next.js App Router provides clean file-based routing (`/`, `/menu`, `/reserve`, `/gallery`, `/contact`), built-in `<Image>` optimisation, SEO metadata support, and zero-config TypeScript/Tailwind integration. `npm` was chosen because no other package manager (`pnpm`, `yarn`) is installed in the environment. Framer Motion is deferred until a concrete animation requirement justifies the bundle weight.
- **Consequences:** Clean, industry-standard stack with minimal dependencies and straightforward future backend/CMS extensibility.

## ADR-002: Preserve `Thennan_Cholai_Media/` Untouched & Serve Copies from `public/media/`
- **Context:** Client media arrived in `Thennan_Cholai_Media/` with `Originals/`, `Web/`, `Stills/`, `Videos/`, `Source.txt`, and `Gallery.html`.
- **Chosen Approach:** Keep `Thennan_Cholai_Media/` 100% intact as the archival source of truth, and copy only web-optimised files (`Web/*.webp`, `Stills/*.jpg`, `Videos/*.mp4`) into `public/media/` during UI implementation.
- **Alternatives Considered:** Moving or renaming files out of `Thennan_Cholai_Media/`, or serving raw 10 MB `Originals/*.jpg` files directly.
- **Reasoning:** Preserves client originals safely while ensuring fast page loads using the pre-optimised `.webp` assets.
- **Consequences:** Slight local disk duplication during later phases, zero risk to original assets.

## ADR-003: Static Local Data Layer & Simulated Reservations for Demo
- **Context:** This is a prospective-client demonstration, not a live production booking system.
- **Chosen Approach:** Store all restaurant data in typed `src/data/*.ts` modules and implement table reservations as a client-side simulated request with an explicit demo notice.
- **Alternatives Considered:** Setting up SQLite/Postgres or external booking APIs.
- **Reasoning:** Avoids premature backend complexity, credentials, and maintenance overhead while still demonstrating the full user experience.
- **Consequences:** Demo stays self-contained and zero-cost to host; production handoff will cleanly swap `src/data/` and the reservation submit handler.

