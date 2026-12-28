/**
 * Bot a la altura del jugador (shared/botPacing.ts): con el motor real de Word Rush (ArcadeBattle,
 * puntaje con combos y Frenesí, reloj manual), el bot termina cerca del puntaje al que apunta, y contra
 * un jugador que juega como su promedio gana más o menos la mitad de las veces.
 */
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';

import { io as connect, type Socket } from 'socket.io-client';

import { ARCADE, CHALLENGE_KINDS, createChallengeStream } from '../../shared/arcade';
import { TIERS } from '../../shared/ranking';
import {
  BOT_PACING,
  botTargetScore,
  expectedScoreFraction,
  pacedBotMove,
} from '../../shared/botPacing';
import { BOT_CALIBRATION, BOT_CONFIG } from '../../shared/bots';
import {
  ARCADE_PROTOCOL_VERSION,
  type BattleFinish,
  type BattleSnapshot,
  type ClientToServerEvents,
  type ServerToClientEvents,
} from '../../shared/protocol';
import { ArcadeBattle } from '../src/arcadeBattle';
import type { BattleHooks } from '../src/battle';
import { ManualClock } from '../src/clock';
import { createBattleServer } from '../src/server';
import { silentLogger, type PlayerInfo } from '../src/types';
import { ARCADE_SENTENCES, ARCADE_WORDS, FakeStore, flush, player, seededRandom } from './helpers';

const hooks: BattleHooks = {
  send: () => {},
  onStart: () => Promise.resolve(),
  onFinish: () => {},
  onCancel: () => {},
};

/** Juega una partida completa: el bot con objetivo contra alguien que no responde. Devuelve su puntaje. */
async function botScore(target: number | null, seed: number, rating = 180): Promise<number> {
  const clock = new ManualClock();
  const random = seededRandom(seed);
  const challenges = createChallengeStream(ARCADE_WORDS, ARCADE_SENTENCES, random);
  const bot: PlayerInfo = {
    ...player('bot:1', rating),
    isBot: true,
    username: 'Fede Martínez',
    botTargetScore: target,
  };
  const battle = new ArcadeBattle(
    'sim',
    'ranked',
    'en',
    [player('ana', rating), bot],
    challenges,
    clock,
    hooks,
    random,
  );
  battle.begin();
  battle.markReady('ana');
  clock.advance(2_500); // el bot confirma solo
  await flush();
  clock.advance(ARCADE.countdownMs);
  for (let t = 0; t < ARCADE.durationMs + 1_000; t += 250) clock.advance(250);
  await flush();
  return battle.finalLines().find((l) => l.info.isBot)!.score;
}

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
};

const BRONZE = 182;

test('objetivo: mediana de las últimas partidas × factor del rango, con variación; sin historial, null', () => {
  assert.equal(
    botTargetScore(undefined, BRONZE, () => 0.5),
    null,
  );
  assert.equal(
    botTargetScore([8000], BRONZE, () => 0.5),
    null,
  );
  // u = v = 0.5 → gaussiana = -1.177…; con random constante el valor es determinista.
  const fixed = () => 0.5;
  const a = botTargetScore([8000, 9000, 100_000, 7000], BRONZE, fixed)!;
  const b = botTargetScore([8000, 9000, 9000, 7000], BRONZE, fixed)!;
  assert.ok(a > 0 && b > 0);
  // Robusto a un valor aislado: la mediana de [7000, 8000, 9000, 100000] es 8500, igual que la otra.
  assert.equal(a, b);
  // Sólo mira las últimas `historySize`.
  const many = Array.from({ length: 30 }, (_, i) => (i < BOT_PACING.historySize ? 5000 : 50_000));
  assert.equal(
    botTargetScore(many, BRONZE, fixed),
    botTargetScore(Array<number>(10).fill(5000), BRONZE, fixed),
  );
  // Ignora puntajes inválidos.
  assert.equal(botTargetScore([0, -5, Number.NaN, 4000], BRONZE, fixed), null);
});

