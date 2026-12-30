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
- 10 Dec: Homepage section 'Clearance Sale – Flat 50% OFF' (featured_collection_wJRm3K, collection upto-50-collection, manual sort, abhi sirf Wild) ko 'Upto 50%' + Wild ke baad 9 active bundles banane ki farmaish. Plan Osama ko bheja, haan ka intezar; abhi koi change nahi.
- 10 Dec: Homepage "Upto 50% Discount" section Option B bana kar LOCAL preview par: naya sections/fara-sale-spotlight.liquid + snippets/fara-sale-card.liquid (bayen Wild bara card, dayen 9 bundles slider; products Theme Editor se chune jate hain). templates/index.json = live se pull + yeh section, purana 'Flat 50%' section (featured_collection_wJRm3K) disabled. "Your Choice" bundles par 'Choose perfumes' (product page; wahan dropdowns app 'ymq' se zaroori hain), fixed bundles/Wild par Add to cart (theme side cart). Live par abhi nahi. Live karte waqt: index.json dobara live se pull, sirf yeh 3 files --only.
- 10 Dec: Dekha gaya: collection pages ke theme cards par "Your Choice" bundles ka 'Add to cart' seedha add karta hai (perfume chune baghair). Purana masla, Osama ko bataya, abhi nahi chhera.
- 10 Dec: Upto 50% section: subheading 'Wild flat 50% off and bundle offers'; Wild image chhoti (mobile 268x179, aspect 3/2; tablet 4/3), bundle images 1/1 (section desktop par bhi chhota). Temp link (dev theme) https://faralondon.com/?preview_theme_id=151020339376
- 10 Dec: Homepage 'Upto 50% Discount' section Osama ke kehne par LIVE (sections/fara-sale-spotlight.liquid, snippets/fara-sale-card.liquid, templates/index.json; purana Flat 50% section disabled). Slider ke products Theme Editor se badle ja sakte hain. Local dev server band.
- 10 Dec: Judge.me review widget (product page) ka naya look: snippets/fara-reviews-ui.liquid (CSS + chhota JS), sections/main-product.liquid mein '#judgeme_product_reviews' div se pehle render. Bara average score, kaali rounded bars, gold #B8860B stars, kaale pill buttons, 2-column review cards (mobile 1), naam ka pehla harf avatar, scroll animation. Local preview par test OK (star filter, write review form, mobile). LIVE NAHI, Osama ke OK ka intezar.
- 10 Dec: Judge.me reviews ka naya UI Osama ke kehne par LIVE (snippets/fara-reviews-ui.liquid + sections/main-product.liquid). Local dev server band.
- 10 Dec: Homepage hero banner mobile par upar/neeche se kat raha tha: slideshow 'custom_mb' (fixed 480px) tha jabke banner 750x1100 hai. custom_mb=false (ab photo ke ratio se unchai). Local test 375/430 OK; LIVE baqi (Osama ke OK ke baad).
- 10 Dec: Hero banner wala kaam Osama ne SKIP karwaya (masla sirf unke apne phone par tha, baki mobiles par theek). Change wapas: custom_mb=true; live par kuch nahi gaya.

## 11 Dec 2026
- (9 Dec) Elvawn Dec discount ki price-only CSV banayi: `exports/elvawn_dec_discount_prices.csv`. Import hui ya nahi, confirm nahi.
- Packing list PDF bani (FARA, 18 orders).

## 12 Dec 2026
- Packing list PDF bani (FARA 8, Elvawn 2 orders).

## 14 Dec 2026
- Packing list PDF bani (FARA 15, Elvawn 1 order).
- 14 Dec: 12.12 landing ka deals section + speed/QA fixes git par push (live nahi). Summary files update.
- 14 Dec: Online payment (IBFT) orders ki Excel: `exports/FARA_online_payment_orders_1Nov-10Dec-2026.xlsx` (Order ID, Total Amount; 9 orders). Tareeqa: `shopify store auth -s faralondon.myshopify.com --scopes read_orders,...` (Osama ne browser mein approve kiya) phir `shopify store bulk execute` se orders + `events` (CommentEvent rawMessage + attachments). 1 Nov - 10 Dec (PKT) mein 518 orders, sirf 9 par timeline comment, sab "payment has been received through the IBFT", sab screenshots check. 7 exact match. 11117925-26: original 10,000, order edit ke baad 6,000 (screenshot bhi 6,000), Excel mein 6,000. 11118197-26: "adv payment" 15,000 screenshot, order total 26,610 (baqi COD, PENDING), Excel mein 26,610.

