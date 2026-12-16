// Header search: type karte hi product suggestions (Shopify predictive search), Enter par /search page.
// Neeche scroll par bar chhup jati hai, upar scroll par wapas aati hai.
(function () {
  const wrap = document.querySelector('[data-search-wrap]');
  if (!wrap) return;
  const form = wrap.querySelector('.top-search');
  const input = form.querySelector('input[name="q"]');
  const clear = form.querySelector('.ts-clear');
  const box = form.querySelector('.ts-results');
  const header = wrap.closest('.top');
  const suggestBase = (form.dataset.suggestUrl || '/search/suggest').replace(/\/$/, '');
  const allLabel = form.dataset.allLabel || 'See all results';

  let timer = 0, ctrl = null, lastQuery = '';

  const money = (v) => 'Rs.' + Number(v).toLocaleString('en-US', { maximumFractionDigits: 0 });
  const thumb = (src) => {
    try { const u = new URL(src, location.href); u.searchParams.set('width', '120'); return u.toString(); } catch (e) { return src; }
  };
  const open = () => { box.hidden = false; input.setAttribute('aria-expanded', 'true'); };
  const close = () => { box.hidden = true; input.setAttribute('aria-expanded', 'false'); };

  function render(products, q) {
    box.textContent = '';
    if (!products.length) {
      const none = document.createElement('p');
      none.className = 'ts-none';
      none.textContent = 'No products found for "' + q + '"';
      box.appendChild(none);
    }
    products.forEach((p) => {
      const a = document.createElement('a');
      a.className = 'ts-item';
      a.href = p.url;
      a.setAttribute('role', 'option');
      const img = document.createElement('img');
      img.alt = '';
      img.width = 56; img.height = 56; img.loading = 'lazy';
      if (p.image) img.src = thumb(p.image);
      const text = document.createElement('span');
      text.className = 'ts-text';
      const name = document.createElement('span');
      name.className = 'ts-name';
      name.textContent = String(p.title || '').split(' | ')[0];
      const price = document.createElement('span');
      price.className = 'ts-price';
      const cmp = parseFloat(p.compare_at_price), cur = parseFloat(p.price);
      if (cmp > cur) { const s = document.createElement('s'); s.textContent = money(cmp); price.appendChild(s); }
      price.appendChild(document.createTextNode(money(cur)));
      text.append(name, price);
      a.append(img, text);
      box.appendChild(a);
    });
    const all = document.createElement('a');
    all.className = 'ts-all';
    all.href = form.action + '?type=product&q=' + encodeURIComponent(q);
    all.textContent = allLabel + ' for "' + q + '"';
    box.appendChild(all);
    open();
  }

  function search(q) {
    if (ctrl) ctrl.abort();
    ctrl = new AbortController();
    const url = suggestBase + '.json?q=' + encodeURIComponent(q) +
      '&resources[type]=product&resources[limit]=6&resources[options][unavailable_products]=last';
    fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => { if (input.value.trim() === q) render((d.resources && d.resources.results && d.resources.results.products) || [], q); })
      .catch((e) => { if (e && e.name === 'AbortError') return; close(); });
  }

  input.addEventListener('input', () => {
    const q = input.value.trim();
    clear.hidden = !input.value;
    clearTimeout(timer);
    if (q.length < 2) { lastQuery = ''; close(); return; }
    if (q === lastQuery) return;
    lastQuery = q;
    timer = setTimeout(() => search(q), 220);
  });
  input.addEventListener('focus', () => { if (box.children.length && input.value.trim().length >= 2) open(); });

  clear.addEventListener('click', () => {
    input.value = '';
    clear.hidden = true;
    lastQuery = '';
    close();
    input.focus();
  });

  // Khali search par submit nahi
  form.addEventListener('submit', (e) => { if (!input.value.trim()) { e.preventDefault(); input.focus(); } });

  // Keyboard: neeche/upar teer se results, Esc se band
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { close(); input.focus(); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const items = [...box.querySelectorAll('a')];
    if (box.hidden || !items.length) return;
    e.preventDefault();
    const i = items.indexOf(document.activeElement);
    const next = e.key === 'ArrowDown' ? items[Math.min(i + 1, items.length - 1)] : (i <= 0 ? input : items[i - 1]);
    next.focus();
  });
  document.addEventListener('click', (e) => { if (!form.contains(e.target)) close(); });

  // NOTE: pehle scroll par search bar chhupti thi; us se header ki height badalti thi aur nav scroll par
  // upar-neeche hilta tha (layout shift). Ab header ki height hamesha ek jaisi rehti hai.
})();

// Neeche scroll: search bar top row ke icon mein chali jati hai aur nav upar charh jati hai; page ke upar wapas asli halat.
// Header ki unchai KABHI nahi badalti (sirf transform/opacity), isliye page hilta nahi.
(function () {
  const header = document.querySelector('header.top');
  const icon = header && header.querySelector('.ts-icon');
  if (!icon) return;
  const section = header.closest('.shopify-section') || header;
  const input = header.querySelector('.top-search input[name="q"]');
  let openedAt = null; // icon se khola ho to thora scroll hone tak khula rahe
  let frame = 0;

  // sticky hone se pehle section page mein jahan hai (announcement bar ke neeche)
  const start = () => {
    const prev = section.previousElementSibling;
    return prev ? prev.offsetTop + prev.offsetHeight : 0;
  };
  function update() {
    frame = 0;
    const y = window.scrollY - start();
    const compact = header.classList.contains('is-compact');
    if (document.activeElement === input) return;
    if (openedAt !== null) {
      if (Math.abs(window.scrollY - openedAt) < 60 && y > 40) return;
      openedAt = null;
    }
    if (!compact && y > 120) header.classList.add('is-compact');
    else if (compact && y < 40) header.classList.remove('is-compact');
  }
  const queue = () => { if (!frame) frame = requestAnimationFrame(update); };

  icon.addEventListener('click', () => {
    openedAt = window.scrollY;
    header.classList.remove('is-compact');
    input.focus({ preventScroll: true }); // usi tap mein, warna iPhone keyboard nahi kholta
  });
  input.addEventListener('blur', () => { openedAt = window.scrollY; });
  addEventListener('scroll', () => {
    if (document.activeElement === input && openedAt !== null && Math.abs(window.scrollY - openedAt) > 160) input.blur();
    queue();
  }, { passive: true });
  update();
})();
