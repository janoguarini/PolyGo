import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';

import { io as connect, type Socket } from 'socket.io-client';

import {
  WORD_RUSH,
  WORD_RUSH_PROTOCOL_VERSION as PROTOCOL_VERSION,
  type ClientToServerEvents,
  type ServerToClientEvents,
} from '../../shared/protocol';
import { createBattleServer } from '../src/server';
import { silentLogger } from '../src/types';
import { FakeStore, player, seededRandom } from './helpers';

type Client = Socket<ServerToClientEvents, ClientToServerEvents>;

test('drenaje (deploy): /health 503, no entran partidas nuevas y termina sin partidas', async () => {
  const store = new FakeStore().add(player('alice'), player('bob'));
  const server = createBattleServer({
    store,
    verifyToken: async (token) => (token.startsWith('tok-') ? token.slice(4) : null),
    logger: silentLogger,
    tickMs: 20,
    random: seededRandom(3),
    botAfterMs: null,
  });
  await new Promise<void>((resolve) => server.http.listen(0, resolve));
  const url = `http://127.0.0.1:${(server.http.address() as AddressInfo).port}`;

  assert.equal((await fetch(`${url}/health`)).status, 200);

  const alice: Client = connect(url, {
    transports: ['websocket'],
    auth: { token: 'tok-alice', protocolVersion: PROTOCOL_VERSION },
    reconnection: true,
    reconnectionDelay: 50,
    forceNew: true,
  });
  await new Promise<void>((resolve) => alice.once('connect', () => resolve()));

  // Sin partida: el drenaje le corta el transporte y el cliente reconecta solo.
  const reconnected = new Promise<void>((resolve) => alice.io.once('reconnect', () => resolve()));
  const drained = await server.drain(1_000);
  assert.deepEqual(drained, { remaining: 0 });

  const health = await fetch(`${url}/health`);
  assert.equal(health.status, 503);
  assert.equal(((await health.json()) as { draining: boolean }).draining, true);

  // Si la reconexión vuelve a caer en la instancia que se apaga, no se arma ninguna partida nueva.
  await reconnected;
  assert.deepEqual(await alice.emitWithAck('queue:join', { mode: 'ranked' }), {
    ok: false,
    code: 'server_error',
  });
  assert.equal(server.stats().queued, 0);

  alice.disconnect();
  await server.close();
});

test('drenaje: la partida en curso termina con resultado; los que no juegan pasan a la instancia nueva', async () => {
  const store = new FakeStore().add(player('ana'), player('beto'), player('caro'), player('dani'));
  const server = createBattleServer({
    store,
    verifyToken: async (token) => (token.startsWith('tok-') ? token.slice(4) : null),
    logger: silentLogger,
    tickMs: 20,
    random: seededRandom(5),
    botAfterMs: null,
    rules: {
      ...WORD_RUSH,
      questionCount: 4,
      countdownMs: 50,
      durationMs: 1_500,
      readyTimeoutMs: 2_000,
    },
  });
  await new Promise<void>((resolve) => server.http.listen(0, resolve));
  const url = `http://127.0.0.1:${(server.http.address() as AddressInfo).port}`;
  const open = (userId: string, reconnection = false): Client =>
    connect(url, {
      transports: ['websocket'],
      auth: { token: `tok-${userId}`, protocolVersion: PROTOCOL_VERSION },
      reconnection,
      forceNew: true,
    });
  const ready = (s: Client) => new Promise<void>((r) => s.once('connect', () => r()));

  const ana = open('ana');
  const beto = open('beto');
  const caro = open('caro', true); // en la cola
  const dani = open('dani', true); // mirando, sin partida
  await Promise.all([ready(ana), ready(beto), ready(caro), ready(dani)]);

  const found = new Promise<{ battleId: string }>((r) => ana.once('match:found', r));
  await ana.emitWithAck('queue:join', { mode: 'ranked' });
  await beto.emitWithAck('queue:join', { mode: 'ranked' });
  const { battleId } = await found;
  await ana.emitWithAck('match:ready', { battleId });
  await beto.emitWithAck('match:ready', { battleId });
  // Carol entra a la cola con un rating que no empareja con nadie libre.
  await caro.emitWithAck('queue:join', { mode: 'ranked' });
  assert.equal(server.stats().queued, 1);

  const caroGone = new Promise<string>((r) => caro.once('disconnect', r));
  const daniGone = new Promise<string>((r) => dani.once('disconnect', r));
  const finished = new Promise<{ status: string }>((r) => ana.once('battle:finish', r));
  let drainedAt = 0;
  const drain = server.drain(10_000).then((res) => {
    drainedAt = Date.now();
    return res;
  });

  // Los que no juegan: transporte cerrado → reconexión automática (en Railway, a la instancia nueva).
  assert.equal(await caroGone, 'transport close');
  assert.equal(await daniGone, 'transport close');
  assert.equal(server.stats().queued, 0, 'la cola de la instancia vieja queda vacía');

  // La partida sigue en la instancia vieja y termina con resultado.
  assert.equal(ana.connected && beto.connected, true);
  const result = await finished;
  const finishedAt = Date.now();
  assert.equal(result.status, 'completed');
  assert.deepEqual(await drain, { remaining: 0 });
  assert.ok(drainedAt >= finishedAt - 50, 'el drenaje esperó a que terminara la partida');

  for (const s of [ana, beto, caro, dani]) s.disconnect();
  await server.close();
});
