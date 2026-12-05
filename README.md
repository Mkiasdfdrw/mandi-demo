# دار المندي — Dar Al-Mandi

A bilingual, Arabic-first (RTL) one-page template for a traditional Saudi mandi
restaurant. Built as a **reusable design demo** — no real business is represented here.

عربي أولًا (RTL) مع نسخة إنجليزية، نموذج تصميم قابل لإعادة الاستخدام لمطعم مندي.
لا يمثّل هذا النموذج أي مطعم حقيقي.

## Why this exists

Kept deliberately generic so it can be shown to any mandi restaurant as a portfolio piece,
renamed for a paying client in minutes, and shown to the next one if the first says no.

## What is in the page

- **Hero** — full-bleed platter photograph, name, speciality, district, first price
- **الطبخ على الأصول** — the house statement and three numbers
- **القائمة** — 8 categories, every dish, sizes and prices in SAR
- **الولائم والمناسبات** — catering
- **الزيارة والتواصل** — address, WhatsApp, Instagram

## Swapping in a real client

Two places only:

1. `index.html` — the `<title>`, the meta description, the `og:` tags, the brand block in
   `<header>`, the footer, and the JSON-LD block near the bottom.
2. `assets/js/site.js` — the `META` object at the top (titles and descriptions per language).

Then replace the `wa.me` links with the client's real WhatsApp number, and the
Instagram link with theirs.

All body copy lives in `data-ar` / `data-en` attributes on the element that shows it,
so changing a sentence means changing one attribute in each language.

## Notes

- **No opening hours** are shown: they were never confirmed for any real business, and
  inventing them would be a lie. Add them only from the owner.
- **No halal claim**, no awards, no reviews.
- **No real phone number.** The WhatsApp buttons open a share sheet as a placeholder.
- Footer states it is a demo page.
- Prices here are **sample data** for the template. Always take real prices from the client.

## Files

```
index.html            the whole page
assets/css/site.css   tokens, layout, RTL/LTR via logical properties
assets/js/site.js     language switch, remembered choice, sticky rail
assets/img/           2 photographs (CC0)
```

No framework, no build step, no dependencies. Open `index.html` directly.

## Licence

Code: MIT. Photographs: CC0 — see `CREDITS.md`.
