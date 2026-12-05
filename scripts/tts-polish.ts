/**
 * Pulido de los MP3 de las voces neurales SIN volver a codificarlos (como mp3gain):
 *
 * 1. Silencio inicial: Google devuelve cada audio con 0,1–0,9 s de silencio antes de la voz (mediana
 *    ~0,5 s). Se sacan los cuadros enteros de ese silencio y quedan ~3 cuadros (~70 ms): la voz se
 *    oye apenas se toca (el margen cuida el arranque suave de «f», «s», «h»).
 * 2. Silencio final: se deja ~150 ms.
 * 3. Volumen: cada voz sale a un nivel distinto (el inglés ~10 dB más bajo que el español). Se lleva
 *    la voz a VOICE_TARGET_DB cambiando el `global_gain` de cada cuadro (pasos de 1,5 dB, sin pérdida),
 *    sin pasar PEAK_CEILING_DB.
 *
 * Formato que se acepta: MPEG-2 capa III mono (lo que devuelve Google a 24 kHz). Cualquier otra cosa
 * devuelve null y quien llama deja el archivo como está.
 *
 * Reservorio de bits: un cuadro puede usar bytes de los cuadros anteriores (`main_data_begin`). Si el
 * primero que queda apunta a cuadros sacados, se lo convierte en un cuadro mudo (sin datos), lo que es
 * seguro porque cae en el margen de silencio.
 */

/** Nivel de la voz (RMS de la parte con voz, dBFS). */
export const VOICE_TARGET_DB = -17;
/** Pico máximo después de subir el volumen (dBFS). */
export const PEAK_CEILING_DB = -0.5;
/** Cuadros de silencio que quedan antes de la voz y después de ella. */
const LEAD_FRAMES = 3;
const TAIL_SECONDS = 0.15;
const GAIN_STEP_DB = 1.5;
/** Lo que mueve de verdad un paso de global_gain: 2^(1/4) de amplitud. */
const GAIN_DB_PER_STEP = 20 * Math.log10(2 ** 0.25);

export interface ClipMeasure {
  /** Segundos del archivo. */
  duration: number;
  /** Silencio al principio y al final (s). */
  lead: number;
  tail: number;
  /** Segundos con voz. */
  voiced: number;
  /** Volumen medio de todo el archivo y pico (dBFS). */
  mean: number;
  peak: number;
}

interface Frame {
  offset: number;
  length: number;
}

const MPEG2_L3_BITRATES = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0];
const MPEG2_RATES = [22050, 24000, 16000, 0];
/** Muestras por cuadro en MPEG-2 capa III. */
const SAMPLES = 576;

/** Cuadros de un MP3 MPEG-2 capa III mono sin CRC; null si el archivo es otra cosa. */
export function parseFrames(buf: Buffer): { frames: Frame[]; sampleRate: number } | null {
  if (buf.subarray(0, 3).toString('latin1') === 'ID3') return null;
  const frames: Frame[] = [];
  let sampleRate = 0;
  let i = 0;
  while (i + 4 <= buf.length) {
    const h = buf.readUInt32BE(i);
    const sync = h >>> 21 === 0x7ff;
    const version = (h >>> 19) & 3; // 2 = MPEG-2
    const layer = (h >>> 17) & 3; // 1 = capa III
    const noCrc = (h >>> 16) & 1;
    const bitrate = MPEG2_L3_BITRATES[(h >>> 12) & 15]! * 1000;
    const rate = MPEG2_RATES[(h >>> 10) & 3]!;
    const padding = (h >>> 9) & 1;
    const mono = ((h >>> 6) & 3) === 3;
    if (!sync || version !== 2 || layer !== 1 || !noCrc || !bitrate || !rate || !mono) {
      // Basura al final (p. ej. etiqueta): se corta ahí. Al principio: formato no soportado.
      if (frames.length === 0) return null;
      break;
    }
    if (sampleRate && rate !== sampleRate) return null;
    sampleRate = rate;
    const length = Math.floor((72 * bitrate) / rate) + padding;
    if (i + length > buf.length) break;
    frames.push({ offset: i, length });
    i += length;
  }
  return frames.length > 0 ? { frames, sampleRate } : null;
}

const SIDE = 4; // la información lateral empieza después de la cabecera (sin CRC)

function readBits(buf: Buffer, byte: number, bit: number, count: number): number {
  let value = 0;
  for (let k = 0; k < count; k++) {
    const pos = bit + k;
    value = (value << 1) | ((buf[byte + (pos >> 3)]! >> (7 - (pos & 7))) & 1);
  }
  return value;
}

function writeBits(buf: Buffer, byte: number, bit: number, count: number, value: number) {
  for (let k = 0; k < count; k++) {
    const pos = bit + k;
    const mask = 1 << (7 - (pos & 7));
    const on = (value >> (count - 1 - k)) & 1;
    const at = byte + (pos >> 3);
    buf[at] = on ? buf[at]! | mask : buf[at]! & ~mask;
  }
}

