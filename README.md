# Campeones de League of Legends: Viego, Zoe, Zeri, Kayn, Jayce y Nami

Una página por campeón, con selector para pasar de uno a otro. Cada campeón tiene su tema: colores, tipografía, decoración, escena animada, ambiente sonoro, territorio y música. Todas comparten una sección de clasificatorias con los diez rangos animados y la explicación de cada carril. Proyecto universitario.

| Campeón | Dirección | Tema |
| --- | --- | --- |
| Viego, el Rey Arruinado | `/` | Gótico y espectral: verde niebla, Cinzel, esquinas en escuadra |
| Zoe, el Aspecto del Crepúsculo | `/?campeon=zoe` | Crepúsculo y estrellas: rosa y violeta, Fredoka, formas redondeadas |
| Zeri, la Chispa de Zaun | `/?campeon=zeri` | Eléctrica e industrial: verde lima, Oxanium, esquinas recortadas |
| Kayn, el Segador Sombrío | `/?campeon=kayn` | Rojo darkin contra azul sombrío, Teko, tarjetas cortadas de un tajo |
| Jayce, el Defensor del Mañana | `/?campeon=jayce` | Latón de Piltóver y azul hextech, Josefin Sans, malla de hexágonos |
| Nami, la Invocadora de Mareas | `/?campeon=nami` | Azul de mar abierto, Cormorant, olas y burbujas |

## Cómo ejecutarlo

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # revisa tipos y compila a dist/
npm run preview   # sirve la versión compilada
```

`npm run assets` vuelve a descargar y optimizar el arte (necesita `ffmpeg`). No hace falta correrlo: los archivos ya optimizados están en `public/`. Acepta un campeón o `shared` para regenerar solo una parte: `npm run assets -- zoe`.

La página está publicada en GitHub Pages: https://kaaapo.github.io/campeones-lol/. Cada `push` a `main` la compila y la vuelve a publicar (`.github/workflows/pages.yml`).

## Cómo está armado

Es una sola plantilla (`index.html`) sin textos fijos. Todo lo que se ve sale de un objeto de datos por campeón (`src/champions/`), tipado en `types.ts`.

1. Un script pequeño en el `<head>` lee `?campeon=` y anota el campeón en `<html data-champion="…">` antes de pintar nada. Con eso el tema de color y la tipografía son los correctos desde el primer fotograma, y solo se precargan la imagen y la fuente de ese campeón.
2. `src/styles/champions.css` redefine las variables de tema según ese atributo.
3. `src/modules/content.ts` rellena la plantilla con los datos, y el resto de módulos arma cada sección.

Cambiar de campeón es navegar a la misma página con otro parámetro. Para que no se sienta como un salto, un telón del color del campeón elegido cubre la pantalla al salir, y la página nueva arranca tapada por ese telón y lo levanta al estar lista.

### Añadir un campeón

1. Agregar su configuración de recursos en `scripts/assets.mjs` y correr `npm run assets -- <id>`.
2. Crear `src/champions/<id>.ts` con sus datos y registrarlo en `src/champions/index.ts` y en `ChampionId`.
3. Darle un tema en `src/styles/champions.css`, una escena en `src/modules/scenes.ts` y su nombre en el script del `<head>` (y, si usa otra tipografía, su precarga).
4. Indicar su carril en `lane`: con eso aparece en la sección de clasificatorias.

## Tecnologías

| Pieza | Para qué |
| --- | --- |
| TypeScript | Lenguaje de todo el código, en modo estricto |
| Vite | Servidor de desarrollo y compilación |
| GSAP (ScrollTrigger, SplitText) | Animaciones ligadas al scroll y de texto |
| Lenis | Scroll suave |
| WebGL | Niebla de la portada y aspectos en movimiento, con sombreadores escritos a mano |
| Web Audio | Ambiente sonoro sintetizado y efectos del juego |
| Reproductor de SoundCloud | Tema oficial de cada campeón, desde la cuenta de League of Legends |
| sharp y ffmpeg | Optimización de imágenes, videos y audio (solo al preparar recursos) |

## Estructura

```
index.html              Plantilla de la página (sin textos fijos)
src/
  main.ts               Punto de entrada: orden de arranque
  data.ts               Datos compartidos: regiones del mapa y parche
  ranked.ts             Los diez rangos y las cinco posiciones
  champions/
    types.ts            La forma de un campeón
    viego.ts zoe.ts zeri.ts kayn.ts jayce.ts nami.ts
    index.ts            Registro y campeón actual
  modules/
    content.ts          Rellena la plantilla con los datos del campeón
    selector.ts         Selector de campeón y telón de cambio
    intro.ts            Tráiler de entrada
    scenes.ts           Escena fijada de cada campeón
    abilities.ts        Selector de habilidades y video
    skins.ts            Galería de aspectos
    living.ts           Aspectos en movimiento (video oficial o sombreador)
    territory.ts        Mapa de Runaterra, lugares y campeones de la región
    ranked.ts           Rangos (video de ascenso y emblema) y carriles sobre el minimapa
    music.ts            Tema oficial: reproductor de SoundCloud, en su sección o en ventana pequeña
    audio.ts            Botón de sonido, volumen, voz y efectos
    soundscape.ts       Ambiente sintetizado y efectos grabados del juego, con Web Audio
    mist.ts             Niebla de la portada en WebGL
    motion.ts           Scroll suave y animaciones
    dom.ts              Utilidades
  styles/
    base.css            Variables, base, barra y pie
    sections.css        Secciones
    effects.css         Efectos, sonido y música
    territory.css       Territorio
    ranked.css          Clasificatorias
    champions.css       Un tema por campeón, selector y telón
