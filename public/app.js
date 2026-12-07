document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, text, attrs = {}) => { const e = document.createElement(tag); if (text) e.textContent = text; Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// navigation
const burger = $('.burger'), nav = $('#nav'), root = document.documentElement;
const menu = (open) => {
  nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); root.classList.toggle('menu-open', open);
  if (!open) $$('#nav details').forEach((d) => (d.open = false));
};
burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
const closeBtn = $('.nav-close'); if (closeBtn) closeBtn.addEventListener('click', () => { menu(false); burger.focus(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const was = nav.classList.contains('open'); menu(false); if (was) burger.focus(); } });
document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !e.target.closest('#nav, .burger')) menu(false); });
matchMedia('(min-width: 1121px)').addEventListener('change', (m) => { if (m.matches) menu(false); });
$$('#nav details').forEach((d) => d.addEventListener('toggle', () => { if (d.open) $$('#nav details').forEach((o) => { if (o !== d) o.open = false; }); }));
document.addEventListener('click', (e) => { if (!e.target.closest('#nav')) $$('#nav details').forEach((d) => (d.open = false)); });

// reveal on scroll
if ('IntersectionObserver' in window && !still) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.01 });
  $$('.reveal').forEach((n) => io.observe(n));
} else $$('.reveal').forEach((n) => n.classList.add('in'));

// blog search: filters the article cards; shows a helpful empty state with links to services
const search = $('#blog-search');
if (search) {
  const cards = $$('#posts .post'), empty = $('#blog-empty');
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase(); let shown = 0;
    cards.forEach((c) => { const hit = !q || c.dataset.search.includes(q); c.hidden = !hit; if (hit) shown++; });
    empty.hidden = shown > 0;
  });
}

// before / after (the 'after' list is only hidden once JavaScript runs, so no-JS visitors see both)
if ($('.compare.after')) $('.compare.after').hidden = true;
$$('[data-toggle] button').forEach((b, i) => b.addEventListener('click', () => { $$('[data-toggle] button').forEach((x, j) => x.setAttribute('aria-pressed', String(i === j))); $('.compare.before').hidden = i !== 0; $('.compare.after').hidden = i !== 1; }));

// WhatsApp click-to-chat: opens a pre-filled message that the visitor sends
const waUrl = (lines) => { const n = document.body.dataset.wa; return n ? `https://wa.me/${n}?text=${encodeURIComponent(lines.join('\n'))}` : ''; };
const enquiry = (fd) => waUrl(['Hello Eject Solutions, I have an enquiry.', ...[['Name', 'name'], ['Phone', 'phone'], ['Email', 'email'], ['Business', 'business'], ['Services', 'services'], ['Features', 'features'], ['Details', 'message'], ['Budget', 'budget'], ['Timeline', 'timeline']]
  .map(([label, k]) => { const v = fd.getAll(k).join(', ').slice(0, 600); return v && `${label}: ${v}`; }).filter(Boolean)]);

