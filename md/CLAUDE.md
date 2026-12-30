# FA'RA London theme: Claude ke liye instructions

## Documentation rule (Osama, 8 Dec 2026): hamesha follow karna
Saari .md files `md/` folder mein rakhni hain (feature ki files `md/<feature>/` mein). Is project mein jo bhi kaam ho, ye 3 files **kaam ke saath saath** update hoti rahen (aakhir mein ikattha nahi):

| File | Is mein kya |
|---|---|
| `CLAUDE.md` | Rules, kaam karne ka tareeqa, zaroori facts (yeh file) |
| `MEMORY.md` | Tareekh wise log: kya kiya, kya faisla hua, kya seekha |
| `SUMMARY.md` | Abhi ki surat-e-haal: kya live hai, kya preview par, kya pending |

- Har task ke baad: `MEMORY.md` mein entry, aur status badla ho to `SUMMARY.md`.
- Naya rule ya pasand batayi jaye to `CLAUDE.md`.
- Kisi alag feature (jaise 12.12 landing) ki yahi 3 files `md/<feature>/` mein rakho aur update karo. Root `CLAUDE.md` sirf `md/CLAUDE.md` ko import karti hai; use hatana nahi.
- In files mein passwords, tokens, customer data ya personal details **kabhi nahi** (repo GitHub par hai).

## Baat karne ka tareeqa
- Osama Roman Urdu / Hinglish mein likhta hai (kabhi voice-to-text se Devanagari script mein bhi aata hai). **Jawab hamesha Roman Urdu (English letters) mein**, Devanagari/Hindi script mein kabhi nahi. Seedha aur chhota.
- Likhi ya badli hui code files chat mein bhejni hain.

## Deploy / git rules
- `git push` ya live theme deploy se pehle **hamesha poochna**. Sirf us waqt bina poochay jab Osama ne usi message mein kaha ho.
- Live theme: `unsen-v1-9-3-1` #144548528304 (store `faralondon.myshopify.com`).
- Live par sirf `--only <file> --allow-live`; plain `shopify theme push` kabhi nahi.
- `config/settings_data.json` aur `templates/*.json` Theme Editor ki files hain: edit se pehle live se pull.
- **ON HOLD:** `layout/theme.liquid` aur `snippets/cart-exit-offer.liquid` push/commit nahi karne. Isi wajah se `deploy.ps1` bhi nahi chalana jab tak Osama release na kare.
- Commit mein sirf apne kaam ki files add karo (`git add <path>`), `git add -A` nahi (exports, Excel, photos untracked pade hain).
- Free shipping threshold Rs 3,950: badalna nahi.
- Passwords kabhi type nahi karna; login Osama khud karta hai.
- Permanent delete se pehle confirm.

## Aur docs
- `md/FARA-HANDOVER.md`: theme setup, deploy script aur purane features (aakhri update Aug 2026).
- `md/landing-1212/CLAUDE.md`: 12.12 landing page.

## Shopify Admin API (orders data)
- `shopify store execute` / `shopify store bulk execute -s faralondon.myshopify.com` stored auth se chalta hai. Orders ke liye `read_orders` scope chahiye: `shopify store auth ... --scopes read_orders,read_products,read_inventory,write_products` (browser approval Osama karta hai; zaroorat ho to URL doosre profile mein paste).
- Timeline notes = `order.events` mein `CommentEvent` (`rawMessage`, `attachments`). `author` field mat mangna: ACCESS_DENIED aata hai.
- Order "Total" ke liye `currentTotalPriceSet` (order edit ke baad wala), `totalPriceSet` original hai.

## Local preview
- Pehle local: `.\dev.ps1` (hot-reload http://127.0.0.1:9292, live store ko nahi chhoota). Theek lage to Osama se poochna, phir deploy.
- `md/SESSION-HANDOVER.md`: naya session shuru ho to sab se pehle yeh (30 Dec 2026 tak ki surat-e-haal aur pending).

## Kaam karne ka tareeqa (Dec 2026 se seekha)
- Pehle preview dikhao (local ya temp link), Osama dekhe, phir live. "git + live push" = pehle pull (GitHub aur live ki
  files dono compare), phir dono; akela "git push" = sirf git.
- Live push se pehle jo file badli hai usay live se pull karke milao (Theme Editor mein change ho sakta hai).
- Nakli reviews / customer awaz live par kabhi nahi. Voice note samples sirf preview aur Theme Editor mein.
- Cards / lists mein Osama ko carousel (swipe + dots + arrows) pasand hai, lambi list nahi; ek waqt mein sirf ek card, side se agle card ki jhalak nahi; mobile par pehle check.
- Local preview jab `dev.ps1` atke: temp folder mein theme copy (on-hold files HEAD wali), `shopify theme pull --only
  "blocks/*"` usmein (repo mein `blocks/` nahi), phir `shopify theme dev --path <temp> --ignore assets/custom.css
  --ignore assets/t4s_loader.svg`. Temp link: `?preview_theme_id=<server output wala id>`. localhost par Giftkarte nahi chalta.
