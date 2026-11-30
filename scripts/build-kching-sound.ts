/**
 * Sonido «¡ka-ching!» de los avisos de venta (shared/salesAlert.ts): caja registradora sintetizada
 * acá (original de PolyGo, no copiado de ninguna tienda). Escribe assets/sounds/kching.wav (PCM 16 bit
 * mono, 44,1 kHz, ~1,3 s: iOS acepta sonidos de notificación de hasta 30 s en WAV lineal).
 *
 *   npx tsx scripts/build-kching-sound.ts
 *
 * «Ka»: el golpe metálico del cajón (ruido filtrado + un «thunk» grave).
 * «Ching»: la campana de la caja (parciales inarmónicos con caída exponencial), dos golpes, y un brillo
 * de monedas al final. Determinista (ruido con semilla fija).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const RATE = 44_100;
const SECONDS = 1.35;
const N = Math.round(RATE * SECONDS);
const out = new Float64Array(N);

// Ruido determinista (mulberry32).
let seed = 0x5eed1234;
const rand = () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const add = (startSec: number, fn: (t: number) => number, durSec: number) => {
  const s0 = Math.round(startSec * RATE);
  const n = Math.round(durSec * RATE);
  for (let i = 0; i < n && s0 + i < N; i++) out[s0 + i] += fn(i / RATE);
};

// «Ka»: cajón. Ruido con un pasaaltos simple + thunk grave.
let prev = 0;
add(
  0,
  (t) => {
    const noise = rand() * 2 - 1;
    const hp = noise - prev * 0.6;
    prev = noise;
    return hp * 0.55 * Math.exp(-t * 60);
  },
  0.08,
);
add(0, (t) => Math.sin(2 * Math.PI * 140 * t) * 0.5 * Math.exp(-t * 35), 0.12);
add(0.035, (t) => Math.sin(2 * Math.PI * 95 * t) * 0.3 * Math.exp(-t * 30), 0.1);

// «Ching»: campana de la caja.
const bell = (start: number, base: number, gain: number) => {
  const partials: [number, number, number][] = [
    // [múltiplo, amplitud, caída por segundo]
    [1, 1.0, 3.2],
    [2.0, 0.55, 4.5],
    [2.76, 0.42, 5.5],
    [3.98, 0.28, 7],
    [5.4, 0.18, 9],
    [6.8, 0.1, 12],
  ];
  add(
    start,
    (t) => {
      const attack = Math.min(1, t / 0.003);
      let v = 0;
      for (const [m, a, d] of partials)
        v += a * Math.sin(2 * Math.PI * base * m * t) * Math.exp(-t * d);
      return v * gain * attack;
    },
    SECONDS - start,
  );
};
bell(0.1, 1318.5, 0.32); // E6
bell(0.19, 1760, 0.36); // A6

// Brillo de monedas: chispazos agudos cortos.
for (const [at, f] of [
  [0.3, 4200],
  [0.36, 5100],
  [0.43, 4700],
  [0.5, 5600],
] as const) {
  add(at, (t) => Math.sin(2 * Math.PI * f * t) * 0.07 * Math.exp(-t * 28), 0.15);
}

// Normalizar a -1 dBFS y fundido final.
let peak = 0;
for (const v of out) peak = Math.max(peak, Math.abs(v));
const gain = 0.89 / peak;
const fade = Math.round(0.08 * RATE);
const pcm = Buffer.alloc(N * 2);
for (let i = 0; i < N; i++) {
  const f = i > N - fade ? (N - i) / fade : 1;
  const s = Math.max(-1, Math.min(1, out[i]! * gain * f));
  pcm.writeInt16LE(Math.round(s * 32767), i * 2);
}

const header = Buffer.alloc(44);
header.write('RIFF', 0);
header.writeUInt32LE(36 + pcm.length, 4);
header.write('WAVE', 8);
header.write('fmt ', 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20); // PCM
header.writeUInt16LE(1, 22); // mono
header.writeUInt32LE(RATE, 24);
header.writeUInt32LE(RATE * 2, 28);
header.writeUInt16LE(2, 32);
header.writeUInt16LE(16, 34);
header.write('data', 36);
header.writeUInt32LE(pcm.length, 40);

const target = join(__dirname, '..', 'assets', 'sounds', 'kching.wav');
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, Buffer.concat([header, pcm]));
console.log(`${target}: ${(pcm.length / 1024).toFixed(0)} KB, ${SECONDS} s`);
