// Pagina de links (reemplaza al Linktree). El orden se arma en "links" de datos.js; titulos y fotos salen de las mismas listas del sitio.
{
const $=i=>document.getElementById(i),IMG='assets/img/',D=DATOS;
D.pistas=[...D.audio,...D.musica.filter(m=>m.sc)];
let L='es';try{L=localStorage.getItem('tg-lang')||'es'}catch{}
const t=(es,en)=>L=='en'?en:es;
const MES={es:['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],en:['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec']};
const now=new Date(),hoy=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
const prox=D.fechas.filter(f=>f.dia>=hoy).sort((a,b)=>a.dia<b.dia?-1:1)[0];
const ICONO={youtube:'youtube',youtu:'youtube',spotify:'spotify',soundcloud:'soundcloud'},donde=u=>Object.keys(ICONO).find(k=>u.includes(k));
const baja='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>',va='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17L17 7M8.5 7H17v8.5"/></svg>';
const icono=u=>{const d=donde(u);return u.includes('hypeddit')?baja:d?`<svg width="22" height="22" aria-hidden="true"><use href="${IMG}iconos.svg#${ICONO[d]}"/></svg>`:va};
const dato=x=>{
 if(x.set!=null){const s=D.sets[x.set];return{foto:s.foto,titulo:s.con?t('Con ','With ')+s.con:s.lugar,sub:s.lugar+', '+s.cuando.split('/').pop(),link:'https://www.youtube.com/watch?v='+s.yt}}
 if(x.audio!=null){const a=D.audio[x.audio];return{foto:a.foto,titulo:a.titulo,sub:t(a.es,a.en),a:D.pistas.indexOf(a)}}
 const m=x.musica!=null?D.musica[x.musica]:x;return{foto:m.foto,titulo:m.titulo,sub:t(m.es,m.en)+(x.gratis?t('. Descarga gratis','. Free download'):''),link:m.sp&&!m.sp.startsWith('artist')?'https://open.spotify.com/'+m.sp:m.link}};
const fila=(x,i)=>{const d=dato(x),dentro=`<span class="f"><img src="${IMG+(d.foto||'icon.png')}" alt="" loading="lazy" width="72" height="72"></span><span class="x"><b>${d.titulo}</b><small>${d.sub}</small></span>`;
 return d.a!=null?`<div class="lk" data-a="${d.a}" style="--i:${i}"><button type="button">${dentro}<span class="tr" aria-hidden="true"></span></button></div>`:`<a class="lk" href="${d.link}" style="--i:${i}">${dentro}<span class="ir">${icono(d.link)}</span></a>`};
const armar=()=>{document.documentElement.lang=L;
 document.querySelectorAll('[data-en]').forEach(e=>{e.dataset.es??=e.innerHTML;e.innerHTML=L=='en'?e.dataset.en:e.dataset.es});
 document.querySelectorAll('.lang').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==L));document.querySelectorAll('.tema').forEach(TGtema);
 if(prox){const[y,m,d]=prox.dia.split('-');$('fecha-l').innerHTML=`<a class="fecha-l" href="${prox.entradas||'fechas.html'}"><span class="d"><b>${+d}</b><i>${MES[L][m-1]}</i></span><span class="x"><small>${t('Próxima fecha','Next date')}</small><b>${prox.lugar}</b><small>${prox.ciudad}</small></span><span class="ir">${prox.entradas?t('Entradas','Tickets'):va}</span></a>`}
 for(const k of['sets','musica'])$('l-'+k).innerHTML=D.links[k].map(fila).join('')};
armar();
document.querySelectorAll('.lang').forEach(b=>b.onclick=()=>{L=b.dataset.l;try{localStorage.setItem('tg-lang',L)}catch{}armar();dispatchEvent(new Event('tg-pagina'))});
// El cursor de la puerta solo hace falta con mouse
if(matchMedia('(hover:hover) and (pointer:fine)').matches){const s=u=>new Promise(r=>{const e=document.createElement('script');e.src='assets/js/'+u;e.onload=r;document.body.append(e)});addEventListener('load',()=>s('gsap.min.js').then(()=>s('cursor.js')))}
}
