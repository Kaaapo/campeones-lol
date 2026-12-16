// Zoe, el Aspecto del Crepúsculo. Textos de habilidades, cita y biografía
// corta: Riot Games (Data Dragon y Universo de League of Legends, es_MX).
// Los capítulos de la historia son un resumen propio de su biografía oficial.
import type { Champion } from './types';

export const zoe: Champion = {
  id: 'zoe',
  name: 'Zoe',
  title: 'El Aspecto del Crepúsculo',
  icon: 'Zoe',
  lane: 'mid',

  hero: {
    eyebrow: 'Targón · League of Legends',
    alt: 'Zoe, una niña de cabello larguísimo que pasa del rosa al azul, flota sonriente entre destellos',
    width: 1920,
    height: 1135,
    role: 'Maga',
    position: 'Carril central',
    difficulty: 'Media',
    slash: -24,
  },

  quote:
    'Traigo un mensaje para todos ustedes… una advertencia, un símbolo. Pero, primero, ¡quiero ver los destellos en el aire!',

  about: {
    title: 'La mensajera que juega con los mundos',
    lead: 'Como la personificación de las travesuras, la imaginación y el cambio, Zoe actúa como la mensajera cósmica de Targón y anuncia grandes acontecimientos que pueden alterar mundos.',
    body: 'Su mera presencia distorsiona las matemáticas arcanas que rigen las realidades; en ocasiones, sin ser consciente de su poder, provoca todo tipo de cataclismos. Un encuentro con Zoe puede ser alegre y alentador, pero siempre hay algo más detrás de las apariencias y a menudo es muy peligroso.',
    facts: [
      ['Título', 'El Aspecto del Crepúsculo'],
      ['Región', 'Targón'],
      ['Rol', 'Maga'],
      ['Posición', 'Carril central'],
      ['Recurso', 'Maná'],
      ['Lanzamiento', 'Noviembre de 2017 · Parche 7.23'],
    ],
  },

  scene: {
    label: 'El portal del Crepúsculo',
    art: `
      <g class="scene__beat">
        <circle class="scene__stroke zoe__ring zoe__ring--outer" pathLength="1" cx="50" cy="50" r="40" />
        <circle class="scene__stroke zoe__ring zoe__ring--inner" pathLength="1" cx="50" cy="50" r="29" />
        <path class="scene__shape zoe__star" d="M50 20 56.5 43.5 80 50 56.5 56.5 50 80 43.5 56.5 20 50 43.5 43.5Z" />
        <g class="zoe__sparkles">
          <path class="scene__shape" d="M16 18l1.6 4.4L22 24l-4.4 1.6L16 30l-1.6-4.4L10 24l4.4-1.6Z" />
          <path class="scene__shape" d="M84 70l1.3 3.7L89 75l-3.7 1.3L84 80l-1.3-3.7L79 75l3.7-1.3Z" />
          <path class="scene__shape" d="M82 14l1 2.9 2.9 1-2.9 1-1 2.9-1-2.9-2.9-1 2.9-1Z" />
          <path class="scene__shape" d="M20 78l1 2.9 2.9 1-2.9 1-1 2.9-1-2.9-2.9-1 2.9-1Z" />
        </g>
      </g>`,
    lineA: 'Donde ella aparece, algo está por cambiar.',
    lineB: 'Y ni ella sabe qué anuncia su llegada.',
    word: 'Crepúsculo',
  },

  headings: {
    story: 'Cómo una niña se volvió un Aspecto',
    abilities: 'Trucos de una alborotadora cósmica',
    stats: 'Pequeña, pero cósmica',
    skins: 'Un disfraz para cada travesura',
    music: 'El tema del Crepúsculo',
  },

  chapters: [
    {
      numeral: 'I',
      place: 'Monte Targón',
      title: 'Una chica cualquiera',
      text: 'Zoe no venció adversidades ni escaló la montaña. Era una chica normal entre los Rakkor: creativa, obstinada, distraída y traviesa, de las que se escapan de estudiar los textos sagrados en busca de algo menos aburrido.',
    },
    {
      numeral: 'II',
      place: 'El acantilado',
      title: 'La sexta opción',
      text: 'Acorralada por sus maestros al borde de un acantilado, el Aspecto del Crepúsculo puso ante ella seis objetos. Cinco la habrían ayudado a huir o a calmar las cosas. Zoe tomó la pelota de juguete y la hizo rebotar entre los sacerdotes.',
    },
    {
      numeral: 'III',
      place: 'La cúspide',
      title: 'El portal',
      text: 'Encantado con su irreverencia, el Aspecto abrió un portal resplandeciente hacia la cima del Monte Targón. Zoe se lanzó con una pirueta hacia atrás y se fusionó con él, no sin antes sacarles la lengua a sus maestros.',
    },
    {
      numeral: 'IV',
      place: 'Entre dimensiones',
      title: 'Siglos en un año',
      text: 'Viajó hasta los confines del entendimiento de los mortales, jugando con realidades que pocos han visto. Para ella pasó apenas un año; en Runaterra, varios siglos. Al volver recorrió el tiempo para ver todo lo que se había perdido.',
    },
    {
      numeral: 'V',
      place: 'Las estrellas',
      title: 'El perrito espacial',
      text: 'Entre las estrellas encontró a Aurelion Sol, el dragón cósmico humillado por los otros Aspectos, y prometió protegerlo. Mientras tanto, su presencia anuncia que Runaterra está al borde de una profunda transformación.',
    },
  ],

  territory: {
    region: 'targon',
    name: 'Targón',
    alt: 'El Monte Targón alzándose sobre las nubes bajo un cielo estrellado',
    lead: 'El Monte Targón es la cima más poderosa de Runaterra: una montaña imponente de roca calcinada por el sol, en medio de una cordillera de cumbres sin igual en el mundo.',
    paragraphs: [
      'Queda lejos de la civilización y su cúspide es casi imposible de alcanzar. Los pocos que llegan casi nunca hablan de lo que vieron; algunos vuelven imbuidos por un Aspecto de poder inhumano y sobrenatural.',
      'Zoe no escaló la montaña. Era una chica de los Rakkor, las tribus que viven en sus faldas, y el Aspecto del Crepúsculo la eligió sin que superara ninguna prueba.',
    ],
    home: 'Las montañas del suroeste de Shurima. El Monte Targón es la cima más poderosa de Runaterra.',
    placesTitle: 'Lugares de Targón',
    dwellersTitle: 'Campeones de Targón',
    places: [
      {
        width: 1920,
        height: 946,
        tag: 'El cielo',
        title: 'Una vez en la vida',
        text: 'Los cielos alrededor del Monte Targón resplandecen con cometas ardientes y constelaciones que no pueden verse en ningún otro lugar de Runaterra.',
      },
      {
        width: 1920,
        height: 959,
        tag: 'Las tribus',
        title: 'Hogar de los Rakkor',
        text: 'Durante miles de años, las tribus migrantes de los Rakkor han esculpido mercados, casas de temporada y cámaras ceremoniales en las propias montañas.',
      },
      {
        width: 1868,
        height: 948,
        tag: 'Los caminos',
        title: 'El camino abovedado',
        text: 'Los caminos más antiguos entre las montañas están señalizados con portales ancestrales de metal resplandeciente.',
      },
      {
        width: 1920,
        height: 935,
        tag: 'Los Solari',
        title: 'Templo del Solsticio',
        text: 'La entrada a este templo Solari, en las colinas orientales del Monte Targón, está tallada en mármol con veteado dorado.',
      },
    ],
    dwellers: [
      ['Zoe', 'Zoe'],
      ['Aurelion Sol', 'AurelionSol'],
      ['Aphelios', 'Aphelios'],
      ['Diana', 'Diana'],
      ['Leona', 'Leona'],
      ['Pantheon', 'Pantheon'],
      ['Soraka', 'Soraka'],
      ['Taric', 'Taric'],
    ],
  },

  marquee: ['El Aspecto del Crepúsculo', 'Estrella Saltarina', 'Salto de Portal', 'Monte Targón', 'Aurelion Sol', 'Burbuja Dormilona'],

  abilities: [
    {
      key: 'p',
      label: 'P',
      kind: 'Pasiva',
      name: '¡Más Chispas!',
      description: ['Después de lanzar un hechizo, el siguiente ataque básico de Zoe infligirá daño mágico adicional.'],
    },
    {
      key: 'q',
      label: 'Q',
      kind: 'Habilidad',
      name: '¡Estrella Saltarina!',
      description: [
        'Zoe dispara un misil que puede redirigir mientras este vuela. Inflige más daño entre más tiempo vuele en línea recta.',
      ],
      cooldown: '8.5 / 8 / 7.5 / 7 / 6.5 s',
      range: '800',
      cost: '40 / 45 / 50 / 55 / 60 de maná',
    },
    {
      key: 'w',
      label: 'W',
      kind: 'Habilidad',
      name: 'Ladrona de Hechizos',
      description: [
        'Zoe puede recoger los restos de hechizos de invocador y los lanzamientos de activas de objetos y lanzarlos una vez.',
        'Cada que lance un hechizo de invocador, obtiene 3 misiles que se dispararán al objetivo más cercano.',
      ],
      cost: 'Sin costo',
    },
    {
      key: 'e',
      label: 'E',
      kind: 'Habilidad',
      name: 'Burbuja Dormilona',
      description: [
        'Hace que el objetivo quede aletargado y después se duerma. Mientras dure el efecto, se reduce la resistencia mágica del objetivo. La primera fuente de daño que lo despierte se duplica hasta un límite.',
      ],
      cooldown: '18 / 17 / 16 / 15 / 14 s',
      range: '800',
      cost: '80 de maná',
    },
    {
      key: 'r',
      label: 'R',
      kind: 'Definitiva',
      name: 'Salto de Portal',
      description: ['Zoe se transporta a una posición cercana por 1 segundo. Luego, regresa.'],
      cooldown: '11 / 8 / 5 s',
      range: '575',
      cost: '40 de maná',
    },
  ],

  ratings: [
    { label: 'Ataque', value: 1 },
    { label: 'Defensa', value: 7 },
    { label: 'Magia', value: 8 },
    { label: 'Dificultad', value: 5 },
  ],

  stats: [
    { label: 'Vida', value: 630 },
    { label: 'Maná', value: 425 },
    { label: 'Daño de ataque', value: 58 },
    { label: 'Armadura', value: 21 },
    { label: 'Resistencia mágica', value: 30 },
    { label: 'Velocidad de ataque', value: 0.658, decimals: 3 },
    { label: 'Velocidad de movimiento', value: 340 },
    { label: 'Alcance de ataque', value: 550 },
  ],

  skins: [
    { id: 0, name: 'Zoe', tier: 'Clásico', accent: '#ff7ad9' },
    { id: 1, name: 'Zoe Ciber Pop', tier: 'Épico', accent: '#5ef2c1' },
    { id: 2, name: 'Zoe Veraniega', tier: 'Épico', accent: '#56d1fb' },
    { id: 9, name: 'Zoe Guardiana Estelar', tier: 'Épico', accent: '#c58bff' },
    { id: 18, name: 'Zoe Arcanista', tier: 'Épico', accent: '#7aa8ff' },
    { id: 22, name: 'Zoe Favor del Invierno', tier: 'Épico', accent: '#8fb4ff' },
    { id: 33, name: 'Zoe Estrella Oscura', tier: 'Épico', accent: '#c06bff' },
    { id: 45, name: 'Zoe Monerías de Café', tier: 'Épico', accent: '#ff7a6b' },
  ],

  theme: {
    youtubeId: 'ozYIo2O2b6E',
    title: 'Zoe, the Aspect of Twilight',
    note: 'Música oficial de League of Legends · Riot Games',
  },

  footer: 'Un encuentro con Zoe puede ser alegre, pero siempre hay algo más detrás.',

  mist: { deep: [0.2, 0.07, 0.36], bright: [1, 0.52, 0.86], spark: [1, 0.9, 0.7], sparks: 0.76 },

  // Do mayor, ligero y con campanillas: un cielo lleno de estrellas.
  sound: {
    drone: [
      [65.4, 'sine', 1],
      [130.9, 'sine', 0.6],
      [196.1, 'sine', 0.4],
      [261.8, 'triangle', 0.2],
      [329.7, 'sine', 0.16],
    ],
    droneLevel: 0.06,
    windLevel: 0.16,
    event: 'chime',
    notes: [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5],
    every: [1400, 4200],
  },
};
