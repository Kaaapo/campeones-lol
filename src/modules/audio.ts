// Sonido de la página. Empieza apagado: los navegadores no dejan sonar nada
// sin una acción de la persona, y es más cortés que lo decida ella.
// El motor (Web Audio) se crea recién con el primer clic en «Sonido».
import { champion } from '../champions';
import { Soundscape, type Sfx } from './soundscape';
import { $, asset } from './dom';

let engine: Soundscape | undefined;
let on = false;
let music = false; // está sonando el tema oficial

/** Dispara un efecto; no hace nada si el sonido está apagado. */
export const sfx = (name: Sfx): void => {
  if (on) engine?.play(name);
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

  const speak = () => {
    voice.src = asset(lines[nextLine]);
    nextLine = (nextLine + 1) % lines.length;
    voice.volume = 0.95;
    void voice.play().catch(() => {});
  };

  const setOn = (value: boolean) => {
    on = value;
    button.setAttribute('aria-pressed', String(on));
    button.classList.add('is-used');
    if (on && !engine) {
      engine = new Soundscape(champion.sound);
      engine.setAmbience(!music);
      // La primera vez, el sonido característico del campeón abre el ambiente.
      if (!music) {
        stinger.src = asset(`${folder}/sello.mp3`);
        stinger.volume = 0.45;
        void stinger.play().catch(() => {});
      }
    }
    engine?.setOn(on && !document.hidden);
    if (!on) {
      stinger.pause();
      voice.pause();
    }
  };

  button.addEventListener('click', () => setOn(!on));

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
    if ((event.target as Element).closest('a, button')) sfx('click');
  });

  // Al cambiar de pestaña, silencio.
  document.addEventListener('visibilitychange', () => {
    engine?.setOn(on && !document.hidden);
    if (document.hidden) voice.pause();
  });
}
