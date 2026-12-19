# FA'RA London 12.12 Landing Page: Summary

Alag 12.12 sale landing page. Theme: **black & white**. Status (19 Dec 2026): homepage par ab PURANA main page hai (landing hata di gayi). Landing files live theme mein mojood hain (unused), preview: ?view=landing-1212.

Page ki tarteeb: announcement bar, header + search + nav, hero, divider, countdown, **Upto 50% Off deals**, best sellers, collection, footer.

**Preview link:** https://faralondon.com/pages/locate-us?view=landing-1212&preview_theme_id=150977347760

## Abhi kya bana hai

### 1. Logo + Nav
- Asli FA'RA logo (transparent), frosted glass header (phone, email, login, bag + ginti), glassy pearl background.
- Kaali "liquid" nav bar: selected option ke neeche bar dip hoti hai aur gol bead latakta hai.
- Desktop (1100px+): 10 options (Home, Shop, Clearance Sale, Bundle, Men's Perfume, Women's Perfume, 10 ML Perfumes, Premium Discovery Sets, Locate Us, Contact).
- Mobile / tablet: Home, Bundle, Men, Women, **Menu** (Menu mein saare 10).

### 2. Hero
- Intro (~5.5 sec): "FA'RA 12.12" ubharta hai, lafz alag ho kar beech mein photo khulti hai, thora waqfa, phir naam neeche jata hai aur side photos **upar se utarti** hain.
- Desktop: 7 photos ki patti (bayen Gorgeous, Floral Garden, Florascent; dayen Wild, Pour Homme, Nuit), beech mein "flat 20% off" sale poster, neeche "FA'RA 12.12" (FA'RA LONDON logo wale lettering mein).
- Mobile: 3 photos | bari Oud Gold | 3 photos, neeche "FA'RA / 12.12" do lines mein.
- Photos par click se product page khulta hai. Photos ke upar koi text nahi.

### Bag window (side drawer)
- Add to bag par photo bag mein girti hai, phir side window: items, quantity, Remove, Subtotal, Checkout, View cart. Gift card (Giftkarte) hissa PENDING (app ka integration chahiye).

### Collection (sab se neeche)
- Purana 5-tab section: For Him, For Her, Bundles, Discovery Sets, 10 ML.

### Footer
- Kaala glass footer: newsletter, Get in touch, About Us, Customer Services, Stay Connected, social, copyright. Links asli site ke.

### Divider
- Hero aur countdown ke beech tircha kaala chalta band (`sections/landing-1212-divider.liquid`).

### Upto 50% Off deals (countdown ke baad)
- Bayen Wild ka kaala bara card (-50%, stars, BaadMay, countdown, Add to bag), dayen 9 bundles slide. Purana "Wild spotlight" section hata diya.
- "Your Choice" bundles par poori landing mein "Choose perfumes" (product page).

### Announcement bar, search, stars, BaadMay
- Sabse upar 3 messages wali bar; header mein search (suggestions); cards par Judge.me stars aur BaadMay badge.

### Best sellers
- 3 tabs: Best for Him, Best for Her, 50 ML + Offer (asli sales data se). Hover par doosri photo, mobile par 2 column.
- Card par sirf Add to bag / Choose option (View button hata diya).

### 3. Countdown
- Kaala glass panel: "Sale ends in", Days / Hours / Minutes / Seconds, "Shop the sale" button.
- Example waqt: 15 Dec 2026 raat 11:59 (editor se badalta hai).

### Voice
- Page khulne ke 4 sec baad ek baar voice (7.8s), bina button. Browser roke to pehle tap par. Dobara test: `?voice=again`.

## Folder

| Path | Kaam |
|---|---|
| `sections/landing-1212-nav.liquid` | Logo, nav options aur links |
| `sections/landing-1212-hero.liquid` | Hero markup aur editor settings |
| `assets/landing-1212.css` | Saara design (desktop + mobile) |
| `assets/landing-1212-nav.js` | Liquid nav animation, mobile menu |
| `assets/landing-1212-hero.js` | Hero intro animation |
| `sections/landing-1212-countdown.liquid` + `assets/landing-1212-countdown.js` | Countdown timer |
| `sections/landing-1212-footer.liquid` | Footer |
| `sections/landing-1212-collection.liquid` + `snippets/landing-1212-card.liquid` + `assets/landing-1212-collection.js` | Best sellers tabs, cards, viewer |
| `assets/l1212-*.webp` | Hero photos (FA'RA shoot) |
| `layout/landing-1212.liquid` | Page ka dhancha (site header/footer ke baghair) |
| `templates/page.landing-1212.json` | Page template, hero photos ki list |
| `source/` | Original banner file (Shopify par nahi jati) |
| `prototype/` | Pehla local namuna, ab use nahi hota |
| `push-preview.ps1` | Preview theme update karne ki script |

## Preview update karna

Theme folder (`local_theme_fara`) se PowerShell mein:

```powershell
.\landing-1212\push-preview.ps1
```

## Baqi kaam
- [x] Countdown end date: 20 Dec 2026 11:59 PM.
- [ ] Asli Android / iPhone par scroll, tap aur voice test.
- [ ] Desktop sticky header choti screen par ~35% jagah leta hai (search ko icon banana?).
- [ ] Sale poster "flat 20% off" ko store ke asli discount se milana.
- [ ] Giftkarte bag window mein: ON HOLD.
- [x] Live ho gaya (16 Dec).
- [x] Purana homepage wapas lag gaya (19 Dec). Landing dobara homepage banani ho: templates/page.landing-1212.json ko templates/index.json par copy karke push.

## Live kaise hoga (sirf approval ke baad)
1. Is folder ki files live theme par `--nodelete` ke saath push.
2. Shopify admin mein naya Page (jaise `/pages/12-12`) banana, template `landing-1212`.
- [ ] 12.12: hero banner 'SAVE FLAT 20% OFF' likha hai; 100ML par 20% asal mein laga hai ya nahi, confirm karna.
- [ ] 12.12: Wild par 50% asal mein lagana (price 3,900 + compare 7,800 ya Osama ka tareeqa); tab spotlight par badge dikhega.
- [ ] 12.12 bag window: Giftkarte gift card voucher hissa (asli site jaisa) — Osama ke faisle ka intezar (md\/landing-1212\/MEMORY.md dekhein).
- [x] 12.12: BaadMay badge landing cards par lag gaya (10 Dec, sirf local test; preview/live par abhi nahi gaya). Giftkarte HOLD.
- [x] 12.12: Judge.me stars + review count landing cards par lag gaye (10 Dec, sirf local test; preview/live par abhi nahi gaya).
- [x] 12.12: Header mein search bar (predictive suggestions) lag gayi (10 Dec, sirf local test; preview/live par abhi nahi gaya).
- [x] 12.12: Announcement bar (asli site jaisa, sabse upar, 3 messages) lag gayi (10 Dec, sirf local test; preview par abhi nahi).
- [ ] 12.12: iPhone par card tap asli device par test karwana (hover fix lag chuka preview par).
- [ ] 12.12 deals section ka countdown 15 Dec raat ko khatam: nayi tareekh ya timer hatana? (hero 'Upto 50%' section preview par; git push baqi)
- [ ] 12.12: asli Android/iPhone par scroll test; desktop sticky header choti screen par ~35% jagah leta hai (search ko icon banana?).
- [ ] 12.12 categories section: preview par, Osama ke OK ke baad git/live.
- [ ] 12.12 best sellers carousel: preview par, OK ke baad git/live.
- [ ] 16 Dec: collection carousel (10 products), header compact-on-scroll aur footer 2025: preview aur git par, live nahi.
- [ ] Gift card link: ON HOLD (approval baqi). Tayyar code: backups/giftcard-link-on-hold.patch.
