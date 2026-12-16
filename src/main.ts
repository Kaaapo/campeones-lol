import '@fontsource-variable/cinzel/wght.css';
import '@fontsource-variable/fredoka/wght.css';
import '@fontsource-variable/oxanium/wght.css';
import '@fontsource-variable/josefin-sans/wght.css';
import '@fontsource/spectral/latin-400.css';
import '@fontsource/spectral/latin-400-italic.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/effects.css';
import './styles/territory.css';
import './styles/ranked.css';
import './styles/champions.css';

import { renderContent, renderHero } from './modules/content';
import { initAbilities } from './modules/abilities';
import { initSkins } from './modules/skins';
import { initMist } from './modules/mist';
import { initAudio } from './modules/audio';
import { initMusic } from './modules/music';
import { initTerritory } from './modules/territory';
import { initSelector } from './modules/selector';
import { initRanked } from './modules/ranked';
import { initIntro } from './modules/intro';
import { initHero, initScrollEffects } from './modules/motion';
import { $, reducedMotion } from './modules/dom';

/** Devuelve el control al navegador para que pueda pintar y atender al usuario. */
const nextTask = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

async function boot(): Promise<void> {
  // 1. La portada primero: es lo único que se ve al abrir. Si la persona pidió
  //    reducir el movimiento, la página queda estática y completa: nada
  //    depende de una animación para poder leerse.
  renderHero();
  // Si hay tráiler de entrada, la portada espera a que se cierre para animarse.
  const gate = initIntro();
  if (!reducedMotion) initHero(gate);

  // 2. Contenido que sale de los datos del campeón. Entre bloque y bloque se
  //    cede el hilo principal para no trabar el navegador mientras carga.
  await nextTask();
  initAudio(); // solo deja listos los botones: nada suena ni se descarga hasta pulsarlos
  initMusic();
  await nextTask();
  renderContent();
  await nextTask();
  initSelector();
  await nextTask();
  initAbilities();
  await nextTask();
  initSkins();
  await nextTask();
  initTerritory();
  await nextTask();
  initRanked();

  // 3. Animaciones del resto de la página, paso a paso.
  if (!reducedMotion) await initScrollEffects();

  // 4. La niebla es decorativa: se prepara cuando el navegador tiene un respiro.
  const mist = () => initMist($<HTMLCanvasElement>('[data-mist]'), !reducedMotion);
  if ('requestIdleCallback' in window) requestIdleCallback(mist, { timeout: 1500 });
  else setTimeout(mist, 300);
}

void boot();
