(() => {
const TP = window.TP = window.TP || {};
const L = ['it', 'en', 'es', 'fr'], doc = document.documentElement;
const ls = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } };
const scegli = () => {
  const q = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
  if (L.includes(q)) return q;
  const s = ls('tp-lang');
  if (L.includes(s)) return s;
  const n = (navigator.language || '').slice(0, 2).toLowerCase();
  return L.includes(n) ? n : 'it';
};
const cache = {};
const carica = l => cache[l] || (cache[l] = fetch(`i18n/${l}.json`).then(r => { if (!r.ok) throw r.status; return r.json(); }).catch(() => { delete cache[l]; return null; }));
const cerca = (d, k) => k.split('.').reduce((o, p) => o && o[p], d);
let dict = null, base = null;
const pasto = () => TP.orari ? TP.orari.pasto() : 'pranzo';

const I = TP.i18n = {
  lang: 'it',
  t(k, vars, fb) {
    let s = cerca(dict, k);
    if (typeof s !== 'string') s = cerca(base, k);
    if (typeof s !== 'string') return fb === undefined ? '' : fb;
    return vars ? s.replace(/\{(\w+)\}/g, (m, v) => vars[v] ?? m) : s;
  },
  has: k => typeof cerca(dict, k) === 'string' || typeof cerca(base, k) === 'string',
  async set(l) {
    l = String(l || '').toLowerCase();
    if (!L.includes(l)) l = 'it';
    const [d, b] = await Promise.all([carica(l), l === 'it' ? null : carica('it')]);
    dict = d; base = l === 'it' ? d : b;
    I.lang = l;
    ls('tp-lang', l);
    doc.lang = l;
    applica();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: l } }));
    return l;
  }
};

function applica(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => { if (I.has(el.dataset.i18n)) el.textContent = I.t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-attr]').forEach(el => el.dataset.i18nAttr.split(';').forEach(p => {
    const [a, k] = p.split(':').map(s => s && s.trim());
    if (a && k && I.has(k)) el.setAttribute(a, I.t(k));
  }));
  const bd = (document.body || doc).dataset, tk = doc.dataset.i18nTitle || bd.i18nTitle || 'meta.title', dk = doc.dataset.i18nDesc || bd.i18nDesc || 'meta.desc';
  if (I.has(tk)) document.title = I.t(tk);
  const md = document.querySelector('meta[name="description"]');
  if (md && I.has(dk)) md.content = I.t(dk);
  menuOggi();
  document.querySelectorAll('.lang a').forEach(a => {
    const l = a.textContent.trim().toLowerCase();
    if (l === I.lang) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
}
function menuOggi(p) {
  p = p || pasto();
  const mo = 'hero.menu_' + p;
  document.querySelectorAll('.js-menu-oggi').forEach(a => { a.setAttribute('href', 'menu.html?m=' + p); if (I.has(mo)) a.textContent = I.t(mo); });
}
I.applica = applica;
document.addEventListener('tp:minuto', e => menuOggi(e.detail && e.detail.pasto));

document.querySelectorAll('.lang a').forEach(a => {
  const l = a.textContent.trim().toLowerCase();
  if (!L.includes(l)) return;
  a.setAttribute('lang', l);
  a.setAttribute('hreflang', l);
  if (!a.getAttribute('href') || a.getAttribute('href') === '#') a.href = `?lang=${l}${location.hash}`;
  a.addEventListener('click', e => {
    e.preventDefault();
    const u = new URL(location.href);
    if (u.searchParams.has('lang')) { u.searchParams.set('lang', l); history.replaceState(history.state, '', u); }
    I.set(l);
  });
});

I.pronto = I.set(scegli());
})();
