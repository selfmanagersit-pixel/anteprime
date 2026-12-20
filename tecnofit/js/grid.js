(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const hd=$('.hd'),mega=$('.mega'),mb=$('.hd-mega'),bur=$('.hd-bur'),fab=$('.fab'),R=document.documentElement;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
let t;const open=v=>{clearTimeout(t);hd.classList.toggle('mo',v);mega.classList.toggle('on',v);mb.setAttribute('aria-expanded',v)};
if(mb){
  mb.addEventListener('click',()=>open(!hd.classList.contains('mo')));
  if(fine){[mb,mega].forEach(e=>{e.addEventListener('mouseenter',()=>{clearTimeout(t);t=setTimeout(()=>open(true),90)});e.addEventListener('mouseleave',()=>{clearTimeout(t);t=setTimeout(()=>open(false),220)})})}
  const ims=$$('.mega-p img'),cap=$('.mega-p p');
  $$('.mega [data-p]').forEach(a=>{const go=()=>{$$('.mega [data-p]').forEach(x=>x.classList.toggle('on',x===a));ims.forEach(i=>i.classList.toggle('on',i.dataset.k===a.dataset.p));cap.textContent=a.dataset.t||a.textContent.replace(/^\d+/,'')};a.addEventListener('mouseenter',go);a.addEventListener('focus',go)});
  mega.addEventListener('click',e=>{if(e.target.closest('a'))open(false)});
}
addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);if(hd.classList.contains('open'))bur.click()}});
bur.addEventListener('click',()=>{const o=hd.classList.toggle('open');bur.setAttribute('aria-expanded',o);bur.setAttribute('aria-label',o?'Chiudi il menu':'Apri il menu');document.body.style.overflow=o?'hidden':''});
$$('.mob a').forEach(a=>a.addEventListener('click',()=>{hd.classList.remove('open');bur.setAttribute('aria-expanded',false);document.body.style.overflow=''}));
const sc=()=>{const y=scrollY;hd.classList.toggle('solid',y>30);fab&&fab.classList.toggle('on',y>innerHeight*.7)};
addEventListener('scroll',sc,{passive:true});sc();
R.style.setProperty('--navh',hd.offsetHeight+'px');
$$('.tg').forEach((g,i)=>{$$(':scope>.k',g).forEach((k,j)=>{if(!k.hasAttribute('data-n')&&!k.classList.contains('clear'))k.dataset.n=String.fromCharCode(65+i%26)+'·'+String(j+1).padStart(2,'0')})});
if(fine)$$('.tg').forEach(g=>{const h=document.createElement('i');h.className='hover-tile';g.prepend(h);
  g.addEventListener('mousemove',e=>{const r=g.getBoundingClientRect(),cs=getComputedStyle(g),n=+cs.getPropertyValue('--n')||12,gp=parseFloat(cs.columnGap)||5,c=(r.width-(n-1)*gp)/n,s=c+gp;
    const x=Math.min(n-1,Math.floor((e.clientX-r.left)/s)),y=Math.floor((e.clientY-r.top)/s);h.style.width=h.style.height=c+'px';h.style.transform=`translate(${x*s}px,${y*s}px)`})});
const jp=$$('.jump2 a');if(jp.length){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)jp.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});jp.forEach(a=>{const s=$(a.hash);s&&io.observe(s)})}
if(!window.gsap||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
gsap.registerPlugin(ScrollTrigger);
$$('.tg').forEach(g=>{const ks=$$(':scope>.k',g);if(!ks.length)return;
  gsap.set(ks,{autoAlpha:0});
  ScrollTrigger.create({trigger:g,start:'top 82%',once:true,onEnter:()=>{
    const o=ks.map(k=>({k,d:k.offsetTop+k.offsetLeft*.8})).sort((a,b)=>a.d-b.d).map(x=>x.k);
    gsap.fromTo(o,{autoAlpha:0,y:-46,rotationX:62,scale:1.07,transformPerspective:1100,transformOrigin:'50% 0%'},{autoAlpha:1,y:0,rotationX:0,scale:1,duration:.95,ease:'back.out(1.5)',stagger:{each:.07,ease:'power1.in'},clearProps:'transform'});
    $$('[data-to]',g).forEach(b=>{const v={n:0},to=+b.dataset.to,dec=b.dataset.dec|0;gsap.to(v,{n:to,duration:1.6,delay:.3,ease:'expo.out',onUpdate:()=>b.firstChild.nodeValue=v.n.toFixed(dec).replace('.',',')})})}})});
$$('.k.pic>img').forEach(i=>{if(i.closest('.mega,a'))return;gsap.fromTo(i,{yPercent:-4,scale:1.1},{yPercent:4,scale:1.1,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top bottom',end:'bottom top',scrub:true}})});
})();
