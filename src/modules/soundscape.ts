// La atmósfera sonora de cada campeón, sintetizada en el navegador con Web
// Audio: no se descarga ningún archivo de ambiente. Lo que cambia de un
// campeón a otro (notas, niveles, tipo de evento) viene en su `SoundConfig`.
//
//   · Zumbido grave: varios osciladores apenas desafinados.
//   · Viento: ruido rosa por un filtro cuya frecuencia sube y baja lentamente.
//   · Eventos dispersos: espectros lejanos (Viego), campanillas (Zoe) o
//     chispazos (Zeri), más un zumbido eléctrico continuo en el caso de Zeri.
//   · Efectos sintetizados para la escena fijada.
//
// Las interacciones, en cambio, suenan con los efectos del propio juego: los
// de la interfaz del cliente, los del mapa de Runaterra y el del ascenso de
// cada rango. Son archivos pequeños que se descargan al encender el sonido.
//
// Todo pasa por una reverberación generada (ruido que decae) y un limitador.

import type { SoundConfig } from '../champions/types';
import { asset } from './dom';

export type Sfx =
  | 'hover'
  | 'click'
  | 'tab'
  | 'confirm'
  | 'next'
  | 'prev'
  | 'open'
  | 'close'
  | 'lock'
  | 'pin'
  | 'region'
  | 'zoom'
  | 'impact'
  | 'shatter'
  | 'swell';

/**
 * Efectos grabados (archivo en `audio/shared/`) y la ganancia que los deja a
 * un nivel parejo: los originales van desde un susurro hasta casi el tope.
 */
const SAMPLES: Partial<Record<Sfx, number>> = {
  hover: 2.4,
  click: 0.7,
  tab: 0.6,
  confirm: 0.6,
  next: 1.5,
  prev: 1.5,
  open: 0.55,
  close: 0.5,
  lock: 0.4,
  pin: 1.3,
  region: 0.8,
  zoom: 1.1,
};
const RANK_GAIN = 0.3;

interface ToneOptions {
  type?: OscillatorType;
  /** Frecuencia final: el tono se desliza hasta ella. */
  to?: number;
  attack?: number;
  decay: number;
  gain: number;
  delay?: number;
  /** Cuánto va a la reverberación (0 a 1). */
  wet?: number;
}

interface BurstOptions {
  from: number;
  to: number;
  q?: number;
  attack?: number;
  decay: number;
  gain: number;
  delay?: number;
  wet?: number;
}

/** Momento de la escena del corazón en que se parte (fracción del recorrido). */
const BREAK_POINT = 0.39;

export class Soundscape {
  private readonly ctx = new AudioContext();
  private readonly master = this.ctx.createGain();
  private readonly ambience = this.ctx.createGain();
  private readonly reverb = this.ctx.createGain();
  private readonly noise = this.pinkNoise(4);

  private readonly buffers = new Map<string, AudioBuffer>();
  private readonly loading = new Map<string, Promise<void>>();
  private rankSource?: AudioBufferSourceNode;

  private active = false;
  private ambient = true;
  private volume = 0.5;
  private spectreTimer = 0;
  private heartTimer = 0;
  private heartRate = 0; // 0 = sin latido
  private broken = false;

  constructor(private readonly config: SoundConfig) {
    const { ctx } = this;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -12;
    limiter.ratio.value = 10;
    this.master.gain.value = 0;
    this.master.connect(limiter).connect(ctx.destination);

    const convolver = ctx.createConvolver();
    convolver.buffer = this.impulse(4.5);
    this.reverb.connect(convolver).connect(this.master);

    this.ambience.connect(this.master);
    this.ambience.connect(this.reverb);

    this.drone();
    this.wind();
    if (config.hum) this.hum(config.hum);
    for (const name of Object.keys(SAMPLES)) void this.fetchSample(name);
  }

  /** Volumen general, de 0 a 1. */
  setVolume(value: number): void {
    this.volume = value;
    if (this.active) this.master.gain.setTargetAtTime(value * 0.9, this.ctx.currentTime, 0.05);
  }