test('objetivo por rango: sube hasta Platino y desde ahí 100 %, nunca más', () => {
  const factors = TIERS.map((t) => BOT_PACING.targetFactorByTier[t.id]);
  assert.deepEqual(factors, [0.65, 0.7, 0.85, 1, 1, 1, 1, 1]);
  // Topes desde Platino, cada uno más alto que el anterior; piso sólo en Oro.
  const caps = TIERS.map((t) => BOT_PACING.tierCapScore[t.id]);
  assert.deepEqual(caps.slice(0, 3), [undefined, undefined, undefined]);
  for (let i = 4; i < caps.length; i++) assert.ok(caps[i]! > caps[i - 1]!);
  assert.deepEqual(Object.keys(BOT_PACING.tierFloorScore), ['gold']);
  // Sin variación (gaussiana 0: u = 1, v = 0,25), el objetivo es exactamente mediana × factor.
  const noSpread = (() => {
    const seq = [1, 0.25];
    let i = 0;
    return () => seq[i++ % 2]!;
  })();
  for (const tier of TIERS) {
    const rating = Math.max(tier.minRating, 150);
    assert.equal(
      botTargetScore(Array<number>(5).fill(8_000), rating, noSpread),
      Math.round(8_000 * BOT_PACING.targetFactorByTier[tier.id]),
      tier.id,
    );
  }
});

test('piso en Oro y tope desde Platino: nunca pide más de lo que el jugador hace', () => {
  const noSpread = (() => {
    const seq = [1, 0.25];
    let i = 0;
    return () => seq[i++ % 2]!;
  })();
  const at = (score: number, rating: number) =>
    botTargetScore(Array<number>(5).fill(score), rating, noSpread);
  for (const tier of TIERS) {
    const rating = Math.max(tier.minRating, 150);
    const floor = BOT_PACING.tierFloorScore[tier.id];
    const cap = BOT_PACING.tierCapScore[tier.id];
    // Sin historial: el piso si lo tiene; si no, el bot de siempre.
    assert.equal(botTargetScore([], rating, noSpread), floor ?? null, tier.id);
    if (floor !== undefined) assert.equal(at(2_000, rating), floor, tier.id);
    if (cap !== undefined) {
      assert.equal(at(cap - 1_000, rating), cap - 1_000, tier.id);
      assert.equal(at(cap + 9_000, rating), cap, tier.id);
    }
  }
});

test('primeras partidas: el objetivo sube de a poco (45 %, 55 % y el del rango), sin tocar el piso de Oro', () => {
  const noSpread = (() => {
    const seq = [1, 0.25];
    let i = 0;
    return () => seq[i++ % 2]!;
  })();
  const at = (games: number, rating: number) =>
    botTargetScore(Array<number>(games).fill(10_000), rating, noSpread);
  assert.deepEqual(
    [1, 2, 3, 4, 10].map((n) => at(n, BRONZE)),
    [null, 4_500, 5_500, 6_500, 6_500],
  );
  // En Oro la subida no baja del piso.
  assert.equal(at(2, 800), BOT_PACING.tierFloorScore.gold);
});

test('todos los formatos tienen tiempo: el bot nunca responde al instante (tampoco en «Imagen»)', () => {
  const random = seededRandom(7);
  for (const kind of CHALLENGE_KINDS) {
    for (let i = 0; i < 200; i++) {
      const { delayMs } = pacedBotMove({
        target: 9_000,
        score: 0,
        elapsedMs: 50_000,
        kind,
        rules: ARCADE,
        random,
      });
      assert.ok(Number.isFinite(delayMs) && delayMs >= 350, `${kind}: ${delayMs}`);
    }
  }
});

test('fracción esperada: pareja hasta el Frenesí y el doble de rápido en los últimos 15 s', () => {
  assert.equal(expectedScoreFraction(0, ARCADE), 0);
  assert.equal(expectedScoreFraction(45_000, ARCADE), 45 / 75);
  assert.equal(expectedScoreFraction(60_000, ARCADE), 1);
  assert.equal(expectedScoreFraction(90_000, ARCADE), 1);
});

