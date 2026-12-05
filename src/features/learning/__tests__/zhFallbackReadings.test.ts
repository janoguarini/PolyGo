import { HAN } from '@shared/languages';
import { joinSyllables, readingDictionary, segmentReadings } from '@shared/readings';

import { zhCourseDictionary, zhRankedTexts } from '../../../../content/zh-ranked-texts';
import { buildZhReadings } from '../../../../scripts/build-zh-fallback-readings';
import { zhDisplaySegments } from '../zhFallbackReadings';
import { ZH_FALLBACK_READINGS, ZH_TEXT_READINGS } from '../zhFallbackReadings.generated';

describe('pinyin del chino de Ranked', () => {
  const dict = readingDictionary(zhCourseDictionary());
  const build = buildZhReadings();
  /** Lectura que muestra la app, palabra por palabra: «wǒ|bèi|…». */
  const shown = (text: string) =>
    zhDisplaySegments(text, dict)
      .filter((s) => HAN.test(s.text))
      .map((s) => `${s.text}=${s.reading}`)
      .join(' ');

  it('el archivo generado está al día y no queda nada sin decidir (npm run content:zh-readings)', () => {
    expect(build.unresolved).toEqual([]);
    expect(ZH_FALLBACK_READINGS).toEqual(build.fallback);
    expect(ZH_TEXT_READINGS).toEqual(build.texts);
  });

  it('todo el chino que muestra Ranked tiene pinyin', () => {
    const texts = zhRankedTexts();
    expect(texts.length).toBeGreaterThan(1000);
    const unread = texts.filter((t) =>
      zhDisplaySegments(t, dict).some((s) => s.reading === null && HAN.test(s.text)),
    );
    expect(unread).toEqual([]);
  });

  it('palabras que el curso no enseña, con apóstrofo y erhua como el curso', () => {
    expect(shown('蛋糕')).toBe('蛋糕=dàngāo');
    expect(ZH_FALLBACK_READINGS['答案'] ?? dict.get('答案')).toBe("dá'àn");
    expect(ZH_FALLBACK_READINGS['差点儿']).toBe('chàdiǎnr');
    expect(joinSyllables(['fāng', 'àn'])).toBe("fāng'àn");
  });

  it('lee en contexto lo que el curso tiene con otra lectura', () => {
    expect(shown('教育')).toBe('教=jiào 育=yù');
    expect(shown('这种')).toContain('种=zhǒng');
    expect(shown('他的努力终于得到了回报。')).toContain('得=dé');
    expect(shown('他累得说不出话来。')).toContain('得=de');
    expect(shown('我被这个故事深深地打动了。')).toContain('地=de');
    expect(shown('他被大家选为班长。')).toContain('为=wéi');
    expect(shown('这个方案在实践中行不通。')).toContain('中=zhōng');
    expect(shown('这个方案在实践中行不通。')).toContain('行不通=xíngbutōng');
    expect(shown('成功并非一朝一夕的事。')).toContain('zhāo');
  });

  it('no cambia lo que el curso ya lee', () => {
    for (const w of zhCourseDictionary().slice(0, 300))
      if (w.romanization && HAN.test(w.text))
        expect(zhDisplaySegments(w.text, dict)).toEqual(segmentReadings(w.text, dict));
  });
});