  /** Enciende o apaga todo con un fundido; apagado, el motor de audio se suspende. */
  setOn(on: boolean): void {
    const { ctx, master } = this;
    this.active = on;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(on ? this.volume * 0.9 : 0, ctx.currentTime, on ? 0.9 : 0.12);
    clearTimeout(this.spectreTimer);
    if (on) {
      void ctx.resume();
      this.spectreTimer = window.setTimeout(this.spectre, 1800);
    } else {
      this.setHeartRate(0);
      this.rankSource?.stop();
      window.setTimeout(() => !this.active && void ctx.suspend(), 700);
    }
  }

  /** Retira o devuelve el ambiente (zumbido, viento y espectros); los efectos siguen. */
  setAmbience(enabled: boolean): void {
    const { ctx, ambience } = this;
    this.ambient = enabled;
    ambience.gain.cancelScheduledValues(ctx.currentTime);
    ambience.gain.setTargetAtTime(enabled ? 1 : 0, ctx.currentTime, 0.5);
    if (!enabled) this.setHeartRate(0);
  }

  /** Baja el ambiente un momento para que se oiga la voz. */
  duck(seconds: number): void {
    const { ctx, ambience } = this;
    if (!this.ambient) return;
    ambience.gain.cancelScheduledValues(ctx.currentTime);
    ambience.gain.setTargetAtTime(0.3, ctx.currentTime, 0.15);
    ambience.gain.setTargetAtTime(1, ctx.currentTime + seconds, 0.8);
  }

  /**
   * La escena fijada. Con `heart`, late cada vez más rápido y al partirse se
   * oye el quiebre; en todas, al llegar al punto de quiebre estalla.
   */
  scene(progress: number, heart: boolean): void {
    const whole = heart && progress > 0.02 && progress < BREAK_POINT;
    this.setHeartRate(whole ? 1150 - 520 * (progress / BREAK_POINT) : 0);
    if (progress >= BREAK_POINT && !this.broken && progress < 0.9) {
      this.play(heart ? 'shatter' : 'impact');
      this.play('swell');
    }
    this.broken = progress >= BREAK_POINT;
  }

  play(name: Sfx): void {
    if (!this.active) return;
    const gain = SAMPLES[name];
    if (gain !== undefined) {
      this.sample(name, gain);
      return;
    }
    switch (name) {
      case 'impact': // el punto de quiebre de la escena: golpe grave y onda que se aleja
        this.tone(130, { to: 34, decay: 0.9, gain: 0.8, wet: 0.4 });
        this.tone(260, { type: 'triangle', to: 70, decay: 0.45, gain: 0.22, wet: 0.4 });
        this.burst({ from: 2400, to: 180, q: 0.7, decay: 0.8, gain: 0.3, wet: 0.7 });
        break;
      case 'shatter': // el corazón se parte: cristales que caen
        this.burst({ from: 6000, to: 1800, q: 0.8, decay: 0.25, gain: 0.3, wet: 0.6 });
        for (let i = 0; i < 9; i++) {
          this.tone(1400 + Math.random() * 4200, {
            decay: 0.25 + Math.random() * 0.6,
            gain: 0.035,
            delay: Math.random() * 0.45,
            wet: 0.9,
          });
        }
        break;
      case 'swell': // la Ruina se desata
        this.burst({ from: 120, to: 1600, q: 0.6, attack: 1.6, decay: 2.4, gain: 0.3, wet: 0.8 });
        this.tone(55, { type: 'sawtooth', to: 110, attack: 1.4, decay: 2.6, gain: 0.07, wet: 0.6 });
        break;
    }
  }

  /** El sonido del ascenso a un rango. Se descarga la primera vez que hace falta. */
  rank(id: string): void {
    if (!this.active) return;
    const name = `rango-${id}`;
    const wanted = (this.rankWanted = name);
    void this.fetchSample(name).then(() => {
      // Si entretanto se eligió otro rango o se apagó el sonido, este ya no toca.
      if (!this.active || this.rankWanted !== wanted) return;
      this.rankSource?.stop();
      this.rankSource = this.sample(name, RANK_GAIN);
    });
  }
  private rankWanted = '';

  // ───── Efectos grabados ─────

