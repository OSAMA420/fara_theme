// Liquid (meniscus) top nav: selected item ke neeche bar dip hoti hai aur bead latakta hai.
(function () {
  const nav = document.querySelector('.lq');
  const scroller = nav.querySelector('.lq-scroll');
  const track = nav.querySelector('.lq-track');
  const path = nav.querySelector('.lq-shape path');
  const bead = nav.querySelector('.lq-bead');
  const blob = nav.querySelector('.lq-blob');
  const beadIcon = nav.querySelector('.lq-bead-icon');
  const all = [...nav.querySelectorAll('.lq-items a')];
  const more = nav.querySelector('.lq-more a');
  const menu = nav.querySelector('.lq-menu');
  // sirf wo items jo is screen size par nazar aate hain
  const visible = () => all.filter((a) => getComputedStyle(a.parentElement).display !== 'none');
  let links = visible();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STIFFNESS = 170; // zyada = tez
  const DAMPING = 19;    // kam = zyada bounce
  const BEAD = 46;
  const DEPTH = 28;      // dip ki gehrai
  const HALF = 44;       // dip ki aadhi chaurai
  const RADIUS = 22;     // bar ke corners

  let index = 0;
  let x = 0, v = 0, target = 0;
  let dragging = false, frame = 0, last = 0;
  let width = 0, height = 0;

  const center = (i) => links[i].parentElement.offsetLeft + links[i].offsetWidth / 2;
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

  function draw() {
    // speed ke hisaab se dip peeche ki taraf khinchti (lean) aur halki hoti hai
    const speed = clamp(v / 1200, -1, 1);
    let left = HALF * (1 + Math.max(0, speed) * 0.9);
    let right = HALF * (1 + Math.max(0, -speed) * 0.9);
    const depth = DEPTH * (1 - Math.abs(speed) * 0.22);
    left = Math.min(left, x - 4);
    right = Math.min(right, width - x - 4);
    const bl = clamp(x - left, 4, RADIUS);          // neeche-left corner
    const br = clamp(width - x - right, 4, RADIUS); // neeche-right corner
    const h = height;

    path.setAttribute('d',
      `M ${RADIUS} 0 H ${width - RADIUS} Q ${width} 0 ${width} ${RADIUS} ` +
      `V ${h - br} Q ${width} ${h} ${width - br} ${h} H ${x + right} ` +
      `C ${x + right * 0.52} ${h} ${x + right * 0.68} ${h - depth} ${x} ${h - depth} ` +
      `C ${x - left * 0.68} ${h - depth} ${x - left * 0.52} ${h} ${x - left} ${h} ` +
      `H ${bl} Q 0 ${h} 0 ${h - bl} V ${RADIUS} Q 0 0 ${RADIUS} 0 Z`);

    bead.style.transform = `translateX(${x - BEAD / 2}px)`;
    const stretch = 1 + Math.abs(speed) * 0.32;
    blob.style.transform = `scale(${stretch}, ${1 / stretch})`;
  }

  function tick(now) {
    // slow frames par bhi sahi waqt par pohanche: guzra hua time chhote steps mein chalao
    let left = Math.min((now - last) / 1000, 0.5);
    last = now;
    while (left > 0) {
      const dt = Math.min(left, 1 / 60);
      v += (STIFFNESS * (target - x) - DAMPING * v) * dt;
      x += v * dt;
      left -= dt;
    }
    if (Math.abs(target - x) < 0.2 && Math.abs(v) < 4) {
      x = target; v = 0; frame = 0;
      draw();
      return;
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  function run() {
    if (reduce) { x = target; v = 0; draw(); return; }
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }

  function select(i) {
    index = i;
    links.forEach((a, n) => a.setAttribute('aria-current', n === i ? 'true' : 'false'));
    beadIcon.innerHTML = links[i].querySelector('svg').outerHTML;
    target = center(i);
    // mobile par selected item ko beech mein le aao
    scroller.scrollTo({ left: target - scroller.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
    run();
  }

  // Mobile menu: saare options ek panel mein
  all.filter((a) => a !== more).forEach((a) => {
    const item = document.createElement('a');
    item.href = a.href;
    item.innerHTML = a.querySelector('svg').outerHTML + '<span>' + a.querySelector('span').textContent + '</span>';
    menu.appendChild(item);
  });

  function setMenu(open) {
    menu.hidden = !open;
    more.setAttribute('aria-expanded', String(open));
    select(open ? links.indexOf(more) : 0);
  }
  document.addEventListener('click', (e) => { if (!menu.hidden && !nav.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); more.focus(); } });

  // same tab: pehle bead chalta nazar aaye, phir page khule (ctrl/cmd click normal rahe)
  all.forEach((a) => a.addEventListener('click', (e) => {
    if (a === more) { e.preventDefault(); setMenu(menu.hidden); return; }
    const modified = e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0;
    menu.hidden = true;
    select(links.indexOf(a));
    if (modified || reduce) return;
    e.preventDefault();
    setTimeout(() => location.assign(a.href), 320);
  }));

  nav.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const next = (index + (e.key === 'ArrowRight' ? 1 : -1) + links.length) % links.length;
    links[next].focus({ preventScroll: true });
    select(next);
  });

  // Bead ko drag karna
  bead.addEventListener('pointerdown', (e) => {
    dragging = true;
    bead.setPointerCapture(e.pointerId);
  });
  bead.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    target = clamp(e.clientX - track.getBoundingClientRect().left, center(0), center(links.length - 1));
    run();
  });
  function drop() {
    if (!dragging) return;
    dragging = false;
    let nearest = 0;
    links.forEach((_, i) => {
      if (Math.abs(center(i) - target) < Math.abs(center(nearest) - target)) nearest = i;
    });
    select(nearest);
    const open = links[nearest] === more;
    menu.hidden = !open;
    more.setAttribute('aria-expanded', String(open));
  }
  bead.addEventListener('pointerup', drop);
  bead.addEventListener('pointercancel', drop);

  function resize() {
    const now = visible();
    if (now.length !== links.length) { // desktop <-> mobile
      links = now;
      menu.hidden = true;
      more.setAttribute('aria-expanded', 'false');
      select(0);
    }
    width = track.clientWidth;
    height = track.clientHeight;
    x = target = center(index);
    v = 0;
    draw();
  }
  addEventListener('resize', resize);
  addEventListener('pageshow', (e) => { if (e.persisted) select(0); });
  select(0);
  resize();
  if (document.fonts) document.fonts.ready.then(resize); // font load hone par widths badalti hain
})();

// Bag ke upar item ginti: Add to bag ke baad khud badalti hai
(function () {
  const badge = document.querySelector('[data-cart-count]');
  const link = document.querySelector('.top-cart');
  if (!badge) return;
  document.addEventListener('l1212:cart-changed', () => {
    fetch('/cart.js', { headers: { Accept: 'application/json' } })
      .then((r) => r.json())
      .then((cart) => {
        badge.textContent = cart.item_count;
        badge.hidden = !cart.item_count;
        if (link.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          link.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.14)' }, { transform: 'scale(1)' }], { duration: 520, easing: 'ease-out' });
        }
      })
      .catch(() => {});
  });
})();