test('jugada: nunca más rápida que una persona y corrige hacia el plan', () => {
  const r = seededRandom(1);
  for (let i = 0; i < 500; i++) {
    const m = pacedBotMove({
      target: 9000,
      score: 0,
      elapsedMs: 50_000,
      kind: 'swipe',
      rules: ARCADE,
      random: r,
    });
    assert.ok(m.delayMs >= 350);
  }
  // Muy atrás del plan acierta más y va más rápido que muy adelante.
  const behind = Array.from({ length: 400 }, (_, i) =>
    pacedBotMove({
      target: 9000,
      score: 0,
      elapsedMs: 40_000,
      kind: 'swipe',
      rules: ARCADE,
      random: seededRandom(i),
    }),
  );
  const ahead = Array.from({ length: 400 }, (_, i) =>
    pacedBotMove({
      target: 9000,
      score: 9000,
      elapsedMs: 10_000,
      kind: 'swipe',
      rules: ARCADE,
      random: seededRandom(i),
    }),
  );
  const rate = (ms: { correct: boolean }[]) => ms.filter((m) => m.correct).length / ms.length;
  const avg = (ms: { delayMs: number }[]) => ms.reduce((s, m) => s + m.delayMs, 0) / ms.length;
  assert.ok(rate(behind) > rate(ahead) + 0.2);
  assert.ok(avg(behind) < avg(ahead) * 0.6);
});

test('simulación: el bot termina cerca del objetivo en todo el rango (motor real)', async (t) => {
  const failures: string[] = [];
  for (const target of [1_500, 4_000, 8_000, 12_000, 15_000]) {
    const ratios: number[] = [];
    for (let seed = 1; seed <= 72; seed++) ratios.push((await botScore(target, seed)) / target);
    const m = median(ratios);
    const within = ratios.filter((x) => x > 0.7 && x < 1.3).length / ratios.length;
    t.diagnostic(
      `objetivo ${target}: mediana ${m.toFixed(2)}, ${(within * 100).toFixed(0)} % a ±30 %`,
    );
    if (!(m > 0.85 && m < 1.15)) failures.push(`objetivo ${target}: mediana ${m.toFixed(2)}`);
    if (within < 0.8) failures.push(`objetivo ${target}: ${(within * 100).toFixed(0)} % a ±30 %`);
  }
  assert.deepEqual(failures, []);
});

/** Partidas simuladas contra alguien que juega como su promedio (±12 % por partida): % que gana. */
async function playerWinRate(
  rating: number,
  games = 200,
  // El jugador de la prueba de producción: 8048, 9132, 11554…
  history: readonly number[] = [9132, 8048, 8600, 8900, 8300],
  /** Cuánto varía el puntaje de la persona entre partidas (log-normal). */
  humanSpread = 0.12,
): Promise<number> {
  const playerMedian = median([...history]);
  const random = seededRandom(99);
  let playerWins = 0;
  for (let g = 0; g < games; g++) {
    const target = botTargetScore(history, rating, random)!;
    const bot = await botScore(target, 1_000 + g);
    const u = Math.max(random(), 1e-9);
    const v = random();
    const z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    const human = playerMedian * Math.exp(humanSpread * z);
    if (human > bot) playerWins++;
  }
  return playerWins / games;
}

const pct = (x: number) => `${(x * 100).toFixed(0)} %`;
const tierRating = (id: string) => {
  const i = TIERS.findIndex((t) => t.id === id);
  const next = TIERS[i + 1]?.minRating ?? TIERS[i]!.minRating + 400;
  return Math.round((Math.max(TIERS[i]!.minRating, 150) + next) / 2);
};

test('simulación: con la variación real de las personas, Bronce y Plata se ganan ≥ 75 %', async (t) => {
  // Variación medida en producción (diciembre 2026): 42 % en Bronce y 28 % en Plata.
  const bronze = await playerWinRate(BRONZE, 200, undefined, 0.42);
  const silver = await playerWinRate(tierRating('silver'), 200, undefined, 0.28);
  t.diagnostic(`Bronce: el jugador ganó ${pct(bronze)}; Plata: ${pct(silver)}`);
  assert.ok(bronze >= 0.75, `Bronce ${pct(bronze)}`);
  assert.ok(silver >= 0.75, `Plata ${pct(silver)}`);
});

test('simulación: desde Platino el mismo jugador gana menos cuanto más sube, y sólo por encima del tope gana de más', async (t) => {
  const history = (level: number) => [0.97, 1.02, 1, 1.04, 0.99].map((x) => x * level);
  const ids = ['platinum', 'emerald', 'diamond', 'master', 'grandmaster'] as const;
  const at = (id: string, level: number) =>
    playerWinRate(tierRating(id), 120, history(level), 0.28);
  // 20.000: por encima de todos los topes. 10.000: por debajo de todos (el bot es su igual).
  const strong: number[] = [];
  const even: number[] = [];
  for (const id of ids) {
    strong.push(await at(id, 20_000));
    even.push(await at(id, 10_000));
  }
  t.diagnostic(`20.000: ${ids.map((id, i) => `${id} ${pct(strong[i]!)}`).join(' · ')}`);
  t.diagnostic(`10.000: ${ids.map((id, i) => `${id} ${pct(even[i]!)}`).join(' · ')}`);
  assert.ok(strong[0]! >= 0.85, `Platino ${pct(strong[0]!)}`);
  assert.ok(strong[0]! > strong[4]! + 0.1);
  for (const rate of even) assert.ok(rate > 0.35 && rate < 0.65, pct(rate));
});

