import { soundsAlike } from '../../shared/homophones';
import { kanaToRomaji } from '../../shared/japanese';
import { ARCADE, createChallengeStream } from '../../shared/arcade';
import { rankedExercises } from '../../shared/coachSession';
import { coachText } from '../../shared/coachText';
import { CURRICULUM_PATH } from '../index';
import { A2_EXPANSION_PATH } from '../a2-expansion';
import { B1_PATH } from '../b1';
import { B2_PATH } from '../b2';
import { JA_B1_PATH, JA_PATH, jaRomaji } from '../ja-course';
import { jaBankReadings, rankedBankWords } from '../ranked-bank';
import { ZH_PATH } from '../zh-course';

const paths = [...CURRICULUM_PATH, ...A2_EXPANSION_PATH, ...B1_PATH, ...B2_PATH, ...ZH_PATH];

test('dos palabras del contenido con la misma pronunciación están en la lista', () => {
  const groups = new Map<string, { language: string; texts: Set<string> }>();
  for (const { language, unit } of paths)
    for (const w of unit.words) {
      const sound = w.ipa ?? w.romanization;
      if (!sound) continue;
      const g = groups.get(`${language}|${sound}`) ?? { language, texts: new Set<string>() };
      groups.set(`${language}|${sound}`, { ...g, texts: g.texts.add(w.text) });
    }
  const missing = [...groups.values()].flatMap(({ language, texts }) =>
    [...texts].flatMap((a) => [...texts].filter((b) => a < b && !soundsAlike(language, a, b))),
  );
  expect(missing).toEqual([]);
});

test('japonés: las palabras del curso y del banco de Ranked que suenan igual están en la lista', () => {
  const bank = new Map(jaBankReadings());
  const sounds = new Map<string, Set<string>>();
  for (const text of [
    ...[...JA_PATH, ...JA_B1_PATH].flatMap((u) => u.unit.words.map((w) => w.text)),
    ...rankedBankWords('ja').map((w) => w.text),
  ]) {
    const sound = (bank.get(text) ?? jaRomaji(text) ?? kanaToRomaji(text))
      .toLowerCase()
      .normalize('NFD')
      .replace(/\u0304/g, (_, at, all: string) => (all[at - 1] === 'o' ? 'u' : all[at - 1]!))
      .replace(/oo/g, 'ou');
    sounds.set(sound, (sounds.get(sound) ?? new Set()).add(text));
  }
  const missing = [...sounds.values()].flatMap((texts) =>
    [...texts].flatMap((a) => [...texts].filter((b) => a < b && !soundsAlike('ja', a, b))),
  );
  expect(missing).toEqual([]);
});

test('ninguna lección ofrece una opción que suena igual que el audio', () => {
  const bad = paths.flatMap(({ language, lessons }) =>
    lessons.flatMap((l) =>
      l.exercises.flatMap((e) => {
        const p = e.payload;
        if (p.type !== 'listen_choice') return [];
        return p.options.filter((o) => o !== e.answer && soundsAlike(language, p.audioText, o));
      }),
    ),
  );
  expect(bad).toEqual([]);
});

test('palabra por palabra, y sólo en su idioma', () => {
  expect(soundsAlike('en', 'Meet', 'meat')).toBe(true);
  expect(soundsAlike('en', 'the sea', 'the see')).toBe(true);
  expect(soundsAlike('fr', 'la mer', 'la mère')).toBe(true);
  expect(soundsAlike('fr', 'la mer', 'le maire')).toBe(false);
  expect(soundsAlike('en', 'book', 'look')).toBe(false);
  expect(soundsAlike('es', 'two', 'too')).toBe(false);
});

const W = (text: string, translationEs: string) => ({ id: text, text, translationEs, level: 'A1' });
const WORDS = [
  W('meet', 'conocer'),
  W('meat', 'carne'),
  W('book', 'libro'),
  W('dog', 'perro'),
  W('house', 'casa'),
];

test('Ranked: suena «meet» y «carne» nunca es una opción', () => {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stream = createChallengeStream(WORDS, [], random, ARCADE, { language: 'en' });
  stream.ensure(400);
  const audios = stream.challenges.flatMap((c) => (c.kind === 'audio' ? [c] : []));
  expect(audios.some((c) => c.prompt === 'meet')).toBe(true);
  for (const c of audios) {
    if (c.prompt === 'meet') expect(c.options).not.toContain('carne');
    if (c.prompt === 'meat') expect(c.options).not.toContain('conocer');
    expect(c.options).toHaveLength(ARCADE.audioOptions);
  }
});

test('Coach: el audio de un error de Ranked tampoco la ofrece', () => {
  const mistake = (id: number, prompt: string, expected: string) =>
    ({ id, kind: 'audio', prompt, expected, given: null, opponent: null }) as const;
  const [first] = rankedExercises(
    [mistake(1, 'meet', 'conocer'), mistake(2, 'meat', 'carne')],
    's',
    coachText('es'),
    1,
    WORDS.map((w) => ({ text: w.text, translation: w.translationEs })),
    true,
    'en',
  );
  const p = first!.exercise.payload;
  expect('options' in p && [...p.options].sort()).toEqual(['casa', 'conocer', 'libro', 'perro']);
});