## 16 Dec 2026
- Packing list PDF bani (FARA 10, Elvawn 2 orders; cancelled hata diye).
- 16 Dec: 12.12 landing (gol categories + dots, best sellers carousel, mobile 3 rows) git par push; live nahi.
- 16 Dec: 12.12 landing (collection carousel, scroll par search icon, footer 2025) git par push; live nahi.
- 16 Dec: 12.12 landing LIVE homepage ban gaya (Osama ke kehne par). Backup: theme 'BACKUP live before 12.12 home 2026-12-16' + backups/index.before-12.12.json. Layout mein SEO title/description/favicon/og tags. Test: homepage, add to bag, mobile, collections page normal.
- 16 Dec: Main site par landing wala look (Inter + Instrument Serif headings, safed-gray glass background, gol cards/buttons): assets/fara-landing-look.css, snippets/render_bottom.liquid se load. Sirf temp link (dev theme) par; LIVE/git NAHI, Osama ke OK ka intezar.
- 17 Dec: Karachi office address (UK wale ke neeche, hubahu) add: main footer (config/settings_data.json), contact page (templates/page.contact-us.json), 12.12 footer (naya setting address_pk). Temp link par OK; LIVE baqi (Osama ke OK ke baad). Policy pages ka address Shopify Admin se hai, theme se nahi.
- 17 Dec: Dono address alag kiye aur 'UK Address' / 'Pakistan Address' naam diye (teeno jagah). Temp link par; live baqi.
- 17 Dec: Main footer mein ek bara icon dono address ke beech ajeeb lag raha tha; ab har address ki apni row + chhota icon, phone/email text ke seedh mein. Temp link par; live baqi.
- 17 Dec: UK address bhi capital letters mein (teeno jagah). Temp link par; live baqi.
- 17 Dec: Address wala kaam LIVE (main footer, contact page, 12.12 footer) aur git par.

## 18 Dec 2026
- Packing list PDF bani (FARA 15, Elvawn 1 order).
- 19 Dec: Osama ke kehne par homepage wapas PURANA (backups/index.before-12.12.json -> live templates/index.json). Sale chalti rahegi (Osama raat ko khud khatam karega). Landing files live mein hain par homepage nahi; aaj 'Upto 50% Discount' section purane homepage par active hai. Git push baqi (poochna).
- 19 Dec: Git ko live ke barabar kiya (homepage purana, settings_data footer live se). Keywords tag (Theme settings > General > Keywords for homepage mein theme ka default text) Osama ne filhal rehne diya.

## 21 Dec 2026
- Packing list PDF bani (FARA 32 orders).

## 21 Dec 2026 (sale khatam CSV)
- Sale khatam karne ki do price-only CSV (live prices se): `exports/fara_end_sale_prices.csv` (36 rows: 100ML perfumes, Pour Homme gift box, discovery sets, Wild -> original; bundles wapas 20/25/30%) aur `exports/elvawn_end_sale_prices.csv` (9 rows, compare-at ko price). Testers/wallets/clutches/Impulse bundle ko nahi chhera. Import hui ya nahi, confirm nahi.
- 21 Dec: Homepage sale section: Wild hata diya (sale khatam), heading 'Upto 30% Discount', subheading 'Bundle offers'; sirf 9 bundles (max discount asli 30%: Bundle of 4 21,000/30,000). sections/fara-sale-spotlight.liquid: bara product na ho to slider poori chaurai (fss-grid--solo). Temp link par; LIVE baqi. NOTE: repo mein 'blocks/' folder nahi hai (live mein ai_gen_block_70157b6 hai); local preview ke liye live se pull karna parta hai.
- 21 Dec: LIVE: (1) homepage sale section = 'Upto 30% Discount' sirf 9 bundles (Wild hata). (2) Announcement bar: FARA-FAMILY 10% line chalu (announcement-bar-2 'disabled' hata diya; ab 3 messages rotate). (3) Menu se '12.12 SALE' band (desktop menu_sale1111 + mobile base_sale1111 'disabled': true, delete nahi; wapas chalu karne ke liye disabled hatao). Git push baqi (poochna).
- 21 Dec: git ko live ke barabar kiya (sale section bundles, FARA-FAMILY bar, 12.12 menu band).

