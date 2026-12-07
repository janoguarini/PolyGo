/**
 * Voces neurales: junta todo lo que la app dice en voz alta, lo sintetiza con Google Cloud
 * Text-to-Speech (Chirp 3: HD) y lo sube al bucket público `tts` de Supabase. Contrato: shared/tts.ts.
 *
 *   npm run tts -- --dry-run            cuenta textos y caracteres (no llama a nadie)
 *   npm run tts -- --generate           genera los MP3 que falten en build/tts/ (GOOGLE_TTS_API_KEY)
 *   npm run tts -- --upload             sube build/tts/ a Supabase (SUPABASE_SERVICE_ROLE_KEY)
 *   npm run tts -- --polish             pule los crudos de Google (tanda 2) en la tanda actual (sin llamar a Google)
 *   Opciones: --lang=en,it  sólo esos idiomas · --limit=20  como mucho N audios nuevos por idioma
 *             --rate=0.85  velocidad de la voz al generar (palabras sueltas que salen muy rápidas)
 *
 * Es incremental: nunca vuelve a generar un audio que ya está en build/tts/ ni a subir uno que ya
 * está en el bucket. El manifest de cada idioma lista sólo lo que de verdad se generó.
 * Todo audio que se guarda pasa por scripts/tts-polish.ts (sin silencio inicial, volumen parejo):
 * hace falta ffmpeg (variable FFMPEG) sólo para medir; los MP3 no se vuelven a codificar.
 * Las claves se leen de .env (el script npm lo carga con --env-file); nunca van en la app.
 */
import { execFile } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, relative } from 'node:path';

import { CURRICULUM_PATH, type PathUnit } from '../content';
import { A2_EXPANSION_PATH } from '../content/a2-expansion';
import { B1_PATH } from '../content/b1';
import { B2_PATH } from '../content/b2';
import { COMPREHENSION_PATH, ITEM_REGISTRY_PATH } from '../content/comprehension';
import { enSrcCourse } from '../content/en-src/course';
import { EN_SOURCES } from '../content/en-src/localize';
import { ES_B1_PATH, ES_PATH } from '../content/es-course';
import { DE_B1_PATH, DE_PATH } from '../content/de-course';
import { JA_B1_PATH, JA_PATH } from '../content/ja-course';
import { FR_B1_PATH, FR_PATH } from '../content/fr-course';
import { IT_B1_PATH, IT_PATH } from '../content/it-course';
import { PT_B1_PATH, PT_PATH } from '../content/pt-course';
import {
  RANKED_BANK_LANGUAGES,
  advancedWords,
  pictureWords,
  rankedBankWords,
} from '../content/ranked-bank';
import { ZH_B1_PATH, ZH_PATH } from '../content/zh-course';
import { syllables } from '../content/zh-pinyin';
import {
  TTS_BUCKET,
  TTS_MANIFEST_VERSION,
  TTS_VOICES,
  spokenText,
  ttsClipPath,
  ttsInput,
  ttsKey,
  ttsManifestPath,
  ttsSpeechText,
  ttsVoiceFolder,
  type TtsManifest,
  type TtsSlot,
} from '../shared/tts';

import { polishFile } from './tts-polish';

const OUT = join(process.cwd(), 'build', 'tts');
const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const option = (name: string) =>
  args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const onlyLangs = option('lang')?.split(',').filter(Boolean);
const limit = option('limit') ? Number(option('limit')) : Infinity;
const speakingRate = option('rate') ? Number(option('rate')) : undefined;

/**
 * Todo el contenido de los cursos (cada tramo se publicó con su propio generador de SQL). Un texto que
 * esté en varios tramos se genera una sola vez.
 */
export const ALL_PATHS: readonly PathUnit[] = [
  ...CURRICULUM_PATH,
  ...A2_EXPANSION_PATH,
  ...COMPREHENSION_PATH,
  ...ITEM_REGISTRY_PATH,
  ...IT_PATH,
  ...IT_B1_PATH,
  ...FR_PATH,
  ...FR_B1_PATH,
  ...PT_PATH,
  ...PT_B1_PATH,
  ...ZH_PATH,
  ...ZH_B1_PATH,
  ...ES_PATH,
  ...ES_B1_PATH,
  // Alemán A1–B1 (oculto en la app hasta una versión futura; docs/DE_A1_A2.md, docs/DE_B1.md).
  ...DE_PATH,
  ...DE_B1_PATH,
  ...JA_PATH,
  ...JA_B1_PATH,
  ...B1_PATH,
  ...B2_PATH,
  // Inglés para hablantes de portugués, italiano y francés: mismo inglés, pistas en otro idioma.
  ...EN_SOURCES.flatMap((source) =>
    enSrcCourse(source).path.map((u) => ({ ...u, language: 'en' })),
  ),
];

