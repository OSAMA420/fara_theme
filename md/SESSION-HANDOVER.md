# Session handover (30 Dec 2026)

Naya session: pehle yeh file, phir `md/CLAUDE.md`, `md/SUMMARY.md`, `md/MEMORY.md` (aakhri entries) parho.
Kaam isi folder mein karo (git worktree mein nahi: untracked / on-hold files sirf yahan hain).

## Abhi ki surat-e-haal
- Git: `main` = GitHub, aakhri kaam bundle page notes (30 Dec). Live theme `unsen-v1-9-3-1` #144548528304.
- Homepage: purana main page (12.12 landing 16-19 Dec live rahi, phir hata di). Landing files live mein unused.
- Homepage sale section: "Upto 30% Discount", sirf 9 bundles (Wild hata diya).
- Announcement bar: FARA-FAMILY 10% line chalu. Menu ke "12.12 SALE" links band (`disabled`, delete nahi).
- Footer / Contact page: UK aur Pakistan (Karachi) address alag alag.
- Product page (LIVE, 29 Dec): naya Judge.me reviews design (`snippets/fara-reviews-ui.liquid`).
- Product page: voice notes block (`fara_voice` in `main-product`, `snippets/fara-voice-notes.liquid`) live hai lekin
  customers ko tab tak nazar nahi aata jab tak asli audio link na dala jaye.

## Pending (Osama ka faisla / cheez chahiye)
- Voice notes: 2-3 asli customers ki audio (ijazat ke saath), naam aur shehar. WhatsApp opus ko MP3 banao. Nakli awaz live par nahi.
- Gift card link in landing bag window: ON HOLD (`backups/giftcard-link-on-hold.patch`).
- Main site naya look (landing jaisa font + background): unapproved, sirf local (`assets/fara-landing-look.css`
  + `snippets/render_bottom.liquid` ka uncommitted hissa). Commit/push mat karo.
- `layout/theme.liquid` aur `snippets/cart-exit-offer.liquid`: ON HOLD.
- Voice notes carousel (`snippets/fara-voice-notes.liquid` ka uncommitted hissa): ON HOLD (30 Dec).
- Collection pages par "Your Choice" bundles ka "Add to cart" perfume chune baghair add karta hai: theek karna?
- Keywords meta tag mein theme ka default text (Theme settings > General): Osama ne filhal rehne diya.
- `VenoBox is not defined` console error (`snippets/product-price.liquid`): theek karne ki tajweez di thi.

## Kaam ka tareeqa (seekha hua)
- Jawab Roman Urdu mein. Live / git push sirf Osama ke kehne par; "git + live" = pehle pull, phir dono.
- Live push: `shopify theme push --theme 144548528304 --only <file> --allow-live` (landing ke liye `--path landing-1212 --nodelete`).
- `templates/*.json` aur `config/settings_data.json` edit se pehle live se pull.
- Local preview: repo mein `blocks/` nahi aur `assets/custom.css`, `assets/t4s_loader.svg` generated hain. Ek temp folder
  mein theme copy karo (on-hold changes HEAD wali), `shopify theme pull --only "blocks/*"` usmein, phir
  `shopify theme dev --path <temp> --ignore assets/custom.css --ignore assets/t4s_loader.svg`.
  Temp link: `https://faralondon.com/?preview_theme_id=<server output wala id>` (localhost par Giftkarte nahi chalta).
