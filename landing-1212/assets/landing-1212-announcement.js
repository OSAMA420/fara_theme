// 12.12 announcement bar: messages ek ke baad ek (neeche se upar fade), hover/focus par ruk jati hai,
// close button (is visit ke liye band), code button par click se copy.
(function () {
  const bar = document.querySelector('[data-an]');
  if (!bar) return;
  const slides = [...bar.querySelectorAll('.an-slide')];
  const interval = Math.max(2000, parseInt(bar.dataset.interval, 10) || 3500);
  let index = 0, timer = 0, paused = false;

  function show(n) {
    slides[index].classList.remove('is-active');
    index = (n + slides.length) % slides.length;
    slides[index].classList.add('is-active');
  }
  function start() {
    if (slides.length < 2) return;
    clearInterval(timer);
    timer = setInterval(() => { if (!paused && !document.hidden) show(index + 1); }, interval);
  }
  bar.addEventListener('mouseenter', () => { paused = true; });
  bar.addEventListener('mouseleave', () => { paused = false; });
  bar.addEventListener('focusin', () => { paused = true; });
  bar.addEventListener('focusout', () => { paused = false; });
  start();

  // Close
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  bar.querySelector('.an-close').addEventListener('click', () => {
    try { sessionStorage.setItem('l1212_ann_closed', '1'); } catch (e) {}
    clearInterval(timer);
    const done = () => { bar.hidden = true; document.dispatchEvent(new Event('l1212:chrome')); }; // hero dobara fit ho
    if (reduce) { done(); return; }
    bar.classList.add('is-closing');
    setTimeout(done, 380);
  });

  // Code copy
  bar.querySelectorAll('.an-code').forEach((btn) => {
    const label = btn.textContent;
    btn.addEventListener('click', () => {
      const code = btn.dataset.copy;
      const done = () => {
        btn.textContent = 'Copied ✓';
        btn.classList.add('is-copied');
        setTimeout(() => { btn.textContent = label; btn.classList.remove('is-copied'); }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(done, done);
      } else {
        const t = document.createElement('textarea');
        t.value = code; t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); } catch (e) {}
        t.remove(); done();
      }
    });
  });
})();
