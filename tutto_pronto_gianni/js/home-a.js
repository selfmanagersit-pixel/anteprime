(() => {
const TP = window.TP = window.TP || {};
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const CAT = ['antipasti', 'crudi', 'primi', 'secondi', 'pizze', 'friggitoria', 'dolci', 'bevande'];
const ROMANI = ['I', 'II', 'III', 'IV'];
const dati = {};
const lang = () => (TP.i18n && TP.i18n.lang) || 'it';
const si = v => String(v || '').trim().toLowerCase() === 'si';
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

const img = $('#piatti-img');
const scegli = btn => {
  if (!img || !btn || !btn.dataset.img || btn.getAttribute('aria-pressed') === 'true') return;
  $$('.piatti__voce').forEach(b => b.setAttribute('aria-pressed', b === btn));
  if (img.getAttribute('src') !== btn.dataset.img) img.src = btn.dataset.img;
  img.alt = $('.piatti__nome', btn).textContent;
};
const lista = $('.piatti__lista');
if (lista) ['mouseover', 'focusin', 'click'].forEach(ev => lista.addEventListener(ev, e => {
  if (ev === 'mouseover' && !matchMedia('(hover:hover)').matches) return;
  scegli(e.target.closest('.piatti__voce'));
}));

const ordina = rows => rows.filter(r => !/^no$/i.test(String(r.disponibile || '').trim()) && r.nome_it)
  .map((r, i) => ({ r, i, c: CAT.indexOf(TP.menu.slug ? TP.menu.slug(r.categoria) : String(r.categoria).toLowerCase()) }))
  .sort((a, b) => ((a.c < 0 ? 99 : a.c) - (b.c < 0 ? 99 : b.c)) || ((+a.r.ordine || 0) - (+b.r.ordine || 0)) || a.i - b.i)
  .map(o => o.r);
const scelti = (rows, riempi) => {
  const ok = ordina(rows), ev = ok.filter(r => si(r.in_evidenza));
  return (riempi ? ev.concat(ok.filter(r => !si(r.in_evidenza))) : ev).slice(0, 4);
};
const nome = r => TP.menu.testo(r, 'nome', lang()) || r.nome_it;
const desc = r => TP.menu.testo(r, 'desc', lang()) || r.desc_it || '';
const prezzo = r => r.prezzo === '' || r.prezzo == null ? '' : TP.menu.prezzo(r.prezzo, lang());
const nomeFoto = r => String(r.foto || '').trim().replace(/[^A-Za-z0-9_-]/g, '');
const foto = (r, i, rows) => rows.some(x => 'foto' in x) ? (nomeFoto(r) ? `img/foto/${nomeFoto(r)}.webp` : '') : `img/foto/piatto-${i + 1}.webp`;

const carica = tipo => dati[tipo] || (dati[tipo] = Promise.resolve(TP.menu.fetchCSV(tipo))
  .then(x => Array.isArray(x) ? x : TP.menu.parse(String(x || '')))
  .then(r => Array.isArray(r) && r.length ? r : Promise.reject())
  .catch(() => { delete dati[tipo]; return null; }));

const piatti = () => {
  if (!lista) return;
  carica('cena').then(rows => {
    const sel = rows && scelti(rows, false);
    if (!sel || !sel.length) return;
    const att = Math.max(0, $$('.piatti__voce').findIndex(b => b.getAttribute('aria-pressed') === 'true'));
    lista.replaceChildren(...sel.map((r, i) => {
      const b = el('button', 'piatti__voce');
      b.type = 'button';
      b.setAttribute('aria-controls', 'piatti-img');
      b.setAttribute('aria-pressed', i === Math.min(att, sel.length - 1));
      const f = foto(r, i, rows); if (f) b.dataset.img = f;
      const n = el('span', 'piatti__num', ROMANI[i]); n.setAttribute('aria-hidden', 'true');
      const min = el('span', f ? 'piatti__min' : 'piatti__min piatti__min--vuota'), mi = el('img');
      min.setAttribute('aria-hidden', 'true');
      Object.assign(mi, { src: f || 'img/incisioni/faro-piccolo.webp', width: 64, height: 64, alt: '', loading: 'lazy', decoding: 'async' });
      min.append(mi);
      const testa = el('span', 'piatti__testa'), dots = el('span', 'piatti__dots'), p = prezzo(r);
      dots.setAttribute('aria-hidden', 'true');
      testa.append(el('span', 'piatti__nome', nome(r)));
      if (p) testa.append(dots, el('span', 'piatti__prezzo', p));
      b.append(n, min, testa, el('span', 'piatti__desc', desc(r)));
      const li = el('li'); li.append(b); return li;
    }));
    const on = $('.piatti__voce[aria-pressed="true"]');
    if (on && img) { img.alt = $('.piatti__nome', on).textContent; if (on.dataset.img && img.getAttribute('src') !== on.dataset.img) img.src = on.dataset.img; }
  });
};

const cards = () => $$('.menu__card[data-servizio]').forEach(card => {
  const ul = $('.menu__piatti', card);
  if (!ul) return;
  carica(card.dataset.servizio).then(rows => {
    const sel = rows && scelti(rows, true);
    if (!sel || !sel.length) return;
    ul.replaceChildren(...sel.map(r => {
      const li = el('li', 'menu__piatto'), dots = el('span', 'menu__dots'), p = prezzo(r);
      dots.setAttribute('aria-hidden', 'true');
      li.append(el('span', 'menu__pn', nome(r)));
      if (p) li.append(dots, el('span', 'menu__pp', p));
      return li;
    }));
  });
});

const badge = () => {
  const st = TP.orari && TP.orari.stato ? TP.orari.stato() : null;
  $$('.menu__card[data-servizio]').forEach(card => {
    const b = $('.menu__badge', card);
    if (b) b.hidden = !(st && st.aperto && st.servizio === card.dataset.servizio);
  });
};

const tutto = () => { if (TP.menu && TP.menu.fetchCSV) { piatti(); cards(); } };
badge();
setInterval(badge, 60000);
document.addEventListener('tp:minuto', badge);
tutto();
document.addEventListener('langchange', tutto);
})();
