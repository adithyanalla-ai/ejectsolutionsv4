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
  const revealEls = $$('.reveal,[data-rv],.art,[data-count]');
  const counters = new Map();
  const ease = (t) => 1 - Math.pow(1 - t, 4);
  const runCount = (el) => {
    const n = counters.get(el); if (!n) return; counters.delete(el);
    const out = $('.n', el), t0 = performance.now(), dur = 1500;
    const step = (now) => { const p = Math.min(1, (now - t0) / dur); out.textContent = String(Math.round(n * ease(p))); if (p < 1) requestAnimationFrame(step); else out.textContent = String(n); };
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
  }
})();
