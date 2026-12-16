// Kayn, el Segador Sombrío. Textos de habilidades, cita y biografía corta:
// Riot Games (Data Dragon y Universo de League of Legends, es_MX).
// Los capítulos de la historia son un resumen propio de su biografía oficial.
import type { Champion } from './types';

export const kayn: Champion = {
  id: 'kayn',
  name: 'Kayn',
  title: 'El Segador Sombrío',
  icon: 'Kayn',
  lane: 'jungle',

  hero: {
    eyebrow: 'Jonia · League of Legends',
    alt: 'Kayn sostiene la guadaña Rhaast, cuyo ojo rojo brilla; a su espalda se alzan las sombras de sus dos destinos',
    width: 1920,
    height: 1134,
    role: 'Asesino',
    position: 'Jungla',
    difficulty: 'Alta',
    slash: -24,
  },

  quote: 'El niño no está. El asesino permanece.',

  about: {
    title: 'Un arma viva y dos destinos posibles',
    lead: 'Shieda Kayn, un practicante sin igual de la letal magia sombría, lucha para alcanzar su verdadero destino: conducir la Orden de la Sombra hacia una nueva era de supremacía joniana.',
    body: 'Esgrime la oscura arma viviente Rhaast, inmutable ante la progresiva corrupción de su cuerpo y mente. Solo hay dos resultados posibles: o Kayn somete el arma a su voluntad... o la cuchilla malévola lo consume por completo, para dar lugar a la destrucción de Runaterra.',
    facts: [
      ['Título', 'El Segador Sombrío'],
      ['Región', 'Jonia'],
      ['Rol', 'Asesino · Luchador'],
      ['Posición', 'Jungla'],
      ['Recurso', 'Maná'],
      ['Lanzamiento', 'Julio de 2017 · Parche 7.14'],
    ],
  },

  scene: {
    label: 'La lucha por el cuerpo',
    art: `
      <g class="scene__beat">
        <path class="kayn__shadow" d="M76 8C52-3 16 8 6 46 19 24 44 15 69 21Z" />
        <line class="scene__stroke kayn__shaft" pathLength="1" x1="77" y1="5" x2="30" y2="95" />
        <path class="scene__shape kayn__blade" d="M76 8C52-3 16 8 6 46 19 24 44 15 69 21Z" />
        <path class="scene__stroke kayn__edge" pathLength="1" d="M6 46C19 24 44 15 69 21" />
        <g class="kayn__eye">
          <ellipse class="kayn__iris" cx="71" cy="16" rx="5.4" ry="3.6" />
          <ellipse class="kayn__slit" cx="71" cy="16" rx="1.1" ry="3.2" />
        </g>
      </g>`,
    lineA: 'Rhaast espera a que su portador flaquee.',
    lineB: 'Kayn está seguro de que no lo hará.',
    word: 'El Segador',
  },

  headings: {
    story: 'Del niño soldado al segador',
    abilities: 'Un filo que atraviesa los muros',
    stats: 'Los números del segador',
    skins: 'Otras formas de la sombra',
    music: 'El tema del Segador Sombrío',
  },

  chapters: [
    {
      numeral: 'I',
      place: 'Río Epool, Jonia',
      title: 'Un niño con una hoz',
      text: 'Noxiano de nacimiento, fue enviado como niño soldado a la invasión de Jonia. En su primera batalla, mientras los demás caían o huían, soltó la espada que apenas podía levantar, recogió una hoz del suelo y siguió peleando.',
    },
    {
      numeral: 'II',
      place: 'Provincia de Bahrl',
      title: 'La mano de Zed',
      text: 'Dos días después, la Orden de la Sombra llegó al lugar de la masacre. En el barro, un niño de no más de diez años alzó su hoz rota contra el maestro asesino. Zed vio en él un arma, y le tendió la mano.',
    },
    {
      numeral: 'III',
      place: 'La Orden de la Sombra',
      title: 'Él era el arma',
      text: 'Otros aprendices pasan años con una sola arma; Kayn las dominó todas. Despreciaba la armadura y prefería arroparse en las sombras. Su leyenda creció, y con ella su arrogancia: un día, pensaba, superaría al propio Zed.',
    },
    {
      numeral: 'IV',
      place: 'La última prueba',
      title: 'La guadaña darkin',
      text: 'Debía impedir que Noxus usara un arma darkin recién desenterrada. Cualquier otro aprendiz habría destruido la guadaña viviente conocida como Rhaast. Kayn la tomó para él.',
    },
    {
      numeral: 'V',
      place: 'El regreso a Jonia',
      title: 'Dos voluntades, un cuerpo',
      text: 'En cuanto cerró los dedos sobre el arma empezó la corrupción que los une en una lucha eterna. Rhaast esperaba al huésped perfecto. Kayn regresó convencido de que Zed lo nombraría líder de la Orden.',
    },
  ],

  territory: {
    region: 'ionia',
    name: 'Jonia',
    alt: 'Paisaje de Jonia: templos y árboles en flor entre montañas cubiertas de bruma',
    lead: 'Rodeada por mares traicioneros, Jonia se compone de una serie de provincias aliadas repartidas por un gran archipiélago conocido por muchos como las Tierras Originarias.',
    paragraphs: [
      'La búsqueda del equilibrio entre todas las cosas es lo que ha moldeado a la cultura jonia. Eso terminó cuando Noxus atacó las Tierras Originarias: tuvieron que pasar muchos años para que las huestes del imperio cayeran derrotadas, a un costo muy alto.',
      'Kayn llegó con esa invasión, como niño soldado noxiano. Hoy pertenece a la Orden de la Sombra, una de las facciones que exigen militarizar la magia de la tierra para vengarse de Noxus.',
    ],
    home: 'El archipiélago del noreste de Runaterra. Kayn llegó a él desde Noxus, con la invasión.',
    placesTitle: 'Lugares de Jonia',
    dwellersTitle: 'Campeones de Jonia',
    places: [
      {
        width: 1920,
        height: 737,
        tag: 'El archipiélago',
        title: 'Las Tierras Originarias',
        text: 'Cada rincón de Jonia está impregnado con magia: su gente, su historia y la tierra misma.',
      },
      {
        width: 1920,
        height: 1080,
        tag: 'Ruinas',
        title: 'Una historia ancestral',
        text: 'En las montañas más remotas, el paisaje está grabado con la evidencia de grandes guerras del pasado. En lugar de quitar las ruinas, los jonios escogieron respetarlas.',
      },
      {
        width: 1920,
        height: 1079,
        tag: 'Artes marciales',
        title: 'Los grandiosos monasterios',
        text: 'Jonia no cuenta con ningún ejército: las formas de pelear están vinculadas a filosofías divergentes y se transmiten con respeto y cuidado.',
      },
      {
        width: 1920,
        height: 888,
        tag: 'Navori',
        title: 'El Placidium de Navori',
        text: 'Situado en el corazón del continente, es uno de los lugares más sagrados de Jonia. Aquí su gente se levantó en armas contra los invasores noxianos.',
      },
    ],
    dwellers: [
      ['Kayn', 'Kayn'],
      ['Zed', 'Zed'],
      ['Ahri', 'Ahri'],
      ['Akali', 'Akali'],
      ['Hwei', 'Hwei'],
      ['Irelia', 'Irelia'],
      ['Ivern', 'Ivern'],
      ['Jhin', 'Jhin'],
      ['Karma', 'Karma'],
      ['Kennen', 'Kennen'],
      ['Lee Sin', 'LeeSin'],
      ['Lillia', 'Lillia'],
      ['Maestro Yi', 'MasterYi'],
      ['Rakan', 'Rakan'],
      ['Sett', 'Sett'],
      ['Shen', 'Shen'],
      ['Syndra', 'Syndra'],
      ['Varus', 'Varus'],
      ['Wukong', 'MonkeyKing'],
      ['Xayah', 'Xayah'],
      ['Yasuo', 'Yasuo'],
      ['Yone', 'Yone'],
      ['Yunara', 'Yunara'],
    ],
  },

  marquee: ['El Segador Sombrío', 'Corte Segador', 'Rhaast', 'Jonia', 'Paso Sombrío', 'Transgresión de Umbral'],

  abilities: [
    {
      key: 'p',
      label: 'P',
      kind: 'Pasiva',
      name: 'La Guadaña Darkin',
      description: [
        'Kayn empuña un arma antigua y pelea contra Rhaast, el darkin en su interior, por el control de su cuerpo. El Darkin triunfará o Kayn dominará a Rhaast y se convertirá en el Asesino Sombrío.',
        'Darkin: cura un porcentaje del daño de hechizos infligido a campeones.',
        'Asesino Sombrío: inflige daño adicional los primeros segundos en combate contra campeones enemigos.',
      ],
    },
    {
      key: 'q',
      label: 'Q',
      kind: 'Habilidad',
      name: 'Corte Segador',
      description: ['Kayn se desplaza y luego ataca. Ambas acciones infligen daño.'],
      cooldown: '7 / 6.5 / 6 / 5.5 / 5 s',
      range: '350',
      cost: '40 de maná',
    },
    {
      key: 'w',
      label: 'W',
      kind: 'Habilidad',
      name: 'Alcance de Cuchilla',
      description: ['Kayn daña y ralentiza objetivos en una línea.'],
      cooldown: '13 / 12 / 11 / 10 / 9 s',
      range: '700',
      cost: '40 / 45 / 50 / 55 / 60 de maná',
    },
    {
      key: 'e',
      label: 'E',
      kind: 'Habilidad',
      name: 'Paso Sombrío',
      description: ['Kayn puede caminar por el terreno.'],
      cooldown: '21 / 19 / 17 / 15 / 13 s',
      cost: '90 de maná',
    },
    {
      key: 'r',
      label: 'R',
      kind: 'Definitiva',
      name: 'Transgresión de Umbral',
      description: ['Kayn se esconde en el cuerpo de un enemigo e inflige daño masivo cuando sale.'],
      cooldown: '120 / 100 / 80 s',
      range: '550',
      cost: '100 de maná',
    },
  ],

  ratings: [
    { label: 'Ataque', value: 10 },
    { label: 'Defensa', value: 6 },
    { label: 'Magia', value: 1 },
    { label: 'Dificultad', value: 8 },
  ],

  stats: [
    { label: 'Vida', value: 655 },
    { label: 'Maná', value: 410 },
    { label: 'Daño de ataque', value: 68 },
    { label: 'Armadura', value: 38 },
    { label: 'Resistencia mágica', value: 32 },
    { label: 'Velocidad de ataque', value: 0.669, decimals: 3 },
    { label: 'Velocidad de movimiento', value: 340 },
    { label: 'Alcance de ataque', value: 175 },
  ],

  skins: [
    { id: 0, name: 'Kayn', tier: 'Clásico', accent: '#ff5c50' },
    { id: 1, name: 'Kayn Cazador de Almas', tier: 'Épico', accent: '#74bce7' },
    { id: 2, name: 'Kayn Odisea', tier: 'Legendario', accent: '#5fd0e0' },
    { id: 8, name: 'Kayn Portador del Anochecer', tier: 'Épico', accent: '#ff9a5c' },
    { id: 9, name: 'Kayn Portador del Anochecer Prestigioso', tier: 'Mítico', accent: '#f0c75e' },
    { id: 15, name: 'Kayn Luna de Nieve', tier: 'Épico', accent: '#8fb0ff' },
    { id: 20, name: 'Kayn HEARTSTEEL', tier: 'Legendario', accent: '#7aa2f0' },
    { id: 26, name: 'Kayn Academia de Combate', tier: 'Épico', accent: '#6fa0ee' },
  ],

  theme: {
    youtubeId: 'svMcbb0illY',
    title: 'Kayn, the Shadow Reaper',
    note: 'Música oficial de League of Legends · Riot Games',
  },

  footer: 'O Kayn somete el arma a su voluntad, o la cuchilla lo consume por completo.',

  mist: { deep: [0.22, 0.03, 0.05], bright: [1, 0.32, 0.27], spark: [0.62, 0.62, 1], sparks: 0.7 },

  // Re grave con una segunda menor encima: dos voluntades que no se ponen de acuerdo.
  sound: {
    drone: [
      [36.7, 'sine', 1],
      [73.6, 'sine', 0.7],
      [77.9, 'sine', 0.22],
      [110.4, 'triangle', 0.32],
      [155.6, 'sine', 0.18],
      [207.7, 'sine', 0.08],
    ],
    droneLevel: 0.09,
    windLevel: 0.26,
    event: 'spectre',
    notes: [146.83, 155.56, 207.65, 220, 311.13],
    every: [4200, 11000],
  },
};
