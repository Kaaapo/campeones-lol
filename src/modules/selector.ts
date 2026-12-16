// Selector de campeón. Cada campeón es la misma página con otro parámetro en
// la dirección (?campeon=zoe), así que cambiar de campeón es navegar: la página
// nueva arranca limpia, con su tema, su contenido y sus animaciones.
//
// Para que no se sienta como un salto, un telón del color del campeón elegido
// cubre la pantalla antes de salir, y la página nueva empieza tapada por ese
// mismo telón y lo levanta al estar lista.
import gsap from 'gsap';
import { champion, champions, championUrl, roster } from '../champions';
import type { Champion, ChampionId } from '../champions/types';
import { sfx } from './audio';
import { $, $$, asset, picture, reducedMotion } from './dom';
import { lockScroll } from './motion';

const root = document.documentElement;
const accent = (c: Champion) => c.skins[0].accent;

/**
 * Pide por adelantado la imagen de portada de un campeón (la misma variante que
 * elegirá su página), para que al llegar ya esté en caché.
 */
const warmed = new Set<ChampionId>();
function warmHero(id: ChampionId): void {
  if (warmed.has(id) || id === champion.id) return;
  warmed.add(id);
  const image = new Image();
  image.sizes = '100vw';
  image.srcset = [960, 1440, 1900].map((width) => `${asset(`img/${id}/hero-${width}.avif`)} ${width}w`).join(', ');
}

/**
 * Trae las tipografías de los demás campeones. Sin esto, al cambiar de campeón
 * la página nueva se veía un instante con otra letra. Se hace una sola vez:
 * pasados unos segundos (para no competir con la carga de la portada) o antes,
 * si la persona abre el selector o pasa por un campeón.
 */
let fontsWarmed = false;
function warmFonts(): void {
  if (fontsWarmed) return;
  fontsWarmed = true;
  for (const link of $$<HTMLLinkElement>('link[data-font]')) {
    if (link.dataset.font === champion.id) continue;
    const hint = document.createElement('link');
    hint.rel = 'prefetch';
    hint.as = 'font';
    hint.type = 'font/woff2';
    hint.crossOrigin = 'anonymous';
    hint.href = link.href;
    document.head.append(hint);
  }
}

/** Sale hacia la página de otro campeón, con el telón abriéndose desde el punto pulsado. */
function leave(target: Champion, x: number, y: number): void {
  const url = championUrl(target.id);
  warmHero(target.id);
  if (reducedMotion) {
    location.href = url;
    return;
  }
  const curtain = $('[data-curtain]');
  const name = $('[data-curtain-name]', curtain);
  curtain.style.setProperty('--c', accent(target));
  curtain.dataset.to = target.id; // el nombre va con la tipografía del campeón elegido
  name.textContent = target.name;
  sfx('lock');
  gsap.fromTo(
    curtain,
    { clipPath: `circle(0% at ${x}px ${y}px)`, autoAlpha: 1 },
    {
      clipPath: `circle(150% at ${x}px ${y}px)`,
      duration: 0.9,
      ease: 'expo.inOut',
      onComplete: () => {
        try {
          sessionStorage.setItem('llegada', '1');
        } catch {
          // sin almacenamiento: la página nueva simplemente no usa el telón
        }
        location.href = url;
      },
    },
  );
  gsap.fromTo(name, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.25, ease: 'expo.out' });
}

/**
 * Si se llegó desde el selector, levanta el telón que tapa la página.
 * Devuelve cuánto conviene esperar antes de arrancar la animación de portada.
 */
export function arrive(): number {
  if (!root.classList.contains('arriving')) return 0;
  const curtain = $('[data-curtain]');
  gsap.to(curtain, {
    clipPath: 'inset(0% 0% 100% 0%)',
    duration: 1,
    delay: 0.2,
    ease: 'expo.inOut',
    onComplete: () => {
      root.classList.remove('arriving');
      gsap.set(curtain, { clearProps: 'all' });
    },
  });
  gsap.to($('[data-curtain-name]', curtain), { y: -60, autoAlpha: 0, duration: 0.6, delay: 0.2, ease: 'power2.in' });
  return 0.55;
}

