# 12.12 Landing Page: Claude instructions

Pehle `MEMORY.md` (Osama ki pasand + technical notes) aur `SUMMARY.md` (status) parhein. Project rules theme root ke `CLAUDE.md` mein hain.

- Kaam ke saath saath `MEMORY.md` aur `SUMMARY.md` update karte rehna.
- Poora page black & white; logo asli FA'RA wala.
- Source yahi folder hai; landing ki files theme root mein nahi daalni.
- Preview update: `.\landing-1212\push-preview.ps1` (`--nodelete` kabhi na hatayein).
- Live theme par kuch bhi bina Osama ki ijazat nahi.
- Hero tiles: bayen Gorgeous, Floral Garden, Florascent | beech mein Sale Poster (ratio 0.751, CSS mein 0.751) | dayen Wild, Pour Homme, Nuit. Beech ka ratio badle to CSS ke 3 jagah (--feat-w, mobile calc) bhi badlo.
- Hover effects sirf `@media (hover: hover) and (pointer: fine)` mein rakho (iPhone par pehla tap hover banta hai aur link nahi khulta). Naya :hover effect is block ke bahar mat likho.
- Cards par View button nahi; sirf Add to bag / Choose option.
- ON HOLD: Giftkarte (bag drawer). BaadMay badge cards par LAG GAYA (10 Dec, local test).

## Status (19 Dec 2026): landing homepage nahi hai
- Landing 16-19 Dec live homepage thi. 19 Dec ko Osama ke kehne par purana homepage wapas lagaya: live `templates/index.json` = `backups/index.before-12.12.json`.
- Landing ki files live theme mein hain (unused): `layout/landing-1212.liquid`, `sections/landing-1212-*`, `snippets/landing-1212-*`, `assets/landing-1212*`, `assets/l1212-*`, `templates/page.landing-1212.json`. Alternate page: `/pages/locate-us?view=landing-1212`.
- **Landing dobara homepage banani ho (Osama se poochkar):** `templates/page.landing-1212.json` ko `templates/index.json` par copy karo, phir `shopify theme push --theme 144548528304 --only templates/index.json --allow-live`. Pehle live index.json ka naya backup lo.
- Landing mein kuch badlo to live push: `shopify theme push --path landing-1212 --theme 144548528304 --nodelete --allow-live --only <file>`.
- Gift card link (ON HOLD): `backups/giftcard-link-on-hold.patch`. Main site naya look (ON HOLD, unapproved): `assets/fara-landing-look.css` + `snippets/render_bottom.liquid` (git mein nahi).