// solution finder: fixed rules
$$('[data-finder]').forEach((box) => {
  const data = JSON.parse(box.dataset.finder);
  $('form', box).addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target), type = fd.get('type'), picks = fd.getAll('need');
    const defaults = { 'Startup': ['website-development', 'seo-lead-generation'], 'Small business': ['ai-whatsapp-automation', 'seo-lead-generation'], 'Growing enterprise': ['custom-software', 'ai-whatsapp-automation'], 'Established organization': ['data-protection', 'custom-software'], 'Individual professional': ['website-development', 'social-media'], 'Student or researcher': ['research-internships'] };
    const slugs = picks.length ? picks : defaults[type];
    const chosen = data.filter((s) => slugs.includes(s[0]));
    const out = $('.result', box); out.replaceChildren();
    const block = (title, items) => { out.append(el('h3', title)); const ul = el('ul'); items.forEach((i) => ul.append(el('li', i))); out.append(ul); };
    block('Recommended services', chosen.map((s) => s[1]));
    block('Suggested first steps', chosen.map((s) => s[2]));
    block('Potential benefits', chosen.map((s) => s[3]));
    const t = fd.get('timeline');
    block('Proposed stages', [t === 'Within 1 month' ? 'Scope one priority' : 'Discovery', 'Design and build', 'Launch', 'Review and improve']);
    const summary = `${type}; budget: ${fd.get('budget')}; timeline: ${t}; recommended: ${chosen.map((s) => s[1]).join(', ')}`;
    const url = waUrl(['Hello Eject Solutions, I used the solution finder.', `Business type: ${type}`, `Budget: ${fd.get('budget')}`, `Timeline: ${t}`, `Recommended: ${chosen.map((s) => s[1]).join(', ')}`]);
    if (url) out.append(el('a', 'Enquire on WhatsApp', { href: url, class: 'btn' }));
    const send = $('#send');
    if (send) { send.hidden = false; $('[name=message]', send).value = summary; $$('[name=services]', send).forEach((c) => (c.checked = chosen.some((s) => s[1] === c.value))); $('[name=budget]', send).value = fd.get('budget'); $('[name=timeline]', send).value = t; out.append(el('a', 'Send these with an enquiry ↓', { href: '#send', class: 'btn' })); }
    else if (!url) out.append(el('a', 'Open the full finder to send these', { href: '/solutions', class: 'btn' }));
  });
});

// readiness score: sum of 0-3 answers / 21 * 100
$$('[data-assess]').forEach((f) => f.addEventListener('submit', (e) => {
  e.preventDefault();
  const map = JSON.parse(f.dataset.assess), vals = map.map((_, i) => parseInt(new FormData(f).get('q' + i), 10));
  const score = Math.round((vals.reduce((a, b) => a + b, 0) / (map.length * 3)) * 100);
  const out = $('.result', f); out.replaceChildren(el('h2', `Indicative score: ${score}/100`));
  const weak = [...new Map(map.filter((_, i) => vals[i] < 2)).entries()];
  out.append(el('p', weak.length ? 'Areas to look at first:' : 'No major gaps in your answers.'));
  weak.forEach(([slug, name]) => out.append(el('a', name, { href: '/services/' + slug, class: 'chip' })));
}));

// multi-step brief
$$('form').filter((f) => $('.step', f)).forEach((f) => {
  const steps = $$('.step', f), prev = $('[data-prev]', f), next = $('[data-next]', f), submit = $('[type=submit]', f);
  const consent = $$(':scope > .check', f); let i = 0;
  const show = () => {
    steps.forEach((s, j) => (s.hidden = j !== i));
    const last = i === steps.length - 1; prev.hidden = i === 0; next.hidden = last; submit.hidden = !last; consent.forEach((c) => (c.hidden = !last));
    if (last) { const dl = $('#review', f); dl.replaceChildren(); const fd = new FormData(f);
      [['Services', fd.getAll('services').join(', ')], ['Features', fd.get('features')], ['Objectives', fd.get('message')], ['Budget', fd.get('budget')], ['Timeline', fd.get('timeline')], ['Name', fd.get('name')], ['Email', fd.get('email')], ['Phone', fd.get('phone')]].forEach(([k, v]) => dl.append(el('dt', k), el('dd', v || '—'))); }
  };
  next.onclick = () => { if ($$('input,textarea,select', steps[i]).every((x) => x.reportValidity())) { i++; show(); } };
  prev.onclick = () => { i--; show(); };
  f.addEventListener('reset', () => setTimeout(() => { i = 0; show(); }));
  show();
});

