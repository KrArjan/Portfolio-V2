// Procedural sound engine — every sound on the site is synthesised live
// with the Web Audio API. No audio files, nothing to download.

type Listener = (on: boolean) => void;

class SfxEngine {
  ctx: AudioContext | null = null;
  master: GainNode | null = null;
  analyser: AnalyserNode | null = null;
  noise: AudioBuffer | null = null;
  // sound is ON by default; browsers only let audio start after the first click/tap/key,
  // so the engine waits for that gesture (unlock) and then plays.
  enabled = true;
  unlocked = false;
  private listeners = new Set<Listener>();
  private lastHover = 0;

  init() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.55;
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -12;
      comp.ratio.value = 3;
      comp.attack.value = 0.005;
      comp.release.value = 0.12;
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.master.connect(comp);
      comp.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      const len = this.ctx.sampleRate * 1.5;
      this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
  }

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  /** read a saved "off" preference (call once on the client) */
  loadPref() {
    try {
      if (localStorage.getItem("sfx") === "0") this.enabled = false;
    } catch {}
    this.listeners.forEach((l) => l(this.enabled));
  }

  /** first user gesture: create/resume the audio context */
  unlock() {
    // the browser can suspend/interrupt audio later (device change, tab sleep): wake it on any gesture
    if (this.ctx && this.ctx.state !== "running") this.ctx.resume().catch(() => {});
    if (this.unlocked) return;
    this.init();
    this.unlocked = true;
    if (this.enabled) this.startAir();
    this.listeners.forEach((l) => l(this.enabled));
  }

  setEnabled(on: boolean) {
    if (on) {
      this.init();
      this.unlocked = true;
    }
    this.enabled = on;
    // mute instantly, including anything still ringing out
    if (this.master) this.glide(this.master.gain, on ? 0.55 : 0, 0.02);
    if (on) this.startAir();
    else {
      this.stopAir();
      this.warpStop();
    }
    try {
      localStorage.setItem("sfx", on ? "1" : "0");
    } catch {}
    this.listeners.forEach((l) => l(on));
  }

  toggle() {
    this.setEnabled(!this.enabled);
    if (this.enabled) this.click();
  }

  private ready() {
    return this.enabled && !!this.ctx && !!this.master && this.ctx.state === "running";
  }

  private tone(
    freq: number,
    {
      type = "sine" as OscillatorType,
      dur = 0.12,
      vol = 0.2,
      attack = 0.004,
      slideTo = 0,
      delay = 0,
      detune = 0,
    } = {}
  ) {
    if (!this.ready()) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.detune.value = detune;
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(this.master!);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  private noiseBurst({
    dur = 0.4,
    vol = 0.25,
    from = 400,
    to = 4000,
    q = 1.2,
    type = "bandpass" as BiquadFilterType,
    delay = 0,
  } = {}) {
    if (!this.ready() || !this.noise) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this.master!);
    src.start(t, Math.random() * 0.5);
    src.stop(t + dur + 0.05);
  }

  // ── public palette ─────────────────────────────────────────
  hover() {
    const now = performance.now();
    if (now - this.lastHover < 45) return;
    this.lastHover = now;
    this.tone(2400 + Math.random() * 400, { type: "sine", dur: 0.035, vol: 0.05 });
  }

  click() {
    this.tone(880, { type: "triangle", dur: 0.06, vol: 0.18, slideTo: 440 });
    this.tone(1760, { type: "sine", dur: 0.04, vol: 0.06, delay: 0.01 });
  }

  tick() {
    this.tone(1200 + Math.random() * 300, { type: "square", dur: 0.018, vol: 0.025 });
  }

  /** mechanical-keyboard keystroke: bright click + low body. kind tweaks the feel */
  type(kind: "key" | "space" | "back" | "enter" = "key") {
    if (!this.ready()) return;
    const j = Math.random();
    if (kind === "enter") {
      this.noiseBurst({ dur: 0.06, vol: 0.12, from: 3500, to: 900 });
      this.tone(140, { type: "sine", dur: 0.12, vol: 0.18, slideTo: 80 });
      this.tone(880, { type: "triangle", dur: 0.12, vol: 0.04, delay: 0.03 });
      return;
    }
    const body = kind === "space" ? 120 : kind === "back" ? 260 : 190 + j * 60;
    this.noiseBurst({ dur: 0.025, vol: kind === "space" ? 0.07 : 0.09, from: 4200 + j * 1800, to: 2400 });
    this.tone(body, { type: "sine", dur: kind === "space" ? 0.07 : 0.045, vol: 0.12, slideTo: body * 0.7 });
    if (kind === "back") this.tone(520, { type: "triangle", dur: 0.03, vol: 0.03, slideTo: 380 });
  }

  /** lighter tick for text that types itself out (decode effects) */
  keyTick() {
    if (!this.ready()) return;
    this.noiseBurst({ dur: 0.018, vol: 0.035, from: 5000 + Math.random() * 2000, to: 3000 });
    this.tone(1400 + Math.random() * 900, { type: "square", dur: 0.01, vol: 0.012 });
  }

  whooshIn() {
    this.noiseBurst({ dur: 0.55, vol: 0.32, from: 200, to: 6000 });
    this.tone(90, { type: "sine", dur: 0.5, vol: 0.25, slideTo: 45 });
  }

  whooshOut() {
    this.noiseBurst({ dur: 0.5, vol: 0.22, from: 5000, to: 300 });
    this.tone(1320, { type: "sine", dur: 0.25, vol: 0.06, delay: 0.05 });
  }

  glitch() {
    for (let i = 0; i < 5; i++)
      this.tone(200 + Math.random() * 3000, {
        type: "square",
        dur: 0.025,
        vol: 0.04,
        delay: i * 0.03,
      });
  }

  grab() {
    this.tone(320, { type: "triangle", dur: 0.09, vol: 0.18, slideTo: 520 });
    this.noiseBurst({ dur: 0.12, vol: 0.08, from: 2000, to: 6000, type: "highpass" });
  }

  release() {
    this.tone(520, { type: "triangle", dur: 0.18, vol: 0.14, slideTo: 180 });
  }

  clink(strength = 1) {
    const v = Math.min(0.12, 0.03 * strength);
    this.tone(3100 + Math.random() * 400, { type: "sine", dur: 0.09, vol: v });
    this.tone(4700 + Math.random() * 300, { type: "sine", dur: 0.06, vol: v * 0.5 });
  }

  // musical note on a pentatonic scale — used by the stack "keyboard"
  /** stack pads: a warm electric-piano note. i = scale step, vel 0..1, pan -1..1 */
  pad(i: number, vel = 0.6, pan = 0, delay = 0) {
    if (!this.ready()) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime + delay;
    const f = 98 * Math.pow(2, (Math.floor(i / 5) * 12 + [0, 3, 5, 7, 10][i % 5]) / 12);
    const end = t + 1.5;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(0.2 * vel, t + 0.006);
    out.gain.exponentialRampToValueAtTime(0.0001, end);
    // the modulator's quick decay gives the struck "tine", then leaves a round tone
    const car = ctx.createOscillator();
    car.frequency.value = f;
    const mod = ctx.createOscillator();
    mod.frequency.value = f * 2;
    const depth = ctx.createGain();
    depth.gain.setValueAtTime(f * (0.5 + vel * 1.6), t);
    depth.gain.exponentialRampToValueAtTime(f * 0.05, t + 0.35);
    mod.connect(depth);
    depth.connect(car.frequency);
    car.connect(out);
    const p = ctx.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, pan));
    out.connect(p);
    p.connect(this.master!);
    const send = ctx.createGain();
    send.gain.value = 0.5;
    p.connect(send);
    send.connect(this.room());
    car.start(t);
    mod.start(t);
    car.stop(end);
    mod.stop(end);
    car.onended = () => send.disconnect();
  }

  /** soft low knock under a pressed pad */
  thump() {
    this.tone(92, { type: "sine", dur: 0.16, vol: 0.3, slideTo: 46 });
    this.noiseBurst({ dur: 0.05, vol: 0.05, from: 900, to: 300 });
  }

  /** the pads arriving: a quiet rolled chord over a low swell */
  padsIn() {
    [0, 2, 3, 5, 7, 10].forEach((n, k) => this.pad(n, 0.32, (k / 5 - 0.5) * 1.2, 0.1 + k * 0.11));
    this.noiseBurst({ dur: 0.9, vol: 0.05, from: 180, to: 1400 });
  }

  boot() {
    if (!this.ready()) return;
    [0, 4, 7, 12, 16].forEach((s, i) =>
      this.tone(220 * Math.pow(2, s / 12), {
        type: "triangle",
        dur: 1.4 - i * 0.15,
        vol: 0.11,
        delay: i * 0.07,
      })
    );
    this.noiseBurst({ dur: 1.1, vol: 0.18, from: 150, to: 7000 });
    this.tone(55, { type: "sine", dur: 1.6, vol: 0.35, slideTo: 40 });
  }

  success() {
    [0, 7, 12].forEach((s, i) =>
      this.tone(440 * Math.pow(2, s / 12), { type: "triangle", dur: 0.4, vol: 0.12, delay: i * 0.08 })
    );
  }

  // ── scroll "air": filtered wind whose loudness + brightness follow scroll speed.
  //    Silent when you're still — no meditative drone.
  private airNodes: { gain: GainNode; filter: BiquadFilterNode; src: AudioBufferSourceNode } | null = null;
  private startAir() {
    if (!this.ctx || !this.master || !this.noise || this.airNodes) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 600;
    filter.Q.value = 0.8;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start();
    this.airNodes = { gain, filter, src };
    // build the zoom's reverb now, in a quiet moment, so the dive itself never hitches
    setTimeout(() => this.room(), 400);
  }
  private stopAir() {
    if (!this.airNodes || !this.ctx) return;
    const { gain, src } = this.airNodes;
    gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
    setTimeout(() => src.stop(), 300);
    this.airNodes = null;
  }
  /** glide a param toward v, replacing any pending automation instead of piling it up */
  private glide(p: AudioParam, v: number, tc: number) {
    const t = this.ctx!.currentTime;
    p.cancelScheduledValues(t);
    p.setTargetAtTime(v, t, tc);
  }

  /** call every scroll frame with |velocity| in px/frame (throttled internally) */
  private airK = -1;
  private airAt = 0;
  air(speed: number) {
    if (!this.ready() || !this.airNodes) return;
    const k = Math.round(Math.min(1, speed / 60) * 20) / 20;
    const now = performance.now();
    if (k === this.airK || now - this.airAt < 40) return;
    this.airK = k;
    this.airAt = now;
    this.glide(this.airNodes.gain.gain, k * k * 0.12, 0.08);
    this.glide(this.airNodes.filter.frequency, 500 + k * 3200, 0.1);
  }

  // ── the dive: a trailer-style build for the zoom-through ──
  //    Low drone + breath swell with progress, a pulse underneath accelerates,
  //    everything cuts to silence just before landing, then impact().
  private warpNodes: {
    voices: OscillatorNode[];
    lfo: OscillatorNode;
    air: AudioBufferSourceNode;
    lp: BiquadFilterNode;
    bp: BiquadFilterNode;
    airGain: GainNode;
    out: GainNode;
  } | null = null;
  warpStart() {
    if (!this.ready() || !this.noise || this.warpNodes) return;
    const ctx = this.ctx!;
    const out = ctx.createGain();
    out.gain.value = 0;
    out.connect(this.master!);
    out.connect(this.room());

    // pulse: tremolo around 0.6, its rate climbs with progress
    const pulse = ctx.createGain();
    pulse.gain.value = 0.6;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 3;
    const depth = ctx.createGain();
    depth.gain.value = 0.4;
    lfo.connect(depth);
    depth.connect(pulse.gain);
    pulse.connect(out);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 110;
    lp.Q.value = 0.9;
    lp.connect(pulse);
    // D1 sub, two slowly beating D2 saws, and the fifth (A2)
    const voices = (
      [
        [36.71, "sine", 0, 0.9],
        [73.42, "sawtooth", -9, 0.34],
        [73.42, "sawtooth", 9, 0.34],
        [110, "sawtooth", 4, 0.18],
      ] as [number, OscillatorType, number, number][]
    ).map(([hz, type, cents, vol]) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = hz;
      o.detune.value = cents;
      const g = ctx.createGain();
      g.gain.value = vol;
      o.connect(g);
      g.connect(lp);
      o.start();
      return o;
    });

    // dark breath of air, not a hiss
    const air = ctx.createBufferSource();
    air.buffer = this.noise;
    air.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 160;
    bp.Q.value = 0.7;
    const airGain = ctx.createGain();
    airGain.gain.value = 0;
    air.connect(bp);
    bp.connect(airGain);
    airGain.connect(out);

    lfo.start();
    air.start();
    this.warpNodes = { voices, lfo, air, lp, bp, airGain, out };
  }
  private warpP = -1;
  private warpIdle = 0;
  /** p = progress 0..1, speed = scroll velocity px/s. Silent when not moving, so it can't get "stuck". */
  warpSet(p: number, speed = 1000) {
    if (!this.warpNodes || !this.ctx) return;
    const q = Math.round(p * 100) / 100;
    const { voices, lfo, lp, bp, airGain, out } = this.warpNodes;
    if (q !== this.warpP) {
      this.warpP = q;
      this.glide(lp.frequency, 110 + q * q * 900, 0.05);
      this.glide(bp.frequency, 160 + q * q * 1100, 0.05);
      this.glide(airGain.gain, q * q * 0.5, 0.05);
      this.glide(lfo.frequency, 3 + q * 11, 0.05);
      // the whole chord leans up by under a tone: tension without a cartoon riser
      voices.forEach((o, i) => this.glide(o.detune, [0, -9, 9, 4][i] + q * 160, 0.08));
    }
    // the held breath: cut to near silence right before landing
    const hush = q > 0.93;
    const motion = Math.min(1, speed / 700);
    this.glide(out.gain, q < 0.01 || hush ? 0 : (0.12 + q * 0.3) * motion, hush ? 0.02 : 0.06);
    // no update for a moment = scrolling stopped → fade out
    clearTimeout(this.warpIdle);
    this.warpIdle = window.setTimeout(() => {
      if (this.warpNodes) this.glide(this.warpNodes.out.gain, 0, 0.1);
    }, 120);
  }
  warpStop(burst = false) {
    if (!this.warpNodes || !this.ctx) return;
    const { voices, lfo, air, out } = this.warpNodes;
    this.glide(out.gain, 0, 0.05);
    setTimeout(() => {
      [...voices, lfo, air].forEach((n) => n.stop());
      out.disconnect();
    }, 400);
    this.warpNodes = null;
    this.warpP = -1;
    clearTimeout(this.warpIdle);
    if (burst) this.impact();
  }

  // a large dark hall, synthesised: decaying noise that loses its highs as it fades
  private hall: ConvolverNode | null = null;
  private room() {
    if (this.hall) return this.hall;
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * 2.6);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      let y = 0;
      for (let i = 0; i < len; i++) {
        const k = i / len;
        y += (Math.random() * 2 - 1 - y) * (0.35 * (1 - k) + 0.03);
        d[i] = y * Math.pow(1 - k, 3);
      }
    }
    const hall = ctx.createConvolver();
    hall.buffer = ir;
    const wet = ctx.createGain();
    wet.gain.value = 0.5;
    hall.connect(wet);
    wet.connect(this.master!);
    return (this.hall = hall);
  }

  /** the landing: sub drop, short thud and a low brass-like chord, ringing out in the hall */
  impact() {
    if (!this.ready() || !this.noise) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const bus = ctx.createGain();
    bus.connect(this.master!);
    bus.connect(this.room());

    // sub drop: felt on headphones and speakers
    const sub = ctx.createOscillator();
    sub.frequency.setValueAtTime(105, t);
    sub.frequency.exponentialRampToValueAtTime(34, t + 0.45);
    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.0001, t);
    subGain.gain.exponentialRampToValueAtTime(0.75, t + 0.008);
    subGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.7);
    sub.connect(subGain);
    subGain.connect(bus);
    sub.start(t);
    sub.stop(t + 1.8);

    // thud: the body of the hit
    const thud = ctx.createBufferSource();
    thud.buffer = this.noise;
    const tf = ctx.createBiquadFilter();
    tf.type = "lowpass";
    tf.frequency.setValueAtTime(900, t);
    tf.frequency.exponentialRampToValueAtTime(70, t + 0.2);
    const tg = ctx.createGain();
    tg.gain.setValueAtTime(0.7, t);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    thud.connect(tf);
    tf.connect(tg);
    tg.connect(bus);
    thud.start(t, Math.random());
    thud.stop(t + 0.3);

    // low chord (D2 A2 D3), bright on the attack then closing down.
    // Carries the weight on laptop and phone speakers that can't play the sub.
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 0.8;
    lp.frequency.setValueAtTime(180, t);
    lp.frequency.exponentialRampToValueAtTime(1300, t + 0.07);
    lp.frequency.exponentialRampToValueAtTime(130, t + 1.9);
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.0001, t);
    cg.gain.exponentialRampToValueAtTime(0.13, t + 0.04);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);
    lp.connect(cg);
    cg.connect(bus);
    for (const [hz, cents] of [[73.42, -11], [73.42, 11], [110, -6], [110, 7], [146.83, 3]]) {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = hz;
      o.detune.value = cents;
      o.connect(lp);
      o.start(t);
      o.stop(t + 2.2);
    }
    setTimeout(() => bus.disconnect(), 2600);
  }

  /** soft airy swoosh for scroll reveals (throttled) */
  private lastReveal = 0;
  reveal(pan = 0) {
    const now = performance.now();
    if (now - this.lastReveal < 140 || !this.ready()) return;
    this.lastReveal = now;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.Q.value = 2.5;
    f.frequency.setValueAtTime(900, t);
    f.frequency.exponentialRampToValueAtTime(3400, t + 0.28);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    src.connect(f);
    f.connect(g);
    g.connect(p);
    p.connect(this.master!);
    src.start(t, Math.random());
    src.stop(t + 0.4);
    this.tone(520 + Math.random() * 200, { type: "sine", dur: 0.18, vol: 0.03, delay: 0.05 });
  }

  /** navbar bar ⇄ capsule morph */
  morph(compact: boolean) {
    if (compact) {
      this.tone(420, { type: "triangle", dur: 0.22, vol: 0.07, slideTo: 880 });
      this.noiseBurst({ dur: 0.25, vol: 0.05, from: 1500, to: 5000 });
    } else {
      this.tone(880, { type: "triangle", dur: 0.22, vol: 0.06, slideTo: 420 });
    }
  }

  /** mobile menu / terminal open-close */
  menu(open: boolean) {
    if (open) {
      [0, 7, 12].forEach((s, i) => this.tone(330 * Math.pow(2, s / 12), { type: "sine", dur: 0.18, vol: 0.06, delay: i * 0.04 }));
      this.noiseBurst({ dur: 0.35, vol: 0.1, from: 400, to: 4000 });
    } else {
      [12, 7, 0].forEach((s, i) => this.tone(330 * Math.pow(2, s / 12), { type: "sine", dur: 0.15, vol: 0.05, delay: i * 0.035 }));
    }
  }

  /** loader tile flicker */
  blip() {
    this.tone(1800 + Math.random() * 1600, { type: "square", dur: 0.012, vol: 0.012 });
  }

  // 0..1 levels for the little live equaliser in the nav
  levels(out: number[]) {
    if (!this.analyser || !this.enabled) {
      for (let i = 0; i < out.length; i++) out[i] = 0;
      return out;
    }
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    const step = Math.floor(data.length / out.length);
    for (let i = 0; i < out.length; i++) out[i] = data[i * step + 1] / 255;
    return out;
  }
}

export const sfx = new SfxEngine();
