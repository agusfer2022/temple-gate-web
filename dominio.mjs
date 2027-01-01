// Arma la copia para el hosting del cliente: node dominio.mjs <carpeta> [https://templegatemusic.com/]
// Permite que Google la encuentre, cambia las direcciones de prueba por las reales y suma sitemap y robots.
import {cpSync,readdirSync,readFileSync,rmSync,writeFileSync,existsSync} from 'node:fs';
const [,,sale,dom='https://templegatemusic.com/']=process.argv,PRUEBA='https://agusfer2022.github.io/temple-gate-web/';
if(!sale||existsSync(sale)){console.error('Indicá una carpeta nueva, que todavía no exista.');process.exit(1)}
cpSync('.',sale,{recursive:true,filter:f=>!/(^|[\\/])(\.git|\.gitignore|\.nojekyll|node_modules|formulario|README\.md|dominio\.mjs)$/.test(f)});
const paginas=['index','fechas','escuchar','duo','booking','links'],url=n=>dom+(n=='index'?'':n+'.html');
for(const f of readdirSync(sale).filter(f=>f.endsWith('.html'))){const n=f.slice(0,-5);let s=readFileSync(`${sale}/${f}`,'utf8').replaceAll(PRUEBA,dom).replaceAll('/temple-gate-web/','/').replace(/<p class="s legal"[^>]*>.*?<\/p>/s,'');
 if(paginas.includes(n))s=s.replace(/<meta name="robots"[^>]*>(<!--.*?-->)?\n?/,'').replace('</title>',`</title>\n<link rel="canonical" href="${url(n)}"><meta property="og:url" content="${url(n)}">`);
 writeFileSync(`${sale}/${f}`,s)}
writeFileSync(sale+'/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paginas.map(n=>`<url><loc>${url(n)}</loc></url>`).join('')}</urlset>\n`);
writeFileSync(sale+'/robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${dom}sitemap.xml\n`);
console.log('Lista en '+sale);
