/* MathSonic v1.1 · Motor de audio de alta calidad - sonidos musicales cálidos y limpios */
(function (root) {
'use strict';

const SR = 44100;
const VERSION = '1.1.0';
const SCALES = {
  continua: null,
  cromatica: [0,1,2,3,4,5,6,7,8,9,10,11],
  mayor: [0,2,4,5,7,9,11],
  menor: [0,2,3,5,7,8,10],
  pentatonica: [0,2,4,7,9]
};

function quant(fr, sc) {
  const r = Math.round(69 + 12 * Math.log2(fr / 440));
  for (let d = 0; d <= 6; d++) {
    for (const s of (d ? [d, -d] : [0])) {
      if (sc.includes((((r + s) % 12) + 12) % 12)) {
        return 440 * Math.pow(2, (r + s - 69) / 12);
      }
    }
  }
  return fr;
}

function toDecibels(x) {
  return Math.max(0, 20 * Math.log10(Math.abs(x)));
}

function fromDecibels(db) {
  return Math.sign(db) * Math.pow(10, Math.abs(db) / 20);
}

function createOscillator(freq, type, phase, buf, pos) {
  const n = buf.length;
  switch (type) {
    case 'sine':
      for (let i = 0; i < n; i++) {
        buf[i] = Math.sin(2 * Math.PI * freq * (pos + i) / SR + phase);
      }
      break;
    case 'square':
      for (let i = 0; i < n; i++) {
        buf[i] = Math.sign(Math.sin(2 * Math.PI * freq * (pos + i) / SR + phase));
      }
      break;
    case 'saw':
      for (let i = 0; i < n; i++) {
        buf[i] = 2 * ((2 * Math.PI * freq * (pos + i) / SR + phase) / (2 * Math.PI)) - 1;
      }
      break;
    case 'triangle':
      for (let i = 0; i < n; i++) {
        const t = (2 * Math.PI * freq * (pos + i) / SR + phase) % (2 * Math.PI);
        buf[i] = (2 / Math.PI) * Math.asin(Math.sin(t));
      }
      break;
    default:
      for (let i = 0; i < n; i++) {
        buf[i] = Math.sin(2 * Math.PI * freq * (pos + i) / SR + phase);
      }
  }
}

function applySimpleADSR(samples, attackMs, decayMs, sustainLevel, releaseMs, sr = SR) {
  const n = samples.length;
  const attack = Math.min(Math.floor(attackMs * sr / 1000), n);
  const decay = Math.min(Math.floor(decayMs * sr / 1000), n);
  const release = Math.min(Math.floor(releaseMs * sr / 1000), n);

  const out = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    let env = 0;
    if (i < attack) {
      env = i / attack;
    } else if (i < attack + decay) {
      env = 1 - (1 - sustainLevel) * ((i - attack) / decay);
    } else if (i < n - release) {
      env = sustainLevel;
    } else {
      const relPos = n - 1 - i;
      env = sustainLevel * (relPos / release);
    }
    out[i] = samples[i] * env;
  }

  return out;
}

function normalizeSignal(samples, headroomDb = -1.5) {
  const n = samples.length;
  let max = 0;
  for (let i = 0; i < n; i++) {
    max = Math.max(max, Math.abs(samples[i]));
  }
  if (max === 0) return samples;

  const gain = fromDecibels(headroomDb) / max;
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    out[i] = samples[i] * gain;
  }
  return out;
}

function applyPan(samples, pan) {
  const n = samples.length;
  const out = new Float32Array(n);
  const angle = pan * Math.PI / 2;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  for (let i = 0; i < n; i++) {
    out[i] = samples[i] * cos;
  }

  return out;
}

function denormalize(samples, targetDb = -3) {
  const n = samples.length;
  let max = 0;
  for (let i = 0; i < n; i++) {
    max = Math.max(max, Math.abs(samples[i]));
  }
  if (max <= 0) return samples;

  const targetLevel = fromDecibels(targetDb);
  const gain = targetLevel / max;
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    out[i] = samples[i] * gain;
  }
  return out;
}

