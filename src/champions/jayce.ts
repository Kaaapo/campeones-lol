// Jayce, el Defensor del Mañana. Textos de habilidades, cita y biografía corta:
// Riot Games (Data Dragon y Universo de League of Legends, es_MX).
// Los capítulos de la historia son un resumen propio de su biografía oficial.
import type { Champion } from './types';

export const jayce: Champion = {
  id: 'jayce',
  name: 'Jayce',
  title: 'El Defensor del Mañana',
  icon: 'Jayce',
  lane: 'top',

  hero: {
    eyebrow: 'Piltóver · League of Legends',
    alt: 'Jayce alza su martillo hextech, que chisporrotea con electricidad',
    width: 1215,
    height: 717,
    role: 'Luchador',
    position: 'Carril superior',
    difficulty: 'Alta',
    slash: 28,
  },

  quote: 'Confiad en mí: si somos listos, Piltóver podrá resistir ante cualquier amenaza. Yo mismo soy la prueba viviente de ello.',

  about: {
    title: 'El hombre del progreso',
    lead: 'Jayce Talis es un brillante inventor que, junto con su amigo Viktor, hizo los primeros grandes descubrimientos en el campo de la tecnología Hextech.',
    body: 'Admirado por toda la ciudad, Jayce intenta vivir a la altura de su reputación, pero no siempre es sencillo ser «el Hombre del progreso». Ha comenzado a ver las formas en las que sus inventos agravaron la división entre Piltóver y Zaun, por lo que ahora, armado con su martillo Hextech, está listo para defender el mañana.',
    facts: [
      ['Título', 'El Defensor del Mañana'],
      ['Región', 'Piltóver'],
      ['Rol', 'Luchador · Tirador'],
      ['Posición', 'Carril superior'],
      ['Recurso', 'Maná'],
      ['Lanzamiento', 'Julio de 2012'],
    ],
  },

  scene: {
    label: 'El martillo se transforma',
    art: `
      <g class="scene__beat">
        <line class="scene__stroke jayce__beam" pathLength="1" x1="50" y1="15" x2="50" y2="-16" />
        <rect class="scene__shape" x="47" y="40" width="6" height="50" />
        <path class="scene__shape" d="M42 90h16v5H42Z" />
        <polygon class="jayce__core" points="50,19 57.5,23.5 57.5,32.5 50,37 42.5,32.5 42.5,23.5" />
        <path class="jayce__half jayce__half--left" d="M24 15h26v26H24l-5-6V21Z" />
        <path class="jayce__half jayce__half--right" d="M50 15h26l5 6v14l-5 6H50Z" />
        <g class="jayce__arcs">
          <polyline class="scene__stroke" points="43,21 47,24 52,22 57,25" />
          <polyline class="scene__stroke" points="43,35 48,32 52,34 57,31" />
          <polyline class="scene__stroke" points="45,28 49,26 51,30 55,28" />
        </g>
      </g>`,
    lineA: 'Un martillo para construir el futuro.',
    lineB: 'Y un cañón para defenderlo.',
    word: 'Hextech',
  },

  headings: {
    story: 'El inventor que aprendió a golpear',
    abilities: 'Dos armas en una',
    stats: 'Los números del progreso',
    skins: 'Otras versiones del inventor',
    music: 'El tema del Defensor del Mañana',
  },

  chapters: [
    {
      numeral: 'I',
      place: 'Piltóver',
      title: 'Un talento sin paciencia',
      text: 'Fue el aprendiz más joven que patrocinó el clan Giopara. Diseñaba herramientas transformables para los trabajadores de la ciudad, y todo le resultaba fácil: tanto, que sus colegas lo tenían por arrogante.',
    },
    {
      numeral: 'II',
      place: 'El Día del Progreso',
      title: 'Viktor',
      text: 'En una fiesta a la que ninguno quería ir conoció al único que igualaba su inteligencia. Trabajaron juntos hasta que Viktor diseñó un implante que anulaba la voluntad de quien lo usara. Jayce lo denunció ante la academia, y perdió a su único amigo.',
    },
    {
      numeral: 'III',
      place: 'El taller',
      title: 'El cristal que cantaba',
      text: 'El clan le entregó un cristal shurimano que sus eruditos daban por inútil. Tras meses de fracasos, los primeros de su vida, probó con un fragmento pequeño y una corriente voltaica. El destello casi lo deja ciego.',
    },
    {
      numeral: 'IV',
      place: 'El Sumidero, Zaun',
      title: 'La magnífica evolución',
      text: 'Viktor volvió por el cristal y se lo llevó a la fuerza. Jayce montó el fragmento en un viejo martillo de demolición y lo siguió hasta un almacén de Zaun, donde encontró un ejército de autómatas atado al cristal.',
    },
    {
      numeral: 'V',
      place: 'De vuelta en Piltóver',
      title: 'El Defensor del Mañana',
      text: 'Superado por las máquinas, dejó de analizar y golpeó: hizo trizas el cristal y el almacén se vino abajo. La ciudad lo recibió como a un héroe. Él sabe que Viktor sigue ahí afuera, y lo estará esperando.',
    },
  ],

  territory: {
    region: 'piltover-zaun',
    name: 'Piltóver',
    alt: 'Piltóver: torres y puentes dorados sobre los acantilados, frente al océano',
    lead: 'Piltóver es una ciudad próspera y progresista cuyo poder e influencia van en ascenso. Es el centro cultural de Valoran, donde el arte, la producción artesanal, el comercio y la innovación van de la mano.',
    paragraphs: [
      'Su poder no viene del poder militar, sino de los motores del comercio y las ideas avanzadas. Ubicada en los acantilados sobre el distrito de Zaun y con vista al océano, flotas de barcos pasan por sus titánicas compuertas con artículos de todas partes del mundo.',
      'Jayce nació aquí y aquí hizo sus descubrimientos. La ciudad lo aclama como a un héroe, aunque él ha empezado a ver cómo sus inventos ahondaron la distancia con Zaun, la ciudad de abajo.',
    ],
    home: 'En el istmo que une Valoran con Shurima. Piltóver se alza en los acantilados, sobre Zaun.',
    placesTitle: 'Lugares de Piltóver',
    dwellersTitle: 'Campeones de Piltóver',
    places: [
      {
        width: 1920,
        height: 839,
        tag: 'Las puertas marítimas',
        title: 'Comercio y progreso',
        text: 'La antigua ciudad de Zaun solía ser un punto de comercio shurimano, pero la creación de las puertas marítimas de Piltóver, hace más de tres mil años, aportó una prosperidad mucho mayor.',
      },
      {
        width: 1920,
        height: 711,
        tag: 'Los inventores',
        title: 'Taller del Instituto Horológico',
        text: 'Los talleres de los investigadores de Hextech son ejemplos magníficos de lo que un patrón adinerado puede hacer por un inventor.',
      },
      {
        width: 1920,
        height: 885,
        tag: 'Magia y tecnología',
        title: 'Hextech',
        text: 'La nueva fusión emergente de la magia y la tecnología, usada para crear artefactos exquisitos que cualquiera puede usar, no solo los poseedores de una aptitud innata para lo oculto.',
      },
      {
        width: 1920,
        height: 939,
        tag: 'Rutas marítimas',
        title: 'Influencia en todo Valoran',
        text: 'El comercio es el alma de Piltóver, y su dominio de la ruta marítima principal entre el este y el oeste ha hinchado de oro sus arcas.',
      },
    ],
    dwellers: [
      ['Jayce', 'Jayce'],
      ['Caitlyn', 'Caitlyn'],
      ['Vi', 'Vi'],
      ['Camille', 'Camille'],
      ['Ezreal', 'Ezreal'],
      ['Heimerdinger', 'Heimerdinger'],
      ['Orianna', 'Orianna'],
      ['Seraphine', 'Seraphine'],
    ],
  },

  marquee: ['El Defensor del Mañana', 'Martillo de Mercurio', 'Hextech', 'Piltóver', 'Cañón de Mercurio', 'Portal de Aceleración'],

  abilities: [
    {
      key: 'p',
      label: 'P',
      kind: 'Pasiva',
      name: 'Condensador Hextech',
      description: ['Cuando Jayce cambia de arma, obtiene velocidad de movimiento durante unos momentos.'],
    },
    {
      key: 'q',
      label: 'Q',
      kind: 'Habilidad',
      name: '¡Hacia los Cielos! / Descarga Eléctrica',
      description: [
        'Posición de Martillo: salta a una zona, infligiendo daño físico y ralentizando a los enemigos.',
        'Posición de Cañón: lanza un orbe de electricidad que detona al golpear a un enemigo o al llegar al final del camino, infligiendo daño físico a todos los enemigos alcanzados.',
      ],
      cooldown: '16 / 14 / 12 / 10 / 8 / 6 s (martillo)',
      range: '600',
      cost: '40 de maná (martillo)',
    },
    {
      key: 'w',
      label: 'W',
      kind: 'Habilidad',
      name: 'Campo Electrificado / Hipercarga',
      description: [
        'Posición de Martillo: de forma pasiva, restaura maná por cada golpe. Al activarla, crea un campo de rayos que daña a los enemigos cercanos durante varios segundos.',
        'Posición de Cañón: obtiene un impulso de energía y aumenta al máximo la velocidad de ataque durante varios ataques.',
      ],
      cooldown: '10 s (martillo)',
      range: '285',
      cost: '40 de maná',
    },
    {
      key: 'e',
      label: 'E',
      kind: 'Habilidad',
      name: 'Golpe Relámpago / Portal de Aceleración',
      description: [
        'Posición de Martillo: inflige daño mágico a un enemigo y lo lanza hacia atrás una distancia corta.',
        'Posición de Cañón: despliega un Portal de Aceleración, el cual aumenta la velocidad de movimiento de todos los aliados que pasen por él. Si se dispara Descarga Eléctrica a través del portal, aumentará la velocidad, el alcance y el daño del proyectil.',
      ],
      cooldown: '20 / 18 / 16 / 14 / 12 / 10 s (martillo)',
      range: '240',
      cost: '55 de maná (martillo)',
    },
    {
      key: 'r',
      label: 'R',
      kind: 'Definitiva',
      name: 'Cañón de Mercurio / Martillo de Mercurio',
      description: [
        'Posición de Martillo: transforma el Martillo de Mercurio en el Cañón de Mercurio, por lo que obtiene nuevas habilidades y mayor alcance. El primer ataque con esta forma reduce la armadura y la resistencia mágica del objetivo.',
        'Posición de Cañón: transforma el Cañón de Mercurio en el Martillo de Mercurio, por lo que obtiene nuevas habilidades y aumenta la armadura y la resistencia mágica. El primer ataque con esta forma inflige daño mágico adicional.',
      ],
      cooldown: '6 s',
      cost: 'Sin costo',
    },
  ],

  ratings: [
    { label: 'Ataque', value: 8 },
    { label: 'Defensa', value: 4 },
    { label: 'Magia', value: 3 },
    { label: 'Dificultad', value: 7 },
  ],

  stats: [
    { label: 'Vida', value: 590 },
    { label: 'Maná', value: 375 },
    { label: 'Daño de ataque', value: 59 },
    { label: 'Armadura', value: 22 },
    { label: 'Resistencia mágica', value: 30 },
    { label: 'Velocidad de ataque', value: 0.658, decimals: 3 },
    { label: 'Velocidad de movimiento', value: 335 },
    { label: 'Alcance de ataque', value: 125 },
  ],

  skins: [
    { id: 0, name: 'Jayce', tier: 'Clásico', accent: '#ffbe5c' },
    { id: 3, name: 'Jayce Abandonado', tier: 'Épico', accent: '#fa7461' },
    { id: 5, name: 'Jayce Academia de Combate', tier: 'Épico', accent: '#749fe7' },
    { id: 15, name: 'Jayce Rebelde', tier: 'Épico', accent: '#e77483' },
    { id: 25, name: 'Jayce Juegos Cénit', tier: 'Épico', accent: '#70bdeb' },
    { id: 35, name: 'Arcane: Jayce Sobreviviente', tier: 'Legendario', accent: '#74bce7' },
    { id: 36, name: 'Jayce T1 Prestigioso', tier: 'Mítico', accent: '#f0c75e' },
    { id: 38, name: 'Jayce Pétalos Primaverales', tier: 'Épico', accent: '#f28d7c' },
  ],

  theme: {
    youtubeId: 'lMpTNjCjUj4',
    title: 'Jayce, the Defender of Tomorrow',
    note: 'Música oficial de League of Legends · Riot Games',
  },

  footer: 'Si somos listos, Piltóver podrá resistir ante cualquier amenaza.',

  mist: { deep: [0.24, 0.13, 0.03], bright: [1, 0.76, 0.38], spark: [0.62, 0.9, 1], sparks: 0.74 },

  // Sol grave con un zumbido de taller y golpes de metal: el martillo sobre el yunque.
  sound: {
    drone: [
      [49, 'sine', 1],
      [98.2, 'sine', 0.7],
      [147, 'triangle', 0.34],
      [196, 'sine', 0.2],
      [294, 'sine', 0.1],
    ],
    droneLevel: 0.07,
    windLevel: 0.14,
    event: 'chime',
    notes: [392, 493.88, 587.33, 739.99, 880],
    every: [2600, 7000],
    hum: 120,
  },
};
