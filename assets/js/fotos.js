// Fotos vivas: cada <span class="ft"><img></span> recibe un lienzo que respira, recibe un haz de luz,
// se ondula bajo el cursor y deja estela con el scroll rapido. Si no hay WebGL queda la foto comun.
{
const LUZ=1,ONDA=.3,ESTELA=1;   // intensidad de cada efecto (0 lo apaga)
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FS=`precision highp float;uniform sampler2D A,B;uniform vec2 r,m;uniform float t,v,h,p,aA,aB,s;
vec2 cu(vec2 u,float a){float c=r.x/r.y;vec2 k=c>a?vec2(1.,a/c):vec2(c/a,1.);return (u-.5)*k+.5;}
float bn(float y){return fract(sin(floor(y*14.)*91.7+s)*437.5);}
vec3 to(vec2 u){float q=p*(1.-p)*4.;float d=(bn(u.y)-.5)*q*.5;
 vec3 a=texture2D(A,cu(u+vec2(d,0.),aA)).rgb,b=texture2D(B,cu(u-vec2(d*.6,0.),aB)).rgb;return mix(a,b,smoothstep(0.,1.,p));}
void main(){vec2 u=gl_FragCoord.xy/r;u.y=1.-u.y;float c=r.x/r.y;vec2 o=u;
 float z=.90-.035*sin(t*.33+s);u=(u-.5)*z+.5+vec2(sin(t*.21+s*2.),cos(t*.17+s))*.022;
 vec2 d=(o-m)*vec2(c,1.);float l=length(d);u-=normalize(d+1e-4)*sin(l*22.-t*5.)*exp(-l*l*9.)*h*${(.018*ONDA).toFixed(4)};
 float e=v*${(.075*ESTELA).toFixed(4)}+.0012;vec3 k=vec3(0);float w=0.;for(int i=0;i<9;i++){float f=float(i)/8.-.5,g=1.-abs(f)*1.4;k+=to(u+vec2(f*e*2.,0.))*g;w+=g;}k/=w;
 float y=dot(k,vec3(.299,.587,.114));y=clamp((y-.5)*1.06+.5,0.,1.);
 float x=fract(t*.085+s*.37)*2.6-.8,b=exp(-pow((o.x*1.+(o.y-.5)*.45-x)*4.2,2.)),b2=exp(-pow((o.x-(o.y-.5)*.6-(1.-x)*1.)*7.,2.));
 float f=exp(-l*l*5.)*h;
 vec3 q=vec3(y)+(y*vec3(.62,.34,.33)+vec3(.02,0.,0.))*(b+f*.5)*${LUZ.toFixed(2)}+y*b2*.45*${LUZ.toFixed(2)};
 gl_FragColor=vec4(q,1);}`;
class Foto{
 constructor(){const c=this.c=document.createElement('canvas');c.className='fx';c.setAttribute('aria-hidden','true');const g=this.g=c.getContext('webgl',{alpha:false,antialias:false});if(!g)return;
  const sh=(k,s)=>{const x=g.createShader(k);g.shaderSource(x,s);g.compileShader(x);return x},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.bindAttribLocation(P,0,'a');g.linkProgram(P);
  if(!g.getProgramParameter(P,g.LINK_STATUS)){console.warn(g.getProgramInfoLog(P));this.g=null;return}
  g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  this.u={};for(const n of['A','B','r','m','t','v','h','p','aA','aB','s'])this.u[n]=g.getUniformLocation(P,n);
  this.tx=[0,1].map(()=>{const x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);return x});
  g.uniform1i(this.u.A,0);g.uniform1i(this.u.B,1);this.s=Foto.n=(Foto.n||0)+1.7;g.uniform1f(this.u.s,this.s);
  this.as=[1,1];this.p=1;this.h=this.H=0;this.m=[.5,.5];this.M=[.5,.5];this.t=this.s*3;this.lista=false;
  new ResizeObserver(()=>this.medir()).observe(c);
  new IntersectionObserver(([e])=>{this.ve=e.isIntersecting;cancelAnimationFrame(this.id);if(this.ve&&!quieto)this.id=requestAnimationFrame(x=>this.paso(x))}).observe(c)}
 medir(){const c=this.c,k=Math.min(devicePixelRatio||1,1.5);c.width=Math.max(2,Math.min(1800,c.clientWidth*k));c.height=Math.max(2,c.width*c.clientHeight/Math.max(1,c.clientWidth));this.g.viewport(0,0,c.width,c.height);if(this.lista)this.dibujar()}
 poner(ft){const im=ft.querySelector('img');this.ft=ft;ft.append(this.c);if(im.classList.contains('wide'))this.c.classList.add('wfx');
  const zona=ft.closest('a,button')||ft;zona.onpointermove=e=>{if(e.pointerType!='mouse')return;const b=ft.getBoundingClientRect();this.M=[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height];if(this.h<.02)this.m=[...this.M];this.H=1};zona.onpointerleave=()=>this.H=0;
  this.m=[.5,.5];const ya=()=>{if(!im.naturalWidth||this.ft!=ft)return;const g=this.g,sube=(i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.tx[i]);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);this.as[i]=im.naturalWidth/im.naturalHeight};
   sube(0);sube(1);this.p=1;
   this.im=im;this.lista=true;this.dibujar();ft.classList.add('viva')};
  im.complete&&im.naturalWidth?ya():im.addEventListener('load',ya,{once:true})}
 dibujar(){const g=this.g,u=this.u;g.uniform2f(u.r,this.c.width,this.c.height);g.uniform2f(u.m,...this.m);g.uniform1f(u.t,this.t);g.uniform1f(u.v,quieto?0:window.TGv||0);g.uniform1f(u.h,this.h);g.uniform1f(u.p,this.p);g.uniform1f(u.aA,this.as[0]);g.uniform1f(u.aB,this.as[1]);g.drawArrays(g.TRIANGLES,0,3)}
 paso(x){this.id=requestAnimationFrame(x=>this.paso(x));const d=Math.min(60,x-(this.x||x))/1000;this.x=x;if(!this.lista)return;this.t+=d;this.p=Math.min(1,this.p+d/.8);this.h+=(this.H-this.h)*Math.min(1,d*2.2);for(const i of[0,1])this.m[i]+=(this.M[i]-this.m[i])*Math.min(1,d*4);this.dibujar()}
}
// Solo las fotos a la vista tienen lienzo, y los lienzos se reutilizan: asi no se agota la placa del celular.
const MAXIMO=innerWidth<800?4:7,todas=[],vistas=new Set();
const soltar=f=>{f.ft?.classList.remove('viva');f.c.remove();f.c.classList.remove('wfx');f.lista=false;f.H=f.h=0;f.ft=null};
const repartir=()=>{todas.forEach(f=>{if(f.ft&&(!f.ft.isConnected||!vistas.has(f.ft)))soltar(f)});
 for(const ft of vistas){if(!ft.isConnected){vistas.delete(ft);continue}if(todas.some(f=>f.ft==ft))continue;
  let f=todas.find(f=>!f.ft);if(!f){if(todas.length>=MAXIMO)return;f=new Foto;if(!f.g)return;todas.push(f)}f.poner(ft)}};
const mira=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vistas.add(e.target):vistas.delete(e.target));repartir()},{rootMargin:'60px 0px'});
window.TGfotos=()=>{document.querySelectorAll('.ft').forEach(e=>mira.observe(e));repartir()};
TGfotos();
}