// Información lateral MPEG-2 mono (72 bits): main_data_begin 8 · private 1 · part2_3_length 12 ·
// big_values 9 · global_gain 8 · scalefac_compress 9 · …
const MAIN_DATA_BEGIN = { bit: 0, size: 8 };
const PART2_3_LENGTH = { bit: 9, size: 12 };
const BIG_VALUES = { bit: 21, size: 9 };
const GLOBAL_GAIN = { bit: 30, size: 8 };
const SCALEFAC_COMPRESS = { bit: 38, size: 9 };
const SIDE_BYTES = 9;

/** Cuántos pasos de 1,5 dB subir (o bajar) la voz. */
export function gainSteps(m: Pick<ClipMeasure, 'mean' | 'peak' | 'duration' | 'voiced'>): number {
  if (m.voiced <= 0.05 || m.peak <= -60) return 0;
  // Volumen de la parte con voz: el medio de todo el archivo sin contar el silencio.
  const voiceDb = m.mean + 10 * Math.log10(m.duration / m.voiced);
  const wanted = VOICE_TARGET_DB - voiceDb;
  const allowed = PEAK_CEILING_DB - m.peak;
  // Al paso más cercano al objetivo, pero nunca por encima del techo de pico.
  return Math.min(Math.round(wanted / GAIN_STEP_DB), Math.floor(allowed / GAIN_STEP_DB));
}

export interface PolishResult {
  data: Buffer;
  /** Cuadros sacados al principio y al final. */
  cutStart: number;
  cutEnd: number;
  /** Pasos de 1,5 dB aplicados. */
  steps: number;
  /** Cuadros iniciales convertidos en silencio (reservorio de bits). */
  muted: number;
}

/** Recorta silencios y nivela el volumen. null si el formato no es el esperado. */
export function polishMp3(buf: Buffer, m: ClipMeasure): PolishResult | null {
  const parsed = parseFrames(buf);
  if (!parsed) return null;
  const { frames, sampleRate } = parsed;
  const frameSeconds = SAMPLES / sampleRate;

  // Primer cuadro con voz y, desde ahí, el primero que se conserva.
  const onset = Math.floor(m.lead / frameSeconds);
  const voiceEnd = Math.ceil((m.duration - m.tail) / frameSeconds);
  const last = Math.min(frames.length, voiceEnd + Math.ceil(TAIL_SECONDS / frameSeconds) + 1);
  const payload = (f: Frame) => f.length - SIDE - SIDE_BYTES;
  /** Cuántos cuadros desde `start` piden bytes de antes de `start`. */
  const needsMute = (start: number) => {
    let available = 0;
    let count = 0;
    for (let k = start; k < Math.min(frames.length, start + 6); k++) {
      const f = frames[k]!;
      const begin = readBits(buf, f.offset + SIDE, MAIN_DATA_BEGIN.bit, MAIN_DATA_BEGIN.size);
      if (begin > available) count = k - start + 1;
      available += payload(f);
    }
    return count;
  };
  let start = Math.max(0, onset - LEAD_FRAMES);
  // Los cuadros mudos tienen que caer antes de la voz: si no alcanza el margen, se deja más.
  while (start > 0 && start + needsMute(start) > onset - 1) start--;
  const muted = start > 0 ? needsMute(start) : 0;

  const kept = frames.slice(start, Math.max(start + 1, last));
  const data = Buffer.concat(kept.map((f) => buf.subarray(f.offset, f.offset + f.length)));
  const steps = gainSteps(m);

  let at = 0;
  kept.forEach((f, k) => {
    const side = at + SIDE;
    if (k < muted) {
      // Cuadro sin datos propios: el decodificador saca silencio y no busca bytes de antes.
      writeBits(data, side, MAIN_DATA_BEGIN.bit, MAIN_DATA_BEGIN.size, 0);
      writeBits(data, side, PART2_3_LENGTH.bit, PART2_3_LENGTH.size, 0);
      writeBits(data, side, BIG_VALUES.bit, BIG_VALUES.size, 0);
      writeBits(data, side, SCALEFAC_COMPRESS.bit, SCALEFAC_COMPRESS.size, 0);
    } else if (steps !== 0) {
      const gain = readBits(data, side, GLOBAL_GAIN.bit, GLOBAL_GAIN.size);
      const next = Math.max(0, Math.min(255, gain + steps));
      writeBits(data, side, GLOBAL_GAIN.bit, GLOBAL_GAIN.size, next);
    }
    at += f.length;
  });
  return { data, cutStart: start, cutEnd: frames.length - (start + kept.length), steps, muted };
}

// ---------- Medición y verificación (ffmpeg sólo decodifica: sirve cualquier ffmpeg) ----------

const FFMPEG = process.env.FFMPEG?.trim() || 'ffmpeg';

export interface MeasureReport extends ClipMeasure {
  /** Integrated loudness (null si el audio es muy corto para medirla). */
  lufs: number | null;
  /** El decodificador se quejó (cuadros rotos). */
  decodeErrors: boolean;
}