  private fetchSample(name: string): Promise<void> {
    let job = this.loading.get(name);
    if (!job) {
      job = fetch(asset(`audio/shared/${name}.mp3`))
        .then((response) => response.arrayBuffer())
        .then((data) => this.ctx.decodeAudioData(data))
        .then((buffer) => void this.buffers.set(name, buffer))
        .catch(() => void this.loading.delete(name)); // sin red: se reintenta la próxima vez
      this.loading.set(name, job);
    }
    return job;
  }

  /** Reproduce un efecto ya descargado; si aún no llegó, no suena. */
  private sample(name: string, level: number): AudioBufferSourceNode | undefined {
    const buffer = this.buffers.get(name);
    if (!buffer) return undefined;
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    const gain = this.ctx.createGain();
    gain.gain.value = level;
    source.connect(gain).connect(this.master);
    source.start();
    return source;
  }

  // ───── Capas del ambiente ─────

  private drone(): void {
    const { ctx } = this;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    const out = ctx.createGain();
    out.gain.value = this.config.droneLevel;
    filter.connect(out).connect(this.ambience);

    for (const [frequency, type, level] of this.config.drone) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = frequency;
      const gain = ctx.createGain();
      gain.gain.value = level;
      osc.connect(gain).connect(filter);
      osc.start();
    }
    this.lfo(0.05, this.config.droneLevel / 3, out.gain);
    this.lfo(0.031, 160, filter.frequency);
  }

  private wind(): void {
    const { ctx } = this;
    const layer = (frequency: number, q: number, level: number, sweep: number, rate: number) => {
      const source = ctx.createBufferSource();
      source.buffer = this.noise;
      source.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = frequency;
      filter.Q.value = q;
      const gain = ctx.createGain();
      gain.gain.value = level;
      const pan = ctx.createStereoPanner();
      source.connect(filter).connect(gain).connect(pan).connect(this.ambience);
      source.start(0, Math.random() * 3);
      this.lfo(rate, sweep, filter.frequency);
      this.lfo(rate * 1.7, level * 0.55, gain.gain);
      this.lfo(rate * 0.6, 0.7, pan.pan);
    };
    layer(520, 0.7, this.config.windLevel, 300, 0.07); // cuerpo del viento
    layer(2300, 2.2, 0.07, 900, 0.045); // silbido lejano
  }

  /** Zumbido eléctrico continuo: una onda de sierra grave, filtrada y temblorosa. */
  private hum(frequency: number): void {
    const { ctx } = this;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 520;
    const out = ctx.createGain();
    out.gain.value = 0.022;
    filter.connect(out).connect(this.ambience);
    for (const multiple of [1, 2, 3]) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = frequency * multiple;
      const gain = ctx.createGain();
      gain.gain.value = 1 / multiple;
      osc.connect(gain).connect(filter);
      osc.start();
    }
    this.lfo(7.3, 0.006, out.gain);
  }

  /** Lo que suena de vez en cuando, según el campeón. */
  private spectre = (): void => {
    const { notes, every, event } = this.config;
    const note = notes[Math.floor(Math.random() * notes.length)];
    if (this.ambient) {
      if (event === 'spectre') {
        // Una nota larga y lejana: los espectros de las Islas.
        this.tone(note, { attack: 0.9, decay: 5.5, gain: 0.03, wet: 1 });
        if (Math.random() < 0.45) this.tone(note * 1.5, { attack: 1.4, decay: 4.5, gain: 0.014, delay: 0.5, wet: 1 });
      } else if (event === 'chime') {
        // Campanillas: una estrella que titila, a veces con su eco una quinta arriba.
        this.tone(note, { decay: 2.6, gain: 0.03, wet: 0.9 });
        this.tone(note * 2, { decay: 1.4, gain: 0.008, wet: 0.9 });
        if (Math.random() < 0.4) this.tone(note * 1.5, { decay: 2, gain: 0.016, delay: 0.18, wet: 0.9 });
      } else if (event === 'drop') {
        // Burbujas: notas cortas que suben de tono, sueltas o en racimo.
        const count = 1 + Math.floor(Math.random() * 3);
        for (let i = 0; i < count; i++) {
          const pitch = note * (1 + i * 0.12);
          this.tone(pitch, { to: pitch * 1.7, decay: 0.16, gain: 0.03, delay: i * 0.13 + Math.random() * 0.05, wet: 0.85 });
        }
      } else {
        // Chispazo: dos o tres chasquidos secos y agudos.
        const count = 2 + Math.floor(Math.random() * 2);
        for (let i = 0; i < count; i++) {
          this.burst({ from: note, to: note * 0.4, q: 2, decay: 0.05, gain: 0.07, delay: i * 0.07 + Math.random() * 0.03, wet: 0.35 });
        }
      }
    }
    this.spectreTimer = window.setTimeout(this.spectre, every[0] + Math.random() * (every[1] - every[0]));
  };

  private setHeartRate(ms: number): void {
    const wasBeating = this.heartRate > 0;
    this.heartRate = ms;
    if (ms > 0 && !wasBeating) this.heartbeat();
    if (ms === 0) clearTimeout(this.heartTimer);
  }

  private heartbeat = (): void => {
    if (!this.active || this.heartRate === 0) return;
    for (const [delay, level] of [[0, 1], [0.24, 0.7]]) {
      this.tone(74, { to: 38, decay: 0.2, gain: 0.55 * level, delay });
      this.tone(148, { type: 'triangle', to: 80, decay: 0.12, gain: 0.12 * level, delay }); // audible en parlantes chicos
    }
    this.heartTimer = window.setTimeout(this.heartbeat, this.heartRate);
  };

  // ───── Piezas básicas ─────

  /** Un tono con ataque y caída. */
  private tone(frequency: number, o: ToneOptions): void {
    const { ctx } = this;
    const start = ctx.currentTime + (o.delay ?? 0);
    const attack = o.attack ?? 0.008;
    const end = start + attack + o.decay;
    const osc = ctx.createOscillator();
    osc.type = o.type ?? 'sine';
    osc.frequency.setValueAtTime(frequency, start);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, end);
    this.envelope(osc, o.gain, start, attack, end, o.wet ?? 0);
    osc.start(start);
    osc.stop(end + 0.05);
  }

  /** Una ráfaga de ruido filtrado cuya frecuencia se desliza. */
  private burst(o: BurstOptions): void {
    const { ctx } = this;
    const start = ctx.currentTime + (o.delay ?? 0);
    const attack = o.attack ?? 0.005;
    const end = start + attack + o.decay;
    const source = ctx.createBufferSource();
    source.buffer = this.noise;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = o.q ?? 1;
    filter.frequency.setValueAtTime(o.from, start);
    filter.frequency.exponentialRampToValueAtTime(o.to, end);
    source.connect(filter);
    this.envelope(filter, o.gain, start, attack, end, o.wet ?? 0);
    source.start(start, Math.random() * 3);
    source.stop(end + 0.05);
  }

  private envelope(node: AudioNode, level: number, start: number, attack: number, end: number, wet: number): void {
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(level, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    node.connect(gain);
    gain.connect(this.master);
    if (wet > 0) {
      const send = this.ctx.createGain();
      send.gain.value = wet;
      gain.connect(send).connect(this.reverb);
    }
  }

  /** Oscilador lentísimo que mueve un parámetro alrededor de su valor. */
  private lfo(rate: number, depth: number, target: AudioParam): void {
    const osc = this.ctx.createOscillator();
    osc.frequency.value = rate;
    const gain = this.ctx.createGain();
    gain.gain.value = depth;
    osc.connect(gain).connect(target);
    osc.start();
  }

  /** Ruido rosa (método de Paul Kellet): más grave y suave que el blanco. */
  private pinkNoise(seconds: number): AudioBuffer {
    const { sampleRate } = this.ctx;
    const buffer = this.ctx.createBuffer(1, sampleRate * seconds, sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.22;
    }
    return buffer;
  }

  /** Respuesta al impulso de una sala grande: ruido estéreo que se apaga. */
  private impulse(seconds: number): AudioBuffer {
    const { sampleRate } = this.ctx;
    const length = sampleRate * seconds;
    const buffer = this.ctx.createBuffer(2, length, sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3.2 * 0.5;
      }
    }
    return buffer;
  }
}
