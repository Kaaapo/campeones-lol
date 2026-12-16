// Viego, el Rey Arruinado. Textos de habilidades, cita y biografía corta:
// Riot Games (Data Dragon y Universo de League of Legends, es_MX).
import type { Champion } from './types';

export const viego: Champion = {
  id: 'viego',
  name: 'Viego',
  title: 'El Rey Arruinado',
  icon: 'Viego',
  lane: 'jungle',

  hero: {
    eyebrow: 'Islas de la Sombra · League of Legends',
    alt: 'Viego, de cabello blanco y corona espectral, empuña un mandoble que brilla en verde',
    width: 1900,
    height: 1127,
    role: 'Asesino · Luchador',
    position: 'Jungla',
    difficulty: 'Media',
    slash: -11,
  },

  quote: 'Ningún precio es demasiado alto. Ninguna atrocidad está fuera de mi alcance. Por ella… haré lo que sea.',

  about: {
    title: 'Un corazón roto que ahoga al mundo',
    lead: 'Otrora gobernante de un reino perdido en el tiempo, Viego falleció hace más de mil años cuando su intento de regresar a su esposa de la muerte desencadenó la catástrofe mágica conocida como la Ruina.',
    body: 'Transformado en un poderoso espectro, y torturado por una interminable obsesión por su reina muerta hace siglos, Viego ahora es el Rey Arruinado. Azota Runaterra con la Niebla Negra que brota continuamente de su cruel y roto corazón, condenado a una perpetua cruzada por traer de regreso a su esposa.',
    facts: [
      ['Título', 'El Rey Arruinado'],
      ['Región', 'Islas de la Sombra'],
      ['Rol', 'Asesino · Luchador'],
      ['Posición', 'Jungla'],
      ['Recurso', 'Ninguno, no usa maná'],
      ['Lanzamiento', 'Enero de 2021 · Parche 11.2'],
    ],
  },

  scene: {
    label: 'El corazón roto',
    art: `
      <defs>
        <clipPath id="heart-left"><polygon points="-20,-20 50,-20 50,18 44,34 55,46 46,60 52,72 50,120 -20,120" /></clipPath>
        <clipPath id="heart-right"><polygon points="120,-20 50,-20 50,18 44,34 55,46 46,60 52,72 50,120 120,120" /></clipPath>
      </defs>
      <g class="scene__beat">
        <g class="scene__shape heart__half heart__half--left" clip-path="url(#heart-left)">
          <path d="M50 90C20 66 5 46 5 28 5 14 16 5 28 5c10 0 18 6 22 15 4-9 12-15 22-15 12 0 23 9 23 23 0 18-15 38-45 62Z" />
        </g>
        <g class="scene__shape heart__half heart__half--right" clip-path="url(#heart-right)">
          <path d="M50 90C20 66 5 46 5 28 5 14 16 5 28 5c10 0 18 6 22 15 4-9 12-15 22-15 12 0 23 9 23 23 0 18-15 38-45 62Z" />
        </g>
        <polyline class="scene__stroke heart__crack" pathLength="1" points="50,20 44,34 55,46 46,60 52,72 50,90" />
      </g>`,
    lineA: 'Por ella lo entregó todo.',
    lineB: 'Y el mundo pagó el precio.',
    word: 'La Ruina',
  },

  headings: {
    story: 'La caída de un reino olvidado',
    abilities: 'El arsenal del soberano',
    stats: 'La medida de un rey',
    skins: 'Los rostros de la Ruina',
    music: 'El tema del Rey Arruinado',
  },

  chapters: [
    {
      numeral: 'I',
      place: 'Camavor',
      title: 'El rey que no debía reinar',
      text: 'Segundo hijo de un rey dinástico, Viego creció entre comodidades, sin deseo ni talento para gobernar. La muerte imprevista de su hermano mayor le puso sobre la cabeza una corona que nunca quiso.',
    },
    {
      numeral: 'II',
      place: 'La corte',
      title: 'Isolde',
      text: 'Todo cambió al conocer a una humilde costurera. Viego la hizo su reina y le entregó su vida entera: no iba a ningún lado sin ella, mientras el reino que debía cuidar comenzaba a desmoronarse.',
    },
    {
      numeral: 'III',
      place: 'El atentado',
      title: 'La daga envenenada',
      text: 'La hoja de un asesino buscaba al rey, pero fue Isolde quien recibió el rasguño. Viego vació las arcas del reino buscando una cura. Todo fue en vano: ella murió en su lecho, y él sucumbió a la locura.',
    },
    {
      numeral: 'IV',
      place: 'Las Islas Bendecidas',
      title: 'Las aguas y la Ruina',
      text: 'Con su ejército tomó por la fuerza las islas cuyas aguas curaban cualquier mal. Isolde regresó, pero como un espectro furioso que le clavó su propia espada en el corazón. La magia estalló y lo consumió todo.',
    },
    {
      numeral: 'V',
      place: 'Mil años después',
      title: 'El regreso del rey',
      text: 'Su nombre fue olvidado hasta que Viego se levantó de nuevo. La Niebla Negra brota sin control de su corazón roto y arrasa Runaterra mientras él busca, cueste lo que cueste, volver a ver el rostro de Isolde.',
    },
  ],

  territory: {
    region: 'shadow-isles',
    name: 'Las Islas de la Sombra',
    alt: 'Ruinas de las Islas de la Sombra envueltas en niebla verde',
    lead: 'Esta tierra condenada alguna vez fue el hogar de una civilización noble e iluminada, conocida por sus aliados y emisarios como las Islas Bendecidas.',
    paragraphs: [
      'Hoy una malévola Niebla Negra cubre permanentemente las islas, y la tierra misma está contaminada por la hechicería oscura. Quienes mueren dentro de la Niebla quedan condenados a rondar este lugar por toda la eternidad.',
      'Viego llegó aquí desde Camavor, un reino del este, más allá del mar y fuera de este mapa. Vino a buscar unas aguas capaces de curar cualquier mal. Lo que dejó fue la Ruina.',
    ],
    home: 'Al sureste de Runaterra, solas en mar abierto. Antes de la Ruina se llamaban las Islas Bendecidas.',
    route: { d: 'M100 30C96.5 32 92.6 36.5 89.4 43.6', label: 'Hacia Camavor', x: 96.2, y: 38 },
    placesTitle: 'Lugares de las Islas',
    dwellersTitle: 'Quienes las rondan',
    places: [
      {
        width: 1920,
        height: 1080,
        tag: 'Antes de la Ruina',
        title: 'Las Islas Bendecidas',
        text: 'Fueron el hogar de una civilización noble e iluminada, oculta a los forasteros y dedicada al conocimiento.',
      },
      {
        width: 1920,
        height: 721,
        tag: 'La capital',
        title: 'Helia',
        text: 'La capital de las Islas Bendecidas se ubicaba en la costa. Tras la Ruina, varias partes de la ciudad quedaron inundadas.',
      },
      {
        width: 1920,
        height: 726,
        tag: 'Ruinas',
        title: 'Las Criptas de Arcana',
        text: 'Destrozadas por el cataclismo, hoy son una confluencia de magia oscura.',
      },
      {
        width: 1920,
        height: 814,
        tag: 'El corazón de las Islas',
        title: 'El cráter',
        text: 'Un día fue una gran galería de artefactos antiguos, en el corazón de las Islas de la Sombra.',
      },
    ],
    dwellers: [
      ['Viego', 'Viego'],
      ['Thresh', 'Thresh'],
      ['Hecarim', 'Hecarim'],
      ['Kalista', 'Kalista'],
      ['Karthus', 'Karthus'],
      ['Yorick', 'Yorick'],
      ['Gwen', 'Gwen'],
      ['Elise', 'Elise'],
      ['Maokai', 'Maokai'],
      ['Vex', 'Vex'],
    ],
  },

  marquee: ['El Rey Arruinado', 'Niebla Negra', 'Rompecorazones', 'Islas de la Sombra', 'Isolde', 'Camavor'],

  abilities: [
    {
      key: 'p',
      label: 'P',
      kind: 'Pasiva',
      name: 'Dominio del Soberano',
      description: [
        'Los enemigos que caen ante Viego se convierten en espectros. Viego se apodera por un momento del cuerpo del enemigo muerto cuando ataca a un espectro, con lo que se cura un porcentaje de la vida máxima de su objetivo y obtiene acceso a sus habilidades básicas y objetos.',
        'Reemplaza su definitiva por un lanzamiento sin costo de su propia definitiva.',
      ],
    },
    {
      key: 'q',
      label: 'Q',
      kind: 'Habilidad',
      name: 'Espada del Rey Arruinado',
      description: [
        'La espada espectral de Viego inflige daño adicional al impacto igual a un porcentaje de la vida actual de forma pasiva y ataca dos veces a los enemigos que haya impactado recientemente con una habilidad para robarles vida.',
        'Viego puede activar esta habilidad para realizar una estocada con su mandoble y empalar a los enemigos delante de él.',
      ],
      cooldown: '5 / 4.5 / 4 / 3.5 / 3 s',
      range: '600',
      cost: 'Sin costo',
    },
    {
      key: 'w',
      label: 'W',
      kind: 'Habilidad',
      name: 'Fauces Espectrales',
      description: [
        'Viego carga antes de desplazarse hacia adelante y libera una bola de Niebla Negra concentrada que aturde al primer enemigo alcanzado.',
      ],
      cooldown: '8 s',
      range: '400',
      cost: 'Sin costo',
    },
    {
      key: 'e',
      label: 'E',
      kind: 'Habilidad',
      name: 'Sendero Arruinado',
      description: [
        'Viego ordena a la Niebla Negra que vigile y rodee una parte del terreno. Viego puede esconderse en la Niebla como un espectro y así obtener camuflaje, velocidad de movimiento y velocidad de ataque.',
      ],
      cooldown: '14 / 12 / 10 / 8 / 6 s',
      range: '750',
      cost: 'Sin costo',
    },
    {
      key: 'r',
      label: 'R',
      kind: 'Definitiva',
      name: 'Rompecorazones',
      description: [
        'Viego se teletransporta a un lugar cercano y ejecuta a un campeón enemigo al llegar, perforando su corazón y causando una onda de choque destructiva a su alrededor que repele a sus aliados.',
      ],
      cooldown: '120 / 100 / 80 s',
      range: '500',
      cost: 'Sin costo',
    },
  ],

  ratings: [
    { label: 'Ataque', value: 6 },
    { label: 'Defensa', value: 4 },
    { label: 'Magia', value: 2 },
    { label: 'Dificultad', value: 5 },
  ],

  stats: [
    { label: 'Vida', value: 630 },
    { label: 'Daño de ataque', value: 57 },
    { label: 'Armadura', value: 34 },
    { label: 'Resistencia mágica', value: 32 },
    { label: 'Velocidad de ataque', value: 0.658, decimals: 3 },
    { label: 'Velocidad de movimiento', value: 345 },
    { label: 'Alcance de ataque', value: 200 },
    { label: 'Regeneración de vida', value: 7, unit: '/ 5 s' },
  ],

  skins: [
    { id: 0, name: 'Viego', tier: 'Clásico', accent: '#3df0c5' },
    { id: 1, name: 'Viego Bestia Lunar', tier: 'Épico', accent: '#f6c453' },
    { id: 10, name: 'Viego Disonancia de Pentakill', tier: 'Épico', accent: '#ff6a4d' },
    { id: 19, name: 'Viego EDG', tier: 'Épico', accent: '#8fc4ff' },
    { id: 21, name: 'Rey Viego', tier: 'Épico', accent: '#e6b56c' },
    { id: 30, name: 'Viego Peleador Álmico', tier: 'Legendario', accent: '#ff6aa8' },
    { id: 37, name: 'Viego Worlds 2024', tier: 'Épico', accent: '#5b9bff' },
    { id: 43, name: 'Viego Rex Mortis', tier: 'Exaltado', accent: '#ff4d6d', animated: true },
  ],

  theme: {
    soundcloud: 1047893254,
    title: 'Viego, The Ruined King',
    note: 'Tema oficial · League of Legends en SoundCloud',
  },

  footer: 'Su reinado es uno de terror. Su amor es eterno.',

  mist: { deep: [0.02, 0.26, 0.23], bright: [0.42, 1, 0.86], spark: [0.62, 1, 0.9], sparks: 0.86 },

  // La menor, grave y con viento: las Islas de la Sombra.
  sound: {
    drone: [
      [55, 'sine', 1],
      [55.35, 'sine', 0.8],
      [110.2, 'triangle', 0.5],
      [164.6, 'sine', 0.3],
      [220.4, 'sine', 0.22],
      [261.9, 'sine', 0.07],
    ],
    droneLevel: 0.09,
    windLevel: 0.3,
    event: 'spectre',
    notes: [220, 261.63, 329.63, 392, 440, 523.25, 659.25],
    every: [3800, 10300],
  },
};
