(() => {
const TP = window.TP = window.TP || {};
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const lista = $('#mp-lista');
if (!lista || !TP.menu) return;
const M = TP.menu, esc = TP.esc, body = document.body;
const t = (k, v, fb) => TP.i18n ? TP.i18n.t(k, v, fb) : fb;
const pasto = () => TP.orari ? TP.orari.pasto() : 'pranzo';
const onda = s => { let i = 0; return `<span class="mp__sr">${esc(s)}</span><span class="mp__onda" aria-hidden="true">${s.split(' ').map(w => `<span class="mp__w">${[...w].map(c => { const k = i++; return `<span style="--y:${(Math.sin(k * 1.15) * .075).toFixed(3)}em;--r:${(Math.sin(k * 1.15 + 1.4) * 3.6).toFixed(2)}deg">${esc(c)}</span>`; }).join('')}</span>`).join(' ')}</span>`; };
const pronto = () => (window.TP && TP.anim && TP.anim.ready) || Promise.resolve();

const tabs = $$('.mp__tab'), titolo = $('.mp__titolo'), ora = $('.mp__ora'), fonte = $('.mp__fonte'), stato = $('#mp-stato');
const testa = $('.mp__testa'), cats = $('.mp__cats'), ul = $('.mp__cats-list'), filtri = $$('.mp__filtro');
const q = new URLSearchParams(location.search).get('m');
let tipo = q === 'pranzo' || q === 'cena' ? q : pasto(), rows = null, errore = false, soloAsp = false;
const aperti = new Set();

const COPERTO = 2;
function tema() {
  const h = document.documentElement;
  h.dataset.pasto = tipo;
  $$('link[data-tema]').forEach(l => l.media = l.dataset.tema === tipo ? 'all' : 'not all');
  const mc = $('meta[name="theme-color"]');
  if (mc) mc.content = tipo === 'cena' ? '#B8955A' : '#172839';
}
function intesta() {
  body.dataset.m = tipo;
  tema();
  tabs.forEach(b => { const on = b.dataset.m === tipo; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
  lista.setAttribute('aria-labelledby', 'tab-' + tipo);
  titolo.dataset.i18n = 'mp.titolo_' + tipo;
  titolo.textContent = t('mp.titolo_' + tipo, 0, tipo === 'cena' ? 'La cena di Gianni' : 'Il pranzo di Gianni');
  ora.dataset.i18n = 'mp.orario_' + tipo;
  ora.textContent = t('mp.orario_' + tipo, 0, tipo === 'cena' ? '19:00 – 23:00' : '12:00 – 15:00');
}

function nota() {
  fonte.hidden = !(rows && (rows.esempio || rows.copia));
  if (fonte.hidden) return;
  if (rows.copia) {
    delete fonte.dataset.i18n;
    const d = rows.copia, z = n => String(n).padStart(2, '0');
    fonte.textContent = t('mp.copia', { d: `${z(d.getDate())}/${z(d.getMonth() + 1)}` }, '');
  } else { fonte.dataset.i18n = 'mp.esempio'; fonte.textContent = t('mp.esempio', 0, '[DA CONFERMARE: menù di esempio]'); }
}

const nomeAl = n => t('als.' + n, 0, t('al.' + n, 0, String(n)));
const ICO = { 'antipasti-freddi': ['polpo', 318, 420], pizze: ['pala', 720, 388], 'le-nostre-fritture': ['cuoppo', 720, 457] }, FARO = ['faro-piccolo', 139, 200];
const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const chips = al => al.map(n => `<li class="mp__ch">${esc(nomeAl(n))}</li>`).join('');
let cur = [];

function piatto(r, badge, i) {
  const nome = M.testo(r, 'nome'), desc = M.testo(r, 'desc'), al = r.allergeni, k = cur.indexOf(r);
  const asp = badge && r.asporto === 'si', ev = r.in_evidenza === 'si';
  return `<li class="mp__piatto${ev ? ' mp__piatto--ev' : ''}" data-k="${k}"><div class="mp__riga"><h3 class="mp__nome"><button type="button" class="mp__open" aria-haspopup="dialog">${esc(nome)}</button></h3><span class="mp__punti" aria-hidden="true"></span><span class="mp__prezzo">${esc(M.prezzo(r.prezzo))}</span></div>`
    + (ev ? `<p class="mp__ev">${esc(t('mp.consigliato', 0, 'consigliato da Gianni'))}</p>` : '')
    + (desc ? `<p class="mp__desc">${esc(desc)}</p>` : '')
    + (asp || al.length ? `<div class="mp__meta">${asp ? `<span class="mp__badge">${esc(t('mp.asporto', 0, 'Asporto'))}</span>` : ''}${al.length ? `<ul class="mp__chips" aria-label="${esc(t('mp.allergeni', 0, 'Allergeni'))}">${chips(al)}</ul>` : ''}</div>` : '')
    + '</li>';
}

function messaggio(k, fb, retry) {
  lista.innerHTML = `<div class="mp__stato${retry ? ' mp__stato--err' : ''}"><p>${esc(t(k, 0, fb))}</p>${retry ? `<button type="button" class="btn btn--line btn--sm mp__retry">${esc(t('mp.riprova', 0, 'Riprova'))}</button>` : ''}</div>`;
  ul.innerHTML = '';
  stato.textContent = t(k, 0, fb);
  const b = $('.mp__retry', lista);
  if (b) b.addEventListener('click', carica);
}

function render() {
  intesta();
  if (errore) { cats.hidden = true; fonte.hidden = true; filtri.forEach(f => f.hidden = true); return messaggio('mp.errore', 'Il menù non si è caricato. Riprova tra poco o chiedi al personale.', true); }
  if (!rows) return;
  nota();
  const conAsp = rows.some(r => r.asporto === 'si');
  if (!conAsp) soloAsp = false;
  filtri.forEach(f => { f.hidden = !conAsp; f.setAttribute('aria-pressed', soloAsp); });
  const vis = soloAsp ? rows.filter(r => r.asporto === 'si') : rows;
  cur = vis;
  cats.hidden = !rows.length;
  if (!vis.length) return messaggio(soloAsp ? 'mp.vuoto_filtro' : 'mp.vuoto', 'Nessun piatto disponibile al momento.');
  const g = new Map();
  vis.forEach(r => { if (!r.slug) return; if (!g.has(r.slug)) g.set(r.slug, { nome: r.categoria, voci: [] }); g.get(r.slug).voci.push(r); });
  let html = '', nav = '';
  g.forEach((c, s) => {
    const n = esc(t('cat.' + s, 0, c.nome)), tutta = rows.filter(r => r.slug === s).every(r => r.asporto === 'si');
    const ic = ICO[s];
    html += `<section class="mp__cat carta" id="${esc(s)}" aria-labelledby="ct-${esc(s)}"><div class="mp__cat-h"><h2 class="mp__cat-t" id="ct-${esc(s)}">${onda(t('cat.' + s, 0, c.nome))}</h2>${ic ? `<img class="mp__cat-ico" src="img/incisioni/${ic[0]}.webp" width="${ic[1]}" height="${ic[2]}" alt="" loading="lazy">` : ''}${tutta ? `<span class="mp__badge mp__badge--cat">${esc(t('mp.anche_asporto', 0, 'Anche da asporto'))}</span>` : ''}</div>`
      + '<div class="coast mp__coast" aria-hidden="true"><span></span><svg viewBox="0 0 40 10"><path d="M0 5 Q5 0 10 5 T20 5 T30 5 T40 5"/></svg><span></span></div>'
      + `<ul class="mp__piatti">${c.voci.map((r, i) => piatto(r, !tutta, i)).join('')}</ul>`
      + ((nc => nc ? `<p class="mp__cat-nota">${esc(nc)}</p>` : '')(t('notecat.' + s, 0, ''))) + '</section>';
    nav += `<li><a href="#${esc(s)}">${n}</a></li>`;
  });
  lista.innerHTML = html + `<p class="mp__coperto">${esc(t('mp.coperto', { p: M.prezzo(COPERTO) }, 'Coperto ' + M.prezzo(COPERTO)))}</p>`;
  intro(g);
  ul.innerHTML = nav + `<li class="mp__cats-leg"><a href="#mp-leg-t">${esc(t('mp.legenda', 0, 'Allergeni'))}</a></li>`;
  stato.textContent = t('mp.stato', { s: t('mp.' + tipo, 0, tipo), n: vis.length }, '');
  if (TP.orari && TP.orari.collega) TP.orari.collega(lista);
  attuale = null;
  attiva();
}

const cons = $('.mp__cons'), consT = $('.mp__cons-t'), car = $('.mp__cons-car'), ind = $('.mp__ind'), tiles = $('.mp__tiles');
function intro(g) {
  const ev = cur.filter(r => r.in_evidenza === 'si');
  cons.hidden = !ev.length;
  consT.textContent = t('mp.cons_t_' + tipo, 0, tipo === 'cena' ? 'Stasera in tavola' : 'Oggi in tavola');
  car.innerHTML = ev.map(r => `<li><button type="button" class="mp__cc" data-k="${cur.indexOf(r)}" aria-haspopup="dialog"><span class="mp__cc-ob">${r.foto ? `<img src="img/foto/${esc(r.foto)}.webp" alt="" loading="lazy">` : `<img class="mp__cc-inc" src="img/incisioni/${(ICO[r.slug] || FARO)[0]}.webp" alt="" loading="lazy">`}</span><span class="mp__cc-n">${esc(M.testo(r, 'nome'))}</span><span class="mp__cc-p">${esc(M.prezzo(r.prezzo))}</span></button></li>`).join('');
  let i = 0, h = '';
  g.forEach((c, s) => {
    const ic = ICO[s], n = c.voci.length;
    h += `<li><a class="mp__tile carta" href="#${esc(s)}">${ic ? `<img src="img/incisioni/${ic[0]}.webp" width="${ic[1]}" height="${ic[2]}" alt="" loading="lazy">` : `<em aria-hidden="true">${ROM[i++] || ''}</em>`}<b>${esc(t('cat.' + s, 0, c.nome))}</b><small>${esc(n === 1 ? t('mp.n_piatto', 0, '1 piatto') : t('mp.n_piatti', { n }, n + ' piatti'))}</small></a></li>`;
  });
  tiles.innerHTML = h;
  ind.hidden = g.size < 2;
}

const sh = $('.mp__sheet'), shP = $('.mp__sheet-p', sh), shOb = $('.mp__sheet-ob', sh), shImg = $('.mp__sheet-foto img', sh), shInc = $('.mp__sheet-inc', sh);
const shS = $('.mp__sheet-s', sh), shT = $('.mp__sheet-t', sh), shD = $('.mp__sheet-d', sh), shAl = $('.mp__sheet-al', sh), shPr = $('.mp__sheet-pr', sh), shWa = $('.mp__sheet-wa', sh);
let shRit = null, shR = null;
const WA = '393513255673';
function riempi(r) {
  const nome = M.testo(r, 'nome'), desc = M.testo(r, 'desc');
  shOb.hidden = !r.foto;
  if (r.foto) shImg.src = `img/foto/${r.foto}.webp`;
  const ic = !r.foto && (ICO[r.slug] || FARO);
  shInc.hidden = !ic;
  if (ic) shInc.src = `img/incisioni/${ic[0]}.webp`;
  shP.classList.toggle('mp__sheet-p--foto', !!r.foto);
  shS.hidden = r.in_evidenza !== 'si';
  shS.textContent = t('mp.consigliato', 0, 'consigliato da Gianni');
  shT.textContent = nome;
  shD.textContent = desc; shD.hidden = !desc;
  shAl.innerHTML = chips(r.allergeni); shAl.hidden = !r.allergeni.length;
  shAl.setAttribute('aria-label', t('mp.allergeni', 0, 'Allergeni'));
  shPr.textContent = M.prezzo(r.prezzo);
  shWa.hidden = r.asporto !== 'si';
  shWa.href = `https://wa.me/${WA}?text=${encodeURIComponent(t('mp.wa_piatto', { p: nome }, 'Ciao Gianni, vorrei ordinare da asporto: ' + nome))}`;
}
function apriPiatto(r) {
  shR = r; shRit = document.activeElement;
  riempi(r);
  sh.hidden = false;
  body.classList.add('mp--sheet');
  if (TP.scrollLock) TP.scrollLock(true); else body.style.overflow = 'hidden';
  requestAnimationFrame(() => { sh.classList.add('is-on'); shP.focus(); });
}
function chiudiPiatto() {
  if (sh.hidden) return;
  sh.classList.remove('is-on');
  body.classList.remove('mp--sheet');
  if (TP.scrollLock) TP.scrollLock(false); else body.style.overflow = '';
  const fine = () => { sh.hidden = true; };
  matchMedia('(prefers-reduced-motion: reduce)').matches ? fine() : setTimeout(fine, 320);
  shR = null;
  shRit && shRit.focus({ preventScroll: true });
}
$('.mp__sheet-bg', sh).addEventListener('click', chiudiPiatto);
$('.mp__sheet-x', sh).addEventListener('click', chiudiPiatto);
sh.addEventListener('keydown', e => {
  if (e.key === 'Escape') { e.stopPropagation(); chiudiPiatto(); }
  else if (e.key === 'Tab') {
    const f = $$('a:not([hidden]),button', shP).filter(x => x.offsetParent), a = f.indexOf(document.activeElement);
    e.preventDefault();
    f[(a + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }
});
let y0 = null;
shP.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
shP.addEventListener('touchend', e => { if (y0 !== null && e.changedTouches[0].clientY - y0 > 90 && shP.scrollTop <= 0) chiudiPiatto(); y0 = null; }, { passive: true });

const apriDa = el => { const k = +el.dataset.k; if (cur[k]) apriPiatto(cur[k]); };
lista.addEventListener('click', e => {
  if (e.target.closest('a')) return;
  const li = e.target.closest('.mp__piatto');
  if (li) apriDa(li);
});
car.addEventListener('click', e => { const b = e.target.closest('.mp__cc'); if (b) apriDa(b); });

let attuale = null;
function attiva() {
  const secs = $$('.mp__cat', lista);
  if (!secs.length) return body.classList.remove('mp--asp');
  const lim = cats.getBoundingClientRect().bottom + innerHeight * .3;
  let cur = secs[0], asp = false;
  secs.forEach(s => {
    const r = s.getBoundingClientRect();
    if (r.top <= lim) cur = s;
    if ((s.id === 'pizze' || s.id === 'friggitoria') && r.top < innerHeight && r.bottom > 0) asp = true;
  });
  body.classList.toggle('mp--asp', asp);
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = secs[secs.length - 1];
  const id = cur.id;
  if (attuale === id) return;
  $$('a', ul).forEach(a => {
    const on = a.getAttribute('href') === '#' + id;
    if (on) { a.setAttribute('aria-current', 'true'); ul.scrollTo({ left: a.offsetLeft - ul.clientWidth / 2 + a.offsetWidth / 2, behavior: attuale ? 'smooth' : 'auto' }); }
    else a.removeAttribute('aria-current');
  });
  attuale = id;
}
let raf = 0;
addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; attiva(); }); }, { passive: true });
addEventListener('resize', () => { attuale = null; attiva(); }, { passive: true });

const inizioLista = () => { const h = testa.offsetHeight; if (scrollY > h) scrollTo(0, h); };

async function vaiAncora() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id || !/^[\w-]+$/.test(id)) return;
  if (rows && !rows.some(r => r.slug === id) && !document.getElementById(id)) {
    const altro = tipo === 'cena' ? 'pranzo' : 'cena';
    try {
      const r2 = await M.fetchCSV(altro);
      if (r2.some(r => r.slug === id)) { tipo = altro; rows = r2; errore = false; soloAsp = false; url(); render(); }
    } catch (e) {}
  }
  if (soloAsp && rows && rows.some(r => r.slug === id) && !document.getElementById(id)) { soloAsp = false; render(); }
  await pronto();
  if (document.fonts) await document.fonts.ready;
  requestAnimationFrame(() => { const el = document.getElementById(id); if (el) el.scrollIntoView(); });
}
addEventListener('hashchange', vaiAncora);

