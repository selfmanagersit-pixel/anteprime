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
const sc=()=>{const y=scrollY;hd.classList.toggle('solid',y>30);fab&&fab.classList.toggle('on',y>innerHeight*.7)};
addEventListener('scroll',sc,{passive:true});sc();R.style.setProperty('--navh',hd.offsetHeight+'px');
const jp=$$('.jump3 a');if(jp.length){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)jp.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});jp.forEach(a=>{const s=$(a.hash);s&&io.observe(s)})}
const pk=$('.peek');
if(pk&&fine){const pi=$$('img',pk);let x=0,y=0,cx=0,cy=0,raf;
  const loop=()=>{cx+=(x-cx)*.16;cy+=(y-cy)*.16;pk.style.transform=`translate(${cx+28}px,${cy-pk.offsetHeight/2}px) rotate(${(x-cx)*.03}deg)`;raf=requestAnimationFrame(loop)};
  $$('.rows[data-peek] a').forEach(a=>{a.addEventListener('mouseenter',()=>{pi.forEach(i=>i.classList.toggle('on',i.dataset.k===a.dataset.k));pk.classList.add('on');if(!raf)loop()});a.addEventListener('mouseleave',()=>pk.classList.remove('on'))});
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY},{passive:true});}
const ma=$('.mani');if(ma){ma.innerHTML=ma.innerHTML.replace(/(<em>)?([^\s<]+)(<\/em>)?/g,(m,a,w,b)=>`<span class="wd${a?' r':''}">${w}</span>`)}
const clk=$('.clock'),tm=$('#tm'),bar=$('.bar i');
const setT=p=>{const m=Math.round(48*60*(1-p)),h=Math.floor(m/60),mm=m%60;tm.innerHTML=String(h).padStart(2,'0')+'<i>:</i>'+String(mm).padStart(2,'0');bar.style.width=p*100+'%'};
if(!window.gsap||red){$$('.mani .wd,.steps2 li').forEach(w=>w.classList.add('on'));return}
gsap.registerPlugin(ScrollTrigger);
if(ma){const ws=$$('.wd',ma);ScrollTrigger.create({trigger:ma,start:'top 80%',end:'bottom 45%',scrub:true,onUpdate:s=>{const n=Math.round(s.progress*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<n))}})}
if(clk){ScrollTrigger.create({trigger:'.steps2',start:'top 60%',end:'bottom 70%',scrub:true,onUpdate:s=>setT(s.progress)});setT(0);
  $$('.steps2 li').forEach(li=>ScrollTrigger.create({trigger:li,start:'top 60%',end:'bottom 40%',toggleClass:'on'}))}
$$('.xl,.l').forEach(h=>{if(h.closest('.pgh'))return;gsap.from(h,{yPercent:30,autoAlpha:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%'}})});
$$('.fig.rv').forEach(f=>{gsap.fromTo(f,{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.3,ease:'expo.inOut',scrollTrigger:{trigger:f,start:'top 85%'}});const m=$('img,video',f);m&&gsap.fromTo(m,{scale:1.18},{scale:1,duration:1.6,ease:'expo.out',scrollTrigger:{trigger:f,start:'top 85%'}})});
$$('.rows,.spec,.cols3,.cols4,.zone2').forEach(g=>gsap.from(g.children,{y:40,autoAlpha:0,duration:.9,ease:'expo.out',stagger:.07,scrollTrigger:{trigger:g,start:'top 85%'}}));
$$('.svc .no').forEach(n=>gsap.from(n,{xPercent:-12,autoAlpha:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:n,start:'top 85%'}}));
})();
