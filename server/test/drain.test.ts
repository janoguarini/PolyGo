import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';

import { io as connect, type Socket } from 'socket.io-client';

import {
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
    reconnection: false,
    forceNew: true,
  });
  await new Promise<void>((resolve) => alice.once('connect', () => resolve()));

  const drained = await server.drain(1_000);
  assert.deepEqual(drained, { remaining: 0 });

  const health = await fetch(`${url}/health`);
  assert.equal(health.status, 503);
  assert.equal(((await health.json()) as { draining: boolean }).draining, true);

  // La conexión sigue viva (las partidas en curso se terminan), pero no se arma ninguna nueva.
  assert.deepEqual(await alice.emitWithAck('queue:join', { mode: 'ranked' }), {
    ok: false,
    code: 'server_error',
  });
  assert.equal(server.stats().queued, 0);

  alice.disconnect();
  await server.close();
});
