// Registro de campeones y campeón actual.
//
// El campeón se elige con `?campeon=zoe` en la dirección. Un script en el
// <head> de index.html ya lo dejó anotado en <html data-champion="…"> antes de
// pintar nada, para que los colores y la tipografía sean los correctos desde
// el primer fotograma.
import type { Champion, ChampionId } from './types';
import { viego } from './viego';
import { zoe } from './zoe';
import { zeri } from './zeri';

export const champions: Record<ChampionId, Champion> = { viego, zoe, zeri };

/** Orden en que aparecen en el selector. */
export const roster: Champion[] = [viego, zoe, zeri];

const requested = document.documentElement.dataset.champion as ChampionId | undefined;

/** El campeón de esta página. */
export const champion: Champion = (requested && champions[requested]) || viego;

/** Enlace a la página de otro campeón (el de Viego es la página sin parámetro). */
export const championUrl = (id: ChampionId): string => (id === 'viego' ? './' : `./?campeon=${id}`);
