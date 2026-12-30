(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const hd=$('.hd'),mega=$('.mega'),mb=$('.hd-mega'),bur=$('.hd-bur'),fab=$('.fab'),R=document.documentElement;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,red=matchMedia('(prefers-reduced-motion: reduce)').matches;
let t;const open=v=>{clearTimeout(t);hd.classList.toggle('mo',v);mega.classList.toggle('on',v);mb.setAttribute('aria-expanded',v)};
mb.addEventListener('click',()=>open(!hd.classList.contains('mo')));
if(fine)[mb,mega].forEach(e=>{e.addEventListener('mouseenter',()=>{clearTimeout(t);t=setTimeout(()=>open(true),90)});e.addEventListener('mouseleave',()=>{clearTimeout(t);t=setTimeout(()=>open(false),220)})});
const ims=$$('.mega-p img'),cap=$('.mega-p p');
$$('.mega [data-p]').forEach(a=>{const go=()=>{$$('.mega [data-p]').forEach(x=>x.classList.toggle('on',x===a));ims.forEach(i=>i.classList.toggle('on',i.dataset.k===a.dataset.p));cap.textContent=a.textContent.replace(/^\d+/,'')};a.addEventListener('mouseenter',go);a.addEventListener('focus',go)});
mega.addEventListener('click',e=>{if(e.target.closest('a'))open(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);if(hd.classList.contains('open'))bur.click()}});
bur.addEventListener('click',()=>{const o=hd.classList.toggle('open');bur.setAttribute('aria-expanded',o);bur.setAttribute('aria-label',document.documentElement.lang==='en'?(o?'Close the menu':'Open the menu'):(o?'Chiudi il menu':'Apri il menu'));document.body.style.overflow=o?'hidden':''});
$$('.mob a').forEach(a=>a.addEventListener('click',()=>{hd.classList.remove('open');bur.setAttribute('aria-expanded',false);document.body.style.overflow=''}));
let ly=scrollY,ft,blk=0;const vis=new Set();const fio=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));blk=vis.size;fabUp()},{rootMargin:'0px 0px -40px 0px'});$$('.ft2,.s.rd,.req,.hero3d,.hd.open').forEach(e=>fio.observe(e));
const TX='p,h1,h2,h3,h4,li,a,b,span,dt,dd,button,label,input,figcaption,blockquote,small,em,strong,svg,use,i,.wm,.lnk,.lk,.btn,.tm';
const covers=()=>{const l=fab.offsetLeft,t=fab.offsetTop,w=fab.offsetWidth,h=fab.offsetHeight;for(const [x,y] of [[l-4,t+h/2],[l+w/2,t-4],[l+w/2,t+h/2],[l+4,t+4],[l+w-4,t+h-4],[l+4,t+h-4]]){const e=document.elementFromPoint(x,y);if(!e||e===fab||fab.contains(e))continue;if(e.closest(TX))return true;if(e.tagName==='IMG'&&e.getBoundingClientRect().width<220)return true}return false};
const fabUp=(show)=>{if(!fab)return;if(blk||scrollY<innerHeight*.7||covers())fab.classList.remove('on');else if(show)fab.classList.add('on')};
const sc=()=>{const y=scrollY,dn=y>ly+3,up=y<ly-3;hd.classList.toggle('solid',y>30);if(fab){if(dn)fab.classList.remove('on');else if(up)fabUp(true);clearTimeout(ft);ft=setTimeout(()=>fabUp(true),900);fabUp(false)}ly=y};
addEventListener('scroll',sc,{passive:true});sc();R.style.setProperty('--navh',hd.offsetHeight+'px');
const jp=$$('.jump3 a');if(jp.length){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)jp.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});jp.forEach(a=>{const s=$(a.hash);s&&io.observe(s)})}
const pk=$('.peek');
if(pk&&fine){const pi=$$('img',pk);let x=0,y=0,cx=0,cy=0,raf;
  const loop=()=>{cx+=(x-cx)*.16;cy+=(y-cy)*.16;pk.style.transform=`translate(${cx+28}px,${cy-pk.offsetHeight/2}px) rotate(${(x-cx)*.03}deg)`;raf=requestAnimationFrame(loop)};
  $$('.rows[data-peek] a').forEach(a=>{a.addEventListener('mouseenter',()=>{pi.forEach(i=>i.classList.toggle('on',i.dataset.k===a.dataset.k));pk.classList.add('on');if(!raf)loop()});a.addEventListener('mouseleave',()=>pk.classList.remove('on'))});
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY},{passive:true});}
const ma=$('.mani');if(ma){ma.innerHTML=ma.innerHTML.replace(/(<em>)?([^\s<]+)(<\/em>)?/g,(m,a,w,b)=>`<span class="wd${a?' r':''}">${w}</span>`)}
if(!window.gsap||red){$$('.mani .wd,.steps2 li').forEach(w=>w.classList.add('on'));return}
gsap.registerPlugin(ScrollTrigger);
if(ma){const ws=$$('.wd',ma);ScrollTrigger.create({trigger:ma,start:'top 85%',end:'top 35%',scrub:true,onUpdate:s=>{const n=Math.round(s.progress*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<n))}})}
if($('.clock')){$$('.steps2 li').forEach(li=>ScrollTrigger.create({trigger:li,start:'top 60%',end:'bottom 40%',toggleClass:'on'}))}
$$('.xl,.l').forEach(h=>{if(h.closest('.pgh'))return;gsap.from(h,{yPercent:14,autoAlpha:0,duration:.55,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 92%'}})});
$$('.fig.rv').forEach(f=>{gsap.fromTo(f,{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:.7,ease:'power3.out',scrollTrigger:{trigger:f,start:'top 90%'}});const m=$('img,video',f);m&&gsap.fromTo(m,{scale:1.08},{scale:1,duration:.8,ease:'power3.out',scrollTrigger:{trigger:f,start:'top 90%'}})});
$$('.rows,.spec,.cols3,.cols4,.zone2').forEach(g=>gsap.from(g.children,{y:18,autoAlpha:0,duration:.45,ease:'power3.out',stagger:.035,scrollTrigger:{trigger:g,start:'top 92%'}}));
$$('.svc .no').forEach(n=>gsap.from(n,{xPercent:-6,autoAlpha:0,duration:.55,ease:'power3.out',scrollTrigger:{trigger:n,start:'top 92%'}}));
})();
