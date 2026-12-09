// 12.12 bag: photo bag mein girti hai, phir side window khulti hai (items, Checkout, View cart).
(function () {
  const root = document.querySelector('[data-cdr]');
  if (!root) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const list = root.querySelector('[data-cdr-items]');
  const empty = root.querySelector('[data-cdr-empty]');
  const foot = root.querySelector('[data-cdr-foot]');
  const totalEl = root.querySelector('[data-cdr-total]');
  const countEl = root.querySelector('[data-cdr-count]');
  const ship = root.querySelector('[data-cdr-ship]');
  const shipText = root.querySelector('[data-cdr-ship-text]');
  const bar = root.querySelector('[data-cdr-bar]');
  const panel = root.querySelector('.cdr-panel');
  const FREE = Number(root.dataset.free) || 0;
  let opener = null;
  let newKey = '';

  const money = (cents) => 'Rs.' + Math.round(cents / 100).toLocaleString('en-US');
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  function badge(cart) {
    const b = document.querySelector('[data-cart-count]');
    if (!b) return;
    b.textContent = cart.item_count;
    b.hidden = !cart.item_count;
  }

  function bump() {
    const bag = document.querySelector('.top-cart');
    if (bag && bag.animate && !reduce) {
      bag.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(.96)' }, { transform: 'scale(1)' }], { duration: 560, easing: 'ease-out' });
    }
  }

  function render(cart) {
    badge(cart);
    countEl.textContent = '(' + cart.item_count + ')';
    list.textContent = '';
    const has = cart.items.length > 0;
    empty.hidden = has;
    foot.hidden = !has;
    ship.hidden = !has || !FREE;
    totalEl.textContent = money(cart.total_price);

    if (has && FREE) {
      const left = FREE * 100 - cart.total_price;
      shipText.textContent = left > 0 ? 'Add ' + money(left) + ' more for free delivery' : 'You have free delivery';
      bar.style.width = Math.min(100, (cart.total_price / (FREE * 100)) * 100) + '%';
    }

    cart.items.forEach((item) => {
      const li = el('li', 'cdr-item');
      li.dataset.key = item.key;

      const pic = el('a', 'cdr-pic');
      pic.href = item.url;
      if (item.image) {
        const img = el('img');
        img.src = item.image.replace(/(\.[a-z]+)(\?|$)/i, '_200x$1$2');
        img.alt = item.product_title;
        img.width = 100;
        img.height = 100;
        pic.appendChild(img);
      }

      const info = el('div', 'cdr-info');
      const name = el('a', 'cdr-name', item.product_title.split(' | ')[0]);
      name.href = item.url;
      info.appendChild(name);
      if (item.variant_title && item.variant_title !== 'Default Title') info.appendChild(el('p', 'cdr-var', item.variant_title));

      const price = el('p', 'cdr-price');
      if (item.original_line_price > item.final_line_price) price.appendChild(el('s', '', money(item.original_line_price)));
      price.appendChild(el('span', '', money(item.final_line_price)));
      info.appendChild(price);

      const qty = el('div', 'cdr-qty');
      const minus = el('button', '', '\u2212');
      minus.type = 'button';
      minus.setAttribute('aria-label', 'Decrease quantity of ' + item.product_title);
      minus.addEventListener('click', () => change(item.key, item.quantity - 1));
      const n = el('span', '', String(item.quantity));
      const plus = el('button', '', '+');
      plus.type = 'button';
      plus.setAttribute('aria-label', 'Increase quantity of ' + item.product_title);
      plus.addEventListener('click', () => change(item.key, item.quantity + 1));
      qty.append(minus, n, plus);

      const rm = el('button', 'cdr-rm', 'Remove');
      rm.type = 'button';
      rm.setAttribute('aria-label', 'Remove ' + item.product_title);
      rm.addEventListener('click', () => change(item.key, 0));

      const row = el('div', 'cdr-actions');
      row.append(qty, rm);
      info.appendChild(row);

      li.append(pic, info);
      list.appendChild(li);

      // naya add hua item upar se utarta hai
      if (item.key === newKey && !reduce && li.animate) {
        li.animate([{ transform: 'translateY(-26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 700, delay: 150, easing: 'cubic-bezier(.22, .8, .24, 1)', fill: 'backwards' });
        li.classList.add('is-new');
      }
    });
    newKey = '';
  }

  function refresh() {
    return fetch('/cart.js', { headers: { Accept: 'application/json' } }).then((r) => r.json()).then((cart) => { render(cart); return cart; });
  }

  function change(key, quantity) {
    return fetch('/cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ id: key, quantity }),
    }).then((r) => r.json()).then(render).catch(() => {});
  }

  function open(from, fresh) {
    opener = from || document.activeElement;
    root.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.classList.add('l1212-overlay');
    if (!fresh) refresh().catch(() => {}); // add ke baad list pehle se taza hai, dobara na banao
    requestAnimationFrame(() => root.classList.add('is-open'));
    panel.querySelector('.cdr-x').focus({ preventScroll: true });
  }

  function close() {
    if (root.hidden) return;
    root.classList.remove('is-open');
    document.documentElement.style.overflow = '';
    document.documentElement.classList.remove('l1212-overlay');
    setTimeout(() => { root.hidden = true; }, reduce ? 0 : 380);
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  }

  root.querySelectorAll('[data-cdr-close]').forEach((n) => n.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (root.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'Tab') { // focus window ke andar hi rahe
      const f = [...panel.querySelectorAll('button:not([disabled]), a[href]')].filter((n) => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // header ka Bag: asli cart page ki jagah yeh window kholo (ctrl/cmd click normal rahe)
  const bag = document.querySelector('.top-cart');
  if (bag) {
    bag.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      open(bag);
    });
  }

  // photo uthkar bag mein girti hai
  function fly(img) {
    return new Promise((resolve) => {
      const target = document.querySelector('.top-cart');
      if (!img || !target || reduce || !img.animate) return resolve();
      const a = img.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      if (!a.width || b.bottom < 0 || b.top > innerHeight) return resolve();
      const ghost = img.cloneNode(false);
      ghost.removeAttribute('loading');
      ghost.removeAttribute('class');
      ghost.src = img.currentSrc || img.src;
      Object.assign(ghost.style, {
        position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px',
        objectFit: 'cover', borderRadius: '18px', zIndex: 400, pointerEvents: 'none', margin: 0,
        boxShadow: '0 22px 44px rgba(0,0,0,.28)', background: '#fff',
      });
      document.body.appendChild(ghost);
      const dx = b.left + b.width / 2 - (a.left + a.width / 2);
      const dy = b.top + b.height / 2 - (a.top + a.height / 2);
      const run = ghost.animate([
        { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1, offset: 0 },
        { transform: `translate(${dx * 0.3}px, ${Math.min(dy * 0.1, 0) - 70}px) scale(.62) rotate(-7deg)`, opacity: 1, offset: 0.4, easing: 'cubic-bezier(.55, 0, .85, .4)' },
        { transform: `translate(${dx}px, ${dy}px) scale(.06) rotate(16deg)`, opacity: .35, offset: 1 },
      ], { duration: 900, easing: 'cubic-bezier(.4, 0, .6, 1)' });
      run.onfinish = run.oncancel = () => { ghost.remove(); resolve(); };
    });
  }

  // Add to bag: button, product ka naam, aur wo photo jo uthni hai
  function add(btn, opts) {
    opts = opts || {};
    if (!btn || btn.disabled) return;
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Adding...';
    const flying = fly(opts.img); // rect abhi napo, viewer band hone se pehle
    return fetch('/cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ id: Number(btn.dataset.variant), quantity: 1 }),
    }).then((r) => {
      if (!r.ok) throw new Error('add failed');
      return r.json();
    }).then((line) => {
      newKey = line.key;
      btn.textContent = 'Added';
      return Promise.all([flying, refresh()]);
    }).then(() => {
      bump();
      open(btn, true);
    }).catch(() => {
      btn.textContent = 'Try again';
    }).finally(() => {
      setTimeout(() => { btn.disabled = false; btn.textContent = label; }, 1800);
    });
  }

  window.L1212Cart = { add, open, close, refresh };
  document.addEventListener('l1212:cart-changed', () => { refresh().catch(() => {}); });
})();
