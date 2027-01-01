// Formulario de booking. React + React Aria: componentes propios, usables con dedo, mouse, teclado y lector de pantalla.
import {useEffect,useRef,useState,useSyncExternalStore} from 'react';
import {createRoot} from 'react-dom/client';
import {Button,Calendar,CalendarCell,CalendarGrid,CalendarGridBody,CalendarGridHeader,CalendarHeaderCell,Dialog,DialogTrigger,FieldError,Heading,I18nProvider,Input,Label,Modal,ModalOverlay,Popover,Radio,RadioGroup,TextArea,TextField} from 'react-aria-components';
import {getLocalTimeZone,today} from '@internationalized/date';

const MAIL='fran@estamosfelices.com.ar',ZONA=getLocalTimeZone();
const AFORO=[['500','Hasta 500','Up to 500'],['1500','500 a 1.500','500 to 1,500'],['5000','1.500 a 5.000','1,500 to 5,000'],['mas','Más de 5.000','Over 5,000']];
const agenda=Object.fromEntries((typeof DATOS=='undefined'?[]:DATOS.fechas).map(f=>[f.dia,f]));

// El idioma lo maneja el sitio (lang de <html>); el formulario lo sigue.
const seguirIdioma=f=>{const o=new MutationObserver(f);o.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});return()=>o.disconnect()};
const useIdioma=()=>useSyncExternalStore(seguirIdioma,()=>document.documentElement.lang=='en'?'en':'es');
const angosto=matchMedia('(max-width:800px)');
const useCelular=()=>useSyncExternalStore(f=>{angosto.addEventListener('change',f);return()=>angosto.removeEventListener('change',f)},()=>angosto.matches);

const Flecha=({d})=><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d}/></svg>;
const Icono=()=><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10.5h16M8.5 3v5M15.5 3v5"/></svg>;

function Campo({nombre,valor,cambia,error,ejemplo,ancho,largo,auto}){
 const caja=useRef(null);
 useEffect(()=>{const e=caja.current;if(largo&&e){e.style.height='auto';e.style.height=e.scrollHeight+2+'px'}},[valor,largo]);
 return <TextField className={'campo'+(ancho?' ancho':'')} value={valor} onChange={cambia} isInvalid={!!error} isRequired={error!==undefined} validationBehavior="aria">
  <Label>{nombre}</Label>
  {largo?<TextArea ref={caja} rows={3} placeholder={ejemplo}/>:<Input placeholder={ejemplo} autoComplete={auto||'off'}/>}
  <FieldError>{error}</FieldError>
 </TextField>;
}

function Fecha({t,lengua,valor,cambia,error,abridor}){
 const [abierto,abrir]=useState(false),celular=useCelular(),hoy=today(ZONA);
 const largo=d=>new Intl.DateTimeFormat(lengua,{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:ZONA}).format(d.toDate(ZONA));
 const toca=valor&&agenda[valor.toString()];
 const hoja=<Dialog className="f-cal" aria-label={t('Elegir fecha','Choose a date')}>
  <Calendar value={valor} minValue={hoy} onChange={d=>{cambia(d);abrir(false)}} autoFocus>
   <header><Button slot="previous"><Flecha d="M15 5l-7 7 7 7"/></Button><Heading/><Button slot="next"><Flecha d="M9 5l7 7-7 7"/></Button></header>
   <CalendarGrid weekdayStyle="short"><CalendarGridHeader>{d=><CalendarHeaderCell>{d.replace('.','')}</CalendarHeaderCell>}</CalendarGridHeader>
    <CalendarGridBody>{d=><CalendarCell date={d} className={({defaultClassName})=>defaultClassName+(agenda[d.toString()]?' tocan':'')}/>}</CalendarGridBody></CalendarGrid>
  </Calendar>
  {Object.keys(agenda).length>0&&<p className="nota"><i/>{t('Ese día ya tienen fecha','They already have a gig that day')}</p>}
 </Dialog>;
 return <div className={'campo'+(error?' mal':'')}>
  <span className="rot" id="rot-fecha">{t('Fecha','Date')}</span>
  <DialogTrigger isOpen={abierto} onOpenChange={abrir}>
   <Button ref={abridor} className={'f-abre'+(valor?'':' vacio')} aria-labelledby="rot-fecha val-fecha" aria-describedby={error?'err-fecha':undefined}><span id="val-fecha">{valor?largo(valor):t('Elegí un día','Pick a day')}</span><Icono/></Button>
   {celular?<ModalOverlay className="velo" isDismissable><Modal className="cajon">{hoja}</Modal></ModalOverlay>:<Popover className="globo" placement="bottom start" offset={8}>{hoja}</Popover>}
  </DialogTrigger>
  {error&&<span className="error" id="err-fecha">{error}</span>}
  {!error&&toca&&<span className="aviso">{t('Ese día tocan en ','That day they play in ')+toca.ciudad+t('. Podés consultar igual.','. You can still ask.')}</span>}
 </div>;
}

