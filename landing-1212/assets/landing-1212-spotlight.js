// 12.12 spotlight: chhota countdown + Add to bag.
(function () {
  document.querySelectorAll('[data-sp]').forEach((root) => {
    const end = Date.parse(root.dataset.end);
    const u = {};
    root.querySelectorAll('[data-u]').forEach((el) => { u[el.dataset.u] = el; });
    const timer = root.querySelector('.sp-timer');

    function tick() {
      if (!timer || Number.isNaN(end)) return;
      const left = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const pad = (n) => String(n).padStart(2, '0');
      u.d.textContent = pad(Math.floor(left / 86400));
      u.h.textContent = pad(Math.floor(left / 3600) % 24);
      u.m.textContent = pad(Math.floor(left / 60) % 60);
      u.s.textContent = pad(left % 60);
      if (!left) timer.hidden = true;
    }
    tick();
    if (timer && !Number.isNaN(end)) setInterval(tick, 1000);

    const add = root.querySelector('.sp-add');
    const msg = root.querySelector('.sp-msg');
    if (!add) return;
    add.addEventListener('click', () => {
      if (add.disabled) return;
      // bag window wala naya tareeqa
      if (window.L1212Cart) { window.L1212Cart.add(add, { name: add.dataset.name, img: root.querySelector('.sp-media img') }); return; }
      const label = add.textContent;
      add.disabled = true;
      add.textContent = 'Adding...';
      fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ id: Number(add.dataset.variant), quantity: 1 }),
      }).then((r) => {
        if (!r.ok) throw new Error('add failed');
        add.textContent = 'Added';
        document.dispatchEvent(new CustomEvent('l1212:cart-changed'));
        msg.hidden = false;
        msg.innerHTML = add.dataset.name + ' is in your bag. <a href="/cart">View bag</a>';
      }).catch(() => {
        add.textContent = 'Try again';
        msg.hidden = false;
        msg.textContent = 'Could not add to bag.';
      }).finally(() => {
        setTimeout(() => { add.disabled = false; add.textContent = label; }, 1800);
      });
    });
  });
})();
