// Visitas: suma cantidades por dia (pagina, de donde llega, que suena). Sin cookies ni datos de las personas.
// No cuenta a quien usa el panel en este navegador, ni la vista previa, ni a los robots.
{const B=window.TGbase,no=(()=>{try{return parent!=window||!!localStorage.getItem('tg-panel')||navigator.webdriver||!/^https/.test(location.protocol)}catch{return true}})();
const mandar=p=>{if(!no&&p.length)fetch(B.url+'/rest/v1/rpc/contar',{method:'POST',keepalive:true,headers:{apikey:B.clave,'content-type':'application/json'},body:JSON.stringify({p})}).catch(()=>{})};
window.TGcontar=(...p)=>mandar(p);
const pagina=()=>{const a=location.pathname.split('/').pop().replace('.html','');return a==''||a=='index'?'inicio':/^(fechas|escuchar|duo|booking|links)$/.test(a)?a:''};
const origen=()=>{let r='';try{r=document.referrer&&new URL(document.referrer).hostname}catch{}const a=navigator.userAgent;
 return/Instagram/.test(a)||/instagram/.test(r)?'instagram':/FBAN|FBAV/.test(a)||/facebook/.test(r)?'facebook':!r?'directo':/google\./.test(r)?'google':/soundcloud/.test(r)?'soundcloud':/youtu/.test(r)?'youtube':/spotify/.test(r)?'spotify':'otro'};
let ult='';const ver=()=>{const q=pagina();if(q&&q==ult)return;ult=q;const p=q?['pagina:'+q]:[];let n=false;try{n=!sessionStorage.getItem('tg-visita');sessionStorage.setItem('tg-visita','1')}catch{}if(n)p.push('visita','origen:'+origen());mandar(p)};
ver();addEventListener('tg-pagina',ver);
// Que suena: una vez por tema y por visita
const temas=new Set();window.TGsuena=s=>{if(s&&!temas.has(s)){temas.add(s);mandar(['tema:'+s])}};
addEventListener('click',e=>{const a=e.target.closest?.('a,button');if(!a)return;if(a.closest('.gig,.promo,.fecha-l')&&a.matches('a[href^="http"]:not([href*="calendar"])')&&/entradas|tickets/i.test(a.textContent))mandar(['accion:entradas']);else if(a.closest('.agenda')||a.matches('a[href*=".ics"],a[href*="calendar.google"]'))mandar(['accion:agendar'])},true);
}
