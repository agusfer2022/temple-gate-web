{
// Oyentes de esta pagina: se sueltan solos al pasar a otra (pasar.js)
const oye=(q,n,f,o)=>q.addEventListener(n,f,{...o,signal:(window.TGvida??=new AbortController).signal}),addEventListener=(n,f,o)=>oye(window,n,f,o);
const $=i=>document.getElementById(i),IMG='assets/img/';
const MES={es:['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],en:['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec']};
DATOS.pistas=[...DATOS.audio,...DATOS.musica.filter(m=>m.sc)];
let L='es';const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
try{L=localStorage.getItem('tg-lang')||'es'}catch{}
const t=(es,en)=>L=='en'?en:es,con=s=>s?t('con ','with ')+s:'';
const swap=s=>L=='en'?s.replace(', con ',', with ').replace('Año Nuevo','New Year'):s;
const now=new Date(),hoy=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
const prox=DATOS.fechas.filter(f=>f.dia>=hoy).sort((a,b)=>a.dia<b.dia?-1:1);
const dm=d=>{const[y,m,a]=d.split('-');return{a:+a,m:MES[L][m-1],y}};
const put=(id,h)=>{if($(id))$(id).innerHTML=h()};
// Titulo del set: primero con quien tocaron, que es lo que los distingue
const nom=s=>s.con?t('Con ','With ')+s.con:s.lugar;
// ---- Para Google: las proximas fechas, en el formato que usa para mostrar eventos ----
{document.getElementById('ld-fechas')?.remove();if(prox.length){const s=document.createElement('script');s.type='application/ld+json';s.id='ld-fechas';s.textContent=JSON.stringify(prox.map(f=>({'@context':'https://schema.org','@type':'MusicEvent',name:'Temple Gate, '+f.lugar,startDate:f.dia,eventStatus:'https://schema.org/EventScheduled',eventAttendanceMode:'https://schema.org/OfflineEventAttendanceMode',location:{'@type':'Place',name:f.lugar,address:f.ciudad},performer:[{'@type':'MusicGroup',name:'Temple Gate'},...(f.con?f.con.split(/,\s*/).map(n=>({'@type':'MusicGroup',name:n})):[])],...(f.entradas?{offers:{'@type':'Offer',url:f.entradas}}:{})})));document.head.append(s)}}
// ---- Agendar: iPhone abre su calendario, Android abre Google Calendar, y en la computadora se elige ----
const ua=navigator.userAgent,iphone=/iPad|iPhone|iPod/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1),android=/Android/.test(ua);
const dia2=d=>{const e=new Date(d+'T12:00Z');e.setUTCDate(e.getUTCDate()+1);return e.toISOString().slice(0,10)},url=(b,o)=>b+'?'+new URLSearchParams(o),ical=n=>DATOS.vivo?TGbase.url+'/functions/v1/calendario/'+n+'.ics':new URL('calendario/'+n+'.ics',location.href).href;
const google=f=>url('https://calendar.google.com/calendar/render',{action:'TEMPLATE',text:'Temple Gate, '+f.lugar,dates:(f.dia+'/'+dia2(f.dia)).replaceAll('-',''),location:f.ciudad,details:[f.con&&'Con '+f.con,f.entradas].filter(Boolean).join('\n')});
const outlook=f=>url('https://outlook.live.com/calendar/0/action/compose',{rru:'addevent',subject:'Temple Gate, '+f.lugar,startdt:f.dia,enddt:dia2(f.dia),allday:'true',location:f.ciudad,body:f.con?'Con '+f.con:''});
const webcal=()=>ical('todas').replace(/^https?/,'webcal');
const opciones=k=>{if(k=='todas')return[['Google Calendar',url('https://calendar.google.com/calendar/render',{cid:webcal()}),1],['Apple Calendar',webcal()],['Outlook',url('https://outlook.live.com/calendar/0/addfromweb',{url:ical('todas'),name:'Temple Gate'}),1]];const f=prox.find(f=>f.dia==k);return[['Google Calendar',google(f),1],['Apple Calendar',ical(k)],['Outlook',outlook(f),1]]};
const icoAg='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16v14H4zM4 10.5h16M8.5 3v5M15.5 3v5M12 12.8v5M9.5 15.3h5"/></svg>';
const agendar=(k,txt)=>{const o=opciones(k),d=iphone?o[1]:android?o[0]:null;return d?`<a class="btn o" href="${d[1].replaceAll('&','&amp;')}"${d[2]?' target="_blank" rel="noopener"':''}>${icoAg}${txt}</a>`:`<button class="btn o" type="button" data-ag="${k}" aria-haspopup="true" aria-expanded="false">${icoAg}${txt}</button>`};
document.querySelector('.agenda')?.remove();let deQuien=null;const lista=document.createElement('div');lista.className='agenda';lista.hidden=true;document.body.append(lista);
const cerrarAg=foco=>{if(!deQuien)return;deQuien.setAttribute('aria-expanded','false');if(foco)deQuien.focus();deQuien=null;lista.hidden=true};
oye(document,'click',e=>{const b=e.target.closest?.('[data-ag]');if(!b||b==deQuien){if(b||!e.target.closest?.('.agenda')||e.target.closest('.agenda a'))cerrarAg();return}
 cerrarAg();deQuien=b;b.setAttribute('aria-expanded','true');lista.innerHTML=opciones(b.dataset.ag).map(o=>`<a href="${o[1].replaceAll('&','&amp;')}"${o[2]?' target="_blank" rel="noopener"':''}>${o[0]}</a>`).join('');lista.hidden=false;
 const r=b.getBoundingClientRect(),h=lista.offsetHeight,abajo=r.bottom+8+h<innerHeight-90;lista.style.width=Math.max(210,r.width)+'px';lista.style.left=Math.min(r.left,innerWidth-Math.max(210,r.width)-12)+scrollX+'px';lista.style.top=(abajo?r.bottom+8:r.top-h-8)+scrollY+'px';if(!e.detail)lista.firstChild.focus()});
oye(document,'keydown',e=>{if(!deQuien)return;if(e.key=='Escape')cerrarAg(true);const a=[...lista.children],n=a.indexOf(document.activeElement);if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();a[(n+(e.key=='ArrowDown'?1:-1)+a.length)%a.length].focus()}});
// "06/2023" se muestra como "jun 2023"
const cuando=s=>s.cuando.replace(/^(\d\d)\//,(_,m)=>MES[L][m-1]+' ');
const tapa=s=>`<button class="tapa" type="button" aria-label="${t('Reproducir ','Play ')+nom(s)}, ${s.lugar}, ${cuando(s)}"><span class="ft"><img ${TGimg(s.foto)} alt=""></span><span class="play"></span>${s.dura?`<span class="dura">${s.dura}</span>`:''}</button>`;
const texto=s=>`<h3>${nom(s)}</h3><p class="s"><b>${cuando(s)}</b>${s.con?s.lugar:''}</p>`;
let suena=null;
const setDe=c=>DATOS.sets[c.dataset.s],tarjeta=(s,i)=>`<article class="set" data-s="${i}">${tapa(s)}<div class="tx">${texto(s)}</div></article>`;
// Los audios suenan en el reproductor flotante (sonido.js)
const oir=a=>`${t('Reproducir ','Play ')+a.titulo}`;
// Una foto subida desde el panel reemplaza a la tapa diseñada
const subida=a=>/^https:/.test(a.foto||''),cara=(a,i)=>subida(a)?'cara propia':'cara c'+i%4,fotoDe=a=>subida(a)?`<img ${TGimg(a.foto)} alt="">`:'';
const pista=(a,i)=>`<article class="pista" data-a="${i}"><button class="play" type="button" aria-label="${oir(a)}"${a.foto?` style="background-image:url('${encodeURI(subida(a)?a.foto:IMG+a.foto).replace(/'/g,'%27')}')"`:''}></button><div><h3>${a.titulo}</h3><span class="s">${t(a.es,a.en)}</span></div><span class="ecu" aria-hidden="true"></span></article>`;
// Cada set se reproduce en su propia tarjeta; al tocar otro, el anterior se cierra
const tocar=c=>{window.TGsonido?.pausa();if(suena){suena.classList.remove('suena');suena.firstChild.outerHTML=tapa(setDe(suena))}
 suena=c;const s=setDe(c);window.TGsuena?.(s.con?'Con '+s.con:s.lugar);c.classList.add('suena');c.firstChild.outerHTML=`<div class="tapa"><iframe src="https://www.youtube-nocookie.com/embed/${s.yt}?autoplay=1&rel=0" title="${nom(s)}, ${s.lugar}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
 window.TGfotos?.();c.scrollIntoView({block:'nearest',behavior:calmo?'auto':'smooth'})};
// Los discos de Spotify se abren en el reproductor de Spotify de la misma pagina
oye(document,'click',e=>{const a=e.target.closest?.('[data-sp]'),f=$('spotify');if(!a||!f||e.metaKey||e.ctrlKey)return;e.preventDefault();window.TGsonido?.pausa();const u='https://open.spotify.com/embed/'+a.dataset.sp+'?theme=0';if(f.src!=u)f.src=u;f.scrollIntoView({block:'center',behavior:calmo?'auto':'smooth'});f.classList.remove('late');f.offsetWidth;f.classList.add('late')});
window.TGcerrar=()=>{if(!suena)return;suena.classList.remove('suena');suena.firstChild.outerHTML=tapa(setDe(suena));suena=null;window.TGfotos?.()};
const draw=()=>{
 document.documentElement.lang=L;
 document.querySelectorAll('[data-en]').forEach(e=>{e.dataset.es??=e.innerHTML;e.innerHTML=L=='en'?e.dataset.en:e.dataset.es});
 document.querySelectorAll('.lang').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==L));
 put('next',()=>{if(!prox[0]){$('next').style.display='none';return''}const f=prox[0],x=dm(f.dia);return`<b>${x.a}<br><i>${x.m}</i></b><span>${t('Próxima fecha','Next date')}<strong>${f.lugar}</strong>${f.ciudad}</span>`});
 const falta=f=>{const n=Math.round((new Date(f.dia+'T12:00')-new Date(hoy+'T12:00'))/864e5);return n==0?t('Es hoy','Today'):n==1?t('Es mañana','Tomorrow'):t('Faltan '+n+' días','In '+n+' days')};
 put('gigs',()=>prox.map(f=>{const x=dm(f.dia);return`<article class="gig"><div class="d"><b>${x.a}</b><i>${x.m}</i><small>${x.y}</small></div><div class="q"><span class="falta">${falta(f)}</span><h3>${f.lugar}</h3><p>${f.ciudad}</p>${f.con?`<p class="s">${con(f.con)}</p>`:''}</div><div class="act">${f.entradas?`<a class="btn w" href="${f.entradas}">${t('Entradas','Tickets')}</a>`:''}${agendar(f.dia,t('Agendar','Add to calendar'))}</div></article>`}).join('')||`<p>${t('No hay fechas anunciadas por ahora.','No dates announced right now.')} <a href="booking.html">${t('Llevalos a tu ciudad','Bring them to your city')}</a></p>`);
 cerrarAg();put('seguir',()=>prox[0]&&!android?`<p>${t('¿Querés que las fechas nuevas aparezcan solas en tu calendario?','Want new dates to show up in your calendar automatically?')}</p>${agendar('todas',t('Sincronizar todas','Sync all dates'))}`:'');
 const h={...DATOS.historial};DATOS.fechas.filter(f=>f.dia<hoy).forEach(f=>{const y=f.dia.slice(0,4);h[y]=[f.lugar+', '+f.ciudad+(f.con?', con '+f.con:''),...(h[y]||[])]});
 const ys=Object.keys(h).sort().reverse(),yr=a=>a.map(y=>`<div class="anio"><h3>${y}</h3><div class="shows" tabindex="0" role="group" aria-label="${y}">${h[y].map(s=>{const[a,c]=s.split(/, con /),[l,...z]=a.split(', ');return`<article class="show"><h4>${l}</h4>${z.length?`<p>${swap(z.join(', '))}</p>`:''}${c?`<p class="s">${con(c)}</p>`:''}</article>`}).join('')}</div></div>`).join('');put('past',()=>yr(ys));
 put('rels',()=>DATOS.musica.map((r,i)=>r.sc?`<article class="disco" data-a="${DATOS.pistas.indexOf(r)}"><div class="${cara(r,i)}">${fotoDe(r)}<h3>${r.titulo}</h3></div><span class="s">${t(r.es,r.en)}</span><span class="oi"><button class="play" type="button" aria-label="${oir(r)}"></button><u>${t('Escuchar acá','Listen here')}</u></span></article>`:`<a class="disco" href="${r.link}"${r.sp?` data-sp="${r.sp}"`:''}><span class="${cara(r,i)}">${fotoDe(r)}<h3>${r.titulo}</h3></span><span class="s">${t(r.es,r.en)}</span><span class="oi">${r.sp?'<span class="play"></span>':''}<u>${r.sp?t('Escuchar acá','Listen here'):t('Escuchar en ','Listen on ')+r.boton}</u></span></a>`).join(''));
 put('audio',()=>DATOS.audio.map(pista).join(''));
 put('promo',()=>{for(const p of DATOS.promo){const f=p.fecha&&prox.find(f=>f.dia==p.fecha);if(p.fecha?!f:!p.titulo||p.hasta&&p.hasta<hoy)continue;const x=f&&dm(f.dia);
  return`<a class="promo" href="${f?f.entradas||'fechas.html':p.link}"><span class="in"><span>${f?`<span class="falta">${falta(f)}</span>`:''}<h2>${f?f.lugar:p.titulo}</h2><p>${f?`<b>${x.a} ${x.m}</b> ${f.ciudad}${f.con?'<br>'+con(f.con):''}`:t(p.es,p.en)}</p></span><span class="btn">${f?f.entradas?t('Entradas','Tickets'):t('Ver la fecha','See the gig'):t(p.boton,p.botonEn)}</span></span></a>`}return''});
 put('trio',()=>DATOS.apoyo.map(a=>`<a href="https://www.youtube.com/watch?v=${a.yt}"><span class="ft"><img ${TGimg(a.foto)} alt=""></span><h3>${a.quien}</h3><p class="s">${t(a.es,a.en)}</p></a>`).join(''));
 // Si hay un video en marcha no se rehace la grilla: solo se traducen los textos
 for(const id of['sets','ultimo'])if($(id)){if(suena){document.querySelectorAll('#'+id+' .set[data-s]').forEach(c=>c.lastChild.innerHTML=texto(setDe(c)));continue}
  $(id).innerHTML=id=='sets'?DATOS.sets.map(tarjeta).join(''):DATOS.ultimo.map((u,i)=>{if(u.set!=null)return tarjeta(DATOS.sets[u.set],u.set);const a=DATOS.audio[u.audio];return`<article class="set son" data-a="${u.audio}"><button class="tapa ${cara(a,i+1)}" type="button" aria-label="${oir(a)}">${fotoDe(a)}<span class="play"></span><span class="dura">${t('Solo audio','Audio only')}</span></button><div class="tx"><h3>${a.titulo}</h3><p class="s">${t(a.es,a.en)}</p></div></article>`}).join('')}
};
draw();
for(const id of['sets','ultimo'])if($(id))$(id).onclick=e=>{const c=e.target.closest('.set[data-s]');if(c&&!c.classList.contains('suena'))tocar(c)};
document.querySelectorAll('.lang').forEach(b=>b.onclick=()=>{L=b.dataset.l;try{localStorage.setItem('tg-lang',L)}catch{}draw()});
const copy=async(b,s)=>{try{await navigator.clipboard.writeText(s);b.textContent=t('Copiado','Copied')}catch{b.textContent=t('No se pudo copiar','Could not copy')}setTimeout(()=>b.textContent=t(b.dataset.es,b.dataset.en),1800)};
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copy(b,b.dataset.copy[0]=='#'?$(b.dataset.copy.slice(1)).textContent:b.dataset.copy));
const chico=matchMedia('(max-width:800px)');
// ---- Titulos: cada palabra sube desde una linea invisible ----
// La palabra mas larga va en letra ancha y las demas en angosta. data-f marca las letras que se desenfocan con el scroll.
const partir=e=>{if(e.children.length)return;const tx=e.textContent,ps=tx.split(' '),w=ps.reduce((a,b)=>b.length>a.length?b:a,''),q=ps.indexOf(w);
 const n=Math.min(w.length-1,Math.max(2,Math.round(w.length*.5))),d=Math.floor((w.length-n)/2)+(w.length%2);
 e.innerHTML=`<span class="sr">${tx}</span>`+ps.map((p,i)=>`<span class="m" aria-hidden="true"><span class="p${i==q?' ab':''}" style="--i:${i}">${i==q?[...p].map((l,x)=>x>=d&&x<d+n?`<i data-f="${(.35+.65*Math.sin(Math.PI*(x-d+.5)/n)).toFixed(2)}">${l}</i>`:l).join(''):p}</span></span>`).join(' ')};
const listo=e=>{e.classList.add('ve');setTimeout(()=>e.classList.add('fin'),calmo?0:1500)};
const entra=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){entra.unobserve(x.target);listo(x.target)}}),{rootMargin:'99999px 0px -9% 0px'});
let primera=true;
const titulos=()=>{document.querySelectorAll('h2,.ph h1,.city').forEach(e=>{partir(e);if(primera)entra.observe(e)});
 // Filas y bloques: entran en cascada. Al cambiar de idioma aparecen directo.
 document.querySelectorAll((window.gsap&&!calmo&&primera?'':'.gig,.set,.disco,.pista,.trio a,')+'.anio h3,.show,.promo,.kit>div,.split h3,.ph p,.foot .mail,.strip,.marco').forEach(e=>{if(e.classList.contains('rv'))return;e.classList.add('rv');if(e.matches('.strip,.marco'))e.classList.add('gt');
  e.style.setProperty('--n',Math.min(6,[...e.parentNode.children].indexOf(e)));primera?entra.observe(e):e.classList.add('ve','fin')});primera=false};
// Luz que sigue al cursor en botones y filas; los botones ademas se acercan un poco
if(matchMedia('(hover:hover)').matches){
 oye(document,'pointermove',e=>{const b=e.target.closest?.('.btn,.gig,.pista');if(!b)return;const r=b.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;b.style.setProperty('--bx',x+'px');b.style.setProperty('--by',y+'px');
  if(!calmo&&e.pointerType=='mouse'&&b.classList.contains('btn')&&!b.closest('nav'))b.style.translate=`${((x-r.width/2)*.16).toFixed(1)}px ${((y-r.height/2)*.3).toFixed(1)}px`},{passive:true});
 oye(document,'pointerout',e=>{const b=e.target.closest?.('.btn');if(b&&!b.contains(e.relatedTarget))b.style.translate=''})}
// ---- Logo: al pasar el cursor, las letras salen y vuelven a entrar ----
const lg=document.querySelector('.lg');
if(!calmo){lg.parentNode.addEventListener('pointerenter',()=>{lg.classList.remove('juega');lg.getBoundingClientRect();lg.classList.add('juega')});lg.addEventListener('animationend',e=>{if(e.animationName=='salto'&&e.target==lg.lastElementChild)lg.classList.remove('juega')})}
document.querySelectorAll('.blanca use,.frente use').forEach((u,i)=>u.style.setProperty('--i',i%13));
// ---- Menu ----
const mb=$('burger'),mn=$('menu'),ln=[...mn.querySelectorAll('a')],foco=document.createElement('span');foco.className='foco';mn.prepend(foco);
// En el celular: marcos de la puerta, proxima fecha y redes. En todos lados: boton de modo claro u oscuro
mn.querySelectorAll('.marcos,.m-extra,.tema').forEach(e=>e.remove());
mn.insertAdjacentHTML('afterbegin','<span class="marcos" aria-hidden="true"><b></b>'+[0,1,2,3].map(k=>`<i style="--k:${k}"></i>`).join('')+'</span>');
const idi=mn.querySelector('.idi'),extra=document.createElement('div');extra.className='m-extra';idi.before(extra);idi.insertAdjacentHTML('beforeend','<button class="tema" type="button"><i aria-hidden="true"></i><span></span></button>');
const llenar=()=>{const f=prox[0],[,m,d]=f?f.dia.split('-'):[];extra.innerHTML=(f?`<a class="m-gig" href="fechas.html"><b>${+d}<small>${new Intl.DateTimeFormat(document.documentElement.lang,{month:'short',timeZone:'UTC'}).format(new Date(f.dia)).replace('.','')}</small></b><span>${t('Próxima fecha','Next date')}<strong>${f.lugar}</strong></span></a>`:'')
 +'<div class="m-red">'+['Instagram','SoundCloud','Spotify','YouTube'].map(n=>[n,DATOS.redes[n.toLowerCase()]]).filter(x=>x[1]).map(([n,u])=>`<a href="${u}" aria-label="${n}"><svg width="24" height="24" aria-hidden="true"><use href="${IMG}iconos.svg#${n.toLowerCase()}"/></svg></a>`).join('')+'</div>';
 window.TGtema?.(idi.querySelector('.tema'))};
const letras=()=>{ln.forEach((a,f)=>{const x=a.textContent;a.setAttribute('aria-label',x);a.style.setProperty('--f',f);a.innerHTML=`<span class="ro" aria-hidden="true">${[...x].map((l,i)=>`<span class="l" style="--i:${i}" data-l="${l==' '?'\u00a0':l}">${l==' '?'\u00a0':l}</span>`).join('')}</span>`});llenar();ajustar();iluminar()};
// En el celular el tamano se ajusta a la pantalla
const ajustar=()=>{if(!chico.matches)return;
 mn.style.setProperty('--s',Math.min(innerWidth*.125,64,(innerHeight-(innerHeight<481?190:400))/(ln.length-1)/1.2)+'px')};
// En la computadora, una luz roja desenfocada sigue al cursor de enlace en enlace
// Encabezado: un bloque de luz se desliza hasta la opción que mirás; en reposo queda como una línea bajo la página actual
const celdas=[...mn.querySelectorAll('a,.lang')];
const iluminar=a=>{const act=mn.querySelector('a[aria-current]'),d=a||act;foco.classList.toggle('sube',!!a);if(!d){foco.classList.remove('hay');return}
 const m=mn.getBoundingClientRect(),r=d.getBoundingClientRect(),nuevo=!foco.classList.contains('hay');if(nuevo)foco.style.transition='none';
 foco.style.width=r.width+'px';foco.style.transform=`translateX(${r.left-m.left}px)`;if(nuevo){foco.getBoundingClientRect();foco.style.transition=''}foco.classList.add('hay')};
celdas.forEach(a=>{a.addEventListener('pointerenter',e=>e.pointerType=='mouse'&&iluminar(a));a.addEventListener('focus',()=>a.matches(':focus-visible')&&iluminar(a));a.addEventListener('blur',()=>iluminar())});mn.addEventListener('pointerleave',()=>iluminar());
const abrir=o=>{mn.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?t('Cerrar menú','Close menu'):t('Abrir menú','Open menu'));document.body.style.overflow=o?'hidden':'';document.querySelectorAll('main,footer').forEach(e=>e.inert=o)};
mb.onclick=()=>abrir(!mn.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key=='Escape'&&mn.classList.contains('open')){abrir(false);mb.focus()}});
addEventListener('pageshow',()=>abrir(false));oye(chico,'change',()=>abrir(false));
let an0=innerWidth;addEventListener('resize',()=>{if(innerWidth!=an0){an0=innerWidth;ajustar();iluminar()}});
titulos();letras();document.fonts.ready.then(()=>{ajustar();iluminar()});
document.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',()=>{titulos();letras();window.TGfotos?.();mb.setAttribute('aria-label',mn.classList.contains('open')?t('Cerrar menú','Close menu'):t('Abrir menú','Open menu'))}));
// Portada: una luz roja atraviesa las letras. Sigue al cursor; en el celular pasea sola.
const ct=$('cartel');
if(ct&&!calmo){let x=.8,y=.3,tx=x,ty=y,px=0,py=0,raton=0,id=0;const he=ct.parentNode;
 he.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const b=ct.getBoundingClientRect();tx=(e.clientX-b.left)/b.width;ty=(e.clientY-b.top)/b.height;raton=performance.now()});
 const mover=n=>{id=requestAnimationFrame(mover);if(!raton||n-raton>4000){tx=.5+.5*Math.sin(n*.00042+1);ty=chico.matches?.33+.3*Math.sin(n*.00061):.5+.4*Math.sin(n*.00057)}
  x+=(tx-x)*.07;y+=(ty-y)*.07;px+=((.5-x)*2-px)*.1;py+=((.5-y)*2-py)*.1;
  he.style.setProperty('--x',(x*100).toFixed(1)+'%');he.style.setProperty('--y',(y*100).toFixed(1)+'%');he.style.setProperty('--px',px.toFixed(3));he.style.setProperty('--py',py.toFixed(3))};
 new IntersectionObserver(([e])=>{cancelAnimationFrame(id);if(e.isIntersecting)id=requestAnimationFrame(mover)}).observe(he)}
// Portada: al bajar, la foto se achica hasta quedar como un cuadro y el nombre entra por los costados
const tramo=document.querySelector('.tramo');
document.querySelector('.halo')?.append(...[...document.querySelectorAll('.blanca svg')].map(e=>e.cloneNode(true)));
// Tarjetas que flotan alrededor del cuadro
if(tramo&&!calmo)tramo.firstElementChild.insertAdjacentHTML('beforeend',[0,2,5].map((n,i)=>{const s=DATOS.sets[n];return s?`<a class="flo f${i}" href="escuchar.html"><img ${TGimg(s.foto)} alt=""><span>${s.con||s.lugar}</span></a>`:''}).join(''));
if(tramo&&!calmo){const he=tramo.firstElementChild;let q=-1;
 const f=()=>{const n=Math.min(1,Math.max(0,scrollY/(innerHeight*1.05)));if(n==q)return;q=n;he.style.setProperty('--q',(n*n*(3-2*n)).toFixed(4));he.classList.toggle('cuadro',n>.35)};
 addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
// Historial: el año queda fijo y sus numeros giran; el año que miras se enciende
if($('rueda')&&$('past')){const ru=$('rueda');ru.innerHTML='<span><i>'+[0,1,2,3,4,5,6,7,8,9].join('</i><i>')+'</i></span>';ru.innerHTML=ru.innerHTML.repeat(4);
 let act='';const f=()=>{const gs=[...$('past').children],y=innerHeight*(chico.matches?.42:.5);let g=gs[0];for(const e of gs)if(e.getBoundingClientRect().top<y)g=e;
  gs.forEach(e=>e.classList.toggle('on',e==g));const a=g?.querySelector('h3').textContent.trim().slice(-4);if(a&&a!=act){act=a;[...ru.children].forEach((c,i)=>c.style.setProperty('--d',a[i]))}};
 addEventListener('scroll',f,{passive:true});addEventListener('resize',f);document.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',f));f()}
// Bajada suave con la rueda, solo en computadora
if(!calmo&&matchMedia('(hover:hover) and (pointer:fine)').matches){let meta=0,y=0,id=0,t0=0,ult=-1;
 const paso=n=>{const dt=Math.min(50,n-t0||16);t0=n;if(ult>=0&&Math.abs(scrollY-ult)>2){id=0;ult=-1;return}
  y+=(meta-y)*(1-Math.exp(-dt/115));const fin=Math.abs(meta-y)<.6;scrollTo({top:fin?meta:y,behavior:'instant'});ult=scrollY;if(fin){id=0;ult=-1}else id=requestAnimationFrame(paso)};
 addEventListener('wheel',e=>{if(e.defaultPrevented||e.target.closest?.('.cola')||e.ctrlKey||e.shiftKey||e.metaKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.target.closest?.('textarea,select')||document.documentElement.classList.contains('entrar')||document.body.style.overflow=='hidden')return;
  e.preventDefault();if(!id){y=meta=scrollY;ult=-1}meta=Math.min(document.documentElement.scrollHeight-innerHeight,Math.max(0,meta+e.deltaY*(e.deltaMode==1?32:e.deltaMode==2?innerHeight*.9:1)));if(!id){t0=performance.now();id=requestAnimationFrame(paso)}},{passive:false})}
// Desenfoque momentaneo: aparece con el scroll rapido y se va solo al frenar.
if(!calmo){
 const DESDE=1.1,TOPE=4.5,FUERZA=innerWidth<800?3:5;  // velocidad en px por milisegundo; fuerza en px
 const root=document.documentElement,vis=new Set();
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)vis.add(e.target);else{vis.delete(e.target);e.target.style.filter=''}}));
 const mirar=()=>{io.disconnect();vis.clear();document.querySelectorAll('.p i[data-f]').forEach(e=>io.observe(e))};
 let v=.9,meta=0,y0=scrollY,t0=0,quieto=0,andando=false;
 const paso=now=>{const dt=t0?Math.min(64,Math.max(4,now-t0)):16,y=scrollY;t0=now;quieto=y==y0?quieto+1:0;
  meta=Math.min(1,Math.max(0,(Math.abs(y-y0)/dt-DESDE)/(TOPE-DESDE)));y0=y;
  v+=(meta-v)*(1-Math.exp(-dt/(meta>v?70:190)));
  if(v<.012&&!meta)v=0;
  root.style.setProperty('--v',v.toFixed(3));
  window.TGv=v;vis.forEach(e=>e.style.filter=v?`blur(${(v*FUERZA*(e.dataset.f||.7)).toFixed(1)}px)`:'');
  if(v||quieto<12)requestAnimationFrame(paso);else andando=false};
 const arrancar=()=>{if(!andando){andando=true;t0=quieto=0;requestAnimationFrame(paso)}};
 addEventListener('scroll',arrancar,{passive:true});
 document.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',mirar));
 mirar();arrancar();
}
}
