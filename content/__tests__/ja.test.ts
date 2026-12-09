import { LANGUAGES, languageConfig, VISIBLE_LANGUAGES } from '../../shared/languages';
import { ALL_COURSES } from '../../shared/courses';
import { TTS_VOICES, ttsSpeechText } from '../../shared/tts';
import { isHiddenCourseItem, visibleCosmetics } from '../../shared/cosmetics';
import { isJapaneseContent, verdictForText, TEXT_RULES, rulesForContent } from '../../shared/answers';
import { jaFold, kanaToRomaji } from '../../shared/japanese';
import { ITEM_REGISTRY_PATH, registryCatalog } from '../comprehension';
import { COURSES, CURRICULUM_PATH } from '../index';
import { JA_B1, JA_B1_PATH, JA_COURSE, JA_PATH, jaRomaji } from '../ja-course';
import { jaB1WordForms, jaWordForms } from '../ja-forms';
import { jaProblems } from '../ja-checks';
import { AUTHORED_ID } from '../ids-lock';

/**
 * Japonés A1 U1–U16 y A2 U1–U12 (docs/JA_A1_A2.md). Abierto en la app desde la versión 1.0 (A1–B1, sin Ranked).
 */

const a1 = JA_COURSE.find((l) => l.level === 'A1')!;
const a2 = JA_COURSE.find((l) => l.level === 'A2')!;
const exercises = [...JA_PATH, ...JA_B1_PATH].flatMap((p) =>
  p.lessons.filter((l) => l.kind === 'lesson').flatMap((l) => l.exercises),
);

