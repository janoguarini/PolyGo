// Servidor de partidas REAL (createBattleServer) con una base en memoria, para pruebas de carga locales.
// Nunca toca Supabase. Lo lanza loadtest/run.ts como proceso hijo y le reporta CPU y memoria por IPC.
import type { AddressInfo } from 'node:net';

import { WORD_RUSH } from '../../shared/protocol';
import { createBattleServer } from '../src/server';
import { silentLogger, type BattleStore } from '../src/types';
import { FakeStore, player } from '../test/helpers';

const users = Number(process.env.LOAD_USERS ?? 100);
/** Latencia simulada de cada llamada a la base (ms): Supabase desde Railway ronda 20-80 ms. */
const dbLatencyMs = Number(process.env.LOAD_DB_LATENCY_MS ?? 40);
const durationMs = Number(process.env.LOAD_MATCH_MS ?? 20_000);

const store = new FakeStore();
for (let i = 0; i < users; i++) store.add(player(`u${i}`, 1000));

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
// Cada método async de la base tarda dbLatencyMs (como un viaje real a PostgREST).
const slowStore = new Proxy(store, {
  get(target, prop, receiver) {
    const value = Reflect.get(target, prop, receiver);
    if (typeof value !== 'function') return value;
    return async (...args: unknown[]) => {
      await sleep(dbLatencyMs);
      return (value as (...a: unknown[]) => unknown).apply(target, args);
    };
  },
}) as unknown as BattleStore;

const server = createBattleServer({
  store: slowStore,
  verifyToken: async (token) => {
    await sleep(dbLatencyMs); // auth.getUser es un viaje HTTP por conexión
    return token.startsWith('tok-') ? token.slice(4) : null;
  },
  logger: silentLogger,
  rules: { ...WORD_RUSH, questionCount: 200, countdownMs: 500, durationMs, readyTimeoutMs: 15_000 },
  botAfterMs: null,
  // Sin límite artificial por evento: queremos ver el límite real del proceso.
  maxEventsPerSecond: 1_000,
});

server.http.listen(0, () => {
  const port = (server.http.address() as AddressInfo).port;
  process.send?.({ type: 'listening', port });
});

let lastCpu = process.cpuUsage();
let lastAt = performance.now();
setInterval(() => {
  const cpu = process.cpuUsage(lastCpu);
  const now = performance.now();
  const pct = ((cpu.user + cpu.system) / 1000 / (now - lastAt)) * 100;
  lastCpu = process.cpuUsage();
  lastAt = now;
  const mem = process.memoryUsage();
  process.send?.({
    type: 'sample',
    cpuPct: pct,
    rssMb: mem.rss / 2 ** 20,
    heapMb: mem.heapUsed / 2 ** 20,
    ...server.stats(),
    settled: store.settled.size,
  });
}, 1_000).unref();

process.on('message', (m: { type?: string }) => {
  if (m?.type === 'stop') void server.close().then(() => process.exit(0));
});
