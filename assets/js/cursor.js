// Cursor "la puerta": dos pilares y un punto. El punto es el cursor real; los pilares lo siguen y se abren
// alrededor de lo que se puede tocar. En las tarjetas dejan ver que pasa al hacer clic. Solo con mouse.
if(window.gsap&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const crear=(c,h)=>{const e=document.createElement('div');e.className=c;e.setAttribute('aria-hidden','true');e.innerHTML=h;document.body.append(e);return e};
 const rot=crear('rotulo','<span></span>'),pu=crear('puerta','<i></i><i></i><b></b>'),[iz,de,pto]=pu.children,txt=rot.firstChild;
 const t=(es,en)=>document.documentElement.lang=='en'?en:es;
 const TOCA='a,button,summary,label,[role=button],[data-a],[data-s] .tapa',R={w:20,h:26};
 let mx=0,my=0,x=0,y=0,w=0,h=R.h,giro=0,vivo=false,obj=null,modo='',apretado=false;
 const cartel=e=>{
  if(e.closest('.pista,.lk'))return'';
  const c=e.closest('[data-a]');if(c)return c.matches('.sonando')?t('Pausa','Pause'):t('Escuchar','Play');
  if(e.closest('.set'))return e.closest('.tapa')?t('Ver set','Watch set'):'';
  if(e.closest('.disco'))return e.closest('[data-sp]')?t('Escuchar','Listen'):t('Abrir','Open');
  if(e.closest('.trio a'))return t('Ver video','Watch');return''};
 const mirar=e=>{
  if(!e||!e.closest)return;
  const escribe=e.closest('input,textarea,select,iframe,video');vivo=!escribe;pu.classList.toggle('va',vivo);
  obj=null;modo='';let s='';
  if(vivo){const q=e.closest(TOCA);if(q&&!q.closest('.suena')){s=cartel(q);if(s)modo='cartel';else{const r=q.getBoundingClientRect();obj=q;modo=r.width<340&&r.height<96?'abraza':'abre'}}}
  if(s)txt.textContent=s;rot.classList.toggle('va',!!s);pu.classList.toggle('sin',modo=='abraza'||!!s)};
 addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;
  if(!document.documentElement.classList.contains('con-puerta')){document.documentElement.classList.add('con-puerta');x=e.clientX;y=e.clientY;mirar(e.target)}
  mx=e.clientX;my=e.clientY},{passive:true});
 document.addEventListener('pointerover',e=>e.pointerType=='mouse'&&mirar(e.target));
 document.documentElement.addEventListener('pointerleave',()=>{vivo=false;pu.classList.remove('va');rot.classList.remove('va')});
 addEventListener('pointerdown',()=>apretado=true);for(const n of['pointerup','pointercancel','dragend','blur'])addEventListener(n,()=>apretado=false);
 // Al cambiar la musica o moverse la pagina, lo que esta debajo del mouse puede ser otro
 const revisar=()=>vivo&&mirar(document.elementFromPoint(mx,my));let espera;
 addEventListener('scroll',()=>{clearTimeout(espera);espera=setTimeout(revisar,90)},{passive:true});addEventListener('tg-sonido',()=>setTimeout(revisar,30));
 gsap.ticker.add((_,dt)=>{
  if(!vivo&&!pu.classList.contains('va'))return;
  let ax=mx,ay=my,aw=R.w+(window.TGb||0)*16,ah=R.h;
  if(modo=='abraza'&&obj?.isConnected){const r=obj.getBoundingClientRect();ax=r.left+r.width/2+(mx-r.left-r.width/2)*.12;ay=r.top+r.height/2+(my-r.top-r.height/2)*.12;aw=r.width+14;ah=obj.matches('.btn,button')?r.height+10:Math.min(34,r.height+8)}
  else if(modo=='abre'){aw=46;ah=30}else if(modo=='cartel'){aw=txt.offsetWidth+6;ah=46}
  if(apretado){aw*=.8;ah*=.92}
  const k=1-Math.exp(-dt/(modo=='abraza'?75:55)),kw=1-Math.exp(-dt/85),vx=ax-x;
  x+=vx*k;y+=(ay-y)*k;w+=(aw-w)*kw;h+=(ah-h)*kw;
  const g=modo=='abraza'?0:Math.max(-16,Math.min(16,vx*.22));giro+=(g-giro)*kw;
  const tr=l=>`translate(${x+l*w/2}px,${y}px) translate(-50%,-50%) skewX(${-giro}deg)`;
  iz.style.transform=tr(-1);de.style.transform=tr(1)+' scaleX(-1)';iz.style.height=de.style.height=h+'px';
  pto.style.transform=`translate(${mx}px,${my}px) translate(-50%,-50%)`;
  rot.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;
  rot.style.clipPath=`inset(0 ${Math.max(0,(txt.offsetWidth-w)/2)}px)`});
}
