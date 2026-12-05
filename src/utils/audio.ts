/**
 * Procedural ambient mixer via Web Audio API (no external files required).
 * rain / fireplace / forest — independent gains, muteable.
 */

type Channel = 'rain' | 'fireplace' | 'forest';

interface ChannelNodes {
  gain: GainNode;
  started: boolean;
  stop: () => void;
}

export class AmbientMixer {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private channels: Partial<Record<Channel, ChannelNodes>> = {};
  private levels: Record<Channel, number> = {
    rain: 0,
    fireplace: 0,
    forest: 0,
  };
  private muted = false;

  async ensureStarted(): Promise<void> {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.45;
      this.master.connect(this.ctx.destination);
      this.setupRain();
      this.setupFireplace();
      this.setupForest();
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.45, this.ctx.currentTime, 0.05);
    }
  }

  setLevel(channel: Channel, level: number): void {
    const clamped = Math.max(0, Math.min(1, level));
    this.levels[channel] = clamped;
    const node = this.channels[channel];
    if (node && this.ctx) {
      node.gain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.08);
    }
  }

  getLevels(): Record<Channel, number> {
    return { ...this.levels };
  }

  dispose(): void {
    Object.values(this.channels).forEach((c) => c?.stop());
    this.channels = {};
    void this.ctx?.close();
    this.ctx = null;
    this.master = null;
  }

  private setupRain(): void {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 800;
    filter.Q.value = 0.5;

    const gain = ctx.createGain();
    gain.gain.value = this.levels.rain;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    noise.start();

    this.channels.rain = {
      gain,
      started: true,
      stop: () => {
        try {
          noise.stop();
        } catch {
          /* already stopped */
        }
      },
    };
  }

  private setupFireplace(): void {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const crackle = Math.random() > 0.995 ? (Math.random() * 2 - 1) * 0.8 : 0;
      data[i] = (Math.random() * 2 - 1) * 0.15 + crackle;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;

    const gain = ctx.createGain();
    gain.gain.value = this.levels.fireplace;

    // Soft low rumble
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 55;
    const oscGain = ctx.createGain();
    oscGain.gain.value = 0.04;
    osc.connect(oscGain);
    oscGain.connect(gain);
    osc.start();

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    noise.start();

    this.channels.fireplace = {
      gain,
      started: true,
      stop: () => {
        try {
          noise.stop();
          osc.stop();
        } catch {
          /* ignore */
        }
      },
    };
  }

  private setupForest(): void {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const gain = ctx.createGain();
    gain.gain.value = this.levels.forest;

    // Soft wind noise
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1200;
    filter.Q.value = 0.3;

    noise.connect(filter);
    filter.connect(gain);

    // Occasional soft bird-like tones via LFO-modulated sine
    const bird = ctx.createOscillator();
    bird.type = 'sine';
    bird.frequency.value = 1800;
    const birdGain = ctx.createGain();
    birdGain.gain.value = 0;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.15;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.012;
    lfo.connect(lfoGain);
    lfoGain.connect(birdGain.gain);
    bird.connect(birdGain);
    birdGain.connect(gain);

    gain.connect(this.master);
    noise.start();
    bird.start();
    lfo.start();

    this.channels.forest = {
      gain,
      started: true,
      stop: () => {
        try {
          noise.stop();
          bird.stop();
          lfo.stop();
        } catch {
          /* ignore */
        }
      },
    };
  }
}

let sharedMixer: AmbientMixer | null = null;

export function getAmbientMixer(): AmbientMixer {
  if (!sharedMixer) sharedMixer = new AmbientMixer();
  return sharedMixer;
}

export function playChime(): void {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.65);
    setTimeout(() => void ctx.close(), 800);
  } catch {
    // ignore
  }
}
