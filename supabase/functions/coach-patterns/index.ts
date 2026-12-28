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
//   POST {action: 'claim', session_id}  (fase 4)
//     → descuenta la sesión con coach_claim_session (Plus o una de las de prueba) antes de empezar
//       una sesión de patrones, que se arma en la app. {claimed, session_id}; sin pruebas → 403
//       coach_trial_exhausted. Lo usan las apps 1.0.x; las nuevas, 'start'.
//
//   POST {action: 'start', session_id, kind: 'patterns' | 'ranked', level?, diagnostic?}
//     → arma la sesión acá, la cuenta y recién después la entrega (shared/coachStart.ts): sólo gasta una
//       de prueba con 8 ejercicios o más, y reintentar devuelve la misma sesión.
//
// Separada de learning-session a propósito: si algo falla acá, sólo se ve afectado el Coach; las
// lecciones y los repasos no pasan por esta función.
//
// verify_jwt = false: valida el token con auth.getUser (igual que learning-session). Las funciones
// SQL que llama sólo las puede ejecutar service_role.
import { createClient } from 'npm:@supabase/supabase-js@2';

import {
  buildCoachPatterns,
  classificationRow,
  CLASSIFIER_VERSION,
  CoachStartError,
  startCoachSession,
} from './patterns.generated.js';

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

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * «Unidad» con la que se registra una sesión de patrones en coach_sessions (unit_ids exige 1–3
 * elementos): así el historial del Coach la distingue de las sesiones por unidades.
 */
const PATTERN_SESSION_UNIT = 'coach-patterns';

/** Cuántos errores pendientes se clasifican por llamada y cuántos recientes se resumen. */
const PENDING_LIMIT = 300;
const RECENT_LIMIT = 300;
const TOP_PATTERNS = 5;

/** Clasifica lo pendiente y arma los patrones del curso activo; null si no se pudieron leer. */
async function loadPatterns(admin: ReturnType<typeof createClient>, userId: string) {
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
    return null;
  }
  return buildCoachPatterns(recent.data, TOP_PATTERNS);
}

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
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;

  try {
    // Empezar una sesión de patrones: la cuenta el servidor como cualquier sesión del Coach (Plus o
    // una de las de prueba; coach_claim_session serializa dos teléfonos a la vez). Idempotente por
    // session_id: reintentar no gasta otra prueba.
    if (body?.action === 'claim') {
      const sessionId = body.session_id;
      if (typeof sessionId !== 'string' || !UUID.test(sessionId)) {
        return json({ error: 'invalid_request' }, 400);
      }
      const course = await admin.rpc('coach_recent_classifications', {
        p_user: userId,
        p_limit: 1,
      });
      if (course.error) {
        console.error('coach-patterns: claim/curso:', course.error.message);
        return json({ error: 'server_error' }, 500);
      }
      const claimed = await admin.rpc('coach_claim_session', {
        p_user: userId,
        p_session_id: sessionId,
        p_lang: (course.data as { target_language?: string })?.target_language ?? 'en',
        p_units: [PATTERN_SESSION_UNIT],
      });
      if (claimed.error) {
        const code = claimed.error.message;
        if (code === 'coach_trial_exhausted') return json({ error: code }, 403);
        if (code === 'session_conflict') return json({ error: code }, 409);
        console.error('coach-patterns: coach_claim_session:', code);
        return json({ error: 'server_error' }, 500);
      }
      return json({ claimed: claimed.data === true, session_id: sessionId });
    }

    // Empezar una sesión armada por el servidor.
    if (body?.action === 'start') {
      const { session_id: sessionId, kind, level, diagnostic } = body;
      if (
        typeof sessionId !== 'string' ||
        !UUID.test(sessionId) ||
        (kind !== 'patterns' && kind !== 'ranked') ||
        !(
          level === undefined ||
          level === null ||
          (typeof level === 'string' && level.length <= 10)
        )
      ) {
        return json({ error: 'invalid_request' }, 400);
      }
      const db = async (fn: string, args: Record<string, unknown>) => {
        const { data, error } = await admin.rpc(fn, args);
        if (error) throw new Error(error.message);
        return data;
      };
      const patterns = async () => {
        const loaded = await loadPatterns(admin, userId);
        if (!loaded) throw new Error('coach_recent_classifications');
        return loaded;
      };
      try {
        const request = { sessionId, kind, level: level ?? null, diagnostic };
        return json(await startCoachSession(db, userId, request, patterns));
      } catch (e) {
        if (e instanceof CoachStartError) return json({ error: e.code }, e.status);
        const code = e instanceof Error ? e.message : String(e);
        if (code === 'coach_trial_exhausted') return json({ error: code }, 403);
        if (code === 'session_conflict' || code === 'session_closed') {
          return json({ error: code }, 409);
        }
        console.error('coach-patterns: start:', code);
        return json({ error: 'server_error' }, 500);
      }
    }

    const loaded = await loadPatterns(admin, userId);
    return loaded ? json(loaded) : json({ error: 'server_error' }, 500);
  } catch (err) {
    console.error('coach-patterns:', err instanceof Error ? err.message : err);
    return json({ error: 'server_error' }, 500);
  }
});
