'use strict';
(() => {
  const slides = window.PORTFOLIO_SLIDES;
  const $ = id => document.getElementById(id);
  const stage = $('presentation'), image = $('slide'), title = $('slide-title'), progress = $('progress'), picker = $('slide-picker'), prev = $('prev'), next = $('next'), fullscreen = $('fullscreen'), transcript = $('slide-text');
  let index = 0;
  function render(n) {
    index = Math.min(slides.length - 1, Math.max(0, n));
    const s = slides[index];
    image.src = s.src;
    image.alt = 'Slide ' + (index + 1) + ': ' + s.title;
    title.textContent = String(index + 1).padStart(2, '0') + ' / ' + slides.length + ' — ' + s.title;
    progress.style.width = ((index + 1) / slides.length * 100) + '%';
    picker.value = String(index);
    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    const h = document.createElement('h2'); h.textContent = s.title;
    transcript.replaceChildren(h, ...s.text.map(t => {const p = document.createElement('p'); p.textContent = t; return p;}));
    if (index < slides.length - 1) { const preload = new Image(); preload.src = slides[index + 1].src; }
  }
  prev.addEventListener('click', () => render(index - 1));
  next.addEventListener('click', () => render(index + 1));
  picker.addEventListener('change', () => render(Number(picker.value)));
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA|BUTTON|SUMMARY|A)$/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {e.preventDefault();render(index + (e.key === 'ArrowRight' ? 1 : -1));}
  });
  if (typeof stage.requestFullscreen !== 'function' || !document.fullscreenEnabled) fullscreen.hidden = true;
  fullscreen.addEventListener('click', async () => {
    try { if (document.fullscreenElement) await document.exitFullscreen(); else await stage.requestFullscreen(); }
    catch (_) { fullscreen.textContent = 'Full screen unavailable'; fullscreen.disabled = true; }
  });
  document.addEventListener('fullscreenchange', () => { fullscreen.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });
  render(0);
})();
