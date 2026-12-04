/**
 * Auditoría de los audios de Ranked (preguntas «Escuchá»): mide cada MP3 de build/tts/ con ffmpeg y
 * marca los que pueden no entenderse o tardar en sonar.
 *
 *   FFMPEG=<ruta> npx tsx scripts/audit-ranked-audio.ts [--lang=en,it] [--json=salida.json]
 *
 * Qué mide: silencio al principio (lo que tarda en oírse la voz), voz efectiva, volumen (LUFS y
 * pico), y si el texto no tiene audio (suena la voz del teléfono).
 */
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { RANKED_BANK_LANGUAGES, pictureWords, rankedBankWords } from '../content/ranked-bank';
import {
  TTS_VOICES,
  spokenText,
  ttsClipPath,
  ttsKey,
  ttsSpeechText,
  ttsVoiceFolder,
} from '../shared/tts';

import { ALL_PATHS } from './build-tts';
import { type MeasureReport, measureClip } from './tts-polish';

const OUT = join(process.cwd(), 'build', 'tts');
const args = process.argv.slice(2);
const option = (name: string) =>
  args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const onlyLangs = option('lang')?.split(',').filter(Boolean);

interface Row extends Partial<MeasureReport> {
  language: string;
  text: string;
  speech: string;
  source: string;
  file: string | null;
  issues: string[];
}

function rankedTexts(): { language: string; text: string; source: string }[] {
  const seen = new Set<string>();
  const out: { language: string; text: string; source: string }[] = [];
  const add = (language: string, raw: string, source: string) => {
    const text = spokenText(raw);
    if (!text || !TTS_VOICES[language]) return;
    if (onlyLangs && !onlyLangs.includes(language)) return;
    const id = `${language}\u0000${text}`;
    if (seen.has(id)) return;
    seen.add(id);
    out.push({ language, text: raw, source });
  };
  for (const unit of ALL_PATHS)
    for (const w of unit.unit.words) add(unit.language, w.text, 'curso');
  for (const language of RANKED_BANK_LANGUAGES) {
    for (const w of rankedBankWords(language)) add(language, w.text, 'banco');
    for (const w of pictureWords(language)) add(language, w.text, 'imagen');
  }
  return out;
}

async function pool<T>(items: T[], n: number, fn: (item: T) => Promise<void>) {
  let i = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < items.length) await fn(items[i++]!);
    }),
  );
}

const HAN = /\p{Script=Han}/u;

async function main() {
  const texts = rankedTexts();
  const rows: Row[] = [];
  let done = 0;
  await pool(texts, 12, async ({ language, text, source }) => {
    const cfg = TTS_VOICES[language]!;
    const spoken = spokenText(text);
    const path = join(OUT, ttsClipPath(language, ttsVoiceFolder(cfg, 'a'), ttsKey(spoken)));
    const row: Row = {
      language,
      text,
      speech: ttsSpeechText(text),
      source,
      file: null,
      issues: [],
    };
    if (!existsSync(path)) row.issues.push('sin audio neural (voz del teléfono)');
    else {
      row.file = path;
      Object.assign(row, await measureClip(path));
    }
    rows.push(row);
    if (++done % 1000 === 0) console.error(`${done}/${texts.length}`);
  });

  // Umbrales relativos por idioma (cada voz tiene su nivel).
  const byLang = new Map<string, Row[]>();
  for (const r of rows) byLang.set(r.language, [...(byLang.get(r.language) ?? []), r]);
  const median = (xs: number[]) => {
    const s = [...xs].sort((a, b) => a - b);
    return s.length ? s[Math.floor(s.length / 2)]! : 0;
  };
  for (const [language, list] of byLang) {
    const measured = list.filter((r) => r.file);
    const lufsMedian = median(measured.flatMap((r) => (r.lufs != null ? [r.lufs] : [])));
    const meanMedian = median(measured.map((r) => r.mean!));
    for (const r of measured) {
      const units = HAN.test(r.speech)
        ? [...r.speech].filter((c) => HAN.test(c)).length * 2.5
        : r.speech.replace(/[^\p{L}]/gu, '').length;
      if (r.peak! < -20 || r.voiced! < 0.18) r.issues.push('mudo o casi');
      else if (r.mean! < meanMedian - 6) r.issues.push(`bajo (${r.mean} dB vs ${meanMedian})`);
      if (r.lufs != null && r.lufs < lufsMedian - 6)
        r.issues.push(`flojo (${r.lufs} LUFS vs ${lufsMedian})`);
      if (r.peak! >= -0.1) r.issues.push('satura');
      if (units >= 4 && r.voiced! / units < 0.045)
        r.issues.push(`apurado (${(r.voiced! / units).toFixed(3)} s/letra)`);
      if (r.voiced! > 2 + units * 0.2) r.issues.push(`largo (${r.voiced!.toFixed(1)} s)`);
    }
    const leads = measured.map((r) => r.lead!);
    console.log(
      `${language}: ${list.length} palabras · sin audio ${list.length - measured.length} · ` +
        `silencio inicial mediana ${median(leads).toFixed(3)} s (máx ${Math.max(...leads).toFixed(3)}) · ` +
        `LUFS mediana ${lufsMedian} · marcados ${measured.filter((r) => r.issues.length).length}`,
    );
  }
  const json = option('json');
  if (json) writeFileSync(json, JSON.stringify(rows, null, 1));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
