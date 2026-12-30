// Cursor "la puerta": el punto marca siempre el lugar exacto. Dos pilares lo acompañan, abrazan lo que se puede tocar
// y lo iluminan; al hacer clic la puerta se cierra y se abre. El color se elige segun el fondo. Solo con mouse.
if(window.gsap&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const crear=(c,h)=>{const e=document.createElement('div');e.className=c;e.setAttribute('aria-hidden','true');e.innerHTML=h;document.body.append(e);return e};
 const luz=crear('p-luz',''),pu=crear('puerta','<i></i><i></i>'),rot=crear('rotulo','<span></span>'),pto=crear('punto',''),[iz,de]=pu.children,txt=rot.firstChild,todo=[luz,pu,rot,pto],raiz=document.documentElement;
 const t=(es,en)=>raiz.lang=='en'?en:es;
 const TOCA='a,button,summary,label,[role=button],[data-a],[data-s] .tapa',ANCHO=24,ALTO=30;
 let mx=0,my=0,x=0,y=0,w=ANCHO,h=ALTO,giro=0,golpe=0,vivo=false,obj=null,modo='',ultimo=null,arriba=false;
 // Claro u oscuro: se busca el primer fondo solido. Sobre fotos va blanco con borde negro
 const claro=e=>{if(e.closest('.pista'))return false;for(;e&&e!=raiz;e=e.parentElement){if(e.matches('.ft,.tapa,.cara,.ph,.promo,.sonido,.cola,.asa,.marco,.strip'))return false;const c=getComputedStyle(e).backgroundColor.match(/[\d.]+/g)||[];if(c.length>2&&(c[3]??1)>.5)return +c[0]*.3+c[1]*.59+c[2]*.11>140}return false};
 const cartel=e=>{
  if(e.closest('.pista,.lk,.cola'))return'';
  const c=e.closest('[data-a]');if(c)return c.matches('.sonando')?t('Pausa','Pause'):t('Escuchar','Play');
  if(e.closest('.set'))return e.closest('.tapa')?t('Ver set','Watch set'):'';
  if(e.closest('.disco'))return e.closest('[data-sp]')?t('Escuchar','Listen'):t('Abrir','Open');
  if(e.closest('.trio a'))return t('Ver video','Watch');return''};
 const mirar=e=>{
  if(!e?.closest)return;ultimo=e;
  vivo=!e.closest('input,textarea,select,iframe,video');todo.forEach(p=>p.classList.toggle('va',vivo));if(!vivo)return;
  const q=e.closest(TOCA),sirve=q&&!q.closest('.suena')&&!q.matches('[data-disabled],:disabled');obj=null;modo='';arriba=false;let s='';
  if(sirve){const r=q.getBoundingClientRect();s=cartel(q);
   if(!s&&r.width<400&&r.height<110){modo='abraza';obj=q;if(!q.matches('.c-pl')&&!q.innerText?.trim()&&q.getAttribute('aria-label')){s=q.getAttribute('aria-label');arriba=true}}
   else modo='abre'}
  if(s)txt.textContent=s;rot.classList.toggle('lleno',!!s);luz.classList.toggle('lleno',modo=='abraza');pto.classList.toggle('toca',!!sirve);
  pto.classList.toggle('negro',claro(e));pu.classList.toggle('negro',claro(modo=='abraza'?obj.parentElement:e))};
 addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;mx=e.clientX;my=e.clientY;
  if(!raiz.classList.contains('con-puerta')){raiz.classList.add('con-puerta');x=mx;y=my}
  pto.style.transform=`translate(${mx}px,${my}px)`;   // el punto va pegado al mouse, sin demora
  if(e.target!=ultimo||!vivo)mirar(e.target)},{passive:true});
 document.addEventListener('pointerover',e=>e.pointerType=='mouse'&&mirar(e.target));
 raiz.addEventListener('pointerleave',()=>{vivo=false;ultimo=null;todo.forEach(p=>p.classList.remove('va'))});
 addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'){golpe=1;pto.classList.remove('late');pto.offsetWidth;pto.classList.add('late')}});
 // La musica, el scroll o un cambio de pagina pueden dejar otra cosa debajo del mouse
 const revisar=()=>raiz.classList.contains('con-puerta')&&ultimo&&mirar(document.elementFromPoint(mx,my));let espera;
 addEventListener('scroll',()=>{clearTimeout(espera);espera=setTimeout(revisar,60)},{passive:true});for(const n of['tg-sonido','tg-pagina','click'])addEventListener(n,()=>setTimeout(revisar,40));
 gsap.ticker.add((_,dt)=>{
  if(!vivo)return;if(obj&&!obj.isConnected)revisar();
  let ax=mx,ay=my,aw=ANCHO+(window.TGb||0)*14,ah=ALTO,r;
  if(modo=='abraza'&&obj?.isConnected){r=obj.getBoundingClientRect();ax=r.left+r.width/2;ay=r.top+r.height/2;aw=r.width+10;ah=obj.matches('.top nav a:not(.btn),p a')?Math.min(36,r.height+8):r.height+8}
  else if(modo=='abre'){aw=58;ah=40}
  golpe*=Math.exp(-dt/110);const cierre=1-.35*golpe;
  const k=1-Math.exp(-dt/38),kw=1-Math.exp(-dt/55),vx=ax-x;
  x+=vx*k;y+=(ay-y)*k;w+=(aw*(r?1-.12*golpe:cierre)-w)*kw;h+=(ah-h)*kw;
  giro+=((r?0:Math.max(-12,Math.min(12,vx*.25)))-giro)*kw;
  const tr=l=>`translate(${x+l*w/2}px,${y}px) translate(-50%,-50%) skewX(${-giro}deg)`;
  iz.style.transform=tr(-1);de.style.transform=tr(1)+' scaleX(-1)';iz.style.height=de.style.height=h+'px';
  luz.style.width=Math.max(0,w-6)+'px';luz.style.height=h+'px';luz.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;
  // El cartel cuelga de la puerta, nunca tapa el punto, y no se sale de la pantalla
  const m=txt.offsetWidth/2+8,rx=Math.max(m,Math.min(innerWidth-m,x)),alto=h/2+26,ry=arriba?(y-alto<24?y+alto:y-alto):(y+alto>innerHeight-24?y-alto:y+alto);
  rot.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`});
}
