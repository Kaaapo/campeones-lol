// Banda sonora: el tema oficial del campeón, con el reproductor incrustado de
// SoundCloud desde la cuenta oficial de League of Legends. No se copia el
// archivo de música: lo sirve la propia Riot, que es quien tiene los derechos.
// (Antes sonaba desde YouTube, que antepone anuncios a la pista.)
//
//   · El botón «Tema» de la barra hace sonar o pausa la música.
//   · En la sección está el reproductor, que puede pasar a una ventana pequeña
//     que flota en una esquina mientras se recorre la página.
//
// El reproductor es uno solo y nunca se mueve dentro del documento (moverlo lo
// recargaría y cortaría la música): la ventana pequeña es el mismo elemento
// con `position: fixed`. Nada de SoundCloud se carga hasta que la persona lo pide.
import { champion } from '../champions';
import { setMusic } from './audio';
import { $, $$ } from './dom';

const WIDGET = 'https://w.soundcloud.com';
const VOLUME_KEY = 'viego-volumen-tema';

/** Lo que se usa de la API del reproductor de SoundCloud (w.soundcloud.com/player/api.js). */
interface Widget {
  bind(event: string, listener: () => void): void;
  play(): void;
  pause(): void;
  setVolume(volume: number): void;
}
declare global {
  interface Window {
    SC?: { Widget: ((frame: HTMLIFrameElement) => Widget) & { Events: Record<'READY' | 'PLAY' | 'PAUSE' | 'FINISH' | 'ERROR', string> } };
  }
}

/** Carga la API del reproductor la primera vez que hace falta. */
let api: Promise<void> | undefined;
const loadApi = (): Promise<void> =>
  (api ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${WIDGET}/player/api.js`;
    script.onload = () => resolve();
    script.onerror = () => {
      api = undefined;
      reject(new Error('No se pudo cargar el reproductor'));
    };
    document.head.append(script);
  }));

export function initMusic(): void {
  const section = $('#musica');
  const player = $('[data-music-player]', section);
  const screen = $('[data-music-screen]', section);
  const toggle = $<HTMLButtonElement>('[data-music-toggle]');
  const miniButton = $<HTMLButtonElement>('[data-music-mini]', section);
  const miniLabel = $('[data-music-mini-label]', section);

  let iframe: HTMLIFrameElement | undefined;
  let widget: Widget | undefined;
  let playing = false;
  let mini = false;
  let fallback = 0;

  const setPlaying = (value: boolean) => {
    if (value === playing) return;
    playing = value;
    toggle.setAttribute('aria-pressed', String(playing));
    setMusic(playing); // mientras suena el tema, el ambiente sintetizado calla
    if (playing) clearTimeout(fallback);
  };

  const setMini = (value: boolean) => {
    mini = value;
    player.classList.toggle('is-mini', mini);
    section.classList.toggle('has-mini', mini);
    miniButton.setAttribute('aria-pressed', String(mini));
    miniLabel.textContent = mini ? 'Devolver el reproductor a esta sección' : 'Llevarlo en pequeño mientras recorres la página';
  };

  // ───── Volumen ─────
  // Hay dos controles (junto al botón «Tema» y en la sección) que muestran
  // siempre lo mismo. El valor elegido se recuerda entre visitas.
  const controls = $$('[data-volume]').map((root) => ({
    range: $<HTMLInputElement>('[data-volume-range]', root),
    value: $('[data-volume-value]', root),
    mute: $<HTMLButtonElement>('[data-volume-mute]', root),
  }));
  let volume = 70;
  let muted = false;
  try {
    const stored = Number(localStorage.getItem(VOLUME_KEY) ?? NaN);
    if (stored >= 0 && stored <= 100) volume = stored;
  } catch {
    // sin almacenamiento disponible: se usa el valor por defecto
  }

  const renderVolume = () => {
    const shown = muted ? 0 : volume;
    for (const control of controls) {
      control.range.value = String(shown);
      control.range.style.setProperty('--fill', `${shown}%`);
      control.value.textContent = String(shown);
      control.mute.setAttribute('aria-pressed', String(shown === 0));
    }
  };

  const applyVolume = () => widget?.setVolume(muted ? 0 : volume);

  for (const control of controls) {
    control.range.addEventListener('input', () => {
      volume = Number(control.range.value);
      muted = false;
      try {
        localStorage.setItem(VOLUME_KEY, String(volume));
      } catch {
        // sin almacenamiento disponible
      }
      renderVolume();
      applyVolume();
    });
    control.mute.addEventListener('click', () => {
      if (volume === 0) volume = 70; // silenciado a mano con el deslizador: vuelve a un valor audible
      else muted = !muted;
      renderVolume();
      applyVolume();
    });
  }
  renderVolume();

  const load = () => {
    const frame = document.createElement('iframe');
    const track = encodeURIComponent(`https://api.soundcloud.com/tracks/${champion.theme.soundcloud}`);
    const color = encodeURIComponent(champion.skins[0].accent);
    frame.src = `${WIDGET}/player/?url=${track}&auto_play=true&visual=true&color=${color}&show_comments=false&show_teaser=false&hide_related=true&show_reposts=false&sharing=false&buying=false&download=false`;
    frame.title = `${champion.theme.title}, tema oficial`;
    frame.allow = 'autoplay; encrypted-media';
    iframe = frame;
    screen.append(frame);
    screen.classList.add('is-loaded');

    void loadApi()
      .then(() => {
        const { Widget } = window.SC!;
        const player = Widget(frame);
        player.bind(Widget.Events.READY, () => {
          widget = player;
          applyVolume();
          player.play(); // por si el navegador no dejó que arrancara solo
        });
        player.bind(Widget.Events.PLAY, () => {
          setPlaying(true);
          applyVolume();
        });
        for (const event of [Widget.Events.PAUSE, Widget.Events.FINISH, Widget.Events.ERROR]) {
          player.bind(event, () => setPlaying(false));
        }
      })
      .catch(() => {
        // Sin la API no se puede mandar sobre el reproductor, pero sigue ahí
        // para usarlo a mano.
      });
  };

  // El control de volumen de la barra se asoma unos segundos al empezar a sonar.
  const themeControl = $('[data-theme]');
  let peek = 0;
  const peekVolume = () => {
    themeControl.classList.add('is-open');
    clearTimeout(peek);
    peek = window.setTimeout(() => themeControl.classList.remove('is-open'), 4500);
  };
  themeControl.addEventListener('input', peekVolume);

  const play = () => {
    peekVolume();
    if (!iframe) load();
    else widget?.play();
    // Algunos navegadores no dejan arrancar el sonido desde fuera del
    // reproductor. Si no empieza, se muestra la ventana pequeña para que la
    // persona pulse reproducir ahí.
    clearTimeout(fallback);
    fallback = window.setTimeout(() => !playing && !mini && setMini(true), 9000);
  };

  const pause = () => {
    clearTimeout(fallback);
    widget?.pause();
  };

  // Barra superior.
  toggle.addEventListener('click', () => (playing ? pause() : play()));

  // Sección: reproducir en su sitio, pasar a la ventana pequeña o devolverlo.
  $('[data-music-play]', section).addEventListener('click', play);
  miniButton.addEventListener('click', () => {
    setMini(!mini);
    if (mini && !playing) play();
  });
  for (const button of $$('[data-music-dock]', section)) {
    button.addEventListener('click', () => setMini(false));
  }
  $('[data-music-stop]', section).addEventListener('click', () => {
    pause();
    setMini(false);
  });
}
