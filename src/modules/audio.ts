// Sonido de la página. Empieza apagado: los navegadores no dejan sonar nada
// sin una acción de la persona, y es más cortés que lo decida ella.
// El motor (Web Audio) se crea recién con el primer clic en «Sonido».
import { champion } from '../champions';
import { Soundscape, type Sfx } from './soundscape';
import { $, asset } from './dom';

const VOLUME_KEY = 'viego-volumen-sonido';
/** Lo que ya tiene sonido propio: ahí no se añade el clic genérico. */
const OWN_SOUND =
  '.tab, .tier, .lane, .pin, .thumb, [data-champion-link], [data-picker-open], [data-picker-close], [data-prev], [data-next], [data-atlas-zoom], [data-tier-next], [data-tier-replay], [data-sound], [data-voice]';

let engine: Soundscape | undefined;
let on = false;
let music = false; // está sonando el tema oficial

/** Dispara un efecto; no hace nada si el sonido está apagado. */
export const sfx = (name: Sfx): void => {
  if (on) engine?.play(name);
};

/** El sonido del ascenso a un rango, para acompañar su animación. */
export const rankSound = (id: string): void => {
  if (on) engine?.rank(id);
};

/** Avance (0 a 1) de la escena fijada, para acompañarla con sonido. */
export const sceneSound = (progress: number): void => {
  if (on && !music) engine?.scene(progress, champion.id === 'viego');
};

/** Mientras suena el tema oficial, el ambiente sintetizado se retira. */
export const setMusic = (playing: boolean): void => {
  music = playing;
  engine?.setAmbience(!playing);
};

export function initAudio(): void {
  const button = $<HTMLButtonElement>('[data-sound]');
  const voiceButton = $<HTMLButtonElement>('[data-voice]');
  const voiceLabel = $('[data-voice-label]');

  // Audio oficial: el sonido del campeón en la selección y sus dos frases.
  const folder = `audio/${champion.id}`;
  const stinger = new Audio();
  const lines = [`${folder}/seleccion.mp3`, `${folder}/bloqueo.mp3`];
  const voice = new Audio();
  let nextLine = 0;

  // ───── Volumen ─────
  // Un deslizador que cuelga del botón «Sonido», igual que el del tema. Gobierna
  // el ambiente y los efectos, y se recuerda entre visitas.
  const control = $('[data-ambient]');
  const range = $<HTMLInputElement>('[data-ambient-range]', control);
  const output = $('[data-ambient-value]', control);
  const mute = $<HTMLButtonElement>('[data-ambient-mute]', control);
  let volume = 45;
  let muted = false;
  try {
    const stored = Number(localStorage.getItem(VOLUME_KEY) ?? NaN);
    if (stored >= 0 && stored <= 100) volume = stored;
  } catch {
    // sin almacenamiento disponible: se usa el valor por defecto
  }
  const level = () => (muted ? 0 : volume) / 100;

  const renderVolume = () => {
    const shown = muted ? 0 : volume;
    range.value = String(shown);
    range.style.setProperty('--fill', `${shown}%`);
    output.textContent = String(shown);
    mute.setAttribute('aria-pressed', String(shown === 0));
    engine?.setVolume(level());
    stinger.volume = 0.6 * level();
  };

  let peek = 0;
  const peekVolume = () => {
    control.classList.add('is-open');
    clearTimeout(peek);
    peek = window.setTimeout(() => control.classList.remove('is-open'), 4500);
  };

  range.addEventListener('input', () => {
    volume = Number(range.value);
    muted = false;
    try {
      localStorage.setItem(VOLUME_KEY, String(volume));
    } catch {
      // sin almacenamiento disponible
    }
    renderVolume();
    peekVolume();
  });
  mute.addEventListener('click', () => {
    if (volume === 0) volume = 45; // silenciado a mano con el deslizador: vuelve a un valor audible
    else muted = !muted;
    renderVolume();
  });

  const speak = () => {
    voice.src = asset(lines[nextLine]);
    nextLine = (nextLine + 1) % lines.length;
    voice.volume = 0.85;
    void voice.play().catch(() => {});
  };

  const setOn = (value: boolean) => {
    on = value;
    button.setAttribute('aria-pressed', String(on));
    button.classList.add('is-used');
    if (on && !engine) {
      engine = new Soundscape(champion.sound);
      engine.setVolume(level());
      engine.setAmbience(!music);
      // La primera vez, el sonido característico del campeón abre el ambiente.
      if (!music) {
        stinger.src = asset(`${folder}/sello.mp3`);
        stinger.volume = 0.6 * level();
        void stinger.play().catch(() => {});
      }
    }
    engine?.setOn(on && !document.hidden);
    if (on) peekVolume(); // el deslizador se asoma unos segundos al encender
    if (!on) {
      stinger.pause();
      voice.pause();
    }
  };

  button.addEventListener('click', () => setOn(!on));
  renderVolume();

  // La voz suena aunque el ambiente esté apagado: pulsar el botón ya es pedirla.
  voiceButton.addEventListener('click', () => {
    if (voice.paused) speak();
    else voice.pause();
  });
  voice.addEventListener('play', () => {
    voiceButton.classList.add('is-playing');
    voiceLabel.textContent = 'Detener';
    if (on) engine?.duck(Number.isFinite(voice.duration) ? voice.duration : 6);
  });
  for (const event of ['pause', 'ended']) {
    voice.addEventListener(event, () => {
      voiceButton.classList.remove('is-playing');
      voiceLabel.textContent = `Escuchar a ${champion.name}`;
    });
  }

  // Con el sonido encendido, el campeón habla solo la primera vez que su cita
  // queda en pantalla.
  let spoken = false;
  new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting || spoken || !on || music || !voice.paused) return;
      spoken = true;
      speak();
    },
    { threshold: 0.6 },
  ).observe($('[data-quote]'));

  // Toques sutiles al pasar por encima de algo pulsable y al hacer clic.
  let hovered: Element | null = null;
  document.addEventListener('pointerover', (event) => {
    const target = (event.target as Element).closest('a, button');
    if (target && target !== hovered) sfx('hover');
    hovered = target;
  });
  document.addEventListener('pointerdown', (event) => {
    const target = (event.target as Element).closest('a, button');
    if (target && !target.matches(OWN_SOUND)) sfx('click');
  });

  // Al cambiar de pestaña, silencio.
  document.addEventListener('visibilitychange', () => {
    engine?.setOn(on && !document.hidden);
    if (document.hidden) voice.pause();
  });
}
