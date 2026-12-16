// Datos de la sección de clasificatorias: los diez rangos y las cinco
// posiciones de la Grieta del Invocador. Son los mismos en todas las páginas;
// lo único que cambia es el carril que aparece abierto (el del campeón).
import type { LaneId } from './champions/types';

export interface Tier {
  /** Nombre del archivo del emblema y de su video de ascenso. */
  id: string;
  name: string;
  /** Color del emblema: tiñe el escenario mientras el rango está a la vista. */
  color: string;
  text: string;
  facts: [string, string][];
}

const DIVISIONS: [string, string] = ['Divisiones', 'IV · III · II · I'];
const PER_DIVISION: [string, string] = ['Ascenso', '100 PL por división'];

/** De menor a mayor. */
export const tiers: Tier[] = [
  {
    id: 'iron',
    name: 'Hierro',
    color: '#a39a97',
    text: 'El primer peldaño. Aquí se aprende lo esencial: rematar súbditos, no morir de más y entender qué hace cada campeón antes de pelear contra él.',
    facts: [DIVISIONS, PER_DIVISION],
  },
  {
    id: 'bronze',
    name: 'Bronce',
    color: '#c98d68',
    text: 'Ya se conocen los campeones y los objetos. Lo que cuesta es la constancia: una buena partida no siempre se repite en la siguiente.',
    facts: [DIVISIONS, PER_DIVISION],
  },
  {
    id: 'silver',
    name: 'Plata',
    color: '#b9c8d4',
    text: 'Se domina a los campeones favoritos y se gana el carril con frecuencia. Falta mirar el mapa: visión, rotaciones y objetivos.',
    facts: [DIVISIONS, PER_DIVISION],
  },
  {
    id: 'gold',
    name: 'Oro',
    color: '#ecbf63',
    text: 'Mecánicas sólidas y una idea clara de cómo se gana una partida. Durante años fue la meta de cada temporada: llegar a Oro daba el aspecto Victorioso.',
    facts: [DIVISIONS, PER_DIVISION],
  },
  {
    id: 'platinum',
    name: 'Platino',
    color: '#5fd0cb',
    text: 'Aquí casi nadie regala nada. Los errores de posición se castigan y las partidas se deciden en torno a dragones, heraldos y barones.',
    facts: [DIVISIONS, PER_DIVISION],
  },
  {
    id: 'emerald',
    name: 'Esmeralda',
    color: '#45dc8f',
    text: 'El rango más joven: se añadió en 2023, entre Platino y Diamante, para repartir mejor a los jugadores de la parte alta de la escalera.',
    facts: [DIVISIONS, PER_DIVISION, ['Desde', '2023']],
  },
  {
    id: 'diamond',
    name: 'Diamante',
    color: '#93aaff',
    text: 'La antesala de la élite y el último rango con divisiones. Se conocen a fondo los enfrentamientos, y casi todos se especializan en una o dos posiciones.',
    facts: [DIVISIONS, PER_DIVISION],
  },
  {
    id: 'master',
    name: 'Maestro',
    color: '#d684ff',
    text: 'Desaparecen las divisiones. Desde aquí solo cuentan los puntos de liga: se sube o se baja en la tabla según los que se acumulen.',
    facts: [
      ['Divisiones', 'No tiene'],
      ['Orden', 'Por puntos de liga'],
    ],
  },
  {
    id: 'grandmaster',
    name: 'Gran Maestro',
    color: '#ff6f61',
    text: 'Un número limitado de plazas por servidor. Para entrar hay que superar en puntos a quienes ya las ocupan, y la lista se recalcula cada día.',
    facts: [
      ['Divisiones', 'No tiene'],
      ['Plazas', 'Limitadas por servidor'],
    ],
  },
  {
    id: 'challenger',
    name: 'Retador',
    color: '#f5d98c',
    text: 'La cima: los mejores jugadores de cada servidor. De aquí salen muchos de los profesionales que compiten en las ligas regionales y en el Mundial.',
    facts: [
      ['Divisiones', 'No tiene'],
      ['Plazas', 'Los mejores del servidor'],
    ],
  },
];

export interface Lane {
  id: LaneId;
  name: string;
  /** Cómo le dicen los jugadores. */
  alias: string;
  /** Icono oficial de la posición (viewBox 0 0 34 34). */
  icon: string;
  text: string;
  facts: [string, string][];
}

