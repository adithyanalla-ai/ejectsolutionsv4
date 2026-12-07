// Eject Solutions motion layer: reveals, counters, scroll progress, micro-interactions.
// Everything here is an enhancement. Without it (or with reduced motion) the page is fully visible and usable.
(() => {
  const d = document, root = d.documentElement;
  const $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const motion = root.classList.contains('motion');
  const wide = matchMedia('(min-width: 900px)');
  const inView = (el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight * 0.92 && r.bottom > 0; };

  /* ---- header: translucent and compact after a small scroll ---- */
  const header = $('header');
  const ticks = [];

  /* ---- scroll reveal ---- */
  const revealEls = $$('.reveal,[data-rv],.art,[data-count]').filter((el) => !el.closest('.sc-art')); // showcase illustrations are triggered by the reading line below
  const counters = new Map();
  const ease = (t) => 1 - Math.pow(1 - t, 4);
  const runCount = (el) => {
    const n = counters.get(el); if (!n) return; counters.delete(el);
    const out = $('.n', el), sfx = el.dataset.suffix || '+', t0 = performance.now(), dur = 1500;
    const step = (now) => { const p = Math.min(1, (now - t0) / dur); out.textContent = Math.round(n * ease(p)) + (p < 1 ? '' : sfx); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const show = (el) => { el.classList.add('in'); if (el.hasAttribute('data-count')) runCount(el); };
  if (motion && 'IntersectionObserver' in window) {
    $$('[data-count]').forEach((el) => { const n = parseInt($('.n', el).textContent, 10); if (!isNaN(n)) counters.set(el, n); });
    // anything already on screen is marked visible before hiding is switched on, so nothing flashes
    revealEls.forEach((el) => { if (inView(el)) el.classList.add('in'); });
    counters.forEach((n, el) => { if (!inView(el)) $('.n', el).textContent = '0'; else runCount(el); });
    root.classList.add('motion-ready');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => { if (!el.classList.contains('in')) io.observe(el); });
  }

  /* ---- scroll progress loop (one passive listener, rAF-throttled) ---- */
  let queued = false;
  const frame = () => { queued = false; header && header.classList.toggle('scrolled', scrollY > 10); ticks.forEach((f) => f()); };
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); frame();
  window.__ejectTicks = ticks; window.__ejectMotion = motion; // feature modules below register here

  /* ---- magnetic buttons: pointer devices only, within 8px ---- */
  if (motion && matchMedia('(pointer: fine)').matches) {
    $$('.btn:not(.ghost):not(.toggle button)').forEach((b) => {
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.translate = `${Math.max(-8, Math.min(8, (e.clientX - r.x - r.width / 2) * 0.12))}px ${Math.max(-5, Math.min(5, (e.clientY - r.y - r.height / 2) * 0.15))}px`; });
      b.addEventListener('pointerleave', () => { b.style.translate = ''; });
    });
  }

  /* ---- inline form validation ---- */
  $$('form[data-form]').forEach((f) => {
    const clear = (el) => { const l = el.closest('label,fieldset'); if (!l) return; l.classList.remove('has-err'); const m = $('.field-err', l); if (m) m.remove(); };
    f.addEventListener('invalid', (e) => {
      e.preventDefault(); const el = e.target, l = el.closest('label,fieldset') || el.parentElement;
      l.classList.add('has-err'); let m = $('.field-err', l);
      if (!m) { m = d.createElement('small'); m.className = 'field-err'; m.setAttribute('role', 'alert'); l.append(m); }
      m.textContent = el.validationMessage || 'Please check this field.';
      if (!f.__focused) { f.__focused = true; el.focus({ preventScroll: false }); setTimeout(() => (f.__focused = false), 50); }
    }, true);
    f.addEventListener('input', (e) => clear(e.target)); f.addEventListener('change', (e) => clear(e.target));
  });
})();

/* ======== 1. hero parallax (desktop, motion only) ======== */
(() => {
  const motion = window.__ejectMotion; const hero = document.querySelector('.hero-home'); if (!hero || !motion) return;
  const wide = matchMedia('(min-width: 900px)');
  window.__ejectTicks.push(() => {
    if (!wide.matches) { hero.style.removeProperty('--hp'); return; }
    const h = hero.offsetHeight; hero.style.setProperty('--hp', Math.max(0, Math.min(1, scrollY / h)).toFixed(3));
  });
})();

/* ======== 2. before / after: drive the SVG state from the existing toggle buttons ======== */
(() => {
  const box = document.querySelector('[data-toggle]'), ba = document.querySelector('.ba'); if (!box || !ba) return;
  const svg = ba.querySelector('.ba-art'), btns = [...box.querySelectorAll('button')];
  const set = (after) => { svg.classList.toggle('is-after', after); ba.classList.toggle('is-after', after); };
  let touched = false;
  btns.forEach((b, i) => b.addEventListener('click', () => { touched = true; set(i === 1); }));
  // play the drift-together once when the illustration is on screen (motion allowed only)
  if (window.__ejectMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { io.disconnect(); setTimeout(() => { if (!touched) btns[1].click(); touched = false; }, 900); }
    }), { threshold: 0.6 });
    io.observe(svg);
  } else { btns[1].click(); touched = false; } // reduced motion: start on the final, connected state
})();

