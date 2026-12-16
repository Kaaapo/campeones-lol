// Clasificatorias. Dos piezas:
//
//  · Los rangos, de Hierro a Retador. Al elegir uno se reproduce su animación
//    oficial de ascenso (el emblema se forja con luz) y, cuando termina, la
//    releva la imagen nítida del emblema, que queda flotando con un destello.
//    El video y la imagen salen del mismo recorte, así que el relevo no se nota.
//
//  · Los cinco carriles, sobre el minimapa de la Grieta del Invocador. Se abre
//    el carril del campeón de la página, y cada uno enlaza a los campeones del
//    sitio que lo juegan.
import { champion, championUrl, roster } from '../champions';
import { lanes, tiers } from '../ranked';
import { rankSound, sfx } from './audio';
import { $, $$, asset, reducedMotion } from './dom';

/** Segundos antes del final del video en que el emblema ya está quieto. */
const SETTLED = 1.9;

/** Flechas, Inicio y Fin para moverse entre pestañas. */
function arrows(event: KeyboardEvent, current: number, count: number): number | null {
  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowDown':
      return (current + 1) % count;
    case 'ArrowLeft':
    case 'ArrowUp':
      return (current - 1 + count) % count;
    case 'Home':
      return 0;
    case 'End':
      return count - 1;
    default:
      return null;
  }
}

function initTiers(): void {
  const root = $('[data-tiers]');
  const section = root.closest<HTMLElement>('.ranked')!;
  const stage = $('[data-tier-stage]', root);
  const video = $<HTMLVideoElement>('[data-tier-video]', root);
  const emblem = $<HTMLImageElement>('[data-tier-emblem]', root);
  const rail = $('[data-tier-rail]', root);
  const cards = $('[data-tier-cards]', root);
  const next = $<HTMLButtonElement>('[data-tier-next]', root);
  const nextLabel = $('[data-tier-next-label]', root);
  const replay = $<HTMLButtonElement>('[data-tier-replay]', root);
  const big = (id: string) => asset(`img/shared/rango-${id}-480.webp`);

  rail.insertAdjacentHTML(
    'beforeend',
    tiers
      .map(
        (tier, i) => `
      <button class="tier" type="button" role="tab" id="tier-tab-${tier.id}" aria-selected="false"
        aria-controls="tier-panel" tabindex="-1" style="--tier:${tier.color}" data-index="${i}">
        <img src="${asset(`img/shared/rango-${tier.id}-mini.webp`)}" width="120" height="120" alt="" loading="lazy" decoding="async">
        <span>${tier.name}</span>
      </button>`,
      )
      .join(''),
  );
  // Todas las fichas ocupan la misma celda: el bloque mide lo que la más alta
  // y nada se mueve al cambiar de rango.
  cards.innerHTML = tiers
    .map(
      (tier, i) => `
      <article class="tiers__card" style="--tier:${tier.color}" aria-hidden="true">
        <p class="tiers__step">Rango ${i + 1} de ${tiers.length}</p>
        <h3 class="tiers__name">${tier.name}</h3>
        <p class="tiers__text">${tier.text}</p>
        <ul class="chips">${tier.facts.map(([label, value]) => `<li><span>${label}</span>${value}</li>`).join('')}</ul>
      </article>`,
    )
    .join('');

  const tabs = $$<HTMLButtonElement>('.tier', rail);
  const panels = $$('.tiers__card', cards);
  let current = -1;
  let inView = false;
  let waiting = true; // hay un ascenso pendiente de reproducir cuando el escenario entre en pantalla
  let near = false; // el escenario está cerca: ya se puede descargar la silueta del destello

  /** La silueta del emblema recorta el destello; no se pide hasta que hace falta. */
  const dress = () => {
    // Dirección absoluta: dentro de una variable CSS, una ruta relativa se
    // resolvería desde la carpeta de la hoja de estilos y no desde la página.
    if (near) stage.style.setProperty('--emblem', `url("${new URL(big(tiers[current].id), document.baseURI).href}")`);
  };

  /** El emblema queda quieto: la imagen releva al video. */
  const settle = () => {
    stage.classList.remove('is-forging');
    stage.classList.add('is-forged');
  };

  /** Reproduce el ascenso al rango actual. */
  const forge = () => {
    waiting = false;
    if (reducedMotion) return settle();
    stage.classList.remove('is-forged');
    stage.classList.add('is-forging');
    video.src = asset(`video/shared/rango-${tiers[current].id}.mp4`);
    void video.play().catch(settle);
    rankSound(tiers[current].id);
  };

  video.addEventListener('timeupdate', () => {
    if (video.duration && video.currentTime > video.duration - SETTLED) settle();
  });
  video.addEventListener('ended', settle);
  video.addEventListener('error', settle);

  const select = (index: number, focus = false) => {
    if (index === current) return;
    current = index;
    const tier = tiers[index];
    for (const [i, tab] of tabs.entries()) {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      tab.classList.toggle('is-passed', i < index);
      panels[i].classList.toggle('is-active', active);
      panels[i].setAttribute('aria-hidden', String(!active));
    }
    if (focus) tabs[index].focus({ preventScroll: true });
    section.style.setProperty('--tier', tier.color);
    rail.style.setProperty('--progress', String(index / (tiers.length - 1)));
    emblem.src = big(tier.id);
    emblem.alt = `Emblema del rango ${tier.name}`;
    dress();
    cards.setAttribute('aria-labelledby', `tier-tab-${tier.id}`);
    const following = tiers[index + 1];
    nextLabel.textContent = following ? `Ascender a ${following.name}` : `Volver a ${tiers[0].name}`;
    next.classList.toggle('is-top', !following);
    if (inView) forge();
    else {
      waiting = true;
      settle();
    }
  };

  rail.addEventListener('click', (event) => {
    const tab = (event.target as Element).closest<HTMLButtonElement>('.tier');
    if (tab) select(Number(tab.dataset.index));
  });
  rail.addEventListener('keydown', (event) => {
    const target = arrows(event, current, tiers.length);
    if (target === null) return;
    event.preventDefault();
    select(target, true);
  });
  next.addEventListener('click', () => select((current + 1) % tiers.length));
  replay.addEventListener('click', forge);

  // El primer ascenso espera a que el escenario se vea; fuera de pantalla todo se detiene.
  new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !near) {
        near = true;
        dress();
      }
      stage.classList.toggle('is-live', inView);
      if (inView && waiting) forge();
      if (!inView && !video.paused) {
        video.pause();
        settle();
      }
    },
    { threshold: 0.45 },
  ).observe(stage);

  select(0);
}

