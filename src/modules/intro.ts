// Tráiler de entrada: el video de portada del sitio oficial de League of
// Legends, a pantalla completa, antes de llegar a la página del campeón.
//
// Se muestra solo, una vez por sesión, en pantallas de escritorio. En el móvil
// no arranca por su cuenta (son 3 MB de video sobre datos móviles), pero el
// botón «Ver tráiler» de la portada lo abre cuando se quiera, igual que en
// escritorio para volver a verlo.
//
// Que se muestre al abrir lo decide el script del <head> (clase `intro-on` en
// <html>), para que esté desde el primer fotograma y la portada no se asome
// antes. Aquí se pone el video y se cierra.
import { $, $$, asset, reducedMotion } from './dom';

/**
 * Prepara el tráiler. Devuelve una promesa que se cumple cuando la página
 * puede empezar: al cerrarse el tráiler de entrada, o enseguida si no lo hay.
 */
export function initIntro(): Promise<void> {
  const root = document.documentElement;
  const intro = $('[data-intro]');
  const video = $<HTMLVideoElement>('[data-intro-video]', intro);
  const bar = $('[data-intro-progress]', intro);
  const enter = $<HTMLButtonElement>('[data-intro-skip]', intro);
  const label = $('[data-intro-skip-label]', intro);
  const outside = $$('main, .nav, .footer');
  let open = false;
  let opener: HTMLElement | null = null;
  let frame = 0;
  let done: () => void = () => {};

  const tick = () => {
    if (video.duration) bar.style.transform = `scaleX(${Math.min(1, video.currentTime / video.duration)})`;
    frame = requestAnimationFrame(tick);
  };

  const show = (from: HTMLElement | null) => {
    open = true;
    opener = from;
    label.textContent = from ? 'Cerrar' : 'Entrar';
    root.classList.add('intro-on');
    intro.classList.remove('is-leaving');
    for (const el of outside) el.inert = true;
    if (!video.src) video.src = asset('video/shared/trailer.mp4');
    video.currentTime = 0;
    void video.play().catch(() => {});
    frame = requestAnimationFrame(tick);
    enter.focus({ preventScroll: true });
  };

  const close = () => {
    if (!open) return;
    open = false;
    cancelAnimationFrame(frame);
    for (const el of outside) el.inert = false;
    intro.classList.add('is-leaving'); // se desvanece y deja ver la página
    window.setTimeout(
      () => {
        video.pause();
        root.classList.remove('intro-on');
        intro.classList.remove('is-leaving');
      },
      reducedMotion ? 0 : 700,
    );
    opener?.focus({ preventScroll: true });
    done();
  };

  enter.addEventListener('click', close);
  video.addEventListener('ended', close);
  window.addEventListener('keydown', (event) => open && event.key === 'Escape' && close());
  for (const button of $$<HTMLButtonElement>('[data-intro-open]')) {
    button.addEventListener('click', () => show(button));
  }

  // Tráiler de entrada: el <head> ya lo dejó a la vista.
  if (!root.classList.contains('intro-on')) return Promise.resolve();
  show(null);
  return new Promise((resolve) => {
    done = resolve;
  });
}
