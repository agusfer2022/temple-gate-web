# Temple Gate, propuesta de rediseño

Propuesta no oficial para templegatemusic.com. Sitio estático, sin compilación: GitHub Pages lo sirve tal cual.

- **Fechas, sets y música:** se editan en `assets/js/datos.js`. Las fechas pasadas bajan solas al historial.
- **Textos de cada página:** en su archivo `.html`. La versión en inglés está en el atributo `data-en`.
- **Estilo:** `assets/css/site.css`.

Antes de pasarlo al dominio real: quitar la etiqueta `robots` de cada página y el aviso del pie, y confirmar permiso de las fotos.

## Banner de promo y "Lo último"
Se cambian en `assets/js/datos.js`: `promo` (se ve el primero de la lista que siga vigente) y `ultimo` (qué set o audio mostrar, y en qué orden).

## Música del sitio
Subir un MP3 corto (1 o 2 minutos, con permiso) a `assets/audio` y poner su nombre en `sonido` dentro de `assets/js/datos.js`. Aparecen solos el botón de música y la pregunta al entrar. Sin archivo, el sitio funciona igual, sin música.