// form submission
$$('[data-form]').forEach((f) => f.addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = $('.status', f), btn = $('[type=submit]', f);
  if (document.body.dataset.static) { // static hosting: no server, hand straight to WhatsApp
    const fd = new FormData(f), role = fd.get('role');
    if (fd.get('website')) return;
    const url = role ? waUrl([`Hello Eject Solutions, I am applying (${role}).`, ...['name', 'phone', 'email', 'skills', 'experience'].map((k) => fd.get(k) && `${k}: ${String(fd.get(k)).slice(0, 600)}`).filter(Boolean)]) : enquiry(fd);
    status.replaceChildren('Opening WhatsApp: press send there to reach us. ', el('a', 'Open WhatsApp', { href: url, class: 'btn' })); location.assign(url); return;
  }
  btn.disabled = true; status.textContent = 'Sending…';
  try {
    const fd = new FormData(f);
    const res = await fetch(f.getAttribute('action'), { method: 'POST', body: f.enctype === 'multipart/form-data' ? fd : new URLSearchParams(fd), headers: { accept: 'application/json' } });
    const j = await res.json(); if (!res.ok) throw new Error(j.error);
    const url = f.getAttribute('action') === '/api/application' ? '' : enquiry(fd);
    f.reset(); status.textContent = 'Thank you. Your submission has been received.';
    if (url) { status.append(' Opening WhatsApp: press send there to message us. ', el('a', 'Open WhatsApp', { href: url, class: 'btn' })); location.assign(url); }
  } catch (err) { status.textContent = err.message || 'Something went wrong. Please try again.'; }
  btn.disabled = false;
}));

// consent-gated analytics
const { ga, pixel } = document.body.dataset, banner = $('.cookie');
const store = { get: () => { try { return localStorage.getItem('consent'); } catch { return null; } }, set: (v) => { try { localStorage.setItem('consent', v); } catch {} } };
function analytics() {
  if (ga) { document.head.append(el('script', '', { src: 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ga), async: '' })); window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); }; window.gtag('js', new Date()); window.gtag('config', ga); }
  if (pixel) { const q = (window.fbq = function () { q.callMethod ? q.callMethod(...arguments) : q.queue.push(arguments); }); q.queue = []; q.loaded = true; q.version = '2.0'; document.head.append(el('script', '', { src: 'https://connect.facebook.net/en_US/fbevents.js', async: '' })); q('init', pixel); q('track', 'PageView'); }
}
if (store.get() === 'yes') analytics(); else if (!store.get() && (ga || pixel)) banner.hidden = false;
$('[data-cookie]').onclick = () => (banner.hidden = false);
$$('[data-consent]').forEach((b) => (b.onclick = () => { const was = store.get(); store.set(b.dataset.consent); banner.hidden = true; if (b.dataset.consent === 'yes' && was !== 'yes') analytics(); else if (was === 'yes' && b.dataset.consent === 'no') location.reload(); }));

// preselect a service from ?service=
const wanted = new URLSearchParams(location.search).get('service');
if (wanted && document.body.dataset.static) { const names = $$(`a[href="/services/${CSS.escape(wanted)}"]`).map((a) => a.textContent.trim()); $$('[name=services]').forEach((c) => { if (names.includes(c.value)) c.checked = true; }); }

// whatsapp pill: hide while typing in a field, and while a primary button sits in the band under it
(() => {
  const wa = $('.wa-sticky'); if (!wa) return;
  document.addEventListener('focusin', (e) => { if (e.target.matches('input:not([type=checkbox]):not([type=radio]),textarea,select')) root.classList.add('typing'); });
  document.addEventListener('focusout', () => root.classList.remove('typing'));
  if (!('IntersectionObserver' in window)) return;
  const prim = $$('main .btn, footer .btn, .cookie .btn, .hero-home .hero-photo, .hero-home .tags li'), hit = new Set(); let io;
  const make = () => {
    if (io) io.disconnect(); hit.clear(); root.classList.remove('wa-hide');
    if (getComputedStyle(wa).display === 'none') return;
    const band = wa.offsetHeight + 24;
    io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? hit.add(e.target) : hit.delete(e.target))); root.classList.toggle('wa-hide', hit.size > 0); }, { rootMargin: `${-Math.max(0, innerHeight - band)}px 0px 0px 0px` });
    prim.forEach((b) => io.observe(b));
  };
  make(); addEventListener('resize', make);
})();
