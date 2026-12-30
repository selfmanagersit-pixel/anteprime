(() => {
const TP = window.TP = window.TP || {};
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body;
const t = (k, fb) => (TP.i18n && TP.i18n.t(k, 0, fb)) || fb;

let lockY = 0, locked = false, sbloccato = () => {};
TP.scrollLock = on => {
  on = !!on;
  if (on === locked) return;
  locked = on;
  const s = body.style;
  if (on) { lockY = scrollY; Object.assign(s, { position: 'fixed', top: -lockY + 'px', left: '0', right: '0', width: '100%', overflow: 'hidden' }); }
  else { ['position', 'top', 'left', 'right', 'width', 'overflow'].forEach(k => s[k] = ''); scrollTo(0, lockY); sbloccato(); }
};

const sky = $('.hero__sky');
if (sky && matchMedia('(min-width:901px)').matches) for (let i = 0; i < 46; i++) {
  const s = document.createElement('i');
  s.className = 'star';
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 55}%;animation-delay:${-Math.random() * 4}s;transform:scale(${.5 + Math.random()})`;
  sky.appendChild(s);
}

const hd = $('.hd'), burger = $('.hd__burger'), mnav = $('#mnav');
const fuori = () => [$('main'), $('.ft'), $('.wapill'), $('.mbar'), $('.skip'), $('.hd__logo'), $('.hd__nav'), $('.hd__right .lang'), $('.hd__right .btn')].filter(Boolean);
const focusabili = () => [burger, ...$$('a[href],button', mnav)].filter(e => e.offsetParent !== null || e === burger);
const aperto = () => body.classList.contains('menu-open');
const burgerLabel = () => burger.setAttribute('aria-label', aperto() ? t('hd.menu_chiudi', 'Chiudi il menu') : t('hd.menu_apri', 'Apri il menu'));
const toggleMenu = (open, rientro = true) => {
  if (open === aperto()) return;
  body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  mnav.setAttribute('aria-hidden', !open);
  fuori().forEach(e => e.inert = open);
  TP.scrollLock(open);
  burgerLabel();
  pianifica();
  if (open) setTimeout(() => { const a = $('a', mnav); a && a.focus(); }, 50);
  else if (rientro) burger.focus();
};
burger.addEventListener('click', () => toggleMenu(!aperto()));
$$('a', mnav).filter(a => !a.closest('.lang')).forEach(a => a.addEventListener('click', () => toggleMenu(false, false)));
addEventListener('keydown', e => {
  if (!aperto()) return;
  if (e.key === 'Escape') { e.preventDefault(); toggleMenu(false); return; }
  if (e.key !== 'Tab') return;
  const f = focusabili(), i = f.indexOf(document.activeElement);
  e.preventDefault();
  f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
});
const largo = matchMedia('(min-width:901px)');
const suLargo = () => { if (largo.matches && aperto()) toggleMenu(false, false); };
largo.addEventListener ? largo.addEventListener('change', suLargo) : largo.addListener(suLargo);

const G = window.gsap && window.ScrollTrigger ? window.gsap : null;
const NOTTE = '#14204A';
const mtxt = $('.manifesto__txt');
const parole = () => { mtxt.innerHTML = mtxt.textContent.trim().split(/\s+/).map(w => `<span class="w">${w.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`)}</span>`).join(' '); return $$('.w', mtxt); };
let man = null;
const manifesto = () => {
  if (!G || !mtxt) return;
  if (man) { man.scrollTrigger && man.scrollTrigger.kill(); man.kill(); man = null; }
  const w = parole();
  if (RM) { G.set(w, { opacity: 1 }); return; }
  man = G.timeline({ onUpdate: pianifica, scrollTrigger: { trigger: '.manifesto', start: 'top top', end: 'bottom bottom', scrub: .6 } })
    .fromTo('.manifesto', { backgroundColor: NOTTE }, { backgroundColor: '#1D2C62', duration: .4, ease: 'none' }, 0)
    .fromTo('.manifesto__spot', { opacity: 0 }, { opacity: 1, duration: .1, ease: 'none' }, .04)
    .fromTo('.manifesto__spot', { scale: .3, xPercent: -60 }, { scale: 2.6, xPercent: 0, duration: .36, ease: 'power1.inOut' }, .04)
    .fromTo(w, { opacity: .15 }, { opacity: 1, duration: .06, stagger: .4 / w.length, ease: 'none' }, .14)
    .fromTo('.manifesto__firma', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .1, ease: 'none' }, .6)
    .to('.manifesto__spot', { opacity: .55, duration: .2, ease: 'none' }, .6)
    .set({}, {}, 1);
};

