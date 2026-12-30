// CONTENIDO DE RESPALDO. Lo que se ve en el sitio se edita en panel.html; esto se usa solo si la base no responde.
const DATOS={
 redes:{instagram:'https://www.instagram.com/templegatemusic',soundcloud:'https://soundcloud.com/templegate',spotify:'https://open.spotify.com/artist/7je5H8RIDzvzzJrpFsU6Cc',youtube:'https://www.youtube.com/@templegatemusic'},
 // Las fechas pasadas bajan solas al historial. Formato: año-mes-día. "entradas": link de venta; si queda vacío, no se muestra el botón.
 fechas:[
  {dia:'2026-12-31',lugar:'New Years Eve',ciudad:'Ezeiza, Buenos Aires',con:'Øostil, Bob Tosh',entradas:''},
  {dia:'2027-01-15',lugar:'Open Park',ciudad:'Punta del Este',con:'Argy, Javier Misa',entradas:''}
 ],
 historial:{
  2026:['Après Catedral, Bariloche','Elena Projects, Tandil','El Mangrullo, Paraná','The Bow, Buenos Aires, con Henri Bergmann','La Galería, Villa Mercedes','Metropolitano, Rosario, con Øostil','Vision, Neuquén, con Konstantin Sibold','Autódromo de Rosario, con ARTBAT','Ultra Buenos Aires'],
  2025:['Metropolitano, Rosario, con Agents of Time','The Bow, All Night Long','Ultra Buenos Aires, Resistance'],
  2024:['Metropolitano, Rosario, con Miss Monique','La Costa Festival, Quilmes','JET x Be Alive, Buenos Aires','Teatrino, Salta, con WhoMadeWho','Almas, Paraná','Metropolitano, Rosario, con Mathame','Garden Rituals, Posadas','JET Sunset, Buenos Aires, con Yulia Niko','Go for More, Córdoba, con 8Kays','La Biblioteca, Buenos Aires','Basia, Bariloche','Mandarine Park, con Miss Monique','Das Leben, Rosario','Mode, Miami','The Hall, Miami','The Bow, con Einmusik','Koi Club, Mendoza, con Mahmut Orhan','Bower, OldSkull Park'],
  2023:['The Bow, Año Nuevo, con Guy Mantzur','Be Alive, Punta del Este','The Bow, con Agents of Time']
 },
 // BANNER DE PROMO en el inicio: se muestra el primero de la lista que siga vigente.
 // fecha: el día de un show de la lista de arriba; toma sus datos solo y se va cuando pasa.
 // Para otra cosa (disco, set): titulo, texto, botón y link. "hasta": último día que se muestra; vacío = siempre.
 promo:[
  {fecha:'2026-12-31'},
  {titulo:'Pure Distance EP',es:'Editado por Warung Recordings, con remix de Zankee Gulati.',en:'Out on Warung Recordings, with a Zankee Gulati remix.',boton:'Escuchar en Beatport',botonEn:'Listen on Beatport',link:'https://www.beatport.com/release/pure-distance-ep/5095514',hasta:''}
 ],
 // LO ÚLTIMO en el inicio, del más nuevo al más viejo. set:N o audio:N es la posición en las listas de abajo (la primera es 0)
 ultimo:[{audio:0},{set:0},{audio:1}],
 // PÁGINA DE LINKS (links.html), en este orden. set:N, audio:N o musica:N es la posición en las listas de abajo (la primera es 0).
 // gratis:true agrega "Descarga gratis". Para un link suelto: titulo, es, en, foto y link.
 links:{
  sets:[{audio:0},{set:0},{audio:1},{set:1},{set:2},{set:3},{audio:2}],
  musica:[{musica:0},{musica:1},{musica:2,gratis:true},{musica:3,gratis:true}]
 },
 // "yt": lo que va después de v= en el link de YouTube. "foto": archivo en assets/img
 sets:[
  {yt:'hbY6bHFj4MQ',foto:'aot.webp',lugar:'Metropolitano, Rosario',con:'Agents of Time',cuando:'2025',dura:'1 h 51'},
  {yt:'eJpKKYXdaaA',foto:'monique.webp',lugar:'Metropolitano, Rosario',con:'Miss Monique',cuando:'2024',dura:'1 h 59'},
  {yt:'IgGk9SLh4Jo',foto:'mathame.webp',lugar:'Lado B, Rosario',con:'Mathame',cuando:'2024',dura:'1 h 56'},
  {yt:'TKPXlG6Z_Ik',foto:'mandarine.webp',lugar:'Mandarine Park',con:'Miss Monique',cuando:'2024',dura:'1 h 31'},
  {yt:'N-YREEjHsB0',foto:'bow.webp',lugar:'The Bow, Buenos Aires',cuando:'06/2023',dura:'2 h 57'},
  {yt:'JoTCkRnDH9o',foto:'bow-sep.webp',lugar:'The Bow, Buenos Aires',cuando:'09/2023',dura:'2 h 56'},
  {yt:'9DcWqotpsj0',foto:'molosh.webp',lugar:'The Bow, Buenos Aires',con:'Dmitry Molosh',cuando:'2022',dura:'3 h 30'}
 ],
 audio:[
  {titulo:'Autódromo de Rosario',foto:'t-autodromo.webp',es:'Con ARTBAT, enero de 2026',en:'With ARTBAT, January 2026',sc:'https://soundcloud.com/templegate/temple-gate-live-autodromo-rosario-lado-b-w-artbat'},
  {titulo:'Resistance, Ultra Buenos Aires',foto:'t-resistance.webp',es:'Abril de 2025',en:'April 2025',sc:'https://soundcloud.com/templegate/ultra-music-festival'},
  {titulo:'Morro de São Paulo',foto:'t-morro.webp',es:'Con Hernán Cattaneo, enero de 2023',en:'With Hernán Cattaneo, January 2023',sc:'https://soundcloud.com/templegate/temple-gate-warm-hernan-cattaneo-brazil'},
  {titulo:'Primitive 24, Mendoza',foto:'t-primitive.webp',es:'Con Giorgia Angiuli, noviembre de 2023',en:'With Giorgia Angiuli, November 2023',sc:'https://soundcloud.com/templegate/temple-gate-pres-primitive-live-101123-mendoza-w-giorgia-angiuli'},
  {titulo:'Primitive 22, RUNA',foto:'t-runa.webp',es:'Buenos Aires, abril de 2023',en:'Buenos Aires, April 2023',sc:'https://soundcloud.com/templegate/temple-gate-pres-primitive-22-live-runa'},
  {titulo:'Mandarine Tent',foto:'t-mandarine.webp',es:'Con Nicolas Rada y Marcelo Vasami, octubre de 2021',en:'With Nicolas Rada and Marcelo Vasami, October 2021',sc:'https://soundcloud.com/templegate/temple-gate-pres-primitive-live-02102021-mandarine-tent-by-the-bow'}
 ],
 musica:[
  {titulo:'Pure Distance EP',foto:'t-pure.webp',es:'Warung Recordings, 2025. Con remix de Zankee Gulati',en:'Warung Recordings, 2025. With a Zankee Gulati remix',boton:'Spotify',sp:'artist/7je5H8RIDzvzzJrpFsU6Cc',link:'https://www.beatport.com/release/pure-distance-ep/5095514'},
  {titulo:'Shimmer EP',foto:'t-shimmer.webp',es:'The Soundgarden',en:'The Soundgarden',boton:'Spotify',sp:'album/0oEjgYQ3pzJQwFyOil9bGB',link:'https://open.spotify.com/album/0oEjgYQ3pzJQwFyOil9bGB'},
  {titulo:'The Greatest',foto:'t-greatest.webp',es:'Billie Eilish, remix no oficial con Maezbi',en:'Billie Eilish, unofficial remix with Maezbi',boton:'SoundCloud',sc:'https://soundcloud.com/maezbi/billie-eilish-the-greatest',link:'https://on.soundcloud.com/NiUfjh5FE69xZxm15m'},
  {titulo:'No Time To Die',foto:'t-notime.webp',es:'Billie Eilish, remix no oficial',en:'Billie Eilish, unofficial remix',sc:'https://soundcloud.com/templegate/billie-eilish-no-time-to-die-temple-gate-unofficial-remixfree-download',link:'https://hypeddit.com/billieeilish/no-time-to-die-temple-gate-remix'}
 ],
 apoyo:[
  {yt:'1FTJx7epcig',foto:'cattaneo.webp',quien:'Hernán Cattaneo',es:'Tocando su remix de "The Greatest", en Buenos Aires',en:'Playing their "The Greatest" remix in Buenos Aires'},
  {yt:'_o776jl3Sa4',foto:'guyj.webp',quien:'Guy J b2b Guy Mantzur',es:'Tocando "Unknown Citizen", en NOM Barcelona',en:'Playing "Unknown Citizen" at NOM Barcelona'},
  {yt:'WUoCsmIOmRM',foto:'mantzur.webp',quien:'Guy Mantzur',es:'Tocando "Back to March", en Mandarine Park',en:'Playing "Back to March" at Mandarine Park'}
 ]
};
