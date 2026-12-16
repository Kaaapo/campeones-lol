// La forma de un campeón. Toda la página se arma a partir de un objeto así:
// cambiar de campeón es cambiar de objeto.

export type ChampionId = 'viego' | 'zoe' | 'zeri' | 'kayn' | 'jayce' | 'nami';
/** Posición en la Grieta del Invocador. */
export type LaneId = 'top' | 'jungle' | 'mid' | 'bot' | 'support';
export type AbilityKey = 'p' | 'q' | 'w' | 'e' | 'r';

/** Color como tres componentes de 0 a 1, para los sombreadores. */
export type Rgb = [number, number, number];

export interface Ability {
  key: AbilityKey;
  /** Etiqueta que se muestra en la tecla. */
  label: string;
  kind: 'Pasiva' | 'Habilidad' | 'Definitiva';
  name: string;
  description: string[];
  cooldown?: string;
  range?: string;
  cost?: string;
}

export interface Chapter {
  numeral: string;
  place: string;
  title: string;
  text: string;
}

export interface Rating {
  label: string;
  value: number;
}

export interface Stat {
  label: string;
  value: number;
  decimals?: number;
  unit?: string;
}

export interface Skin {
  id: number;
  name: string;
  tier: 'Clásico' | 'Épico' | 'Legendario' | 'Mítico' | 'Exaltado';
  /** Color dominante del arte: tiñe la sección mientras el aspecto está a la vista. */
  accent: string;
  /** Tiene splash animado oficial. */
  animated?: boolean;
}

export interface Place {
  width: number;
  height: number;
  tag: string;
  title: string;
  text: string;
}

/** Ambiente sonoro sintetizado: cada campeón tiene el suyo. */
export interface SoundConfig {
  /** Osciladores del zumbido de fondo: frecuencia, forma de onda y nivel. */
  drone: [number, OscillatorType, number][];
  droneLevel: number;
  windLevel: number;
  /** Lo que suena de vez en cuando: espectros lejanos, campanillas, chispazos o burbujas. */
  event: 'spectre' | 'chime' | 'spark' | 'drop';
  notes: number[];
  /** Pausa mínima y máxima entre eventos, en milisegundos. */
  every: [number, number];
  /** Zumbido eléctrico continuo, en hercios. */
  hum?: number;
}

export interface Champion {
  id: ChampionId;
  name: string;
  title: string;
  /** Id del campeón en Data Dragon, para su icono. */
  icon: string;
  /** Dónde juega: se resalta en la sección de clasificatorias. */
  lane: LaneId;

  hero: {
    eyebrow: string;
    alt: string;
    width: number;
    height: number;
    role: string;
    position: string;
    difficulty: string;
    /** Inclinación del tajo de luz de la entrada, en grados. */
    slash: number;
  };

  quote: string;

  about: {
    title: string;
    lead: string;
    body: string;
    facts: [string, string][];
  };

  /** Escena fijada que avanza con el scroll. Su animación está en scenes.ts. */
  scene: {
    label: string;
    /** Contenido del SVG (viewBox 0 0 100 100). */
    art: string;
    lineA: string;
    lineB: string;
    word: string;
  };

  headings: {
    story: string;
    abilities: string;
    stats: string;
    skins: string;
    music: string;
  };

  chapters: Chapter[];

  territory: {
    /** Emblema de la región en el mapa (id de `regions`). */
    region: string;
    name: string;
    alt: string;
    /** El paisaje es una imagen fija: no tiene video de fondo. */
    still?: boolean;
    lead: string;
    paragraphs: string[];
    /** Texto de la ficha cuando el mapa señala su región. */
    home: string;
    /** Ruta dibujada sobre el mapa hacia un lugar que queda fuera de él. */
    route?: { d: string; label: string; x: number; y: number; /** El destino está dentro del mapa: el rótulo va centrado y sin flecha. */ inside?: boolean };
    placesTitle: string;
    dwellersTitle: string;
    places: Place[];
    /** Nombre visible e id de Data Dragon de cada campeón de la región. */
    dwellers: [string, string][];
  };

  marquee: string[];
  abilities: Ability[];
  ratings: Rating[];
  stats: Stat[];
  skins: Skin[];

  /** Tema oficial: id de la pista en la cuenta de League of Legends en SoundCloud. */
  theme: { soundcloud: number; title: string; note: string };
  footer: string;

  /** Colores de la niebla de la portada. */
  mist: { deep: Rgb; bright: Rgb; spark: Rgb; sparks: number };
  sound: SoundConfig;
}
