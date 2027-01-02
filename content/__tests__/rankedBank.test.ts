/**
 * Banco de Ranked avanzado (fase 3): pasa todos los controles (content/ranked-bank/checks.ts), alcanza
 * para que C1 y los dichos cuenten como niveles disponibles en Ranked, y el motor arma partidas de
 * Gran Maestro con él.
 */
import { ARCADE, createChallengeStream, sentencePool } from '../../shared/arcade';
import { tierMinRating } from '../../shared/ranking';
import { RUSH_MIN_LEVEL_ITEMS, levelMixFor, rushPool, type RushWord } from '../../shared/wordRush';
import {
  RANKED_BANK_LANGUAGES,
  RANKED_BANK_SOURCES,
  rankedBankSentences,
  rankedBankWords,
} from '../ranked-bank';
import { rankedBankProblems } from '../ranked-bank/checks';
import { rankedBankSql } from '../ranked-bank/sql';

describe.each(RANKED_BANK_LANGUAGES.map((l) => [l]))(
  'banco de Ranked avanzado (%s)',
  (language) => {
    const words = rankedBankWords(language);
    const sentences = rankedBankSentences(language);
    // Consigna en el idioma de apoyo del curso canónico (inglés: es; español: en; el resto: es).
    const source = RANKED_BANK_SOURCES[language][0]!;

    it('pasa todos los controles', () => {
      expect(rankedBankProblems(language)).toEqual([]);
    });

    it('volumen: C1 y dichos de sobra para contar como niveles en Ranked', () => {
      const c1 = words.filter((w) => w.level === 'C1');
      const idioms = words.filter((w) => w.level === 'IDIOM');
      expect(c1.length).toBeGreaterThanOrEqual(180);
      expect(idioms.length).toBeGreaterThanOrEqual(140);
      expect(sentences.filter((s) => s.level === 'C1').length).toBeGreaterThanOrEqual(50);
      expect(sentences.filter((s) => s.level === 'IDIOM').length).toBeGreaterThanOrEqual(35);
    });

    it('Gran Maestro arma una partida con C1 y dichos (palabras y frases)', () => {
      const asWords: RushWord[] = words.map((w) => ({
        id: w.id,
        text: w.text,
        translationEs: w.translations[source]!,
        level: w.level,
        unitId: null,
      }));
      const asSentences = sentences.map((s) => ({
        id: s.id,
        tokens: s.tokens,
        answer: s.answer,
        acceptedAnswers: s.acceptedAnswers,
        translation: s.translations[source]!,
        unitId: null,
        level: s.level,
      }));
      const gm = tierMinRating('grandmaster');
      const pool = rushPool(asWords, gm);
      const mix = levelMixFor(pool, (w) => w.level, RUSH_MIN_LEVEL_ITEMS.words, gm);
      // C1 y dichos siempre; B2 también si el banco del idioma lo tiene (GM pide un 15 % de B2).
      expect([...mix.keys()]).toEqual(expect.arrayContaining(['C1', 'IDIOM']));
      expect([...mix.keys()].every((l) => ['B2', 'C1', 'IDIOM'].includes(l))).toBe(true);
      expect(mix.get('C1')! + mix.get('IDIOM')!).toBeGreaterThanOrEqual(0.85);
      const usable = sentencePool(asSentences, language, gm);
      // Casi todas las frases del banco entran en Sentence Rush (las que no, por ambigüedad del control).
      // De las frases de los niveles que pide GM, casi todas entran (las B1 no tienen que entrar).
      const forGm = asSentences.filter((s) => mix.has(s.level as 'B2' | 'C1' | 'IDIOM'));
      expect(usable.length).toBeGreaterThanOrEqual(Math.floor(forGm.length * 0.9));
      expect(usable.every((s) => s.level !== 'B1')).toBe(true);
      let seed = 7;
      const random = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      const stream = createChallengeStream(pool, usable, random, ARCADE, {
        levelMix: mix,
        closeDistractors: true,
      });
      stream.ensure(40);
      expect(new Set(stream.challenges.map((c) => c.kind))).toEqual(
        new Set(['swipe', 'audio', 'connect', 'sentence']),
      );
    });

    it('el SQL de carga trae todas las filas y no tiene begin/commit propio', () => {
      const sql = rankedBankSql([language]);
      for (const w of words.slice(0, 20)) expect(sql).toContain(`'${w.id}'`);
      expect(sql).not.toMatch(/^\s*(begin|commit)\s*;/im);
    });
  },
);
