// Zeri, la Chispa de Zaun. Textos de habilidades, cita y biografía corta:
// Riot Games (Data Dragon y Universo de League of Legends, es_MX).
// Los capítulos de la historia son un resumen propio de su biografía oficial.
import type { Champion } from './types';

export const zeri: Champion = {
  id: 'zeri',
  name: 'Zeri',
  title: 'La Chispa de Zaun',
  icon: 'Zeri',
  lane: 'bot',

  hero: {
    eyebrow: 'Zaun · League of Legends',
    alt: 'Zeri, de cabello negro con mechones verdes, corre con su rifle rodeada de electricidad',
    width: 1920,
    height: 1080,
    role: 'Tiradora',
    position: 'Carril inferior',
    difficulty: 'Media',
    slash: -34,
  },

  quote: 'Yo pertenezco aquí. Todos pertenecemos aquí.',

  about: {
    title: 'Una chispa que enciende a todo un barrio',
    lead: 'Zeri, una joven determinada y llena de vida de la clase trabajadora de Zaun, canaliza su magia eléctrica para recargarse a sí misma y a su arma hecha a medida.',
    body: 'Su poder inestable refleja sus emociones, y sus chispas emulan su forma de ver la vida, veloz como un relámpago. Lleva el amor de su familia y su hogar a cada lucha, y cree en una verdad absoluta: defiende a tu comunidad y esta luchará contigo.',
    facts: [
      ['Título', 'La Chispa de Zaun'],
      ['Región', 'Zaun'],
      ['Rol', 'Tiradora'],
      ['Posición', 'Carril inferior'],
      ['Recurso', 'Maná'],
      ['Lanzamiento', 'Enero de 2022 · Parche 12.2'],
    ],
  },

  scene: {
    label: 'La carga',
    art: `
      <defs>
        <clipPath id="zeri-charge"><rect class="zeri__level" x="0" y="100" width="100" height="100" /></clipPath>
      </defs>
      <g class="scene__beat">
        <path class="scene__shape zeri__bolt" d="M60 4 24 54h21l-7 42 38-52H54Z" />
        <path class="zeri__fill" clip-path="url(#zeri-charge)" d="M60 4 24 54h21l-7 42 38-52H54Z" />
        <g class="zeri__arcs">
          <polyline class="scene__stroke" points="12,30 20,34 15,40 24,44" />
          <polyline class="scene__stroke" points="88,20 80,26 86,31 77,37" />
          <polyline class="scene__stroke" points="10,70 19,68 16,76 25,75" />
          <polyline class="scene__stroke" points="90,72 82,70 85,78 76,78" />
        </g>
      </g>`,
    lineA: 'Cuanto más rápido se mueve, más se carga.',
    lineB: 'A veces basta una chispa para cambiar el mundo.',
    word: 'La Chispa',
  },

  headings: {
    story: 'De las calles de Zaun a la resistencia',
    abilities: 'Electricidad en cada disparo',
    stats: 'Los números del relámpago',
    skins: 'Otras formas de la chispa',
    music: 'El tema de la Chispa de Zaun',
  },

  chapters: [
    {
      numeral: 'I',
      place: 'Zaun',
      title: 'Chispas desde la cuna',
      text: 'Creció en una familia numerosa de clase trabajadora. Desde que nació, cada risita provocaba una chispa y cada llanto, una conmoción: su magia eléctrica se alimentaba de sus emociones, y los apagones del barrio solían ser cosa suya.',
    },
    {
      numeral: 'II',
      place: 'Los mercados del Entresuelo',
      title: 'El terremoto',
      text: 'Las excavaciones de los quimobarones hicieron temblar el suelo hasta derrumbar edificios. Zeri corrió entre los escombros rescatando a los atrapados: cuanto más rápido se movía, más se cargaba.',
    },
    {
      numeral: 'III',
      place: 'Tras el desastre',
      title: 'La chaqueta',
      text: 'Supo que habría salvado a más con mejor control, y que los barones irían por ella. Con restos del desastre minero se construyó una chaqueta para contener su electricidad y proteger a los suyos de sí misma.',
    },
    {
      numeral: 'IV',
      place: 'Las calles de Zaun',
      title: 'Sola contra los barones',
      text: 'Destruyó sus redes de suministro, más rápido de lo que el ojo podía ver. Pero los barones formaron una alianza y la bloquearon en todas partes. Se retiró herida: ellos estaban unidos, y ella estaba sola.',
    },
    {
      numeral: 'V',
      place: 'El regreso a casa',
      title: 'La chispa',
      text: 'Su gente la recibió dispuesta a luchar. Con lo que cada vecino pudo dar, su madre le fabricó un rifle que amplifica su poder. Ya no estaba sola: ella fue la chispa que encendió su fuego.',
    },
  ],

  territory: {
    region: 'piltover-zaun',
    name: 'Zaun',
    alt: 'Los niveles de Zaun, entre tuberías, vapores verdes y vitrales',
    lead: 'Zaun es un gran distrito suburbano ubicado en la profundidad de los cañones y valles que rodean Piltóver.',
    paragraphs: [
      'La poca luz que llega allí abajo se filtra por los vapores de las tuberías corroídas y se refleja en los vitrales de su arquitectura industrial. Aun sumida en una permanente luz crepuscular, Zaun progresa: su gente es enérgica y su cultura es rica.',
      'Zeri nació aquí, en una familia de clase trabajadora. Pelea por su barrio contra los quimobarones, los poderosos que se reparten el control de la ciudad.',
    ],
    home: 'En el istmo que une Valoran con Shurima. Zaun queda en los cañones, bajo Piltóver.',
    placesTitle: 'Lugares de Zaun',
    dwellersTitle: 'Campeones de Zaun',
    places: [
      {
        width: 1730,
        height: 1080,
        tag: 'Las profundidades',
        title: 'Una ciudad que bulle',
        text: 'Una vida vibrante bulle en las profundidades de Zaun, incluso donde se estancan los desperdicios de la ciudad de arriba.',
      },
      {
        width: 1920,
        height: 1057,
        tag: 'La frontera',
        title: 'Los Mercados del Límite',
        text: 'Se ubican en la frontera entre Piltóver y Zaun, donde se cruzan las dos ciudades.',
      },
      {
        width: 1920,
        height: 1067,
        tag: 'Transporte',
        title: 'Estación del Respiradero',
        text: 'Una de las estaciones de la ciudad, y la entrada a La Taberna Brillante.',
      },
      {
        width: 1526,
        height: 1050,
        tag: 'Arquitectura',
        title: 'Ciudad de Hierro y de Cristal',
        text: 'La mayor parte de sus estructuras son de herrería entramada, forjada en fundiciones hirvientes o con materiales que se descartaron arriba.',
      },
    ],
    dwellers: [
      ['Zeri', 'Zeri'],
      ['Ekko', 'Ekko'],
      ['Jinx', 'Jinx'],
      ['Viktor', 'Viktor'],
      ['Warwick', 'Warwick'],
      ['Janna', 'Janna'],
      ['Blitzcrank', 'Blitzcrank'],
      ['Dr. Mundo', 'DrMundo'],
      ['Singed', 'Singed'],
      ['Twitch', 'Twitch'],
      ['Urgot', 'Urgot'],
      ['Zac', 'Zac'],
      ['Ziggs', 'Ziggs'],
      ['Renata Glasc', 'Renata'],
    ],
  },

  marquee: ['La Chispa de Zaun', 'Ráfaga de Luz', 'Chispazo', 'Zaun', 'Batería Humana', 'Estallido Eléctrico'],

  abilities: [
    {
      key: 'p',
      label: 'P',
      kind: 'Pasiva',
      name: 'Batería Humana',
      description: [
        'Los ataques de Zeri infligen daño mágico y se consideran habilidades. Moverse y lanzar Ráfaga de Luz permite que Zeri almacene energía en su chispimochila. Cuando está completamente cargada, su siguiente ataque infligirá daño adicional.',
      ],
    },
    {
      key: 'q',
      label: 'Q',
      kind: 'Habilidad',
      name: 'Ráfaga de Luz',
      description: [
        'Ráfaga de Luz dispara 7 balas consecutivas que infligen daño de ataque al primer enemigo impactado. Esta habilidad se considera un ataque.',
      ],
      range: '700',
      cost: 'Sin costo',
    },
    {
      key: 'w',
      label: 'W',
      kind: 'Habilidad',
      name: 'Láser Ultracargado',
      description: [
        'Zeri dispara un pulso eléctrico que ralentiza y daña al primer enemigo golpeado. Si el pulso golpea una pared, se convierte y extiende como láser de largo alcance.',
      ],
      cooldown: '12 / 11 / 10 / 9 / 8 s',
      range: '1150',
      cost: '50 / 60 / 70 / 80 / 90 de maná',
    },
    {
      key: 'e',
      label: 'E',
      kind: 'Habilidad',
      name: 'Chispazo',
      description: [
        'Zeri se desplaza una corta distancia y energiza su Ráfaga de Luz para atravesar a los enemigos. Saltará y se deslizará sobre cualquier terreno que toque.',
      ],
      cooldown: '24 / 22.5 / 21 / 19.5 / 18 s',
      cost: '90 / 85 / 80 / 75 / 70 de maná',
    },
    {
      key: 'r',
      label: 'R',
      kind: 'Definitiva',
      name: 'Estallido Eléctrico',
      description: [
        'Zeri descarga una nova de electricidad y se sobrecarga para obtener daño aumentado y velocidad de movimiento acumulable que se restablece y se vuelve más potente cada vez que impacta a un campeón enemigo.',
        'Mientras está sobrecargada, Ráfaga de Luz se convierte en un triple disparo más rápido que desata una cadena de rayos entre los enemigos.',
      ],
      cooldown: '80 / 75 / 70 s',
      range: '800',
      cost: '100 de maná',
    },
  ],

  ratings: [
    { label: 'Ataque', value: 8 },
    { label: 'Defensa', value: 5 },
    { label: 'Magia', value: 3 },
    { label: 'Dificultad', value: 6 },
  ],

  stats: [
    { label: 'Vida', value: 600 },
    { label: 'Maná', value: 250 },
    { label: 'Daño de ataque', value: 56 },
    { label: 'Armadura', value: 24 },
    { label: 'Resistencia mágica', value: 33 },
    { label: 'Velocidad de ataque', value: 0.658, decimals: 3 },
    { label: 'Velocidad de movimiento', value: 330 },
    { label: 'Alcance de ataque', value: 550 },
  ],

  skins: [
    { id: 0, name: 'Zeri', tier: 'Clásico', accent: '#c8ff3e' },
    { id: 1, name: 'Zeri Rosa Marchita', tier: 'Épico', accent: '#b98cff' },
    { id: 10, name: 'Zeri Canción del Océano', tier: 'Épico', accent: '#ff9b56' },
    { id: 19, name: 'Zeri Viaje Inmortal', tier: 'Épico', accent: '#b9a4ff' },
    { id: 28, name: 'Zeri Noche de Terror', tier: 'Épico', accent: '#56fbd1' },
    { id: 29, name: 'Zeri Noche de Terror Prestigiosa', tier: 'Mítico', accent: '#f0c75e' },
    { id: 40, name: 'Zeri Maravilla Invernal', tier: 'Legendario', accent: '#8fd0ff' },
  ],

  theme: {
    soundcloud: 1200320707,
    title: 'Zeri, The Spark of Zaun',
    note: 'Tema oficial · League of Legends en SoundCloud',
  },

  footer: 'Defiende a tu comunidad y esta luchará contigo.',

  mist: { deep: [0.09, 0.2, 0.03], bright: [0.72, 1, 0.3], spark: [0.95, 1, 0.6], sparks: 0.82 },

  // Mi grave con zumbido eléctrico y chispazos: las fábricas de Zaun.
  sound: {
    drone: [
      [41.2, 'sine', 1],
      [82.6, 'sine', 0.8],
      [123.6, 'triangle', 0.4],
      [164.9, 'sine', 0.25],
      [247.2, 'sine', 0.1],
    ],
    droneLevel: 0.08,
    windLevel: 0.2,
    event: 'spark',
    notes: [3200, 4100, 5200, 6400],
    every: [1800, 6000],
    hum: 60,
  },
};
