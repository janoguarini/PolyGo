// Sala 1 vs 1 con código: el amigo entra, esperan, el anfitrión elige y arranca; vuelven a la sala.
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, test } from 'node:test';

import { io as connect, type Socket } from 'socket.io-client';

import { ARCADE } from '../../shared/arcade';
import {
  ARCADE_PROTOCOL_VERSION,
  WORD_RUSH,
  WORD_RUSH_PROTOCOL_VERSION,
  type ClientToServerEvents,
  type ServerToClientEvents,
} from '../../shared/protocol';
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
  const store = new FakeStore().add(player('ana', 1200), player('beto', 900), player('caro', 1000));
  store.words = ARCADE_WORDS;
  store.sentences = ARCADE_SENTENCES;
  return store;
}

async function startServer(store: FakeStore): Promise<string> {
  const server = createBattleServer({
    store,
    verifyToken: async (token) => (token.startsWith('tok-') ? token.slice(4) : null),
    logger: silentLogger,
    rules: RULES,
    arcadeRules: ARCADE_RULES,
    tickMs: 20,
    random: seededRandom(3),
    botAfterMs: null,
  });
  servers.push(server);
  await new Promise<void>((resolve) => server.http.listen(0, resolve));
  return `http://127.0.0.1:${(server.http.address() as AddressInfo).port}`;
}

async function client(url: string, userId: string, protocolVersion = ARCADE_PROTOCOL_VERSION) {
  const socket: Client = connect(url, {
    transports: ['websocket'],
    auth: { token: `tok-${userId}`, protocolVersion },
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
): Promise<Parameters<ServerToClientEvents[E]>[0]> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`timeout esperando ${event}`)), timeoutMs);
    // @ts-expect-error: el listener genérico recibe el payload del evento E.
    socket.once(event, (payload) => {
      clearTimeout(timer);
      resolve(payload);
    });
  });
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Junta los challenge:lobby que llegan (el último manda). */
function lobbies(socket: Client) {
  const seen: Parameters<ServerToClientEvents['challenge:lobby']>[0][] = [];
  socket.on('challenge:lobby', (l) => seen.push(l));
  return {
    seen,
    last: () => seen[seen.length - 1],
    until: async (pred: (l: (typeof seen)[number]) => boolean, timeoutMs = 3_000) => {
      const end = Date.now() + timeoutMs;
      while (Date.now() < end) {
        const l = seen[seen.length - 1];
        if (l && pred(l)) return l;
        await wait(20);
      }
      throw new Error('timeout esperando challenge:lobby');
    },
  };
}

/** Juega la partida hasta el final (los dos confirman). */
async function playOut(ana: Client, beto: Client) {
  const [snapA] = await Promise.all([next(ana, 'match:found'), next(beto, 'match:found')]);
  const finishA = next(ana, 'battle:finish', 6_000);
  const finishB = next(beto, 'battle:finish', 6_000);
  await ana.emitWithAck('match:ready', { battleId: snapA.battleId });
  await beto.emitWithAck('match:ready', { battleId: snapA.battleId });
  await Promise.all([finishA, finishB]);
  return snapA;
}

