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
 * Reservorio de bits: un cuadro puede usar bytes de los cuadros anteriores (`main_data_begin`), y el
 * codificador de Google guarda justo antes de la voz hasta ~220 bytes (2–3 cuadros) para gastarlos en
 * el arranque de la palabra. Los cuadros del margen tienen que alcanzar para eso: se dejan los que
 * hagan falta delante y esos de más se silencian con global_gain = 0 (siguen en el flujo, con sus
 * bytes, así que el primer cuadro con voz se decodifica idéntico).
 *
 * NO se «enmudecen» cuadros (main_data_begin y part2_3_length en 0): eso hacía la tanda 3 y el
 * decodificador descarta el reservorio en un cuadro así, con lo que el primer cuadro de voz salía
 * distorsionado (un chasquido al empezar la palabra, 2026-12-05). polishFile ahora compara muestra por
 * muestra con el original antes de aceptar un audio.
 */

/** Nivel de la voz (RMS de la parte con voz, dBFS). */
export const VOICE_TARGET_DB = -20;
/** Pico máximo después de subir el volumen (dBFS). */
export const PEAK_CEILING_DB = -3;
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
const GLOBAL_GAIN = { bit: 30, size: 8 };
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
  /**
   * Cuadros de margen silenciados (global_gain 0) delante del primero que suena como el original: están
   * para que el reservorio de bits del arranque de la voz quede entero.
   */
  quiet: number;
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
  const mainDataBegin = (k: number) =>
    readBits(buf, frames[k]!.offset + SIDE, MAIN_DATA_BEGIN.bit, MAIN_DATA_BEGIN.size);
  /** Primer cuadro que tiene que sonar igual que el original (el margen antes de la voz). */
  const first = Math.max(0, onset - LEAD_FRAMES);
  /** ¿Conservando desde `start`, cada cuadro desde `first` encuentra todos sus bytes? */
  const fits = (start: number) => {
    let available = 0;
    for (let k = start; k < Math.min(frames.length, first + 12); k++) {
      if (k >= first && mainDataBegin(k) > available) return false;
      available += payload(frames[k]!);
    }
    return true;
  };
  let start = first;
  while (start > 0 && !fits(start)) start--;
  const quiet = first - start;

  const kept = frames.slice(start, Math.max(start + 1, last));
  const data = Buffer.concat(kept.map((f) => buf.subarray(f.offset, f.offset + f.length)));
  const steps = gainSteps(m);

  let at = 0;
  kept.forEach((f, k) => {
    const side = at + SIDE;
    // Los de reserva: sus bytes siguen ahí (los usa el arranque de la voz), pero suenan en silencio.
    // Si alguno pide bytes de antes del corte, lo que saque el decodificador también queda en 0.
    const gain = readBits(data, side, GLOBAL_GAIN.bit, GLOBAL_GAIN.size);
    const next = k < quiet ? 0 : Math.max(0, Math.min(255, gain + steps));
    if (next !== gain) writeBits(data, side, GLOBAL_GAIN.bit, GLOBAL_GAIN.size, next);
    at += f.length;
  });
  return { data, cutStart: start, cutEnd: frames.length - (start + kept.length), steps, quiet };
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
  // Lo primero que suena es el comienzo de la voz, aunque dure poco: la explosión de una «b» o una «p»
  // («bee», «preconceito») es un sonido corto seguido de silencio y antes se la tomaba por un clic.
  const lead = first?.kind === 'start' && first.at <= 0.01 && second?.kind === 'end' ? second.at : 0;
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
/** Decodifica un MP3 a muestras (mono, 24 kHz) con ffmpeg. */
async function decodePcm(file: string): Promise<Float32Array> {
  const { execFile } = await import('node:child_process');
  const buf = await new Promise<Buffer>((resolve, reject) =>
    execFile(
      FFMPEG,
      ['-v', 'error', '-i', file, '-ac', '1', '-ar', '24000', '-f', 'f32le', '-'],
      { encoding: 'buffer', maxBuffer: 1e8 },
      (error, out) => (error ? reject(error) : resolve(out)),
    ),
  );
  return new Float32Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length));
}

/** Diferencia máxima tolerada entre el pulido y el original (fracción del pico), fuera del margen. */
export const FIDELITY_MAX = 0.02;

/**
 * Cuánto se aparta el audio pulido del original, muestra por muestra: el original desde el cuadro de
 * corte, con la ganancia aplicada, contra el pulido. Se mide desde el primer cuadro que suena (los de
 * reserva, en silencio, no cuentan). Fracción del pico del pulido: 0 = idéntico.
 */
export async function polishDeviation(
  src: string,
  polished: string,
  result: Pick<PolishResult, 'cutStart' | 'steps' | 'quiet'>,
): Promise<number> {
  const [a, b] = await Promise.all([decodePcm(src), decodePcm(polished)]);
  const gain = 2 ** (result.steps / 4);
  const lag = result.cutStart * SAMPLES;
  let peak = 0;
  for (const v of b) peak = Math.max(peak, Math.abs(v));
  if (peak === 0) return 1;
  // Un cuadro más de gracia tras los de reserva: el solapamiento con el silencio de antes.
  let worst = 0;
  for (let j = (result.quiet + 1) * SAMPLES; j < b.length && j + lag < a.length; j++) {
    worst = Math.max(worst, Math.abs(b[j]! - gain * a[j + lag]!));
  }
  return worst / peak;
}

/** Lo más fuerte que se puede descartar o silenciar delante de la voz (fracción del pico): −34 dB. */
export const CUT_SILENCE_MAX = 0.02;

/** El sonido más fuerte del original en lo que queda fuera o en silencio (antes del margen), / pico. */
async function soundBeforeCut(
  src: string,
  result: Pick<PolishResult, 'cutStart' | 'quiet'>,
  peakDb: number,
): Promise<number> {
  const a = await decodePcm(src);
  const end = Math.min(a.length, (result.cutStart + result.quiet) * SAMPLES);
  let loud = 0;
  for (let j = 0; j < end; j++) loud = Math.max(loud, Math.abs(a[j]!));
  return loud / 10 ** (peakDb / 20);
}

/**
 * `trim: false` sólo nivela el volumen (no recorta silencios): el respaldo cuando recortar no se
 * verifica, para que ningún audio quede con el nivel crudo de Google (pico ~0 dB, satura).
 */
export async function polishFile(
  src: string,
  dest: string,
  options: { trim?: boolean } = {},
): Promise<PolishOutcome> {
  const { readFileSync, writeFileSync, rmSync } = await import('node:fs');
  const before = await measureClip(src);
  const trim = options.trim ?? true;
  const result = polishMp3(
    readFileSync(src),
    trim ? before : { ...before, lead: 0, tail: 0 },
  );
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
          : after.peak > PEAK_CEILING_DB + 1
            ? `pico ${after.peak} dB`
            : null;
    if (why) return { ok: false, why };
    // Lo que se recorta adelante tiene que ser silencio de verdad (nada de la voz).
    const cutAway = await soundBeforeCut(src, result, before.peak);
    if (cutAway > CUT_SILENCE_MAX)
      return { ok: false, why: `recortaría sonido (${cutAway.toFixed(3)} del pico)` };
    // La voz tiene que ser la misma muestra por muestra (sólo cambian el volumen y los silencios).
    const deviation = await polishDeviation(src, tmp, result);
    if (deviation > FIDELITY_MAX) return { ok: false, why: `distinto del original (${deviation.toFixed(3)})` };
    writeFileSync(dest, result.data);
    return { ok: true, result, before, after };
  } finally {
    rmSync(tmp, { force: true });
  }
}
