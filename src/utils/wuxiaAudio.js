/**
 * Procedural Web Audio synthesizer featuring Karplus-Strong plucked Guzheng strings
 * (Chinese pentatonic scale), soft convolution reverb, gentle wind ambience, and click chimes.
 */
class WuxiaSoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.windFilter = null;
    this.windGain = null;
    this.pluckBuffers = {};
    this.enabled = false;
    // Chinese pentatonic scale (D major pentatonic across two octaves)
    this.notes = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];
    this.step = 0;
  }

  initContext() {
    if (this.ctx || typeof window === 'undefined') return Boolean(this.ctx);
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    this.masterGain = master;

    // Soft silk-hall convolution reverb
    const convLen = Math.floor(ctx.sampleRate * 2.2);
    const impulse = ctx.createBuffer(2, convLen, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < convLen; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / convLen, 2.8);
      }
    }
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    const revGain = ctx.createGain();
    revGain.gain.value = 0.28;
    convolver.connect(revGain);
    revGain.connect(master);
    this.reverbNode = convolver;

    // Gentle filtered mountain wind ambience
    const windLen = ctx.sampleRate * 3;
    const windBuf = ctx.createBuffer(1, windLen, ctx.sampleRate);
    const windData = windBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < windLen; i += 1) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      windData[i] = last * 3.0;
    }
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = windBuf;
    windSrc.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;
    filter.Q.value = 0.6;
    this.windFilter = filter;

    const wGain = ctx.createGain();
    wGain.gain.value = 0.045;
    this.windGain = wGain;

    windSrc.connect(filter);
    filter.connect(wGain);
    wGain.connect(master);
    windSrc.start();

    return true;
  }

  getPluckBuffer(freq) {
    if (!this.ctx) return null;
    if (this.pluckBuffers[freq]) return this.pluckBuffers[freq];

    const sr = this.ctx.sampleRate;
    const len = Math.floor(sr * 2.1);
    const period = Math.max(2, Math.round(sr / freq));
    const buf = this.ctx.createBuffer(1, len, sr);
    const ch = buf.getChannelData(0);

    for (let i = 0; i < period; i += 1) {
      ch[i] = (Math.random() * 2 - 1) * 0.88;
    }
    for (let i = 1; i < period; i += 1) {
      ch[i] = (ch[i] + ch[i - 1]) * 0.5;
    }
    for (let i = period; i < len; i += 1) {
      ch[i] = 0.4982 * (ch[i - period] + ch[Math.max(0, i - period - 1)]);
    }
    for (let i = len - 1800; i < len; i += 1) {
      ch[i] *= (len - i) / 1800;
    }

    this.pluckBuffers[freq] = buf;
    return buf;
  }

  pluck(freq, vol = 0.16, delay = 0) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const buf = this.getPluckBuffer(freq);
    if (!buf) return;

    const src = this.ctx.createBufferSource();
    const gain = this.ctx.createGain();
    src.buffer = buf;
    gain.gain.value = vol;
    src.connect(gain);
    gain.connect(this.masterGain);
    if (this.reverbNode) gain.connect(this.reverbNode);
    src.start(this.ctx.currentTime + delay);
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (this.enabled && !this.ctx) {
      this.initContext();
    }
    if (this.ctx && this.masterGain) {
      if (this.enabled && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.masterGain.gain.setTargetAtTime(this.enabled ? 0.85 : 0, this.ctx.currentTime, 0.25);
      if (this.enabled) {
        this.arpeggio();
      }
    }
  }

  updateWind(scrollSpeed = 0) {
    if (!this.enabled || !this.ctx || !this.windFilter || !this.windGain) return;
    const boost = Math.min(1, Math.abs(scrollSpeed) * 0.04);
    this.windFilter.frequency.setTargetAtTime(320 + boost * 520, this.ctx.currentTime, 0.15);
    this.windGain.gain.setTargetAtTime(0.04 + boost * 0.055, this.ctx.currentTime, 0.15);
  }

  playChime(vol = 0.12, customFreq = null) {
    if (!this.enabled) return;
    const freq = customFreq || this.notes[this.step % this.notes.length];
    this.step += 1;
    this.pluck(freq, vol, 0);
    this.pluck(freq * 0.5, vol * 0.42, 0.1);
  }

  arpeggio() {
    if (!this.enabled) return;
    const base = Math.floor(Math.random() * 4);
    [0, 2, 4].forEach((offset, idx) => {
      const f = this.notes[(base + offset) % this.notes.length];
      this.pluck(f, 0.13, idx * 0.09);
    });
  }
}

export const wuxiaAudio = new WuxiaSoundEngine();
