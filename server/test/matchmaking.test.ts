import assert from 'node:assert/strict';
import { test } from 'node:test';

import { MATCHMAKING } from '../../shared/protocol';
import { Matchmaker, tierIndex } from '../src/matchmaking';

const entry = (userId: string, rating: number, joinedAt = 0, languageCode = 'en') => ({
  userId,
  rating,
  joinedAt,
  languageCode,
});

// Rangos (shared/ranking.ts): Bronce 0–399 · Plata 400–749 · Oro 750–1149 · Platino 1150–1599.
const BRONZE = 200;
const SILVER = 500;
const GOLD = 900;
const PLATINUM = 1300;
const WIDEN = MATCHMAKING.widenEveryMs;

test('configuración: 1,5 s sólo el mismo rango, después ±1 rango, nunca más', () => {
  assert.equal(MATCHMAKING.widenEveryMs, 1_500);
  assert.equal(MATCHMAKING.maxTierDistance, 1);
  const mm = new Matchmaker();
  const e = entry('a', SILVER, 0);
  assert.equal(mm.windowFor(e, 0), 0);
  assert.equal(mm.windowFor(e, 1_499), 0);
  assert.equal(mm.windowFor(e, 1_500), 1);
  assert.equal(mm.windowFor(e, 600_000), 1);
});

test('rangos por rating', () => {
  assert.deepEqual(
    [0, 399, 400, 749, 750, 1149, 1150].map(tierIndex),
    [0, 0, 1, 1, 2, 2, 3],
  );
});

test('mismo rango: empareja al instante aunque el ELO esté lejos dentro del rango', () => {
  const mm = new Matchmaker();
  mm.join(entry('a', 410, 0));
  mm.join(entry('b', 740, 0));
  const pairs = mm.takePairs(0);
  assert.deepEqual(
    pairs.map(([x, y]) => [x.userId, y.userId]),
    [['a', 'b']],
  );
  assert.equal(mm.size, 0);
});

test('rango vecino: no al principio; sí después de 1,5 s (Bronce con Plata)', () => {
  const mm = new Matchmaker();
  mm.join(entry('bronce', BRONZE, 0));
  mm.join(entry('plata', SILVER, 0));
  assert.equal(mm.takePairs(0).length, 0);
  assert.equal(mm.takePairs(WIDEN - 1).length, 0);
  assert.equal(mm.takePairs(WIDEN).length, 1);
});

test('Plata puede jugar con Bronce o con Oro después de la espera', () => {
  for (const other of [BRONZE, GOLD]) {
    const mm = new Matchmaker();
    mm.join(entry('plata', SILVER, 0));
    mm.join(entry('otro', other, 0));
    assert.equal(mm.takePairs(WIDEN).length, 1, `Plata con ${other}`);
  }
});

test('nunca a dos rangos de distancia, aunque esperen mucho (Bronce con Oro, Plata con Platino)', () => {
  for (const [x, y] of [
    [BRONZE, GOLD],
    [SILVER, PLATINUM],
  ]) {
    const mm = new Matchmaker();
    mm.join(entry('a', x!, 0));
    mm.join(entry('b', y!, 0));
    assert.equal(mm.takePairs(600_000).length, 0);
  }
});

test('quien ya esperó puede recibir a alguien del rango vecino que recién entra', () => {
  const mm = new Matchmaker();
  mm.join(entry('plata', SILVER, 0));
  mm.join(entry('oro-nuevo', GOLD, 2_000));
  const [pair] = mm.takePairs(2_000);
  assert.deepEqual([pair![0].userId, pair![1].userId], ['plata', 'oro-nuevo']);
});

test('siempre prefiere el mismo rango aunque el vecino tenga el ELO más cercano', () => {
  const mm = new Matchmaker();
  mm.join(entry('plata', 420, 0));
  mm.join(entry('bronce-cerca', 395, 1));
  mm.join(entry('plata-lejos', 740, 2));
  const [pair] = mm.takePairs(10_000);
  assert.deepEqual([pair![0].userId, pair![1].userId], ['plata', 'plata-lejos']);
  assert.ok(mm.get('bronce-cerca'));
});

test('dentro del mismo rango elige el ELO más cercano y prioriza al que más espera', () => {
  const mm = new Matchmaker();
  mm.join(entry('a', 1000, 0));
  mm.join(entry('far', 1140, 1));
  mm.join(entry('near', 1010, 2));
  const [pair] = mm.takePairs(10);
  assert.deepEqual([pair![0].userId, pair![1].userId], ['a', 'near']);
  assert.ok(mm.get('far'));
});

test('no mezcla idiomas', () => {
  const mm = new Matchmaker();
  mm.join(entry('a', 1000, 0, 'en'));
  mm.join(entry('b', 1000, 0, 'pt'));
  assert.equal(mm.takePairs(60_000).length, 0);
});

test('reentrar no reinicia la espera; salir quita de la cola', () => {
  const mm = new Matchmaker();
  mm.join(entry('a', 1000, 0));
  mm.join(entry('a', 1010, 20_000));
  assert.equal(mm.get('a')!.joinedAt, 0);
  assert.equal(mm.get('a')!.rating, 1010);
  assert.equal(mm.leave('a'), true);
  assert.equal(mm.leave('a'), false);
  assert.equal(mm.size, 0);
});

test('con muchos jugadores arma varios pares sin repetir a nadie', () => {
  const mm = new Matchmaker();
  for (let i = 0; i < 9; i++) mm.join(entry(`p${i}`, 1000 + i * 10, i));
  const pairs = mm.takePairs(100);
  const ids = pairs.flat().map((e) => e.userId);
  assert.equal(pairs.length, 4);
  assert.equal(new Set(ids).size, 8);
  assert.equal(mm.size, 1);
});

test('seis cursos en la cola a la vez: cada pareja es del mismo idioma y nadie queda con otro curso', () => {
  const mm = new Matchmaker();
  const languages = ['en', 'fr', 'it', 'pt', 'zh', 'es'];
  // Dos jugadores por idioma, todos con el mismo rating: el idioma es lo único que los separa.
  for (const language of languages) {
    mm.join(entry(`${language}-1`, 500, 0, language));
    mm.join(entry(`${language}-2`, 500, 0, language));
  }
  // Uno más en francés, solo: aunque espere mucho, no se lo empareja con otro idioma.
  mm.join(entry('fr-solo', 500, 0, 'fr'));

  const pairs = mm.takePairs(600_000);
  assert.equal(pairs.length, languages.length);
  for (const [a, b] of pairs) assert.equal(a.languageCode, b.languageCode);
  assert.deepEqual(pairs.map(([a]) => a.languageCode).sort(), [...languages].sort());
  assert.equal(mm.size, 1);
  assert.equal(mm.takePairs(10 * 600_000).length, 0);
  // Sin rival de su curso, pasa al bot (si tiene cupo de calibración) después de la espera.
  assert.deepEqual(
    mm.takeWaitingLongerThan(1, 600_001).map((e) => [e.userId, e.languageCode]),
    [['fr-solo', 'fr']],
  );
});
