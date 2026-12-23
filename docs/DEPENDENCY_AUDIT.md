# Dependency Audit — Thennan Cholai

**Manifest:** `package.json` + deterministic lockfile `package-lock.json` (`354` installed packages, `0` npm audit vulnerabilities reported).

---

## 1. Direct Dependencies (`dependencies`)
| Package | Version | Actual Code Usage | Decision |
| :--- | :--- | :--- | :--- |
| `next` | `16.5.3` | Core App Router framework, `<Image>`, `next/font/google`, `Link`, `usePathname` | **RETAIN** |
| `react` / `react-dom` | `19.3.1` | Core UI runtime and hooks | **RETAIN** |
| `gsap` | `^3.15.1` | Staggered entrance, ScrollTrigger handoff, and pinned Day-to-Dusk lawn transition in `HeroArrivalSection` & `GroveJourneySection` | **RETAIN** |
| `lucide-react` | `^1.94.0` | Accessible UI icons across `Header`, `MobileNav`, `Footer`, `ReservationModal`, and Acts 01–05 | **RETAIN** |

## 2. Development Dependencies (`devDependencies`)
| Package | Version | Actual Usage | Decision |
| :--- | :--- | :--- | :--- |
| `typescript` | `^5` | `npm run typecheck` (`tsc --noEmit`) & strict compilation | **RETAIN** |
| `tailwindcss` / `@tailwindcss/turbopack` | `4.3.3` | Tailwind CSS v4 engine & `@theme inline` tokens in `globals.css` & `next.config.ts` | **RETAIN** |
| `eslint` / `eslint-config-next` | `^10` / `16.5.3` | `npm run lint` (Core Web Vitals + TypeScript lint rules) | **RETAIN** |
| `@types/node`, `@types/react`, `@types/react-dom` | `^20` / `^19` | TypeScript declarations | **RETAIN** |

**Result:** Zero unused dependencies found; `package.json` and `package-lock.json` remain consistent and unmodified.
