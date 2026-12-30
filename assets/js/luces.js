// Fondo animado: haces de luz de boliche. Se dibuja en cada <canvas class="luces"> solo mientras esta en pantalla.
{
const VEL=1,CANT=7;                       // velocidad general y cantidad de haces (maximo 9)
const FS=`precision highp float;uniform vec2 r;uniform float t,k,b;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 u=gl_FragCoord.xy/r;float a=max(r.x/r.y,.7);vec2 q=vec2((u.x-.5)*a,1.-u.y);
float humo=.35+.85*(n(q*vec2(2.4,3.2)+vec2(t*.10,-t*.06))*.65+n(q*6.+vec2(-t*.13,t*.05))*.35);
vec3 c=vec3(0);
for(int i=0;i<9;i++){float f=float(i);if(f>=k)break;
 float x=((f+.5)/k-.5)*a*1.05,g=.62*sin(t*(.21+.045*f)+f*1.9);
 vec2 d=q-vec2(x,-.10);float l=d.x*sin(g)+d.y*cos(g),o=abs(d.x*cos(g)-d.y*sin(g)),w=.008+.055*l;
 float z=smoothstep(w,w*.45,o)*exp(-l*1.25)*step(0.,l)*(.5+.5*sin(t*.8+f*2.4));
 c+=(mod(f,4.)==0.?vec3(.62,.06,.07):vec3(.46,.44,.43))*z;}
c=c*humo*(1.35+1.5*b)+vec3(.032,.024,.024)*humo;
c+=(h(gl_FragCoord.xy+fract(t))-.5)*.03;
gl_FragColor=vec4(c,1);}`;
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('canvas.luces').forEach(cv=>{
 const g=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g){cv.remove();return}
 const sh=(k,s)=>{const x=g.createShader(k);g.shaderSource(x,s);g.compileShader(x);return x},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);
 if(!g.getProgramParameter(p,g.LINK_STATUS)){cv.remove();return}
 g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');g.vertexAttribPointer(g.getAttribLocation(p,'a'),2,g.FLOAT,false,0,0);
 const ur=g.getUniformLocation(p,'r'),ut=g.getUniformLocation(p,'t'),ub=g.getUniformLocation(p,'b');g.uniform1f(g.getUniformLocation(p,'k'),innerWidth<800?5:CANT);
 const mn=cv.closest('nav');
 let T=20+Math.random()*30,antes=0,id=0;
 const medir=()=>{const e=innerWidth<800?.6:.5;cv.width=Math.max(2,cv.clientWidth*e);cv.height=Math.max(2,cv.clientHeight*e);g.viewport(0,0,cv.width,cv.height);g.uniform2f(ur,cv.width,cv.height);dibujar()};
 const dibujar=()=>{g.uniform1f(ut,T);g.uniform1f(ub,window.TGb||0);g.drawArrays(g.TRIANGLES,0,3)};
 // 30 cuadros por segundo alcanzan y cuidan la bateria
 const paso=x=>{id=requestAnimationFrame(paso);const dt=x-antes;if(dt<31)return;antes=x;if(mn&&!mn.classList.contains('open'))return;T+=Math.min(dt,60)/1000*VEL*(1+5*(window.TGv||0));dibujar()};
 new ResizeObserver(medir).observe(cv);
 if(!quieto)new IntersectionObserver(([e])=>{cancelAnimationFrame(id);if(e.isIntersecting)id=requestAnimationFrame(paso)}).observe(cv);
});
}
