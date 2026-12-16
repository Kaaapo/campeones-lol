// Nami, la Invocadora de Mareas. Textos de habilidades, cita y biografía corta:
// Riot Games (Data Dragon y Universo de League of Legends, es_MX).
// Los capítulos de la historia son un resumen propio de su biografía oficial.
import type { Champion } from './types';

export const nami: Champion = {
  id: 'nami',
  name: 'Nami',
  title: 'La Invocadora de Mareas',
  icon: 'Nami',
  lane: 'support',

  hero: {
    eyebrow: 'Mares de Runaterra · League of Legends',
    alt: 'Nami, vastaya de los mares, blande su báculo entre burbujas y corrientes de agua',
    width: 1215,
    height: 717,
    role: 'Soporte',
    position: 'Carril inferior',
    difficulty: 'Media',
    slash: -18,
  },

  quote: 'Yo decido lo que traerá la marea.',

  about: {
    title: 'La primera marai en pisar tierra firme',
    lead: 'Como una joven y obstinada vastaya de los mares, Nami fue la primera de la tribu Marai en dejar las olas y aventurarse a tierra firme cuando se quebrantó el ancestral acuerdo con los targonianos.',
    body: 'Sin ninguna otra opción, se dedicó a la tarea de completar el sagrado ritual que garantizaría la seguridad de su gente. En medio del caos de esta nueva era, Nami se enfrenta a un futuro incierto con valor y determinación junto a su báculo invocador de mareas para blandir la fuerza de los mismos océanos.',
    facts: [
      ['Título', 'La Invocadora de Mareas'],
      ['Región', 'Mares de Runaterra'],
      ['Rol', 'Soporte · Maga'],
      ['Posición', 'Carril inferior'],
      ['Recurso', 'Maná'],
      ['Lanzamiento', 'Diciembre de 2012'],
    ],
  },

  scene: {
    label: 'La marea',
    art: `
      <defs>
        <clipPath id="nami-tide"><rect class="nami__level" x="0" y="100" width="100" height="100" /></clipPath>
      </defs>
      <g class="scene__beat">
        <circle class="scene__shape nami__moon" cx="50" cy="40" r="23" />
        <circle class="nami__water" clip-path="url(#nami-tide)" cx="50" cy="40" r="23" />
        <path class="scene__stroke nami__wave" pathLength="1" d="M6 80c7.5-9 15-9 22 0s14.5 9 22 0 14.5-9 22 0 14.5 9 22 0" />
        <path class="scene__stroke nami__wave" pathLength="1" d="M6 92c7.5-9 15-9 22 0s14.5 9 22 0 14.5-9 22 0 14.5 9 22 0" />
        <g class="nami__bubbles">
          <circle class="scene__shape" cx="20" cy="58" r="2.6" />
          <circle class="scene__shape" cx="82" cy="50" r="1.9" />
          <circle class="scene__shape" cx="76" cy="66" r="3.1" />
          <circle class="scene__shape" cx="24" cy="30" r="1.7" />
        </g>
      </g>`,
    lineA: 'La luz de la piedra lunar se apaga.',
    lineB: 'Ella decide lo que traerá la marea.',
    word: 'La Marea',
  },

  headings: {
    story: 'De las profundidades a tierra firme',
    abilities: 'El océano en un báculo',
    stats: 'Los números de la marea',
    skins: 'Otras aguas, otras formas',
    music: 'El tema de la Invocadora de Mareas',
  },

  chapters: [
    {
      numeral: 'I',
      place: 'Los mares al oeste de Targón',
      title: 'La piedra lunar',
      text: 'Los marai, vastaya de los mares, viven junto a una grieta de la que emergen horrores. Solo los protege la luz de una piedra lunar que, más o menos cada cien años, comienza a debilitarse.',
    },
    {
      numeral: 'II',
      place: 'La aldea marai',
      title: 'El ritual',
      text: 'Cuando eso ocurre, la tribu elige a su guerrero más feroz: el Invocador de Mareas. Baja solo al abismo en busca de una perla abisal y la intercambia en la costa por una piedra nueva, traída desde la cima de Targón.',
    },
    {
      numeral: 'III',
      place: 'La prueba',
      title: 'Demasiado impulsiva',
      text: 'Nami siempre quiso ese título, pero los ancianos eligieron a Rasha, un guerrero prudente. Rasha se sumergió, y pasó un mes entero sin señales de él. Ningún Invocador de Mareas había fracasado antes.',
    },
    {
      numeral: 'IV',
      place: 'El abismo',
      title: 'La perla',
      text: 'Mientras los ancianos discutían, Nami tomó el báculo de su madre y bajó. Regresó días después con la perla, el báculo del Invocador caído y el horror en la mirada. Furiosos y admirados, los ancianos la nombraron Invocadora de Mareas.',
    },
    {
      numeral: 'V',
      place: 'La costa',
      title: 'Nadie en la playa',
      text: 'El portador de la piedra no estaba. Solo una anciana, que le explicó que el Aspecto de la Luna había huido de Targón. Nami prometió encontrarlo y, con una corriente de agua bajo sus aletas, se internó en un mundo nuevo.',
    },
  ],

  territory: {
    region: 'targon',
    name: 'El mar de los marai',
    alt: 'Nami se sumerge en la oscuridad del abismo, entre rocas afiladas',
    still: true,
    lead: 'En los mares al oeste del Monte Targón habita una tribu de vastaya conocida como los marai.',
    paragraphs: [
      'Hace mucho tiempo, estas criaturas marinas descubrieron una grieta en las profundidades, y en ella una oscuridad que amenazaba con exterminar a todas las formas de vida. En el centro de su aldea colocaron una piedra lunar, cuya luz los protege de lo que emerge del abismo.',
      'Nami no pertenece a ninguna nación de Runaterra. Su camino lleva a Targón: solo el Aspecto de la Luna puede conjurar la piedra que su gente necesita.',
    ],
    home: 'Las montañas más altas de Runaterra. Los marai viven mar adentro, al oeste: de esta cima bajaba la piedra lunar que los protege.',
    route: { d: 'M38.5 49C33 52.5 27 54.5 20.5 55', label: 'El mar de los marai', x: 20.5, y: 85.5, inside: true },
    placesTitle: 'El camino a Targón',
    dwellersTitle: 'Campeones de Targón',
    places: [
      {
        width: 1920,
        height: 986,
        tag: 'Peregrinos',
        title: 'La vida al límite',
        text: 'Peregrinos de tierras cercanas y lejanas se ven atraídos hasta las faldas del Monte Targón. Los más valientes, o más imprudentes, emprenden el peligroso ascenso hacia la cima.',
      },
      {
        width: 1920,
        height: 1112,
        tag: 'Los Rakkor',
        title: 'Labrados en la montaña',
        text: 'Durante generaciones, los Rakkor esculpieron mercados, casas, puentes y cámaras ceremoniales basándose en las formas existentes de la piedra como guía.',
      },
      {
        width: 1893,
        height: 955,
        tag: 'Los valles',
        title: 'Cuatro estaciones',
        text: 'En los valles inferiores, los Rakkor cazan y buscan comida fácilmente, cultivan huertos y se ocupan de sus rebaños.',
      },
      {
        width: 753,
        height: 541,
        tag: 'Los Lunari',
        title: 'Esperanza para el futuro',
        text: 'Algunos rumores cuentan que el Aspecto de la Luna ha vuelto a encarnarse en su forma mortal una vez más...',
      },
    ],
    dwellers: [
      ['Diana', 'Diana'],
      ['Leona', 'Leona'],
      ['Pantheon', 'Pantheon'],
      ['Taric', 'Taric'],
      ['Zoe', 'Zoe'],
      ['Soraka', 'Soraka'],
      ['Aphelios', 'Aphelios'],
      ['Aurelion Sol', 'AurelionSol'],
    ],
  },

  marquee: ['La Invocadora de Mareas', 'Prisión de Agua', 'Maremoto', 'Los marai', 'Flujo y Reflujo', 'Bendición de la Marea'],

  abilities: [
    {
      key: 'p',
      label: 'P',
      kind: 'Pasiva',
      name: 'Oleaje',
      description: ['Cuando las habilidades de Nami impactan a campeones aliados, obtienen velocidad de movimiento durante un breve momento.'],
    },
    {
      key: 'q',
      label: 'Q',
      kind: 'Habilidad',
      name: 'Prisión de Agua',
      description: ['Envía una burbuja a una zona objetivo, lo que inflige daño y aturde a todos los enemigos al impacto.'],
      cooldown: '12 / 11 / 10 / 9 / 8 s',
      range: '875',
      cost: '60 de maná',
    },
    {
      key: 'w',
      label: 'W',
      kind: 'Habilidad',
      name: 'Flujo y Reflujo',
      description: [
        'Desata una corriente de agua que rebota de un lado a otro entre aliados y campeones enemigos, lo que cura a aliados y daña a enemigos.',
      ],
      cooldown: '10 s',
      range: '725',
      cost: '70 / 75 / 80 / 85 / 90 de maná',
    },
    {
      key: 'e',
      label: 'E',
      kind: 'Habilidad',
      name: 'Bendición de la Marea',
      description: [
        'Potencia a un campeón aliado por un breve periodo. Los hechizos y ataques básicos de ese aliado infligen daño mágico adicional y ralentizan al objetivo.',
      ],
      cooldown: '11 s',
      range: '800',
      cost: '55 / 60 / 65 / 70 / 75 de maná',
    },
    {
      key: 'r',
      label: 'R',
      kind: 'Definitiva',
      name: 'Maremoto',
      description: [
        'Invoca un Maremoto masivo que lanza por el aire a los enemigos, los ralentiza e inflige daño. Los aliados alcanzados obtienen el efecto de Oleaje dos veces.',
      ],
      cooldown: '120 / 110 / 100 s',
      range: '2550',
      cost: '100 de maná',
    },
  ],

  ratings: [
    { label: 'Ataque', value: 4 },
    { label: 'Defensa', value: 3 },
    { label: 'Magia', value: 7 },
    { label: 'Dificultad', value: 5 },
  ],

  stats: [
    { label: 'Vida', value: 560 },
    { label: 'Maná', value: 365 },
    { label: 'Daño de ataque', value: 54 },
    { label: 'Armadura', value: 29 },
    { label: 'Resistencia mágica', value: 30 },
    { label: 'Velocidad de ataque', value: 0.644, decimals: 3 },
    { label: 'Velocidad de movimiento', value: 335 },
    { label: 'Alcance de ataque', value: 550 },
  ],

  skins: [
    { id: 0, name: 'Nami', tier: 'Clásico', accent: '#48d2ff' },
    { id: 7, name: 'Nami de las Profundidades', tier: 'Épico', accent: '#5fe3d0' },
    { id: 9, name: 'Programa Nami', tier: 'Épico', accent: '#73d9e8' },
    { id: 15, name: 'Nami Báculo Magnífico', tier: 'Épico', accent: '#7fa6f0' },
    { id: 24, name: 'Nami Destino Cósmico', tier: 'Épico', accent: '#9a8cff' },
    { id: 42, name: 'Nami Onda Espacial Prestigiosa', tier: 'Mítico', accent: '#f0c75e' },
    { id: 51, name: 'Nami Aquelarre', tier: 'Legendario', accent: '#e7749f' },
    { id: 68, name: 'Nami Sombra Abisal', tier: 'Mítico', accent: '#74bce7' },
  ],

  theme: {
    youtubeId: 'yeyN_lMTppQ',
    title: 'Nami, the Tidecaller',
    note: 'Música oficial de League of Legends · Riot Games',
  },

  footer: 'Yo decido lo que traerá la marea.',

  mist: { deep: [0.02, 0.13, 0.24], bright: [0.3, 0.84, 1], spark: [0.82, 1, 1], sparks: 0.6 },

  // Si bemol grave, mucho rumor de mar y burbujas que suben: el fondo del océano.
  sound: {
    drone: [
      [58.3, 'sine', 1],
      [87.3, 'sine', 0.6],
      [116.5, 'sine', 0.5],
      [174.6, 'triangle', 0.2],
      [233.1, 'sine', 0.14],
    ],
    droneLevel: 0.07,
    windLevel: 0.34,
    event: 'drop',
    notes: [440, 523.25, 659.25, 783.99, 987.77],
    every: [1600, 5200],
  },
};
