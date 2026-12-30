// Arma los archivos de calendario desde assets/js/datos.js. Correr al sumar o cambiar una fecha: node calendario/armar.mjs
import {readFileSync,writeFileSync,readdirSync,unlinkSync} from 'node:fs';
const aca=new URL('.',import.meta.url),D=new Function(readFileSync(new URL('../assets/js/datos.js',aca),'utf8')+';return DATOS')();
const x=s=>s.replace(/[\\,;]/g,'\\$&').replace(/\n/g,'\\n'),p=d=>d.replaceAll('-',''),sig=d=>{const e=new Date(d+'T12:00Z');e.setUTCDate(e.getUTCDate()+1);return p(e.toISOString().slice(0,10))};
// Las lineas del formato no pueden pasar de 75 bytes: se cortan y siguen con un espacio
const corta=l=>{let o='',n=0;for(const c of l){const b=Buffer.byteLength(c);if(n+b>73){o+='\r\n ';n=1}o+=c;n+=b}return o};
const evento=f=>['BEGIN:VEVENT','UID:'+p(f.dia)+'@templegate','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART;VALUE=DATE:'+p(f.dia),'DTEND;VALUE=DATE:'+sig(f.dia),'SUMMARY:'+x('Temple Gate, '+f.lugar),'LOCATION:'+x(f.ciudad),
 ...(f.con||f.entradas?['DESCRIPTION:'+x([f.con&&'Con '+f.con,f.entradas].filter(Boolean).join('\n'))]:[]),...(f.entradas?['URL:'+f.entradas]:[]),
 'TRANSP:TRANSPARENT','BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:-PT12H','DESCRIPTION:'+x('Mañana toca Temple Gate en '+f.lugar),'END:VALARM','END:VEVENT'];
const cal=(fs,extra=[])=>['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Temple Gate//ES','CALSCALE:GREGORIAN','METHOD:PUBLISH',...extra,...fs.flatMap(evento),'END:VCALENDAR'].map(corta).join('\r\n')+'\r\n';
for(const a of readdirSync(aca))if(a.endsWith('.ics'))unlinkSync(new URL(a,aca));
for(const f of D.fechas)writeFileSync(new URL(f.dia+'.ics',aca),cal([f]));
writeFileSync(new URL('todas.ics',aca),cal(D.fechas,['X-WR-CALNAME:Temple Gate','NAME:Temple Gate','REFRESH-INTERVAL;VALUE=DURATION:PT12H','X-PUBLISHED-TTL:PT12H']));
console.log(D.fechas.length+' fechas');
