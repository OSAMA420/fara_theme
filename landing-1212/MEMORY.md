# 12.12 Landing Page: Memory (kaam jari rakhne ke liye notes)

Naye session mein pehle yeh file aur `SUMMARY.md` parhein.

## Rules / Osama ki pasand
- Poora page **black & white** theme par. Naye sections bhi isi mein.
- Logo hamesha asli site wala (`settings.logo`), text logo nahi.
- Nav upar, official site wale options, liquid bead effect (reference: 21st.dev "meniscus liquid tab bar").
- Hero reference: "Ross Mason" portfolio hero. Photos ke upar naam/tag **nahi** chahiye.
- Animation dheemi aur smooth, beech mein waqfa. Side photos upar se neeche aati hain.
- Mobile par koi photo chhupni nahi chahiye.
- Images FA'RA ki apni shoot wali.
- Filhal **sirf preview**. Live push se pehle poochna zaroori.
- Jawab Hinglish mein; badli hui code files chat mein bhejni hain.

## Technical notes
- Source of truth: `landing-1212/` folder (theme root mein landing ki files **nahi** rakhni; isse `deploy.ps1` unhe live nahi le jata).
- Preview theme: `150977347760` "FARA 12.12 landing preview" (unpublished; 7 Dec 2026 ki live theme ki copy + yeh files).
- Live theme: `144548528304`.
- Push: `push-preview.ps1` = `shopify theme push --path <folder> --nodelete`. **`--nodelete` kabhi na hatayein**, warna theme ki baqi files delete ho jayengi.
- Preview dekhne ke liye `?view=landing-1212` kisi bhi mojooda page par lagta hai (abhi `locate-us`).
- Layout `content_for_header` rakhta hai (tracking/apps chalte hain), theme ka CSS/header load nahi hota.
- Shopify har section ko wrapper div mein daalta hai, is liye sticky `.shopify-section:first-of-type` par hai.
- Breakpoints: nav compact `<1100px`; mobile hero `<=700px`; tablet portrait alag size.
- Hero mein beech wali photo block setting `feature` se hoti hai; mobile grid maanta hai ke woh **4th** block hai (3 + 1 + 3).
- Animation speed: `assets/landing-1212-hero.js` mein `TOTAL` (abhi 6000ms).
- Test karte waqt `document.getAnimations().forEach(a => a.finish())` se intro skip hota hai.
- Push ke baad CDN ki purani CSS thori der aa sakti hai; dobara reload karein.

## Tareekh (7 Dec 2026)
1. Liquid nav ka local prototype.
2. Nav upar, official options.
3. Shopify theme files + unpublished preview theme.
4. Files alag folder `landing-1212/` mein.
5. Hero intro animation.
6. Photo captions hataye, photos upar se aati hain, animation dheemi.
7. Black & white theme, asli logo.
8. Mobile/tablet responsive (compact nav + Menu).
9. Mobile hero: 3 + bari + 3 layout.
