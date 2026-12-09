// 12.12 voice: page par aane ke kuch second baad ek baar chalti hai. Koi button nahi.
// Browser awaaz wali autoplay rok de to visitor ke pehle tap/click/key par chalti hai.
// Test ke liye dobara sunna ho to URL mein ?voice=again lagayein.
(function () {
  const script = document.currentScript;
  const KEY = 'l1212-voice-played';
  const again = new URLSearchParams(location.search).get('voice') === 'again';
  try { if (!again && localStorage.getItem(KEY)) return; } catch (e) { /* storage band ho to bhi chale */ }

  const audio = new Audio(script.dataset.voice);
  audio.preload = 'auto';
  const delay = Number(script.dataset.delay) || 4000;
  const events = ['click', 'touchend', 'keydown'];
  let done = false;
  let busy = false;

  function stopListening() {
    events.forEach((name) => document.removeEventListener(name, onGesture, true));
  }

  function play() {
    if (done || busy) return;
    busy = true;
    audio.play().then(() => {
      done = true;
      stopListening();
      try { localStorage.setItem(KEY, '1'); } catch (e) { /* ignore */ }
    }).catch(() => {
      busy = false; // browser ne roka: agle tap ka intezar
    });
  }

  function onGesture(event) {
    // link dabane par page chhoot raha hota hai, voice wahan zaya na ho
    const target = event.target;
    const link = target && target.closest && target.closest('a[href]');
    if (link && !link.getAttribute('href').startsWith('#')) return;
    play();
  }

  setTimeout(() => {
    events.forEach((name) => document.addEventListener(name, onGesture, true));
    if (!document.hidden) play();
  }, delay);

  // tab badalne par rok do, wapas aane par wahin se
  let resume = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resume = !audio.paused;
      audio.pause();
    } else if (resume) {
      audio.play().catch(() => {});
    }
  });
})();
