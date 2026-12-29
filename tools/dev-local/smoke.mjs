// Comprueba que el entorno local responde de punta a punta. Crea una cuenta y la borra.
import { createClient } from '@supabase/supabase-js';

import { keys, lanAddress, PORTS } from './config.mjs';

const url = `http://${lanAddress()}:${PORTS.gateway}`;
const api = createClient(url, keys().anon, { auth: { persistSession: false } });
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'ok   ' : 'FALLA'} ${name} ${detail}`);
  if (!ok) process.exitCode = 1;
};

const email = `prueba-${Date.now()}@polygo.local`;
const up = await api.auth.signUp({
  email,
  password: 'polygo123',
  options: { data: { polygo_curriculum_api: 1 } },
});
check('alta', Boolean(up.data.session), up.error?.message);
const again = await api.auth.signInWithPassword({ email, password: 'polygo123' });
check('entrar', Boolean(again.data.session), again.error?.message);
const bad = await api.auth.signInWithPassword({ email, password: 'otra-cosa' });
check('contraseña mala', bad.error?.code === 'invalid_credentials');
const refreshed = await api.auth.refreshSession({
  refresh_token: again.data.session.refresh_token,
});
check('renovar', Boolean(refreshed.data.session), refreshed.error?.message);
const me = await api.from('profiles').select('id, target_language');
check(
  'sólo ve su perfil',
  me.data?.length === 1 && me.data[0].id === up.data.user.id,
  me.error?.message,
);
const courses = await api.from('courses').select('code');
check(
  'cursos',
  courses.data?.length === 35,
  String(courses.data?.length ?? courses.error?.message),
);
const day = await api.rpc('word_of_the_day', { p_date: '2026-12-28' });
check('palabra del día', Boolean(day.data), day.error?.message);
const coach = await api.functions.invoke('coach-patterns', { body: {} });
check('función del Coach', coach.data?.supported === true, coach.error?.message);
const start = await api.functions.invoke('coach-patterns', {
  body: { action: 'start', session_id: crypto.randomUUID(), kind: 'patterns', level: 'A1' },
});
// Con el Coach nuevo encendido y sin Plus, la única puerta es el día del plan (409 plan_only).
const door = await start.error?.context?.json?.().catch(() => null);
check(
  'diagnóstico del Coach',
  start.data?.phase === 'diagnostic' || door?.error === 'plan_only',
  door?.error ?? start.error?.message,
);
const tts = await fetch(`${url}/storage/v1/object/public/tts/en/manifest.json`);
check('audios', tts.ok);
const next = await fetch(`${url}/dev/v1/next-day`, {
  method: 'POST',
  headers: { authorization: `Bearer ${refreshed.data.session.access_token}` },
});
check('día siguiente', next.ok, JSON.stringify(await next.json()));
const battle = await fetch(`http://${lanAddress()}:${PORTS.battle}/health`).catch((e) => e);
check('Ranked', battle.ok === true, String(battle.status ?? battle.message));
const admin = createClient(url, keys().service, { auth: { persistSession: false } });
const gone = await admin.auth.admin.deleteUser(up.data.user.id);
check('borrar la cuenta de prueba', !gone.error, gone.error?.message);
