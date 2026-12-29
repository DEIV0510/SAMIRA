# WellNen: tienda

Página de **WellNen** con sus 7 productos: Omega 3, Magnesio y Potasio 5 en 1, Calcio y vitamina D3,
Resveratrol, NAD+ y Resveratrol, Shampoo D'Capilar y Dúo de niacinamida Serum 10.
El cliente arma su pedido y lo envía por WhatsApp con productos y total ya escritos.

HTML, CSS y JS puros: se abre con doble clic en `index.html` (o `node server.js` → http://localhost:5200).

## Qué editar (arriba de `script.js`)
- `CONFIG.whatsapp`: número (57 + número, sin espacios). Si cambia, cámbialo también en `index.html`,
  `condiciones.html`, `privacidad.html` y `404.html`.
- `CONFIG.sitio`: dirección de la tienda. Si cambia, ajusta también `sitemap.xml`, `robots.txt` y los enlaces `canonical` y `og:`.
- `CONFIG.redes`: enlaces de Instagram, Facebook y TikTok. Si cambian, cámbialos también en `condiciones.html`,
  `privacidad.html` y `404.html`.
- `PRODUCTS`: nombre, frases, foto, advertencias y **precios** (en pesos, sin puntos).
  Un cambio de precio aquí se ve en toda la página y en el mensaje de WhatsApp.
  La imagen que sale al compartir el enlace (`assets/brand/compartir.jpg`) también muestra precios: hay que rehacerla.

- `ELIGE`: productos de «Hoy quiero cuidar…» y su orden. El dato `elige` de cada producto termina la frase.
- `OPINIONES`: opiniones reales de clientes, con su permiso. La sección no se ve mientras la lista esté vacía.
- `SUGERIR`: productos que se ofrecen dentro del pedido.

Si cambia un precio, cámbialo también en la lista `<noscript>` de `index.html` (la leen algunos buscadores).

Enlaces por red: `/?de=instagram`, `/?de=facebook`, `/?de=tiktok` o `/?de=whatsapp`. El mensaje de WhatsApp del cliente
dice dónde vio la tienda. No se guarda nada.

Los textos del dúo de niacinamida, del shampoo, los pasos y las preguntas frecuentes están en `index.html`.

## Agregar un suplemento
1. Pon la foto sin fondo en `assets/products/`: `nombre.webp` (820 px de alto) y `nombre-s.webp` (460 px de alto).
2. Copia un producto de `PRODUCTS` y cambia sus datos. Aparece solo en la repisa, las tarjetas y el pedido.
   Si cambia la cantidad, ajusta el título «Cinco suplementos» en `index.html`.

## Identidad
Tomada de `contenido/1-marca/identidad-visual/`:
marfil `#F8F6ED`, beige `#E9E4D7`, verde bosque `#1F3D2E`, verde salvia `#2E5A3B`,
lima `#C5E85E` (solo acentos), dorado suave `#D9C8A5`, carbón `#1E1E1E`.
Letras: Plus Jakarta Sans (títulos y textos) y Montserrat (etiquetas y botones).

## Seguridad
- `../vercel.json` pone las protecciones: solo cargan archivos de la propia página, nadie puede meterla dentro de otra
  y no hay acceso a cámara, micrófono ni ubicación. `server.js` usa las mismas reglas para probar en el computador.
- Por esa política no funcionan `style="…"` ni `<script>` escritos dentro del HTML. Van en `styles.css` y en los `.js`.
- Para agregar algo de afuera (píxel de Facebook, Google Analytics, un video) hay que autorizar su dirección en
  `Content-Security-Policy` y contarlo en `privacidad.html`.
- `../.vercelignore` evita que se publiquen los archivos de trabajo. El repositorio es público: nunca guardes aquí claves.

Vercel publica esta carpeta (`pagina-web`); lo indica el `vercel.json` de la carpeta principal.

## Archivos
- `index.html`, `styles.css`, `script.js`: la tienda. `inicio.js`: la pantalla de carga.
- `condiciones.html` y `privacidad.html`: compra, garantía, retracto y datos personales. `404.html`: página de error.
- `robots.txt` y `sitemap.xml`: para que Google encuentre las páginas.
- `assets/fonts/`: letras de la marca, con licencia SIL Open Font License 1.1.
- `assets/brand/`: logos, sello de la pantalla de carga, favicon e imagen para compartir.
- `assets/redes/`: portadas de los tres videos de la sección «Aprende a cuidarte con nosotros». Para cambiar un video,
  reemplaza su portada (640 px de ancho) y su enlace en `index.html`.
- `assets/products/`: frascos sin fondo y escena del shampoo.
  Las fotos `cubre-canas*` y `tono-*` son del kit cubre canas, retirado de la tienda el 28 de diciembre de 2026:
  se guardan por si vuelve y `../.vercelignore` evita que se publiquen.
