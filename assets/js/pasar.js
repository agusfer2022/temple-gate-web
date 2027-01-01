// Pasar de pagina sin recargar: se cambia el contenido y el reproductor flotante queda intacto, asi la musica no se corta.
// Si algo falla, el enlace funciona como siempre. Los scripts de FIJOS corren una sola vez; los demas, en cada pagina.
{
const FIJOS=/(gsap|ScrollTrigger|lottie_light)\.min\.js|(datos|sonido|cursor|pasar|tema|contenido|contar)\.js/,raiz=document.documentElement;
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,espera=ms=>new Promise(r=>setTimeout(r,ms));
const limpia=u=>{u=new URL(u,location.href);return u.origin+u.pathname.replace(/index\.html$/,'')};
const guardadas=new Map(),traer=u=>{const k=limpia(u);if(!guardadas.has(k)){const p=fetch(k).then(r=>{if(!r.ok)throw Error(r.status);return r.text()});p.catch(()=>guardadas.delete(k));guardadas.set(k,p)}return guardadas.get(k)};
const voz=document.createElement('div');voz.className='sr';voz.setAttribute('role','status');document.body.append(voz);
let turno=0,actual=limpia(location.href),reloj=0,cola=Promise.resolve();
const correr=src=>new Promise((ok,mal)=>{const s=document.createElement('script');s.src=src;s.onload=()=>{s.remove();ok()};s.onerror=mal;document.body.append(s)});
const cambiar=async(url,y,yo)=>{
 raiz.classList.add('pasando');
 const [html]=await Promise.all([traer(url),espera(quieto?0:240)]);if(yo!=turno)return;
 const d=new DOMParser().parseFromString(html,'text/html'),partes=['.top','main','.foot'],nuevas=partes.map(q=>d.querySelector(q)),viejas=partes.map(q=>document.querySelector(q));
 if([...nuevas,...viejas].some(x=>!x))throw Error('pagina distinta');
 // Se apaga lo de la pagina anterior: oyentes, animaciones, formulario y lienzos
 document.querySelector('.agenda')?.remove();window.TGvida?.abort();window.TGvida=null;window.TGdesmontar?.();window.TGdesmontar=null;
 const lienzos=viejas.flatMap(v=>[...v.querySelectorAll('canvas')]);
 viejas.forEach(v=>v.querySelectorAll('.play,.ecu').forEach(e=>e.anim?.destroy()));
 raiz.classList.add('ya-entro');document.body.className=d.body.className;document.body.style.overflow='';
 viejas.forEach((v,i)=>v.replaceWith(document.adoptNode(nuevas[i])));window.TGfotosFijas?.();
 window.TGctx?.revert();window.TGctx=null;lienzos.forEach(c=>c.getContext('webgl')?.getExtension('WEBGL_lose_context')?.loseContext());
 document.title=d.title;const m='meta[name=description]';document.querySelector(m)?.setAttribute('content',d.querySelector(m)?.content||'');
 actual=limpia(url);scrollTo({top:0,behavior:'instant'});
 for(const s of d.querySelectorAll('script[src]'))if(!FIJOS.test(s.getAttribute('src')))await correr(s.getAttribute('src'));
 dispatchEvent(new Event('tg-pagina'));window.ScrollTrigger?.refresh();
 const h=url.includes('#')&&document.getElementById(url.split('#')[1]);if(h&&!y)h.scrollIntoView({behavior:'instant'});else scrollTo({top:y,behavior:'instant'});
 const ma=document.querySelector('main');ma.tabIndex=-1;ma.focus({preventScroll:true});voz.textContent=document.title;
 if(yo==turno)raiz.classList.remove('pasando')};
// De a uno: si tocan otro enlace mientras carga, gana el ultimo
const ir=(url,y=0)=>{const yo=++turno;clearTimeout(reloj);cola=cola.then(()=>yo==turno&&cambiar(url,y,yo)).catch(()=>{if(yo==turno)location.href=url;});return cola};
const enlace=e=>{const a=e.target.closest?.('a[href]');if(!a||a.target||a.hasAttribute('download')||a.dataset.sp||a.origin!=location.origin||!/(\/|\.html)$/.test(a.pathname))return null;return a};
if(location.protocol.startsWith('http')){
 history.scrollRestoration='manual';
 if(history.state?.y){const y=history.state.y,v=()=>scrollTo({top:y,behavior:'instant'});document.readyState=='complete'?requestAnimationFrame(v):addEventListener('load',v)}
 addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=enlace(e);if(!a)return;
  const misma=limpia(a.href)==actual;if(misma&&a.hash)return;e.preventDefault();
  if(misma){turno++;raiz.classList.remove('pasando');document.querySelector('#menu.open')&&document.getElementById('burger').click();scrollTo({top:0,behavior:quieto?'instant':'smooth'});return}
  history.replaceState({y:scrollY},'');history.pushState({y:0},'',a.href);ir(a.href)});
 for(const n of['pointerover','touchstart'])addEventListener(n,e=>{const a=enlace(e);if(a&&limpia(a.href)!=actual)traer(a.href).catch(()=>{})},{passive:true});
 addEventListener('popstate',e=>{if(limpia(location.href)!=actual||raiz.classList.contains('pasando'))ir(location.href,e.state?.y||0);else scrollTo({top:e.state?.y||0,behavior:'instant'})});
 addEventListener('scroll',()=>{clearTimeout(reloj);reloj=setTimeout(()=>{if(!raiz.classList.contains('pasando'))history.replaceState({y:scrollY},'')},300)},{passive:true});
}
}
