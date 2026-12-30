# FA'RA London: Summary (aakhri update 30 Dec 2026)

## Live theme par (`unsen-v1-9-3-1` #144548528304)
- **Homepage:** purana main page (12.12 landing 16-19 Dec homepage thi, phir hata di).
- **Homepage sale section:** "Upto 35% Discount", 9 bundles + Wild bara card (Theme Editor se wapas aaya). Upar New Year banner.
- **Bundle page videos:** 3 videos (Doran app, 'New Bundle Widget'), nayi review video pehle (30 Dec).
- **Homepage SHOP ALL buttons:** Popular Collection, Upto 35%, Must-Have, Trending (har tab), Top products (30 Dec).
- **Announcement bar:** FARA-FAMILY 10% code, Free Shipping (Rs 3,950+), 65+ stores.
- **Menu:** "12.12 SALE" links band (`disabled`, delete nahi).
- **Footer + Contact page:** UK aur Pakistan (Karachi) address alag alag.
- **Product page:** naya Judge.me reviews design (kaala banner + cards). Star Walker card par sirf 100ML price.
- **Return / refund policy (30 Dec):** 14 din, sirf 100ML / 50ML / gift box, Rs 500 (250 + 250) refund se kat-te hain, 3-5 working days. Label product pages par (`snippets/fara-exchange.liquid`), policy page ka text `page-content/re-and-exchange.html`, FAQ `templates/page.faq.json`: badlein to teeno saath (aur interactive page live ho to us ki section settings bhi).
- **Product page voice notes:** code live, lekin customers ko chhupa (asli audio nahi dali gayi).
- **Imperial Vanilla + Impulse bundle page** (`/products/bundle-offer-imperial-vanilla-impulse`, purana link redirect)**:** description mein dono perfumes ke icon wale notes (desktop tabs, mobile tabs + swipe, ek waqt mein ek card). 30 Dec.
- **Collections:** ek hi page par saare products (infinite scroll).

Git: `main` GitHub ke barabar, aakhri code commit: bundle page notes (30 Dec).

## 12.12 landing page
- Ab homepage nahi. Files live theme mein unused; page `?view=landing-1212` se.
- Detail aur dobara lagane ka tareeqa: `md/landing-1212/CLAUDE.md`.

## Pending / Osama ke faisle
- [ ] Checkout wali refund policy (Settings > Policies): store owner `page-content/refund-policy.html` paste kare (is account ko permission nahi).
- [ ] Voice notes: 2-3 asli customers ki audio (ijazat ke saath), naam aur shehar.
- [ ] Collection pages par "Your Choice" bundles ka "Add to cart" perfume chune baghair add karta hai (search aur product page ke sticky bar se bhi): theek karna?
- [ ] `VenoBox is not defined` console error (`snippets/product-price.liquid`): theek karne ki tajweez di thi.
- [ ] Keywords meta tag mein theme ka default text: Osama ne filhal rehne diya.
- [x] Mobile sticky Add to Cart: pehle se live (30 Dec test). [ ] BaadMay: cards par 'Pay only ... now' text badalna?

## ON HOLD (bina Osama ke kahe na chhero)
- Interactive Return & Exchange page (30 Dec): `sections/fara-returns.liquid` + `templates/page.return-exchange.json`. Sirf local/preview.
- Voice notes carousel (ek waqt mein ek card, awaz rukna, neeche jagah): `snippets/fara-voice-notes.liquid` ka uncommitted hissa. Sirf local/preview.
- `layout/theme.liquid` aur `snippets/cart-exit-offer.liquid` (cart exit offer).
- Gift card link landing bag window mein (`backups/giftcard-link-on-hold.patch`).
- Main site ka naya look (landing jaisa font + background): `assets/fara-landing-look.css` +
  `snippets/render_bottom.liquid` ka uncommitted hissa. Sirf local.

## Roz ka kaam
- Packing list PDF: `Product_Export/` mein orders export daalo, phir "packing list bana do".
  Script `packing-list/make-packing-list.js`, output `orders_packing_list.pdf` (root). Log `md/MEMORY.md` mein.

## Store mein (Admin se)
- Star Walker: 100 ML aur 50 ML do variants.
- "Best Perfumes For Men" collection (`/collections/men`), published.
- "All in One Sale Collection".