function initLanes(): void {
  const root = $('[data-lanes]');
  const tabList = $('[data-lane-tabs]', root);
  const cards = $('[data-lane-cards]', root);
  const paths = $$<SVGGElement>('[data-lane]', root);
  const face = (icon: string) => asset(`img/shared/campeon-${icon.toLowerCase()}.webp`);

  tabList.innerHTML = lanes
    .map(
      (lane, i) => `
      <button class="lane" type="button" role="tab" id="lane-tab-${lane.id}" aria-selected="false"
        aria-controls="lane-panel" tabindex="-1" data-index="${i}">
        <svg viewBox="0 0 34 34" aria-hidden="true">${lane.icon}</svg>
        <span>${lane.alias}</span>
      </button>`,
    )
    .join('');

  cards.innerHTML = lanes
    .map((lane) => {
      const players = roster.filter((c) => c.lane === lane.id);
      return `
      <article class="lanes__card" aria-hidden="true">
        <p class="lanes__kind">${lane.id === champion.lane ? `Aquí juega ${champion.name}` : 'Posición'}</p>
        <h3 class="lanes__name">${lane.name}</h3>
        <p class="lanes__text">${lane.text}</p>
        <dl class="lanes__facts">
          ${lane.facts.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}
        </dl>
        <div class="lanes__players">
          <span>En este sitio</span>
          ${players
            .map(
              (c) => `
            <a class="player${c === champion ? ' is-current' : ''}" href="${championUrl(c.id)}" data-champion-link="${c.id}"
              style="--c:${c.skins[0].accent}"${c === champion ? ' aria-current="page"' : ''}>
              <img src="${face(c.icon)}" width="96" height="96" alt="" loading="lazy" decoding="async">
              ${c.name}
            </a>`,
            )
            .join('')}
        </div>
      </article>`;
    })
    .join('');

  const tabs = $$<HTMLButtonElement>('.lane', tabList);
  const panels = $$('.lanes__card', cards);
  let current = -1;

  const select = (index: number, focus = false) => {
    if (index === current) return;
    current = index;
    const lane = lanes[index];
    for (const [i, tab] of tabs.entries()) {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].classList.toggle('is-active', active);
      panels[i].setAttribute('aria-hidden', String(!active));
      // Los enlaces de las fichas ocultas no deben recibir el foco.
      for (const link of $$<HTMLAnchorElement>('a', panels[i])) link.tabIndex = active ? 0 : -1;
    }
    for (const path of paths) path.classList.toggle('is-active', path.dataset.lane === lane.id);
    cards.setAttribute('aria-labelledby', `lane-tab-${lane.id}`);
    if (focus) tabs[index].focus({ preventScroll: true });
  };

  tabList.addEventListener('click', (event) => {
    const tab = (event.target as Element).closest<HTMLButtonElement>('.lane');
    if (!tab) return;
    select(Number(tab.dataset.index));
    sfx('tab');
  });
  tabList.addEventListener('keydown', (event) => {
    const target = arrows(event, current, lanes.length);
    if (target === null) return;
    event.preventDefault();
    select(target, true);
  });

  select(Math.max(0, lanes.findIndex((lane) => lane.id === champion.lane)));
}

export function initRanked(): void {
  initTiers();
  initLanes();
}
