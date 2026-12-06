# Johan Hernández — Portafolio

Portafolio personal como **AI Solutions Architect**. Sitio estático bilingüe (ES/EN) hecho con [Astro](https://astro.build).
Las tarjetas de proyectos son una isla de React (`@astrojs/react`) y el avatar 3D del hero usa Three.js.

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve dist/
```

## Dónde editar

| Qué | Archivo |
|---|---|
| Textos ES/EN, proyectos, experiencia, stack, contacto | `src/data/site.ts` |
| Estructura de la página | `src/components/Home.astro` |
| SEO (title, Open Graph, hreflang, JSON-LD) | `src/layouts/Base.astro` |
| Estilos | `src/styles/global.css` |
| Colores de todo el sitio (tema oscuro) | variables al inicio de `global.css`: `--bg`, `--fg`, `--fg-2`, `--muted`, `--line`, `--surface`, `--mint` |
| Imagen para compartir en redes | `public/og.png` (1200×630) |
| CV que se descarga: español en `/`, inglés en `/en/` | `public/johan-hernandez-hoja-de-vida.pdf` y `public/johan-hernandez-cv.pdf` (`profile.cv`) |
| Tarjetas de proyectos: cifras cortas, portada, orden de capturas, botón | `card` de cada caso en `src/data/site.ts` |
| Componente de las tarjetas (React, estilo shadcn) | `src/components/ui/reading-morph-card.tsx` |
| Avatar 3D del hero: colores, gorra, paneles flotantes | `src/scripts/avatar3d.ts` (empieza por `LOOK`) |
| Imagen fija del avatar (mientras carga Three.js) | `public/avatar/avatar-3d.webp` |
| Demo en vivo de un proyecto (la app dentro de una ventana) | `embed` del caso en `src/data/site.ts` |
| Cifras del hero (8+ años, 7 productos…) pegadas al avatar | `ui.*.numbers` en `src/data/site.ts`; a qué elemento va cada una: `PINS` en `Home.astro` |
| Sección "Contenido" (Parceritos IA / Anatomía del Porqué): enlaces, cifras, videos | `content` y `ui.*.content` en `src/data/site.ts`; fotogramas en `public/content/` |
| Carrusel de los videos en el celular (pasa solo, se pausa al tocarlo) | `src/scripts/reels.ts` (`DELAY` = tiempo por video; si lo cambias, cambia también los `3.4s` de `.reel-dots` en `global.css`) |

Para **agregar un proyecto**, añade un objeto a `cases` en `src/data/site.ts`: sale su tarjeta y su ficha.
Un proyecto que va con otro (como Fallen Legends 2D con el 3D) entra como `companion` de ese caso y se
muestra al final de su ficha.

**Repos privados:** con `requestAccess` (en el caso o en su `companion`) aparece el botón
"Pedir acceso al código". Abre un correo ya escrito con el nombre del proyecto, el enlace del repositorio y
los datos que hacen falta para dar acceso (nombre, empresa, usuario de GitHub y para qué lo quieren ver).
La plantilla del mensaje está en `ui.*.request` de `src/data/site.ts`.

## Tarjetas de proyectos

Cada caso de `cases` lleva un `card`: tres cifras con etiqueta corta (tienen que caber en una columna
estrecha), `cta` (uno de sus `links`, `'case'` para abrir su ficha o `'demo'` para abrir su demo en vivo), `scenes` opcional (la primera es la
portada; `position` es el `object-position` de esa captura) y `dim` para portadas claras o cargadas de texto.

El detalle de cada caso no está en la página: vive en una **ficha** (un `<dialog class="case-sheet">` al
final de `Home.astro`) que abre cualquier enlace `#<slug>`: el botón "Ver el caso completo" que aparece sobre
la captura al voltear la tarjeta, un clic en la tarjeta con el mouse, Enter sobre ella o "Siguiente caso".
La dirección cambia a `/#<slug>` (se puede compartir) y el botón Atrás la cierra.
Los componentes de interfaz van en `src/components/ui/` y se importan con el alias `@/components/ui/...`,
como en shadcn.

## Demo en vivo

Un caso con `embed: { url }` muestra "▶ Probar aquí" (o su `cta`) en su detalle, y en su tarjeta si `cta`
es `'demo'`: abre la app real en una ventana sobre la página, con "Abrir en otra pestaña" y cerrar (× o Esc).
La app se carga solo al abrirla y se quita al cerrar, así la música se detiene. Con `langParam` la app recibe
el idioma de la página (`?lang=en` desde `/en/`), `params` agrega otros fijos y `guide` pone una franja con
pasos encima de la app. Hoy lo usa Vinyl Player: abre directo en las Salas (`?view=salas`). Solo
funciona con sitios que se dejan mostrar dentro de otro (sin `X-Frame-Options` ni `frame-ancestors` que lo
impidan). Sin JavaScript, el botón abre la app en otra pestaña.

## De tu idea a producto (historia en 3D)

Sección justo después del hero que se queda fija mientras se baja y cuenta el proceso en 5 pasos, cada
uno con su color de fondo: Descubrimiento (notas sueltas), Arquitectura (canales → orquestador → agentes →
datos, con etiquetas), Prueba de concepto (los datos fluyen), Producto (la interfaz en una laptop) y
Producción (barras de métricas y un punto "en vivo"). Textos en `ui.*.process` de `src/data/site.ts`
(`nodes` son las etiquetas del diagrama); colores de fondo en `BG` de `src/scripts/process.ts`; las formas
de cada paso en `src/scripts/process3d.ts` (`ideaLayout`, `archLayout`, `productLayout`,
`productionLayout`). Three.js se descarga cuando la sección se acerca. Sin JavaScript se ve como una lista.
En el celular y la tablet la escena va arriba y el paso actual justo debajo, los dos juntos y centrados; el
lienzo mide 6:5 (lo que necesita el encuadre `HALF_W` × `HALF_H` de `process3d.ts`): si cambias el encuadre,
revisa ese `aspect-ratio` en `global.css`.

Todo el sitio es oscuro: el fondo es casi negro (`--bg`) y las secciones con color propio son verdes o
azul noche, nunca claras. En pantallas anchas el hero lleva el avatar a la izquierda y el texto a la
derecha, para que la historia 3D de abajo (con la escena a la derecha) alterne de lado.

Hero, historia 3D y "Quién lo construye" (`#how`: el equipo de agentes y el protocolo, textos en `ui.*.how`)
son un solo capítulo oscuro, sin cortes: el hero se funde a negro abajo, la historia arranca en ese negro y
termina en el verde `#14301f`, que es el fondo de "Quién lo construye". Si cambias ese verde, cámbialo en los
dos lugares (`BG` en `process.ts` y `.how` en `global.css`). El equipo no lleva un número fijo de agentes: la
lista `agents` termina en "+ los que vengan".

## Efectos al hacer scroll

En `src/scripts/scroll-fx.ts`, sin librerías. Una sección con `data-oval="enter"` entra con el borde de
arriba ovalado (el arco ocupa todo el ancho, sin márgenes) y se pone recta al llegar al 30% de la pantalla (hoy: "Contacto"); con
`data-oval="exit"` se curva por abajo mientras se va ("Quién lo construye"), y `data-oval="both"` hace las dos cosas
("Contenido"). Los óvalos van solo en las secciones con color propio (verde o azul noche), donde se
encuentran con el fondo negro de la página: entre dos secciones del mismo color no se notarían. El header
siempre es oscuro. La curva la dibuja el CSS con las variables
`--oval-top` y `--oval-bottom` (busca "Efectos al hacer scroll" en `global.css`; `--oval-r` es la altura máxima del arco). Además,
títulos, textos y filas de la trayectoria aparecen subiendo suave la primera vez que se ven. Con "reducir
movimiento" activado en el sistema no hay óvalos ni animaciones.

## Avatar 3D

Está hecho con primitivas de Three.js (no hay modelo que descargar) y se carga aparte cuando el navegador
está libre, así no frena la página. La cabeza, los ojos y el torso siguen el cursor; sin cursor mira
alrededor. Al hacer clic en "Descargar CV" (cualquier enlace con `data-cheer="texto"`) o al tocarlo, se pone
feliz: ojos ^ ^, dos saltitos, confeti y un globo con ese texto. Por dentro es el evento `avatar:cheer` del
escenario (`#avatar-stage`). El hero ocupa toda la pantalla y el header va transparente encima hasta que
lo pasas. Las cifras del hero van pegadas a lo que flota a su alrededor: en cada cuadro `avatar3d.ts`
proyecta un punto de cada elemento a la pantalla (`onAnchors`) y `src/scripts/hero-stats.ts` mueve la
tarjeta y su línea; si el 3D no carga, quedan en una fila de cuatro. En el celular y la tablet (920px o
menos) el avatar va primero, el título entra encima de su parte baja y las cifras van debajo del texto
(`.hero-numbers` en `Home.astro`), así al bajar se alternan avatar 3D, texto, escena 3D de la historia y
texto, sin dos escenas pegadas. Si cambias su aspecto, regenera la imagen fija para que coincida: con `npm run preview` abierto,
en DevTools activa *Rendering → Emulate prefers-reduced-motion: reduce*, recarga y pega en la consola:

```js
const s = document.getElementById('avatar-stage');
s.style.cssText = 'width:544px;height:624px;min-height:0;flex:none';
setTimeout(() => requestAnimationFrame(() => {
  const a = document.createElement('a');
  a.href = s.querySelector('canvas').toDataURL('image/png');
  a.download = 'avatar-3d.png';
  a.click();
}), 1500);
```

Convierte el PNG a WebP (con transparencia) y guárdalo como `public/avatar/avatar-3d.webp`. La proporción
544×624 importa: es la misma del encuadre de la cámara.

## Despliegue (Railway)

Publicado en **https://johanhdez.up.railway.app** (Railway, proyecto `portafolio`, servicio `web`).
No está conectado a GitHub: un push no lo actualiza. Para publicar:

```bash
bash tools/deploy.sh   # npm run build + sube dist/ servido con Caddy (tools/railway/)
```

Necesita la CLI de Railway con sesión iniciada y la carpeta vinculada (`railway link`, una sola vez).
Si algún día hay dominio propio, cámbialo en `site` de `astro.config.mjs` y en `public/robots.txt`.

La versión anterior (Angular 13) sigue en la rama `main` del historial.
