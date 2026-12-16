// La escena fijada de cada campeón: la sección se queda quieta mientras el
// scroll hace avanzar una pequeña historia. El armazón es el mismo para todos
// (aparece el dibujo, una frase, estalla la luz, otra frase, la palabra final);
// lo que le pasa al dibujo en el medio es propio de cada uno.
import gsap from 'gsap';
import { champion } from '../champions';
import type { ChampionId } from '../champions/types';
import { sceneSound } from './audio';

/** Añade a la línea de tiempo lo que le ocurre al dibujo entre el segundo 1 y el 3,7. */
type Act = (timeline: gsap.core.Timeline) => void;

const acts: Record<ChampionId, Act> = {
  // Viego: el corazón late, se agrieta y se parte en dos.
  viego: (timeline) => {
    timeline
      .fromTo('.heart__crack', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9 }, 1.3)
      .to('.heart__half--left', { x: -10, y: 3, rotation: -10, svgOrigin: '50 90', duration: 1.5, ease: 'power2.in' }, 2.3)
      .to('.heart__half--right', { x: 10, y: 3, rotation: 10, svgOrigin: '50 90', duration: 1.5, ease: 'power2.in' }, 2.3)
      .to('.heart__crack', { autoAlpha: 0, duration: 0.3 }, 2.3);
  },

  // Zoe: se dibujan los aros de un portal, la estrella gira y se cuela por él.
  zoe: (timeline) => {
    timeline
      .fromTo('.zoe__ring', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, stagger: 0.2 }, 1.1)
      .to('.zoe__star', { rotation: 225, scale: 0.3, svgOrigin: '50 50', duration: 1.6, ease: 'power2.inOut' }, 2.0)
      .to('.zoe__ring--outer', { rotation: 90, scale: 1.25, svgOrigin: '50 50', duration: 1.6, ease: 'power2.in' }, 2.1)
      .to('.zoe__ring--inner', { rotation: -120, scale: 0.55, svgOrigin: '50 50', duration: 1.6, ease: 'power2.in' }, 2.1)
      .to('.zoe__sparkles path', { scale: 2, autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.8, stagger: 0.12 }, 2.3);
  },

  // Zeri: el rayo se va cargando de abajo arriba, saltan arcos y tiembla.
  zeri: (timeline) => {
    timeline
      .to('.zeri__level', { attr: { y: 0 }, duration: 1.4 }, 0.9)
      .fromTo(
        '.zeri__arcs polyline',
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.1, stagger: { each: 0.13, repeat: 5, yoyo: true } },
        1.9,
      )
      .to('.zeri__bolt, .zeri__fill', { x: 1.8, duration: 0.07, repeat: 17, yoyo: true }, 2.3);
  },

  // Kayn: se dibuja la guadaña, Rhaast abre el ojo y la sombra se separa del filo.
  kayn: (timeline) => {
    timeline
      .fromTo('.kayn__shaft', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7 }, 0.9)
      .fromTo('.kayn__edge', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8 }, 1.2)
      .fromTo('.kayn__eye', { scaleY: 0.06 }, { scaleY: 1, svgOrigin: '71 16', duration: 0.5, ease: 'back.out(3)' }, 1.5)
      .fromTo('.kayn__slit', { scaleX: 2.6 }, { scaleX: 1, svgOrigin: '71 16', duration: 0.6 }, 1.7)
      .fromTo('.kayn__shadow', { autoAlpha: 0, x: 0, y: 0 }, { autoAlpha: 1, x: -9, y: 7, duration: 1.3, ease: 'power2.out' }, 2.1)
      .to('.kayn__blade, .kayn__edge', { x: 3, y: -2, duration: 1.3, ease: 'power2.out' }, 2.1)
      .to('.kayn__eye', { scale: 1.35, svgOrigin: '71 16', duration: 0.12, repeat: 7, yoyo: true }, 2.5);
  },

  // Jayce: la cabeza del martillo se abre, el núcleo hextech se carga y dispara.
  jayce: (timeline) => {
    timeline
      .to('.jayce__half--left', { x: -9, duration: 0.9, ease: 'power2.inOut' }, 1.1)
      .to('.jayce__half--right', { x: 9, duration: 0.9, ease: 'power2.inOut' }, 1.1)
      .fromTo('.jayce__core', { scale: 0.5, autoAlpha: 0.2 }, { scale: 1.15, autoAlpha: 1, svgOrigin: '50 28', duration: 0.9 }, 1.3)
      .fromTo(
        '.jayce__arcs polyline',
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.09, stagger: { each: 0.11, repeat: 7, yoyo: true } },
        1.9,
      )
      .fromTo('.jayce__beam', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.35, ease: 'power3.in' }, 2.5)
      .to('.jayce__core', { scale: 1.5, svgOrigin: '50 28', duration: 0.1, repeat: 9, yoyo: true }, 2.5);
  },

  // Nami: se dibujan las olas, la marea llena la piedra lunar y suben las burbujas.
  nami: (timeline) => {
    timeline
      .fromTo('.nami__wave', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, stagger: 0.25 }, 0.9)
      .to('.nami__level', { attr: { y: 17 }, duration: 1.5 }, 1.3)
      .to('.nami__wave', { x: -6, duration: 1.6, stagger: 0.2, ease: 'sine.inOut' }, 1.9)
      .to('.nami__bubbles circle', { y: -34, autoAlpha: 0, duration: 1.3, stagger: 0.18, ease: 'power1.in' }, 2.1);
  },
};

export function initScene(): void {
  gsap.set('.scene__line--b, .scene__word, .scene__burst', { autoAlpha: 0 });

  const timeline = gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.scene',
        start: 'top top',
        end: '+=230%',
        pin: true,
        scrub: 0.6,
        refreshPriority: 1, // se calcula antes que los disparadores que quedan debajo
        onUpdate: (self) => sceneSound(self.progress),
      },
    })
    .fromTo('.scene__art', { scale: 0.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, ease: 'power2.out' }, 0)
    .fromTo('.scene__line--a', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.3)
    .to('.scene__line--a', { autoAlpha: 0, y: -30, duration: 0.6 }, 1.8)
    .fromTo('.scene__burst', { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.6, ease: 'power2.in' }, 2.3)
    .fromTo('.scene__line--b', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 2.6)
    .to('.scene__art', { scale: 1.6, autoAlpha: 0, duration: 1 }, 3.7)
    .to('.scene__burst', { autoAlpha: 0, duration: 1.2 }, 3.7)
    .to('.scene__line--b', { autoAlpha: 0, y: -30, duration: 0.6 }, 3.9)
    .fromTo('.scene__word', { scale: 0.72, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.3, ease: 'power2.out' }, 4.1)
    .to({}, { duration: 0.5 });

  acts[champion.id](timeline);
}
