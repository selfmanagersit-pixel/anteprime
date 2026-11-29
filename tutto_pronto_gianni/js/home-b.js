(() => {
const TP = window.TP = window.TP || {};
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const IT = {
  'orari.aperto': 'Aperto ora', 'orari.chiuso': 'Chiuso ora', 'orari.chiude': 'Chiude alle {h}', 'orari.riapre': 'Riapre alle {h}',
  'orari.riapre_g': 'Riapre {g} alle {h}', 'orari.oggi': 'Oggi', 'orari.tutti': 'Tutti i giorni', 'orari.chiuso_g': 'Chiuso',
  'orari.g1': 'Lunedì', 'orari.g2': 'Martedì', 'orari.g3': 'Mercoledì', 'orari.g4': 'Giovedì', 'orari.g5': 'Venerdì', 'orari.g6': 'Sabato', 'orari.g7': 'Domenica'
};
const lingua = () => TP.i18n?.lang || document.documentElement.lang || 'it';
const t = (k, v = {}) => {
  let s = TP.i18n?.t ? TP.i18n.t(k, v) : '';
  if (!s || s === k) s = IT[k] || '';
  return s.replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
};

const gal = $('#galleria');
if (gal) {
  const items = $$('.gal__it', gal), filtri = $$('.gal__filtro', gal), vivo = $('.gal__vivo', gal);
  filtri.forEach(b => { if (b.dataset.f !== 'tutto') b.hidden = items.filter(it => it.dataset.cat === b.dataset.f).length < 2; });
  const lb = $('.gal__lb', gal), img = $('.gal__lb-img', lb), txt = $('.gal__lb-txt', lb), num = $('.gal__lb-n', lb);
  let lista = items, i = 0, ritorno = null, x0 = null, y0 = 0;
  document.body.appendChild(lb);

  filtri.forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.f;
    filtri.forEach(o => o.setAttribute('aria-pressed', o === b));
    items.forEach(it => it.hidden = f !== 'tutto' && it.dataset.cat !== f);
    lista = items.filter(it => !it.hidden);
    if (vivo) vivo.textContent = `${b.textContent.trim()} · ${lista.length}`;
    gal.dispatchEvent(new CustomEvent('gal:filtro', { bubbles: true, detail: { filtro: f } }));
  }));

  const mostra = n => {
    i = (n + lista.length) % lista.length;
    const p = $('img', lista[i]);
    img.src = $('a', lista[i]).getAttribute('href');
    txt.textContent = p.alt;
    num.textContent = `${i + 1} / ${lista.length}`;
  };
  const blocca = x => TP.scrollLock ? TP.scrollLock(x) : document.body.style.overflow = x ? 'hidden' : '';
  const apri = n => {
    ritorno = document.activeElement;
    lb.hidden = false;
    document.body.classList.add('gal-open');
    blocca(true);
    mostra(n);
    $('.gal__lb-chiudi', lb).focus();
  };
  const chiudi = () => {
    lb.hidden = true;
    document.body.classList.remove('gal-open');
    blocca(false);
    ritorno?.focus({ preventScroll: true });
  };

  items.forEach(it => $('a', it).addEventListener('click', e => { e.preventDefault(); apri(lista.indexOf(it)); }));
  $('.gal__lb-prec', lb).addEventListener('click', () => mostra(i - 1));
  $('.gal__lb-succ', lb).addEventListener('click', () => mostra(i + 1));
  $('.gal__lb-chiudi', lb).addEventListener('click', chiudi);
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('gal__lb-fig')) chiudi(); });
  lb.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.stopPropagation(); chiudi(); }
    else if (e.key === 'ArrowLeft') mostra(i - 1);
    else if (e.key === 'ArrowRight') mostra(i + 1);
    else if (e.key === 'Tab') {
      const f = $$('button', lb), a = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(a + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  lb.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
  lb.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) mostra(i + (dx < 0 ? 1 : -1));
  });
  lb.addEventListener('pointercancel', () => x0 = null);
  document.addEventListener('langchange', () => { if (!lb.hidden) setTimeout(() => mostra(i), 0); });

  const ul = $('.gal__griglia', gal), mq = matchMedia('(max-width:899.98px)');
  const nav = document.createElement('div');
  nav.className = 'gal__nav';
  nav.innerHTML = '<button type="button" class="gal__p"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg></button><span class="gal__n" aria-live="polite"></span><button type="button" class="gal__s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg></button>';
  ul.after(nav);
  const pB = $('.gal__p', nav), sB = $('.gal__s', nav), nB = $('.gal__n', nav);
  const etich = () => { pB.setAttribute('aria-label', $('.gal__lb-prec', lb).getAttribute('aria-label')); sB.setAttribute('aria-label', $('.gal__lb-succ', lb).getAttribute('aria-label')); };
  let cIdx = 0, rafC = 0;
  const centro = () => {
    rafC = 0;
    if (!mq.matches) return;
    const m = ul.getBoundingClientRect().left + ul.clientWidth / 2;
    let best = 0, d = 1e9;
    lista.forEach((it, k) => { const r = it.getBoundingClientRect(), dd = Math.abs(r.left + r.width / 2 - m); if (dd < d) { d = dd; best = k; } });
    cIdx = best;
    items.forEach(it => it.classList.toggle('is-c', it === lista[best]));
    const z = n => String(n).padStart(2, '0');
    nB.textContent = `${z(best + 1)} / ${z(lista.length)}`;
  };
  const vai = k => { const it = lista[Math.max(0, Math.min(lista.length - 1, k))]; if (it) ul.scrollTo({ left: it.offsetLeft - (ul.clientWidth - it.offsetWidth) / 2, behavior: 'smooth' }); };
  ul.addEventListener('scroll', () => { if (!rafC) rafC = requestAnimationFrame(centro); }, { passive: true });
  pB.addEventListener('click', () => vai(cIdx - 1));
  sB.addEventListener('click', () => vai(cIdx + 1));
  gal.addEventListener('gal:filtro', () => { ul.scrollLeft = 0; requestAnimationFrame(centro); });
  addEventListener('resize', () => requestAnimationFrame(centro), { passive: true });
  document.addEventListener('langchange', () => setTimeout(etich, 0));
  etich(); centro();
}