export const lanes: Lane[] = [
  {
    id: 'top',
    name: 'Carril superior',
    alias: 'Top',
    icon: '<path opacity=".45" fill-rule="evenodd" d="M21 14h-7v7h7v-7Zm5-3v15l-14.986 0-4 4H30V7.016Z"/><path d="M4 4l.003 24.045L9 23V9h14l5.045-4.997Z"/>',
    text: 'Una isla al norte del mapa: casi siempre un duelo de uno contra uno, lejos del resto. Lo juegan luchadores y tanques que aguantan en primera línea y que, bien llevados, presionan un carril por su cuenta mientras el equipo pelea en otra parte.',
    facts: [
      ['Suelen jugarlo', 'Luchadores y tanques'],
      ['Objetivos cerca', 'Heraldo de la Grieta y Barón Nashor'],
      ['Hechizo habitual', 'Teleportación'],
    ],
  },
  {
    id: 'jungle',
    name: 'Jungla',
    alias: 'Jungla',
    icon: '<path fill-rule="evenodd" d="M25 3c-2.128 3.3-5.147 6.851-6.966 11.469A42.373 42.373 0 0 1 20 20a27.7 27.7 0 0 1 1-3c0-4.977 1.856-8.723 4-14ZM13 20c-1.488-4.487-4.76-6.966-9-9 3.868 3.136 4.422 7.52 5 12l3.743 3.312C14.215 27.917 16.527 30.451 17 31c4.555-9.445-3.366-20.8-8-28 2.67 6.573 4.717 10.342 4 17Zm8 5a15.271 15.271 0 0 1 0 2l4-4c.578-4.48 1.132-8.864 5-12-5.288 2.537-7.866 7.854-9 14Z"/>',
    text: 'No tiene carril: recorre los campamentos de monstruos que hay entre ellos. Aparece por sorpresa para ayudar en las líneas (las emboscadas, o «ganks») y es quien asegura los objetivos neutrales con el hechizo Castigo.',
    facts: [
      ['Suelen jugarlo', 'Asesinos, luchadores y tanques'],
      ['Objetivos cerca', 'Dragones, Heraldo y Barón Nashor'],
      ['Hechizo habitual', 'Castigo'],
    ],
  },
  {
    id: 'mid',
    name: 'Carril central',
    alias: 'Mid',
    icon: '<path opacity=".45" fill-rule="evenodd" d="m30 12.968-4.008 4L26 26h-9l-4 4h17ZM16.979 8 21 4H4v16.977L8 17V8h8.981Z"/><path d="M25 4 4 25v5h5L30 9V4Z"/>',
    text: 'El camino más corto entre las dos bases y el centro del mapa: desde aquí se llega rápido a cualquier parte. Lo juegan magos y asesinos, que suben de nivel deprisa y salen a ayudar a los carriles vecinos.',
    facts: [
      ['Suelen jugarlo', 'Magos y asesinos'],
      ['Objetivos cerca', 'Las dos orillas del río'],
      ['Hechizo habitual', 'Destello e Ignición'],
    ],
  },
  {
    id: 'bot',
    name: 'Carril inferior',
    alias: 'ADC',
    icon: '<path opacity=".45" fill-rule="evenodd" d="M13 20h7v-7h-7v7ZM4 4v22.984l3.955-4L8 8l14.986 0 4-4H4Z"/><path d="M29.997 5.955 25 11v14H11l-5.045 4.997L30 30Z"/>',
    text: 'El carril del tirador, que comparte la línea con el soporte. Empieza frágil y depende del oro: con objetos se convierte en la mayor fuente de daño sostenido del equipo en las peleas largas.',
    facts: [
      ['Suelen jugarlo', 'Tiradores'],
      ['Objetivos cerca', 'Los dragones'],
      ['Hechizo habitual', 'Destello y Barrera o Curación'],
    ],
  },
  {
    id: 'support',
    name: 'Soporte',
    alias: 'Soporte',
    icon: '<path fill-rule="evenodd" d="M26 13c3.535 0 8-4 8-4H23l-3 3 2 7 5-2-3-4h2ZM22 5l-1.173-2h-7.765L12 5l5 6Zm-5 9-1-1-3 15 4 3 4-3-3-15Zm-6-5H0s4.465 4 8 4h2l-3 4 5 2 2-7Z"/>',
    text: 'Acompaña al tirador en el carril inferior, pero le deja el oro de los súbditos. Protege, cura o inicia las peleas, y se encarga de la visión: coloca centinelas y limpia los del rival.',
    facts: [
      ['Suelen jugarlo', 'Encantadores, tanques y magos'],
      ['Objetivos cerca', 'La visión del río y del dragón'],
      ['Hechizo habitual', 'Destello e Ignición o Extenuación'],
    ],
  },
];
