---
trigger: always_on
---

# Content Integrity & Honesty Rules

## Strict Grounding
- Never fabricate restaurant details, dish descriptions, food prices, customer reviews, star ratings, awards, or staff names.
- Never invent street addresses, phone numbers, WhatsApp numbers, email addresses, or operating hours. Use explicit `Pending Client Confirmation` / `[TBD]` placeholders in data structures where client input is required, or clearly label demo placeholders in UI.
- Only cite dishes visibly confirmed on signage or media (`Meals`, `Biryani`, `Nallampatti Naatukozhi`, `Mutton Chukka`, `Fresh Juice`, `Falooda`, `Dragon Chicken`, `Elaneer Payasam`, `Betel Drink`) as observed items; do not present them as a complete menu.

## Media & Attribution Integrity
- Preserve `Thennan_Cholai_Media/` originals untouched. Do not rename, delete, or overwrite source files.
- Never claim unavailable or missing assets exist.
- Note that `Thennan_Cholai_Media/Source.txt` and `Gallery.html` flag photographer/music permissions as requiring client confirmation before public/production launch.

## Demo vs. Production Boundary
- This is a **DEMONSTRATION PROJECT** — static local data and simulated reservation flows only.
- Clearly label simulated features (e.g., table reservation form) as demonstration previews; never imply live booking confirmation, payment processing, or real backend persistence.
- Never invent API keys, credentials, or production environment variables.

