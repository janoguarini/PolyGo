import { isJapaneseText, jaFold, jaTokens } from '@shared/japanese';

import { JA_ALL_COURSE, JA_B1_PATH, JA_PATH, jaRomaji } from '../../../../content/ja-course';
import { jaRankedReadings } from '../../../../content/ja-ranked-readings';
import { jaBankReadings } from '../../../../content/ranked-bank';
import { JA_EXTRA_READINGS } from '../jaExtraReadings.generated';
import { JA_RANKED_READINGS } from '../jaRankedReadings.generated';
import { jaDisplaySegments, jaWordReading, type JaDictionary } from '../jaReadings';

const small: JaDictionary = new Map([
  ['食べます', 'tabemasu'],
  ['行きます', 'ikimasu'],
  ['来ます', 'kimasu'],
  ['学生', 'gakusei'],
  ['東京', 'Tōkyō'],
  ['3時', 'sanji'],
]);

describe('romaji encima del japonés', () => {
  it('una palabra por espacio, con sus signos y su romaji', () => {
    expect(jaDisplaySegments('わたし は 学生 です。', small)).toEqual([
      { text: 'わたし', reading: 'watashi' },
      { text: 'は', reading: 'wa' },
      { text: '学生', reading: 'gakusei' },
      { text: 'です。', reading: 'desu' },
    ]);
  });

  it('formas que no están en el banco: kanji con la lectura de su palabra + kana', () => {
    expect(jaWordReading('食べました', small)).toBe('tabemashita');
    expect(jaWordReading('行って', small)).toBe('itte');
    expect(jaWordReading('来る', small)).toBe('kuru');
    expect(jaWordReading('来ない', small)).toBe('konai');
    expect(jaWordReading('来ました', small)).toBe('kimashita');
  });

  it('nombres, números con contador y partículas', () => {
    expect(jaWordReading('東京', small)).toBe('Tōkyō');
    expect(jaWordReading('3時', small)).toBe('sanji');
    expect(jaWordReading('を', small)).toBe('o');
    expect(jaWordReading('へ', small)).toBe('e');
  });

  it('lo que no se puede leer va sin romaji', () => {
    expect(jaWordReading('鷲', small)).toBeNull();
    expect(jaWordReading('5', small)).toBeNull();
  });
});

describe('todo el japonés del curso lleva su romaji', () => {
  // Como en la app (SessionLanguageProvider): banco de palabras + lecturas generadas.
  const dict: JaDictionary = new Map([
    ...JA_EXTRA_READINGS,
    ...JA_ALL_COURSE.flatMap((l) => l.units.flatMap((u) => u.unit.words)).flatMap((w) =>
      w.romanization ? [[w.text, w.romanization] as const] : [],
    ),
  ]);

  const texts = new Set<string>();
  const collect = (value: unknown) => {
    if (typeof value === 'string') {
      if (isJapaneseText(value)) texts.add(value);
    } else if (Array.isArray(value)) value.forEach(collect);
    else if (value && typeof value === 'object') Object.values(value).forEach(collect);
  };
  for (const p of [...JA_PATH, ...JA_B1_PATH]) {
    collect(p.unit.grammar?.examples.map((e) => e.target));
    collect(p.unit.words);
    for (const l of p.lessons) collect(l.exercises);
  }
  const tokens = [
    ...new Set([...texts].flatMap(jaTokens).map((t) => t.replace(/[«»]/g, ''))),
  ].filter(isJapaneseText);

  it('cada palabra tiene romaji y es el mismo que el del contenido', () => {
    expect(tokens.length).toBeGreaterThan(500);
    const wrong = tokens.flatMap((t) => {
      const expected = jaRomaji(t);
      const shown = jaWordReading(t, dict);
      // Lo que el contenido no sabe leer (texto en español con un kanji suelto) no se compara.
      if (expected === null) return [];
      return shown !== null && jaFold(shown) === jaFold(expected)
        ? []
        : [`${t}: ${shown} ≠ ${expected}`];
    });
    expect(wrong).toEqual([]);
  });

  it('Ranked: el archivo está al día y cada palabra del banco se lee como dice el banco', () => {
    expect(Object.fromEntries(JA_RANKED_READINGS)).toEqual(jaRankedReadings());
    const wrong = jaBankReadings().flatMap(([text, romaji]) => {
      const shown = jaDisplaySegments(text, dict).map((x) => x.reading ?? '¿?');
      return jaFold(shown.join(' ')) === jaFold(romaji) ? [] : [`${text}: ${shown.join(' ')} ≠ ${romaji}`];
    });
    expect(wrong).toEqual([]);
  });
});
