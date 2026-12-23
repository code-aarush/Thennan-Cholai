---
trigger: always_on
---

# Content Integrity & Honesty Rules

## Strict Grounding
- Never fabricate menu items, prices, customer reviews, star ratings, awards, or staff names.
- Cite only verified business details from `src/data/restaurant.ts` and `src/data/menu.ts`:
  - Address: No. 6, Oor Gounder Thottam, Velappanaickanpudur, Saravanampatti to Thudiyalur Rd, Chinnavedampatti, Coimbatore (PIN `641049` / `641029` Maps variant)
  - Phone: `+91 93637 72939`
  - Hours: `11:00 AM – 11:00 PM` daily (Happy Hours `7:00 PM – 10:30 PM`)
  - Verified Ratings: `4.3★` across `1,207` Google Maps reviews; `4.0★` across `26` District ratings
  - Printed Menu Pledge: `100% COLD-PRESSED CHEKKU OIL | NO ARTIFICIAL COLOURS | NO PRESERVATIVES`
- Keep any still-unverified items (email address, photographer/music clearances) honestly omitted or explicitly noted.

## Anti-Slop Copywriting Rules
- Do not use AI buzzwords (*elevate, seamless, culinary journey, nestled, testament, unleash*).
- Do not use em dashes (`—`) in user-facing UI headlines, body copy, or button labels; prefer periods, commas, colons, or middots (`·`).

## Inquiry Honesty
- Form submissions must dispatch real, actionable payloads (WhatsApp prefilled message, clipboard copy, direct call, or configured endpoint) without pretending a backend database confirmed a table when none is connected.
