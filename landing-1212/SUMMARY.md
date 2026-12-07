# FA'RA London 12.12 Landing Page: Summary

Alag 12.12 sale landing page. Theme: **black & white**. Status (7 Dec 2026): **preview par hai, live nahi**.

**Preview link:** https://faralondon.com/pages/locate-us?view=landing-1212&preview_theme_id=150977347760

## Abhi kya bana hai

### 1. Logo + Nav
- Asli site logo (theme settings `logo`).
- Kaali "liquid" nav bar: selected option ke neeche bar dip hoti hai aur gol bead latakta hai.
- Desktop (1100px+): 10 options (Home, Shop, Clearance Sale, Bundle, Men's Perfume, Women's Perfume, 10 ML Perfumes, Premium Discovery Sets, Locate Us, Contact).
- Mobile / tablet: Home, Bundle, Men, Women, **Menu** (Menu mein saare 10).

### 2. Hero
- Intro (~6.5 sec): "FA'RA 12.12" ubharta hai, lafz alag ho kar beech mein photo khulti hai, thora waqfa, phir naam neeche jata hai aur side photos **upar se utarti** hain.
- Desktop: 7 photos ki patti, beech wali (Oud Gold) bari, neeche bara naam.
- Mobile: 3 photos | bari Oud Gold | 3 photos, neeche naam do lines mein.
- Photos par click se product page khulta hai. Photos ke upar koi text nahi.

## Folder

| Path | Kaam |
|---|---|
| `sections/landing-1212-nav.liquid` | Logo, nav options aur links |
| `sections/landing-1212-hero.liquid` | Hero markup aur editor settings |
| `assets/landing-1212.css` | Saara design (desktop + mobile) |
| `assets/landing-1212-nav.js` | Liquid nav animation, mobile menu |
| `assets/landing-1212-hero.js` | Hero intro animation |
| `assets/l1212-*.webp` | Hero photos (FA'RA shoot) |
| `layout/landing-1212.liquid` | Page ka dhancha (site header/footer ke baghair) |
| `templates/page.landing-1212.json` | Page template, hero photos ki list |
| `prototype/` | Pehla local namuna, ab use nahi hota |
| `push-preview.ps1` | Preview theme update karne ki script |

## Preview update karna

Theme folder (`local_theme_fara`) se PowerShell mein:

```powershell
.\landing-1212\push-preview.ps1
```

## Baqi kaam
- [ ] Aage ke sections (products, bundles, offers, footer)
- [ ] 12.12 ka offer text / discount % aur "Shop Now" button
- [ ] Asli phone par check
- [ ] Live karna (neeche dekhein)

## Live kaise hoga (sirf approval ke baad)
1. Is folder ki files live theme par `--nodelete` ke saath push.
2. Shopify admin mein naya Page (jaise `/pages/12-12`) banana, template `landing-1212`.