scripts/assets.mjs      Descarga y optimiza el arte
public/
  img/<campeón>/        Portada, aspectos, habilidades, región
  img/shared/           Mapa, emblemas de región, iconos de campeones, emblemas de rango y minimapa
  video/<campeón>/      Habilidades, región y splash animado
  video/shared/         Animación de ascenso de cada rango y tráiler de entrada
  audio/<campeón>/      Voz y sello de selección
  audio/shared/         Sonidos de interfaz del cliente y del mapa, y el de ascenso de cada rango
```

## Qué cambia de un campeón a otro

- **Tema visual:** colores, tipografía de títulos, forma de las esquinas (rectas, redondeadas o recortadas), fondo (niebla, cielo de estrellas o rejilla de circuito) y cursor.
- **Portada:** su arte, la niebla con sus colores y el ángulo del tajo de luz de la entrada.
- **Escena fijada:** a Viego se le parte el corazón y llega «La Ruina»; a Zoe se le abre un portal y la estrella se cuela por él; el rayo de Zeri se carga hasta descargarse; Rhaast abre el ojo en la guadaña de Kayn y la sombra se separa del filo; el martillo de Jayce se abre y dispara su núcleo hextech; la marea llena la piedra lunar de Nami.
- **Contenido:** cita, biografía, historia en cinco capítulos, habilidades con sus videos, atributos y aspectos.
- **Territorio:** las Islas de la Sombra, Targón, Zaun, Jonia, Piltóver o el mar de los marai, con su paisaje, su ubicación en el mapa de Runaterra, cuatro lugares y los campeones de la región.
- **Sonido:** ambiente propio sintetizado (viento y espectros, campanillas, zumbido eléctrico y chispazos, o burbujas que suben), su voz y su tema oficial.

## Secciones

- **Tráiler de entrada:** al abrir el sitio en escritorio, una vez por sesión, se ve el video de portada del sitio oficial de League of Legends antes de pasar a la página del campeón; se cierra con «Entrar» o con Escape. En el móvil no arranca solo (son 3 MB), pero el botón «Ver tráiler del juego» de la portada lo abre en cualquier pantalla.
- **Portada:** entrada con un tajo de luz, título letra por letra y niebla que se aparta con el cursor.
- **Campeón:** su cita, que se enciende palabra por palabra, su biografía y su ficha.
- **Escena fijada:** avanza con el scroll.
- **Historia:** línea de tiempo que se dibuja al bajar.
- **Territorio:** mapa oficial de Runaterra con el emblema de cada región. La posición de cada emblema es el centro de la máscara de terreno oficial de esa región. Al pasar por un emblema, la ficha de al lado dice qué región es; todas las fichas ocupan la misma celda, así que nada se mueve al cambiar. Un botón acerca el mapa a la región del campeón.
- **Habilidades:** videos oficiales, atajos Q, W, E y R, destello al cambiar y onda de choque en la definitiva.
- **Atributos:** valoraciones y atributos base con contadores animados.
- **Aspectos:** barrido con un filo de luz; cada aspecto tiñe la sección con su color y cobra movimiento (video oficial si lo tiene, o un sombreador WebGL que hace ondular y latir las zonas brillantes).
- **Banda sonora:** el botón «Tema» de la barra hace sonar el tema oficial desde cualquier parte de la página; el reproductor está en su sección y puede pasar a una ventana pequeña flotante. Es un único reproductor que nunca se mueve dentro del documento (la ventana pequeña es el mismo elemento con `position: fixed`), así que la música no se corta. Tiene control de volumen en la barra y en la sección. Suena con el reproductor de SoundCloud, desde la cuenta oficial de League of Legends: antes usaba YouTube, que antepone anuncios a la pista.
- **Sonido:** el botón «Sonido» enciende el ambiente del campeón y los efectos, con su propio deslizador de volumen (se recuerda entre visitas). Los efectos de las interacciones son los del juego: los de la interfaz del cliente al pasar, pulsar, abrir el selector o fijar un campeón; los del mapa interactivo de Runaterra en el territorio; y el del ascenso de cada rango, que acompaña a su animación.
- **Rankeds:** los diez rangos de las clasificatorias, de Hierro a Retador. Al elegir uno se reproduce su animación oficial de ascenso (el emblema se forja con luz) y, cuando termina, la releva la imagen nítida del emblema, que queda flotando con un destello recortado con su propia silueta. El video y la imagen salen del mismo recorte, así que el relevo no se nota. Debajo, los cinco carriles sobre el minimapa de la Grieta del Invocador: cada posición dibuja su recorrido, explica qué hace y enlaza a los campeones del sitio que la juegan. Se abre el carril del campeón de la página.
- **Cambia de campeón:** acceso directo a los otros cinco.

## Rendimiento

Medido con Lighthouse sobre la versión compilada:

| | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
| --- | --- | --- | --- | --- |
| Escritorio | 99-100 | 100 | 100 | 100 |
| Móvil | ~89 | 100 | 100 | 100 |

El valor de móvil varía entre 86 y 91 según la página, la corrida y la carga del equipo al medir. El desplazamiento de diseño (CLS) es 0 en todas.

Decisiones que lo sostienen:

- Imágenes en AVIF y WebP, en varios anchos; el navegador descarga la más liviana que le sirve.
- Solo se precargan la imagen de portada y la tipografía del campeón de la página; el resto carga de forma diferida.
- Los videos solo se descargan al acercarse a su sección.
- Las animaciones mueven únicamente `transform` y `opacity`, que no obligan a recalcular el diseño.
- El arranque está repartido en pasos pequeños, cediendo el control al navegador entre uno y otro.
- Los sombreadores WebGL se compilan en segundo plano y se detienen cuando no están en pantalla.
- El sonido y el reproductor de SoundCloud no cuestan nada al cargar: se crean con el primer clic, y los efectos grabados (unos 220 KB en total) se descargan al encender el sonido.
- Al cambiar de campeón, la tipografía y la portada del nuevo ya están en caché (se piden por adelantado) y el telón no se levanta hasta que están listas.
- Tipografías alojadas en el propio sitio. La de Kayn tiene una sustituta con sus mismas métricas, para que el cambio de fuente no mueva nada.
- El bloque de texto de la portada permanece oculto hasta que el script lo rellena: así crecer de vacío a lleno no produce un salto.
- Los videos de ascenso de los rangos pesan entre 85 y 250 KB y solo se descargan al elegir el rango, con la sección en pantalla.
- Si el sistema pide reducir el movimiento, la página se muestra estática y completa.

## Créditos y aviso legal

Arte, videos, voces y sellos sonoros, textos de habilidades, citas y biografías cortas: Riot Games, obtenidos de Data Dragon, Community Dragon y el Universo de League of Legends. Los emblemas de rango, sus animaciones de ascenso, los iconos de posición y el minimapa vienen del cliente del juego, a través de Community Dragon y Data Dragon. El mapa de Runaterra y los emblemas de región vienen del mapa interactivo oficial (map.leagueoflegends.com); los paisajes e ilustraciones de cada región, de su ficha en el Universo. El tráiler de entrada es el video de portada del sitio oficial de League of Legends. Los sonidos de interfaz son los del cliente del juego (Community Dragon) y los del mapa interactivo de Runaterra. La música se reproduce incrustada desde la cuenta oficial de League of Legends en SoundCloud; no se copia.

Son redacción propia, basada en las biografías oficiales: los capítulos de la historia de cada campeón, las frases de la escena fijada, los títulos de sección y las frases que ubican cada región en el mapa. También lo son las descripciones de los rangos y de los carriles.

Proyecto sin fines de lucro. No está respaldado por Riot Games y no refleja los puntos de vista ni las opiniones de Riot Games ni de ninguna persona involucrada oficialmente en la producción o gestión de las propiedades de Riot Games. League of Legends y Riot Games son marcas comerciales o marcas registradas de Riot Games, Inc.