/**
 * Mide un MP3 con ffmpeg: silencios, voz, volumen y si se decodifica limpio. `gainDb` corre el umbral
 * de silencio (−40 dB) para comparar un audio con su versión subida o bajada de volumen.
 */
export async function measureClip(file: string, gainDb = 0): Promise<MeasureReport> {
  const { execFile } = await import('node:child_process');
  const log = await new Promise<string>((resolve, reject) =>
    execFile(
      FFMPEG,
      [
        '-hide_banner',
        '-nostats',
        '-i',
        file,
        '-af',
        `silencedetect=n=${(-40 + gainDb).toFixed(2)}dB:d=0.03,volumedetect,ebur128=framelog=quiet`,
        '-f',
        'null',
        '-',
      ],
      { encoding: 'utf8', maxBuffer: 1e7 },
      (error, _out, stderr) =>
        error && !stderr
          ? reject(new Error(`No se pudo correr ffmpeg (${FFMPEG}): ${error.message}`))
          : resolve(stderr),
    ),
  );
  const d = /Duration: (\d+):(\d+):([\d.]+)/.exec(log);
  const duration = d ? Number(d[1]) * 3600 + Number(d[2]) * 60 + Number(d[3]) : 0;
  // El silencio desde el arranque sale como «silence_start: invalid param» (sin número).
  const events = [...log.matchAll(/silence_(start|end): (-?[\d.]+|invalid param)/g)].map((m) => ({
    kind: m[1] as 'start' | 'end',
    at: m[2] === 'invalid param' ? 0 : Number(m[2]),
  }));
  let silence = 0;
  for (const m of log.matchAll(/silence_duration: ([\d.]+)/g)) silence += Number(m[1]);
  const first = events[0];
  const second = events[1];
  // Silencio desde el arranque: «start» en 0 (o sin número) seguido de su «end».
  let lead = first?.kind === 'start' && first.at <= 0.01 && second?.kind === 'end' ? second.at : 0;
  // Un clic suelto (menos de 40 ms de sonido) entre dos silencios no es el comienzo de la voz.
  for (let k = 2; lead > 0 && k + 1 < events.length; k += 2) {
    const blipStart = events[k]!;
    const blipEnd = events[k + 1]!;
    if (blipStart.kind !== 'start' || blipEnd.kind !== 'end' || blipStart.at - lead >= 0.04) break;
    lead = blipEnd.at;
  }
  // Silencio hasta el final: el último «start» no tiene «end».
  const lastEvent = events[events.length - 1];
  const tail = lastEvent?.kind === 'start' ? Math.max(0, duration - lastEvent.at) : 0;
  silence += tail;
  const lufs = /Integrated loudness:\s+I:\s+(-?[\d.]+) LUFS/.exec(log);
  return {
    duration,
    lead,
    tail,
    voiced: Math.max(0, duration - silence),
    mean: Number(/mean_volume: (-?[\d.]+) dB/.exec(log)?.[1] ?? -99),
    peak: Number(/max_volume: (-?[\d.]+) dB/.exec(log)?.[1] ?? -99),
    lufs: lufs ? Number(lufs[1]) : null,
    decodeErrors: /error|invalid data|overread|big_values|could not find/i.test(
      log.replace(/silence_start: invalid param/g, ''),
    ),
  };
}

export type PolishOutcome =
  | { ok: true; result: PolishResult; before: MeasureReport; after: MeasureReport }
  | { ok: false; why: string };

/**
 * Pule `src` y lo escribe en `dest` sólo si el resultado se verifica: decodifica limpio, conserva toda
 * la voz, arranca enseguida y no pasa el techo de volumen. Si no, `dest` queda sin escribir.
 */
export async function polishFile(src: string, dest: string): Promise<PolishOutcome> {
  const { readFileSync, writeFileSync, rmSync } = await import('node:fs');
  const before = await measureClip(src);
  const result = polishMp3(readFileSync(src), before);
  if (!result) return { ok: false, why: 'formato no soportado' };
  const tmp = `${dest}.polish.mp3`;
  writeFileSync(tmp, result.data);
  try {
    const after = await measureClip(tmp, result.steps * GAIN_DB_PER_STEP);
    // El umbral de silencio se corre con la ganancia: la voz medida tiene que ser la misma.
    const delta = after.voiced - before.voiced;
    const why = after.decodeErrors
      ? 'errores al decodificar'
      : delta < -0.06 || delta > 0.1
        ? `cambió la voz (${before.voiced.toFixed(2)} → ${after.voiced.toFixed(2)} s)`
        : after.lead > Math.max(0.2, before.lead + 0.02)
          ? `silencio inicial ${after.lead.toFixed(2)} s`
          : after.peak > PEAK_CEILING_DB + 0.3
            ? `pico ${after.peak} dB`
            : null;
    if (why) return { ok: false, why };
    writeFileSync(dest, result.data);
    return { ok: true, result, before, after };
  } finally {
    rmSync(tmp, { force: true });
  }
}
