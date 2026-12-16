// Todo el movimiento ligado al scroll y al cursor. Solo se animan `transform`
// y `opacity` (más un `clip-path` puntual en la galería), que el navegador
// compone en la GPU sin recalcular el diseño de la página.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { champion } from '../champions';
import { initScene } from './scenes';
import { arrive } from './selector';
import { formatStat } from './content';
import { $, $$ } from './dom';

const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Un paso de preparación. Se ejecutan de a uno, cediendo el hilo entre cada uno. */
type Step = () => void;

/** Devuelve el control al navegador para que pueda pintar y atender al usuario. */
const nextTask = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

/** Scroll suave, sincronizado con el reloj de GSAP para que haya un solo bucle. */
let lenis: Lenis | undefined;

/** Detiene o reanuda el scroll de la página (mientras el selector está abierto). */
export const lockScroll = (locked: boolean): void => {
  if (locked) lenis?.stop();
  else lenis?.start();
};

function smoothScroll(): void {
  lenis = new Lenis({ anchors: true, autoRaf: false });
  const scroller = lenis;
  scroller.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => scroller.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function hero(gate: Promise<void>): void {
  const letters = $$('.hero__title span');
  const fades = $$('[data-hero-fade]');

  // Entrada: un tajo de luz cruza la portada, deja un destello y el título
  // se levanta letra por letra detrás de él.
  const intro = gsap
    .timeline({ paused: true, defaults: { ease: 'expo.out' } })
    .from('.hero__img', { scale: 1.16, duration: 2.6, ease: 'power3.out' }, 0)
    .fromTo(
      '.hero__slash',
      { scaleX: 0, rotation: champion.hero.slash, autoAlpha: 1 },
      { scaleX: 1, duration: 0.55, ease: 'power4.out' },
      0,
    )
    .to('.hero__slash', { scaleY: 16, autoAlpha: 0, duration: 0.8, ease: 'power2.out' }, 0.4)
    .fromTo(
      '.hero__flash',
      { autoAlpha: 0.55 },
      { autoAlpha: 0, duration: 1.3, ease: 'power2.out', immediateRender: false },
      0.3,
    )
    .fromTo(
      letters,
      { yPercent: 70, rotationX: -55, autoAlpha: 0, transformOrigin: '50% 100%' },
      { yPercent: 0, rotationX: 0, autoAlpha: 1, duration: 1.5, stagger: 0.09 },
      0.15,
    )
    .fromTo(fades, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.12 }, 0.4);

  // El título entra cuando su tipografía ya cargó (con un tope, por si tarda).
  // Si se viene del selector, el telón no se levanta hasta que también esté la
  // imagen de portada: así el campeón nuevo aparece ya con su letra y su arte,
  // sin cambios a la vista. Y si hay tráiler de entrada, se espera a que cierre.
  const root = document.documentElement;
  const arriving = root.classList.contains('arriving');
  const family = getComputedStyle(root).getPropertyValue('--font-display').split(',')[0].trim();
  const font = document.fonts.load(`700 1em ${family}`).catch(() => {});
  const image = new Promise<void>((resolve) => {
    const img = $<HTMLImageElement>('.hero__img');
    if (img.complete) return resolve();
    img.addEventListener('load', () => resolve(), { once: true });
    img.addEventListener('error', () => resolve(), { once: true });
  });
  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  const ready = Promise.race([Promise.all([font, arriving ? image : null]), wait(arriving ? 1800 : 600)]);
  void Promise.all([ready, gate]).then(() => gsap.delayedCall(arrive(), () => intro.play()));

  // Profundidad al bajar: la imagen se queda atrás, el texto se desvanece y
  // las letras del título se separan.
  const scrollTrigger = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('[data-hero-media]', { yPercent: 12, ease: 'none', scrollTrigger });
  gsap.to('[data-hero-content]', { yPercent: -22, opacity: 0, ease: 'none', scrollTrigger });
  gsap.to(letters, { xPercent: (i) => (i - (letters.length - 1) / 2) * 22, ease: 'none', scrollTrigger });

  // Y al mover el ratón, la imagen se desplaza apenas en sentido contrario.
  if (finePointer) {
    const x = gsap.quickTo('.hero__img', 'x', { duration: 1.2, ease: 'power3' });
    const y = gsap.quickTo('.hero__img', 'y', { duration: 1.2, ease: 'power3' });
    $('.hero').addEventListener(
      'pointermove',
      (event) => {
        x((event.clientX / innerWidth - 0.5) * -22);
        y((event.clientY / innerHeight - 0.5) * -14);
      },
      { passive: true },
    );
  }
}

