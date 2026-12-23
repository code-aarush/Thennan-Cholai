# Repository Structure — Thennan Cholai

Directory architecture of the cleaned repository (`chore/repository-cleanup`). No empty folders or unnecessary nesting exist.

```text
Thenan-Cholai/
├── .agents/rules/               # Always-on Antigravity rules (quality, design, content integrity)
├── .github/                     # Pull request template (PULL_REQUEST_TEMPLATE.md)
├── docs/                        # Project, design, architecture, research, and audit documentation
│   └── research/
│       └── rameshwaram-cafe/    # Isolated external research knowledge base + sources/
├── public/
│   ├── brand/                   # Official runtime logo (thennan-cholai-logo.jpg)
│   └── media/                   # 17 optimised client runtime assets (photos/, stills/, videos/)
├── reference-media/             # External reference walkthrough, internet assets, source Logo/, teammate-staged assets
├── src/
│   ├── app/                     # Next.js 16 App Router (layout.tsx, page.tsx, globals.css, favicon.ico)
│   ├── components/
│   │   ├── layout/              # Header, MobileNav, Footer
│   │   ├── reservation/         # ReservationContext, ReservationModal
│   │   ├── sections/            # Acts 01–05 (HeroArrival, GroveJourney, SpatialTable, FireGallery, Invitation)
│   │   └── ui/                  # Badge, BrandLogo, Button, Container, DemoWatermark, Reveal, SectionHeading
│   ├── data/                    # Centralised static data (restaurant.ts, menu.ts, media.ts)
│   ├── hooks/                   # useDialogLifecycle, usePointerParallax, useReducedMotion
│   └── types/                   # Strict TypeScript interfaces (index, restaurant, menu, media)
├── Thennan_Cholai_Media/        # Local gitignored archival client originals (untouched on disk)
├── AGENTS.md                    # Primary AI coding agent instructions
├── CONTRIBUTING.md              # Branching, commit, and PR workflow
├── README.md                    # Repository overview & quick-start guide
├── context.md                   # Canonical project memory
├── implementation_plan.md       # Phased roadmap (Phases 0–9)
├── next.config.ts               # Next.js 16 + Turbopack configuration
├── package.json                 # Dependencies and scripts
├── package-lock.json            # Deterministic dependency lockfile
├── tsconfig.json                # Strict TypeScript config
├── .env.example                 # Placeholder-only env template
└── .gitignore                   # Excludes node_modules/, .next/, .env*, *.tsbuildinfo, /Thennan_Cholai_Media/
```
