// La niebla de la portada (la Niebla Negra de Viego, el cielo de Zoe, la
// electricidad de Zeri; solo cambian los colores): un sombreador de fragmentos (WebGL puro, sin
// librerías) que dibuja ruido fractal deformado subiendo desde el suelo, con
// brasas espectrales que flotan hacia arriba.
//
// Rendimiento:
//  · Se pinta a media resolución (la niebla es difusa, no se nota).
//  · El sombreador se compila en segundo plano (KHR_parallel_shader_compile):
//    enlazarlo de forma síncrona bloquea el hilo principal ~100 ms o más.
//  · El bucle se detiene cuando la portada sale de pantalla o la pestaña se oculta.

import { champion } from '../champions';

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

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uDeep;    // color de la niebla en sus zonas densas
uniform vec3 uBright;  // color de sus crestas
uniform vec3 uSpark;   // color de las brasas
uniform float uSparks; // umbral: cuanto más bajo, más brasas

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
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(13.1, 7.7);
    a *= 0.5;
  }
  return v;
}

// Brasas espectrales: en una rejilla que sube, unas pocas celdas llevan una chispa que titila.
float embers(vec2 uv, float t) {
  float glow = 0.0;
  for (int i = 0; i < 2; i++) {
    float layer = float(i);
    vec2 g = vec2(uv.x * uRes.x / uRes.y, uv.y) * (8.0 + layer * 6.0);
    g.y -= t * (0.5 + layer * 0.35);
    vec2 id = floor(g);
    float h = hash(id + layer * 17.0);
    if (h > uSparks) {
      vec2 drift = vec2(sin(t * 1.1 + h * 40.0), cos(t * 0.8 + h * 20.0)) * 0.25;
      float d = length(fract(g) - 0.5 - drift);
      glow += smoothstep(0.075, 0.0, d) * (0.45 + 0.55 * sin(t * 2.6 + h * 60.0));
    }
  }
  return glow;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = vec2(uv.x * uRes.x / uRes.y, uv.y) * 2.4;
  float t = uTime * 0.05;

  // Deformación de dominio: el ruido se empuja a sí mismo y parece humo.
  vec2 q = vec2(
    fbm(p + vec2(t, -t * 1.7)),
    fbm(p + vec2(5.2, 1.3) - vec2(t * 0.8, t * 1.3))
  );
  float n = fbm(p + 1.9 * q + vec2(0.0, -t * 2.2));

  float low = 1.0 - uv.y;                                  // más densa cerca del suelo
  float density = smoothstep(0.34, 0.95, n + low * 0.5) * mix(0.18, 1.0, low * low);
  density *= smoothstep(0.0, 0.14, uv.y);                  // se funde con la sección siguiente

  // El cursor aparta un poco la niebla.
  vec2 m = (uv - uMouse) * vec2(uRes.x / uRes.y, 1.0);
  density *= 1.0 - 0.55 * smoothstep(0.34, 0.0, length(m));

  vec3 deep = uDeep;
  vec3 bright = uBright;
  vec3 color = mix(deep, bright, smoothstep(0.25, 0.95, n) * (0.35 + 0.65 * q.x));

  float alpha = density * 0.62;
  float spark = embers(uv, uTime) * smoothstep(0.95, 0.25, uv.y) * smoothstep(0.0, 0.1, uv.y);
  gl_FragColor = vec4(color * alpha + uSpark * spark, min(1.0, alpha + spark * 0.8));
}`;

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader); // no se consulta el estado aquí: eso obligaría a esperar
  return shader;
}

export function initMist(canvas: HTMLCanvasElement, animate: boolean): void {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return; // sin WebGL la portada simplemente no tiene niebla

  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);

  const ready = () => {
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn(gl.getProgramInfoLog(program), gl.getShaderInfoLog(fragment));
      return;
    }
    start(gl, program, canvas, animate);
    canvas.classList.add('is-ready');
  };

  if (!parallel) return ready();
  // Se pregunta una vez por fotograma si la GPU ya terminó, sin bloquear.
  const poll = () => {
    if (gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) ready();
    else requestAnimationFrame(poll);
  };
  requestAnimationFrame(poll);
}

function start(gl: WebGLRenderingContext, program: WebGLProgram, canvas: HTMLCanvasElement, animate: boolean): void {
  gl.useProgram(program);

  // Un solo triángulo que cubre toda la pantalla.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, 'uRes');
  const uTime = gl.getUniformLocation(program, 'uTime');
  const uMouse = gl.getUniformLocation(program, 'uMouse');

  // Los colores son los del campeón de esta página.
  const { deep, bright, spark, sparks } = champion.mist;
  gl.uniform3f(gl.getUniformLocation(program, 'uDeep'), ...deep);
  gl.uniform3f(gl.getUniformLocation(program, 'uBright'), ...bright);
  gl.uniform3f(gl.getUniformLocation(program, 'uSpark'), ...spark);
  gl.uniform1f(gl.getUniformLocation(program, 'uSparks'), sparks);

  const SCALE = 0.5; // media resolución
  const mouse = { x: 0.5, y: -1, tx: 0.5, ty: -1 };
  let visible = true;
  let frame = 0;

  const resize = () => {
    const w = Math.max(1, Math.round(canvas.clientWidth * SCALE));
    const h = Math.max(1, Math.round(canvas.clientHeight * SCALE));
    if (canvas.width === w && canvas.height === h) return;
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
    if (!animate) draw(0);
  };

  const draw = (ms: number) => {
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;
    gl.uniform1f(uTime, ms / 1000 + 40);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const loop = (ms: number) => {
    draw(ms);
    frame = requestAnimationFrame(loop);
  };

  const sync = () => {
    cancelAnimationFrame(frame);
    if (animate && visible && !document.hidden) frame = requestAnimationFrame(loop);
  };

  new ResizeObserver(resize).observe(canvas);
  resize();

  if (!animate) {
    draw(0);
    return;
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  document.addEventListener('visibilitychange', sync);

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener(
      'pointermove',
      (event) => {
        if (!visible) return;
        const rect = canvas.getBoundingClientRect();
        mouse.tx = (event.clientX - rect.left) / rect.width;
        mouse.ty = 1 - (event.clientY - rect.top) / rect.height;
      },
      { passive: true },
    );
  }

  sync();
}
