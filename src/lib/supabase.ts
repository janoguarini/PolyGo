import { createClient, type Session, type SupabaseClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

import { clientHeaders } from './clientInfo';
import type { Database } from './database.types';
import { env } from './env';
import { createFetchWithTimeout } from './network';
import { sessionStorage } from './secureStorage';

/**
 * Cliente Supabase con la clave pública (anon). Toda la autorización real vive en RLS
 * y en funciones del backend. null si faltan variables de entorno.
 */
/**
 * Clave con la que Supabase guarda la sesión: la MISMA que su valor por defecto (sb-<ref>-auth-token), así
 * nadie pierde la sesión; explícita para poder leerla sin esperar a la librería (readStoredSession).
 */
export const AUTH_STORAGE_KEY = env
  ? `sb-${new URL(env.supabaseUrl).hostname.split('.')[0]}-auth-token`
  : null;

export const supabase: SupabaseClient<Database> | null = env
  ? createClient<Database>(env.supabaseUrl, env.supabaseAnonKey, {
      auth: {
        storageKey: AUTH_STORAGE_KEY ?? undefined,
        storage: sessionStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
        // PKCE: los enlaces de confirmación y recuperación traen un ?code= que se canjea en la app.
        flowType: 'pkce',
      },
      // Fase C.5: el servidor sabe qué recorrido puede dibujar esta build (sin cabecera = build antigua).
      // Con tope de tiempo (src/lib/network.ts): con señal débil nada queda colgado para siempre.
      global: { headers: clientHeaders(), fetch: createFetchWithTimeout() },
    })
  : null;

/**
 * La sesión guardada en el teléfono, leída directo del almacenamiento (milisegundos). `getSession()` espera
 * a que la librería termine de arrancar, y con el token vencido (más de 1 h sin abrir la app) eso incluye
 * renovarlo POR RED: la app quedaba en «Cargando» hasta 20 s con señal débil. Con esto abre al instante
 * con la cuenta conocida y la renovación sigue por detrás. Cualquier cosa rara: null (camino de siempre).
 */
export async function readStoredSession(
  storage: Pick<typeof sessionStorage, 'getItem'> = sessionStorage,
  key: string | null = AUTH_STORAGE_KEY,
): Promise<Session | null> {
  if (!key) return null;
  try {
    const raw = await storage.getItem(key);
    if (!raw) return null;
    const s = JSON.parse(raw) as Partial<Session> | null;
    if (!s || typeof s.refresh_token !== 'string' || !s.refresh_token) return null;
    if (typeof s.access_token !== 'string' || typeof s.user?.id !== 'string') return null;
    return s as Session;
  } catch {
    return null;
  }
}

export function requireSupabase(): SupabaseClient<Database> {
  if (!supabase)
    throw new Error('Supabase no está configurado (faltan variables EXPO_PUBLIC_SUPABASE_*).');
  return supabase;
}

// Refrescar el token sólo con la app en primer plano (recomendación de Supabase para React Native).
if (supabase && Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