describe('japonés A1 y A2 (content/ja-course.ts)', () => {
  it('pasa todas las reglas', () => {
    expect(jaProblems()).toEqual([]);
  });

  it('el idioma está abierto en la app con A1–B1 y su curso desde español, pero sin Ranked', () => {
    const ja = languageConfig('ja');
    expect([ja.code, ja.status, ja.ranked, ja.speechLocale, ja.script, [...ja.levels]]).toEqual([
      'ja',
      'available',
      false,
      'ja-JP',
      'ja',
      ['A1', 'A2', 'B1'],
    ]);
    expect(LANGUAGES.map((l) => l.code)).toContain('ja');
    expect(VISIBLE_LANGUAGES.map((l) => l.code)).toContain('ja');
    expect(ALL_COURSES.find((c) => c.target === 'ja' && c.isDefault)).toMatchObject({
      code: 'ja-from-es',
      source: 'es',
    });
    expect(TTS_VOICES.ja?.googleLocale).toBe('ja-JP');
  });

  it('A1 es U1–U16 y A2 es U1–U12, fuera de COURSES y de CURRICULUM_PATH', () => {
    expect(a1.units.map((u) => u.unit.position)).toEqual(
      Array.from({ length: 16 }, (_, i) => i + 1),
    );
    expect(a2.units.map((u) => u.unit.position)).toEqual(
      Array.from({ length: 12 }, (_, i) => i + 1),
    );
    expect(COURSES.some((c) => c.language === 'ja')).toBe(false);
    expect(CURRICULUM_PATH.some((p) => p.language === 'ja')).toBe(false);
  });

  it('cada unidad tiene 10 lecciones en el camino (5 escritas y 5 repasos generados)', () => {
    expect(JA_PATH).toHaveLength(28);
    for (const p of JA_PATH) expect(p.lessons).toHaveLength(10);
  });

  it('todos los ejercicios escritos tienen su id definitivo y están en el registro', () => {
    for (const e of exercises) {
      expect(e.id).toMatch(AUTHORED_ID);
      if (!e.id) continue;
      expect(e.id.startsWith('ja.ex.')).toBe(true);
    }
    expect(new Set(exercises.map((e) => e.id)).size).toBe(exercises.length);
    expect(ITEM_REGISTRY_PATH.filter((p) => p.language === 'ja')).toHaveLength(40);
    const items = new Set(registryCatalog().items.map((i) => i.id));
    for (const e of exercises) expect(items.has(e.id ?? '')).toBe(true);
  });

  it('romaji Hepburn: kana, partículas sueltas, largas y っ', () => {
    expect(kanaToRomaji('がっこう')).toBe('gakkou');
    expect(kanaToRomaji('コーヒー')).toBe('kōhī');
    expect(kanaToRomaji('きんようび')).toBe("kin'youbi");
    expect(jaRomaji('わたし は 学生 です。')).toBe('watashi wa gakusei desu');
    expect(jaRomaji('きのう すし を 食べました。')).toBe('kinō sushi o tabemashita');
    expect(jaFold('Tōkyō')).toBe(jaFold('toukyou'));
  });

  it('las formas derivadas salen de la palabra enseñada', () => {
    const word = (id: string) =>
      JA_COURSE.flatMap((l) => l.units.flatMap((u) => u.unit.words)).find((w) => w.id === id)!;
    const forms = (id: string) => (jaWordForms(word(id)) ?? []).map((f) => `${f.text}:${f.romaji}`);
    expect(forms('ja-nomimasu')).toEqual(
      expect.arrayContaining(['飲んで:nonde', '飲まない:nomanai', '飲む:nomu', '飲みました:nomimashita']),
    );
    expect(forms('ja-ikimasu')).toEqual(expect.arrayContaining(['行って:itte', '行った:itta']));
    expect(forms('ja-shimasu')).toEqual(expect.arrayContaining(['して:shite', 'する:suru']));
    expect(forms('ja-kimasu')).toEqual(expect.arrayContaining(['来ない:konai', '来る:kuru']));
    expect(forms('ja-arimasu')).toEqual(expect.arrayContaining(['ない:nai', 'ある:aru']));
    expect(forms('ja-tabemasu')).toEqual(expect.arrayContaining(['食べて:tabete', '食べない:tabenai']));
    expect(forms('ja-ii')).toEqual(expect.arrayContaining(['よかった:yokatta', 'よくない:yokunai']));
  });

  it('las respuestas escritas aceptan su romaji', () => {
    const written = exercises.filter(
      (e) => e.type === 'translate_write' || e.type === 'short_answer',
    );
    expect(written.length).toBeGreaterThan(100);
    for (const e of written) {
      const romaji = jaRomaji(e.answer)!.toLowerCase();
      const rules = rulesForContent(TEXT_RULES, e.id);
      expect(verdictForText(romaji, [e.answer, ...(e.acceptedAnswers ?? [])], true, rules)).toMatchObject({
        correct: true,
      });
    }
  });

  it('la voz lee el japonés sin los espacios entre palabras', () => {
    expect(ttsSpeechText('わたし は 学生 です。')).toBe('わたしは学生です。');
    expect(ttsSpeechText('Ich heiße Anna.')).toBe('Ich heiße Anna.');
  });

  it('el Zorro Japonés aparece en Personalizar ahora que el japonés está abierto', () => {
    const ids = (owned: string[]) => visibleCosmetics('skin', new Set(owned)).map((c) => c.id);
    expect(ids([])).toContain('skin-japanese');
    expect(ids(['skin-japanese'])).toContain('skin-japanese');
    expect(isHiddenCourseItem({ id: 'skin-japanese', source: 'course' })).toBe(false);
  });

  it('el romaji del corrector sólo reconoce ids de japonés', () => {
    expect(isJapaneseContent('ja.ex.e19yrwfuhau9b0')).toBe(true);
    expect(isJapaneseContent('ja-a1-u01-l01-e01')).toBe(true);
    expect(isJapaneseContent('jacket')).toBe(false);
    expect(isJapaneseContent('fr.ex.o9jf6r7edsp958')).toBe(false);
  });

  it('B1 (docs/JA_B1.md): U1–U12 en su propio camino, 10 lecciones por unidad', () => {
    expect(JA_B1.units.map((u) => u.unit.position)).toEqual(
      Array.from({ length: 12 }, (_, i) => i + 1),
    );
    expect(JA_B1_PATH).toHaveLength(12);
    for (const p of JA_B1_PATH) {
      expect(p.level).toBe('B1');
      expect(p.lessons).toHaveLength(10);
    }
    expect(JA_PATH.some((p) => p.level === 'B1')).toBe(false);
  });

  it('B1: potencial, volitiva, pasiva, causativa y ば salen de la palabra enseñada', () => {
    const word = (id: string) =>
      [...JA_COURSE, JA_B1].flatMap((l) => l.units.flatMap((u) => u.unit.words)).find((w) => w.id === id)!;
    const forms = (id: string) => jaB1WordForms(word(id)).map((f) => `${f.text}:${f.romaji}`);
    expect(forms('ja-nomimasu')).toEqual(
      expect.arrayContaining(['飲める:nomeru', '飲もう:nomou', '飲まれる:nomareru', '飲ませる:nomaseru', '飲めば:nomeba', '飲まなければ:nomanakereba']),
    );
    expect(forms('ja-tabemasu')).toEqual(expect.arrayContaining(['食べられる:taberareru', '食べさせる:tabesaseru', '食べれば:tabereba']));
    expect(forms('ja-shimasu')).toEqual(expect.arrayContaining(['できる:dekiru', 'しよう:shiyou', 'される:sareru', 'すれば:sureba']));
    expect(forms('ja-kimasu')).toEqual(expect.arrayContaining(['来られる:korareru', '来よう:koyou', '来れば:kureba']));
    // Honoríficos en -aru: いらっしゃる, no いらっしゃう.
    expect((jaWordForms(word('ja-irasshaimasu')) ?? []).map((f) => f.text)).toEqual(
      expect.arrayContaining(['いらっしゃる', 'いらっしゃらない', 'いらっしゃって']),
    );
  });
});
