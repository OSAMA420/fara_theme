# FA'RA London: Memory (tareekh wise log)

Naya session shuru karte waqt `CLAUDE.md`, `SUMMARY.md` aur yeh file parhein. Nayi entry sab se neeche.

## Oct 2026
- Product descriptions aur note icons (Impulse, Imperial Vanilla, Pour Homme waghera).
- Collections, gift box price fix, 11.11 banner links, infinite scroll.
- Cart exit offer banaya, phir ON HOLD.

## Nov 2026
- 11.11 SALE nav link + blink. Desktop nav `header-search` section ke blocks se aata hai, mobile `mb_nav` se: dono edit karne padte hain.
- Star Walker 100/50 ML variants (Admin API). Inventory scope nahi hai, stock admin ya CSV se.
- Sale hatane aur bundle 10/20/25/30% ki CSVs (`exports/`). Product CSV mein sirf zaroori columns, warna content overwrite hota hai; "Overwrite products with matching handles" tick.
- Men's collection. API se publish nahi ho sakti thi (publications scope nahi), admin se publish ki.
- FA'RA homepage redesign mockup (claude.ai design, live par kuch nahi).

## 7 Dec 2026
- 12.12 landing page shuru aur preview tak (detail `md/landing-1212/MEMORY.md`). Git `ffa3be5`.

## 8 Dec 2026
- Rule laga: kaam ke saath saath `CLAUDE.md`, `MEMORY.md`, `SUMMARY.md` update karte rehna. Teeno files theme root mein banayi, aur `landing-1212/CLAUDE.md`.
- Ye root files abhi git mein commit/push nahi hui.
- Saari .md files `md/` folder mein shift (README.md root mein rahi; root `CLAUDE.md` = `@md/CLAUDE.md` import).
- 12.12 hero: bare text ki jagah FA'RA logo (preview par).
- 12.12 hero wordmark theek kiya: logo wali lettering mein FA'RA + 12.12 (preview par).

## 9 Dec 2026
- Roz ki packing list PDF (warehouse ke liye): Osama `Product_Export/` mein orders export daalta hai, hum `node packing-list/make-packing-list.js Product_Export --no-cancelled` se PDF banate hain (`orders_packing_list.pdf`). FARA, Elvawn, SF alag sections, cancelled orders PDF se hata diye jate hain. "Your Choice" bundle ke perfume naam export mein nahi aate, Shopify mein dekhne padte hain. Detail: auto-memory `orders-packing-pdf`.
- 9 Dec: Rule: jawab Roman Urdu mein (Devanagari nahi). md/CLAUDE.md aur auto-memory dono mein likha.

- 10 Dec: Men's collection card par STAR WALKER ki range (Rs.3,850 – 5,760) ki jagah sirf 100ML price (del 7,200, 5,760). snippets/product-price.liquid mein: product ka '100ML' variant ho to card usi ki price/compare dikhata hai (sab listings: collection, search, home). Local preview par test OK; 10 Dec ko Osama ke kehne par LIVE push ho gaya. Note: dev.ps1 abhi 'assets/custom.css generated asset' error se ruk jata hai; kaam chalane ke liye `shopify theme dev --store faralondon.myshopify.com --ignore assets/custom.css`.
