// Selector de habilidades: pestañas accesibles, video de demostración que solo
// se descarga cuando la sección se acerca a la pantalla, y atajos Q / W / E / R.
import gsap from 'gsap';
import { champion } from '../champions';
import type { Ability } from '../champions/types';
import { sfx } from './audio';
import { $, $$, asset, reducedMotion } from './dom';

export function initAbilities(): void {
  const { abilities, id } = champion;
  const root = $('[data-abilities]');
  const tabs = $('[data-tabs]', root);
  const info = $('[data-info]', root);
  const kind = $('[data-kind]', root);
  const name = $('[data-name]', root);
  const text = $('[data-text]', root);
  const chips = $('[data-chips]', root);
  const video = $<HTMLVideoElement>('[data-video]', root);
  const frame = video.parentElement as HTMLElement;
  const progress = $('[data-video-progress]', root);
  const slash = $('[data-slash]', root);
  const shock = $('[data-shock]', root);
  const screen = frame.parentElement as HTMLElement;

  let current = -1;
  let near = false; // la sección está en pantalla o a punto de entrar
  let swap: gsap.core.Timeline | undefined;

  tabs.innerHTML = abilities
    .map(
      (ability, i) => `
      <button class="tab" type="button" role="tab" id="tab-${ability.key}" aria-controls="ability-panel"
        aria-selected="false" tabindex="-1" data-index="${i}" aria-label="${ability.kind}: ${ability.name}">
        <span class="tab__icon">
          <img src="${asset(`img/${id}/icon-${ability.key}.webp`)}" width="64" height="64" alt="" loading="lazy" decoding="async">
        </span>
        <span class="tab__key" aria-hidden="true">${ability.label}</span>
      </button>`,
    )
    .join('');
  const buttons = $$<HTMLButtonElement>('.tab', tabs);

  const fill = (ability: Ability) => {
    kind.textContent = ability.kind;
    name.textContent = ability.name;
    text.innerHTML = ability.description.map((paragraph) => `<p>${paragraph}</p>`).join('');
    chips.innerHTML = [
      ability.cooldown && `<li><span>Enfriamiento</span>${ability.cooldown}</li>`,
      ability.range && `<li><span>Alcance</span>${ability.range}</li>`,
      ability.cost && `<li><span>Costo</span>${ability.cost}</li>`,
    ]
      .filter(Boolean)
      .join('');
    info.setAttribute('aria-labelledby', `tab-${ability.key}`);
  };

  // Con movimiento reducido el video no arranca solo: se muestran sus controles.
  video.controls = reducedMotion;
  const play = () => {
    if (reducedMotion) video.load();
    else void video.play().catch(() => {});
  };

  const loadVideo = (ability: Ability) => {
    if (!near) return;
    // El fotograma de póster queda de fondo: no hay parpadeo negro al cambiar.
    frame.style.backgroundImage = `url("${asset(`img/${id}/poster-${ability.key}.webp`)}")`;
    progress.style.transform = 'scaleX(0)';
    video.src = asset(`video/${id}/ability-${ability.key}.mp4`);
    video.dataset.key = ability.key;
    video.style.opacity = '0';
    play();
  };

  // Destello diagonal al cambiar de habilidad; la definitiva suma onda de choque y sacudida.
  const flash = (ability: Ability) => {
    gsap.fromTo(
      slash,
      { xPercent: -260, autoAlpha: 1 },
      { xPercent: 260, duration: 0.8, ease: 'power3.inOut', overwrite: true },
    );
    if (ability.key !== 'r') return;
    gsap.fromTo(
      shock,
      { scale: 0.15, autoAlpha: 1 },
      { scale: 2.6, autoAlpha: 0, duration: 1.5, ease: 'power3.out', overwrite: true },
    );
    gsap.fromTo(frame, { x: -12 }, { x: 0, duration: 0.8, ease: 'elastic.out(1.5, 0.22)', overwrite: 'auto' });
  };

  // El video se inclina levemente hacia el cursor.
  if (!reducedMotion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const tiltX = gsap.quickTo(frame, 'rotationX', { duration: 0.7, ease: 'power3' });
    const tiltY = gsap.quickTo(frame, 'rotationY', { duration: 0.7, ease: 'power3' });
    screen.addEventListener('pointermove', (event) => {
      const rect = screen.getBoundingClientRect();
      tiltY(((event.clientX - rect.left) / rect.width - 0.5) * 9);
      tiltX(((event.clientY - rect.top) / rect.height - 0.5) * -7);
    });
    screen.addEventListener('pointerleave', () => {
      tiltX(0);
      tiltY(0);
    });
  }

  const select = (index: number, focus = false) => {
    const next = (index + abilities.length) % abilities.length;
    if (next === current) return;
    const first = current === -1;
    current = next;
    const ability = abilities[next];

    buttons.forEach((button, i) => {
      button.setAttribute('aria-selected', String(i === next));
      button.tabIndex = i === next ? 0 : -1;
    });
    if (focus) buttons[next].focus({ preventScroll: true });
    loadVideo(ability);
    if (!first) sfx(ability.key === 'r' ? 'impact' : 'slash');

    if (first || reducedMotion) {
      fill(ability);
      return;
    }
    const parts = [kind, name, text, chips];
    flash(ability);
    swap?.kill();
    swap = gsap
      .timeline()
      .to(parts, { autoAlpha: 0, y: -10, duration: 0.18, stagger: 0.02, ease: 'power2.in' })
      .add(() => fill(ability))
      .fromTo(
        parts,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06, ease: 'expo.out' },
      );
  };

  // El video aparece cuando ya tiene un fotograma listo.
  video.addEventListener('loadeddata', () => {
    video.style.transition = 'opacity .45s';
    video.style.opacity = '1';
  });
  video.addEventListener('timeupdate', () => {
    if (video.duration) progress.style.transform = `scaleX(${video.currentTime / video.duration})`;
  });

  tabs.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('.tab');
    if (button) select(Number(button.dataset.index));
  });

  tabs.addEventListener('keydown', (event) => {
    const steps: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    const step = steps[event.key];
    if (step) {
      event.preventDefault();
      select(current + step, true);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      select(event.key === 'Home' ? 0 : abilities.length - 1, true);
    }
  });

  // Atajos de teclado como en la partida, solo mientras la sección está a la vista.
  window.addEventListener('keydown', (event) => {
    if (!near || event.ctrlKey || event.metaKey || event.altKey) return;
    if ((event.target as Element).closest('input, textarea, select, [contenteditable]')) return;
    const index = abilities.findIndex((ability) => ability.key === event.key.toLowerCase());
    if (index > -1) select(index);
  });

  // Descarga y reproduce el video solo cerca de la pantalla; al salir, lo pausa.
  new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      if (!near) {
        video.pause();
      } else if (video.dataset.key !== abilities[current].key) {
        loadVideo(abilities[current]);
      } else if (!reducedMotion) {
        play();
      }
    },
    { rootMargin: '400px 0px' },
  ).observe(root);

  select(1); // se abre con la Q, la habilidad que define a Viego
}
