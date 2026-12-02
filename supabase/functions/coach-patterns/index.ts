// coach-patterns: los patrones de error de la persona para el Coach (fase 2 del detector, sin IA).
//
//   POST {}  (con el token del usuario)
//     1. coach_pending_errors: sus errores en primer intento todavía sin clasificar con la versión
//        vigente del clasificador (también los viejos: el historial se procesa solo);
//     2. los clasifica con shared/coachPatterns.ts (patterns.generated.js);
//     3. coach_save_classifications: los guarda;
//     4. coach_recent_classifications: lo clasificado del curso activo → los patrones principales con
//        su título, explicación y los ejemplos reales (buildCoachPatterns).
//   → CoachPatternsResponse (shared/coachPatterns.ts).
//
// Separada de learning-session a propósito: si algo falla acá, sólo se ve afectado el Coach; las
// lecciones y los repasos no pasan por esta función.
//
// verify_jwt = false: valida el token con auth.getUser (igual que learning-session). Las funciones
// SQL que llama sólo las puede ejecutar service_role.
import { createClient } from 'npm:@supabase/supabase-js@2';

import { buildCoachPatterns, classificationRow, CLASSIFIER_VERSION } from './patterns.generated.js';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });

function secretKey(): string {
  const keys = Deno.env.get('SUPABASE_SECRET_KEYS');
  if (keys) {
    const parsed = JSON.parse(keys) as Record<string, string>;
    if (parsed.default) return parsed.default;
  }
  return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
}

/** Cuántos errores pendientes se clasifican por llamada y cuántos recientes se resumen. */
const PENDING_LIMIT = 300;
const RECENT_LIMIT = 300;
const TOP_PATTERNS = 5;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);

  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '').trim();
  if (!token) return json({ error: 'unauthorized' }, 401);

  let admin: ReturnType<typeof createClient>;
  try {
    const url = Deno.env.get('SUPABASE_URL') ?? '';
    const key = secretKey();
    if (!url || !key) throw new Error('SUPABASE_URL o la clave de servicio no están configuradas');
    admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  } catch (e) {
    console.error('coach-patterns: configuración inválida:', e instanceof Error ? e.message : e);
    return json({ error: 'server_error' }, 500);
  }
  const authResult = await admin.auth.getUser(token).catch((e: unknown) => {
    console.error('coach-patterns: auth.getUser falló:', e instanceof Error ? e.message : e);
    return null;
  });
  if (!authResult) return json({ error: 'server_error' }, 500);
  const { data: auth, error: authError } = authResult;
  if (authError || !auth.user) return json({ error: 'unauthorized' }, 401);
  const userId = auth.user.id;

  try {
    // 1–3. Clasificar lo pendiente. Si falla, se sigue con lo que ya estaba clasificado: el Coach
    // muestra lo que puede, nunca un error por esto.
    const pending = await admin.rpc('coach_pending_errors', {
      p_user: userId,
      p_version: CLASSIFIER_VERSION,
      p_limit: PENDING_LIMIT,
    });
    if (pending.error) {
      console.error('coach-patterns: coach_pending_errors:', pending.error.message);
    } else if (Array.isArray(pending.data) && pending.data.length > 0) {
      const rows = pending.data.map(classificationRow);
      const saved = await admin.rpc('coach_save_classifications', { p_user: userId, p_rows: rows });
      if (saved.error)
        console.error('coach-patterns: coach_save_classifications:', saved.error.message);
    }

    // 4. Los patrones del curso activo.
    const recent = await admin.rpc('coach_recent_classifications', {
      p_user: userId,
      p_limit: RECENT_LIMIT,
    });
    if (recent.error) {
      console.error('coach-patterns: coach_recent_classifications:', recent.error.message);
      return json({ error: 'server_error' }, 500);
    }
    return json(buildCoachPatterns(recent.data, TOP_PATTERNS));
  } catch (err) {
    console.error('coach-patterns:', err instanceof Error ? err.message : err);
    return json({ error: 'server_error' }, 500);
  }
});
