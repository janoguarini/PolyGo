// Fase 3 de la escalera: el banco de Ranked avanzado (C1 y dichos) se suma al contenido de Ranked y la
// mezcla del rango decide cuánto sale: en Gran Maestro manda, en Bronce no aparece. Si el banco no se
// puede leer, la partida se juega igual con el contenido de los cursos.
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, test } from 'node:test';

import { io as connect, type Socket } from 'socket.io-client';

import { ARCADE, type ChallengeView } from '../../shared/arcade';
import {
  ARCADE_PROTOCOL_VERSION,
  type BattleSnapshot,
  type ClientToServerEvents,
  type ServerToClientEvents,
} from '../../shared/protocol';
import type { RushWord } from '../../shared/wordRush';
import { createBattleServer, type BattleServer } from '../src/server';
import { silentLogger, type RankedBankWordItem } from '../src/types';
import { FakeStore, player, seededRandom } from './helpers';

type Client = Socket<ServerToClientEvents, ClientToServerEvents>;

const ARCADE_RULES = { ...ARCADE, countdownMs: 50, durationMs: 1_500, readyTimeoutMs: 3_000 };

const servers: BattleServer[] = [];
const clients: Client[] = [];
after(async () => {
  for (const c of clients) c.disconnect();
  for (const s of servers) await s.close();
});

const courseWords = (level: string, n: number): RushWord[] =>
  Array.from({ length: n }, (_, i) => ({
    id: `w-${level}-${i}`,
    text: `${level.toLowerCase()}word${i}`,
    translationEs: `${level.toLowerCase()}palabra${i}`,
    level,
    unitId: `${level.toLowerCase()}-u0${(i % 3) + 1}`,
  }));
const bankWords = (level: 'C1' | 'IDIOM', n: number): RankedBankWordItem[] =>
  Array.from({ length: n }, (_, i) => ({
    id: `en.rb.${level.toLowerCase()}.item-${i}`,
    level,
    text: `bank${level.toLowerCase()}${i}`,
    translations: {
      es: `banco${level.toLowerCase()}${i}`,
      pt: `bancopt${level.toLowerCase()}${i}`,
    },
  }));

function setup(rating: number, bank: 'ok' | 'fails') {
  const store = new FakeStore().add(player('ana', rating), player('beto', rating));
  store.words = [...courseWords('A1', 30), ...courseWords('B2', 30)];
  store.sentences = [];
  store.rankedBank = { words: [...bankWords('C1', 30), ...bankWords('IDIOM', 30)], sentences: [] };
  if (bank === 'fails') {
    store.loadRankedBank = async () => {
      throw new Error('relation "ranked_bank_words" does not exist');
    };
  }
  return store;
}

async function rankedChallenges(store: FakeStore): Promise<ChallengeView[]> {
  const server = createBattleServer({
    store,
    verifyToken: async (token) => (token.startsWith('tok-') ? token.slice(4) : null),
    logger: silentLogger,
    arcadeRules: ARCADE_RULES,
    tickMs: 20,
    random: seededRandom(5),
    botAfterMs: null,
  });
  servers.push(server);
  await new Promise<void>((resolve) => server.http.listen(0, resolve));
  const url = `http://127.0.0.1:${(server.http.address() as AddressInfo).port}`;
  const mk = (id: string) => {
    const c = connect(url, {
      transports: ['websocket'],
      auth: { token: `tok-${id}`, protocolVersion: ARCADE_PROTOCOL_VERSION },
      reconnection: false,
      forceNew: true,
    }) as Client;
    clients.push(c);
    return c;
  };
  const a = mk('ana');
  const b = mk('beto');
  await Promise.all(
    [a, b].map((c) => new Promise<void>((resolve) => c.once('connect', () => resolve()))),
  );
  const found = new Promise<BattleSnapshot>((resolve) => a.once('match:found', resolve));
  const seen: ChallengeView[] = [];
  a.on('arcade:challenge', (c) => seen.push(c));
  await a.emitWithAck('queue:join', { mode: 'ranked' });
  await b.emitWithAck('queue:join', { mode: 'ranked' });
  const snap = await found;
  const end = new Promise((resolve) => a.once('battle:finish', resolve));
  await a.emitWithAck('match:ready', { battleId: snap.battleId });
  await b.emitWithAck('match:ready', { battleId: snap.battleId });
  await new Promise((r) => setTimeout(r, 150));
  // Responde para que lleguen más desafíos.
  let current = 0;
  for (let i = 0; i < 15; i++) {
    const c = seen.find((x) => x.index === current);
    if (!c) break;
    const answer =
      c.kind === 'swipe'
        ? { kind: 'swipe' as const, accept: true }
        : c.kind === 'audio' || c.kind === 'picture'
          ? { kind: c.kind, option: 0 }
          : c.kind === 'connect'
            ? { kind: 'connect' as const, left: 0, right: 0 }
            : { kind: 'sentence' as const, order: c.tokens.map((_, k) => k) };
    const res = await a.emitWithAck('arcade:answer', {
      battleId: snap.battleId,
      challengeIndex: c.index,
      answer,
    });
    if (!res.ok) break;
    if (res.data.done) current += 1;
  }
  await end;
  a.disconnect();
  b.disconnect();
  return seen;
}

/** Textos de la palabra (o palabras) de cada desafío. */
const promptsOf = (seen: ChallengeView[]) =>
  seen.flatMap((c) =>
    c.kind === 'swipe' || c.kind === 'audio' ? [c.prompt] : c.kind === 'connect' ? c.left : [],
  );

test('Gran Maestro: la mayoría del contenido sale del banco (C1 y dichos)', async () => {
  const store = setup(3300, 'ok');
  const prompts = promptsOf(await rankedChallenges(store));
  assert.ok(prompts.length >= 5, `vio ${prompts.length} palabras`);
  const fromBank = prompts.filter((p) => p.startsWith('bank')).length;
  assert.ok(fromBank / prompts.length >= 0.6, `del banco: ${fromBank}/${prompts.length}`);
  assert.deepEqual(store.rankedBankCalls, ['en']);
});

test('Bronce: nada del banco ni de B2 (sólo A1)', async () => {
  const store = setup(150, 'ok');
  const prompts = promptsOf(await rankedChallenges(store));
  assert.ok(prompts.length >= 5, `vio ${prompts.length} palabras`);
  assert.ok(
    prompts.every((p) => p.startsWith('a1word')),
    `fuera de A1: ${prompts.filter((p) => !p.startsWith('a1word')).join(', ')}`,
  );
});

test('si el banco no se puede leer, la partida se juega igual con el contenido de los cursos', async () => {
  const store = setup(3300, 'fails');
  const prompts = promptsOf(await rankedChallenges(store));
  assert.ok(prompts.length >= 5, `vio ${prompts.length} palabras`);
  assert.ok(prompts.every((p) => !p.startsWith('bank')));
});
