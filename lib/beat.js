// A tiny drum machine: patterns, synthesised voices and a look-ahead scheduler.
// Everything is generated with Web Audio, so there are no samples to download.

export const TRACKS = [
  { id: "kick", name: "Kick" },
  { id: "clap", name: "Clap" },
  { id: "shaker", name: "Shaker" },
  { id: "conga", name: "Conga" },
  { id: "keys", name: "Keys" },
];

export const STEPS = 16;

export const PRESETS = [
  {
    name: "Afrobeats",
    tempo: 104,
    kick: [0, 4, 8, 12],
    clap: [3, 6, 11, 14],
    shaker: [0, 2, 4, 6, 8, 10, 12, 14],
    conga: [2, 7, 10, 15],
    keys: [0, 3, 6, 10, 13],
  },
  {
    name: "Amapiano",
    tempo: 113,
    kick: [0, 4, 8, 12],
    clap: [4, 12],
    shaker: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    conga: [3, 6, 7, 11, 14],
    keys: [2, 5, 10],
  },
  {
    name: "Boom bap",
    tempo: 88,
    kick: [0, 2, 7, 10],
    clap: [4, 12],
    shaker: [0, 2, 4, 6, 8, 10, 12, 14],
    conga: [15],
    keys: [0, 3, 8, 11],
  },
];

export function toGrid(preset) {
  return TRACKS.map(({ id }) =>
    Array.from({ length: STEPS }, (_, step) => preset[id].includes(step)),
  );
}

// Keys play one chord per half bar, so any pattern stays in tune.
const CHORDS = [
  [220, 261.63, 329.63, 392],
  [174.61, 220, 261.63, 329.63],
];

function makeVoices(ctx) {
  const out = ctx.createDynamicsCompressor();
  const volume = ctx.createGain();
  volume.gain.value = 0.7;
  out.connect(volume).connect(ctx.destination);

  const noise = ctx.createBuffer(1, ctx.sampleRate / 2, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  const envelope = (time, peak, length) => {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peak, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + length);
    return gain;
  };

  const tone = (time, type, from, to, sweep, peak, length) => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, time);
    osc.frequency.exponentialRampToValueAtTime(to, time + sweep);
    osc.connect(envelope(time, peak, length)).connect(out);
    osc.start(time);
    osc.stop(time + length);
  };

  const hiss = (time, type, frequency, peak, length) => {
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    source.buffer = noise;
    filter.type = type;
    filter.frequency.value = frequency;
    source.connect(filter).connect(envelope(time, peak, length)).connect(out);
    source.start(time);
    source.stop(time + length);
  };

  return {
    kick: (time) => tone(time, "sine", 150, 44, 0.12, 1, 0.38),
    clap: (time) =>
      [0, 0.012, 0.026].forEach((gap, i) =>
        hiss(time + gap, "bandpass", 1500, 0.7, i === 2 ? 0.16 : 0.03),
      ),
    shaker: (time, step) =>
      hiss(time, "highpass", 7000, step % 4 === 0 ? 0.22 : 0.13, 0.06),
    conga: (time) => tone(time, "sine", 340, 215, 0.06, 0.45, 0.2),
    keys: (time, step) =>
      CHORDS[step < 8 ? 0 : 1].forEach((note) =>
        tone(time, "triangle", note, note, 0.01, 0.13, 0.5),
      ),
  };
}

export function createMachine({ getState, onStep }) {
  let ctx, voices, timer, frame, nextTime, step;
  let queue = [];

  const schedule = () => {
    const { grid, tempo, length } = getState();
    while (nextTime < ctx.currentTime + 0.12) {
      step = step % length;
      TRACKS.forEach(({ id }, row) => {
        if (grid[row][step]) voices[id](nextTime, step);
      });
      queue.push({ step, time: nextTime });
      nextTime += 60 / tempo / 4;
      step += 1;
    }
  };

  // Light a column when it is heard, not when it is scheduled.
  const draw = () => {
    while (queue.length && queue[0].time <= ctx.currentTime) {
      onStep(queue.shift().step);
    }
    frame = requestAnimationFrame(draw);
  };

  const ready = async () => {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      voices = makeVoices(ctx);
    }
    if (ctx.state !== "running") await ctx.resume();
  };

  const stop = () => {
    clearInterval(timer);
    cancelAnimationFrame(frame);
    timer = undefined;
    queue = [];
  };

  return {
    async start() {
      await ready();
      stop();
      step = 0;
      nextTime = ctx.currentTime + 0.06;
      schedule();
      timer = setInterval(schedule, 25);
      draw();
    },
    async hit(id, at) {
      await ready();
      voices[id](ctx.currentTime, at);
    },
    stop,
    close() {
      stop();
      if (ctx) ctx.close();
      ctx = undefined;
    },
  };
}
