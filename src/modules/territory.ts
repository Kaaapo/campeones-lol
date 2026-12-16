// Territorio: el mapa oficial de Runaterra con los emblemas de cada región,
// un acercamiento a la región del campeón, sus lugares y sus campeones.
import gsap from 'gsap';
import { champion } from '../champions';
import { regions, type Region } from '../data';
import { sfx } from './audio';
import { $, $$, asset, picture, reducedMotion } from './dom';

/** Cuánto se acerca el mapa a la región del campeón. */
const ZOOM = 2.4;

export function initTerritory(): void {
  const t = champion.territory;
  const atlas = $('[data-atlas]');
  const world = $('[data-atlas-world]', atlas);
  const pins = $('[data-pins]', atlas);
  const crest = $<HTMLImageElement>('[data-region-crest]', atlas);
  const cards = $('[data-region-cards]', atlas);
  const zoomButton = $<HTMLButtonElement>('[data-atlas-zoom]', atlas);
  const zoomLabel = $('[data-atlas-zoom-label]', atlas);
  const home = regions.find((region) => region.id === t.region)!;
  const emblem = (region: Region) => asset(`img/shared/emblema-${region.id}.webp`);

  // ───── Cabecera: paisaje de la región y su emblema ─────
  const media = $('[data-territory-media]');
  media.insertAdjacentHTML(
    'afterbegin',
    picture({
      name: `${champion.id}/region`,
      widths: [1280, 1920],
      sizes: '100vw',
      alt: t.alt,
      width: 1920,
      height: 1080,
    }),
  );
  $<HTMLImageElement>('[data-territory-crest]').src = emblem(home);
  $('[data-territory-paragraphs]').innerHTML = t.paragraphs.map((text) => `<p data-reveal>${text}</p>`).join('');

  // ───── Mapa: aura sobre su región, ruta opcional y emblemas ─────
  const aura = $('[data-atlas-aura]', atlas);
  aura.style.left = `${home.x}%`;
  aura.style.top = `${home.y}%`;

  if (t.route) {
    $('[data-atlas-route]', atlas).innerHTML = `<path pathLength="1" d="${t.route.d}" data-route />`;
    world.insertAdjacentHTML(
      'beforeend',
      `<div class="atlas__note${t.route.inside ? ' atlas__note--inside' : ''}" style="left:${t.route.x}%;top:${t.route.y}%" aria-hidden="true">
        <span data-atlas-scale>${t.route.label}</span>
      </div>`,
    );
  }

  pins.innerHTML = regions
    .map(
      (region, i) => `
      <button class="pin${region === home ? ' pin--home' : ''}" type="button" style="left:${region.x}%;top:${region.y}%"
        aria-label="${region.name}" aria-pressed="${region === home}" data-index="${i}">
        <span class="pin__body" data-atlas-scale>
          <img src="${emblem(region)}" width="128" height="128" alt="" loading="lazy" decoding="async">
          <span class="pin__name">${region.name}</span>
        </span>
      </button>`,
    )
    .join('');
  const buttons = $$<HTMLButtonElement>('.pin', pins);

  // ───── Ficha de la región señalada ─────
  // Las fichas de todas las regiones están apiladas en la misma celda y solo
  // se ve una. Así el bloque mide siempre lo mismo y, al pasar de una región a
  // otra, ni el texto de abajo ni el mapa se mueven.
  cards.innerHTML = regions
    .map(
      (region) => `
      <div class="region__card${region === home ? ' is-active' : ''}"${region === home ? '' : ' aria-hidden="true"'}>
        <h3 class="region__name">${region.name}</h3>
        <p class="region__text">${region === home ? t.home : region.text}</p>
      </div>`,
    )
    .join('');
  const cardEls = $$('.region__card', cards);
  crest.src = emblem(home);

  let active = home;
  const show = (region: Region) => {
    if (region === active) return;
    active = region;
    regions.forEach((item, i) => {
      const on = item === region;
      buttons[i].setAttribute('aria-pressed', String(on));
      cardEls[i].classList.toggle('is-active', on);
      cardEls[i].toggleAttribute('aria-hidden', !on);
    });
    crest.src = emblem(region);
  };

  // ───── Acercamiento a su región ─────
  let zoomed = false;
  const scaled = () => $$('[data-atlas-scale]', atlas);
  const setZoom = (value: boolean) => {
    if (value === zoomed) return;
    zoomed = value;
    atlas.classList.toggle('is-zoomed', zoomed);
    zoomButton.setAttribute('aria-pressed', String(zoomed));
    zoomLabel.textContent = zoomed ? 'Ver toda Runaterra' : `Acercar a ${home.name}`;
    sfx('zoom');
    // Con el origen en la esquina, un punto p del mapa queda en t + z·p. Se
    // elige t para dejar la región cerca del centro sin descubrir los bordes.
    const z = zoomed ? ZOOM : 1;
    const clamp = (value: number) => Math.min(0, Math.max(value, 1 - z));
    const tx = clamp(0.5 - z * (home.x / 100));
    const ty = clamp(0.5 - z * (home.y / 100));
    const duration = reducedMotion ? 0 : 1.6;
    gsap.to(world, {
      scale: z,
      xPercent: tx * 100,
      yPercent: ty * 100,
      transformOrigin: '0 0',
      duration,
      ease: 'expo.inOut',
      overwrite: true,
    });
    // Los emblemas y rótulos no crecen con el mapa.
    gsap.to(scaled(), { scale: 1 / z, duration, ease: 'expo.inOut', overwrite: 'auto' });
  };
  zoomLabel.textContent = `Acercar a ${home.name}`;
  zoomButton.addEventListener('click', () => setZoom(!zoomed));

  for (const [i, button] of buttons.entries()) {
    const region = regions[i];
    button.addEventListener('pointerenter', () => {
      if (region !== active) sfx('pin');
      show(region);
    });
    button.addEventListener('focus', () => show(region));
    button.addEventListener('click', () => {
      show(region);
      if (region === home) setZoom(!zoomed);
    });
  }
  // Al salir del mapa, la ficha vuelve a la región del campeón.
  pins.addEventListener('pointerleave', () => show(home));

  // ───── Lugares ─────
  $('[data-places]').innerHTML = t.places
    .map(
      (place, i) => `
      <li class="place" data-reveal>
        ${picture({
          name: `${champion.id}/lugar-${i}`,
          widths: [640, 1280],
          sizes: '(max-width: 760px) 100vw, 600px',
          alt: `Ilustración oficial: ${place.title}`,
          width: place.width,
          height: place.height,
        })}
        <div class="place__body">
          <p class="place__tag">${place.tag}</p>
          <h4 class="place__title">${place.title}</h4>
          <p class="place__text">${place.text}</p>
        </div>
      </li>`,
    )
    .join('');

  // ───── Campeones de la región ─────
  $('[data-dwellers]').innerHTML = t.dwellers
    .map(
      ([name, icon]) => `
      <li class="dweller${name === champion.name ? ' dweller--king' : ''}" data-reveal>
        <img src="${asset(`img/shared/campeon-${icon.toLowerCase()}.webp`)}" width="96" height="96" alt="" loading="lazy" decoding="async">
        <span>${name}</span>
      </li>`,
    )
    .join('');

  // ───── Video de fondo: solo se descarga y corre cerca de la pantalla ─────
  const video = $<HTMLVideoElement>('[data-territory-video]');
  if (t.still) video.remove();
  else if (!reducedMotion) {
    video.addEventListener('playing', () => video.classList.add('is-on'), { once: true });
    new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return video.pause();
        if (!video.src) video.src = asset(`video/${champion.id}/region.mp4`);
        void video.play().catch(() => {});
      },
      { rootMargin: '200px 0px' },
    ).observe(video);
  }
}
