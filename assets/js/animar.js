// Tarjetas con GSAP (entrada y hover) e iconos con Lottie (play, pausa y ecualizador).
{
// Oyentes de esta pagina: se sueltan solos al pasar a otra (pasar.js)
const oye=(q,n,f,o)=>q.addEventListener(n,f,{...o,signal:(window.TGvida??=new AbortController).signal}),addEventListener=(n,f,o)=>oye(window,n,f,o);
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- Lottie: el triangulo se parte en dos barras; el ecualizador sube y baja ----
if(window.lottie){
 const fijo=k=>({a:0,k}),capa=(ind,shapes,op)=>({ddd:0,ind,ty:4,nm:'c'+ind,sr:1,ks:{o:fijo(100),r:fijo(0),p:fijo([24,24,0]),a:fijo([24,24,0]),s:fijo([100,100,100])},ao:0,shapes,ip:0,op,st:0,bm:0});
 const fin={ty:'tr',p:fijo([0,0]),a:fijo([0,0]),s:fijo([100,100]),r:fijo(0),o:fijo(100)},tinta={ty:'fl',c:fijo([1,1,1,1]),o:fijo(100),r:1},base=(op,layers)=>({v:'5.7.0',fr:60,ip:0,op,w:48,h:48,nm:'tg',ddd:0,assets:[],layers});
 const forma=v=>({c:true,v,i:v.map(()=>[0,0]),o:v.map(()=>[0,0])}),suave={i:{x:.2,y:1},o:{x:.6,y:0}};
 const morf=(a,b)=>({ty:'gr',it:[{ty:'sh',ks:{a:1,k:[{t:0,s:[forma(a)],...suave},{t:20,s:[forma(b)]}]}},tinta,fin]});
 const icono=()=>base(21,[capa(1,[morf([[15,11],[26,17.5],[26,30.5],[15,37]],[[14,12],[21,12],[21,36],[14,36]]),morf([[25.8,17.4],[37,24],[37,24],[25.8,30.6]],[[27,12],[34,12],[34,36],[27,36]])],21)]);
 const barras=()=>base(60,[0,1,2,3,4].map(i=>{const x=8+i*8,h=[[30,95,45,30],[80,25,100,80],[45,100,30,45],[95,40,75,95],[25,70,35,25]][i];const c=capa(i+1,[{ty:'gr',it:[{ty:'rc',d:1,s:fijo([4,36]),p:fijo([0,-18]),r:fijo(2)},tinta,fin]}],60);
  c.ks.p=fijo([x,42,0]);c.ks.a=fijo([0,0,0]);c.ks.s={a:1,k:h.map((v,j)=>({t:j*20,s:[100,v,100],i:{x:[.4,.4,.4],y:[1,1,1]},o:{x:[.6,.6,.6],y:[0,0,0]}}))};return c}));
 const hacer=(e,datos,loop)=>{e.replaceChildren();return e.anim=lottie.loadAnimation({container:e,renderer:'svg',loop,autoplay:false,animationData:JSON.parse(JSON.stringify(datos))})};
 document.documentElement.classList.add('con-lottie');
 const mirar=()=>{
  document.querySelectorAll('[data-a] .play,.sonido .ico,.cola .ico').forEach(e=>{const v=!!e.closest('.sonando,.sonido.on,.cola.on');e.anim||(hacer(e,icono(),false).goToAndStop(0,true),e.era=false);if(v!=e.era){e.era=v;if(quieto)e.anim.goToAndStop(v?20:0,true);else{e.anim.setDirection(v?1:-1);e.anim.play()}}});
  document.querySelectorAll('.ecu').forEach(e=>{const v=!!e.closest('.sonando,.sonido.on');e.anim||hacer(e,barras(),true).goToAndStop(0,true);v&&!quieto?e.anim.play():e.anim.pause()})};
 addEventListener('tg-sonido',mirar);mirar();
}
// ---- GSAP ----
if(window.gsap&&window.ScrollTrigger&&!quieto){
 gsap.registerPlugin(ScrollTrigger);gsap.ticker.lagSmoothing(300,120);
 window.TGctx=gsap.context(()=>{
 const TODAS='.gig,.set,.disco,.pista,.trio a',FOTO='.ft,.cara:not(.tapa)',dentro=c=>c.querySelectorAll('.tx>*,.q>*,.act,.pista>div>*,.d>*,.disco>.s,.disco>.oi,.trio a>h3,.trio a>p');
 const lista=gsap.utils.toArray(TODAS);
 lista.forEach(c=>{c.classList.add('ve','fin');c.lista=false});if(lista.length)gsap.set(lista,{autoAlpha:0});
 // Entrada: la tarjeta se levanta, la foto se asienta y los textos suben uno por uno
 ScrollTrigger.batch(lista,{start:'top 90%',once:true,onEnter:cs=>cs.forEach((c,i)=>{
  const tl=gsap.timeline({delay:i*.1,onComplete:()=>{gsap.set([c,...dentro(c)],{clearProps:'transform,opacity,visibility'});c.lista=true}});
  tl.fromTo(c,{autoAlpha:0,y:90,rotationX:-22,transformPerspective:1000,transformOrigin:'50% 100%'},{autoAlpha:1,y:0,rotationX:0,duration:1.1,ease:'expo.out'},0);
  const f=c.querySelector('.ft,.cara');if(f)tl.fromTo(f,{'--z':1.35},{'--z':1,duration:1.5,ease:'expo.out'},0);
  const t=dentro(c);if(t.length)tl.from(t,{y:26,opacity:0,duration:.8,ease:'power3.out',stagger:.07},.22);
  const p=c.querySelector('.play');if(p)tl.from(p.closest('.tapa')?p:p.firstElementChild||p,{scale:0,duration:.7,ease:'back.out(2.2)',clearProps:'transform'},.45)})});
 document.readyState=='complete'?setTimeout(()=>ScrollTrigger.refresh(),400):addEventListener('load',()=>ScrollTrigger.refresh());document.fonts?.ready.then(()=>ScrollTrigger.refresh());
 // Las cabezas del afiche bajan mas lento que las tarjetas
 document.querySelectorAll('.cabezas').forEach(e=>gsap.fromTo(e,{'--sy':'-24px'},{'--sy':'54px',ease:'none',scrollTrigger:{trigger:e.parentNode,start:'top bottom',end:'bottom top',scrub:.8}}));
 // Contacto: el vinilo gira solo y se acelera con el scroll
 const gira=document.querySelector('.aro .gira');
 if(gira){const sec=gira.closest('.llamado'),vuelta=gsap.to(gira,{rotation:360,svgOrigin:'500 500',duration:38,ease:'none',repeat:-1,paused:true}),vel=gsap.quickTo(vuelta,'timeScale',{duration:.9,ease:'power2.out'});
  ScrollTrigger.create({trigger:sec,start:'top bottom',end:'bottom top',onToggle:s=>vuelta.paused(!s.isActive),onUpdate:s=>{const v=s.getVelocity()/260;vel(Math.max(-9,Math.min(9,v))||1);clearTimeout(gira.t);gira.t=setTimeout(()=>vel(1),130)}});
  gsap.fromTo('.aro svg',{scale:.94,rotation:-50},{scale:1,rotation:0,ease:'none',scrollTrigger:{trigger:sec,start:'top bottom',end:'top 10%',scrub:.6}});
  gsap.from('.centro>*',{y:60,opacity:0,duration:1,ease:'expo.out',stagger:.12,scrollTrigger:{trigger:sec,start:'top 45%'}})}
 // Firma: las letras del logo suben desde abajo, y saltan al pasar el cursor
 const fl=gsap.utils.toArray('.firma g');
 if(fl.length){gsap.from(fl,{yPercent:115,duration:1.2,ease:'expo.out',stagger:.045,scrollTrigger:{trigger:'.firma',start:'top 97%'}});
  fl.forEach(g=>g.addEventListener('pointerenter',()=>gsap.isTweening(g)||gsap.timeline().to(g,{y:-16,duration:.22,ease:'power2.out'}).to(g,{y:0,duration:.8,ease:'elastic.out(1,.4)'})));
  gsap.from('.pie>*',{y:44,opacity:0,duration:.9,ease:'power3.out',stagger:.1,scrollTrigger:{trigger:'.pie',start:'top 92%'}})}
 // Hover: la tarjeta se inclina hacia el cursor, la foto se corre al reves y las vecinas se apagan
 if(matchMedia('(hover:hover)').matches){
  let c=null,mover=null;const vecinas=x=>[...x.parentNode.children].filter(e=>e!=x&&e.lista!==false&&e.matches(TODAS));
  const partes=x=>({f:x.querySelector('.ft,.cara'),h:x.querySelector('h3'),p:x.querySelector('.play'),n:x.querySelector('.d b')});
  const sale=x=>{const{f,h,p,n}=partes(x);gsap.to(x,{rotationX:0,rotationY:0,y:0,'--f':0,duration:.9,ease:'sine.out',overwrite:'auto'});if(f)gsap.to(f,{'--z':1,'--tx':'0px','--ty':'0px',duration:1.1,ease:'sine.inOut',overwrite:'auto'});if(h)gsap.to(h,{x:0,duration:.6,ease:'power3.out',overwrite:'auto'});if(p)gsap.to(p,{scale:1,duration:.5,ease:'power3.out',overwrite:'auto'});if(n)gsap.to(n,{scale:1,duration:.6,ease:'power3.out',overwrite:'auto'});gsap.to(vecinas(x),{opacity:1,duration:.8,overwrite:'auto'})};
  const entra=x=>{const{f,h,p,n}=partes(x),fino=x.matches('.pista');gsap.set(x,{transformPerspective:900,transformOrigin:'50% 50%'});gsap.to(x,{y:fino?0:-3,'--f':1,duration:.8,ease:'sine.inOut',overwrite:'auto'});
   if(f)gsap.to(f,{'--z':1.03,duration:1.4,ease:'sine.inOut',overwrite:'auto'});if(h)gsap.to(h,{x:3,duration:.8,ease:'sine.inOut',overwrite:'auto'});if(p)gsap.to(p,{scale:fino?1:1.05,transformOrigin:'0% 100%',duration:.8,ease:'sine.inOut',overwrite:'auto'});if(n)gsap.to(n,{scale:1.03,transformOrigin:'0% 100%',duration:.8,ease:'sine.inOut',overwrite:'auto'});
   gsap.to(vecinas(x),{opacity:.86,duration:.8,overwrite:'auto'});
   const k=fino?1:2,rx=gsap.quickTo(x,'rotationX',{duration:1.2,ease:'power2'}),ry=gsap.quickTo(x,'rotationY',{duration:1.2,ease:'power2'});
   mover=e=>{const r=x.getBoundingClientRect(),a=(e.clientX-r.left)/r.width-.5,b=(e.clientY-r.top)/r.height-.5;ry(a*k);rx(-b*k);if(f)gsap.to(f,{'--tx':-a*6+'px','--ty':-b*5+'px',duration:1.3,ease:'power2.out',overwrite:'auto'})}};
  oye(document,'pointerover',e=>{if(e.pointerType!='mouse')return;let x=e.target.closest?.(TODAS)||null;if(x?.lista===false)x=null;if(x==c)return;if(c)sale(c);c=x;mover=null;if(x&&!x.classList.contains('suena'))entra(x)});
  oye(document,'pointermove',e=>{if(e.pointerType=='mouse')mover?.(e)},{passive:true});
 }
 // Al tocar: la tarjeta acusa el golpe
 oye(document,'pointerdown',e=>{const x=e.target.closest?.('.pista,.set:not(.suena),.disco');if(x&&x.lista!==false)gsap.fromTo(x,{scale:.99},{scale:1,duration:.5,ease:'sine.out'})});
 });
}
}