test('simulación: alguien sin el nivel (puntaje bajo) no se sostiene en Oro ni más arriba', async (t) => {
  // Puntajes de un A1 frente al contenido de Oro: muy por debajo de la vara.
  const weak = [3200, 3600, 3400, 3900, 3500];
  const atGold = await playerWinRate(tierRating('gold'), 150, weak);
  const atBronze = await playerWinRate(BRONZE, 150, weak);
  t.diagnostic(`débil: Bronce ${pct(atBronze)} · Oro ${pct(atGold)}`);
  // En Bronce el rival se adapta a él (sigue ganando); en Oro, el piso lo frena.
  assert.ok(atBronze >= 0.7, `Bronce ${pct(atBronze)}`);
  assert.ok(atGold <= 0.2, `Oro ${pct(atGold)}`);
});

test('sin objetivo (sin historial) juega como siempre, por rating', async () => {
  // A 180 de rating el bot de siempre suma poco: es lo que pasaba en producción (≈ 1000).
  const scores: number[] = [];
  for (let seed = 1; seed <= 8; seed++) scores.push(await botScore(null, seed));
  assert.ok(median(scores) < 3_000, `mediana ${median(scores)}`);
});

// ---------- de punta a punta: el servidor lee el historial y el bot juega a esa altura ----------

async function serverBotScore(recentScores: number[]): Promise<number> {
  const store = new FakeStore().add(player('ana', 180, 12));
  store.words = ARCADE_WORDS;
  store.sentences = ARCADE_SENTENCES;
  store.calibrationUsed.set('ana:en', BOT_CALIBRATION.ratedGames);
  store.recentScores.set('ana', recentScores);
  const clock = new ManualClock();
  const server = createBattleServer({
    store,
    verifyToken: async (token) => (token.startsWith('tok-') ? token.slice(4) : null),
    logger: silentLogger,
    clock,
    random: seededRandom(31),
  });
  await new Promise<void>((resolve) => server.http.listen(0, resolve));
  const socket: Socket<ServerToClientEvents, ClientToServerEvents> = connect(
    `http://127.0.0.1:${(server.http.address() as AddressInfo).port}`,
    {
      transports: ['websocket'],
      auth: { token: 'tok-ana', protocolVersion: ARCADE_PROTOCOL_VERSION },
      reconnection: false,
      forceNew: true,
    },
  );
  try {
    await new Promise<void>((resolve, reject) => {
      socket.once('connect', () => resolve());
      socket.once('connect_error', reject);
    });
    const found = new Promise<BattleSnapshot>((resolve) => socket.once('match:found', resolve));
    const finish = new Promise<BattleFinish>((resolve) => socket.once('battle:finish', resolve));
    const status = new Promise((resolve) => socket.once('queue:status', resolve));
    socket.emit('queue:join', { mode: 'ranked' }, () => {});
    await status;
    clock.advance(BOT_CONFIG.afterMs);
    const snap = await found;
    await socket.emitWithAck('match:ready', { battleId: snap.battleId });
    clock.advance(BOT_CONFIG.readyMs.max);
    await flush();
    clock.advance(ARCADE.countdownMs);
    for (let t = 0; t < ARCADE.durationMs + 1_000; t += 250) clock.advance(250);
    const result = await finish;
    return result.players.find((p) => p.isBot)!.score;
  } finally {
    socket.disconnect();
    await server.close();
  }
}

test('servidor: con historial (≈ 8500) el bot juega a esa altura; sin historial, como siempre', async () => {
  const strong = await serverBotScore([9132, 8048, 8600, 8900, 8300]);
  const legacy = await serverBotScore([]);
  assert.ok(strong > 5_500, `con historial: ${strong}`);
  assert.ok(legacy < 3_000, `sin historial: ${legacy}`);
});
