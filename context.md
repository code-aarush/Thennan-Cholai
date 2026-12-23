# Project Context — Thennan Cholai (தென்னஞ்சோலை)

> **Canonical Project Memory:** Read this document before undertaking any significant work. Every fact is explicitly tagged as **CONFIRMED**, **PROPOSED**, or **VERIFY WITH CLIENT**.

---

## 1. Project Identity
- **Business Name:** Thennan Cholai (**CONFIRMED** — storefront, Google Maps, District) / *ThennanCholai Kitchen* (Swiggy listing)
- **Tamil Branding:** தென்னஞ்சோலை (**CONFIRMED**)
- **Tagline:** Suvaiyin Sorgam (`சுவையின் சொர்கம்`) (**CONFIRMED**)
- **Legal Entity:** Thennancholai Hotel Private Limited, CIN `U56104TZ2025PTC034660`, incorporated 08 May 2025, RoC Coimbatore (**CONFIRMED** — public corporate registry)
- **Directors:** Gopal Karthik, Ramalingaappasamy Vijayraj, Akshya Ramesh Abinaya (**CONFIRMED** — Tofler registry)
- **Category:** South Indian & Kongunadu Dining — Vegetarian & Non-Vegetarian (**CONFIRMED**)
- **Full Street Address:** No. 6, Oor Gounder Thottam, Velappanaickanpudur, Saravanampatti to Thudiyalur Road, Chinnavedampatti (Ward 42), Coimbatore, Tamil Nadu (**CONFIRMED** — District, Swiggy, Google Maps, RoC)
- **Landmark & Plus Code:** Chinnamettupalayam Pirivu · `3XMF+93 Coimbatore, Tamil Nadu` (**CONFIRMED** — Google Maps)
- **PIN Code:** `641049` (Swiggy Dineout & RoC) / `641029` (Google Maps & Justdial) (**VERIFY WITH CLIENT**)
- **Coordinates:** `11.0834743, 76.9726566` (Google Maps) (**CONFIRMED**)
- **Google Maps Place ID:** `ChIJUY8mFQD3qDsRn8zwotZ7H-k` (**CONFIRMED**)
- **Phone / Booking Desk:** `+91 93637 72939` (`093637 72939`) (**CONFIRMED** — Google Maps, Swiggy Dineout, District)
- **Operating Hours:** `11:00 AM – 11:00 PM` daily (Google Maps & Swiggy; Happy Hours `7:00 PM – 10:30 PM`; District shows `12:30 PM – 10:30 PM`) (**CONFIRMED** — verify holiday timings with client)
- **Average Cost for Two:** `₹500 – ₹600` (District `₹500` / Swiggy `₹600`) (**CONFIRMED**)
- **Official Instagram Handle:** `@thennancholai` (**CONFIRMED**)

## 2. Business Background, Facilities & Public Sentiment
Thennan Cholai is an open-air coconut-grove dining restaurant in Chinnavedampatti, Coimbatore, offering South Indian, Kongunadu/Nallampatti village-style, Indian, North Indian, Indo-Chinese, and Kerala dishes:
- **Seating:** Open-air coconut-grove lawn, illuminated private tent pavilions with bamboo side screens, group tents (8+ guests), and covered veranda seating (**CONFIRMED**).
- **Facilities:** Free ample parking lot, wheelchair-accessible entrance & seating, kids' lawn ride-on toys, clearly labelled vegetarian options, quiet family-friendly atmosphere, and an outdoor projection screen wall used for private/community gatherings (**CONFIRMED** — Google Maps & official photography).
- **Kitchen Quality Pledge (Printed on Menu):** `100% COLD-PRESSED CHEKKU OIL | NO ARTIFICIAL COLOURS | NO PRESERVATIVES` (**CONFIRMED** — Swiggy/District menu cards).
- **Public Ratings:** `4.3 / 5` across `1,207` Google Maps reviews (`800` five-star); `4.0 / 5` across `26` ratings on District/Zomato (**CONFIRMED**).

## 3. Website Scope & Architecture
Static-first Next.js 16 (App Router) website built around six clean routes:
1. **`/` (Homepage):** 5-act editorial story (*The Arrival*, *Enter the Grove*, *The Table*, *The Fire*, *The Invitation*).
2. **`/menu` (Digital Menu):** Searchable, filterable full menu with verified INR prices across Soups, Veg/Non-Veg Starters, Egg Varieties, Tikka & Tandoor, Indian Breads, Gravy, Main Course, Fried Rice & Noodles, Desserts & Coolers, and Signage/Local Favorites.
3. **`/reserve` (Table & Tent Reservations):** Interactive seating zone selector + validated booking request with WhatsApp (`wa.me/919363772939`), clipboard copy, direct call, and optional static form webhook dispatch.
4. **`/inquiries` (Business, Private Events & Catering Inquiries):** Structured forms for private/corporate lawn events (with outdoor projector capability), catering/bulk orders, and group bookings.
5. **`/gallery` (Photography & Video Reels):** Filterable photo gallery with keyboard lightbox, `9:16` MP4 reels (`preload="none"`), and verified YouTube creator links.
6. **`/contact` (Location, Hours & General Inquiries):** Full Chinnavedampatti address, directions, verified reviews summary, parking/accessibility details, and general inquiry form.

## 4. Brand Identity & Design System
- **Official Brand Logo:** `public/media/brand/logo.webp` (Two coconut palms + "Thennan Cholai / SUVAIYIN SORGAM" inside a traditional Tamil Sikku Kolam dotted loop border on `#80210D` terracotta red).
- **White, Peach & Temple Red Heritage Palette (WCAG AA Verified):**
  - Sacred Ivory White: `#FFFDF9`
  - Sunlit Peach Surfaces & Accents: Soft Peach `#FDF1E6`, Warm Peach `#F8DEC7`, Peach Border `#E5C2A4`, Cream Peach `#FFE8C2`, Saffron Peach `#EA9044`
  - Temple Kavi Red (from `logo.jpg`): `#80210D` (hover `#661909`, deep `#4D1106`)
  - Roasted Teakwood Ink: `#2A140E`, Muted Cinnamon `#6B4236`
  - Vegetarian Badge: `#276238`
- **Typography:** `Cormorant Garamond` (Display), `Noto Serif Tamil` (Tamil heritage script), `Plus Jakarta Sans` (UI & body).
- **Anti-Slop Dials:** `ENERGY 3 / RHYTHM 3 / MOTION 3` (`miqdadbadjuber/anti-slop`, `frontend-design`, and `web-design-guidelines` compliant).

## 5. Pending Client Verification Items
- Confirm preferred postal PIN (`641049` vs. `641029`) and whether to list a direct contact email address.
- Confirm whether to display the associated **Ribu Social Welfare Club** bar menu on the main family-dining site (kept off the public menu by default).
- Confirm photographer/music licensing clearance for the 4 Instagram reels before public production launch.
- Optional: provide a Formspree/Web3Forms endpoint (`NEXT_PUBLIC_INQUIRY_ENDPOINT`) if email webhook notifications are desired alongside WhatsApp dispatch.
