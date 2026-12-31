// Salas (party): partida tipo Kahoot, la misma de Ranked (Arcade) para N jugadores, sin ELO ni bots.
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, test } from 'node:test';

import { io as connect, type Socket } from 'socket.io-client';

import { ARCADE } from '../../shared/arcade';
import {
  ARCADE_PROTOCOL_VERSION,
  WORD_RUSH,
  type ClientToServerEvents,
  type ServerToClientEvents,
} from '../../shared/protocol';
import type { BattleLine } from '../src/battle';
import { partyRanking } from '../src/partyBattle';
import { createBattleServer, type BattleServer } from '../src/server';
import { silentLogger } from '../src/types';
import { ARCADE_SENTENCES, ARCADE_WORDS, FakeStore, player, seededRandom } from './helpers';

type Client = Socket<ServerToClientEvents, ClientToServerEvents>;

const RULES = { ...WORD_RUSH, countdownMs: 50, durationMs: 1_500, readyTimeoutMs: 3_000 };
const ARCADE_RULES = { ...ARCADE, countdownMs: 50, durationMs: 1_500, readyTimeoutMs: 3_000 };

const clients: Client[] = [];
const servers: BattleServer[] = [];

after(async () => {
  for (const c of clients) c.disconnect();
  for (const s of servers) await s.close();
});

function setup() {
  const store = new FakeStore().add(
    player('ana', 1200),
    player('beto', 900),
    player('caro', 1000),
    player('dani', 1100),
  );
  store.words = ARCADE_WORDS;
  store.sentences = ARCADE_SENTENCES;
  return store;
}

async function startServer(store: FakeStore): Promise<{ url: string; server: BattleServer }> {
  const server = createBattleServer({
    store,
    verifyToken: async (token) => (token.startsWith('tok-') ? token.slice(4) : null),
    logger: silentLogger,
    rules: RULES,
    arcadeRules: ARCADE_RULES,
    tickMs: 20,
    random: seededRandom(5),
    botAfterMs: null,
  });
  servers.push(server);
  await new Promise<void>((resolve) => server.http.listen(0, resolve));
  return { url: `http://127.0.0.1:${(server.http.address() as AddressInfo).port}`, server };
}

async function client(url: string, userId: string) {
  const socket: Client = connect(url, {
    transports: ['websocket'],
    auth: { token: `tok-${userId}`, protocolVersion: ARCADE_PROTOCOL_VERSION },
    reconnection: false,
    forceNew: true,
  });
  clients.push(socket);
  await new Promise<void>((resolve, reject) => {
    socket.once('connect', () => resolve());
    socket.once('connect_error', reject);
  });
  return socket;
}

function next<E extends keyof ServerToClientEvents>(
  socket: Client,
  event: E,
  timeoutMs = 4_000,
  accept: (payload: Parameters<ServerToClientEvents[E]>[0]) => boolean = () => true,
): Promise<Parameters<ServerToClientEvents[E]>[0]> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`timeout esperando ${event}`)), timeoutMs);
    const listener = (payload: Parameters<ServerToClientEvents[E]>[0]) => {
      if (!accept(payload)) return;
      clearTimeout(timer);
      // @ts-expect-error: el listener genérico recibe el payload del evento E.
      socket.off(event, listener);
      resolve(payload);
    };
    // @ts-expect-error: idem.
    socket.on(event, listener);
  });
}