function url(hash) {
  const u = new URL(location.href);
  u.searchParams.set('m', tipo);
  if (hash === false) u.hash = '';
  history.replaceState(history.state, '', u);
}

async function carica() {
  lista.setAttribute('aria-busy', 'true');
  messaggio('mp.carica', 'Carico il menù…');
  const voluto = tipo;
  try { rows = await M.fetchCSV(voluto); errore = false; }
  catch (e) { rows = null; errore = true; }
  if (voluto !== tipo) return;
  lista.setAttribute('aria-busy', 'false');
  render();
}

function scegli(m, focus) {
  if (m === tipo && (rows || errore)) return;
  tipo = m; rows = null; soloAsp = false; attuale = null; aperti.clear();
  url(false);
  inizioLista();
  if (focus) $(`.mp__tab[data-m="${m}"]`).focus();
  intesta();
  carica();
}
tabs.forEach(b => {
  b.addEventListener('click', () => scegli(b.dataset.m));
  b.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    scegli(e.key === 'Home' ? 'pranzo' : e.key === 'End' ? 'cena' : b.dataset.m === 'cena' ? 'pranzo' : 'cena', true);
  });
});
filtri.forEach(f => f.addEventListener('click', () => { soloAsp = !soloAsp; render(); inizioLista(); }));
document.addEventListener('langchange', () => { if (rows || errore) render(); else intesta(); if (shR) riempi(shR); });

intesta();
Promise.resolve(TP.i18n && TP.i18n.pronto).catch(() => {}).finally(() => carica().then(vaiAncora));
})();
