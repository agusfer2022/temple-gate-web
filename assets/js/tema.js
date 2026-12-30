// Modo oscuro y modo claro. Va en el <head> para que la pagina ya aparezca en el modo elegido. Arranca en oscuro.
{const r=document.documentElement,poner=t=>{r.dataset.tema=t;let m=document.querySelector('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.append(m)}m.content=t=='light'?'#f2f2f0':'#080808';
 document.querySelectorAll('.tema').forEach(window.TGtema)};
let g='dark';try{if(localStorage.getItem('tg-tema')=='light')g='light'}catch{}
// Pone el nombre del boton segun el modo y el idioma
window.TGtema=b=>{const c=r.dataset.tema=='light',en=r.lang=='en',x=c?(en?'Dark mode':'Modo oscuro'):(en?'Light mode':'Modo claro');b.setAttribute('aria-label',x);const s=b.querySelector('span');if(s)s.textContent=x};
poner(g);
document.addEventListener('click',e=>{if(!e.target.closest?.('.tema'))return;const t=r.dataset.tema=='light'?'dark':'light';try{localStorage.setItem('tg-tema',t)}catch{}
 if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(()=>poner(t));else poner(t)});}
