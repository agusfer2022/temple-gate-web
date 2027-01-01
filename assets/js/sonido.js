// Reproductor flotante (SoundCloud) y pantalla de entrada. La lista es "audio" en datos.js.
{
const raiz=document.documentElement,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,tt=(es,en)=>raiz.lang=='en'?en:es;
const mem=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch{}};
const lista=DATOS.pistas.filter(a=>a.sc);
if(lista.length){
 raiz.classList.add('con-musica');
 const b=document.createElement('div');b.className='sonido';b.setAttribute('role','group');
 b.innerHTML='<button class="pl" type="button"><span class="vinilo"><img src="assets/img/cabina.webp" alt=""><span class="ico"></span></span><span class="tit"><b><span></span></b><small></small></span><span class="ecu" aria-hidden="true"></span></button><button class="sig" type="button"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M5 5v14l10-7zM16 5h3v14h-3z"/></svg></button><button class="vlista" type="button"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M3 5h18v2H3zM3 11h11v2H3zM3 17h11v2H3zM17 11l5 4-5 4z"/></svg></button><button class="cruz" type="button"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><span class="avance"></span>';
 document.body.append(b);
 // La misma musica en tres formas: barra abajo, lista a la derecha, o pestaña en el borde
 const ic=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`,linea=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${d}"/></svg>`;
 const c=document.createElement('aside');c.className='cola';
 c.innerHTML=`<div class="c-cab"><b></b><button class="c-barra" type="button">${linea('M5 9l7 7 7-7')}</button><button class="c-ocultar" type="button">${linea('M5 5v14M10 12h10M15 7l5 5-5 5')}</button><button class="cruz" type="button">${linea('M6 6l12 12M18 6L6 18')}</button></div><div class="c-hoy"><img alt="" draggable="false"><div><b></b><small></small></div></div><input class="c-pos" type="range" min="0" max="1000" value="0" disabled><div class="c-t"><span>0:00</span><span></span></div><div class="c-man"><button class="c-ant" type="button">${ic('M19 5v14L9 12zM5 5h3v14H5z')}</button><button class="c-pl" type="button"><span class="ico"></span></button><button class="c-sig" type="button">${ic('M5 5v14l10-7zM16 5h3v14h-3z')}</button></div><div class="c-lista"><ol tabindex="-1">${lista.map(a=>`<li data-a="${DATOS.pistas.indexOf(a)}"><button type="button"><img ${TGimg(a.foto)} alt="" loading="lazy" draggable="false"><span><b>${a.titulo}</b><small></small></span><i class="ecu" aria-hidden="true"></i></button></li>`).join('')}</ol><span class="c-riel" aria-hidden="true"><i></i></span></div>`;
 const asa=document.createElement('div');asa.className='asa';asa.setAttribute('role','group');asa.innerHTML='<button class="a-ab" type="button"><span class="vinilo"><img src="assets/img/cabina.webp" alt="" draggable="false"></span></button><button class="cruz" type="button">'+linea('M6 6l12 12M18 6L6 18')+'</button>';
 const zona=document.createElement('div');zona.className='zona';zona.setAttribute('aria-hidden','true');document.body.append(c,asa,zona);
 const q=s=>c.querySelector(s),chico=matchMedia('(max-width:800px)'),pos=q('.c-pos'),hora=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s/60)%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
 let modo='no',total=0,moviendo=false;
 const poner=(m,foco)=>{modo=m;mem('tg-modo',m);b.classList.toggle('fuera',m!='barra');c.classList.toggle('ab',m=='lista');asa.classList.toggle('ab',m=='asa');if(foco)setTimeout(()=>(m=='lista'?q('.c-pl'):m=='asa'?asa.firstChild:b.querySelector('.vlista')).focus({preventScroll:true}),60);if(m=='lista'){const l=q('ol'),y=q('li.actual');if(y)l.scrollTop=y.offsetTop-l.offsetTop-8;medir()}};
 b.querySelector('.vlista').onclick=e=>poner('lista',!e.detail);asa.firstChild.onclick=e=>poner('lista',!e.detail);
 // La X calla la musica y saca el reproductor. Vuelve solo cuando alguien pone un tema
 document.querySelectorAll('.cruz').forEach(x=>x.onclick=()=>{apagar();mem('tg-musica','0');poner('no')});q('.c-barra').onclick=e=>poner('barra',!e.detail);q('.c-ocultar').onclick=e=>poner('asa',!e.detail);
 c.addEventListener('keydown',e=>{if(e.key=='Escape'){e.stopPropagation();poner('barra',true)}});
 // En el celular la lista tapa bastante: se achica al tocar afuera o al cambiar de pagina
 addEventListener('pointerdown',e=>{if(modo=='lista'&&chico.matches&&!c.contains(e.target))poner('barra')});addEventListener('tg-pagina',()=>{if(modo=='lista'&&chico.matches)poner('barra')});
 // Arrastrar: la barra hacia la derecha abre la lista. La lista hacia la derecha se esconde y hacia la izquierda vuelve a ser barra
 const arrastra=(asidero,caja,mover,fin)=>{let x0,y0,id=null,va=false,dx=0,dy=0,ex=0;asidero.addEventListener('dragstart',e=>e.preventDefault());
  asidero.addEventListener('pointerdown',e=>{if(e.button||!e.isPrimary)return;id=e.pointerId;x0=e.clientX;y0=e.clientY;va=false;dx=dy=0});
  addEventListener('pointermove',e=>{if(e.pointerId!==id)return;dx=e.clientX-x0;dy=e.clientY-y0;ex=e.clientX;if(!va){if(Math.hypot(dx,dy)<8)return;if(Math.abs(dy)>Math.abs(dx)&&e.pointerType!='mouse'){id=null;return}va=true;try{asidero.setPointerCapture(id)}catch{}caja.classList.add('arrastra')}mover(dx,dy,ex)});
  const suelta=e=>{if(e.pointerId!==id)return;id=null;if(!va)return;caja.classList.remove('arrastra');caja.style.translate='';fin(e.type=='pointerup'?dx:0,ex);setTimeout(()=>va=false)};addEventListener('pointerup',suelta);addEventListener('pointercancel',suelta);
  asidero.addEventListener('click',e=>{if(va){e.stopPropagation();e.preventDefault();va=false}},true)};
 // Barra de scroll propia: el celular y la Mac esconden la suya y no se notaba que hay mas temas
 const ol=q('ol'),riel=q('.c-riel'),asi=riel.firstChild,caja=q('.c-lista'),medir=()=>{const v=ol.clientHeight,t=ol.scrollHeight,hay=t-v>4,r=riel.clientHeight,h=Math.max(36,r*v/t),y=ol.scrollTop/(t-v||1);riel.classList.toggle('ab',hay);asi.style.height=h+'px';asi.style.transform=`translateY(${Math.min(1,Math.max(0,y))*(r-h)}px)`;caja.classList.toggle('hay-mas',hay&&t-v-ol.scrollTop>4)};
 new ResizeObserver(()=>cintas()).observe(b);
 ol.addEventListener('scroll',medir,{passive:true});new ResizeObserver(medir).observe(ol);
 riel.onpointerdown=e=>{e.preventDefault();riel.setPointerCapture(e.pointerId);const r=riel.getBoundingClientRect(),h=asi.offsetHeight,a=asi.getBoundingClientRect(),d=e.clientY>=a.top&&e.clientY<=a.bottom?e.clientY-a.top:h/2,ir=y=>ol.scrollTop=(y-r.top-d)/(r.height-h||1)*(ol.scrollHeight-ol.clientHeight);ir(e.clientY);riel.onpointermove=m=>ir(m.clientY);riel.onpointerup=riel.onpointercancel=()=>riel.onpointermove=null};
 const llega=(dx,x)=>dx>0&&(chico.matches?dx>70:x>innerWidth*.72);
 arrastra(b,b,(dx,dy,x)=>{b.style.translate=`calc(-50% + ${dx}px) ${chico.matches?0:Math.min(dy,20)}px`;zona.classList.add('ab');zona.classList.toggle('lista',llega(dx,x))},(dx,x)=>{zona.classList.remove('ab','lista');if(llega(dx,x))poner('lista')});
 arrastra(q('.c-cab'),c,dx=>c.style.translate=`${dx<0?dx*.5:dx}px 0`,dx=>{if(dx>70)poner('asa');else if(dx<-90)poner('barra')});
 const pl=b.querySelector('.pl'),sig=b.querySelector('.sig'),tit=b.querySelector('.tit b'),sub=b.querySelector('small'),img=b.querySelector('img');
 let on=false,carga=false,fallo=false,latido=0,n=(+mem('tg-idx')||0)%lista.length,saltar=+mem('tg-seg')||0,empezo=!!saltar;
 let w,listo,marco,quiere=false,avisar=null,cargado=-1,ult=0;
 // Texto largo: si no entra se corta y pasa en cinta, siempre en el mismo sentido
 const escribir=(e,t)=>{let s=e.firstElementChild;e.classList.add('cinta');if(!s)e.replaceChildren(s=document.createElement('span'));if(s.textContent!=t){s.textContent=t;s.dataset.t=t}};
 const cintas=()=>[...document.querySelectorAll('.sonido .cinta,.cola .cinta')].map(e=>{const s=e.firstElementChild,w=s.firstChild?(()=>{const r=document.createRange();r.selectNodeContents(s);return r.getBoundingClientRect().width})():0;return[e,w,e.clientWidth]}).forEach(([e,w,v])=>{e.classList.toggle('corre',v>0&&w>v+1);e.style.setProperty('--w',Math.ceil(w)+'px');e.style.setProperty('--d',Math.max(6,w/32).toFixed(1)+'s')});
 const pintar=()=>{const a=lista[n],i=DATOS.pistas.indexOf(a);b.classList.toggle('on',on);b.classList.toggle('carga',carga);b.classList.toggle('uso',empezo||fallo);b.setAttribute('aria-label',tt('Música','Music'));pl.setAttribute('aria-pressed',on);pl.setAttribute('aria-label',(on?tt('Pausar: ','Pause: '):tt('Reproducir: ','Play: '))+a.titulo);sig.setAttribute('aria-label',tt('Siguiente set','Next set'));
  escribir(tit,a.titulo);escribir(sub,fallo?tt('No se pudo cargar. Tocá para reintentar','Could not load. Tap to retry'):carga?tt('Cargando','Loading'):on||empezo?tt(a.es,a.en):tt('Escuchá mientras mirás','Listen while you browse'));
  c.setAttribute('aria-label',tt('Lista de temas','Playlist'));q('.c-cab b').textContent=tt('Temple Gate en SoundCloud','Temple Gate on SoundCloud');zona.textContent=tt('Soltá acá para abrir la lista','Drop here to open the playlist');
  for(const[s,e,i]of[['.vlista','Ver la lista de temas','Show the playlist'],['.c-barra','Volver a la barra','Back to the bar'],['.c-ocultar','Ocultar el reproductor','Hide the player'],['.c-ant','Tema anterior','Previous track'],['.c-sig','Tema siguiente','Next track'],['.c-pos','Avanzar o retroceder','Seek']])(q(s)||b.querySelector(s)).setAttribute('aria-label',tt(e,i));
  asa.setAttribute('aria-label',tt('Música','Music'));asa.firstChild.setAttribute('aria-label',tt('Mostrar el reproductor','Show the player'));document.querySelectorAll('.cruz').forEach(x=>x.setAttribute('aria-label',tt('Cerrar el reproductor','Close the player')));for(const e of[c,asa]){e.classList.toggle('on',on);e.classList.toggle('carga',carga)}asa.classList.toggle('uso',empezo||fallo);
  q('.c-pl').setAttribute('aria-label',pl.getAttribute('aria-label'));escribir(q('.c-hoy b'),a.titulo);escribir(q('.c-hoy small'),fallo||carga?sub.textContent:tt(a.es,a.en));const f=q('li[data-a="'+i+'"] img').src;if(q('.c-hoy img').src!=f)q('.c-hoy img').src=f;
  c.querySelectorAll('li').forEach((l,k)=>{l.classList.toggle('actual',k==n);escribir(l.querySelector('b'),lista[k].titulo);escribir(l.querySelector('small'),tt(lista[k].es,lista[k].en))});
  cintas();
  document.querySelectorAll('[data-a]').forEach(c=>{const yo=+c.dataset.a==i;c.classList.toggle('sonando',yo&&on);c.classList.toggle('carga',yo&&carga);if(!yo)c.style.setProperty('--p',0);c.querySelector('button').setAttribute('aria-pressed',yo&&on)});
  dispatchEvent(new CustomEvent('tg-sonido',{detail:on}))};
 // SoundCloud no deja medir el sonido: las luces laten a 122 golpes por minuto mientras suena
 const latir=t=>{latido=requestAnimationFrame(latir);window.TGb=.8*Math.exp(-((t*122/6e4)%1)*4.5)};
 const estado=v=>{on=v;carga=false;cancelAnimationFrame(latido);window.TGb=0;if(v){empezo=true;window.TGsuena?.(lista[n].titulo);if(!quieto)latido=requestAnimationFrame(latir)}pintar()};
 const avance=p=>{b.style.setProperty('--p',p);asa.style.setProperty('--p',p);document.querySelectorAll(`[data-a="${DATOS.pistas.indexOf(lista[n])}"]`).forEach(e=>e.style.setProperty('--p',p));if(!moviendo){pos.value=p*1e3;pos.style.setProperty('--x',p*100+'%');q('.c-t span').textContent=hora(p*total);pos.setAttribute('aria-valuetext',hora(p*total))}q('.c-t span+span').textContent=total?hora(total):'';pos.disabled=!total};
 pos.oninput=()=>{moviendo=true;pos.style.setProperty('--x',pos.value/10+'%');q('.c-t span').textContent=hora(pos.value/1e3*total)};pos.onchange=()=>{const s=pos.value/1e3*total;moviendo=false;if(!total)return;mem('tg-seg',s);if(on)w.seekTo(s*1e3);else{saltar=s;prender()}};
 // El reproductor de SoundCloud se carga recien con el primer toque
 const armar=()=>listo||=new Promise((ok,mal)=>{marco=document.createElement('iframe');marco.className='nube';marco.allow='autoplay';marco.title='SoundCloud';marco.tabIndex=-1;cargado=n;
  marco.src='https://w.soundcloud.com/player/?url='+encodeURIComponent(lista[n].sc)+'&auto_play=false&hide_related=true&show_comments=false&color=%230a0a0a';document.body.append(marco);
  const corta=setTimeout(mal,12000),s=document.createElement('script');s.src='https://w.soundcloud.com/player/api.js';s.onerror=mal;s.onload=()=>{w=SC.Widget(marco);w.bind('ready',()=>{clearTimeout(corta);ok()});
   w.bind('play',()=>{if(quiere)return arte();if(marco.classList.contains('ver'))quiere=true;else w.pause()});
   w.bind('error',()=>{if(!quiere)return;quiere=false;avisar?.(false);fallo=true;estado(false)});w.bind('pause',()=>{if(on){volver=document.hidden&&quiere;estado(false)}});w.bind('finish',()=>elegir(n+1));
   w.bind('playProgress',e=>{if(!quiere||cargado!=n)return;if(saltar){const x=saltar;saltar=0;return w.seekTo(x*1e3)}
    if(!on){estado(true);mem('tg-musica','1');mem('tg-idx',n);marco.classList.remove('ver')}avisar?.(true);if(e.relativePosition>0)total=e.currentPosition/1e3/e.relativePosition;avance(e.relativePosition);const t=performance.now();if(t-ult>900){ult=t;mem('tg-seg',e.currentPosition/1e3)}})};
  document.head.append(s)}).catch(e=>{listo=null;cargado=-1;marco.remove();throw e});
 const arte=()=>w.getCurrentSound(x=>{if(x?.artwork_url)img.src=x.artwork_url.replace('-large','-t200x200')});
 const prender=async solo=>{solo=solo===true;quiere=true;carga=true;fallo=false;if(modo=='no')poner('barra');pintar();const yo=n;
  try{await armar();if(cargado!=yo){await new Promise(ok=>w.load(lista[yo].sc,{auto_play:false,hide_related:true,show_comments:false,callback:ok}));cargado=yo}}catch{quiere=false;fallo=!solo;estado(false);return false}
  if(!quiere||yo!=n)return false;
  const p=new Promise(ok=>{const r=setTimeout(()=>avisar?.(false),solo?4000:7000);avisar=v=>{avisar=null;clearTimeout(r);ok(v)}});w.play();const ok=await p;
  // Algunos celulares piden tocar el reproductor original: ahi se muestra
  if(!ok&&quiere&&yo==n){quiere=false;estado(false);if(!solo){marco.classList.add('ver');poner('barra')}}return ok};
 const apagar=(recordar=true)=>{if(!on&&!carga)return;if(recordar)mem('tg-musica','0');quiere=false;w?.pause();marco?.classList.remove('ver');estado(false)};
 const elegir=i=>{w?.pause();on=false;n=(i+lista.length)%lista.length;saltar=0;empezo=true;total=0;avance(0);prender()};
 const tema=i=>{const x=lista.indexOf(DATOS.pistas[i]);if(x<0)return;x==n&&(on||carga)?apagar():x==n?prender():elegir(x)};
 pl.onclick=()=>on||carga?apagar():prender();sig.onclick=q('.c-sig').onclick=()=>elegir(n+1);q('.c-ant').onclick=()=>elegir(n-1);q('.c-pl').onclick=pl.onclick;
 document.addEventListener('click',e=>{const c=e.target.closest?.('[data-a]');if(c){window.TGcerrar?.();tema(+c.dataset.a)}});
 pintar();{const m=mem('tg-modo');poner(!empezo||!m||m=='no'?'no':m=='lista'&&chico.matches?'barra':m)}document.fonts?.ready.then(pintar);new MutationObserver(pintar).observe(raiz,{attributes:true,attributeFilter:['lang']});addEventListener('tg-pagina',pintar);
 // Un video o el SoundCloud de la pagina tienen prioridad: el reproductor se calla
 window.TGsonido={pausa:apagar};
 addEventListener('blur',()=>setTimeout(()=>document.activeElement?.matches('.sc')&&apagar()));
 // En otra pestaña sigue sonando. Si el telefono la frena solo, al volver retoma
 let volver=false;document.addEventListener('visibilitychange',()=>{if(!document.hidden&&volver){volver=false;prender(true)}});
 // En el celular se achica al bajar y vuelve al subir
 let y0=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-y0)<12)return;b.classList.toggle('mini',y>y0&&y>innerHeight*.6);y0=y},{passive:true});
 // Al pasar de pagina sigue donde estaba; si el navegador no la deja sonar sola, arranca con el primer toque
 if(mem('tg-musica')=='1'){const toque=e=>{quitar();if(modo!='no'&&!e.target.closest?.('.sonido,.cola,.asa,.set,[data-a]'))prender()},quitar=()=>['pointerup','keydown'].forEach(x=>removeEventListener(x,toque));
  prender(true).then(ok=>{if(!ok)['pointerup','keydown'].forEach(x=>addEventListener(x,toque))})}
}
// ---- Entrada: el logo se enciende y la pantalla se abre como un porton. Una vez por visita. ----
if(raiz.classList.contains('entrar')){
 const uso=(a,z)=>{const xs=[24.1,100.4,141.9,239.1,283.1,361.2,462.2,556.1,700.9,818.6,938.3,1014.7,1056.1];let o='';for(let i=a;i<=z;i++)o+=`<use href="#t${i}" x="${(xs[i]-xs[a]).toFixed(1)}" style="--i:${i}"/>`;return o};
 const e=document.createElement('div');e.className='entrada';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','Temple Gate');
 e.innerHTML=`<div class="hoja h1"><svg viewBox="0 0 609 105" aria-hidden="true">${uso(0,7)}</svg></div><div class="hoja h2"><svg viewBox="0 0 432 105" aria-hidden="true">${uso(8,12)}</svg></div>`;
 document.body.append(e);const resto=document.querySelectorAll('.top,main,footer,.sonido,.cola,.asa');resto.forEach(x=>x.inert=true);
 let ya=false;const salir=()=>{if(ya)return;ya=true;mem('tg-entro','1');resto.forEach(x=>x.inert=false);e.classList.add('abre');raiz.classList.remove('entrar');setTimeout(()=>e.remove(),quieto?0:1150)};
 setTimeout(salir,quieto?0:1500);e.onclick=salir
}
}