const orari = () => {
  const O = TP.orari, C = TP.CFG;
  if (!O || !C) return;
  const fasce = Object.values(C.servizi).map(v => `${v[0]} – ${v[1]}`).join(' · ');
  $$('.js-servizio').forEach(el => { const v = C.servizi[el.dataset.s]; if (v) el.textContent = `${v[0]} – ${v[1]}`; });
  if (C.giorni.length < 7) $$('.js-giorni').forEach(el => {
    el.removeAttribute('data-i18n');
    el.textContent = C.giorni.map(g => t(`orari.g${g}`).slice(0, 3)).join(' · ');
  });
  const s = O.stato();
  const giorno = g => { const n = t(`orari.g${g}`); return /^en/.test(lingua()) ? n : n.toLocaleLowerCase(lingua()); };
  const det = s.aperto ? t('orari.chiude', { h: s.chiude })
    : !s.riapre ? '' : s.riapreG === s.giorno ? t('orari.riapre', { h: s.riapre })
    : t('orari.riapre_g', { g: giorno(s.riapreG), h: s.riapre });
  $$('.js-stato').forEach(el => {
    el.replaceChildren();
    el.classList.toggle('is-aperto', s.aperto);
    const b = document.createElement('span');
    b.className = 'stato__badge';
    if (s.aperto) b.dataset.anim = 'pulse';
    b.textContent = t(s.aperto ? 'orari.aperto' : 'orari.chiuso');
    el.append(b);
    if (det) { const d = document.createElement('span'); d.className = 'stato__det'; d.textContent = det; el.append(d); }
  });
  const uguali = C.giorni.length === 7;
  $$('.js-settimana').forEach(ul => {
    ul.replaceChildren(...(uguali ? [0] : [1, 2, 3, 4, 5, 6, 7]).map(g => {
      const li = document.createElement('li'), n = document.createElement('span'), o = document.createElement('span');
      n.textContent = g ? t(`orari.g${g}`) : t('orari.tutti');
      o.textContent = !g || C.giorni.includes(g) ? fasce : t('orari.chiuso_g');
      li.append(n);
      if (g === s.giorno) {
        li.className = 'is-oggi';
        li.setAttribute('aria-current', 'date');
        const e = document.createElement('em'); e.className = 'dove__oggi'; e.textContent = t('orari.oggi'); li.append(e);
      }
      li.append(o);
      return li;
    }));
  });
};
orari();
document.addEventListener('langchange', () => setTimeout(orari, 0));
document.addEventListener('tp:minuto', orari);
})();