interface Clip {
  language: string;
  slot: TtsSlot;
  key: string;
  /** Lo que la app pide (de acá sale la clave). */
  text: string;
  /** Lo que se sintetiza: sin pistas entre paréntesis y, en chino, el hanzi de un pinyin. */
  speech: string;
}

const HAN = /\p{Script=Han}/u;
const hanCount = (s: string) => [...s].filter((c) => HAN.test(c)).length;

/** Todo lo que la app pronuncia, por idioma y hablante (sin repetir). */
export function collectClips(): Clip[] {
  const clips = new Map<string, Clip>();
  /** `hanzi`: en chino, las formas en caracteres del mismo ejercicio (para decir un pinyin). */
  const add = (
    language: string,
    slot: TtsSlot,
    raw: string | null | undefined,
    hanzi: readonly string[] = [],
  ) => {
    if (!raw || !TTS_VOICES[language]) return;
    const text = spokenText(raw);
    if (!text) return;
    let speech = ttsSpeechText(raw);
    // La voz china lee mal el pinyin («wǒ wǎnshang kàn diànshì»): se dice la misma frase en
    // caracteres, la del ejercicio con tantos caracteres como sílabas. Sin pareja, no lleva audio.
    if (language === 'zh' && speech && !HAN.test(speech)) {
      const count = syllables(speech)?.length;
      speech = (count && hanzi.find((h) => hanCount(h) === count)) || '';
    }
    if (!speech) return;
    const key = ttsKey(text);
    const id = `${language}/${slot}/${key}`;
    if (!clips.has(id)) clips.set(id, { language, slot, key, text, speech });
  };

  for (const { language, unit, lessons } of ALL_PATHS) {
    // Palabras: «escuchar» en el feedback, la palabra del día y las preguntas de audio de Ranked.
    for (const w of unit.words) add(language, 'a', w.text);
    for (const lesson of lessons) {
      for (const e of lesson.exercises) {
        const p = e.payload;
        if (p.type === 'translation_choice') add(language, 'a', p.word);
        if (p.type === 'listen_choice') add(language, 'a', p.audioText);
        if (p.type === 'short_answer') add(language, 'a', p.question);
        if (p.type === 'match_pairs') for (const pair of p.pairs) add(language, 'a', pair.left);
        if (p.type === 'context_choice' && p.stimulus.kind === 'listening') {
          const voiceOf = new Map(p.stimulus.speakers.map((s) => [s.name, s.voice]));
          for (const line of p.stimulus.lines) {
            add(language, voiceOf.get(line.speaker) ?? 'a', line.text);
          }
        }
        // La respuesta correcta se puede escuchar en el resumen (salvo si está en español).
        if (e.type !== 'translation_choice' && e.type !== 'context_choice') {
          const answers = [e.answer, ...(e.acceptedAnswers ?? [])];
          const hanzi = answers.filter((a) => HAN.test(a));
          for (const a of answers) add(language, 'a', a, hanzi);
        }
      }
    }
  }
  // Banco de Ranked (palabras avanzadas y las del microjuego «Imagen»): preguntas de audio.
  for (const language of RANKED_BANK_LANGUAGES) {
    for (const words of [rankedBankWords, advancedWords, pictureWords]) {
      for (const w of words(language)) add(language, 'a', w.text);
    }
  }
  return [...clips.values()].filter((c) => !onlyLangs || onlyLangs.includes(c.language));
}

const folderOf = (c: Clip) => ttsVoiceFolder(TTS_VOICES[c.language]!, c.slot);
const localPath = (c: Clip) => join(OUT, ttsClipPath(c.language, folderOf(c), c.key));

