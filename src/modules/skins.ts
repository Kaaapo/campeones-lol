// Galería de aspectos: dos capas apiladas; la entrante se descubre con un
// barrido de clip-path mientras la saliente se desplaza. Solo se descarga el
// splash que se va a ver (y el siguiente, en un momento libre).
import gsap from 'gsap';
import { champion } from '../champions';
import type { Skin } from '../champions/types';
import { sfx } from './audio';
import { $, $$, picture, reducedMotion } from './dom';
import { createLivingSplash } from './living';

const SPLASH_SIZES = '(max-width: 760px) 100vw, min(92vw, 1240px)';

const splash = (skin: Skin, lazy: boolean) =>
  picture({
    name: `${champion.id}/splash-${skin.id}`,
    widths: [640, 1215],
    sizes: SPLASH_SIZES,
    alt: `Arte del aspecto ${skin.name}`,
    width: 1215,
    height: 717,
    lazy,
  });

const pad = (n: number) => String(n).padStart(2, '0');

export function initSkins(): void {
  const { skins } = champion;
  const root = $('[data-skins]');
  const view = $('[data-view]', root);
  const layers = $$('[data-layer]', root);
  const tier = $('[data-tier]', root);
  const name = $('[data-skin-name]', root);
  const count = $('[data-count]', root);
  const thumbs = $('[data-thumbs]', root);
  const live = $('[data-skin-live]', root);
  const edge = $('[data-edge]', root);

  let current = 0;
  let front = 0; // índice de la capa visible
  let busy = false;
  // Versión en movimiento del aspecto a la vista (no con movimiento reducido).
  const living = reducedMotion ? undefined : createLivingSplash(view);

  $('[data-total]', root).textContent = ` / ${pad(skins.length)}`;

  thumbs.innerHTML = skins
    .map(
      (skin, i) => `
      <button class="thumb" type="button" aria-pressed="${i === 0}" aria-label="${skin.name}" data-index="${i}">
        ${picture({
          name: `${champion.id}/card-${skin.id}`,
          widths: [154, 308],
          sizes: '(max-width: 760px) 5.4rem, 150px',
          alt: '',
          width: 308,
          height: 560,
        })}
      </button>`,
    )
    .join('');
  const buttons = $$<HTMLButtonElement>('.thumb', thumbs);

  const caption = (skin: Skin, index: number) => {
    tier.textContent = skin.tier;
    name.textContent = skin.name;
    count.textContent = pad(index + 1);
  };

  const markThumb = (index: number) => {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    // En móvil la tira se desliza sola hasta la miniatura activa.
    const button = buttons[index];
    if (thumbs.scrollWidth > thumbs.clientWidth) {
      thumbs.scrollTo({
        left: button.offsetLeft - (thumbs.clientWidth - button.offsetWidth) / 2,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const preload = (index: number) => {
    const skin = skins[(index + skins.length) % skins.length];
    const holder = document.createElement('div');
    holder.innerHTML = splash(skin, false);
    void holder.querySelector('img')!.decode().catch(() => {});
  };

  const go = async (target: number, direction?: number) => {
    const index = (target + skins.length) % skins.length;
    if (index === current || busy) return;
    busy = true;
    const dir = direction ?? (index > current ? 1 : -1);
    const skin = skins[index];
    const incoming = layers[1 - front];
    const outgoing = layers[front];

    incoming.innerHTML = splash(skin, false);
    const image = incoming.querySelector('img')!;
    await image.decode().catch(() => {});

    living?.hide();
    current = index;
    sfx(dir > 0 ? 'next' : 'prev');
    markThumb(index);
    root.style.setProperty('--accent', skin.accent); // la sección toma el color del aspecto
    live.textContent = `${skin.name}, aspecto ${index + 1} de ${skins.length}`;
    incoming.style.zIndex = '2';
    outgoing.style.zIndex = '1';

    const finish = () => {
      outgoing.innerHTML = '';
      front = 1 - front;
      busy = false;
      living?.show(skin, image);
      setTimeout(() => preload(current + dir), 300);
    };

    if (reducedMotion) {
      caption(skin, index);
      finish();
      return;
    }

    const hidden = dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
    const text = [tier, name, count];
    const width = view.clientWidth;
    gsap
      .timeline({ defaults: { duration: 1.15, ease: 'expo.inOut' }, onComplete: finish })
      .fromTo(incoming, { clipPath: hidden }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0)
      // Un filo de luz viaja pegado al borde del barrido, como el corte de una espada.
      .fromTo(edge, { x: dir > 0 ? width : 0, autoAlpha: 1 }, { x: dir > 0 ? 0 : width }, 0)
      .to(edge, { autoAlpha: 0, duration: 0.25, ease: 'none' }, 0.9)
      .fromTo(image, { scale: 1.22, xPercent: 6 * dir }, { scale: 1, xPercent: 0 }, 0)
      .to(outgoing, { xPercent: -8 * dir }, 0)
      .to(text, { autoAlpha: 0, y: -14, duration: 0.35, ease: 'power2.in', stagger: 0.04 }, 0)
      .add(() => caption(skin, index), 0.5)
      .fromTo(
        text,
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.07 },
        0.5,
      )
      .set([incoming, outgoing], { clearProps: 'clipPath,transform' });
  };

  thumbs.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('.thumb');
    if (button) void go(Number(button.dataset.index));
  });
  $('[data-prev]', root).addEventListener('click', () => void go(current - 1, -1));
  $('[data-next]', root).addEventListener('click', () => void go(current + 1, 1));

  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') void go(current - 1, -1);
    if (event.key === 'ArrowRight') void go(current + 1, 1);
  });

  // Deslizar con el dedo sobre la imagen.
  let startX = 0;
  view.addEventListener('pointerdown', (event) => (startX = event.clientX));
  view.addEventListener('pointerup', (event) => {
    const dx = event.clientX - startX;
    if (Math.abs(dx) > 40) void go(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });

  layers[0].innerHTML = splash(skins[0], true);
  layers[0].style.zIndex = '2';
  caption(skins[0], 0);

  // El primer aspecto cobra vida cuando la galería se acerca a la pantalla.
  if (living) {
    const first = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        first.disconnect();
        const image = layers[front].querySelector('img');
        if (image && !busy) living.show(skins[current], image);
      },
      { rootMargin: '150px 0px' },
    );
    first.observe(view);
  }
}