/** Títulos: cada palabra sube desde detrás de una máscara por línea. */
function headings(): Step[] {
  return $$('[data-split]').map((el) => () => {
    SplitText.create(el, {
      type: 'lines,words',
      mask: 'lines',
      linesClass: 'split-line', // su máscara (.split-line-mask) lleva aire para las tildes
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.words, {
          yPercent: 115,
          rotation: 5,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        }),
    });
  });
}

/** La cita se "enciende" palabra por palabra a medida que se baja. */
function quote(): void {
  const el = $('[data-quote]');
  SplitText.create(el, {
    type: 'words',
    autoSplit: true,
    onSplit: (self) =>
      gsap.fromTo(
        self.words,
        { opacity: 0.13 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: true },
        },
      ),
  });
}

/** Aparición genérica de bloques, agrupada para que entren escalonados. */
function reveals(): Step[] {
  // Son muchos elementos: se preparan de a pocos para no bloquear el navegador.
  const items = $$('[data-reveal]');
  const chunks: HTMLElement[][] = [];
  for (let i = 0; i < items.length; i += 8) chunks.push(items.slice(i, i + 8));
  return chunks.map((chunk) => () => {
    gsap.set(chunk, { autoAlpha: 0, y: 34 });
    ScrollTrigger.batch(chunk, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.15, ease: 'expo.out', stagger: 0.09, overwrite: true }),
    });
  });
}

function story(): Step[] {
  const line: Step = () => {
    gsap.fromTo(
      '[data-line]',
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.story__track', start: 'top 62%', end: 'bottom 62%', scrub: 0.4 },
      },
    );
  };

  const wide = matchMedia('(min-width: 761px)').matches;

  const chapters = $$('[data-chapter]').map((chapter, i) => () => {
    ScrollTrigger.create({
      trigger: chapter,
      start: 'center 62%',
      onEnter: () => chapter.classList.add('is-active'),
      onLeaveBack: () => chapter.classList.remove('is-active'),
    });

    // El texto entra desde su lado de la línea; el numeral flota a otra velocidad.
    const side = wide ? (i % 2 ? -1 : 1) : 1;
    gsap.from($('[data-chapter-body]', chapter), {
      x: 70 * side,
      autoAlpha: 0,
      duration: 1.3,
      ease: 'expo.out',
      scrollTrigger: { trigger: chapter, start: 'top 82%', once: true },
    });
    gsap.fromTo(
      $('[data-chapter-num]', chapter),
      { yPercent: 28 },
      { yPercent: -28, ease: 'none', scrollTrigger: { trigger: chapter, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });

  return [line, ...chapters];
}

/** Territorio: el paisaje se desplaza al bajar y el mapa se va poblando. */
function territory(): void {
  gsap.fromTo(
    '[data-territory-media]',
    { yPercent: -7 },
    {
      yPercent: 7,
      ease: 'none',
      scrollTrigger: { trigger: '.territory__banner', start: 'top bottom', end: 'bottom top', scrub: true },
    },
  );

  // Los emblemas caen sobre el mapa de este a oeste, y se traza la ruta de Camavor.
  gsap
    .timeline({ scrollTrigger: { trigger: '.atlas__view', start: 'top 72%', once: true } })
    .from('.pin__body', {
      scale: 0,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'back.out(2.2)',
      stagger: 0.08,
    })
    .fromTo('[data-route]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }, 0.6)
    .from('.atlas__note span', { autoAlpha: 0, x: 14, duration: 0.8, ease: 'expo.out' }, 1.4);
}

/** Banda de texto que corre sola y se acelera con la velocidad del scroll. */
function marquee(): void {
  for (const el of $$('[data-marquee]')) {
    const loop = gsap.to($('.marquee__track', el), {
      xPercent: -50,
      duration: 40,
      ease: 'none',
      repeat: -1,
      paused: true,
    });
    ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
      onUpdate: (self) => {
        const boost = Math.min(Math.abs(self.getVelocity()) / 220, 9);
        gsap.to(loop, {
          timeScale: 1 + boost,
          duration: 0.25,
          overwrite: true,
          onComplete: () => gsap.to(loop, { timeScale: 1, duration: 1.4, overwrite: true }),
        });
      },
    });
  }
}

function ratingBars(): void {
  for (const rating of $$('[data-rating]')) {
    gsap.from($$('i.is-on', rating), {
      opacity: 0,
      scaleX: 0,
      transformOrigin: 'left',
      duration: 0.5,
      ease: 'power3.out',
      stagger: 0.07,
      scrollTrigger: { trigger: rating, start: 'top 88%', once: true },
    });
  }
}

function counters(): void {
  for (const el of $$('[data-counter]')) {
    const stat = champion.stats[Number(el.dataset.counter)];
    const state = { value: 0 };
    gsap.to(state, {
      value: stat.value,
      duration: 1.8,
      ease: 'power3.out',
      onUpdate: () => (el.textContent = formatStat(stat, state.value)),
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  }
}

/** El nombre gigante del pie sube letra por letra. */
function footer(): void {
  const mark = $('.footer__mark');
  const split = SplitText.create(mark, { type: 'chars', mask: 'chars' });
  gsap.from(split.chars, {
    yPercent: 105,
    duration: 1.5,
    ease: 'expo.out',
    stagger: 0.09,
    scrollTrigger: { trigger: mark, start: 'top 92%', once: true },
  });
}

function navigation(): void {
  const nav = $('[data-nav]');

  gsap.to('[data-progress]', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
  });

  // La barra lleva fondo en cuanto se deja la portada, también al llegar al
  // final de la página (un disparador con principio y fin se apagaría ahí).
  const solid = () => nav.classList.toggle('is-solid', window.scrollY > 80);
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: solid });
  solid();

  for (const section of $$('[data-section]')) {
    const link = nav.querySelector(`a[href="#${section.id}"]`);
    if (!link) continue;
    ScrollTrigger.create({
      trigger: section,
      start: 'top 45%',
      end: 'bottom 45%',
      onToggle: (self) => link.classList.toggle('is-active', self.isActive),
    });
  }
}

