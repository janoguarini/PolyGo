// Muestra en la terminal lo que el Coach le arma a una cuenta local: node tools/dev-local/peek.mjs errores [día]
import { randomUUID } from 'node:crypto';

import { createClient } from '@supabase/supabase-js';

import { keys, PORTS } from './config.mjs';

const [name = 'errores', day] = process.argv.slice(2);
const api = createClient(`http://127.0.0.1:${PORTS.gateway}`, keys().anon, {
  auth: { persistSession: false },
});
await api.auth.signInWithPassword({ email: `${name}@polygo.local`, password: 'polygo123' });
const call = async (body) => {
  const { data, error } = await api.functions.invoke('coach-patterns', {
    body: { time_zone: 'America/Argentina/Buenos_Aires', ...body },
  });
  return error ? await error.context.text() : data;
};
console.time('home');
const home = await call({ action: 'home' });
console.timeEnd('home');
console.log(JSON.stringify({ ...home, plan: undefined }), JSON.stringify(home.plan?.intro));
for (const d of home.plan?.days ?? []) {
  console.log(
    d.day,
    d.kind,
    d.locked ? '🔒' : '',
    d.done_on ?? '',
    '|',
    d.title,
    '|',
    JSON.stringify(d.reason),
  );
}
if (day) {
  console.time('start');
  const s = await call({
    action: 'start',
    kind: 'plan',
    session_id: randomUUID(),
    day: Number(day),
    level: 'A1',
  });
  console.timeEnd('start');
  for (const e of s.exercises ?? [])
    console.log(
      e.type,
      '|',
      e.payload.source ??
        e.payload.sentence ??
        e.payload.word ??
        e.payload.audioText ??
        e.payload.translation ??
        e.payload.question,
      '|',
      e.payload.options ?? e.payload.tokens ?? '',
      '→',
      e.answer,
      '|',
      JSON.stringify(s.items[e.id]),
      s.topicOf[e.id],
    );
  if (!s.exercises) console.log(s);
}
