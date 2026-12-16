// Datos compartidos por todos los campeones. Lo propio de cada uno está en
// src/champions/.

/** Parche de League of Legends del que salen los atributos. */
export const PATCH = '16.24';

export interface Region {
  /** Nombre del archivo del emblema oficial. */
  id: string;
  name: string;
  /** Posición en el mapa, en porcentaje. Sale del centro de la máscara oficial de cada región. */
  x: number;
  y: number;
  /** Dónde queda, en una frase. La región del campeón usa en su lugar su propio texto. */
  text: string;
}

export const regions: Region[] = [
  {
    id: 'shadow-isles',
    name: 'Islas de la Sombra',
    x: 87.4,
    y: 68.5,
    text: 'Al sureste de Runaterra, solas en mar abierto. Antes de la Ruina se llamaban las Islas Bendecidas.',
  },
  {
    id: 'bilgewater',
    name: 'Aguas Estancadas',
    x: 75.0,
    y: 53.4,
    text: 'Islas del este, entre Valoran y las Islas de la Sombra. Cuando la Niebla Negra cruza el mar, son las que más sufren el Harrowing.',
  },
  { id: 'ionia', name: 'Jonia', x: 75.5, y: 24.7, text: 'El archipiélago del noreste.' },
  {
    id: 'piltover-zaun',
    name: 'Piltóver y Zaun',
    x: 59.8,
    y: 49.3,
    text: 'Las ciudades del istmo que une Valoran con Shurima: Piltóver arriba, Zaun debajo.',
  },
  { id: 'noxus', name: 'Noxus', x: 52.9, y: 37.9, text: 'El imperio que domina el centro y el este de Valoran.' },
  { id: 'demacia', name: 'Demacia', x: 28.4, y: 38.5, text: 'El reino del oeste de Valoran.' },
  { id: 'freljord', name: 'Freljord', x: 31.0, y: 21.8, text: 'El norte helado de Valoran.' },
  { id: 'shurima', name: 'Shurima', x: 50.6, y: 67.9, text: 'El desierto que cubre el continente del sur.' },
  { id: 'ixtal', name: 'Ixtal', x: 64.9, y: 66.2, text: 'Las selvas del este de Shurima.' },
  {
    id: 'targon',
    name: 'Targón',
    x: 39.7,
    y: 71.3,
    text: 'Las montañas del suroeste de Shurima, las más altas de Runaterra.',
  },
];
