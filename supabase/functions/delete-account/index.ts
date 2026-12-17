// Borra la cuenta del usuario que llama (exigido por App Store 5.1.1(v) y Google Play).
// Primero borra la foto de perfil de Storage; después, borrar auth.users cascada a perfil, ajustes,
// rating, historial, progreso, sesiones y logros; en las partidas el jugador queda anonimizado
// para el rival (battle_players.user_id → NULL).
// Después borra el cliente de RevenueCat (appUserID = id de la cuenta): sin esto quedaba para
// siempre en el panel (más clientes que cuentas) y con datos de compras de alguien que ya no está.
// Borrarlo no cancela una suscripción: eso lo hace la persona en la tienda.
//
// verify_jwt = false: la función valida el token del usuario con auth.getUser, que funciona tanto
// con la JWT secret legacy como con las claves de firma nuevas.
import { createClient } from 'npm:@supabase/supabase-js@2';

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

/**
 * Borra el cliente de RevenueCat. Nunca bloquea el borrado de la cuenta (ya hecho): si falla, queda
 * en los logs con el id para borrarlo a mano. 404 = nunca abrió la tienda en el teléfono: nada que hacer.
 */
async function deleteRevenueCatCustomer(userId: string): Promise<void> {
  const apiKey = Deno.env.get('REVENUECAT_SECRET_API_KEY') ?? '';
  if (!apiKey) {
    console.warn(JSON.stringify({ message: 'revenuecat_delete_skipped', userId, reason: 'no_key' }));
    return;
  }
  try {
    const res = await fetch(
      `https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(userId)}`,
      {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${apiKey}`, Accept: 'application/json' },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (res.ok || res.status === 404) {
      console.log(JSON.stringify({ message: 'revenuecat_deleted', userId, status: res.status }));
    } else {
      console.error(JSON.stringify({ message: 'revenuecat_delete_failed', userId, status: res.status }));
    }
  } catch (e) {
    console.error(
      JSON.stringify({
        message: 'revenuecat_delete_failed',
        userId,
        error: e instanceof Error ? e.message : String(e),
      }),
    );
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);

  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '').trim();
  if (!token) return json({ error: 'unauthorized' }, 401);

  const admin = createClient(Deno.env.get('SUPABASE_URL') ?? '', secretKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) return json({ error: 'unauthorized' }, 401);

  // Confirmación explícita en el cuerpo: un request accidental con un token válido no borra nada.
  const body = (await req.json().catch(() => null)) as { confirm?: unknown } | null;
  if (body?.confirm !== 'DELETE_MY_ACCOUNT') {
    return json({ error: 'confirmation_required' }, 400);
  }

  // La foto de perfil vive en Storage (carpeta avatars/<id>/), fuera del borrado en cascada.
  const folder = data.user.id;
  const { data: files, error: listError } = await admin.storage.from('avatars').list(folder);
  if (listError) return json({ error: 'delete_failed' }, 500);
  if (files.length > 0) {
    const { error: removeError } = await admin.storage
      .from('avatars')
      .remove(files.map((f) => `${folder}/${f.name}`));
    if (removeError) return json({ error: 'delete_failed' }, 500);
  }

  const { error: deleteError } = await admin.auth.admin.deleteUser(data.user.id);
  if (deleteError) {
    // Sin email ni token en los logs: sólo el id.
    console.error(
      JSON.stringify({
        message: 'delete_failed',
        userId: data.user.id,
        error: deleteError.message,
      }),
    );
    return json({ error: 'delete_failed' }, 500);
  }

  console.log(JSON.stringify({ message: 'account_deleted', userId: data.user.id }));
  // Recién con la cuenta borrada: si el borrado fallaba, la suscripción seguía atada a la cuenta.
  await deleteRevenueCatCustomer(data.user.id);
  return json({ deleted: true });
});