/**
 * Tanda con los audios crudos de Google (sin pulir). El pulido parte SIEMPRE de acá, nunca de una
 * tanda ya pulida: volver a pulir un pulido acumula los cambios (y la tanda 3 salió dañada).
 * Cada audio que se pide a Google de nuevo también se guarda acá, crudo.
 */
const RAW_REVISION = 2;

function rawPath(c: Clip): string {
  const voice = TTS_VOICES[c.language]!.voices[c.slot];
  return join(OUT, ttsClipPath(c.language, `${voice}-r${RAW_REVISION}`, c.key));
}

/** El mismo audio sin pulir (para reusarlo si estaba bien y no cambió el texto). */
function previousPath(c: Clip): string | null {
  const cfg = TTS_VOICES[c.language]!;
  const rev = cfg.revision ?? 1;
  if (rev <= 1) return null;
  if (rev > RAW_REVISION) return rawPath(c);
  return join(OUT, ttsClipPath(c.language, cfg.voices[c.slot], c.key));
}

function report(clips: Clip[]) {
  const byLang = new Map<string, { a: number; b: number; chars: number; pending: number }>();
  for (const c of clips) {
    const r = byLang.get(c.language) ?? { a: 0, b: 0, chars: 0, pending: 0 };
    r[c.slot]++;
    const exists = existsSync(localPath(c));
    if (!exists) {
      r.pending++;
      r.chars += ttsInput(c.speech).length;
    }
    byLang.set(c.language, r);
  }
  let total = 0;
  console.log('idioma  voz a  voz b  por generar  caracteres por generar');
  for (const [lang, r] of [...byLang].sort()) {
    total += r.chars;
    console.log(
      `${lang.padEnd(6)}  ${String(r.a).padStart(5)}  ${String(r.b).padStart(5)}  ${String(r.pending).padStart(11)}  ${String(r.chars).padStart(10)}`,
    );
  }
  console.log(`Total de caracteres por generar: ${total.toLocaleString('es')}`);
}

// ---------- Google Cloud Text-to-Speech ----------

const GOOGLE = 'https://texttospeech.googleapis.com/v1';