/* Item 3: Eject Path. Contained in the .path-zone wrapper; progress 0 to 1 between the wrapper top and bottom crossing a reading line at 35% of the viewport. */
(function () {
  var zone = document.querySelector('[data-path]');
  var rail = zone && zone.querySelector('.path-rail');
  if (!rail) return;
  var animate = !!(window.__ejectMotion && window.__ejectTicks);
  var ids = ['challenges', 'services', 'proof-of-work', 'process', 'closing'];
  var dots = ids.map(function () { var d = document.createElement('span'); d.className = 'path-dot'; rail.appendChild(d); return d; });
  var tops = [], zh = 1, p = 0;
  function measure() {
    var zr = zone.getBoundingClientRect(), zt = zr.top + scrollY; zh = zone.offsetHeight || 1;
    ids.forEach(function (id, i) {
      var el = document.getElementById(id); if (!el) return;
      var h = el.querySelector('h2,.tagline-big') || el, r = h.getBoundingClientRect();
      tops[i] = r.top + scrollY - zt + r.height / 2;
      var hd = dots[i].offsetHeight / 2 || 5; dots[i].style.top = Math.max(16, Math.min(zh - 16 - hd * 2, tops[i] - hd)) + 'px';
    });
    tick(true);
  }
  function tick(force) {
    if (!animate) { zone.style.setProperty('--pp', '1'); dots.forEach(function (d) { d.classList.add('on'); }); return; }
    var top = zone.getBoundingClientRect().top;
    var np = Math.max(0, Math.min(1, (innerHeight * 0.35 - top) / zh));
    if (!force && np === p) return; p = np;
    zone.style.setProperty('--pp', p.toFixed(4));
    var y = p * zh;
    dots.forEach(function (d, i) { d.classList.toggle('on', y >= tops[i]); });
  }
  measure();
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(zone);
  [].forEach.call(document.images, function (im) { if (!im.complete) im.addEventListener('load', measure); });
  if (animate) window.__ejectTicks.push(tick);
})();

/* Items 4 and 5: services showcase. Same logic at every width: the card whose top has passed the reading line (45% of the viewport,
   or just under the pinned panel on narrow screens) becomes active; panel cross-fades, number rolls, illustration plays once. */
(function () {
  var sc = document.querySelector('.showcase');
  if (!sc || !window.__ejectTicks || !window.__ejectMotion) return;
  var items = [].slice.call(sc.querySelectorAll('.sc-item')), panels = [].slice.call(sc.querySelectorAll('.sc-panel')), stage = sc.querySelector('.sc-stage'), cur = -1;
  function tick() {
    var l = innerHeight * 0.45;
    if (stage && innerWidth < 900) l = Math.max(l, stage.getBoundingClientRect().bottom + 12);
    var best = 0;
    for (var i = 0; i < items.length; i++) if (items[i].getBoundingClientRect().top <= l) best = i;
    var r = sc.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) { var art = items[best].querySelector('.art'); if (art) art.classList.add('in'); }
    if (best === cur) return; cur = best;
    items.forEach(function (el, i) { el.classList.toggle('on', i === best); });
    panels.forEach(function (el, i) { el.classList.toggle('on', i === best); });
    sc.style.setProperty('--k', best);
  }
  window.__ejectTicks.push(tick); tick();
})();

/* Item 10: process roadmap (desktop only) */
(function () {
  var ol = document.querySelector('[data-roadmap]');
  if (!ol || !window.__ejectTicks) return;
  var lis = [].slice.call(ol.querySelectorAll('li')), big = [].slice.call(document.querySelectorAll('.rm-big span')), box = ol.parentNode, cur = -1;
  function tick() {
    var r = ol.getBoundingClientRect(), p = (innerHeight * 0.55 - r.top) / r.height; p = Math.max(0, Math.min(1, p));
    box.style.setProperty('--tp', p.toFixed(4));
    var idx = Math.min(lis.length - 1, Math.floor(p * lis.length));
    if (idx === cur) return; cur = idx;
    lis.forEach(function (l, i) { l.classList.toggle('on', i <= idx); });
    big.forEach(function (b, i) { b.classList.toggle('on', i === idx); });
  }
  window.__ejectTicks.push(tick); tick();
})();

/* Item 13: closing background ease (opacity only) + footer reveal */
(function () {
  var c = document.getElementById('closing');
  if (!c || !window.__ejectTicks) return;
  function tick() {
    var r = c.getBoundingClientRect(), p = (innerHeight - r.top) / (innerHeight * 0.65);
    c.style.setProperty('--cp', Math.max(0, Math.min(1, p)).toFixed(3));
  }
  window.__ejectTicks.push(tick); tick();
  var f = document.querySelector('footer');
  if (f && 'IntersectionObserver' in window && window.__ejectMotion) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { f.classList.add('in'); io.disconnect(); } }, { threshold: 0.05 });
    if (f.getBoundingClientRect().top < innerHeight) f.classList.add('in'); else io.observe(f);
  }
})();

/* hero loops: pause when the hero is off screen or the tab is hidden */
(function () {
  var hero = document.querySelector('.hero-home');
  if (!hero || !window.__ejectMotion) return;
  var vis = true, tab = true;
  function apply() { hero.classList.toggle('paused', !(vis && tab)); }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; apply(); }).observe(hero);
  document.addEventListener('visibilitychange', function () { tab = !document.hidden; apply(); });
})();
