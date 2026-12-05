import { HAN } from '@shared/languages';
import { readingDictionary, segmentReadings } from '@shared/readings';

import { CURRICULUM_PATH } from '../../../../content';
import { ZH_B1_PATH, ZH_PATH } from '../../../../content/zh-course';
import {
  applyCandidate,
  buildImeIndex,
  composition,
  imeCandidates,
  imeKey,
  type ImeCandidate,
} from '../pinyinIme';

const small = buildImeIndex(
  readingDictionary([
    { text: '再见', romanization: 'zàijiàn' },
    { text: '在', romanization: 'zài' },
    { text: '老师', romanization: 'lǎoshī' },
    { text: '你好', romanization: 'nǐ hǎo' },
    { text: '你', romanization: 'nǐ' },
    { text: '女儿', romanization: "nǚ'ér" },
  ]),
);

const pick = (value: string, hanzi: string) => {
  const c = imeCandidates(small, composition(value).text).find((x) => x.hanzi === hanzi);
  if (!c) throw new Error(`sin ${hanzi} para «${value}»`);
  return applyCandidate(value, c);
};

describe('teclado de pinyin', () => {
  it('normaliza lo escrito: sin tonos, sin números, v = ü', () => {
    expect(imeKey('Zài jiàn')).toBe('zaijian');
    expect(imeKey('zai4jian4')).toBe('zaijian');
    expect(imeKey('nv')).toBe('nü');
  });

  it('escribir «zaijian» ofrece 再见 y lo reemplaza', () => {
    const list = imeCandidates(small, 'zaijian');
    expect(list[0]!.hanzi).toBe('再见');
    expect(pick('zaijian', '再见')).toBe('再见');
  });

  it('también por partes, con espacios o con la palabra a medio escribir', () => {
    expect(imeCandidates(small, 'zaiji').map((c) => c.hanzi)).toContain('再见');
    expect(pick('zai jian', '再见')).toBe('再见');
    // Carácter suelto sacado de una palabra (再 de 再见).
    expect(imeCandidates(small, 'zai').map((c) => c.hanzi)).toEqual(
      expect.arrayContaining(['在', '再']),
    );
  });

  it('arma frases: toma el principio y deja el resto para seguir', () => {
    let v = 'laoshizaijian';
    v = pick(v, '老师');
    expect(v).toBe('老师zaijian');
    v = pick(v, '再见');
    expect(v).toBe('老师再见');
    // Se sigue escribiendo después de los caracteres.
    expect(composition('老师，ni').text).toBe('ni');
    expect(pick('老师，ni3 hao3', '你好')).toBe('老师，你好');
    expect(pick('ni hao', '你')).toBe('你hao');
  });

  it('ü con v', () => {
    expect(imeCandidates(small, 'nver').map((c) => c.hanzi)).toContain('女儿');
  });

  it('sin coincidencias no ofrece nada', () => {
    expect(imeCandidates(small, 'xyz')).toEqual([]);
    expect(imeCandidates(small, '')).toEqual([]);
  });
});

describe('cubre todo el curso de chino', () => {
  const paths = [...CURRICULUM_PATH.filter((p) => p.language === 'zh'), ...ZH_PATH, ...ZH_B1_PATH];
  const dict = readingDictionary(paths.flatMap((p) => p.unit.words));
  const index = buildImeIndex(dict);

  it('toda respuesta escrita en caracteres se puede tipear con la barra', () => {
    const answers = new Set<string>();
    for (const p of paths)
      for (const l of p.lessons)
        for (const e of l.exercises) {
          if (e.type !== 'translate_write' && e.type !== 'short_answer') continue;
          for (const a of [e.answer, ...(e.acceptedAnswers ?? [])]) if (HAN.test(a)) answers.add(a);
        }
    expect(answers.size).toBeGreaterThan(100);

    const missing: string[] = [];
    for (const answer of answers) {
      let value = '';
      for (const seg of segmentReadings(answer, dict)) {
        if (!HAN.test(seg.text)) {
          value += seg.text;
          continue;
        }
        // Se escribe el pinyin sin tonos de ese tramo y se elige el carácter.
        const typed = imeKey(seg.reading ?? '');
        const found: ImeCandidate | undefined = imeCandidates(
          index,
          composition(value + typed).text,
        ).find((c) => c.hanzi === seg.text && c.consumes === typed.length);
        if (!found) {
          missing.push(`${answer} (${seg.text})`);
          break;
        }
        value = applyCandidate(value + typed, found);
      }
    }
    expect(missing).toEqual([]);
  });
});
