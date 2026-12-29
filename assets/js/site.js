{
const $=i=>document.getElementById(i),IMG='assets/img/',MAIL='fran@estamosfelices.com.ar';
const MES={es:['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],en:['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec']};
let L='es',sel=0,playing=false;
try{L=localStorage.getItem('tg-lang')||'es'}catch{}
const t=(es,en)=>L=='en'?en:es,con=s=>s?t('con ','with ')+s:'';
const swap=s=>L=='en'?s.replace(', con ',', with ').replace('Año Nuevo','New Year'):s;
const now=new Date(),hoy=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
const prox=DATOS.fechas.filter(f=>f.dia>=hoy).sort((a,b)=>a.dia<b.dia?-1:1);
const dm=d=>{const[y,m,a]=d.split('-');return{a:+a,m:MES[L][m-1],y}};
const put=(id,h)=>{if($(id))$(id).innerHTML=h()};
// Titulo del set: primero con quien tocaron, que es lo que los distingue
const nom=s=>s.con?t('Con ','With ')+s.con:s.lugar,sub=s=>(s.con?s.lugar+', ':'')+s.cuando;
const ics=f=>{const d=f.dia.replaceAll('-',''),e=new Date(f.dia+'T12:00');e.setDate(e.getDate()+1);const z=[e.getFullYear(),String(e.getMonth()+1).padStart(2,'0'),String(e.getDate()).padStart(2,'0')].join(''),x=s=>s.replace(/[,;]/g,'\\$&');
 return'data:text/calendar;charset=utf-8,'+encodeURIComponent(['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Temple Gate//ES','BEGIN:VEVENT','UID:'+d+'@templegate','DTSTAMP:'+d+'T000000Z','DTSTART;VALUE=DATE:'+d,'DTEND;VALUE=DATE:'+z,'SUMMARY:'+x('Temple Gate, '+f.lugar),'LOCATION:'+x(f.ciudad),'END:VEVENT','END:VCALENDAR'].join('\r\n'))};
const rows=a=>a.map(r=>`<a class="rel" href="${r.link}"><h3>${r.titulo}</h3><span class="s">${t(r.es,r.en)}</span><u>${r.boton}</u></a>`).join('');
const pick=(i,go)=>{const s=DATOS.sets[i],b=$('big');sel=i;playing=go;
 b.innerHTML=go?`<iframe src="https://www.youtube-nocookie.com/embed/${s.yt}?autoplay=1&rel=0" title="${s.lugar}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
 :`<img src="${IMG+s.foto}" alt=""><div><span><h3>${nom(s)}</h3><span class="s">${sub(s)}</span></span><span class="play"></span></div>`;
 b.setAttribute('aria-label',t('Reproducir ','Play ')+nom(s)+', '+sub(s));
 if(!go){b.classList.add('sw');requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.remove('sw')))}
 [...$('list').children].forEach((x,j)=>x.setAttribute('aria-pressed',i==j))};
const draw=()=>{
 document.documentElement.lang=L;
 document.querySelectorAll('[data-en]').forEach(e=>{e.dataset.es??=e.innerHTML;e.innerHTML=L=='en'?e.dataset.en:e.dataset.es});
 document.querySelectorAll('.lang').forEach(b=>{b.textContent=t('EN','ES');b.setAttribute('aria-label',t('Switch to English','Cambiar a español'))});
 put('next',()=>{if(!prox[0]){$('next').style.display='none';return''}const f=prox[0],x=dm(f.dia);return`<b>${x.a}<br>${x.m}</b><span>${t('Próxima fecha','Next date')}<strong>${f.lugar}</strong>${f.ciudad}</span>`});
 put('gigs',()=>prox.map(f=>{const x=dm(f.dia);return`<div class="gig"><div class="d">${x.a} ${x.m}<small>${x.y}</small></div><h3>${f.lugar}</h3><p>${f.ciudad}<br><span class="s">${con(f.con)}</span></p><div class="act">${f.entradas?`<a class="btn w" href="${f.entradas}">${t('Entradas','Tickets')}</a>`:''}<a class="btn o" download="temple-gate-${f.dia}.ics" href="${ics(f)}">${t('Agendar','Add to calendar')}</a></div></div>`}).join('')||`<p>${t('No hay fechas anunciadas por ahora.','No dates announced right now.')} <a href="booking.html">${t('Llevalos a tu ciudad','Bring them to your city')}</a></p>`);
 const h={...DATOS.historial};DATOS.fechas.filter(f=>f.dia<hoy).forEach(f=>{const y=f.dia.slice(0,4);h[y]=[f.lugar+', '+f.ciudad+(f.con?', con '+f.con:''),...(h[y]||[])]});
 const ys=Object.keys(h).sort().reverse(),yr=a=>a.map(y=>`<div><b>${y}</b><ul>${h[y].map(s=>`<li>${swap(s)}</li>`).join('')}</ul></div>`).join('');put('past',()=>yr(ys.slice(0,2)));put('past2',()=>yr(ys.slice(2)));
 put('rels',()=>rows(DATOS.musica.slice(0,+$('rels').dataset.max||99)));put('audio',()=>`<b style="padding:10px 0">${t('Solo audio','Audio only')}</b>`+DATOS.audio.map(a=>`<a href="${a.link}">${a.titulo}, ${t(a.es,a.en)[0].toLowerCase()+t(a.es,a.en).slice(1)}</a>`).join(''));
 put('trio',()=>DATOS.apoyo.map(a=>`<a href="https://www.youtube.com/watch?v=${a.yt}"><img src="${IMG+a.foto}" alt="" loading="lazy"><h3>${a.quien}</h3><p class="s">${t(a.es,a.en)}</p></a>`).join(''));
 if($('list')){$('list').innerHTML=DATOS.sets.slice(0,+$('list').dataset.max||99).map(s=>`<button type="button"><b>${nom(s)}</b><span>${s.dura}</span><span>${sub(s)}</span></button>`).join('');[...$('list').children].forEach((b,i)=>b.onclick=()=>pick(i,playing));if(!playing)pick(sel,false);else [...$('list').children].forEach((x,j)=>x.setAttribute('aria-pressed',sel==j))}
};
draw();
if($('big'))$('big').onclick=()=>playing||pick(sel,true);
document.querySelectorAll('.lang').forEach(b=>b.onclick=()=>{L=t('en','es');try{localStorage.setItem('tg-lang',L)}catch{}draw()});
const copy=async(b,s)=>{try{await navigator.clipboard.writeText(s);b.textContent=t('Copiado','Copied')}catch{b.textContent=t('No se pudo copiar','Could not copy')}setTimeout(()=>b.textContent=t(b.dataset.es,b.dataset.en),1800)};
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copy(b,b.dataset.copy[0]=='#'?$(b.dataset.copy.slice(1)).textContent:b.dataset.copy));
if($('form')){const v=i=>$('f-'+i).value.trim(),txt=()=>[t('Fecha: ','Date: ')+v('fecha'),t('Ciudad: ','City: ')+v('ciudad'),t('Lugar: ','Venue: ')+v('lugar'),t('Capacidad: ','Capacity: ')+v('cap'),'',v('msg')].join('\n').trim();
 $('form').onsubmit=e=>{e.preventDefault();location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Booking Temple Gate, '+v('ciudad')+' '+v('fecha'))}&body=${encodeURIComponent(txt())}`};
 $('copyreq').onclick=e=>copy(e.currentTarget,txt())}
// Menu del celular
const mb=$('burger'),mn=$('menu'),abrir=o=>{mn.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
mb.onclick=()=>abrir(!mn.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key=='Escape'&&mn.classList.contains('open')){abrir(false);mb.focus()}});
addEventListener('pageshow',()=>abrir(false));matchMedia('(min-width:801px)').addEventListener('change',()=>abrir(false));
// Desenfoque momentaneo: aparece con el scroll rapido y se va solo al frenar.
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const DESDE=1.1,TOPE=4.5,FUERZA=innerWidth<800?8:12;  // velocidad en px por milisegundo; fuerza en px
 const root=document.documentElement,vis=new Set();
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)vis.add(e.target);else{vis.delete(e.target);e.target.style.filter=''}}));
 const mirar=()=>document.querySelectorAll('h2,.wide,.trio img,.big,.gig .d,.names,.city,.rel h3').forEach(e=>io.observe(e));
 let v=.9,meta=0,y0=scrollY,t0=0,quieto=0,andando=false;
 const paso=now=>{const dt=t0?Math.min(64,Math.max(4,now-t0)):16,y=scrollY;t0=now;quieto=y==y0?quieto+1:0;
  meta=Math.min(1,Math.max(0,(Math.abs(y-y0)/dt-DESDE)/(TOPE-DESDE)));y0=y;
  v+=(meta-v)*(1-Math.exp(-dt/(meta>v?70:190)));
  if(v<.012&&!meta)v=0;
  root.style.setProperty('--v',v.toFixed(3));
  vis.forEach(e=>e.style.filter=v&&!e.querySelector('iframe')?`blur(${(v*FUERZA).toFixed(1)}px)`:'');
  if(v||quieto<12)requestAnimationFrame(paso);else andando=false};
 const arrancar=()=>{if(!andando){andando=true;t0=quieto=0;requestAnimationFrame(paso)}};
 addEventListener('scroll',arrancar,{passive:true});
 document.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',mirar));
 mirar();arrancar();
}
}
