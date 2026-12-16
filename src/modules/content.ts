// Rellena la plantilla de index.html con el campeón de esta página. El HTML
// solo tiene la estructura; todos los textos e imágenes salen de sus datos.
import { champion } from '../champions';
import type { Stat } from '../champions/types';
import { PATCH } from '../data';
import { $, $$, asset, picture } from './dom';

export const formatStat = (stat: Stat, value = stat.value): string => value.toFixed(stat.decimals ?? 0);

/** Lee `a.b.c` dentro del campeón. */
const read = (key: string): string => {
  const value = key.split('.').reduce<unknown>((node, part) => (node as Record<string, unknown>)?.[part], champion);
  if (typeof value !== 'string') throw new Error(`"${key}" no es un texto del campeón`);
  return value;
};

/** Pone los textos sueltos (`data-t`) y los iconos del campeón que haya dentro de `root`. */
function bind(root: ParentNode): void {
  for (const el of $$('[data-t]', root)) el.textContent = read(el.dataset.t!);
  for (const el of $$<HTMLImageElement>('[data-t-icon]', root)) {
    el.src = asset(`img/shared/campeon-${champion.icon.toLowerCase()}.webp`);
  }
}

/**
 * Lo que se ve al abrir la página: se pinta antes que nada. Solo toca la barra
 * y la portada; tocar aquí el resto de la página obligaría al navegador a
 * recalcular todo su diseño en la misma tarea en que arranca la animación.
 */
export function renderHero(): void {
  const c = champion;
  bind($('.nav'));
  bind($('.hero'));

  $('[data-hero-media]').innerHTML = picture({
    name: `${c.id}/hero`,
    widths: [960, 1440, 1900],
    sizes: '100vw',
    alt: c.hero.alt,
    width: c.hero.width,
    height: c.hero.height,
    lazy: false,
    priority: true,
    className: 'hero__img',
  });

  // Una letra por <span>, para animarlas una a una.
  const title = $('[data-hero-title]');
  title.setAttribute('aria-label', c.name);
  title.style.setProperty('--letters', String(c.name.length)); // en móvil, un nombre corto se escribe más grande
  title.innerHTML = [...c.name].map((letter) => `<span aria-hidden="true">${letter}</span>`).join('');

  // La portada se rellena aquí; hasta entonces su bloque está oculto, para que
  // crecer de vacío a lleno no cuente como un salto de diseño si el navegador
  // llegó a pintar antes de ejecutar este código.
  document.documentElement.classList.add('hero-ready');

  $('[data-curtain-name]').textContent = c.name;
  $('[data-picker-open]').setAttribute('aria-label', `${c.name}: cambiar de campeón`);
  $('[data-voice-label]').textContent = `Escuchar a ${c.name}`;
}

/** El resto de secciones que salen directamente de los datos. */
export function renderContent(): void {
  const c = champion;
  for (const section of $$('main > :not(.hero), .footer')) bind(section);

  $('[data-facts]').innerHTML = c.about.facts
    .map(([term, value]) => `<div data-reveal><dt>${term}</dt><dd>${value}</dd></div>`)
    .join('');

  // Escena fijada: su dibujo y su palabra final (el tamaño depende de cuántas letras tiene).
  const scene = $('[data-scene]');
  scene.setAttribute('aria-label', c.scene.label);
  $('[data-scene-art]', scene).innerHTML = c.scene.art;
  const word = $('[data-scene-word]', scene);
  word.textContent = c.scene.word;
  word.style.setProperty('--chars', String(c.scene.word.length));

  $('[data-chapters]').innerHTML = c.chapters
    .map(
      (chapter) => `
      <li class="chapter" data-chapter>
        <p class="chapter__num" aria-hidden="true" data-chapter-num>${chapter.numeral}</p>
        <div class="chapter__body" data-chapter-body>
          <p class="chapter__place">${chapter.place}</p>
          <h3 class="chapter__title">${chapter.title}</h3>
          <p>${chapter.text}</p>
        </div>
      </li>`,
    )
    .join('');

  const words = c.marquee.map((text) => `<span>${text}</span><i></i>`).join('');
  $('[data-marquee-track]').innerHTML = words + words;

  $('[data-ratings]').innerHTML = c.ratings
    .map(
      (rating) => `
      <li class="rating" data-rating>
        <div class="rating__head">
          <span class="rating__label">${rating.label}</span>
          <span class="rating__value" aria-label="${rating.value} de 10">${rating.value}<small> / 10</small></span>
        </div>
        <div class="rating__bar" aria-hidden="true">
          ${Array.from({ length: 10 }, (_, i) => `<i${i < rating.value ? ' class="is-on"' : ''}></i>`).join('')}
        </div>
      </li>`,
    )
    .join('');

  $('[data-stats]').innerHTML = c.stats
    .map(
      (stat, i) => `
      <li class="tile" data-reveal>
        <span class="tile__value"><span data-counter="${i}">${formatStat(stat)}</span>${
          stat.unit ? `<small>${stat.unit}</small>` : ''
        }</span>
        <span class="tile__label">${stat.label}</span>
      </li>`,
    )
    .join('');

  $('[data-patch]').textContent = PATCH;

  // Carátula del tema: el arte del campeón, hasta que se pide el reproductor.
  $('[data-music-cover]').innerHTML = picture({
    name: `${c.id}/splash-${c.skins[0].id}`,
    widths: [640, 1215],
    sizes: '(max-width: 760px) 100vw, min(92vw, 960px)',
    alt: '',
    width: 1215,
    height: 717,
  });
}
