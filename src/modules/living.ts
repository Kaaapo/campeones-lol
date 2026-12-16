// Aspectos en movimiento. Encima del splash estático se pone una versión viva:
//
//   · Si el aspecto tiene splash animado oficial, se reproduce ese video.
//   · Si no, un sombreador WebGL le da vida a la ilustración: la cámara respira
//     y sigue al cursor, las zonas de «energía» (lo brillante y saturado: magia,
//     fuego, filos) ondulan y laten, y flotan brasas del color del aspecto.
//
// El rostro y las zonas oscuras casi no se deforman: la ondulación se multiplica
// por una máscara calculada a partir del brillo y la saturación de cada píxel.
import { champion } from '../champions';
import type { Skin } from '../champions/types';
import { asset } from './dom';

const VERTEX = /* glsl */ `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAGMENT = /* glsl */ `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform sampler2D uTex;
uniform vec2 uRes;    // tamaño del lienzo
uniform vec2 uImg;    // tamaño de la ilustración
uniform vec2 uMouse;  // cursor, 0..1 desde arriba a la izquierda
uniform float uTime;
uniform vec3 uAccent;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(13.1, 7.7);
    a *= 0.5;
  }
  return v;
}

// Igual que object-fit: cover con object-position: 50% 28%.
vec2 cover(vec2 uv) {
  float view = uRes.x / uRes.y;
  float image = uImg.x / uImg.y;
  vec2 scale = view > image ? vec2(1.0, image / view) : vec2(view / image, 1.0);
  return uv * scale + (1.0 - scale) * vec2(0.5, 0.28);
}