async function checkVoices(key: string, languages: string[]) {
  for (const lang of languages) {
    const cfg = TTS_VOICES[lang]!;
    const res = await fetch(`${GOOGLE}/voices?languageCode=${cfg.googleLocale}&key=${key}`);
    if (!res.ok) throw new Error(`voices.list ${lang}: HTTP ${res.status} ${await res.text()}`);
    const names = new Set(((await res.json()).voices ?? []).map((v: { name: string }) => v.name));
    for (const name of Object.values(cfg.voices)) {
      if (!names.has(name)) {
        const chirp = [...names].filter((n) => String(n).includes('Chirp3-HD')).join(', ');
        throw new Error(`La voz ${name} no existe en ${cfg.googleLocale}. Disponibles: ${chirp}`);
      }
    }
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ---------- Control de cada audio ----------
//
// Chirp 3 HD a veces devuelve silencio (o un soplido) para una palabra suelta: «Sì», «sim», «qui»…
// Pasa al azar, así que cada audio se mide con ffmpeg y, si no tiene voz de verdad, se pide de nuevo
// con otra forma de escribir lo mismo. ffmpeg: la variable FFMPEG o el que esté en el PATH.

const FFMPEG = process.env.FFMPEG?.trim() || 'ffmpeg';

export interface ClipCheck {
  ok: boolean;
  /** Segundos con voz (sin los silencios). */
  speech: number;
  /** Pico de volumen en dB (un audio mudo queda por debajo de −30). */
  peak: number;
  why?: string;
}

/** Mide un MP3: cuánto tiene de voz y qué tan fuerte. */
export async function checkClip(file: string, speech: string): Promise<ClipCheck> {
  const log = await new Promise<string>((resolve, reject) =>
    execFile(
      FFMPEG,
      [
        '-hide_banner',
        '-i',
        file,
        '-af',
        'silencedetect=n=-45dB:d=0.15,volumedetect',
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
  const peak = Number(/max_volume: (-?[\d.]+) dB/.exec(log)?.[1] ?? -99);
  let silence = 0;
  for (const m of log.matchAll(/silence_duration: ([\d.]+)/g)) silence += Number(m[1]);
  const starts = [...log.matchAll(/silence_start: (-?[\d.]+)/g)].map((m) => Number(m[1]));
  const ends = log.match(/silence_end/g)?.length ?? 0;
  if (starts.length > ends) silence += duration - starts[starts.length - 1]!;
  const voiced = Math.max(0, duration - silence);
  // Tope generoso para atrapar audios que se van de largo (la voz inventa o repite).
  const units = hanCount(speech) * 2.5 + speech.replace(HAN, '').length;
  const longest = 2 + units * 0.2;
  const why =
    peak < -20
      ? `mudo (pico ${peak} dB)`
      : voiced < 0.18
        ? `sin voz (${voiced.toFixed(2)} s)`
        : voiced > longest
          ? `demasiado largo (${voiced.toFixed(1)} s)`
          : undefined;
  return { ok: !why, speech: voiced, peak, why };
}

/** Formas de pedir lo mismo, en orden: la de siempre primero. */
function attempts(speech: string): { text?: string; markup?: string }[] {
  const bare = speech.replace(/[.!?。！？…]+$/u, '');
  const lower = bare.toLocaleLowerCase();
  const forms = [
    { text: ttsInput(speech) },
    { text: bare },
    { text: `${bare}!` },
    { markup: `[pause short] ${bare}.` },
    { text: `${lower}.` },
    { text: lower },
    { markup: `[pause short] ${lower}.` },
  ];
  // Cada forma dos veces: la falla es al azar.
  const seen = new Set<string>();
  const unique = forms.filter((f) => {
    const id = JSON.stringify(f);
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
  return [...unique, ...unique];
}

/** Pedidos a Google a la vez (el cupo por minuto de Chirp 3 HD es bajo). */
let inFlight = 0;
const waiting: (() => void)[] = [];
async function withSlot<T>(run: () => Promise<T>): Promise<T> {
  while (inFlight >= 3) await new Promise<void>((resolve) => waiting.push(resolve));
  inFlight++;
  try {
    return await run();
  } finally {
    inFlight--;
    waiting.shift()?.();
  }
}

async function synthesize(
  key: string,
  c: Clip,
  input: { text?: string; markup?: string } = { text: ttsInput(c.speech) },
): Promise<Buffer> {
  const cfg = TTS_VOICES[c.language]!;
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`${GOOGLE}/text:synthesize?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input,
        voice: { languageCode: cfg.googleLocale, name: cfg.voices[c.slot] },
        audioConfig: {
          audioEncoding: 'MP3',
          sampleRateHertz: 24000,
          ...(speakingRate ? { speakingRate } : {}),
        },
      }),
    });
    if (res.ok) return Buffer.from((await res.json()).audioContent, 'base64');
    // 429: cupo por minuto de Google; se espera y se sigue (hasta ~8 minutos en total).
    if ((res.status === 429 || res.status >= 500) && attempt < 10) {
      await sleep(Math.min(60_000, 1000 * 2 ** attempt));
      continue;
    }
    throw new Error(
      `synthesize «${c.text}» (${c.language}/${c.slot}): HTTP ${res.status} ${await res.text()}`,
    );
  }
}

async function pool<T>(items: T[], size: number, run: (item: T) => Promise<void>) {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) await run(items[next++]!);
    }),
  );
}

function writeManifests(clips: Clip[]) {
  const languages = [...new Set(clips.map((c) => c.language))];
  for (const language of languages) {
    const cfg = TTS_VOICES[language]!;
    const generated = clips.filter((c) => c.language === language && existsSync(localPath(c)));
    const manifest: TtsManifest = {
      version: TTS_MANIFEST_VERSION,
      language,
      // La app arma la ruta con esto: la carpeta de la tanda, no el nombre de Google.
      voices: { a: ttsVoiceFolder(cfg, 'a'), b: ttsVoiceFolder(cfg, 'b') },
      keys: {
        a: generated
          .filter((c) => c.slot === 'a')
          .map((c) => c.key)
          .sort(),
        b: generated
          .filter((c) => c.slot === 'b')
          .map((c) => c.key)
          .sort(),
      },
    };
    const path = join(OUT, ttsManifestPath(language));
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, JSON.stringify(manifest));
    console.log(
      `manifest ${language}: ${manifest.keys.a.length} + ${manifest.keys.b.length} audios`,
    );
  }
}

async function generate(clips: Clip[]) {
  const key = process.env.GOOGLE_TTS_API_KEY?.trim();
  if (!key) throw new Error('Falta GOOGLE_TTS_API_KEY en .env');
  const languages = [...new Set(clips.map((c) => c.language))];
  await checkVoices(key, languages);
  // --redo=archivo.json: ["it/a/<clave>", …] audios que hay que volver a pedir aunque midan bien
  // (p. ej. los que el reconocimiento de voz marcó porque dicen otra cosa).
  const redoFile = option('redo');
  const redo = new Set<string>(redoFile ? JSON.parse(readFileSync(redoFile, 'utf8')) : []);
  const pending = languages.flatMap((lang) =>
    clips.filter((c) => c.language === lang && !existsSync(localPath(c))).slice(0, limit),
  );
  console.log(`Por preparar: ${pending.length} audios…`);
  let done = 0;
  let reused = 0;
  let made = 0;
  const failed: { id: string; text: string; speech: string; why: string }[] = [];
  await pool(pending, 6, async (c) => {
    const id = `${c.language}/${c.slot}/${c.key}`;
    const path = localPath(c);
    mkdirSync(dirname(path), { recursive: true });
    const before = previousPath(c);
    // El audio de la tanda anterior sirve si se pidió el mismo texto y mide bien.
    // Desde la tanda 3 la anterior ya pidió el mismo texto (la 2 cambió paréntesis y pinyin).
    const sameRequest = c.speech === c.text || (TTS_VOICES[c.language]!.revision ?? 1) >= 3;
    if (
      before &&
      existsSync(before) &&
      sameRequest &&
      !redo.has(id) &&
      (await checkClip(before, c.speech)).ok
    ) {
      await saveClip(before, path);
      reused++;
    } else {
      let why = '';
      for (const input of attempts(c.speech)) {
        const mp3 = await withSlot(() => synthesize(key, c, input));
        const tmp = `${path}.tmp.mp3`;
        writeFileSync(tmp, mp3);
        const check = await checkClip(tmp, c.speech);
        if (check.ok) {
          // El crudo queda guardado: si el pulido cambia, se vuelve a pulir sin pedirlo otra vez.
          if ((TTS_VOICES[c.language]!.revision ?? 1) > RAW_REVISION) {
            mkdirSync(dirname(rawPath(c)), { recursive: true });
            copyFileSync(tmp, rawPath(c));
          }
          await saveClip(tmp, path);
          made++;
          why = '';
          break;
        }
        why = check.why ?? 'falló';
      }
      rmSync(`${path}.tmp.mp3`, { force: true });
      // Sin audio bueno, ese texto queda fuera del índice y la app usa la voz del teléfono.
      if (why) failed.push({ id, text: c.text, speech: c.speech, why });
    }
    if (++done % 500 === 0) console.log(`  ${done}/${pending.length}`);
  });
  console.log(`Reusados ${reused}, generados ${made}, sin audio bueno ${failed.length}.`);
  if (failed.length > 0) {
    writeFileSync(join(OUT, 'failed.json'), JSON.stringify(failed, null, 1));
    for (const f of failed.slice(0, 30)) console.log(`  ✗ ${f.id} «${f.text}»: ${f.why}`);
  }
  writeManifests(clips);
}

/** Guarda un audio pulido; si el pulido no se verifica, tal cual (nunca se pierde un audio). */
let polishFallbacks = 0;
/** Audios a los que sólo se les pudo nivelar el volumen (sin recortar silencios). */
let gainOnlyClips = 0;
async function saveClip(src: string, dest: string) {
  const attempt = (trim: boolean) =>
    polishFile(src, dest, { trim }).catch((err: unknown) => ({
      ok: false as const,
      why: err instanceof Error ? err.message.split('\n')[0]! : String(err),
    }));
  let outcome = await attempt(true);
  // Si recortar no se verifica, al menos el volumen (sin recortar silencios).
  if (!outcome.ok) {
    const gainOnly = await attempt(false);
    if (gainOnly.ok) {
      gainOnlyClips++;
      return;
    }
    outcome = { ok: false, why: `${outcome.why}; sólo volumen: ${gainOnly.why}` };
  }
  if (!outcome.ok) {
    copyFileSync(src, dest);
    polishFallbacks++;
    if (polishFallbacks <= 20) console.log(`  sin pulir ${relative(OUT, dest)}: ${outcome.why}`);
  }
}

/** Pasa los audios crudos (tanda 2) a la tanda actual, pulidos. No llama a Google. */
async function polish(clips: Clip[]) {
  const pending = clips.filter((c) => {
    const before = previousPath(c);
    return before && existsSync(before) && !existsSync(localPath(c));
  });
  console.log(`Por pulir: ${pending.length} audios…`);
  let done = 0;
  await pool(pending, 8, async (c) => {
    const path = localPath(c);
    mkdirSync(dirname(path), { recursive: true });
    await saveClip(previousPath(c)!, path);
    if (++done % 1000 === 0) console.log(`  ${done}/${pending.length}`);
  });
  const missing = clips.filter((c) => !existsSync(localPath(c))).length;
  console.log(
    `Pulidos ${pending.length - polishFallbacks} (${gainOnlyClips} sólo volumen), sin pulir (copiados tal cual) ${polishFallbacks}; ` +
      `sin audio en la tanda anterior: ${missing} (los genera --generate).`,
  );
  writeManifests(clips);
}

// ---------- Supabase Storage ----------

function filesUnder(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? filesUnder(full) : [full];
  });
}

async function upload() {
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !service)
    throw new Error('Faltan EXPO_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en .env');
  const all = filesUnder(OUT)
    .map((f) => relative(OUT, f).split('\\').join('/'))
    // Sólo audios y manifest de los idiomas del curso (nada de pruebas ni páginas sueltas).
    .filter((p) => /^[a-z]{2}\/(manifest\.json|[A-Za-z0-9-]+\/[0-9a-f]{14}\.mp3)$/.test(p))
    .filter((p) => Boolean(TTS_VOICES[p.split('/')[0]!]))
    // Sólo la tanda actual: las anteriores ya están en el bucket.
    .filter((p) => {
      const [lang, folder] = p.split('/');
      const cfg = TTS_VOICES[lang!]!;
      return (
        folder === 'manifest.json' ||
        folder === ttsVoiceFolder(cfg, 'a') ||
        folder === ttsVoiceFolder(cfg, 'b')
      );
    })
    .filter((p) => !onlyLangs || onlyLangs.includes(p.split('/')[0]!));
  // Los audios primero; los manifest al final (así nunca listan un audio que todavía no está).
  const clips = all.filter((p) => p.endsWith('.mp3'));
  const manifests = all.filter((p) => p.endsWith('manifest.json'));
  let uploaded = 0;
  let skipped = 0;
  const put = async (path: string, upsert: boolean) => {
    const isManifest = path.endsWith('.json');
    // Un corte de red no tira abajo toda la subida: hasta 4 intentos por archivo.
    const send = async (attempt = 1): Promise<Response> => {
      try {
        return await fetch(`${url}/storage/v1/object/${TTS_BUCKET}/${path}`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${service}`,
            apikey: service,
            'Content-Type': isManifest ? 'application/json' : 'audio/mpeg',
            // Un audio nunca cambia (la ruta lleva la voz y el hash del texto); el índice sí.
            'Cache-Control': isManifest ? 'max-age=300' : 'max-age=31536000, immutable',
            'x-upsert': upsert ? 'true' : 'false',
          },
          body: readFileSync(join(OUT, path)),
        });
      } catch (err) {
        if (attempt >= 4) throw err;
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
        return send(attempt + 1);
      }
    };
    const res = await send();
    if (res.ok) uploaded++;
    else if (
      !upsert &&
      (res.status === 409 || res.status === 400) &&
      /exists|Duplicate/i.test(await res.text())
    )
      skipped++;
    else throw new Error(`upload ${path}: HTTP ${res.status} ${await res.text()}`);
  };
  console.log(`Subiendo ${clips.length} audios y ${manifests.length} índices…`);
  await pool(clips, 8, (p) => put(p, false));
  await pool(manifests, 2, (p) => put(p, true));
  console.log(`Listo: ${uploaded} subidos, ${skipped} ya estaban.`);
}

async function main() {
  const clips = collectClips();
  if (flag('polish')) await polish(clips);
  if (flag('generate')) await generate(clips);
  if (flag('upload')) await upload();
  if (!flag('generate') && !flag('upload') && !flag('polish')) report(clips);
}

if (process.argv[1] && /build-tts/.test(process.argv[1])) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
