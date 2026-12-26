import { TEXT_RULES, isGermanContent, isJapaneseContent, rulesForContent } from '../answers';

describe('reglas por contenido (corrector 1.3.0)', () => {
  it('alemán y japonés también en los cursos desde otros idiomas', () => {
    for (const id of ['de.ex.abc', 'de-a1-u01-l01-e01', 'dee.ex.abc', 'def.ex.abc', 'dee-a1-u01', 'dep.ex.abc', 'dep-a1-u01', 'dei.ex.abc'])
      expect(isGermanContent(id)).toBe(true);
    for (const id of ['ja.ex.abc', 'jae.ex.abc', 'jaf.ex.abc', 'jaf.gen.abc', 'jae-b1-u12', 'jpt.ex.abc', 'jpt-a1-u01', 'jai.ex.abc'])
      expect(isJapaneseContent(id)).toBe(true);
    expect(rulesForContent(TEXT_RULES, 'jaf.ex.abc').japanese).toBe(true);
    expect(rulesForContent(TEXT_RULES, 'def.ex.abc').germanSpelling).toBe(true);
  });

  it('los demás idiomas no reciben esas reglas', () => {
    for (const id of ['den.ex.abc', 'fre.ex.abc', 'esf.ex.abc', 'esp.ex.abc', 'itp.ex.abc', 'en.ex.abc', 'jab.ex.abc', null])
      expect(isGermanContent(id) || isJapaneseContent(id)).toBe(false);
  });
});
