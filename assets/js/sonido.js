// Musica del sitio y pantalla de entrada. El archivo se elige en datos.js (sonido.archivo).
{
const raiz=document.documentElement,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,tt=(es,en)=>raiz.lang=='en'?en:es;
const mem=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch{}};
const archivo=DATOS.sonido?.archivo;
if(archivo){
 raiz.classList.add('con-musica');
 const au=new Audio('assets/audio/'+archivo);au.loop=true;au.preload='none';
 const b=document.createElement('button');b.type='button';b.className='sonido';b.innerHTML='<i></i><i></i><i></i><i></i>';document.body.append(b);
 let ctx,vol,an,buf,on=false,id=0,media=0,pico=0;
 const nombre=()=>{b.setAttribute('aria-label',tt('Música','Music'));b.setAttribute('aria-pressed',on)};
 // Mide los graves: window.TGb va de 0 a 1 con cada golpe y mueve las luces y las barritas
 const medir=()=>{id=requestAnimationFrame(medir);an.getByteFrequencyData(buf);let g=0;for(let i=1;i<7;i++)g+=buf[i];g/=6*255;media+=(g-media)*.03;
  pico=Math.max(g,pico*.998);const k=pico>.04?Math.min(1,Math.max(0,(g-media)/(pico-media+.03))):0;window.TGb=Math.max(k,(window.TGb||0)*.86);
  if(!quieto)[...b.children].forEach((e,i)=>e.style.setProperty('--h',(.2+.8*buf[[2,6,14,30][i]]/255).toFixed(2)))};
 const armar=()=>{const C=window.AudioContext||window.webkitAudioContext;ctx=new C;an=ctx.createAnalyser();an.fftSize=512;an.smoothingTimeConstant=.6;buf=new Uint8Array(an.frequencyBinCount);vol=ctx.createGain();vol.gain.value=0;ctx.createMediaElementSource(au).connect(an);an.connect(vol);vol.connect(ctx.destination)};
 const prender=async()=>{if(!ctx)armar();ctx.resume();try{await au.play()}catch{return false}
  on=true;mem('tg-musica','1');vol.gain.cancelScheduledValues(0);vol.gain.setTargetAtTime(.75,ctx.currentTime,.5);cancelAnimationFrame(id);medir();nombre();return true};
 const apagar=(recordar=true)=>{if(!on)return;on=false;if(recordar)mem('tg-musica','0');vol.gain.setTargetAtTime(0,ctx.currentTime,.12);setTimeout(()=>on||au.pause(),500);cancelAnimationFrame(id);window.TGb=0;[...b.children].forEach(e=>e.style.removeProperty('--h'));nombre()};
 b.onclick=()=>on?apagar():prender();nombre();document.querySelectorAll('.lang').forEach(x=>x.addEventListener('click',nombre));
 // Un set o SoundCloud tienen prioridad: la musica del sitio se calla
 window.TGsonido={prender,pausa:apagar};
 addEventListener('blur',()=>setTimeout(()=>document.activeElement?.matches('.sc')&&apagar()));
 let volver=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){volver=on;apagar(false)}else if(volver)prender()});
 // Al pasar de pagina sigue donde estaba; si el navegador no la deja sonar sola, arranca con el primer toque
 addEventListener('pagehide',()=>mem('tg-seg',au.currentTime));
 if(mem('tg-musica')=='1'){au.currentTime=+mem('tg-seg')||0;const toque=e=>{quitar();if(!e.target.closest?.('.sonido'))prender()},quitar=()=>['pointerup','keydown'].forEach(x=>removeEventListener(x,toque));
  const probar=async()=>{const ok=await prender();if(!ok||ctx.state!='running')['pointerup','keydown'].forEach(x=>addEventListener(x,toque))};probar()}
}
// ---- Entrada: el logo se enciende y la pantalla se abre como un porton. Una vez por visita. ----
if(raiz.classList.contains('entrar')){
 const uso=(a,z)=>{const xs=[24.1,100.4,141.9,239.1,283.1,361.2,462.2,556.1,700.9,818.6,938.3,1014.7,1056.1];let o='';for(let i=a;i<=z;i++)o+=`<use href="#t${i}" x="${(xs[i]-xs[a]).toFixed(1)}" style="--i:${i}"/>`;return o};
 const e=document.createElement('div');e.className='entrada';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','Temple Gate');
 e.innerHTML=`<div class="hoja h1"><svg viewBox="0 0 609 105" aria-hidden="true">${uso(0,7)}</svg></div><div class="hoja h2"><svg viewBox="0 0 432 105" aria-hidden="true">${uso(8,12)}</svg></div>`+(archivo?`<div class="elige"><button class="btn" type="button">${tt('Entrar con música','Enter with music')}</button><button class="btn o" type="button">${tt('Entrar sin música','Enter without music')}</button></div>`:'');
 document.body.append(e);const resto=document.querySelectorAll('.top,main,footer,.sonido');resto.forEach(x=>x.inert=true);
 let ya=false;const salir=()=>{if(ya)return;ya=true;mem('tg-entro','1');resto.forEach(x=>x.inert=false);e.classList.add('abre');raiz.classList.remove('entrar');setTimeout(()=>e.remove(),quieto?0:1150)};
 if(archivo){const[c,s]=e.querySelectorAll('button');c.onclick=()=>{TGsonido.prender();salir()};s.onclick=salir;e.tabIndex=-1;e.focus({preventScroll:true});e.addEventListener('keydown',k=>k.key=='Escape'&&salir())}
 else{setTimeout(salir,quieto?0:1500);e.onclick=salir}
}
}
