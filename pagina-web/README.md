# WellNen: tienda

Página de **WellNen** con sus 7 productos: Omega 3, Magnesio y Potasio 5 en 1, Calcio y vitamina D3,
Resveratrol, NAD+ y Resveratrol, Kit cubre canas Secreto de Ángeles (4 tonos) y Shampoo D'Capilar.
El cliente arma su pedido y lo envía por WhatsApp con productos, tono y total ya escritos.

HTML, CSS y JS puros: se abre con doble clic en `index.html` (o `node server.js` → http://localhost:5200).

## Qué editar (arriba de `script.js`)
- `CONFIG.whatsapp`: número (57 + número, sin espacios).
- `CONFIG.instagram`: enlace de Instagram.
- `PRODUCTS`: nombre, frases, foto, advertencias, tonos y **precios** (en pesos, sin puntos).
  Un cambio de precio aquí se ve en toda la página y en el mensaje de WhatsApp.
  La imagen que sale al compartir el enlace (`assets/brand/compartir.jpg`) también muestra precios: hay que rehacerla.

Los textos del kit, del shampoo, los pasos y las preguntas frecuentes están en `index.html`.

## Agregar un suplemento
1. Pon la foto sin fondo en `assets/products/`: `nombre.webp` (820 px de alto) y `nombre-s.webp` (460 px de alto).
2. Copia un producto de `PRODUCTS` y cambia sus datos. Aparece solo en la repisa, las tarjetas y el pedido.
   Si cambia la cantidad, ajusta el título «Cinco suplementos» en `index.html`.

## Identidad
Tomada de `contenido/1-marca/identidad-visual/`:
marfil `#F8F6ED`, beige `#E9E4D7`, verde bosque `#1F3D2E`, verde salvia `#2E5A3B`,
lima `#C5E85E` (solo acentos), dorado suave `#D9C8A5`, carbón `#1E1E1E`.
Letras: Plus Jakarta Sans (títulos y textos) y Montserrat (etiquetas y botones).

Vercel publica esta carpeta (`pagina-web`); lo indica el `vercel.json` de la carpeta principal.

## Archivos
- `assets/brand/`: logos, sello de la pantalla de carga, favicon e imagen para compartir.
- `assets/products/`: frascos sin fondo, mechones de los 4 tonos (`tono-*.webp`) y escena del shampoo.
