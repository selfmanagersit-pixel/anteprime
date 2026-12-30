(()=>{
const EN=document.documentElement.lang==='en',B=EN?'../':'',WT={"Studio con pavimento in gomma": "Studio with rubber flooring", "Studio personal": "Personal training studio", "Allestimento in corso, posa del pavimento": "Fit-out in progress, laying the floor", "Macchina isotonica con imbottiture rosse": "Strength machine with red padding", "Vasca idromassaggio in un centro benessere": "Whirlpool tub in a wellness centre", "Progetto 3D della disposizione delle macchine": "3D layout plan of the machines", "Pista in erba sintetica per il funzionale": "Artificial turf track for functional training", "Sala pilates con reformer": "Pilates room with reformers", "Stazione cavi Diamond": "Diamond cable station", "Consegna delle attrezzature": "Equipment delivery", "Macchina a carico libero": "Plate-loaded machine", "Area sacchi da boxe": "Boxing bag area", "Sala pesi completata": "Finished weight room", "Tapis roulant": "Treadmills", "Progetto della sala pesi": "Weight room plan", "Struttura per allenamento funzionale": "Functional training rig", "Area cardio": "Cardio area", "Functional trainer": "Functional trainer", "Isotonica in una palestra": "Strength machine in a gym", "Multistazione": "Multi-station", "Attrezzature in arrivo dal fornitore": "Equipment arriving from the supplier", "Rack per home gym": "Home gym rack", "Macchina Diamond": "Diamond machine", "Pressa a carico libero": "Plate-loaded press", "Capannone con pavimento posato": "Warehouse with the floor laid", "Macchina isotonica rossa": "Red strength machine", "Multistazione con cavi": "Cable multi-station", "Isotonica Diamond": "Diamond strength machine", "Palestra con parete grafica": "Gym with a graphic wall", "Rematore a carico libero": "Plate-loaded row", "Lat machine Diamond": "Diamond lat machine", "Macchina a leve su parquet": "Lever machine on parquet", "Sala pilates": "Pilates room", "Tapis roulant nella sala pesi": "Treadmill in the weight room", "Palestra in allestimento": "Gym being fitted out", "Home gym con rack multifunzione": "Home gym with multi-function rack", "Chest press Diamond": "Diamond chest press", "Sala attrezzi": "Equipment room", "Pavimento in gomma posato": "Rubber floor laid", "Leg extension Diamond": "Diamond leg extension", "Sala pesi": "Weight room", "Home gym montata in casa": "Home gym installed at home", "Palestra con soffitto in legno": "Gym with a wooden ceiling", "Pavimento in un capannone": "Floor in a warehouse", "Leg extension": "Leg extension", "Palestra completata": "Finished gym", "Tapis roulant in casa": "Treadmill at home", "Sala con pavimento finito": "Room with the finished floor", "Posa delle piastrelle in gomma": "Laying rubber tiles", "Capannone prima della posa": "Warehouse before the floor was laid"},tr=a=>EN&&WT[a]||a;
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const W=[['n/39','pav','Studio con pavimento in gomma','w'],['n/38','pal','Studio personal',''],['n/1','pal','Allestimento in corso, posa del pavimento','w'],['n/26','att','Macchina isotonica con imbottiture rosse',''],['n/9','well','Vasca idromassaggio in un centro benessere',''],['n/14','prog','Progetto 3D della disposizione delle macchine','w'],['n/2','pav','Pista in erba sintetica per il funzionale',''],['n/5','pal','Sala pilates con reformer',''],['n/29','att','Stazione cavi Diamond',''],['n/25','pal','Consegna delle attrezzature','w'],['n/20','att','Macchina a carico libero',''],['n/0','pal','Area sacchi da boxe',''],['n/23','pal','Sala pesi completata',''],['n/10','att','Tapis roulant',''],['n/13','prog','Progetto della sala pesi',''],['n/4','pal','Struttura per allenamento funzionale',''],['n/11','pal','Area cardio','w'],['n/31','att','Functional trainer',''],['n/32','att','Isotonica in una palestra',''],['n/16','att','Multistazione',''],['n/24','pal','Attrezzature in arrivo dal fornitore',''],['n/19','home','Rack per home gym',''],['n/33','att','Macchina Diamond',''],['n/21','att','Pressa a carico libero',''],['n/15','pav','Capannone con pavimento posato',''],['n/30','att','Macchina isotonica rossa',''],['n/27','att','Multistazione con cavi',''],['n/35','att','Isotonica Diamond',''],['n/17','pal','Palestra con parete grafica',''],['n/22','att','Rematore a carico libero',''],['n/34','att','Lat machine Diamond',''],['n/8','att','Macchina a leve su parquet',''],['n/7','pal','Sala pilates','w'],['n/18','att','Tapis roulant nella sala pesi',''],[9,'pal','Palestra in allestimento','w'],[19,'home','Home gym con rack multifunzione',''],[15,'att','Chest press Diamond',''],[12,'pal','Sala attrezzi',''],[3,'pav','Pavimento in gomma posato','w'],[5,'att','Leg extension Diamond',''],[7,'pal','Sala pilates con reformer','w'],[13,'pal','Sala pesi',''],[14,'att','Macchina Diamond',''],[20,'home','Home gym montata in casa',''],[11,'pal','Palestra con soffitto in legno',''],[17,'pav','Pavimento in un capannone','w'],[1,'att','Tapis roulant','w'],[18,'att','Leg extension',''],[10,'pal','Palestra completata',''],[8,'att','Functional trainer',''],[6,'home','Tapis roulant in casa',''],[4,'pav','Sala con pavimento finito','w'],[2,'pav','Posa delle piastrelle in gomma','w'],[16,'pav','Capannone prima della posa','w']];
const g=$('#grid');
if(g){const L=+g.dataset.limit||W.length;g.innerHTML=W.slice(0,L).map(([n,c,a,s])=>(a=tr(a),`<figure class="tile ${s}" data-c="${c}" tabindex="0" role="button" aria-label="${EN?'Enlarge':'Ingrandisci'}: ${a}"><img src="${B}assets/img/${n}.jpg" srcset="${B}assets/img/${String(n).replace(/^(n\/)?/,(x)=>x+'m/')}.jpg 800w, ${B}assets/img/${n}.jpg 1400w" sizes="(max-width: 900px) 50vw, 25vw" alt="${a}" loading="lazy"><span>${a}</span></figure>`)).join('')}
$$('.chips button').forEach(b=>b.addEventListener('click',()=>{
  $$('.chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const f=b.dataset.f;$$('.tile').forEach(t=>t.classList.toggle('out',f!=='*'&&t.dataset.c!==f));
  window.ScrollTrigger&&ScrollTrigger.refresh();
}));
const lb=$('#lb');
if(lb&&g){let cur=0;const li=$('img',lb),cap=$('p',lb),vis=()=>$$('.tile',g).filter(t=>!t.classList.contains('out'));
  const show=(i,d=0)=>{const v=vis();cur=(i+v.length)%v.length;const im=$('img',v[cur]);li.src=im.src;li.alt=im.alt;cap.innerHTML=`<b>${cur+1} / ${v.length}</b> ${im.alt}`;if(d&&li.animate)li.animate([{opacity:0,transform:`translateX(${d*40}px)`},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.16,1,.3,1)'})};
  const open=t=>{show(vis().indexOf(t));lb.showModal();document.body.style.overflow='hidden'};
  g.addEventListener('click',e=>{const t=e.target.closest('.tile');t&&open(t)});
  g.addEventListener('keydown',e=>{const t=e.target.closest('.tile');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(t)}});
  $('.lb-p',lb).addEventListener('click',()=>show(cur-1,-1));$('.lb-n',lb).addEventListener('click',()=>show(cur+1,1));
  lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(cur-1,-1)}if(e.key==='ArrowRight'){e.preventDefault();show(cur+1,1)}});
  let acc=0,lock=0;addEventListener('wheel',e=>{if(!lb.open)return;e.preventDefault();const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;const n=performance.now();if(n<lock)return;acc+=d;if(Math.abs(acc)>40){acc>0?show(cur+1,1):show(cur-1,-1);acc=0;lock=n+450}},{passive:false});
  let x0=null,y0=0;document.addEventListener('touchstart',e=>{if(!lb.open)return;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  document.addEventListener('touchend',e=>{if(!lb.open||x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))dx<0?show(cur+1,1):show(cur-1,-1);x0=null},{passive:true});
  lb.addEventListener('close',()=>{document.body.style.overflow=''});
    $('.lb-x',lb).addEventListener('click',()=>lb.close());lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});}