test('sala: el anfitrión abre, entran varios, arranca y todos reciben su puesto; vuelven a la sala', async () => {
  const store = setup().withParty('FIESTA', 'ana');
  const { url } = await startServer(store);
  const ana = await client(url, 'ana');
  const beto = await client(url, 'beto');
  const caro = await client(url, 'caro');

  const hosted = await ana.emitWithAck('party:host', { code: 'fiesta' });
  assert.ok(hosted.ok);
  assert.equal(hosted.data.isHost, true);
  assert.equal(hosted.data.members.length, 1);

  assert.ok((await beto.emitWithAck('party:join', { code: 'FIESTA' })).ok);
  const lobbyForAna = next(ana, 'party:lobby', 4_000, (l) => l.members.length === 3);
  const joined = await caro.emitWithAck('party:join', { code: 'FIESTA' });
  assert.ok(joined.ok);
  assert.equal(joined.data.isHost, false);
  assert.equal(joined.data.hostName, 'ana');
  const lobby = await lobbyForAna;
  assert.deepEqual(
    lobby.members.map((m) => [m.username, m.isHost, m.isYou]),
    [
      ['ana', true, true],
      ['beto', false, false],
      ['caro', false, false],
    ],
  );

  // Sólo el anfitrión la arranca.
  assert.deepEqual(await beto.emitWithAck('party:start'), { ok: false, code: 'not_party_host' });

  const starts = [ana, beto, caro].map((s) => next(s, 'battle:start'));
  const finishes = [ana, beto, caro].map((s) => next(s, 'battle:finish', 6_000));
  const backToLobby = next(beto, 'party:lobby', 8_000, (l) => !l.playing && l.members.length === 3);
  assert.deepEqual(await ana.emitWithAck('party:start'), { ok: true, data: null });

  // Sin confirmar nada: la cuenta regresiva arranca sola, los tres en la misma partida.
  const snaps = await Promise.all(starts);
  assert.equal(snaps[0]!.mode, 'party');
  assert.equal(new Set(snaps.map((s) => s.battleId)).size, 1);
  assert.equal(snaps[0]!.players.length, 3);
  assert.deepEqual(new Set(snaps.map((s) => s.yourSlot)), new Set([1, 2, 3]));

  const results = await Promise.all(finishes);
  for (const r of results) {
    assert.equal(r.mode, 'party');
    assert.equal(r.rating, 'unrated');
    assert.ok(r.party);
    assert.equal(r.party.total, 3);
    assert.equal(r.party.ranking.length, 3);
    // Nadie respondió: empate, todos primeros.
    assert.equal(r.party.rank, 1);
  }
  // No se guarda nada en la base ni se toca el rating.
  assert.equal(store.settled.size, 0);
  assert.equal(store.players.get('ana')!.rating, 1200);

  await backToLobby;
});

test('sala: crearla requiere Plus (lo vuelve a mirar el servidor)', async () => {
  const store = setup().withParty('NOPLUS', 'ana', { plus: false });
  const { url } = await startServer(store);
  const ana = await client(url, 'ana');
  assert.deepEqual(await ana.emitWithAck('party:host', { code: 'NOPLUS' }), {
    ok: false,
    code: 'plus_required',
  });
});

test('sala: no arranca con una sola persona y un código desconocido no existe', async () => {
  const store = setup().withParty('SOLO12', 'ana');
  const { url } = await startServer(store);
  const ana = await client(url, 'ana');
  const beto = await client(url, 'beto');
  assert.ok((await ana.emitWithAck('party:host', { code: 'SOLO12' })).ok);
  assert.deepEqual(await ana.emitWithAck('party:start'), { ok: false, code: 'party_too_small' });
  assert.deepEqual(await beto.emitWithAck('party:join', { code: 'ZZZ999' }), {
    ok: false,
    code: 'party_not_found',
  });
});

test('sala: si el anfitrión se va, se cierra para todos; si se va otro, sale de la lista', async () => {
  const store = setup().withParty('CHAU12', 'ana');
  const { url } = await startServer(store);
  const ana = await client(url, 'ana');
  const beto = await client(url, 'beto');
  const caro = await client(url, 'caro');
  assert.ok((await ana.emitWithAck('party:host', { code: 'CHAU12' })).ok);
  assert.ok((await beto.emitWithAck('party:join', { code: 'CHAU12' })).ok);
  assert.ok((await caro.emitWithAck('party:join', { code: 'CHAU12' })).ok);

  const two = next(ana, 'party:lobby', 4_000, (l) => l.members.length === 2);
  await caro.emitWithAck('party:leave');
  assert.deepEqual(
    (await two).members.map((m) => m.username),
    ['ana', 'beto'],
  );

  const closed = next(beto, 'party:closed');
  await ana.emitWithAck('party:leave');
  assert.deepEqual(await closed, { code: 'CHAU12', reason: 'host_left' });
  assert.deepEqual(await caro.emitWithAck('party:join', { code: 'CHAU12' }), {
    ok: false,
    code: 'party_not_found',
  });
});

test('sala: quien abandona en plena partida no la corta; los demás terminan y él queda como «se fue»', async () => {
  const store = setup().withParty('SIGUE1', 'ana');
  const { url } = await startServer(store);
  const ana = await client(url, 'ana');
  const beto = await client(url, 'beto');
  const caro = await client(url, 'caro');
  assert.ok((await ana.emitWithAck('party:host', { code: 'SIGUE1' })).ok);
  assert.ok((await beto.emitWithAck('party:join', { code: 'SIGUE1' })).ok);
  assert.ok((await caro.emitWithAck('party:join', { code: 'SIGUE1' })).ok);

  const playing = next(caro, 'arcade:challenge');
  const finishAna = next(ana, 'battle:finish', 6_000);
  assert.ok((await ana.emitWithAck('party:start')).ok);
  await playing;
  assert.deepEqual(await caro.emitWithAck('battle:leave'), { ok: true, data: null });

  const result = await finishAna;
  assert.equal(result.party!.total, 3);
  const caroLine = result.party!.ranking.find((l) => l.username === 'caro')!;
  assert.equal(caroLine.left, true);
  assert.equal(result.party!.ranking.find((l) => l.username === 'beto')!.left, false);
});

