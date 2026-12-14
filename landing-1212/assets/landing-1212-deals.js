// 12.12 deals: countdown, bundles ki slide, aur Add to bag (bag window).
(function () {
  document.querySelectorAll('[data-dl]').forEach((root) => {
    // countdown
    const end = Date.parse(root.dataset.end);
    const timer = root.querySelector('.dl-timer');
    if (timer && !Number.isNaN(end)) {
      const u = {};
      timer.querySelectorAll('[data-u]').forEach((el) => { u[el.dataset.u] = el; });
      const pad = (n) => String(n).padStart(2, '0');
      const tick = () => {
        const left = Math.max(0, Math.floor((end - Date.now()) / 1000));
        u.d.textContent = pad(Math.floor(left / 86400));
        u.h.textContent = pad(Math.floor(left / 3600) % 24);
        u.m.textContent = pad(Math.floor(left / 60) % 60);
        u.s.textContent = pad(left % 60);
        if (!left) timer.hidden = true;
      };
      tick();
      setInterval(tick, 1000);
    }

    // slide ke arrows
    const track = root.querySelector('.dl-track');
    const prev = root.querySelector('.dl-prev');
    const next = root.querySelector('.dl-next');
    const update = () => {
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
    };
    const move = (dir) => track.scrollBy({ left: dir * track.clientWidth * 0.9, behavior: 'smooth' });
    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    // Add to bag
    root.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-variant]');
      if (!btn || btn.disabled || !window.L1212Cart) return;
      const card = btn.closest('.dl-hero, .co-card');
      const name = btn.dataset.name || card.querySelector('.co-name').textContent.trim();
      window.L1212Cart.add(btn, { name, img: card.querySelector('img') });
    });
  });
})();