/**
 * Cursor propio: un rombo que sigue al ratón al instante y un aro que lo
 * persigue con retraso, crece sobre lo que se puede pulsar y se encoge al
 * hacer clic. Detrás, una luz tenue ilumina la página.
 */
function cursor(): void {
  if (!finePointer) return;
  const dot = $('[data-cursor-dot]');
  const ring = $('[data-cursor-ring]');
  const glow = $('.glow');
  document.documentElement.classList.add('has-cursor');

  const move = (target: Element, duration: number) => ({
    x: gsap.quickTo(target, 'x', { duration, ease: 'power3' }),
    y: gsap.quickTo(target, 'y', { duration, ease: 'power3' }),
  });
  const followers = [move(dot, 0.08), move(ring, 0.45), move(glow, 0.9)];

  window.addEventListener(
    'pointermove',
    (event) => {
      for (const el of [dot, ring, glow]) el.classList.add('is-on');
      for (const follower of followers) {
        follower.x(event.clientX);
        follower.y(event.clientY);
      }
    },
    { passive: true },
  );
  document.addEventListener('pointerover', (event) => {
    ring.classList.toggle('is-hover', !!(event.target as Element).closest('a, button, input'));
  });
  document.addEventListener('pointerdown', () => ring.classList.add('is-down'));
  document.addEventListener('pointerup', () => ring.classList.remove('is-down'));
  document.documentElement.addEventListener('pointerleave', () => {
    for (const el of [dot, ring, glow]) el.classList.remove('is-on');
  });
}

/** Lo que se ve al abrir la página: se prepara de inmediato. */
export function initHero(gate: Promise<void>): void {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  smoothScroll();
  hero(gate);
  cursor();
}

/**
 * El resto de animaciones, todas debajo de la portada. Prepararlas de un
 * tirón bloquea el hilo principal cientos de milisegundos en un móvil, así que
 * se hacen paso a paso y entre uno y otro se cede el control al navegador.
 */
export async function initScrollEffects(): Promise<void> {
  const steps: Step[] = [
    initScene, // primero: al fijarse cambia el alto de la página
    ...reveals(),
    ...headings(),
    quote,
    ...story(),
    territory,
    marquee,
    ratingBars,
    counters,
    footer,
    navigation,
  ];
  for (const step of steps) {
    await nextTask();
    step();
  }
}