test('ranking de la sala: puntos, después aciertos, después precisión; empates comparten puesto', () => {
  const line = (slot: number, score: number, correct: number, answered: number): BattleLine => ({
    slot,
    info: player(`p${slot}`),
    score,
    correct,
    answered,
    forfeited: false,
  });
  const ranking = partyRanking([
    line(1, 300, 3, 4),
    line(2, 500, 5, 5),
    line(3, 300, 3, 3),
    line(4, 300, 3, 3),
    line(5, 100, 1, 1),
  ]);
  assert.deepEqual(
    ranking.map((r) => [r.slot, r.rank]),
    [
      [2, 1],
      [3, 2],
      [4, 2],
      [1, 2],
      [5, 5],
    ],
  );
});

test('sala: el anfitrión cambia idioma y dificultad desde la sala; la partida sale con eso', async () => {
  const store = setup().withParty('AJUSTE', 'ana');
  const { url } = await startServer(store);
  const ana = await client(url, 'ana');
  const beto = await client(url, 'beto');
  const opened = await ana.emitWithAck('party:host', { code: 'AJUSTE' });
  assert.ok(opened.ok);
  assert.equal(opened.data.difficulty, 'auto');
  assert.equal(opened.data.languageCode, 'en');
  assert.ok((await beto.emitWithAck('party:join', { code: 'AJUSTE' })).ok);

  // Sólo el anfitrión, y sólo idiomas con Ranked y dificultades conocidas.
  assert.deepEqual(await beto.emitWithAck('party:settings', { difficulty: 'b2' }), {
    ok: false,
    code: 'not_party_host',
  });
  assert.deepEqual(await ana.emitWithAck('party:settings', { languageCode: 'xx' }), {
    ok: false,
    code: 'language_unavailable',
  });
  assert.deepEqual(
    // @ts-expect-error: dificultad inválida a propósito.
    await ana.emitWithAck('party:settings', { difficulty: 'imposible' }),
    { ok: false, code: 'invalid_payload' },
  );

  const seen = next(beto, 'party:lobby', 4_000, (l) => l.languageCode === 'it');
  const changed = await ana.emitWithAck('party:settings', { languageCode: 'it', difficulty: 'b1' });
  assert.ok(changed.ok);
  assert.equal(changed.data.difficulty, 'b1');
  const lobby = await seen;
  assert.equal(lobby.difficulty, 'b1');
  assert.equal(lobby.isHost, false);

  const start = next(beto, 'battle:start');
  assert.ok((await ana.emitWithAck('party:start')).ok);
  const snap = await start;
  // En italiano: cada uno con su rating en ese idioma (el inicial si no lo estudia).
  assert.equal(snap.languageCode, 'it');
  assert.deepEqual(
    snap.players.map((p) => p.rating),
    [100, 100],
  );
  // Durante la partida no se cambia nada.
  assert.deepEqual(await ana.emitWithAck('party:settings', { difficulty: 'a1' }), {
    ok: false,
    code: 'already_in_battle',
  });
});

test('sala: tras un reinicio, el anfitrión la reabre con el idioma y la dificultad que tenía', async () => {
  const store = setup().withParty('REABRE', 'ana');
  const { url } = await startServer(store);
  const ana = await client(url, 'ana');
  const res = await ana.emitWithAck('party:host', {
    code: 'REABRE',
    languageCode: 'fr',
    difficulty: 'c1',
  });
  assert.ok(res.ok);
  assert.equal(res.data.languageCode, 'fr');
  assert.equal(res.data.difficulty, 'c1');
});

test('sala en alemán y en japonés: los dos idiomas se pueden jugar', async () => {
  for (const [languageCode, code] of [
    ['de', 'ALEMAN'],
    ['ja', 'JAPONE'],
  ] as const) {
    const { url } = await startServer(setup().withParty(code, 'ana'));
    const ana = await client(url, 'ana');
    const res = await ana.emitWithAck('party:host', { code, languageCode, difficulty: 'a1' });
    assert.ok(res.ok, languageCode);
    assert.equal(res.data.languageCode, languageCode);
  }
});