## 22 Dec 2026
- Packing list PDF bani (FARA 12, Elvawn 1 order).
- 2026-12-23: packing list bani (FARA 9, sirf 1 export, 0 cancelled; 1 "Your Choice" bundle order).
- 2026-12-24: packing list bani (FARA 8, sirf 1 export, 0 cancelled, koi "Your Choice" nahi).
- 2026-12-26: packing list bani (FARA 32, Elvawn 1, 0 cancelled; 1 "Your Choice" bundle order).
- 2026-12-28: packing list bani (FARA 33, Elvawn 1, 0 cancelled; 1 "Your Choice" bundle order).
- 2026-12-29: packing list bani (FARA 10, sirf 1 export, 0 cancelled, koi "Your Choice" nahi).
- 29 Dec: Product page par 'What customers say' voice notes: main-product mein naya block 'fara_voice' (Theme Editor: heading + 5 voice slots: audio link, naam, shehar, photo, optional product), snippets/fara-voice-notes.liquid, product.json mein Add to cart ke neeche. SAMPLE awaz (assets/fara-voice-sample.mp3) sirf preview/Theme Editor mein, live par sirf asli audio dalne par section dikhta hai. Fake customer awaz live par nahi. Temp link (dev theme 151281991856) par; LIVE/git baqi. Dev preview ko --ignore assets/t4s_loader.svg bhi chahiye.
- 29 Dec: Voice notes ab carousel (ek card + agle ki jhalak, dots + arrows, swipe). Temp link par; live baqi.
- 29 Dec: Judge.me reviews ka naya UI (reference patchkraze.com): kaala gradient banner (score, stars, Judge.me ki photo gallery, Write a review, filter icon -> star lines, sort icon), neeche quote wale cards (avatar harf, Verified, tareekh, "More"). Sirf snippets/fara-reviews-ui.liquid badla. SIRF LOCAL (Osama: abhi local par rakho); live par purana 10 Dec wala UI. Voice notes bhi local hi.
- 29 Dec: Osama ke kehne par LIVE + git: naya Judge.me reviews UI aur voice notes block. Voice notes customers ko abhi NAZAR NAHI aate (asli audio nahi dali gayi; sample sirf preview/Theme Editor mein).
- 2026-12-30: packing list bani (FARA 29, sirf 1 export, 0 cancelled; 2 "Your Choice" bundle orders).
- 30 Dec: Naye session ke liye md/SESSION-HANDOVER.md banayi.
- 30 Dec: CLAUDE.md (kaam ka tareeqa), SUMMARY.md (poori saaf surat-e-haal) aur MEMORY.md update kiye. Background session wala task delete ho gaya; handover file md/SESSION-HANDOVER.md mojood hai.
- 30 Dec: Teen pending kaam live par check kiye (sirf check, koi code change nahi): (1) 'Your Choice' bundles collection, search aur product page ke STICKY bar se bhi perfume chune baghair cart mein jate hain (test cart mein bundle khaali properties ke saath gaya). (2) VenoBox error live par hai: product-price.liquid ka inline script defer wale baadmay-scripts.js se pehle chalta hai (men collection par 19 dafa). (3) Mobile sticky Add to Cart PEHLE SE LIVE hai (390px par test: main button ke neeche scroll karne par aata hai). Product page par BaadMay text 'Pay in 3 Installments of Rs. X' hai; cards ka 'Pay only' text baqi.
- 30 Dec: Osama ke kehne par pending list se hata diye: Wild ki sale price, sale khatam wali CSVs ka import, Star Walker 50 ML duplicate. In ke baare mein dobara na poochna. Voice notes aur baqi kaam pending hain.
- 30 Dec: NAYA KAAM: Impulse + Imperial Vanilla bundle page (ad ka landing page) ki description mein dono perfumes ke icon wale notes. Teen design ka namoona: mockups/bundle-notes/index.html + options.png (A tabs, B upar neeche, C tabs + swipe cards; mashwara C, desktop par dono saath). Osama ke chunne ka intezar; theme mein kuch nahi badla. Baqi 4 kaam pending hi hain.
- 30 Dec: Bundle notes (Osama: desktop A, mobile C) ban gaya: snippets/fara-bundle-notes.liquid (naya) + snippets/product_tabs.liquid (sirf handle bundle-offer-impulse-imperial-vanilla par description ki jagah). Notes/icons Impulse aur Imperial Vanilla ki apni product description se khud aate hain ('Top Notes</strong>' wali banawat badli to aam description dikhegi). Test 390/320/1366 OK. Sirf dev theme 151281991856 par; LIVE/git NAHI, Osama ke OK ka intezar. Pending sawal: description mein EDP, box par Extrait de Parfum. Seekha: mask-image ke saath mix-blend-mode usi element par lagao warna safed dabba aata hai.
- 30 Dec: Bundle notes: Osama ke kehne par Bottles/Lasting/Sillage wali line hata di, naam ke neeche 'Scent profile' heading lagayi. Preview par; live/git baqi.
- 30 Dec: Osama: carousel mein ek waqt mein SIRF EK card, side se agla card nazar na aaye. Voice notes (snippets/fara-voice-notes.liquid, mobile + desktop) aur bundle notes (mobile) dono par lagaya; card badalne par pehli awaz ruk jati hai. Preview par; live/git baqi.
- 30 Dec: Voice notes ke arrows 'Shop Worry-Free' dabbe ke upar chadh rahe the (notice block ka margin-top -35px): .fvn ka neeche ka margin 50px kiya.
- 30 Dec: Osama ke kehne par LIVE + git: bundle page ke notes (snippets/fara-bundle-notes.liquid, snippets/product_tabs.liquid). Push se pehle GitHub aur live se pull karke milaya, dono barabar the. Voice carousel wali tabdeeli (snippets/fara-voice-notes.liquid) Osama ne ROK DI: local mein uncommitted hai, live/git NAHI.
- 30 Dec: Bundle: Imperial Vanilla pehle, Impulse baad mein. Title store mein badal diya ('Bundle Offer - Imperial Vanilla & Impulse', live). Notes ki tarteeb bhi badli aur product_tabs.liquid ab handle ki jagah product.id 8086050767024 dekhta hai (link badalne par na toote): preview par OK, live/git baqi. Link bundle-offer-imperial-vanilla-impulse abhi NAHI badla: live par pehle dono snippets, phir handle (redirectNewHandle: true), phir templates/index.json (homepage slider handle se product leta hai). Landing 12.12 (page.landing-1212.json) mein bhi purana handle hai, dobara lagayein to badalna. NOTE: live index.json git se alag hai (New Year banner, Wild hero, Theme Editor se): hamesha live se pull karke edit.
- 30 Dec: Osama ki haan par LIVE + git: bundle notes mein Imperial Vanilla pehle; product link ab /products/bundle-offer-imperial-vanilla-impulse (purana redirect hota hai); homepage slider (templates/index.json, taaza live se) mein naya handle. index.json ke saath Theme Editor ki live tabdeeliyan (New Year banner, Wild hero) bhi git mein aa gayin. Voice carousel abhi bhi ruka hua.
- 30 Dec: Seekha: product ka handle badalne par Shopify sirf /products/ wala purana link redirect karta hai; /collections/<c>/products/<purana> 404 deta hai. bundle-offer collection wale link ka redirect admin mein haath se banaya (Content > Menus > URL redirects; API mein scope nahi). Baqi collections ke raste wale purane links ka redirect nahi. GitHub par ek alag theme (fara_theme/main) juri hai: Shopify khud commit karta hai, is liye push se pehle hamesha fetch/merge.
- 30 Dec: Homepage ke har product section ke neeche SHOP ALL button (Top products jaisa): Popular Collection -> /collections/all, Upto 30% -> bundle-offer, Must-Have -> new-arrival, Trending -> har tab ki apni collection. Naya snippets/fara-shop-all.liquid; fara-sale-spotlight aur collections-list-carousel mein button text/link Theme Editor settings; inc_tab.liquid aur featured-collection.liquid mein 'view-all' ab hamesha dikhta hai (pehle limit se kam products par chhup jata tha, isi liye Trending par SHOP ALL set hone ke bawajood nazar nahi aata tha). Banner (EXPLORE NOW photo mein), slideshow aur stores section par nahi lagaya. Dev theme par OK; LIVE/git baqi.
- 30 Dec: Homepage sale section ki heading 'Upto 35% Discount' (Osama; Bundle of 4 par asli 35% off hai). Button link: /collections/bundle-offer. Preview par; live/git baqi.
- 30 Dec: Osama ki haan par LIVE + git: homepage SHOP ALL buttons aur 'Upto 35% Discount' heading (pull karke milaya, sab barabar tha; pehle sections, phir index.json push kiya taake naye settings zaya na hon).
- 30 Dec: Product page: 'Shop Worry-Free / Get Your Money Back' label hataya: 'notice' block (main-product.liquid + product.json) aur assets/product-notice.css. Naya block 'fara_exchange' + snippets/fara-exchange.liquid: '14-Day Easy Exchange', sirf 100ML / 50ML / gift box / bundles par (42 products), 10ML, 3ML, discovery set, wallets par nahi (35). Policy page (/pages/re-and-exchange) ke mutabiq 14 din mein sirf EXCHANGE hota hai, refund sirf damage/leak par 24 ghante mein, is liye 'return' nahi likha. Policy mein sirf 100ML aur gift box likha hai: 50ML add karna baqi. Metafields custom.notice_text aur notice_sub (3 products: Impulse, Imperial Vanilla, bundle) abhi store mein hain: delete Osama ke confirm par. Dev theme par; live/git baqi. Voice snippet (on hold) ka neeche margin wapas 22px, kyunke -35px wala dabba nahi raha.
- 30 Dec: NAYI POLICY (Osama): 14 din mein return + refund bhi, sirf 100ML, 50ML aur gift box. Pasand na aane par Rs 250 pickup + Rs 250 delivery = Rs 500 refund se kat-te hain (product sahi mile to), refund 3-5 working days. Label ab '14-Day Easy Return & Exchange' + sizes ki pills. Policy page ka naya text page-content/re-and-exchange.html (purana backups/page-re-and-exchange-2026-12-30.html); yeh Shopify page (Admin > Pages) ka body hai, theme ka nahi, API mein pages scope nahi. FAQ (templates/page.faq.json) ke 4 jumle bhi isi ke mutabiq (pehle 15 din / sirf 100ML likha tha). Sab preview / draft; live baqi.
- 30 Dec: Osama ki haan par LIVE + git: '14-Day Easy Return & Exchange' label (42 products), FAQ, policy page (Admin > Pages > Return and Exchange, HTML view se paste, live se milaya). Purana notice block, product-notice.css (live se bhi) aur metafield definitions custom.notice_text / notice_sub DELETE (values ka backup backups/metafields-notice-2026-12-30.json). Voice carousel abhi bhi ruka hua.
- 30 Dec: Policy page ki headings teal se BLACK (live). Checkout wali refund policy (Settings > Policies) NAHI badli: Osama ke admin account ko us page ki permission nahi, store owner karega. Paste karne ka text page-content/refund-policy.html, purane ka backup backups/policy-refund-2026-12-30.html. Purane text mein 15 din, sirf 100ML / gift box aur chhote charges (cellophane 20, box 50, tester 50, 5% tak use 200) likhe hain: nayi policy mein nahi.
- 30 Dec: Exchange page ka interactive version (Osama ki farmaish): sections/fara-returns.liquid + templates/page.return-exchange.json (purana 'main' section disabled). Bottle jis ka liquid slider se kam hota hai (5% line), size / din / box / refund ya exchange ke jawab se foran nateeja, refund calculator (Rs 500 kaat kar), WhatsApp button tayyar message ke saath (number site ke chat button wala), 4 qadam, neeche poori policy (page.content). Policy ke number section settings mein. Teal = ho sakta hai, maroon = nahi. 14 soortein test OK. Dev theme par; LIVE/git baqi.
- 30 Dec: Interactive exchange page Osama ne HOLD kar di (sections/fara-returns.liquid + templates/page.return-exchange.json: local / dev theme par, live aur git NAHI).
- 30 Dec: 14-Day card se dono points aur 'Conditions and charges' link hataye (Osama), un ki block settings bhi. Card mein ab sirf heading, ek line aur sizes. Preview par; live/git baqi.
- 30 Dec: Chhota 14-Day card LIVE + git (Osama ki haan). Policy page ki black headings aur checkout policy ka text bhi git mein. Exchange page aur voice carousel hold par, git mein nahi.
- 30 Dec: Bundle page ke 'What People Are Saying' mein nayi video PEHLE number par (LIVE). IMG_2193.MP4 58 MB -> video/impulse-imperial-bundle-review.mp4 8.9 MB (720x1280, 45 sec). Tareeqa: Windows ka apna MediaTranscoder (PowerShell, ffmpeg nahi hai), Shopify admin > Files mein upload (upload tool ki had 10 MB), phir Doran Shoppable Videos app > Videos > Import from Shopify, phir Widgets > 'New Bundle Widget' mein add aur drag karke pehle. App free plan: 7 / 50 videos. Yeh app se hai, theme/git mein kuch nahi badla.
- 30 Dec: Bundle review video ka cover badla (LIVE): video ka 8.4 second wala frame, dono bottles (video/impulse-imperial-bundle-cover.jpg). Tareeqa: Shopify admin > Content > Files > video > Thumbnail > Cover image. Doran app live par yahi cover khud utha leti hai (app ke andar purana dikhta rahe to fikr nahi).
