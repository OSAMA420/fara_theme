// 12.12 categories: scroll par ek ek karke ubharna, aur mouse par halka tilt.
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-cat]').forEach((root) => {
    const items = [...root.querySelectorAll('.cat-item')];

    // scroll par reveal (JS na chale to sab pehle se nazar aata hai)
    if (!reduce && 'IntersectionObserver' in window) {
      root.classList.add('is-armed');
      new IntersectionObserver((entries, obs) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          root.classList.add('is-in');
          obs.disconnect();
        });
      }, { threshold: 0.2 }).observe(root.querySelector('.cat-row'));
    }

    // mobile: neeche dots, taake pata chale ke row swipe hoti hai
    const row = root.querySelector('.cat-row');
    const dots = document.createElement('div');
    dots.className = 'cat-dots';
    row.after(dots);
    let stops = [];
    const mark = () => {
      let active = 0;
      stops.forEach((s, i) => { if (Math.abs(row.scrollLeft - s) < Math.abs(row.scrollLeft - stops[active])) active = i; });
      [...dots.children].forEach((d, i) => d.setAttribute('aria-current', i === active));
    };
    const build = () => {
      const max = row.scrollWidth - row.clientWidth;
      dots.hidden = max < 8 || items.length < 2;
      if (dots.hidden) return;
      const step = items[1].offsetLeft - items[0].offsetLeft;
      const perView = Math.max(1, Math.floor(row.clientWidth / step));
      const pages = Math.ceil(items.length / perView);
      stops = Array.from({ length: pages }, (_, i) => Math.min(i * perView * step, max));
      dots.replaceChildren(...stops.map((left, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Categories page ' + (i + 1));
        b.addEventListener('click', () => row.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' }));
        return b;
      }));
      mark();
    };
    row.addEventListener('scroll', mark, { passive: true });
    let width = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; build(); } });
    build();

    // tilt sirf mouse wali screens par
    if (reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    items.forEach((item) => {
      const circle = item.querySelector('.cat-circle');
      let frame = 0;
      item.addEventListener('pointermove', (e) => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const r = circle.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          circle.style.setProperty('--ry', (x * 14).toFixed(1) + 'deg');
          circle.style.setProperty('--rx', (-y * 14).toFixed(1) + 'deg');
        });
      });
      item.addEventListener('pointerleave', () => {
        circle.style.setProperty('--rx', '0deg');
        circle.style.setProperty('--ry', '0deg');
      });
    });
  });
})();
