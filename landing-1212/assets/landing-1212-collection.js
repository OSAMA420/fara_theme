// 12.12 collection sections (best sellers + collection): har section ke apne tabs, saajha viewer aur Add to bag.
(function () {
  if (window.__l1212co) return; // do sections ho to script do baar include hoti hai
  window.__l1212co = true;
  const roots = [...document.querySelectorAll('[data-co]')];
  if (!roots.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Add to bag + chhota message (saajha) ----------
  const toast = document.querySelector('.co-toast');
  const msg = toast && toast.querySelector('[data-co-msg]');
  let hideTimer = 0;
  function say(text) {
    if (!toast) return;
    msg.textContent = text;
    toast.hidden = false;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { toast.hidden = true; }, 4500);
  }

  function addToBag(btn, name, img) {
    if (!btn || btn.disabled) return;
    // bag window wala naya tareeqa: photo bag mein girti hai, side window khulti hai
    if (window.L1212Cart) { window.L1212Cart.add(btn, { name, img }); return; }
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Adding...';
    fetch('/cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ id: Number(btn.dataset.variant), quantity: 1 }),
    }).then((r) => {
      if (!r.ok) throw new Error('add failed');
      btn.textContent = 'Added';
      say(name + ' added to your bag');
      document.dispatchEvent(new CustomEvent('l1212:cart-changed'));
    }).catch(() => {
      btn.textContent = 'Try again';
      say('Could not add to bag');
    }).finally(() => {
      setTimeout(() => { btn.disabled = false; btn.textContent = label; }, 1800);
    });
  }

  // ---------- Viewer (lightbox): beech mein bari photo, dono taraf tirchi photos ----------
  const arrow = (d) => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.hidden = true;
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Product viewer');
  lb.innerHTML =
    '<div class="lb-count" aria-live="polite"></div>' +
    '<button class="lb-close" type="button" aria-label="Close viewer">' + arrow('M6 6l12 12M18 6L6 18') + '</button>' +
    '<button class="lb-nav lb-prev" type="button" aria-label="Previous product">' + arrow('M15 5l-7 7 7 7') + '</button>' +
    '<div class="lb-stage"></div>' +
    '<button class="lb-nav lb-next" type="button" aria-label="Next product">' + arrow('M9 5l7 7-7 7') + '</button>' +
    '<div class="lb-cap"><h3 class="lb-name"></h3><p class="lb-price"></p>' +
    '<div class="lb-actions"><button class="lb-add" type="button"></button><a class="lb-link" href="#">Full details</a></div></div>';
  document.body.appendChild(lb);

  const stage = lb.querySelector('.lb-stage');
  const count = lb.querySelector('.lb-count');
  const nameEl = lb.querySelector('.lb-name');
  const priceEl = lb.querySelector('.lb-price');
  const addBtn = lb.querySelector('.lb-add');
  const linkEl = lb.querySelector('.lb-link');
  let items = [];
  let cur = 0;
  let opener = null;
  let moved = false;

  function paint() {
    const item = items[cur];
    count.textContent = (cur + 1) + ' / ' + items.length;
    nameEl.textContent = item.name;
    priceEl.innerHTML = item.price;
    linkEl.href = item.href;
    if (item.variant) {
      addBtn.hidden = false;
      addBtn.dataset.variant = item.variant;
      addBtn.disabled = false;
      addBtn.textContent = 'Add to bag';
    } else {
      addBtn.hidden = true;
    }
    [...stage.children].forEach((slide, i) => {
      const o = i - cur;
      slide.style.setProperty('--o', o);
      slide.style.setProperty('--s', Math.sign(o));
      slide.style.setProperty('--a', Math.min(Math.abs(o), 3));
      slide.classList.toggle('is-center', o === 0);
      slide.classList.toggle('is-far', Math.abs(o) > 2);
      slide.tabIndex = o === 0 ? 0 : -1;
      slide.setAttribute('aria-hidden', o === 0 ? 'false' : 'true');
    });
    lb.querySelector('.lb-prev').disabled = cur === 0;
    lb.querySelector('.lb-next').disabled = cur === items.length - 1;
  }

  function go(i) {
    if (i < 0 || i >= items.length || i === cur) return;
    cur = i;
    paint();
  }

  function open(panel, start, from) {
    items = [...panel.querySelectorAll('.co-card')].map((card) => {
      const add = card.querySelector('.co-add[data-variant]');
      const big = card.querySelector('.co-img-a');
      return {
        name: card.querySelector('.co-name').textContent.trim(),
        price: card.querySelector('.co-price').innerHTML,
        href: card.querySelector('.co-img').getAttribute('href'),
        variant: add ? add.dataset.variant : '',
        src: big ? (big.dataset.full || big.src) : '',
      };
    });
    stage.innerHTML = '';
    items.forEach((item, i) => {
      const slide = document.createElement('div');
      slide.className = 'lb-slide';
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.name;
      img.draggable = false;
      slide.appendChild(img);
      slide.addEventListener('click', () => { if (!moved) go(i); });
      stage.appendChild(slide);
    });
    cur = Math.max(0, start);
    opener = from || null;
    paint();
    lb.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.classList.add('l1212-overlay');
    requestAnimationFrame(() => lb.classList.add('is-open'));
    lb.querySelector('.lb-close').focus({ preventScroll: true });
  }

  function close() {
    if (lb.hidden) return;
    lb.classList.remove('is-open');
    document.documentElement.style.overflow = '';
    document.documentElement.classList.remove('l1212-overlay');
    setTimeout(() => { lb.hidden = true; }, reduce ? 0 : 320);
    if (opener) opener.focus({ preventScroll: true });
  }

  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', () => go(cur - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => go(cur + 1));
  addBtn.addEventListener('click', () => {
    const slideImg = stage.querySelector('.is-center img');
    addToBag(addBtn, items[cur].name, slideImg);
    if (window.L1212Cart) setTimeout(close, 60); // viewer band, bag window khule
  });
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target === stage) close(); });

  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') go(cur - 1);
    else if (e.key === 'ArrowRight') go(cur + 1);
    else if (e.key === 'Tab') { // focus viewer ke andar hi ghoomta rahe
      const f = [...lb.querySelectorAll('button:not([disabled]):not([hidden]), a[href], .lb-slide.is-center')];
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ungli se swipe
  let startX = 0;
  stage.addEventListener('pointerdown', (e) => { startX = e.clientX; moved = false; });
  stage.addEventListener('pointerup', (e) => {
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 10) moved = true;
    if (dx > 50) go(cur - 1);
    else if (dx < -50) go(cur + 1);
    setTimeout(() => { moved = false; }, 0);
  });

  // ---------- Carousel (best sellers): arrows, swipe aur dots ----------
  function carousel(track) {
    const box = document.createElement('div');
    box.className = 'co-car';
    track.before(box);
    box.append(track);
    const button = (cls, label, text) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.setAttribute('aria-label', label);
      b.innerHTML = text || '';
      return b;
    };
    const prev = button('co-arrow co-arrow--prev', 'Previous products', '&#8249;');
    const next = button('co-arrow co-arrow--next', 'Next products', '&#8250;');
    const dots = document.createElement('div');
    dots.className = 'co-dots';
    box.append(prev, next);
    box.after(dots);
    const behavior = reduce ? 'auto' : 'smooth';
    let stops = [];

    const mark = () => {
      let active = 0;
      stops.forEach((s, i) => { if (Math.abs(track.scrollLeft - s) < Math.abs(track.scrollLeft - stops[active])) active = i; });
      [...dots.children].forEach((d, i) => d.setAttribute('aria-current', i === active));
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 8;
    };
    const build = () => {
      const cards = track.querySelectorAll('.co-card');
      const max = track.scrollWidth - track.clientWidth;
      const scrolls = cards.length > 1 && max > 8;
      prev.hidden = next.hidden = dots.hidden = !scrolls;
      if (!scrolls) return;
      const step = cards[1].offsetLeft - cards[0].offsetLeft;
      const perView = Math.max(1, Math.floor((track.clientWidth + 16) / step));
      const pages = Math.ceil(cards.length / perView);
      stops = Array.from({ length: pages }, (_, i) => Math.min(i * perView * step, max));
      dots.replaceChildren(...stops.map((left, i) => {
        const d = button('', 'Page ' + (i + 1));
        d.addEventListener('click', () => track.scrollTo({ left, behavior }));
        return d;
      }));
      mark();
    };
    const move = (dir) => track.scrollBy({ left: dir * track.clientWidth * 0.9, behavior });
    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    track.addEventListener('scroll', mark, { passive: true });
    let width = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; build(); } });
    return build;
  }

  // ---------- Har section ke apne tabs ----------
  function init(root) {
    const tabs = [...root.querySelectorAll('.co-tab')];
    const panels = [...root.querySelectorAll('.co-panel')];
    const pill = root.querySelector('.co-pill');
    const wrap = root.querySelector('.co-tabs-wrap');
    let active = 0;
    let first = true;
    const builds = panels.map((p) => { const t = p.querySelector('.co-grid.is-carousel'); return t ? carousel(t) : null; });

    function movePill() {
      const tab = tabs[active];
      pill.style.width = tab.offsetWidth + 'px';
      pill.style.height = tab.offsetHeight + 'px';
      pill.style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`; // tabs mobile par 2 rows mein bhi aa sakte hain
      // mobile par chuna hua tab nazar mein rahe
      wrap.scrollTo({ left: tab.offsetLeft - (wrap.clientWidth - tab.offsetWidth) / 2, behavior: reduce || first ? 'auto' : 'smooth' });
    }

    function dropIn(panel) {
      if (reduce || !panel.animate) return;
      [...panel.querySelectorAll('.co-card')].forEach((card, i) => {
        card.animate(
          [{ transform: 'translateY(-30px)', opacity: 0 }, { transform: 'none', opacity: 1 }],
          { duration: 800, delay: Math.min(i, 8) * 70, easing: 'cubic-bezier(.22, .8, .24, 1)', fill: 'backwards' }
        );
      });
    }

    function select(i, focus) {
      active = i;
      tabs.forEach((tab, n) => {
        const on = n === i;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
      });
      panels.forEach((panel, n) => { panel.hidden = n !== i; });
      panels[i].querySelectorAll('.co-grid:not(.is-carousel) img[loading="lazy"]') /* carousel: aage wali photos swipe par hi aayen */.forEach((img) => { img.loading = 'eager'; }); // chhupe tab ki photos foran aayen
      movePill();
      if (builds[i]) builds[i](); // chhupe panel ki lambai 0 hoti hai, isliye dikhne par naapo
      if (!first) dropIn(panels[i]);
      if (focus) tabs[i].focus();
      first = false;
    }

    tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)));
    root.querySelector('.co-tabs').addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      select((active + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length, true);
    });
    addEventListener('resize', movePill);
    if (document.fonts) document.fonts.ready.then(movePill);
    select(0);

    // pehli baar nazar aane par cards upar se utarte hain
    if (!reduce && 'IntersectionObserver' in window) {
      const grid = panels[0].querySelector('.co-grid');
      grid.classList.add('is-waiting');
      new IntersectionObserver((entries, observer) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        grid.classList.remove('is-waiting');
        dropIn(panels[0]);
      }, { threshold: 0.12 }).observe(grid);
    }

    root.addEventListener('click', (e) => {
      const add = e.target.closest('.co-add[data-variant]');
      if (add) {
        const card = add.closest('.co-card');
        addToBag(add, card.querySelector('.co-name').textContent.trim(), card.querySelector('.co-img-a'));
        return;
      }
      const view = e.target.closest('.co-view');
      if (view) {
        const card = view.closest('.co-card');
        const index = [...card.parentElement.querySelectorAll('.co-card')].indexOf(card);
        open(panels.find((p) => !p.hidden), index, view);
      }
    });
  }

  roots.forEach(init);
})();
