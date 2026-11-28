// Prueba de carga LOCAL del servidor de partidas: N jugadores reales (socket.io-client) contra el
// servidor de producción corriendo en un proceso hijo con base en memoria (loadtest/server.ts).
//
//   npm --prefix server run loadtest -- 1000          # 1000 usuarios concurrentes (500 partidas)
//   LOAD_DB_LATENCY_MS=80 LOAD_MATCH_MS=60000 npm --prefix server run loadtest -- 500
//
// Flujo por jugador (el de la app): conectar → queue:join ranked → match:found → match:ready →
// responder cada pregunta tras 0,8-1,6 s "pensando" → battle:finish. Mide la latencia de cada ack
// (lo que siente el jugador al responder), errores, CPU/RAM del servidor y bytes por partida.
// NO toca Supabase ni producción.
import { fork } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { io as connect, type Socket } from 'socket.io-client';

import {
  WORD_RUSH_PROTOCOL_VERSION,
  type ClientToServerEvents,
  type QuestionView,
  type ServerToClientEvents,
} from '../../shared/protocol';
import { WORDS } from '../test/helpers';

type Client = Socket<ServerToClientEvents, ClientToServerEvents>;

const users = Number(process.argv[2] ?? process.env.LOAD_USERS ?? 100);
const rampPerSecond = Number(process.env.LOAD_RAMP_PER_S ?? 200);

const child = fork(fileURLToPath(new URL('./server.ts', import.meta.url)), {
  env: { ...process.env, LOAD_USERS: String(users) },
  execArgv: ['--import', 'tsx'],
});

const samples: {
  cpuPct: number;
  rssMb: number;
  heapMb: number;
  battles: number;
  connected: number;
}[] = [];
const port = await new Promise<number>((resolve) =>
  child.on('message', (m: { type: string; port?: number }) => {
    if (m.type === 'listening') resolve(m.port!);
    if (m.type === 'sample') samples.push(m as never);
  }),
);
const url = `http://127.0.0.1:${port}`;

const ackLatencies: number[] = [];
const matchFoundMs: number[] = [];
let errors = 0;
const errorKinds: Record<string, number> = {};
const countError = (kind: string) => {
  errors++;
  errorKinds[kind] = (errorKinds[kind] ?? 0) + 1;
};
let timeouts = 0;
let finished = 0;
let bytesIn = 0;
let bytesOut = 0;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const answerFor = (q: QuestionView) => {
  if (q.kind === 'write') {
    const word = WORDS.find((w) => w.translationEs === q.prompt);
    return { text: word?.text ?? 'x' };
  }
  const word = WORDS.find((w) => w.text === q.prompt || w.translationEs === q.prompt);
  const right = word
    ? q.options.indexOf(q.direction === 'en_es' ? word.translationEs : word.text)
    : 0;
  // 70 % de aciertos, como un jugador real.
  return { option: Math.random() < 0.7 ? Math.max(0, right) : (right + 1) % q.options.length };
};

async function playOne(i: number): Promise<void> {
  const socket: Client = connect(url, {
    transports: ['websocket'],
    auth: { token: `tok-u${i}`, protocolVersion: WORD_RUSH_PROTOCOL_VERSION },
    reconnection: false,
    forceNew: true,
    timeout: 20_000,
  });
  socket.io.on('open', () => {
    const engine = socket.io.engine;
    engine.on('packet', (p: { data?: unknown }) => {
      bytesIn += typeof p.data === 'string' ? p.data.length : 0;
    });
    engine.on('packetCreate', (p: { data?: unknown }) => {
      bytesOut += typeof p.data === 'string' ? p.data.length : 0;
    });
  });
  try {
    await new Promise<void>((resolve, reject) => {
      socket.once('connect', () => resolve());
      socket.once('connect_error', reject);
    });
    const t0 = performance.now();
    const found = new Promise<{ battleId: string }>((resolve) =>
      socket.once('match:found', resolve),
    );
    const joined = await socket.timeout(15_000).emitWithAck('queue:join', { mode: 'ranked' });
    if (!joined.ok) throw new Error(`queue:join ${joined.code}`);
    const { battleId } = await found;
    matchFoundMs.push(performance.now() - t0);

    const done = new Promise<void>((resolve) => socket.once('battle:finish', () => resolve()));
    let over = false;
    void done.then(() => (over = true));
    socket.on('battle:question', (q) => {
      void (async () => {
        await sleep(800 + Math.random() * 800);
        if (over) return;
        const s = performance.now();
        try {
          const res = await socket
            .timeout(10_000)
            .emitWithAck('battle:answer', { battleId, questionIndex: q.index, ...answerFor(q) });
          ackLatencies.push(performance.now() - s);
          if (!res.ok && res.code !== 'battle_over' && res.code !== 'stale_question')
            countError(`answer:${res.code}`);
        } catch {
          timeouts++;
        }
      })();
    });
    await socket.timeout(15_000).emitWithAck('match:ready', { battleId });
    await done;
    finished++;
  } catch (err) {
    if (String(err).includes('timed out') || String(err).includes('timeout')) timeouts++;
    else countError(String(err).slice(0, 60));
  } finally {
    socket.disconnect();
  }
}

const started = performance.now();
const runs: Promise<void>[] = [];
for (let i = 0; i < users; i++) {
  runs.push(playOne(i));
  if ((i + 1) % Math.max(1, Math.floor(rampPerSecond / 10)) === 0) await sleep(100);
}
await Promise.all(runs);
const elapsedS = (performance.now() - started) / 1000;

const pct = (xs: number[], p: number) => {
  if (xs.length === 0) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor((p / 100) * s.length))]!;
};
const busy = samples.filter((s) => s.battles > 0);
const report = {
  users,
  battles: users / 2,
  finished,
  errors,
  errorKinds,
  timeouts,
  elapsedS: Number(elapsedS.toFixed(1)),
  answers: ackLatencies.length,
  answersPerS: Number((ackLatencies.length / elapsedS).toFixed(1)),
  ackMs: {
    p50: Number(pct(ackLatencies, 50).toFixed(1)),
    p95: Number(pct(ackLatencies, 95).toFixed(1)),
    p99: Number(pct(ackLatencies, 99).toFixed(1)),
  },
  matchFoundMs: {
    p50: Math.round(pct(matchFoundMs, 50)),
    p95: Math.round(pct(matchFoundMs, 95)),
  },
  serverCpuPct: {
    avg: Number((busy.reduce((a, s) => a + s.cpuPct, 0) / Math.max(1, busy.length)).toFixed(1)),
    max: Number(Math.max(0, ...busy.map((s) => s.cpuPct)).toFixed(1)),
  },
  serverRssMbMax: Number(Math.max(0, ...samples.map((s) => s.rssMb)).toFixed(0)),
  kbPerPlayerIn: Number((bytesIn / 1024 / Math.max(1, users)).toFixed(1)),
  kbPerPlayerOut: Number((bytesOut / 1024 / Math.max(1, users)).toFixed(1)),
};
console.log(JSON.stringify(report, null, 2));
child.send({ type: 'stop' });
