import { jaFold, jaTokens, isJapaneseText, romajiToKana } from '@shared/japanese';

import { JA_B1_PATH, JA_PATH, jaExtraReadings, jaRomaji } from '../../../../content/ja-course';
import { JA_EXTRA_READINGS } from '../jaExtraReadings.generated';
import {
  applyJaCandidate,
  buildJaImeIndex,
  jaComposition,
  jaImeCandidates,
  type JaDictionary,
} from '../japaneseIme';

const small: JaDictionary = new Map([
  ['食べます', 'tabemasu'],
  ['行きます', 'ikimasu'],
  ['学生', 'gakusei'],
  ['は', 'wa'],
  ['を', 'o'],
  ['コーヒー', 'kōhī'],
  ['お茶', 'ocha'],
  ['金曜日', "kin'yōbi"],
]);
const index = buildJaImeIndex(small);

const pick = (value: string, text: string) => {
  const c = jaImeCandidates(index, jaComposition(value).text).find((x) => x.hanzi === text);
  if (!c) throw new Error(`sin ${text} para «${value}»`);
  return applyJaCandidate(value, c);
};

/** Lo que alguien escribe con el teclado normal: sin macrones. */
const ascii = (romaji: string, long = 'ou') =>
  romaji
    .replace(/ā/g, 'aa')
    .replace(/ī/g, 'ii')
    .replace(/ū/g, 'uu')
    .replace(/ē/g, 'ee')
    .replace(/ō/g, long);

describe('romaji → kana (como un teclado japonés)', () => {
  it.each([
    ['tabemashita', 'たべました'],
    ['konnichiha', 'こんにちは'],
    ["kin'en", 'きんえん'],
    ['matcha', 'まっちゃ'],
    ['gakkou', 'がっこう'],
    ['shinbun', 'しんぶん'],
    ['onna', 'おんな'],
    ['hon', 'ほん'],
    ['wo', 'を'],
    ['si', 'し'],
  ])('%s → %s', (romaji, kana) => expect(romajiToKana(romaji)).toBe(kana));

  it('katakana con vocales largas por repetición, guion o macrón', () => {
    expect(romajiToKana('koohii', true)).toBe('コーヒー');
    expect(romajiToKana('ko-hi-', true)).toBe('コーヒー');
    expect(romajiToKana('kōhī', true)).toBe('コーヒー');
  });

  it('a medio escribir (consonante suelta) no da kana', () => {
    expect(romajiToKana('tabek')).toBeNull();
  });
});

describe('teclado japonés', () => {
  it('la palabra del curso, el hiragana y el katakana de lo escrito', () => {
    const list = jaImeCandidates(index, 'gakusei').map((c) => c.hanzi);
    expect(list.slice(0, 2)).toEqual(['学生', 'がくせい']);
    expect(list).toContain('ガクセイ');
  });

  it('formas que no están en el banco: kanji + el resto en hiragana', () => {
    let v = 'tabemashita';
    v = pick(v, '食');
    expect(v).toBe('食bemashita');
    v = pick(v, 'べました');
    expect(v).toBe('食べました');
    expect(pick(pick('itte', '行'), 'って')).toBe('行って');
  });

  it('frases: partículas, palabras y lo que sigue', () => {
    let v = 'gakuseiwa';
    v = pick(v, '学生');
    expect(v).toBe('学生wa');
    v = pick(v, 'は');
    expect(v).toBe('学生は');
    expect(jaComposition('学生は ocha').text).toBe('ocha');
    // El espacio que se escribió queda (la corrección no lo mira).
    expect(pick('学生は ocha', 'お茶')).toBe('学生は お茶');
  });

  it('sin macrones ni apóstrofos: koohii, kinyoubi', () => {
    expect(jaImeCandidates(index, 'koohii')[0]!.hanzi).toBe('コーヒー');
    expect(jaImeCandidates(index, 'kinyoubi')[0]!.hanzi).toBe('金曜日');
    // Palabra a medio escribir.
    expect(jaImeCandidates(index, 'kinyo').map((c) => c.hanzi)).toContain('金曜日');
  });

  it('nada escrito, nada que ofrecer', () => {
    expect(jaImeCandidates(index, '')).toEqual([]);
    expect(jaImeCandidates(index, '  ')).toEqual([]);
  });
});

describe('cubre todo el curso de japonés', () => {
  // Como en la app (SessionLanguageProvider): el banco de palabras más las lecturas generadas.
  const dict: JaDictionary = new Map([
    ...JA_EXTRA_READINGS,
    ...[...JA_PATH, ...JA_B1_PATH]
      .flatMap((p) => p.unit.words)
      .flatMap((w) => (w.romanization ? [[w.text, w.romanization] as const] : [])),
  ]);

  it('las lecturas generadas están al día (npm run content:ja-ime)', () => {
    expect(Object.fromEntries(JA_EXTRA_READINGS)).toEqual(jaExtraReadings());
  });
  const full = buildJaImeIndex(dict);

  /** Escribe el romaji de la palabra y elige, cada vez, la opción más larga que sigue a la palabra. */
  const type = (token: string, long = 'ou'): string => {
    let v = ascii(jaRomaji(token) ?? '', long).replace(/\s+/g, '');
    for (let step = 0; step < 6 && jaComposition(v).text; step++) {
      const done = v.slice(0, jaComposition(v).start);
      const rest = token.slice(done.length);
      const best = jaImeCandidates(full, jaComposition(v).text)
        .filter((c) => rest.startsWith(c.hanzi))
        .sort((a, b) => b.hanzi.length - a.hanzi.length)[0];
      if (!best) break;
      v = applyJaCandidate(v, best);
    }
    return v;
  };

  const tokens = [
    ...new Set(
      [...JA_PATH, ...JA_B1_PATH]
        .flatMap((p) => p.lessons.flatMap((l) => l.exercises))
        .filter((e) => e.type === 'translate_write' || e.type === 'short_answer')
        .flatMap((e) => (isJapaneseText(e.answer) ? jaTokens(e.answer) : [])),
    ),
  ];

  it('toda palabra de las respuestas escritas se arma con la barra', () => {
    expect(tokens.length).toBeGreaterThan(200);
    // ō se escribe ou (とうきょう) u oo (とおい): vale cualquiera de las dos.
    const missing = tokens.filter((t) => !/\d/.test(t) && type(t) !== t && type(t, 'oo') !== t);
    expect(missing).toEqual([]);
  });

  it('y siempre queda, al menos, el hiragana que la corrección acepta', () => {
    for (const t of tokens) {
      const romaji = ascii(jaRomaji(t) ?? '').replace(/\s+/g, '');
      if (!romaji) continue;
      const hira = romajiToKana(romaji);
      expect([t, hira && jaFold(hira) === jaFold(romaji)]).toEqual([t, true]);
    }
  });
});
