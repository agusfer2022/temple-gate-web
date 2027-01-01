// Trae lo publicado desde el panel y recien ahi arranca el sitio. Si no hay respuesta, usa lo ultimo que vio o datos.js.
// La clave es publica: solo permite leer lo publicado.
window.TGbase={url:'https://gprkjchyrfyoahxppazu.supabase.co',clave:'sb_publishable_zYRuqOd-QW_znIghwBihxw_EYIbmTls'};
{const B=window.TGbase,ver=(()=>{try{return parent!=window&&!!parent.TGvista}catch{return false}})(); // vista previa dentro del panel
const leer=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
// Los textos entran como HTML: sin signos que puedan romper la pagina ni links raros
const limpio=v=>typeof v=='string'?/^\s*(javascript|data|vbscript):/i.test(v)?'':v.replace(/[<>]/g,'').replace(/"([^"]*)"/g,'“$1”').replace(/"/g,'”'):Array.isArray(v)?v.map(limpio):v&&typeof v=='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,limpio(x)])):v;
const vale=d=>d&&['fechas','sets','audio','musica','ultimo','promo','apoyo'].every(k=>Array.isArray(d[k]))&&d.links&&d.historial;
// Fotos del sitio (nombre de archivo) o subidas desde el panel (direccion completa)
window.TGimg=f=>`src="${/^https:/.test(f||'')?f:'assets/img/'+(f||'icon.png')}" crossorigin="anonymous"`;
// Fotos fijas del sitio: las cambiadas en el panel reemplazan a las de assets/img. Solo se aceptan las del propio panel
const FONDO={cabezas:'.c0::before,.tapa.c1::before',silla:'.c2::before,.tapa.c3::before',pista:'.promo::before'};
const buena=u=>typeof u=='string'&&u.startsWith(B.url+'/storage/v1/object/public/fotos/')&&/^[\w./:-]+$/.test(u)?u:'';
window.TGfotosFijas=(f=DATOS.fotos||{})=>{
 document.querySelectorAll('img[data-fija],img[src^="assets/img/"]').forEach(e=>{const k=e.dataset.fija||e.getAttribute('src').match(/^assets\/img\/(duo|cabezas|silla|cabina|azul|sala-roja|enc-escuchar|enc-duo|enc-booking)\.webp$/)?.[1];if(!k)return;const o='assets/img/'+k+'.webp',n=buena(f[k])||o;e.dataset.fija=k;if(e.getAttribute('src')==n)return;
  if(n!=o){e.crossOrigin='anonymous';e.onerror=()=>{e.onerror=null;e.src=o}}e.src=n});
 let s=document.getElementById('tg-fotos');const c=Object.entries(FONDO).filter(([k])=>buena(f[k])).map(([k,q])=>`${q}{background-image:url("${f[k]}")!important}`).join('');if(c||s){s||=document.head.appendChild(Object.assign(document.createElement('style'),{id:'tg-fotos'}));s.textContent=c}};
const guardado=ver?null:leer('tg-publicado');
const pedido=ver?Promise.resolve(leer('tg-borrador')):fetch(B.url+'/rest/v1/publicado?select=datos&apikey='+B.clave).then(r=>r.ok?r.json():null).then(j=>{const d=j?.[0]?.datos;if(!vale(d))return null;try{localStorage.setItem('tg-publicado',JSON.stringify(d))}catch{}return d}).catch(()=>null);
const listo=Promise.race([pedido,new Promise(r=>setTimeout(r,guardado?900:2500))]);
// Los links a sus redes estan escritos en el HTML: se cambian por los del panel
let base;const redes=()=>{for(const k in base){const de=base[k],a=DATOS.redes[k];if(!a||a==de)continue;
 document.querySelectorAll('a[href]').forEach(e=>{if(e.getAttribute('href')==de)e.href=a});
 if(k=='spotify'||k=='soundcloud')document.querySelectorAll('.embeds iframe').forEach(f=>{const s=f.getAttribute('src')||'';if(k=='spotify'&&s==de.replace('.com/','.com/embed/')+'?theme=0')f.src=a.replace('.com/','.com/embed/')+'?theme=0';if(k=='soundcloud'&&s.includes('users%2F330541337'))f.src=s.replace(/url=[^&]*/,'url='+encodeURIComponent(a))})}};
addEventListener('tg-pagina',redes);
addEventListener('DOMContentLoaded',async()=>{
 const espera=[...document.querySelectorAll('script[type=tg]')];
 for(const s of espera){const l=document.createElement('link');l.rel='preload';l.as='script';l.href=s.getAttribute('src');document.head.append(l)}
 base={...DATOS.redes};if(vale(guardado))TGfotosFijas(guardado.fotos||{});const d=await listo||guardado;if(vale(d)){Object.assign(DATOS,limpio(d));DATOS.vivo=!ver}
 TGfotosFijas();
 for(const s of espera){const n=document.createElement('script');n.async=false;n.src=s.getAttribute('src');if(s==espera.at(-1))n.onload=redes;document.body.append(n)}
 if(!espera.length)redes()});}
