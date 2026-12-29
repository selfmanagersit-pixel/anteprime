(() => {
const TP = window.TP = window.TP || {};
const FOGLI = {
  pranzo: '',
  cena: ''
};
const LOCALE = { pranzo: 'data/menu-pranzo.csv', cena: 'data/menu-cena.csv' };
const ORDINE = ['antipasti-freddi', 'antipasti-caldi', 'primi-piatti', 'le-nostre-fritture', 'secondi-piatti', 'sfizi-e-contorni', 'pizze', 'insalatone', 'dolci-e-digestivi', 'bevande'];
const OBBLIGO = ['categoria', 'nome_it', 'prezzo'];
const SI = /^(si|sì|s|yes|y|x|1|true|vero)$/i;
const TIMEOUT = 4000;

TP.esc = s => String(s ?? '').replace(/[&<>"'`]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' })[c]);

const slug = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function righe(text) {
  const out = []; let r = [], c = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { r.push(c); c = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; r.push(c); c = ''; if (r.some(v => v.trim())) out.push(r); r = []; }
    else c += ch;
  }
  if (q) throw new Error('virgolette');
  r.push(c); if (r.some(v => v.trim())) out.push(r);
  return out;
}

function parse(text) {
  text = String(text || '').replace(/^﻿/, '');
  if (/^\s*</.test(text)) throw new Error('html');
  const rs = righe(text);
  if (!rs.length) throw new Error('vuoto');
  const h = rs.shift().map(s => s.trim().toLowerCase());
  if (OBBLIGO.some(k => !h.includes(k)) || h.some(k => /[<>]/.test(k))) throw new Error('intestazione');
  return rs.map((r, n) => {
    const o = Object.fromEntries(h.map((k, i) => [k, (r[i] || '').trim()]));
    ['disponibile', 'in_evidenza', 'asporto'].forEach(k => o[k] = k === 'disponibile' && !o[k] ? 'si' : SI.test(o[k]) ? 'si' : 'no');
    o.ordine = parseFloat(o.ordine) || 999 + n;
    o.allergeni = [...new Set((o.allergeni || '').split(/[|,;\s]+/).map(Number).filter(x => x >= 1 && x <= 14))].sort((a, b) => a - b);
    o.foto = (o.foto || '').replace(/[^\w-]/g, '');
    o.slug = slug(o.categoria);
    return o;
  }).filter(o => o.categoria && o.nome_it);
}

const ordina = rows => {
  const pos = s => { const i = ORDINE.indexOf(s); return i < 0 ? 100 : i; };
  const prima = {}; rows.forEach((r, i) => prima[r.slug] ??= i);
  return rows.slice().sort((a, b) => pos(a.slug) - pos(b.slug) || prima[a.slug] - prima[b.slug] || a.ordine - b.ordine);
};

const scarica = url => {
  const ac = 'AbortController' in window ? new AbortController() : null;
  const t = setTimeout(() => ac && ac.abort(), TIMEOUT);
  return fetch(url, { cache: 'no-store', signal: ac && ac.signal }).then(r => { if (!r.ok) throw new Error('http ' + r.status); return r.text(); }).finally(() => clearTimeout(t));
};
const valide = text => { const rows = parse(text); if (!rows.length) throw new Error('vuoto'); return rows; };
const ls = (k, v) => { try { return v === undefined ? JSON.parse(localStorage.getItem(k) || 'null') : localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };

const cache = {};
async function fetchCSV(tipo) {
  if (!LOCALE[tipo]) tipo = 'pranzo';
  if (cache[tipo]) return cache[tipo];
  return cache[tipo] = (async () => {
    let rows, fonte, copia = null;
    if (FOGLI[tipo]) {
      try {
        const text = await scarica(FOGLI[tipo]);
        rows = valide(text); fonte = 'fogli';
        ls('tp-menu-' + tipo, { t: Date.now(), csv: text });
      } catch (e) {
        const s = ls('tp-menu-' + tipo);
        if (!s || !s.csv) throw e;
        rows = valide(s.csv); fonte = 'copia'; copia = new Date(s.t);
      }
    } else { rows = valide(await scarica(LOCALE[tipo])); fonte = 'locale'; }
    const out = ordina(rows).filter(r => r.disponibile === 'si');
    out.fonte = fonte;
    out.esempio = fonte === 'esempio';
    out.copia = copia;
    return out;
  })().catch(e => { delete cache[tipo]; throw e; });
}

const testo = (it, campo, lang) => ((it && it[`${campo}_${lang || (TP.i18n && TP.i18n.lang) || 'it'}`]) || '').trim() || ((it && it[`${campo}_it`]) || '').trim();

const fmt = {};
const prezzo = (n, lang) => {
  const v = typeof n === 'number' ? n : parseFloat(String(n ?? '').replace(/[€\s]/g, '').replace(',', '.'));
  if (!isFinite(v)) { const r = String(n ?? '').trim(); return /^variabil/i.test(r) && TP.i18n ? TP.i18n.t('mp.prezzo_var', 0, r) : r; }
  const l = lang || (TP.i18n && TP.i18n.lang) || 'it';
  try { return (fmt[l] ||= new Intl.NumberFormat(l, { style: 'currency', currency: 'EUR' })).format(v); }
  catch (e) { return '€ ' + v.toFixed(2).replace('.', ','); }
};

const top = (rows, n = 4) => { const e = rows.filter(r => r.in_evidenza === 'si'); return (e.length ? e : rows.slice().sort((a, b) => a.ordine - b.ordine)).slice(0, n); };

TP.menu = { fetchCSV, parse, testo, prezzo, slug, top, ORDINE, FOGLI };
})();