function Formulario(){
 const lang=useIdioma(),t=(es,en)=>lang=='en'?en:es,lengua=lang=='en'?'en-US':'es-AR';
 const [d,poner]=useState({fecha:null,ciudad:'',lugar:'',aforo:null,msg:'',nombre:'',contacto:'',web:''}),[tocado,marcar]=useState(false),[estado,avisar]=useState('');
 const abridor=useRef(null),forma=useRef(null),fin=useRef(null);
 const pon=k=>v=>{poner(a=>({...a,[k]:v}));avisar('')};
 const err={fecha:d.fecha?'':t('Elegí la fecha del evento.','Pick the event date.'),ciudad:d.ciudad.trim()?'':t('Escribí la ciudad.','Enter the city.'),lugar:d.lugar.trim()?'':t('Escribí el lugar o el nombre del evento.','Enter the venue or event name.'),
  nombre:d.nombre.trim()?'':t('Escribí tu nombre.','Enter your name.'),contacto:/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.contacto.trim())||!d.contacto.includes('@')&&/^\d{8,16}$/.test(d.contacto.replace(/\D/g,''))?'':t('Escribí un mail o un teléfono completo, así te responden.','Enter a full email or phone number so they can reply.')};
 const ver=k=>tocado?err[k]:'';
 const dia=d.fecha?new Intl.DateTimeFormat(lengua,{day:'numeric',month:'long',year:'numeric',timeZone:ZONA}).format(d.fecha.toDate(ZONA)):'';
 const af=AFORO.find(a=>a[0]==d.aforo);
 const texto=()=>[t('Fecha: ','Date: ')+dia,t('Ciudad: ','City: ')+d.ciudad.trim(),t('Lugar: ','Venue: ')+d.lugar.trim(),af&&t('Capacidad: ','Capacity: ')+t(af[1],af[2]),t('Contacto: ','Contact: ')+d.nombre.trim()+', '+d.contacto.trim(),d.msg.trim()&&'\n'+d.msg.trim()].filter(Boolean).join('\n');
 const falta=()=>{marcar(true);const k=['fecha','ciudad','lugar','nombre','contacto'].find(k=>err[k]);if(!k)return false;
  avisar('');requestAnimationFrame(()=>k=='fecha'?abridor.current?.focus():forma.current?.querySelector('[data-invalid] input')?.focus());return true};
 const enviar=async e=>{e.preventDefault();if(estado=='enviando'||falta())return;avisar('enviando');
  // La base es la que guarda la consulta y controla los datos
  try{const r=await fetch(TGbase.url+'/rest/v1/rpc/consultar',{method:'POST',headers:{apikey:TGbase.clave,'content-type':'application/json'},signal:AbortSignal.timeout?.(15000),
   body:JSON.stringify({p:{nombre:d.nombre,contacto:d.contacto,fecha:d.fecha.toString(),ciudad:d.ciudad,lugar:d.lugar,aforo:d.aforo||'',mensaje:d.msg,idioma:lang,web:d.web}})});if(!r.ok)throw Error(r.status);
   window.TGcontar?.('accion:consulta');avisar('listo');requestAnimationFrame(()=>fin.current?.focus())}catch{avisar('fallo')}};
 const porMail=()=>{location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Booking Temple Gate, '+d.ciudad.trim()+', '+dia)}&body=${encodeURIComponent(texto())}`};
 const copiar=async()=>{if(falta())return;try{await navigator.clipboard.writeText(texto());avisar('copia')}catch{avisar('nocopia')}};
 if(estado=='listo')return <div className="enviada"><h2 ref={fin} tabIndex={-1}>{t('Recibimos tu consulta','We got your request')}</h2>
  <p>{d.lugar.trim()}, {d.ciudad.trim()}, {dia}</p><p>{t('El management te responde a ','The management will reply to ')}<b>{d.contacto.trim()}</b>.</p>
  <div className="cta"><button className="btn o" type="button" onClick={()=>{poner(a=>({...a,fecha:null,ciudad:'',lugar:'',aforo:null,msg:''}));marcar(false);avisar('')}}>{t('Hacer otra consulta','Send another request')}</button></div></div>;
 return <I18nProvider locale={lengua}><form ref={forma} noValidate onSubmit={enviar}>
  <Fecha t={t} lengua={lengua} valor={d.fecha} cambia={pon('fecha')} error={ver('fecha')} abridor={abridor}/>
  <Campo nombre={t('Ciudad','City')} valor={d.ciudad} cambia={pon('ciudad')} error={ver('ciudad')} ejemplo="Rosario" auto="address-level2"/>
  <Campo ancho nombre={t('Lugar o evento','Venue or event')} valor={d.lugar} cambia={pon('lugar')} error={ver('lugar')} ejemplo="Metropolitano"/>
  <RadioGroup className="campo ancho aforo" value={d.aforo} onChange={pon('aforo')}><Label>{t('Capacidad aproximada','Approximate capacity')}</Label>
   <div>{AFORO.map(a=><Radio key={a[0]} value={a[0]}>{t(a[1],a[2])}</Radio>)}</div></RadioGroup>
  <Campo ancho largo nombre={t('Algo más (opcional)','Anything else (optional)')} valor={d.msg} cambia={pon('msg')} ejemplo={t('Horario, otros artistas, presupuesto','Set time, line-up, budget')}/>
  <Campo nombre={t('Tu nombre','Your name')} valor={d.nombre} cambia={pon('nombre')} error={ver('nombre')} auto="name"/>
  <Campo nombre={t('Tu mail o WhatsApp','Your email or WhatsApp')} valor={d.contacto} cambia={pon('contacto')} error={ver('contacto')} ejemplo="nombre@mail.com" auto="email"/>
  <input className="trampa" name="web" value={d.web} onChange={e=>pon('web')(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true"/>
  <div className="ancho cta"><Button type="submit" className="btn w">{estado=='enviando'?t('Enviando…','Sending…'):t('Enviar consulta','Send request')}</Button>{['fallo','copia','nocopia'].includes(estado)&&<><Button className="btn o" onPress={porMail}>{t('Enviar por mail','Send by email')}</Button><Button id="copyreq" className="btn o" onPress={copiar}>{t('Copiar consulta','Copy request')}</Button></>}</div>
  <p className="ancho uso">{t('Usamos estos datos solo para responderte.','We only use this to get back to you.')}</p>
  <p className="ancho estado" role="status">{estado=='fallo'?t('No se pudo enviar. Probá de nuevo o mandala por mail: ya está escrita.','It could not be sent. Try again or send it by email: it is already written.'):estado=='copia'?t('Copiado. Pegalo en un mail a ','Copied. Paste it in an email to ')+MAIL:estado=='nocopia'?t('No se pudo copiar. Escribiles a ','Could not copy. Write to ')+MAIL:''}</p>
 </form></I18nProvider>;
}
const raiz=createRoot(document.getElementById('reserva'));raiz.render(<Formulario/>);
window.TGdesmontar=()=>raiz.unmount();
