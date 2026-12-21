/* Keep the two chapters in phase even without CSS view-timeline support. */
(function () {
  const page = document.querySelector('.lab-page');
  const next = page && page.querySelector('.lab-personality-band');
  if (!next || !window.matchMedia) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (n) => Math.max(0, Math.min(1, n));
  const ease = (n) => n * n * (3 - 2 * n);
  let queued = false;
  function render() {
    queued = false;
    if (reduced.matches) {
      delete page.dataset.labHandoffActive;
      return;
    }
    const height = Math.max(1, window.innerHeight);
    const phase = clamp((height - next.getBoundingClientRect().top) / (height * 0.84));
    const exit = ease(clamp((phase - 0.20) / 0.80));
    const entry = ease(clamp((phase - 0.06) / 0.73));
    const fmt = (n) => n.toFixed(4);
    page.style.setProperty('--lab-exit-opacity', fmt(1 - exit));
    page.style.setProperty('--lab-exit-y', fmt(-2.2 * exit) + 'rem');
    page.style.setProperty('--lab-entry-opacity', fmt(0.23 + entry * 0.77));
    page.style.setProperty('--lab-entry-y', fmt(1.18 * (1 - entry)) + 'rem');
    page.style.setProperty('--lab-entry-paper', fmt(100 * ease(phase)) + '%');
    page.dataset.labHandoffActive = 'true';
  }
  function queue() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(render);
  }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
  window.addEventListener('pageshow', queue);
  if (reduced.addEventListener) reduced.addEventListener('change', queue);
  else if (reduced.addListener) reduced.addListener(queue);
  render();
}());
