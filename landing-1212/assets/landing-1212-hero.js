// 12.12 hero intro. Aakhri layout CSS ka hai; JS sirf wahan tak ka safar animate karta hai.
(function () {
  const hero = document.querySelector('[data-hx]');
  if (!hero) return;
  const word = hero.querySelector('.hx-word');
  const [a, b] = word.querySelectorAll('span');
  const tiles = [...hero.querySelectorAll('.hx-tile')];
  const feature = hero.querySelector('.hx-tile.is-feature') || tiles[Math.floor(tiles.length / 2)];
  const featurePic = feature.querySelector('.hx-pic');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const TOTAL = 5000; // ms, poora intro (bara = dheema)
  const SMALL = 0.3;  // shuru mein naam kitna chhota
  const EASE = 'cubic-bezier(.65, 0, .35, 1)';

  // bara naam screen ki chaurai (aur oonchai) ke hisaab se fit
  function fit() {
    word.style.fontSize = '100px';
    const stacked = getComputedStyle(word).flexDirection === 'column'; // mobile: do lines
    // desktop: naam beech wali photo se 1.5 guna chaura, taake dono taraf bahar nikle
    const target = stacked ? hero.clientWidth * 0.6 : featurePic.offsetWidth * 1.55;
    const size = Math.min((target / word.offsetWidth) * 100, innerHeight * (stacked ? 0.108 : 0.22));
    word.style.fontSize = size + 'px';
  }

  const ready = () => Promise.race([
    Promise.all([
      document.fonts ? document.fonts.ready : null,
      ...[...hero.querySelectorAll('img')].map((img) => img.decode().catch(() => {})),
    ]),
    new Promise((resolve) => setTimeout(resolve, 2500)),
  ]);

  function intro() {
    const box = hero.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    const cy = box.top + Math.min(box.height, innerHeight - box.top) / 2;
    // photo do lafzon ke jor par khulti hai, is liye jor ko screen ke beech rakhte hain
    const ra = a.getBoundingClientRect();
    const joint = b ? (ra.right + b.getBoundingClientRect().left) / 2 : ra.left + ra.width / 2;
    const pic = featurePic.getBoundingClientRect();
    const stacked = getComputedStyle(word).flexDirection === 'column';
    const small = !b ? 0.6 : stacked ? 0.42 : SMALL; // akela logo zyada chhota nahi
    const picScale = Math.max(56, Math.min(box.width * (stacked ? 0.28 : 0.085), 120)) / pic.width;
    const gap = pic.width * picScale / 2 + 8;
    const gapY = pic.height * picScale / 2 + 10;

    // har lafz: beech mein chhota -> alag -> apni jagah
    const words = (el, side) => {
      const r = el.getBoundingClientRect();
      const ox = r.left + r.width / 2;
      const oy = r.top + r.height / 2;
      // mobile par lafz upar/neeche khulte hain, desktop par dayen/bayen
      const x = !b || stacked ? cx - ox : cx + (ox - joint) * small - ox;
      const y = b && stacked ? cy + side * (r.height * small / 2) - oy : cy - oy;
      const closed = `translate(${x}px, ${y}px) scale(${small})`;
      // akela logo upar hat jata hai aur photo us ke neeche khulti hai
      const open = !b
        ? `translate(${x}px, ${y - gapY - r.height * small / 2}px) scale(${small})`
        : stacked
          ? `translate(${x}px, ${y + side * gapY}px) scale(${small})`
          : `translate(${x + side * gap}px, ${y}px) scale(${small})`;
      el.animate([
        { transform: closed, offset: 0 },
        { transform: closed, offset: 0.18, easing: EASE },
        { transform: open, offset: 0.36 },
        { transform: open, offset: 0.62, easing: EASE },
        { transform: 'none', offset: 0.92 },
        { transform: 'none', offset: 1 },
      ], { duration: TOTAL, fill: 'backwards' });
      el.firstElementChild.animate([
        { transform: 'translateY(55%)', clipPath: 'inset(0 -20% 100% -20%)' },
        { transform: 'none', clipPath: 'inset(-25% -20% -25% -20%)' },
      ], { duration: 1000, easing: 'cubic-bezier(.22, .8, .24, 1)', fill: 'backwards' });
    };
    words(a, -1);
    if (b) words(b, 1);

    // beech wali photo: lafzon ke darmiyan khulti hai, phir bari ho kar apni jagah
    const dx = cx - (pic.left + pic.width / 2);
    const dy = cy - (pic.top + pic.height / 2);
    const at = (s) => `translate(${dx}px, ${dy}px) scale(${s})`;
    featurePic.animate([
      { transform: at(0), offset: 0 },
      { transform: at(0), offset: 0.18, easing: EASE },
      { transform: at(picScale), offset: 0.36 },
      { transform: at(picScale), offset: 0.62, easing: EASE },
      { transform: 'none', offset: 0.92 },
      { transform: 'none', offset: 1 },
    ], { duration: TOTAL, fill: 'backwards' });

    // baqi photos upar se neeche utarti hain, beech se bahar ki taraf ek ek karke
    const mid = tiles.indexOf(feature);
    tiles.forEach((tile, i) => {
      if (tile === feature) return;
      const drop = tile.getBoundingClientRect().bottom - box.top + 20;
      // mobile par har column mein neeche wali photo pehle utarti hai
      const step = stacked ? 2 - (i < mid ? i : i - mid - 1) : Math.abs(i - mid) - 1;
      tile.animate([
        { transform: `translateY(${-drop}px)` },
        { transform: 'none' },
      ], { duration: 1500, delay: TOTAL * 0.7 + step * 220, easing: 'cubic-bezier(.22, .8, .24, 1)', fill: 'backwards' });
    });
  }

  // Header (announcement bar + nav) ki asli oonchai: CSS hero ko "screen minus header" ke andar rakhta hai,
  // taake desktop par tiles aur 12.12 naam ek hi screen mein aayen.
  function measureChrome() {
    const an = document.querySelector('[data-an]');
    const nav = document.querySelector('[id$="__nav"]');
    const h = (an && !an.hidden ? an.getBoundingClientRect().height : 0) + (nav ? nav.getBoundingClientRect().height : 0);
    if (h) document.documentElement.style.setProperty('--chrome-h', Math.round(h) + 'px');
  }
  function refit() { measureChrome(); fit(); }

  measureChrome(); // layout pehle hi sahi size le (intro se pehle)
  ready().then(() => {
    refit();
    hero.classList.remove('is-loading');
    if (!reduce && hero.animate && scrollY < 80) intro();
    // mobile par scroll karte waqt address bar chhupne se bhi 'resize' aata hai: chaurai na badle to dobara size mat karo (jhatka lagta tha)
    let lastWidth = innerWidth;
    addEventListener('resize', () => {
      if (innerWidth === lastWidth && matchMedia('(pointer: coarse)').matches) return;
      lastWidth = innerWidth;
      refit();
    });
    document.addEventListener('l1212:chrome', refit); // announcement bar band hone par
  });
})();
