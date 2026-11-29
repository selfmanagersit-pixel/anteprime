(() => {
const W = window, D = document, H = D.documentElement;
const TP = W.TP = W.TP || {};
H.classList.remove('tp-veil-in');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB = matchMedia('(max-width: 900px), (hover: none)').matches;
const G = W.gsap, ST = W.ScrollTrigger, OK = !!(G && ST) && !RM;
if (G && ST) G.registerPlugin(ST);
const sel = t => `[data-anim~="${t}"]`;
const has = (el, t) => (el.getAttribute('data-anim') || '').split(/\s+/).includes(t);
const Y = MOB ? 16 : 24, DUR = .8, E = 'power3.out', START = MOB ? 'top 94%' : 'top 88%', TIT = '.h2,.sopra,.eyebrow';
const st0 = el => el.matches(TIT) || (el.firstElementChild && el.firstElementChild.matches(TIT)) ? 'top 96%' : START;
const done = new WeakMap(), trig = new Set();
const lang = () => (TP.i18n && TP.i18n.lang) || H.lang || 'it';
const items = el => { const k = el.querySelectorAll('[data-anim-item]'); return (k.length ? [...k] : [...el.children]).filter(c => !c.classList.contains('tp-fx')); };
const pos = el => { if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; };
const fx = (host, cls, html = '') => {
  let f = host.querySelector(`:scope > .${cls.split(' ')[0]}`);
  if (f) return f;
  f = D.createElement('span');
  f.className = 'tp-fx ' + cls;
  f.setAttribute('aria-hidden', 'true');
  f.innerHTML = html;
  pos(host);
  host.prepend(f);
  return f;
};
const to0 = from => { const o = {}; for (const k in from) o[k] = k === 'opacity' || k.startsWith('scale') ? 1 : 0; return o; };
const reveal = (t, from, extra = {}) => { G.set(t, from); return () => G.to(t, { ...to0(from), duration: DUR, ease: E, overwrite: 'auto', ...extra }); };
const onEnter = (el, fn, start = START) => {
  let fired = false;
  const go = () => { if (fired) return; fired = true; fn(); };
  const st = ST.create({ trigger: el, start, once: true, onEnter: go });
  if (!fired && st.scroll() > st.start) { go(); st.kill(); } else trig.add({ el, st });
};
const fmt = (n, d) => new Intl.NumberFormat(lang(), { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
const big = el => { const i = el.querySelector('[data-anim-inner]'); if (i) return i; let b = null, m = 0; el.querySelectorAll('img').forEach(x => { const w = x.offsetWidth || +x.getAttribute('width') || 0; if (w > m) { m = w; b = x; } }); return b; };

const day = el => { for (let n = el; n && n.nodeType === 1; n = n.parentElement) { const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g); if (m && (m.length < 4 || +m[3] > 0)) return (.299 * m[0] + .587 * m[1] + .114 * m[2]) > 150; } return false; };
const glint = el => {
  const g = el.querySelector(':scope > .tp-glint > i');
  if (!OK || !g || g._on) return;
  g._on = 1;
  G.fromTo(g, { xPercent: -160, opacity: 1 }, { xPercent: 260, duration: MOB ? 1.2 : .95, ease: 'power2.inOut', onComplete: () => { g._on = 0; G.set(g, { opacity: 0 }); } });
};
const light = c => {
  const f = c.querySelector(':scope > .tp-cardlight');
  if (!f || f._on) return;
  f._on = 1;
  if (!OK) return f.classList.add('is-on');
  G.timeline().to(f, { opacity: 1, duration: .45, ease: 'power2.out' }).to(f, { opacity: .8, duration: 1.4, ease: 'power1.inOut' });
};
const swapFx = (img, old) => {
  (img._clones || []).forEach(c => c.remove());
  const c = img.cloneNode();
  for (const a in old) old[a] == null ? c.removeAttribute(a) : c.setAttribute(a, old[a]);
  ['id', 'data-anim', 'loading'].forEach(a => c.removeAttribute(a));
  c.alt = ''; c.setAttribute('aria-hidden', 'true'); c.classList.add('tp-fx');
  const p = img.parentElement; pos(p);
  c.style.cssText += `;position:absolute;margin:0;left:${img.offsetLeft}px;top:${img.offsetTop}px;width:${img.offsetWidth}px;height:${img.offsetHeight}px;pointer-events:none`;
  img.after(c);
  img._clones = [c];
  let ran = false;
  const run = () => { if (ran) return; ran = true; G.to(c, { opacity: 0, duration: .6, ease: 'power1.inOut', onComplete: () => { c.remove(); img._clones = (img._clones || []).filter(x => x !== c); } }); G.fromTo(img, { scale: 1.04 }, { scale: 1, duration: .9, ease: 'power2.out' }); };
  (img.decode ? img.decode() : Promise.resolve()).then(run, run);
  setTimeout(run, 1200);
};
const swapObs = OK && 'MutationObserver' in W && new MutationObserver(ms => {
  const map = new Map();
  ms.forEach(m => { const o = map.get(m.target) || {}; if (!(m.attributeName in o)) o[m.attributeName] = m.oldValue; map.set(m.target, o); });
  map.forEach((o, img) => { if (Object.keys(o).some(a => o[a] !== img.getAttribute(a))) swapFx(img, o); });
});

const STATIC = ['beam-cross', 'card-light', 'count'];
const ORDER = ['beam-cross', 'card-light', 'oblo', 'oblo-spin', 'glint', 'fade-up', 'fade', 'stagger', 'line', 'swap', 'grid-reveal', 'parallax', 'count'];
const HND = {
  'beam-cross': el => {
    const full = el.dataset.beam === 'full', dk = day(el);
    const w = fx(el, 'tp-beam' + (full ? ' tp-beam--full' : '') + (dk ? ' tp-beam--day' : ''), '<i></i>'), i = w.firstChild;
    if (!el.style.isolation && getComputedStyle(el).isolation !== 'isolate') el.style.isolation = 'isolate';
    const pc = v => /^-?[\d.]+$/.test(v) ? v + '%' : v, d = el.dataset;
    const bx = d.beamX ? pc(d.beamX) : full ? '84%' : dk ? '100%' : '0%', by = d.beamY ? pc(d.beamY) : full ? '30%' : '0%';
    w.style.setProperty('--bx', bx); w.style.setProperty('--by', by);
    if (d.beamXm) w.style.setProperty('--bxm', pc(d.beamXm));
    if (d.beamYm) w.style.setProperty('--bym', pc(d.beamYm));
    const right = parseFloat(bx) > 50 && !full;
    if (right) w.classList.add('tp-beam--r');
    const a = (MOB ? 20 : 35) * (right ? -1 : 1), r0 = -a / 2, r1 = a / 2;
    if (!OK) { i.style.transform = 'rotate(0deg)'; return; }
    trig.add({ el, st: G.fromTo(i, { rotation: r0 }, { rotation: r1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 40%', scrub: .6 } }).scrollTrigger });
  },
  'card-light': el => {
    fx(el, 'tp-cardlight');
    if (!OK) return light(el);
    onEnter(el, () => { const p = el.parentElement, b = el.getBoundingClientRect(), r = p ? p.getBoundingClientRect() : b; G.delayedCall(.15 + Math.max(0, Math.min(1, (b.left - r.left) / (r.width || 1))) * .5, () => light(el)); }, MOB ? 'top 85%' : 'top 78%');
  },
  oblo: el => {
    const img = big(el);
    const a = reveal(el, { scale: .88, opacity: 0 }, { duration: DUR + .1 });
    const b = img && img !== el ? reveal(img, { scale: 1.15 }, { duration: DUR + .5, ease: 'power2.out' }) : null;
    onEnter(el, () => { a(); b && b(); if (MOB && has(el, 'glint')) G.delayedCall(.7, () => glint(el)); });
  },
  'oblo-spin': el => onEnter(el, reveal(el, { rotation: MOB ? -18 : -30, scale: .92, opacity: 0 }, { duration: DUR + .3 })),
  glint: el => {
    const g = fx(el, 'tp-glint', '<i></i>');
    if (getComputedStyle(el).borderRadius === '0px') { const im = el.querySelector('img'); if (im) g.style.borderRadius = getComputedStyle(im).borderRadius; }
    G.set(g.firstChild, { xPercent: -160, rotation: 20, opacity: 0 });
    if (MOB) { if (!has(el, 'oblo')) onEnter(el, () => G.delayedCall(.3, () => glint(el)), 'top 70%'); return; }
    el.addEventListener('mouseenter', () => glint(el));
    el.addEventListener('focusin', () => glint(el));
  },
  'fade-up': el => onEnter(el, reveal(el, { y: Y, opacity: 0 }), st0(el)),
  fade: el => onEnter(el, reveal(el, { opacity: 0 }, { ease: 'power1.out' }), st0(el)),
  stagger: el => { const k = items(el); if (k.length) onEnter(el, reveal(k, { y: Y, opacity: 0 }, { stagger: .08 }), st0(el)); },
  line: el => { G.set(el, { transformOrigin: '50% 50%' }); onEnter(el, reveal(el, { scaleX: 0 }, { duration: 1, ease: 'power2.inOut' })); },
  swap: el => { if (swapObs) (el.tagName === 'IMG' ? [el] : el.querySelectorAll('img')).forEach(i => swapObs.observe(i, { attributes: true, attributeFilter: ['src', 'srcset'], attributeOldValue: true })); },
  'grid-reveal': el => {
    const from = { opacity: 0, scale: .94, y: MOB ? 10 : 18 };
    const vis = () => items(el).filter(i => !i.hidden && i.getClientRects().length);
    let shown = false, raf = 0;
    const play = () => G.fromTo(vis(), from, { opacity: 1, scale: 1, y: 0, duration: .9, ease: E, overwrite: 'auto', stagger: () => Math.random() * (MOB ? .35 : .55) });
    el._tpGrid = () => shown && play();
    G.set(items(el), from);
    onEnter(el, () => { shown = true; play(); }, 'top 85%');
    new MutationObserver(ms => {
      if (!ms.some(m => m.type === 'attributes' || [...m.addedNodes, ...m.removedNodes].some(n => n.nodeType === 1 && !n.classList.contains('tp-fx')))) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { shown ? play() : G.set(items(el), from); refreshSoon(); });
    }).observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] });
  },
  parallax: el => {
    const v = parseFloat(el.dataset.speed), s = Math.max(-.25, Math.min(.25, isNaN(v) ? -.1 : v)) * (MOB ? .5 : 1);
    const p = () => s * innerHeight * .6 / (el.offsetHeight || 1) * 100;
    const t = G.fromTo(el, { yPercent: () => -p() }, { yPercent: () => p(), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
    trig.add({ el, st: t.scrollTrigger });
  },
  count: el => {
    const n = parseFloat(String(el.dataset.count || '').replace(',', '.'));
    if (isNaN(n)) return;
    const d = +el.dataset.decimals || 0, c = el._cnt = { n, d, v: OK ? 0 : n };
    el.textContent = fmt(c.v, d);
    if (OK) onEnter(el, () => G.to(c, { v: n, duration: MOB ? 1.4 : 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(c.v, d); } }));
  }
};

const init = (root = D) => {
  let n = 0;
  ORDER.forEach(t => {
    const list = [...root.querySelectorAll(sel(t))];
    if (root.nodeType === 1 && has(root, t)) list.unshift(root);
    list.forEach(el => {
      let s = done.get(el);
      if (!s) done.set(el, s = new Set());
      if (s.has(t)) return;
      s.add(t);
      if (!OK && !STATIC.includes(t)) return;
      n++;
      try { HND[t](el); } catch (e) { if (G) G.set(el, { clearProps: 'opacity,transform' }); }
    });
  });
  return n;
};
const prune = () => { let k = 0; trig.forEach(o => { if (!o.el.isConnected) { o.st.kill(); trig.delete(o); k++; } }); return k; };
let rt = 0, keepY = null;
if (G && ST) {
  ST.addEventListener('refreshInit', () => { keepY = W.scrollY; });
  ST.addEventListener('refresh', () => { if (keepY != null && Math.abs(W.scrollY - keepY) > 1) W.scrollTo(W.scrollX, keepY); keepY = null; });
}
const refreshNow = () => { if (!OK) return; clearTimeout(rt); ST.refresh(); };
const refreshSoon = () => { if (!OK) return; clearTimeout(rt); rt = setTimeout(refreshNow, 150); };
const ready = new Promise(res => {
  if (!OK) return res();
  let ok = false;
  const end = () => { if (ok) return; ok = true; requestAnimationFrame(() => res()); };
  const go = () => Promise.race([D.fonts && D.fonts.ready || Promise.resolve(), new Promise(r => setTimeout(r, 1500))]).then(() => requestAnimationFrame(() => { refreshNow(); end(); }));
  D.readyState === 'complete' ? go() : addEventListener('load', go, { once: true });
  setTimeout(() => { if (!ok) { refreshNow(); end(); } }, 4000);
});

TP.anim = {
  ok: OK,
  ready,
  refresh(root) { init(root || D); if (OK) { prune(); refreshNow(); } },
  glint,
  light,
  grid(el) { el && el._tpGrid && el._tpGrid(); },
  swap(img, src) { if (img) img.src = src; }
};

init();

if ('MutationObserver' in W) {
  let q = [], gone = false, shown = false, raf = 0;
  const anim = n => n.nodeType === 1 && !n.classList.contains('tp-fx') && !n.classList.contains('pin-spacer') && !n.closest('.tp-fx') && (n.hasAttribute('data-anim') || !!n.querySelector('[data-anim]'));
  new MutationObserver(ms => {
    ms.forEach(m => {
      if (m.type === 'attributes') { if (anim(m.target)) shown = true; return; }
      m.addedNodes.forEach(n => anim(n) && q.push(n));
      m.removedNodes.forEach(n => { if (anim(n)) gone = true; });
    });
    if (!q.length && !gone && !shown) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const n = q, g = gone, h = shown;
      q = []; gone = shown = false;
      let c = 0;
      n.forEach(x => { if (x.isConnected) c += init(x); });
      if (OK && g) c += prune();
      if (OK && (c || h)) refreshSoon();
    });
  }).observe(D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
}

D.addEventListener('langchange', () => {
  D.querySelectorAll(sel('count')).forEach(el => { if (el._cnt) el.textContent = fmt(el._cnt.v, el._cnt.d); });
  refreshSoon();
});

let veilEl = null;
const veil = () => {
  if (!veilEl) { veilEl = D.createElement('div'); veilEl.className = 'tp-veil tp-fx'; veilEl.setAttribute('aria-hidden', 'true'); veilEl.innerHTML = '<i></i>'; D.body.appendChild(veilEl); }
  return veilEl;
};
const unveil = (now) => { if (!veilEl || !G) return; G.killTweensOf(veilEl); now ? G.set(veilEl, { autoAlpha: 0 }) : G.to(veilEl, { autoAlpha: 0, duration: .3, ease: 'power1.out' }); };
let from = null;
try { from = sessionStorage.getItem('tp-veil'); sessionStorage.removeItem('tp-veil'); } catch (e) {}
if (from && OK) { G.set(veil(), { autoAlpha: 1 }); G.delayedCall(.05, unveil); }

D.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a' + sel('to-menu'));
  if (!a || !OK || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
  e.preventDefault();
  try { sessionStorage.setItem('tp-veil', '1'); } catch (err) {}
  const v = veil();
  G.killTweensOf(v);
  G.fromTo(v, { autoAlpha: 0 }, { autoAlpha: 1, duration: .2, ease: 'power2.in' });
  G.fromTo(v.firstChild, { xPercent: -130, rotation: 14 }, { xPercent: 280, duration: .28, ease: 'power2.inOut' });
  setTimeout(() => { location.href = u.href; }, 200);
  setTimeout(() => unveil(true), 3000);
});
addEventListener('pageshow', e => { if (e.persisted) { unveil(true); refreshSoon(); } });
})();