const RMB=matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('.ba').forEach(ba=>{const r=$('input',ba),set=v=>ba.style.setProperty('--p',v+'%');let touched=false;r.addEventListener('input',()=>{touched=true;set(r.value)});set(50);
  const sweep=()=>{if(RMB)return;const t0=performance.now()+300;const step=t=>{if(touched)return;const k=Math.min(1,Math.max(0,(t-t0)/2200)),v=k<.45?50+40*Math.sin(k/.45*Math.PI/2):k<.8?90-75*((k-.45)/.35):15+35*((k-.8)/.2);set(v.toFixed(1));r.value=v;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();sweep()}},{threshold:.6});io.observe(ba)});
const msg=$('#msg');
if(msg){const st={m:'',p:''},city=$('#city'),br=$('#brand'),send=$('#send');
  const draw=()=>{const c=city.value.trim(),bm=br?br.value.trim():'',L=EN?['Hi Antonio, I need assistance.',st.m&&'Machine: '+st.m,bm&&'Make and model: '+bm,st.p&&'Request: '+st.p,c&&'Location: '+c,"I'm sending a photo below."]:['Ciao Antonio, ho bisogno di assistenza.',st.m&&'Macchina: '+st.m,bm&&'Marca e modello: '+bm,st.p&&'Richiesta: '+st.p,c&&'Zona: '+c,'Ti mando una foto qui sotto.'];const t=L.filter(Boolean).join('\n');msg.textContent=t;send.href='https://wa.me/393760809432?text='+encodeURIComponent(t)};
  $$('.opts').forEach(o=>o.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';$$('button',o).forEach(x=>x.setAttribute('aria-pressed',x===b&&on));st[o.dataset.k]=on?b.textContent:'';draw()}));
  city.addEventListener('input',draw);br&&br.addEventListener('input',draw);draw();}
$$('.card').forEach((c,i)=>c.style.setProperty('--i',i));
const items=$$('.svc-list li'),imgs=$$('.svc-frame [data-k]');
const setSvc=k=>{items.forEach(l=>l.classList.toggle('on',l.dataset.k==k));imgs.forEach(i=>i.classList.toggle('on',i.dataset.k==k))};
items.forEach(l=>l.addEventListener('mouseenter',()=>setSvc(l.dataset.k)));
const pk=$('.idx-peek');
if(pk&&matchMedia('(hover:hover) and (pointer:fine)').matches){const im=$('img',pk);let tx=0,ty=0,cx=0,cy=0,on=false;
  $$('.idx-list a').forEach(a=>{a.addEventListener('mouseenter',()=>{const n=a.dataset.img;pk.classList.toggle('spa',!n);if(n)im.src='assets/img/m/'+n+'.jpg';pk.classList.add('on');on=true});a.addEventListener('mouseleave',()=>{pk.classList.remove('on');on=false})});
  $('.idx').addEventListener('mousemove',e=>{const r=$('.idx').getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top});
  (function f(){cx+=(tx-cx)*.14;cy+=(ty-cy)*.14;pk.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%) rotate(${(tx-cx)*.04}deg)`;requestAnimationFrame(f)})();}
$$('.acc-list li').forEach(li=>{const go=()=>{if(innerWidth<901)return;$$('.acc-list li').forEach(x=>x.classList.toggle('on',x===li))};li.addEventListener('mouseenter',go);li.querySelector('a').addEventListener('focus',go)});
const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()}),{rootMargin:'200px'});
$$('video[data-src]').forEach(v=>vo.observe(v));
const lit=()=>$$('.regs li').forEach(l=>l.classList.add('lit'));
if(!window.gsap){lit();return}
gsap.registerPlugin(ScrollTrigger);
const mm=gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)',()=>{
  const tl=gsap.timeline({defaults:{ease:'expo.out',duration:1.2}});
  const ln=$$('.ln>span'),fx=$$('.hero-txt .lead,.row,.trust,.ph .lead');if(ln.length)tl.from(ln,{yPercent:110,stagger:.09});if(fx.length)tl.from(fx,{y:24,autoAlpha:0,stagger:.08,duration:.9},'-=.8');tl.from('.hd',{y:-30,autoAlpha:0,duration:.8,clearProps:'transform,opacity,visibility'},.2);
  $$('.hero-media,.ph-media').forEach(m=>tl.from(m,{clipPath:'polygon(0 100%,100% 100%,100% 100%,0 100%)',duration:1.4,ease:'expo.inOut'},.1));
  if($('.hero'))gsap.to('.hero-media video',{yPercent:8,scale:1.06,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  const c=$('.count');if(c){const o={v:0};c.textContent='0';ScrollTrigger.create({trigger:'.band',start:'top 80%',once:true,onEnter:()=>gsap.to(o,{v:48,duration:1.6,ease:'expo.out',onUpdate:()=>c.textContent=Math.round(o.v)})});gsap.from('.band-t',{x:40,autoAlpha:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:'.band',start:'top 70%'}})}
  $$('main h2').filter(h=>!h.closest('.story,.k')&&!h.matches('.l,.xl')).forEach(h=>gsap.from(h,{y:16,autoAlpha:0,duration:.5,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 92%'}}));
  ScrollTrigger.batch('.tile',{start:'top 92%',onEnter:b=>gsap.from(b,{clipPath:'polygon(0 0,100% 0,100% 0,0 0)',duration:.5,ease:'power3.out',stagger:.03,clearProps:'clipPath'})});
  $$('.srow figure').forEach(f=>{gsap.from(f,{clipPath:'polygon(0 0,100% 0,100% 0,0 0)',duration:1.3,ease:'expo.inOut',scrollTrigger:{trigger:f,start:'top 80%'}});gsap.fromTo($('img',f),{yPercent:-6},{yPercent:0,ease:'none',scrollTrigger:{trigger:f,start:'top bottom',end:'bottom top',scrub:true}})});
  gsap.utils.toArray('.par-logos,.brands article,.contr li,.vals li,.contacts dl>div,.dia-ph img').forEach(el=>gsap.from(el,{y:40,autoAlpha:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
  $$('.card img').forEach(i=>gsap.fromTo(i,{scale:1.15},{scale:1,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top bottom',end:'top 20%',scrub:true}}));
  $$('.steps').forEach(s=>gsap.from($$('li',s),{y:12,autoAlpha:0,stagger:.04,duration:.45,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 92%'}}));
});
mm.add('(prefers-reduced-motion: reduce)',lit);
mm.add('(min-width: 901px)',()=>{
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$$('.regs').forEach(r=>$$('li',r).forEach((li,i)=>ScrollTrigger.create({trigger:r,start:`top ${80-i*12}%`,onEnter:()=>li.classList.add('lit'),onLeaveBack:()=>li.classList.remove('lit')})));
  items.forEach(l=>ScrollTrigger.create({trigger:l,start:'top 55%',end:'bottom 55%',onToggle:s=>s.isActive&&setSvc(l.dataset.k)}));
  const tr=$('.track');if(tr){const d=()=>tr.scrollWidth-innerWidth;
    gsap.to(tr,{x:()=>-d(),ease:'none',scrollTrigger:{trigger:'.sect',start:'top top',end:()=>'+='+d(),pin:true,scrub:.8,invalidateOnRefresh:true}});
    $$('.panel img').forEach(i=>gsap.to(i,{xPercent:-6,ease:'none',scrollTrigger:{trigger:'.sect',start:'top top',end:()=>'+='+d(),scrub:true}}));}
});
mm.add('(max-width: 900px)',lit);
})();
