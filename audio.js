/**
 * Dreamy Offline Crystal Music Box & Celestial Harp Synthesizer
 * Pure Web Audio API — 100% offline, zero external files or network needed.
 */
class CelestialAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.dryGain = null;
    this.delayNode = null;
    this.feedbackGain = null;
    this.reverbFilter = null;

    this.isPlaying = false;
    this.timerId = null;
    this.stepIndex = 0;

    // Gentle offline winter music-box medley
    this.melody = [
      // Part A: Classic winter music-box phrase
      [392.00, 1.0], [523.25, 1.0], [523.25, 0.5], [587.33, 0.5], [523.25, 0.5], [493.88, 0.5], [440.00, 1.0], [440.00, 1.0],
      [440.00, 1.0], [587.33, 1.0], [587.33, 0.5], [659.25, 0.5], [587.33, 0.5], [523.25, 0.5], [493.88, 1.0], [392.00, 1.0],
      [392.00, 1.0], [659.25, 1.0], [659.25, 0.5], [698.46, 0.5], [659.25, 0.5], [587.33, 0.5], [523.25, 1.0], [440.00, 1.0],
      [392.00, 0.5], [392.00, 0.5], [440.00, 1.0], [587.33, 1.0], [493.88, 1.0], [523.25, 2.4], [0, 1.1],

      // Part B: Starlight lullaby arpeggio
      [523.25, 0.65], [659.25, 0.65], [783.99, 0.65], [987.77, 1.2],
      [880.00, 0.65], [783.99, 0.65], [659.25, 0.65], [587.33, 1.2],
      [659.25, 0.65], [783.99, 0.65], [1046.50, 1.4], [987.77, 0.8],
      [783.99, 0.8],  [659.25, 0.8],  [523.25, 2.0],  [0, 1.0],

      // Part C: Soft sleigh-bell music-box melody
      [659.25, 0.75], [659.25, 0.75], [659.25, 1.5],
      [659.25, 0.75], [659.25, 0.75], [659.25, 1.5],
      [659.25, 0.75], [783.99, 0.75], [523.25, 1.1], [587.33, 0.4], [659.25, 2.2], [0, 0.8],
      [698.46, 0.75], [698.46, 0.75], [698.46, 1.1], [698.46, 0.4],
      [698.46, 0.75], [659.25, 0.75], [659.25, 0.75], [659.25, 0.38], [659.25, 0.38],
      [783.99, 0.75], [783.99, 0.75], [698.46, 0.75], [587.33, 0.75], [523.25, 2.4], [0, 1.4]
    ];

    this.bassHarmony = [
      [261.63, 329.63],
      [220.00, 329.63],
      [174.61, 261.63],
      [196.00, 293.66]
    ];

    this.tempoMs = 460;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.30;

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.88;

      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.29;

      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.value = 0.36;

      this.reverbFilter = this.ctx.createBiquadFilter();
      this.reverbFilter.type = "lowpass";
      this.reverbFilter.frequency.value = 2600;

      this.dryGain.connect(this.masterGain);
      this.dryGain.connect(this.delayNode);
      this.delayNode.connect(this.reverbFilter);
      this.reverbFilter.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      this.reverbFilter.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return true;
  }

  playMusicBoxNote(freq, volume = 0.24, duration = 2.4) {
    if (!this.ensureContext() || !freq) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const osc3 = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();
    const chimeGain = this.ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2.0015, now);
    overtoneGain.gain.setValueAtTime(0.14, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.52);

    osc3.type = "sine";
    osc3.frequency.setValueAtTime(freq * 4.004, now);
    chimeGain.gain.setValueAtTime(0.055, now);
    chimeGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.09);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(volume, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc1.connect(env);
    osc2.connect(overtoneGain);
    overtoneGain.connect(env);
    osc3.connect(chimeGain);
    chimeGain.connect(env);
    env.connect(this.dryGain);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    osc1.stop(now + duration + 0.06);
    osc2.stop(now + duration + 0.06);
    osc3.stop(now + 0.14);
  }

  playWarmPad(freqs, volume = 0.045, duration = 3.4) {
    if (!this.ensureContext() || !freqs) return;
    const now = this.ctx.currentTime;
    const list = Array.isArray(freqs) ? freqs : [freqs];

    list.forEach((freq) => {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(volume, now + 0.42);
      env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      osc.connect(env);
      env.connect(this.dryGain);
      osc.start(now);
      osc.stop(now + duration + 0.06);
    });
  }

  playSparkleChime(pitchShift = 1) {
    if (!this.ensureContext()) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playMusicBoxNote(n * pitchShift, 0.13, 1.5), idx * 58);
    });
  }

  playHarpGlissando() {
    if (!this.ensureContext()) return;
    const scale = [
      392.00, 440.00, 523.25, 587.33, 659.25, 783.99,
      880.00, 1046.50, 1174.66, 1318.51, 1567.98, 1760.00
    ];
    scale.forEach((freq, idx) => {
      setTimeout(() => this.playMusicBoxNote(freq, 0.11, 1.8), idx * 46);
    });
  }

  playStampSound() {
    if (!this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.11);

    env.gain.setValueAtTime(0.28, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.15);

    setTimeout(() => this.playSparkleChime(1.18), 75);
  }

  playSoftPing() {
    if (!this.ensureContext()) return;
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
    const freq = pentatonic[Math.floor(Math.random() * pentatonic.length)];
    this.playMusicBoxNote(freq, 0.12, 1.4);
  }

  scheduleNext() {
    if (!this.isPlaying) return;
    const [freq, beats] = this.melody[this.stepIndex % this.melody.length];

    if (freq > 0) {
      this.playMusicBoxNote(freq, 0.21, Math.max(1.7, beats * 1.15));
    }
    if (this.stepIndex % 4 === 0) {
      const bassIdx = Math.floor(this.stepIndex / 4) % this.bassHarmony.length;
      this.playWarmPad(this.bassHarmony[bassIdx], 0.042, 3.2);
    }

    this.stepIndex = (this.stepIndex + 1) % this.melody.length;
    this.timerId = setTimeout(() => this.scheduleNext(), beats * this.tempoMs);
  }

  start() {
    if (!this.ensureContext()) return false;
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.scheduleNext();
    return true;
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }
}

window.celestialAudio = new CelestialAudio();