const finito = () => body.classList.remove('is-intro');
if (G) G.registerPlugin(ScrollTrigger);
const tardi = performance.now() > 2400;
if (!G || RM || tardi) finito();
else {
  body.classList.add('intro-run');
  G.timeline({ defaults: { ease: 'power3.out' }, onComplete: finito })
    .to('.lamp', { keyframes: [{ opacity: .7, duration: .12 }, { opacity: .25, duration: .1 }, { opacity: 1, duration: .23 }], ease: 'none' }, .15)
    .fromTo('.lamp', { scale: .4 }, { scale: 1, duration: .9, ease: 'elastic.out(1,.6)' }, .3)
    .to('.faro', { opacity: 1, duration: .8 }, .3)
    .fromTo('.beam__cone', { opacity: 0 }, { opacity: 1, duration: .8, ease: 'power2.out' }, .55)
    .to('.hero__txt .eyebrow', { opacity: 1, duration: .5 }, .5)
    .to('.h1 .ln>span', { y: 0, duration: .8, stagger: .12 }, .5)
    .to('.hero__claim, .lead', { opacity: 1, duration: .5 }, .85)
    .to('.hero__cta', { opacity: 1, duration: .35 }, .75)
    .to('.hd', { opacity: 1, duration: .5 }, .7)
    .set({}, {}, 1.8);
  G.to('.beam__cone', { scale: 1.35, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}
manifesto();

const hero = $('.hero'), pill = $('.wapill'), bar = $('.mbar');
let temi = [], nobar = [], heroFine = 0;
const misura = () => {
  if (locked) return;
  const y = scrollY, box = e => { const r = e.getBoundingClientRect(); return { e, top: r.top + y, bottom: r.bottom + y, h: r.height }; };
  temi = $$('[data-theme]').filter(s => s !== hd && !hd.contains(s) && !mnav.contains(s) && !s.closest('.gal__lb')).map(box);
  nobar = $$('[data-nobar]').map(box).filter(b => b.h);
  heroFine = hero ? box(hero).bottom : 0;
};
const tema = () => {
  const y = scrollY + hd.offsetHeight - 1;
  const sec = temi.find(s => s.top <= y && s.bottom > y), th = sec && sec.e.dataset.theme;
  let giorno = th === 'giorno';
  if (th === 'dyn') giorno = parseFloat(getComputedStyle(sec.e).backgroundColor.split(',')[1]) > 150;
  const ft = temi.find(s => s.e.classList.contains('ft'));
  const scuro = ft && ft.top - scrollY < innerHeight * .5;
  if (scuro) giorno = false;
  hd.classList.toggle('is-day', !!giorno);
  hd.classList.toggle('is-solid', scrollY > 80);
  if (scuro || (sec && sec.e.classList.contains('ft'))) hd.dataset.tone = 'abisso'; else hd.removeAttribute('data-tone');
};
let fuoriHero = false, ultimo = scrollY;
const pulsanti = () => {
  const y = scrollY, giu = y > ultimo + 2, su = y < ultimo - 2;
  ultimo = y;
  const fh = heroFine - y <= innerHeight * .75;
  if (fh && !fuoriHero) pill.classList.remove('is-mini');
  fuoriHero = fh;
  const blocco = aperto() || nobar.some(b => b.top - y < innerHeight * .8 && b.bottom - y > 0);
  const on = fuoriHero && !blocco;
  pill.classList.toggle('is-on', on);
  bar.classList.toggle('is-on', on);
  if (giu) pill.classList.add('is-mini');
  if (su) pill.classList.remove('is-mini');
};
let raf = 0;
function pianifica() {
  if (raf || locked) return;
  raf = requestAnimationFrame(() => { raf = 0; tema(); pulsanti(); });
}
const rimisura = () => { misura(); pianifica(); };
sbloccato = rimisura;
addEventListener('scroll', pianifica, { passive: true });
addEventListener('resize', rimisura, { passive: true });
addEventListener('load', rimisura);
if ('ResizeObserver' in window) new ResizeObserver(rimisura).observe(body);
if (G) ScrollTrigger.addEventListener('refresh', rimisura);
document.addEventListener('langchange', () => { burgerLabel(); manifesto(); G && ScrollTrigger.refresh(); rimisura(); });
rimisura();
})();
