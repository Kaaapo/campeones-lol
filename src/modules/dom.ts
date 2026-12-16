/** Utilidades pequeñas compartidas por los módulos. */

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Ruta a un archivo de `public/`, válida aunque el sitio se sirva desde una subcarpeta. */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`;

export function $<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`No se encontró "${selector}"`);
  return el;
}

export const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll<T>(selector));

interface PictureOptions {
  /** Ruta dentro de `public/img`, sin ancho ni extensión (por ejemplo `zoe/hero`). */
  name: string;
  widths: number[];
  sizes: string;
  alt: string;
  width: number;
  height: number;
  lazy?: boolean;
  /** Imagen principal de la pantalla: se pide con prioridad alta. */
  priority?: boolean;
  className?: string;
}

/** `<picture>` con AVIF y WebP en varios anchos; el navegador elige el más liviano que le sirve. */
export function picture(options: PictureOptions): string {
  const { name, widths, sizes, alt, width, height, lazy = true, priority = false, className } = options;
  const set = (ext: string) => widths.map((w) => `${asset(`img/${name}-${w}.${ext}`)} ${w}w`).join(', ');
  const fallback = asset(`img/${name}-${widths[widths.length - 1]}.webp`);
  return `<picture>
    <source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">
    <img src="${fallback}" srcset="${set('webp')}" sizes="${sizes}" width="${width}" height="${height}"
      alt="${alt}" decoding="async"${className ? ` class="${className}"` : ''}${lazy ? ' loading="lazy"' : ''}${
        priority ? ' fetchpriority="high"' : ''
      }>
  </picture>`;
}

/**
 * Asoma unos segundos el deslizador que cuelga de un botón de la barra y
 * esconde el del otro botón, para que nunca queden los dos abiertos encimados.
 */
export function peeker(control: HTMLElement, ms = 3200): () => void {
  let timer = 0;
  return () => {
    for (const other of document.querySelectorAll('.theme.is-open')) {
      if (other !== control) other.classList.remove('is-open');
    }
    control.classList.add('is-open');
    clearTimeout(timer);
    timer = window.setTimeout(() => control.classList.remove('is-open'), ms);
  };
}
