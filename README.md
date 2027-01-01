# Temple Gate, propuesta de rediseño

Propuesta no oficial para templegatemusic.com. Sitio estático, sin compilación: GitHub Pages lo sirve tal cual.

- **Fechas, música, links y redes:** se editan desde `panel.html`, con usuario y contraseña. Las fechas pasadas bajan solas al historial.
- **Textos de cada página:** en su archivo `.html`. La versión en inglés está en el atributo `data-en`.
- **Estilo:** `assets/css/site.css`.

Para pasarlo al dominio real: `node dominio.mjs ../para-subir` arma la copia lista (Google habilitado, direcciones reales, sitemap y sin el aviso del pie). Antes, confirmar permiso de las fotos.

## Panel

`panel.html` guarda un borrador en la base de datos (Supabase, proyecto `temple-gate`) y recién lo muestra al tocar "Publicar". Cada publicación queda como versión y se puede volver atrás.

- `assets/js/contenido.js` trae lo publicado antes de arrancar el sitio. Por eso los demás scripts llevan `type="tg"`: los carga él, en orden.
- Si la base no responde, el sitio usa lo último que vio esa persona o, si nunca entró, `assets/js/datos.js`.
- Las fotos fijas (portada, encabezados, El dúo) se cambian en "Fotos del sitio". Las originales quedan en `assets/img` y se puede volver a ellas.
- Los permisos están en la base: cualquiera lee lo publicado y solo el equipo edita. La clave que aparece en el código es pública.
- Quien tiene rol `fechas` solo puede cambiar y publicar las fechas; la base ignora cualquier otro cambio.
- Quien tiene rol de administrador crea los links para que cada persona ponga su contraseña.
- El calendario se arma en vivo con las fechas publicadas (función `calendario`).

Lo que sigue describe `datos.js`, que ahora es el respaldo y conserva la misma estructura.

## Banner de promo y "Lo último"
Se cambian en `assets/js/datos.js`: `promo` (se ve el primero de la lista que siga vigente) y `ultimo` (qué set o audio mostrar, y en qué orden).

## Música

El reproductor flotante y los audios suenan desde SoundCloud. La lista es `audio` en `assets/js/datos.js`: `sc` lleva el link completo del set (el que empieza con soundcloud.com/templegate). El primero de la lista es el que aparece en el reproductor.


## Consultas y visitas

El formulario guarda cada consulta en la base y el equipo la ve en el panel, en "Consultas de booking". Todavía no manda aviso por mail. `assets/js/contar.js` suma visitas por día, sin cookies ni datos de las personas.

## Formulario de booking

Está hecho con React y vive en `formulario/formulario.jsx`. El sitio usa el archivo ya armado, `assets/js/formulario.js`. Si cambiás el formulario: `cd formulario && npm install && npm run build`.

## Música sin cortes

`assets/js/pasar.js` cambia el contenido sin recargar la página, así el reproductor sigue sonando. En `site.js` y `animar.js` los oyentes globales se agregan con `oye(...)`, que los suelta solos al cambiar de página.

## Página de links

`links.html` reemplaza al Linktree. El orden se cambia en `links`, dentro de `assets/js/datos.js`; los títulos, fotos y links salen de las mismas listas del sitio, así se cargan una sola vez.

## Calendario

`calendario/` tiene un archivo por fecha y `todas.ics`, al que la gente se suscribe. Después de cambiar las fechas en `datos.js`, correr `node calendario/armar.mjs` y subir los cambios.

## Modo oscuro y claro

`assets/js/tema.js` guarda la elección y `assets/css/tema.css` tiene los colores de cada modo y el menú del celular. El sitio arranca en oscuro.
