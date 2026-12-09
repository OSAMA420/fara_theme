// 12.12 countdown: har second update, badalne wala number upar se utarta hai.
(function () {
  const root = document.querySelector('[data-cd]');
  if (!root) return;
  const end = Date.parse(root.dataset.end);
  const nums = {};
  root.querySelectorAll('[data-unit]').forEach((el) => { nums[el.dataset.unit] = el; });
  const title = root.querySelector('.cd-title');
  const sr = root.querySelector('[data-sr]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let spoken = '';

  function set(el, value) {
    const text = String(value).padStart(2, '0');
    if (el.textContent === text) return;
    el.textContent = text;
    if (!reduce && el.animate) {
      el.animate(
        [{ transform: 'translateY(-45%)', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 420, easing: 'cubic-bezier(.22, .8, .24, 1)' }
      );
    }
  }

  let timer = 0;
  function tick() {
    const left = Math.max(0, Math.floor((end - Date.now()) / 1000) || 0);
    const d = Math.floor(left / 86400);
    const h = Math.floor(left / 3600) % 24;
    const m = Math.floor(left / 60) % 60;
    set(nums.d, d);
    set(nums.h, h);
    set(nums.m, m);
    set(nums.s, left % 60);

    // screen reader ko sirf har minute batao
    const say = `${d} days, ${h} hours, ${m} minutes left`;
    if (say !== spoken) { spoken = say; sr.textContent = say; }

    if (!left && !Number.isNaN(end)) {
      title.textContent = title.dataset.ended;
      root.classList.add('is-over');
      clearInterval(timer);
    }
  }
  tick();
  timer = setInterval(tick, 1000);

  // scroll karke pohanchne par box ek ek karke upar se aate hain
  const boxes = [...root.querySelectorAll('.cd-box')];
  if (!reduce && 'IntersectionObserver' in window) {
    root.classList.add('is-waiting');
    new IntersectionObserver((entries, observer) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      root.classList.remove('is-waiting');
      boxes.forEach((box, i) => box.animate(
        [{ transform: 'translateY(-34px)', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 900, delay: i * 130, easing: 'cubic-bezier(.22, .8, .24, 1)', fill: 'backwards' }
      ));
    }, { threshold: 0.35 }).observe(root.querySelector('.cd-grid'));
  }
})();
