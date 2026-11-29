(() => {
const TP = window.TP = window.TP || {};
const CFG = TP.CFG = {
  wa: '393513255673',
  tel: '+393513255673',
  cambio: 17,
  servizi: { pranzo: ['12:00', '15:00'], cena: ['19:00', '23:00'] },
  giorni: [1, 2, 3, 4, 5, 6, 7],
  maps: 'https://maps.google.com/?q=Via+Eroi+del+Mare+49+Torre+Canne'
};
const MSG = {
  wa: 'Ciao Gianni, vorrei prenotare un tavolo per __ persone, il giorno __ alle ore __.',
  asporto: 'Ciao Gianni, vorrei ordinare da asporto…'
};
const GG = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const min = s => { const [h, m] = s.split(':'); return h * 60 + +m; };
const lista = () => Object.entries(CFG.servizi).map(([k, v]) => ({ k, a: min(v[0]), c: min(v[1]), ha: v[0], hc: v[1] })).sort((x, y) => x.a - y.a);

const orari = TP.orari = {
  finta: null,
  ora() {
    if (orari.finta) return { ...orari.finta };
    const p = {};
    fmt.formatToParts(new Date()).forEach(x => p[x.type] = x.value);
    return { g: GG.indexOf(p.weekday) + 1, min: (+p.hour % 24) * 60 + +p.minute };
  },
  pasto() { return orari.ora().min < CFG.cambio * 60 ? 'pranzo' : 'cena'; },
  stato() {
    const { g, min: m } = orari.ora(), sv = lista(), apre = d => CFG.giorni.includes(d);
    const out = { aperto: false, servizio: null, chiude: null, riapre: null, riapreG: null, giorno: g };
    if (apre(g)) {
      const on = sv.find(s => m >= s.a && m < s.c);
      if (on) return Object.assign(out, { aperto: true, servizio: on.k, chiude: on.hc });
      const dopo = sv.find(s => s.a > m);
      if (dopo) return Object.assign(out, { riapre: dopo.ha, riapreG: g });
    }
    for (let i = 1; i <= 7; i++) {
      const d = (g - 1 + i) % 7 + 1;
      if (apre(d) && sv.length) return Object.assign(out, { riapre: sv[0].ha, riapreG: d });
    }
    return out;
  },
  testo(tipo) {
    const k = tipo === 'asporto' ? 'wa.asporto' : 'wa.prenota', v = TP.i18n?.t ? TP.i18n.t(k) : '';
    return v && v !== k ? v : MSG[tipo] || MSG.wa;
  },
  link(tipo) { return `https://wa.me/${CFG.wa}?text=${encodeURIComponent(orari.testo(tipo))}`; },
  collega(root = document) {
    const ext = (a, h) => { a.href = h; a.target = '_blank'; a.rel = 'noopener'; };
    root.querySelectorAll('.js-wa').forEach(a => ext(a, orari.link('wa')));
    root.querySelectorAll('.js-wa-asporto').forEach(a => ext(a, orari.link('asporto')));
    root.querySelectorAll('.js-tel').forEach(a => a.href = `tel:${CFG.tel}`);
    root.querySelectorAll('.js-maps').forEach(a => ext(a, CFG.maps));
  }
};
const minuto = () => {
  document.dispatchEvent(new CustomEvent('tp:minuto', { detail: { pasto: orari.pasto(), stato: orari.stato() } }));
  setTimeout(minuto, 60000 - Date.now() % 60000 + 50);
};
setTimeout(minuto, 60000 - Date.now() % 60000 + 50);
document.addEventListener('langchange', () => setTimeout(() => orari.collega(), 0));
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => orari.collega());
else orari.collega();
})();
