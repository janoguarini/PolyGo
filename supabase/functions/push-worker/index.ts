// push-worker: manda las solicitudes de amistad que ya pueden sonar, arranca y cierra «Salva tu racha» en la
// pantalla de bloqueo del iPhone y lee los recibos de Expo.
//
// Sólo la llama la base (push_tick, cada 15 minutos o al llegar una solicitud) y sólo si hay algo
// pendiente. Trae la cabecera x-push-key, que se compara con la guardada en push_worker: sin ella, 401.
//
// Desplegar con --no-verify-jwt: la base no manda un JWT de Supabase.
// APNS_KEY, APNS_KEY_ID y APNS_TEAM_ID: la clave .p8 de Apple. Sin las tres, «Salva tu racha» no sale.
// EXPO_ACCESS_TOKEN (opcional): sólo hace falta si se activa "enhanced push security" en EAS.
import { createClient } from 'npm:@supabase/supabase-js@2';

import { runPushWorker } from './worker.generated.js';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

function secretKey(): string {
  const keys = Deno.env.get('SUPABASE_SECRET_KEYS');
  if (keys) {
    const parsed = JSON.parse(keys) as Record<string, string>;
    if (parsed.default) return parsed.default;
  }
  return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  const key = req.headers.get('x-push-key') ?? '';
  if (!key) return json({ error: 'unauthorized' }, 401);
  const admin = createClient(Deno.env.get('SUPABASE_URL') ?? '', secretKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: allowed, error } = await admin.rpc('push_worker_allowed', { p_key: key });
  if (error) return json({ error: 'unavailable' }, 500);
  if (allowed !== true) return json({ error: 'unauthorized' }, 401);
  try {
    return json(
      await runPushWorker({
        admin,
        accessToken: Deno.env.get('EXPO_ACCESS_TOKEN'),
        apns: {
          key: Deno.env.get('APNS_KEY'),
          keyId: Deno.env.get('APNS_KEY_ID'),
          teamId: Deno.env.get('APNS_TEAM_ID'),
        },
      }),
    );
  } catch (e) {
    console.error('push-worker:', e instanceof Error ? e.message : e);
    return json({ error: 'failed' }, 500);
  }
});