test('sala 1 vs 1: el amigo entra y esperan; arranca el anfitrión; al terminar vuelven a la sala con el mismo código', async () => {
  const store = setup().addChallenge('ROOM11', 'ana');
  const url = await startServer(store);
  const ana = await client(url, 'ana');
  const beto = await client(url, 'beto');
  const la = lobbies(ana);
  const lb = lobbies(beto);

  assert.equal((await ana.emitWithAck('challenge:host', { code: 'ROOM11', lobby: true })).ok, true);
  const empty = await la.until((l) => l.guest === null);
  assert.equal(empty.isHost, true);
  assert.equal(empty.host.username, 'ana');
  assert.equal(empty.difficulty, 'auto');

  let found = false;
  ana.on('match:found', () => (found = true));
  assert.equal((await beto.emitWithAck('challenge:join', { code: 'ROOM11' })).ok, true);
  const withGuest = await la.until((l) => l.guest !== null);
  assert.equal(withGuest.guest!.username, 'beto');
  const guestView = await lb.until((l) => l.guest !== null);
  assert.equal(guestView.isHost, false);
  // No arranca sola.
  await wait(200);
  assert.equal(found, false);

  // Sólo el anfitrión arranca y cambia la dificultad.
  assert.deepEqual(await beto.emitWithAck('challenge:start'), {
    ok: false,
    code: 'not_party_host',
  });
  assert.deepEqual(await beto.emitWithAck('challenge:settings', { difficulty: 'b1' }), {
    ok: false,
    code: 'not_party_host',
  });
  const changed = await ana.emitWithAck('challenge:settings', { difficulty: 'a1' });
  assert.equal(changed.ok && changed.data.difficulty, 'a1');
  await lb.until((l) => l.difficulty === 'a1');

  const firstMatch = playOut(ana, beto);
  assert.deepEqual(await ana.emitWithAck('challenge:start'), { ok: true, data: null });
  const first = await firstMatch;
  assert.equal(first.mode, 'friendly');
  // Dificultad fija: por rango, sin cruzar unidades.
  assert.deepEqual(store.rushUnitCalls, []);

  // De vuelta en la sala, los dos, sin partida.
  await la.until((l) => l.guest !== null && !l.playing && la.seen.some((x) => x.playing));
  await lb.until((l) => !l.playing);

  // El anfitrión cambió el idioma (en la base) y arranca otra con el MISMO código.
  store.setChallengeLanguage('ROOM11', 'it');
  const it = await ana.emitWithAck('challenge:settings', {});
  assert.equal(it.ok && it.data.languageCode, 'it');
  const secondMatch = playOut(ana, beto);
  assert.equal((await ana.emitWithAck('challenge:start')).ok, true);
  const second = await secondMatch;
  assert.equal(second.languageCode, 'it');
  assert.notEqual(second.battleId, first.battleId);
  assert.deepEqual(
    store.friendlyStarts.map((f) => [f.code, f.host, f.guest]),
    [
      ['ROOM11', 'ana', 'beto'],
      ['ROOM11', 'ana', 'beto'],
    ],
  );
});

test('sala 1 vs 1: sin el amigo no arranca; si sale, el anfitrión sigue esperando; un tercero no entra', async () => {
  const store = setup().addChallenge('ROOM22', 'ana');
  const url = await startServer(store);
  const ana = await client(url, 'ana');
  const beto = await client(url, 'beto');
  const caro = await client(url, 'caro');
  const la = lobbies(ana);
  await ana.emitWithAck('challenge:host', { code: 'ROOM22', lobby: true });
  assert.deepEqual(await ana.emitWithAck('challenge:start'), {
    ok: false,
    code: 'party_too_small',
  });
  assert.equal((await beto.emitWithAck('challenge:join', { code: 'ROOM22' })).ok, true);
  assert.deepEqual(await caro.emitWithAck('challenge:join', { code: 'ROOM22' }), {
    ok: false,
    code: 'party_full',
  });
  await la.until((l) => l.guest !== null);
  assert.deepEqual(await beto.emitWithAck('challenge:leave'), { ok: true, data: null });
  await la.until((l) => l.guest === null);
  // Ahora sí puede entrar otro.
  assert.equal((await caro.emitWithAck('challenge:join', { code: 'ROOM22' })).ok, true);
  assert.equal((await la.until((l) => l.guest !== null)).guest!.username, 'caro');
});

test('sala 1 vs 1: si el anfitrión sale, al amigo se le avisa que se cerró', async () => {
  const store = setup().addChallenge('ROOM33', 'ana');
  const url = await startServer(store);
  const ana = await client(url, 'ana');
  const beto = await client(url, 'beto');
  await ana.emitWithAck('challenge:host', { code: 'ROOM33', lobby: true });
  await beto.emitWithAck('challenge:join', { code: 'ROOM33' });
  const closed = next(beto, 'challenge:closed');
  await ana.emitWithAck('queue:leave');
  assert.deepEqual(await closed, { code: 'ROOM33', reason: 'host_left' });
});

test('sala 1 vs 1: el anfitrión que se reconecta vuelve a su sala con el amigo adentro', async () => {
  const store = setup().addChallenge('ROOM44', 'ana');
  const url = await startServer(store);
  const ana = await client(url, 'ana');
  const beto = await client(url, 'beto');
  await ana.emitWithAck('challenge:host', { code: 'ROOM44', lobby: true, difficulty: 'b2' });
  await beto.emitWithAck('challenge:join', { code: 'ROOM44' });
  ana.disconnect();
  await wait(100);
  const ana2 = await client(url, 'ana');
  const la = lobbies(ana2);
  assert.equal(
    (await ana2.emitWithAck('challenge:host', { code: 'ROOM44', lobby: true })).ok,
    true,
  );
  const back = await la.until((l) => l.guest !== null);
  assert.equal(back.guest!.username, 'beto');
  assert.equal(back.difficulty, 'b2');
});
