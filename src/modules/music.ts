// Banda sonora: el tema oficial del campeón, con el reproductor incrustado de
// YouTube desde un canal oficial de League of Legends. No se copia el archivo de
// música: lo sirve la propia Riot, que es quien tiene los derechos.
//
//   · El botón «Tema» de la barra solo hace sonar o pausa la música: el video
//     se queda en su sección, al final de la página, reproduciéndose allí.
//   · En la sección se puede ver el video en su sitio o pasarlo a una ventana
//     pequeña que flota en una esquina mientras se recorre la página.
//
// El reproductor es uno solo y nunca se mueve dentro del documento (moverlo lo
// recargaría y cortaría la música): la ventana pequeña es el mismo elemento
// con `position: fixed`. Nada de YouTube se carga hasta que la persona lo pide.
import { champion } from '../champions';
import { setMusic } from './audio';
import { $, $$ } from './dom';

const ORIGIN = 'https://www.youtube-nocookie.com';
const VOLUME_KEY = 'viego-volumen-tema';

export function initMusic(): void {
  const section = $('#musica');
  const player = $('[data-music-player]', section);
  const screen = $('[data-music-screen]', section);
  const toggle = $<HTMLButtonElement>('[data-music-toggle]');
  const miniButton = $<HTMLButtonElement>('[data-music-mini]', section);
  const miniLabel = $('[data-music-mini-label]', section);

  let iframe: HTMLIFrameElement | undefined;
  let playing = false;
  let mini = false;
  let heard = false; // el reproductor ya contestó alguna vez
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
    miniLabel.textContent = mini ? 'Devolver el video a esta sección' : 'Ver en pequeño mientras recorres la página';
  };

  /** Envía una orden al reproductor de YouTube (su API funciona por mensajes). */
  const send = (message: object) => iframe?.contentWindow?.postMessage(JSON.stringify(message), ORIGIN);
  const command = (func: 'playVideo' | 'pauseVideo' | 'setVolume' | 'mute' | 'unMute', args: number[] = []) =>
    send({ event: 'command', func, args });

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
  let sentAt = 0; // cuándo se envió el último cambio, para no pisarlo con un eco del reproductor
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

  const applyVolume = () => {
    sentAt = performance.now();
    command('setVolume', [muted ? 0 : volume]);
    command(muted || volume === 0 ? 'mute' : 'unMute');
  };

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
    frame.src = `${ORIGIN}/embed/${champion.theme.youtubeId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
    frame.title = `${champion.theme.title}, tema oficial`;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    // Se le pide al reproductor que avise de sus cambios de estado, e insiste
    // hasta que conteste: puede tardar un momento en estar listo.
    let tries = 0;
    const listen = () => {
      send({ event: 'listening', id: 'viego', channel: 'widget' });
      if (!heard && ++tries < 25) setTimeout(listen, 400);
    };
    frame.addEventListener('load', listen);
    iframe = frame;
    screen.append(frame);
    screen.classList.add('is-loaded');
  };

  window.addEventListener('message', (event) => {
    if (event.origin !== ORIGIN || !iframe || event.source !== iframe.contentWindow) return;
    let info: { playerState?: unknown; volume?: unknown; muted?: unknown } | undefined;
    try {
      info = JSON.parse(String(event.data))?.info;
    } catch {
      return;
    }
    // En cuanto el reproductor contesta por primera vez, se le pone nuestro volumen.
    if (!heard) {
      heard = true;
      applyVolume();
    }
    if (!info) return;

    // 1 = reproduciendo, 3 = cargando; lo demás es pausa, fin o sin empezar.
    const state = info.playerState;
    if (typeof state === 'number') {
      const wasPlaying = playing;
      setPlaying(state === 1 || state === 3);
      if (playing && !wasPlaying) applyVolume();
    }

    // Si la persona cambia el volumen con los controles del propio video, los
    // deslizadores lo reflejan.
    if (typeof info.volume === 'number' && performance.now() - sentAt > 900) {
      const isMuted = info.muted === true;
      const theirs = Math.round(info.volume);
      if (isMuted !== muted || (!isMuted && theirs !== volume)) {
        muted = isMuted;
        if (!isMuted) volume = theirs;
        renderVolume();
      }
    }
  });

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
    if (iframe) command('playVideo');
    else load();
    // Algunos navegadores no dejan arrancar el sonido desde fuera del
    // reproductor. Si no empieza, se muestra la ventana pequeña para que la
    // persona pulse reproducir ahí.
    clearTimeout(fallback);
    fallback = window.setTimeout(() => !playing && !mini && setMini(true), 4500);
  };

  const pause = () => {
    clearTimeout(fallback);
    command('pauseVideo');
  };

  // Barra superior: solo música.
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