float embers(vec2 uv, float t) {
  float glow = 0.0;
  for (int i = 0; i < 2; i++) {
    float layer = float(i);
    vec2 g = vec2(uv.x * uRes.x / uRes.y, uv.y) * (7.0 + layer * 6.0);
    g.y += t * (0.45 + layer * 0.3);
    vec2 id = floor(g);
    float h = hash(id + layer * 17.0);
    if (h > 0.84) {
      vec2 drift = vec2(sin(t * 1.1 + h * 40.0), cos(t * 0.8 + h * 20.0)) * 0.25;
      float d = length(fract(g) - 0.5 - drift);
      glow += smoothstep(0.07, 0.0, d) * (0.45 + 0.55 * sin(t * 2.6 + h * 60.0));
    }
  }
  return glow;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  uv.y = 1.0 - uv.y;
  float t = uTime;

  // Cámara: respira y se desplaza apenas en contra del cursor.
  float zoom = 1.05 + 0.012 * sin(t * 0.35);
  vec2 p = (uv - 0.5) / zoom + 0.5 - (uMouse - 0.5) * 0.014;
  vec2 base = cover(p);
  vec3 still = texture2D(uTex, base).rgb;

  // Energía: cuánto brilla y cuán saturado es el píxel.
  float high = max(still.r, max(still.g, still.b));
  float low = min(still.r, min(still.g, still.b));
  float energy = smoothstep(0.16, 0.6, (high - low) * high * 1.7);

  // Ondulación: fuerte donde hay energía, casi nula en el resto.
  vec2 flow = vec2(
    fbm(p * 3.2 + vec2(0.0, t * 0.22)),
    fbm(p * 3.2 + vec2(4.7, -t * 0.19))
  ) - 0.5;
  vec3 color = texture2D(uTex, base + flow * (0.0035 + 0.024 * energy)).rgb;

  // Las zonas de energía laten, cada una a su ritmo.
  float pulse = 0.5 + 0.5 * sin(t * 1.4 + fbm(p * 2.0) * 6.2832);
  color += color * energy * pulse * 0.38;

  // Brasas del color del aspecto.
  color += uAccent * embers(uv, t) * 0.85;

  // El cursor ilumina lo que tiene cerca.
  float d = length((uv - uMouse) * vec2(uRes.x / uRes.y, 1.0));
  color += color * 0.2 * smoothstep(0.42, 0.0, d);

  // Viñeta que respira.
  color *= 1.0 - 0.28 * smoothstep(0.5, 1.05, length(uv - 0.5) * (1.3 + 0.06 * sin(t * 0.5)));

  gl_FragColor = vec4(color, 1.0);
}`;

export interface LivingSplash {
  /** Da vida al aspecto que acaba de quedar a la vista. */
  show(skin: Skin, image: HTMLImageElement): void;
  /** Vuelve al splash estático (antes de cambiar de aspecto). */
  hide(): void;
}

const hexToRgb = (hex: string): [number, number, number] => {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
};

export function createLivingSplash(view: HTMLElement): LivingSplash {
  const canvas = document.createElement('canvas');
  const video = document.createElement('video');
  canvas.className = video.className = 'skins__live';
  canvas.setAttribute('aria-hidden', 'true');
  video.setAttribute('aria-hidden', 'true');
  video.muted = video.loop = video.playsInline = true;
  video.preload = 'none';
  view.append(canvas, video);

  const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  let visible = false;
  let mode: 'none' | 'shader' | 'video' = 'none';
  let frame = 0;
  let token = 0; // invalida las cargas que quedaron pendientes al cambiar de aspecto

  // ───── WebGL: se prepara la primera vez que hace falta ─────
  let gl: WebGLRenderingContext | null = null;
  let ready = false;
  let uniforms: Record<string, WebGLUniformLocation | null> = {};
  let pending: (() => void) | undefined;

  const setup = () => {
    gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;
    const context = gl;
    const parallel = context.getExtension('KHR_parallel_shader_compile');
    const program = context.createProgram()!;
    for (const [type, source] of [
      [context.VERTEX_SHADER, VERTEX],
      [context.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = context.createShader(type)!;
      context.shaderSource(shader, source);
      context.compileShader(shader);
      context.attachShader(program, shader);
    }
    context.linkProgram(program);

    const finish = () => {
      if (!context.getProgramParameter(program, context.LINK_STATUS)) {
        console.warn(context.getProgramInfoLog(program));
        return;
      }
      context.useProgram(program);
      context.bindBuffer(context.ARRAY_BUFFER, context.createBuffer());
      context.bufferData(context.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), context.STATIC_DRAW);
      const aPos = context.getAttribLocation(program, 'aPos');
      context.enableVertexAttribArray(aPos);
      context.vertexAttribPointer(aPos, 2, context.FLOAT, false, 0, 0);
      for (const name of ['uRes', 'uImg', 'uMouse', 'uTime', 'uAccent']) {
        uniforms[name] = context.getUniformLocation(program, name);
      }
      // La ilustración no es potencia de dos: sin mipmaps y sin repetir.
      context.bindTexture(context.TEXTURE_2D, context.createTexture());
      context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MIN_FILTER, context.LINEAR);
      context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MAG_FILTER, context.LINEAR);
      context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_S, context.CLAMP_TO_EDGE);
      context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_T, context.CLAMP_TO_EDGE);
      ready = true;
      pending?.();
    };

    // Como la niebla de la portada: se compila en segundo plano, sin bloquear.
    if (!parallel) return finish();
    const poll = () => {
      if (context.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) finish();
      else requestAnimationFrame(poll);
    };
    requestAnimationFrame(poll);
  };

  const resize = () => {
    if (!gl) return;
    const scale = Math.min(devicePixelRatio, 1.5, 1280 / view.clientWidth);
    const width = Math.round(view.clientWidth * scale);
    const height = Math.round(view.clientHeight * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    gl.uniform2f(uniforms.uRes, width, height);
  };

  const loop = (ms: number) => {
    if (!gl) return;
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    gl.uniform1f(uniforms.uTime, ms / 1000);
    gl.uniform2f(uniforms.uMouse, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frame = requestAnimationFrame(loop);
  };

  /** Arranca o detiene lo que esté activo según si se ve en pantalla. */
  const sync = () => {
    cancelAnimationFrame(frame);
    const running = visible && !document.hidden;
    if (mode === 'shader' && ready && running) frame = requestAnimationFrame(loop);
    if (mode === 'video') {
      if (running) void video.play().catch(() => {});
      else video.pause();
    }
  };

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(view);
  document.addEventListener('visibilitychange', sync);
  new ResizeObserver(() => ready && resize()).observe(view);
  video.addEventListener('playing', () => mode === 'video' && video.classList.add('is-on'));

  view.addEventListener(
    'pointermove',
    (event) => {
      const rect = view.getBoundingClientRect();
      mouse.tx = (event.clientX - rect.left) / rect.width;
      mouse.ty = (event.clientY - rect.top) / rect.height;
    },
    { passive: true },
  );
  view.addEventListener('pointerleave', () => {
    mouse.tx = mouse.ty = 0.5;
  });

  const paint = (skin: Skin, image: HTMLImageElement, id: number) => {
    if (!gl || id !== token) return;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.uniform2f(uniforms.uImg, image.naturalWidth, image.naturalHeight);
    gl.uniform3f(uniforms.uAccent, ...hexToRgb(skin.accent));
    resize();
    mode = 'shader';
    canvas.classList.add('is-on');
    sync();
  };

  return {
    show(skin, image) {
      const id = ++token;
      if (skin.animated) {
        mode = 'video';
        video.src = asset(`video/${champion.id}/skin-${skin.id}.mp4`);
        sync();
        return;
      }
      if (!gl) setup();
      if (!gl) return; // sin WebGL queda el splash estático
      const start = () => {
        if (image.complete && image.naturalWidth) paint(skin, image, id);
        else image.addEventListener('load', () => paint(skin, image, id), { once: true });
      };
      if (ready) start();
      else pending = start;
    },

    hide() {
      token++;
      pending = undefined;
      mode = 'none';
      canvas.classList.remove('is-on');
      video.classList.remove('is-on');
      video.pause();
      cancelAnimationFrame(frame);
    },
  };
}
