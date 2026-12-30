// Reproductor flotante (SoundCloud) y pantalla de entrada. La lista es "audio" en datos.js.
{
const raiz=document.documentElement,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,tt=(es,en)=>raiz.lang=='en'?en:es;
const mem=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch{}};
const lista=DATOS.pistas.filter(a=>a.sc);
if(lista.length){
 raiz.classList.add('con-musica');
 const b=document.createElement('div');b.className='sonido';b.setAttribute('role','group');
 b.innerHTML='<button class="pl" type="button"><span class="vinilo"><img src="assets/img/cabina.webp" alt=""><span class="ico"></span></span><span class="tit"><b><span></span></b><small></small></span><span class="ecu" aria-hidden="true"></span></button><button class="sig" type="button"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M5 5v14l10-7zM16 5h3v14h-3z"/></svg></button><span class="avance"></span>';
 document.body.append(b);
 const pl=b.querySelector('.pl'),sig=b.querySelector('.sig'),tit=b.querySelector('.tit b'),sub=b.querySelector('small'),img=b.querySelector('img');
 let on=false,carga=false,fallo=false,latido=0,n=(+mem('tg-idx')||0)%lista.length,saltar=+mem('tg-seg')||0,empezo=!!saltar;
 let w,listo,marco,quiere=false,avisar=null,cargado=-1,ult=0;
 const pintar=()=>{const a=lista[n],i=DATOS.pistas.indexOf(a);b.classList.toggle('on',on);b.classList.toggle('carga',carga);b.classList.toggle('uso',empezo||fallo);b.setAttribute('aria-label',tt('Música','Music'));pl.setAttribute('aria-pressed',on);pl.setAttribute('aria-label',(on?tt('Pausar: ','Pause: '):tt('Reproducir: ','Play: '))+a.titulo);sig.setAttribute('aria-label',tt('Siguiente set','Next set'));
  tit.firstChild.textContent=a.titulo;sub.textContent=fallo?tt('No se pudo cargar. Tocá para reintentar','Could not load. Tap to retry'):carga?tt('Cargando','Loading'):on||empezo?tt(a.es,a.en):tt('Escuchá mientras mirás','Listen while you browse');
  const x=tit.firstChild.offsetWidth-tit.clientWidth;tit.classList.toggle('corre',on&&x>4);tit.style.setProperty('--mx',-x-8+'px');
  document.querySelectorAll('[data-a]').forEach(c=>{const yo=+c.dataset.a==i;c.classList.toggle('sonando',yo&&on);c.classList.toggle('carga',yo&&carga);if(!yo)c.style.setProperty('--p',0);c.querySelector('button').setAttribute('aria-pressed',yo&&on)});
  dispatchEvent(new CustomEvent('tg-sonido',{detail:on}))};
 // SoundCloud no deja medir el sonido: las luces laten a 122 golpes por minuto mientras suena
 const latir=t=>{latido=requestAnimationFrame(latir);window.TGb=.8*Math.exp(-((t*122/6e4)%1)*4.5)};
 const estado=v=>{on=v;carga=false;cancelAnimationFrame(latido);window.TGb=0;if(v){empezo=true;if(!quieto)latido=requestAnimationFrame(latir)}pintar()};
 const avance=p=>{b.style.setProperty('--p',p);document.querySelector(`[data-a="${DATOS.pistas.indexOf(lista[n])}"]`)?.style.setProperty('--p',p)};
 // El reproductor de SoundCloud se carga recien con el primer toque
 const armar=()=>listo||=new Promise((ok,mal)=>{marco=document.createElement('iframe');marco.className='nube';marco.allow='autoplay';marco.title='SoundCloud';marco.tabIndex=-1;cargado=n;
  marco.src='https://w.soundcloud.com/player/?url='+encodeURIComponent(lista[n].sc)+'&auto_play=false&hide_related=true&show_comments=false&color=%230a0a0a';document.body.append(marco);
  const corta=setTimeout(mal,12000),s=document.createElement('script');s.src='https://w.soundcloud.com/player/api.js';s.onerror=mal;s.onload=()=>{w=SC.Widget(marco);w.bind('ready',()=>{clearTimeout(corta);ok()});
   w.bind('play',()=>{if(quiere)return arte();if(marco.classList.contains('ver'))quiere=true;else w.pause()});
   w.bind('error',()=>{if(!quiere)return;quiere=false;avisar?.(false);fallo=true;estado(false)});w.bind('pause',()=>{if(on){volver=document.hidden&&quiere;estado(false)}});w.bind('finish',()=>elegir(n+1));
   w.bind('playProgress',e=>{if(!quiere||cargado!=n)return;if(saltar){const x=saltar;saltar=0;return w.seekTo(x*1e3)}
    if(!on){estado(true);mem('tg-musica','1');mem('tg-idx',n);marco.classList.remove('ver')}avisar?.(true);avance(e.relativePosition);const t=performance.now();if(t-ult>900){ult=t;mem('tg-seg',e.currentPosition/1e3)}})};
  document.head.append(s)}).catch(e=>{listo=null;cargado=-1;marco.remove();throw e});
 const arte=()=>w.getCurrentSound(x=>{if(x?.artwork_url)img.src=x.artwork_url.replace('-large','-t200x200')});
 const prender=async solo=>{solo=solo===true;quiere=true;carga=true;fallo=false;pintar();const yo=n;
  try{await armar();if(cargado!=yo){await new Promise(ok=>w.load(lista[yo].sc,{auto_play:false,hide_related:true,show_comments:false,callback:ok}));cargado=yo}}catch{quiere=false;fallo=!solo;estado(false);return false}
  if(!quiere||yo!=n)return false;
  const p=new Promise(ok=>{const r=setTimeout(()=>avisar?.(false),solo?4000:7000);avisar=v=>{avisar=null;clearTimeout(r);ok(v)}});w.play();const ok=await p;
  // Algunos celulares piden tocar el reproductor original: ahi se muestra
  if(!ok&&quiere&&yo==n){quiere=false;estado(false);if(!solo)marco.classList.add('ver')}return ok};
 const apagar=(recordar=true)=>{if(!on&&!carga)return;if(recordar)mem('tg-musica','0');quiere=false;w?.pause();marco?.classList.remove('ver');estado(false)};
 const elegir=i=>{w?.pause();on=false;n=(i+lista.length)%lista.length;saltar=0;empezo=true;avance(0);prender()};
 const tema=i=>{const x=lista.indexOf(DATOS.pistas[i]);if(x<0)return;x==n&&(on||carga)?apagar():x==n?prender():elegir(x)};
 pl.onclick=()=>on||carga?apagar():prender();sig.onclick=()=>elegir(n+1);
 document.addEventListener('click',e=>{const c=e.target.closest?.('[data-a]');if(c){window.TGcerrar?.();tema(+c.dataset.a)}});
 pintar();document.fonts?.ready.then(pintar);new MutationObserver(pintar).observe(raiz,{attributes:true,attributeFilter:['lang']});addEventListener('tg-pagina',pintar);
 // Un video o el SoundCloud de la pagina tienen prioridad: el reproductor se calla
 window.TGsonido={pausa:apagar};
 addEventListener('blur',()=>setTimeout(()=>document.activeElement?.matches('.sc')&&apagar()));
 // En otra pestaña sigue sonando. Si el telefono la frena solo, al volver retoma
 let volver=false;document.addEventListener('visibilitychange',()=>{if(!document.hidden&&volver){volver=false;prender(true)}});
 // En el celular se achica al bajar y vuelve al subir
 let y0=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-y0)<12)return;b.classList.toggle('mini',y>y0&&y>innerHeight*.6);y0=y},{passive:true});
 // Al pasar de pagina sigue donde estaba; si el navegador no la deja sonar sola, arranca con el primer toque
 if(mem('tg-musica')=='1'){const toque=e=>{quitar();if(!e.target.closest?.('.sonido,.set,[data-a]'))prender()},quitar=()=>['pointerup','keydown'].forEach(x=>removeEventListener(x,toque));
  prender(true).then(ok=>{if(!ok)['pointerup','keydown'].forEach(x=>addEventListener(x,toque))})}
}
// ---- Entrada: el logo se enciende y la pantalla se abre como un porton. Una vez por visita. ----
if(raiz.classList.contains('entrar')){
 const uso=(a,z)=>{const xs=[24.1,100.4,141.9,239.1,283.1,361.2,462.2,556.1,700.9,818.6,938.3,1014.7,1056.1];let o='';for(let i=a;i<=z;i++)o+=`<use href="#t${i}" x="${(xs[i]-xs[a]).toFixed(1)}" style="--i:${i}"/>`;return o};
 const e=document.createElement('div');e.className='entrada';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','Temple Gate');
 e.innerHTML=`<div class="hoja h1"><svg viewBox="0 0 609 105" aria-hidden="true">${uso(0,7)}</svg></div><div class="hoja h2"><svg viewBox="0 0 432 105" aria-hidden="true">${uso(8,12)}</svg></div>`;
 document.body.append(e);const resto=document.querySelectorAll('.top,main,footer,.sonido');resto.forEach(x=>x.inert=true);
 let ya=false;const salir=()=>{if(ya)return;ya=true;mem('tg-entro','1');resto.forEach(x=>x.inert=false);e.classList.add('abre');raiz.classList.remove('entrar');setTimeout(()=>e.remove(),quieto?0:1150)};
 setTimeout(salir,quieto?0:1500);e.onclick=salir
}
}
