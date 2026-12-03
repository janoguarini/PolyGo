// Microjuego «Imagen»: los objetos con emoji del banco de Ranked salen sólo cuando los dos jugadores lo
// pueden mostrar (HandshakeAuth.pictures). Una build anterior en la partida = ningún desafío «Imagen».
// Si la palabra ya está en el curso («apple»), esa misma palabra lleva la imagen.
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

// lookahead grande: cada jugador recibe 40 desafíos de entrada, sin tener que resolverlos.
const ARCADE_RULES = {
  ...ARCADE,
  countdownMs: 50,
  durationMs: 1_500,
  readyTimeoutMs: 3_000,
  lookahead: 40,
};

const servers: BattleServer[] = [];
const clients: Client[] = [];
after(async () => {
  for (const c of clients) c.disconnect();
  for (const s of servers) await s.close();
});

const OBJECTS: [string, string, string][] = [
  ['🍎', 'apple', 'manzana'],
  ['🐶', 'dog', 'perro'],
  ['🐱', 'cat', 'gato'],
  ['🏠', 'house', 'casa'],
  ['📕', 'book', 'libro'],
  ['🍞', 'bread', 'pan'],
  ['🥛', 'milk', 'leche'],
  ['🐴', 'horse', 'caballo'],
  ['🐟', 'fish', 'pez'],
  ['⭐', 'star', 'estrella'],
  ['🌳', 'tree', 'árbol'],
  ['🔑', 'key', 'llave'],
  ['🚲', 'bicycle', 'bicicleta'],
  ['🐘', 'elephant', 'elefante'],
];

const courseWords: RushWord[] = [
  // «apple» ya está en el curso (con el emoji de las lecciones, que no se usa).
  {
    id: 'w-apple',
    text: 'apple',
    translationEs: 'manzana',
    level: 'A1',
    unitId: 'a1-u01',
    emoji: '🍏',
  },
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `w-${i}`,
    text: `word${i}`,
    translationEs: `palabra${i}`,
    level: 'A1',
    unitId: `a1-u0${(i % 3) + 1}`,
  })),
];

const bankWords: RankedBankWordItem[] = OBJECTS.map(([emoji, text, es]) => ({
  id: `en.rb.pic.${text}`,
  level: 'A1',
  text,
  translations: { es },
  emoji,
}));

async function rankedChallenges(picturesA: boolean, picturesB: boolean): Promise<ChallengeView[]> {
  const store = new FakeStore().add(player('ana', 150), player('beto', 150));
  store.words = courseWords;
  store.sentences = [];
  store.rankedBank = { words: bankWords, sentences: [] };
  const server = createBattleServer({
    store,
    verifyToken: async (token) => (token.startsWith('tok-') ? token.slice(4) : null),
    logger: silentLogger,
    arcadeRules: ARCADE_RULES,
    tickMs: 20,
    random: seededRandom(9),
    botAfterMs: null,
  });
  servers.push(server);
  await new Promise<void>((resolve) => server.http.listen(0, resolve));
  const url = `http://127.0.0.1:${(server.http.address() as AddressInfo).port}`;
  const mk = (id: string, pictures: boolean) => {
    const c = connect(url, {
      transports: ['websocket'],
      // Una build anterior no manda `pictures`.
      auth: {
        token: `tok-${id}`,
        protocolVersion: ARCADE_PROTOCOL_VERSION,
        ...(pictures ? { pictures: true } : {}),
      },
      reconnection: false,
      forceNew: true,
    }) as Client;
    clients.push(c);
    return c;
  };
  const a = mk('ana', picturesA);
  const b = mk('beto', picturesB);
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
  let current = 0;
  for (let i = 0; i < 30; i++) {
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
    // Con tope: una respuesta que llega con la partida ya cerrada no tiene confirmación.
    const res = await a
      .timeout(1_000)
      .emitWithAck('arcade:answer', { battleId: snap.battleId, challengeIndex: c.index, answer })
      .catch(() => null);
    if (!res?.ok) break;
    if (res.data.done) current += 1;
  }
  await end;
  a.disconnect();
  b.disconnect();
  return seen;
}

test('los dos pueden verla: sale «Imagen» con objetos del banco', async () => {
  const seen = await rankedChallenges(true, true);
  const pictures = seen.filter(
    (c): c is Extract<ChallengeView, { kind: 'picture' }> => c.kind === 'picture',
  );
  assert.ok(pictures.length >= 2, `«Imagen»: ${pictures.length} de ${seen.length}`);
  const names = new Map(OBJECTS.map(([emoji, text]) => [text, emoji]));
  for (const c of pictures) {
    assert.ok(
      [...names.values()].includes(c.emoji),
      `emoji ${c.emoji} fuera de la lista (el de las lecciones no se usa)`,
    );
    assert.equal(c.options.length, 4);
    for (const option of c.options)
      assert.ok(names.has(option), `opción «${option}» no es un objeto`);
    assert.ok(
      c.options.some((o) => names.get(o) === c.emoji),
      'la respuesta está entre las opciones',
    );
    assert.equal('correctOption' in c, false, 'la vista no trae la respuesta');
  }
});

test('uno con una build anterior: ningún desafío «Imagen»', async () => {
  const seen = await rankedChallenges(true, false);
  assert.ok(seen.length >= 30, `vio ${seen.length} desafíos`);
  assert.equal(seen.filter((c) => c.kind === 'picture').length, 0);
});
