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

## LIVE (16 Dec 2026 se): landing hi homepage hai
- Live `templates/index.json` = `templates/page.landing-1212.json` ki copy (layout `landing-1212`). Landing mein template/settings badlo to index.json bhi update karo.
- Ab preview ke baad bhi live par daalne se pehle Osama se poochna. Live push: `shopify theme push --path landing-1212 --theme 144548528304 --nodelete --allow-live --only <file>` (kabhi --nodelete/--only ke baghair nahi).
- **Purana homepage wapas lana:** `backups/index.before-12.12.json` ko `templates/index.json` par copy karo aur sirf woh file live push karo (`--only templates/index.json`). Poori theme ka backup: "BACKUP live before 12.12 home 2026-12-16" (#151105437872).
- Sale 20 Dec 2026 11:59 PM khatam: us ke baad purana homepage wapas lagana (Osama se confirm).