export function initSelector(): void {
  const picker = $('[data-picker]');
  const opener = $<HTMLButtonElement>('[data-picker-open]');
  const outside = $$('main, .nav, .footer'); // lo que queda inactivo con el selector abierto

  // ───── Tarjetas del selector ─────
  $('[data-picker-list]', picker).innerHTML = roster
    .map((c) => {
      const current = c === champion;
      return `
      <li>
        <a class="pick${current ? ' is-current' : ''}" href="${championUrl(c.id)}" data-champion-link="${c.id}"
          style="--c:${accent(c)}"${current ? ' aria-current="page"' : ''}>
          ${picture({
            name: `${c.id}/card-0`,
            widths: [154, 308],
            sizes: '(max-width: 760px) 30vw, 260px',
            alt: '',
            width: 308,
            height: 560,
          })}
          <span class="pick__body">
            <small>${c.territory.name}</small>
            <b>${c.name}</b>
            <span>${c.title}</span>
          </span>
          ${current ? '<em class="pick__here">Estás aquí</em>' : ''}
        </a>
      </li>`;
    })
    .join('');

  // ───── «Cambia de campeón», al final de la página ─────
  $('[data-others]').innerHTML = roster
    .filter((c) => c !== champion)
    .map(
      (c) => `
      <li data-reveal>
        <a class="other" href="${championUrl(c.id)}" data-champion-link="${c.id}" style="--c:${accent(c)}">
          ${picture({
            name: `${c.id}/hero`,
            widths: [960],
            sizes: '(max-width: 760px) 100vw, 600px',
            alt: '',
            width: c.hero.width,
            height: c.hero.height,
          })}
          <span class="other__body">
            <small>${c.territory.name}</small>
            <b>${c.name}</b>
            <span>${c.title}</span>
          </span>
          <span class="other__go" aria-hidden="true">Ver a ${c.name}</span>
        </a>
      </li>`,
    )
    .join('');

  // ───── Abrir y cerrar ─────
  const setOpen = (open: boolean) => {
    if (open === !picker.hidden) return;
    picker.hidden = !open;
    lockScroll(open);
    for (const el of outside) el.inert = open;
    if (open) {
      warmFonts();
      sfx('open');
      $<HTMLAnchorElement>('.pick.is-current', picker).focus({ preventScroll: true });
      if (!reducedMotion) {
        gsap.fromTo(picker, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' });
        gsap.fromTo(
          $$('.pick, .picker__title, .picker .eyebrow', picker),
          { y: 50, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out', stagger: 0.07, delay: 0.05 },
        );
      }
    } else {
      sfx('close');
      opener.focus({ preventScroll: true });
    }
  };

  opener.addEventListener('click', () => setOpen(true));
  $('[data-picker-close]', picker).addEventListener('click', () => setOpen(false));
  picker.addEventListener('click', (event) => event.target === picker && setOpen(false));
  window.addEventListener('keydown', (event) => event.key === 'Escape' && setOpen(false));

  // El foco no sale del selector mientras está abierto.
  picker.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusable = $$<HTMLElement>('a, button', picker);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  // ───── Elegir un campeón ─────
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('[data-champion-link]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return; // con modificador: pestaña nueva
    event.preventDefault();
    const target = champions[link.dataset.championLink as ChampionId];
    if (target === champion) {
      setOpen(false);
      return;
    }
    // Clic con teclado: no hay posición, el telón nace en el centro de la tarjeta.
    const rect = link.getBoundingClientRect();
    leave(target, event.clientX || rect.left + rect.width / 2, event.clientY || rect.top + rect.height / 2);
  });

  // Con solo pasar por un campeón ya se va pidiendo su portada.
  document.addEventListener('pointerover', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('[data-champion-link]');
    if (!link) return;
    warmFonts();
    warmHero(link.dataset.championLink as ChampionId);
  });
  const later = () => window.setTimeout(warmFonts, 6000);
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });

  // Al volver con «atrás», el navegador puede restaurar la página con el telón puesto.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) gsap.set('[data-curtain]', { clearProps: 'all' });
  });
}
