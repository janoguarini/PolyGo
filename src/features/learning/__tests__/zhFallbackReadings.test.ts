import { HAN } from '@shared/languages';
import { readingDictionary, segmentReadings } from '@shared/readings';

import { zhCourseDictionary, zhRankedTexts } from '../../../../content/zh-ranked-texts';
import { buildFallbackReadings } from '../../../../scripts/build-zh-fallback-readings';
import { ZH_FALLBACK_DICTIONARY } from '../zhFallbackReadings';
import { ZH_FALLBACK_READINGS } from '../zhFallbackReadings.generated';

describe('pinyin de respaldo (Ranked)', () => {
  const dict = readingDictionary(zhCourseDictionary());

  it('todo el chino que muestra Ranked tiene pinyin', () => {
    const texts = zhRankedTexts();
    expect(texts.length).toBeGreaterThan(1000);
    const unread = texts.filter((t) =>
      segmentReadings(t, dict, ZH_FALLBACK_DICTIONARY).some(
        (s) => s.reading === null && HAN.test(s.text),
      ),
    );
    expect(unread).toEqual([]);
  });

  it('palabras que el curso no enseña: 蛋糕 lleva dàngāo', () => {
    expect(segmentReadings('蛋糕', dict, ZH_FALLBACK_DICTIONARY)).toEqual([
      { text: '蛋糕', reading: 'dàngāo' },
    ]);
  });

  it('no cambia lo que el curso ya lee', () => {
    for (const w of zhCourseDictionary().slice(0, 300))
      if (w.romanization && HAN.test(w.text))
        expect(segmentReadings(w.text, dict, ZH_FALLBACK_DICTIONARY)).toEqual(
          segmentReadings(w.text, dict),
        );
  });

  it('el archivo generado está al día (npm run content:zh-readings)', () => {
    expect(ZH_FALLBACK_READINGS).toEqual(buildFallbackReadings());
  });
});
