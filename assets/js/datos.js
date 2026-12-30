// CONTENIDO DEL SITIO. Para sumar una fecha, un set o un disco, copiá una línea y cambiá los datos.
const DATOS={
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
 // MÚSICA DEL SITIO: subí un MP3 de 1 o 2 minutos a assets/audio y poné acá su nombre, por ejemplo 'set.mp3'.
 // Vacío = sin botón de música y sin la pregunta al entrar.
 sonido:{archivo:''},
 // BANNER DE PROMO en el inicio: se muestra el primero de la lista que siga vigente.
 // fecha: el día de un show de la lista de arriba; toma sus datos solo y se va cuando pasa.
 // Para otra cosa (disco, set): titulo, texto, botón y link. "hasta": último día que se muestra; vacío = siempre.
 promo:[
  {fecha:'2026-12-31'},
  {titulo:'Pure Distance EP',es:'Editado por Warung Recordings, con remix de Zankee Gulati.',en:'Out on Warung Recordings, with a Zankee Gulati remix.',boton:'Escuchar en Beatport',botonEn:'Listen on Beatport',link:'https://www.beatport.com/release/pure-distance-ep/5095514',hasta:''}
 ],
 // LO ÚLTIMO en el inicio, del más nuevo al más viejo. set:N o audio:N es la posición en las listas de abajo (la primera es 0)
 ultimo:[{audio:0},{set:0},{audio:1}],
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
  {titulo:'Autódromo de Rosario',es:'Con ARTBAT, enero de 2026',en:'With ARTBAT, January 2026',boton:'SoundCloud',link:'https://on.soundcloud.com/vq2IxEyctXirxkhwj1'},
  {titulo:'Resistance, Ultra Buenos Aires',es:'Abril de 2025',en:'April 2025',boton:'SoundCloud',link:'https://on.soundcloud.com/mNiYLfN9WxoUFnydIz'},
  {titulo:'Morro de São Paulo',es:'Con Hernán Cattaneo, Brasil',en:'With Hernán Cattaneo, Brazil',boton:'SoundCloud',link:'https://soundcloud.com/templegate/temple-gate-warm-hernan-cattaneo-brasil'}
 ],
 musica:[
  {titulo:'Pure Distance EP',es:'Warung Recordings, 2025. Con remix de Zankee Gulati',en:'Warung Recordings, 2025. With a Zankee Gulati remix',boton:'Beatport',link:'https://www.beatport.com/release/pure-distance-ep/5095514'},
  {titulo:'Shimmer EP',es:'The Soundgarden',en:'The Soundgarden',boton:'Spotify',link:'https://open.spotify.com/album/0oEjgYQ3pzJQwFyOil9bGB'},
  {titulo:'The Greatest',es:'Billie Eilish, remix no oficial con Maezbi',en:'Billie Eilish, unofficial remix with Maezbi',boton:'SoundCloud',link:'https://on.soundcloud.com/NiUfjh5FE69xZxm15m'},
  {titulo:'No Time To Die',es:'Billie Eilish, remix no oficial',en:'Billie Eilish, unofficial remix',boton:'Hypeddit',link:'https://hypeddit.com/billieeilish/no-time-to-die-temple-gate-remix'}
 ],
 apoyo:[
  {yt:'1FTJx7epcig',foto:'cattaneo.webp',quien:'Hernán Cattaneo',es:'Tocando su remix de "The Greatest", en Buenos Aires',en:'Playing their "The Greatest" remix in Buenos Aires'},
  {yt:'_o776jl3Sa4',foto:'guyj.webp',quien:'Guy J b2b Guy Mantzur',es:'Tocando "Unknown Citizen", en NOM Barcelona',en:'Playing "Unknown Citizen" at NOM Barcelona'},
  {yt:'WUoCsmIOmRM',foto:'mantzur.webp',quien:'Guy Mantzur',es:'Tocando "Back to March", en Mandarine Park',en:'Playing "Back to March" at Mandarine Park'}
 ]
};