function render(f, p) {
  const n = Math.floor(p.dur * SR);
  const out = new Float32Array(n);
  let bad = 0;
  let note = '';

  if (p.mode === 'onda') {
    const T = 2048;
    const tab = new Float32Array(T);
    const abs = [];

    for (let i = 0; i < T; i++) {
      let y;
      try {
        y = f(p.xmin + (p.xmax - p.xmin) * i / T);
      } catch (e) {
        y = NaN;
      }
      if (Number.isFinite(y)) {
        tab[i] = y;
        abs.push(Math.abs(y));
      } else {
        tab[i] = NaN;
        bad++;
      }
    }

    abs.sort((a, b) => a - b);
    const sc = abs.length ? (abs[Math.floor(abs.length * 0.98)] || abs[abs.length - 1]) : 0;

    if (!sc) {
      return { samples: out, invalidRatio: bad / T, note: 'La función no produjo valores utilizables en este rango: silencio.' };
    }

    for (let i = 0; i < T; i++) {
      tab[i] = Number.isNaN(tab[i]) ? 0 : Math.max(-1, Math.min(1, tab[i] / sc)) * 0.85;
    }

    let ph = 0;
    const inc = p.base / SR;

    for (let i = 0; i < n; i++) {
      const q = ph * T;
      const i0 = Math.floor(q) % T;
      const i1 = (i0 + 1) % T;
      const fr = q - Math.floor(q);
      out[i] = tab[i0] * (1 - fr) + tab[i1] * fr;
      ph += inc;
      if (ph >= 1) ph -= 1;
    }

    bad = bad / T;
    note = 'Onda generada a ' + p.base + ' Hz.';

  } else {
    const R = (p.ymax - p.ymin) || 1;
    const lr = Math.log(p.fmax / p.fmin);
    const sc = SCALES[p.scale];

    const outBuf1 = new Float32Array(Math.min(n, 4096));
    let ph = 0;
    let amp = 0;
    let last = p.fmin;
    let b = 0;

    for (let i = 0; i < n; i++) {
      let y;
      try {
        y = f(p.xmin + (p.xmax - p.xmin) * i / n);
      } catch (e) {
        y = NaN;
      }

      let tgt = 1;
      let fr = last;

      if (!Number.isFinite(y)) {
        tgt = 0;
        b++;
      } else {
        const u = Math.max(0, Math.min(1, (y - p.ymin) / R));
        fr = p.fmin * Math.exp(lr * u);
        if (sc) fr = quant(fr, sc);
      }

      last = fr;
      amp += (tgt - amp) * 0.0015;
      ph += 2 * Math.PI * fr / SR;
      while (ph > 6.283185307) ph -= 6.283185307;
      while (ph < 0) ph += 6.283185307;

      const h1 = Math.sin(ph);
      const h2 = 0.3 * Math.sin(2 * ph);
      const h3 = 0.15 * Math.sin(3 * ph);
      const h4 = 0.07 * Math.sin(4 * ph);
      out[i] = amp * (h1 + h2 + h3 + h4);
    }

    bad = b / n;
    note = 'La altura sigue a f(x): el eje y visible se reparte entre ' + p.fmin + ' y ' + p.fmax + ' Hz.';
  }

  const fade = Math.min(Math.floor(0.015 * SR), n >> 1);
  for (let i = 0; i < fade; i++) {
    const g = i / fade;
    out[i] *= g;
    out[n - 1 - i] *= g;
  }

  const normalized = normalizeSignal(out, -1.5);

  return { samples: normalized, invalidRatio: bad, note };
}

function toWav(s) {
  const b = new ArrayBuffer(44 + s.length * 2);
  const v = new DataView(b);
  const ws = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };

  ws(0, 'RIFF');
  v.setUint32(4, 36 + s.length * 2, true);
  ws(8, 'WAVEfmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, SR, true);
  v.setUint32(28, SR * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  ws(36, 'data');
  v.setUint32(40, s.length * 2, true);

  for (let i = 0; i < s.length; i++) {
    const x = Math.max(-1, Math.min(1, s[i]));
    v.setInt16(44 + i * 2, x < 0 ? x * 0x8000 : x * 0x7fff, true);
  }

  return new Blob([b], { type: 'audio/wav' });
}

let ctx = null;
let src = null;

function stop() {
  if (src) {
    src.onended = null;
    try { src.stop(); } catch (e) {}
    src = null;
  }
}

function play(samples, onend) {
  stop();
  ctx = ctx || new (root.AudioContext || root.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();

  const buf = ctx.createBuffer(1, samples.length, SR);
  buf.copyToChannel(samples, 0);

  const s = ctx.createBufferSource();
  s.buffer = buf;
  s.connect(ctx.destination);
  s.onended = () => {
    src = null;
    if (onend) onend();
  };
  src = s;
  s.start();
}

root.MSAudio = {
  VERSION, SR, SCALES, render, toWav, play, stop,
  normalizeSignal, applySimpleADSR, quant, toDecibels, fromDecibels,
  createOscillator, applyPan, denormalize
};

if (typeof module !== 'undefined') module.exports = root.MSAudio;
})(typeof window !== 'undefined' ? window : globalThis);