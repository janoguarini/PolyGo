import type * as GoogleSigninModule from '@react-native-google-signin/google-signin';
import { Linking, Platform } from 'react-native';

import { requireSupabase } from '@/lib/supabase';

/**
 * «Continuar con Google» nativo (Android: hoja de cuentas del sistema; iOS: SDK de Google): sin abrir
 * el navegador. Google entrega un ID token y Supabase lo canjea con signInWithIdToken. La cuenta es la
 * misma que con el flujo por navegador: Supabase la busca por el `sub` estable de Google.
 *
 * Es el primer intento; el flujo por navegador (api.ts) es el respaldo. Este módulo nunca muestra
 * un error por su cuenta: si algo de la configuración falta o falla, devuelve `unavailable` y api.ts
 * abre el navegador como antes. Sólo una cancelación o un error de red cortan acá.
 *
 * Configuración (ver docs/GOOGLE_NATIVE_SIGNIN.md):
 * - EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID: el ID de cliente web de Google (el del proveedor Google de
 *   Supabase). Es la audiencia del ID token. Sin él, no hay flujo nativo.
 * - EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID: el ID de cliente iOS. En iOS además exige el esquema de URL que
 *   agrega el plugin (app.config.ts, con la misma variable en el build): sin él el SDK se cerraría.
 * - Android no lleva ID en la app: Google reconoce el paquete por la huella SHA-1 cargada en Cloud.
 */

const WEB_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID?.trim() ?? '';
const IOS_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID?.trim() ?? '';

export type NativeGoogleResult =
  | { status: 'signed_in' }
  | { status: 'cancelled' }
  /** Sin flujo nativo (build, configuración o Google/Supabase lo rechazaron): usar el navegador. */
  | { status: 'unavailable'; reason: string };

/** Errores de Supabase que no son de configuración: se muestran, no se cae al navegador. */
const PASS_THROUGH = new Set(['over_request_rate_limit']);

/** Tras un fallo de configuración no se reintenta en esta ejecución: directo al navegador. */
let broken: string | null = null;
let configured = false;

/** El esquema de URL que el SDK de iOS exige (el ID de cliente iOS al revés). */
function iosUrlScheme(): string | null {
  const m = /^([a-z0-9-]+)\.apps\.googleusercontent\.com$/i.exec(IOS_CLIENT_ID);
  return m ? `com.googleusercontent.apps.${m[1]}` : null;
}

/**
 * iOS: ¿esta build registró el esquema? (app.config.ts lo agrega con el plugin y lo declara en
 * LSApplicationQueriesSchemes). Sin él GIDSignIn cierra la app en vez de dar un error, así que una
 * actualización por el aire con el ID sobre una build sin el esquema debe ir al navegador.
 */
async function iosSchemeRegistered(): Promise<boolean> {
  const scheme = iosUrlScheme();
  if (!scheme) return false;
  try {
    return await Linking.canOpenURL(`${scheme}://`);
  } catch {
    return false;
  }
}

function nativeConfigured(): boolean {
  if (Platform.OS === 'android') return WEB_CLIENT_ID !== '';
  if (Platform.OS === 'ios') return WEB_CLIENT_ID !== '' && iosUrlScheme() !== null;
  return false;
}

/**
 * El paquete exige su módulo nativo al importarse (lee sus constantes): se carga recién al tocar el
 * botón, así una build sin él sigue abriendo la app y usa el navegador.
 */
function loadGoogle(): typeof GoogleSigninModule | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('@react-native-google-signin/google-signin') as typeof GoogleSigninModule;
  } catch {
    return null;
  }
}

export async function signInWithGoogleNative(): Promise<NativeGoogleResult> {
  if (broken) return { status: 'unavailable', reason: broken };
  if (!nativeConfigured()) return { status: 'unavailable', reason: 'not_configured' };
  if (Platform.OS === 'ios' && !(await iosSchemeRegistered())) {
    return { status: 'unavailable', reason: 'ios_scheme_missing' };
  }
  const google = loadGoogle();
  if (!google) return { status: 'unavailable', reason: 'no_native_module' };
  const { GoogleSignin, isErrorWithCode, isSuccessResponse, statusCodes } = google;

  const fail = (reason: string): NativeGoogleResult => {
    broken = reason;
    return { status: 'unavailable', reason };
  };

  let idToken: string | null;
  try {
    if (!configured) {
      GoogleSignin.configure({
        webClientId: WEB_CLIENT_ID,
        ...(Platform.OS === 'ios' ? { iosClientId: IOS_CLIENT_ID } : {}),
      });
      configured = true;
    }
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: false });
    const response = await GoogleSignin.signIn();
    if (!isSuccessResponse(response)) return { status: 'cancelled' };
    idToken = response.data.idToken;
    // Que la próxima vez vuelva a preguntar qué cuenta usar (como prompt=select_account del
    // navegador): la sesión de la app la lleva Supabase, no el SDK de Google.
    void GoogleSignin.signOut().catch(() => {});
  } catch (e) {
    if (isErrorWithCode(e)) {
      if (e.code === statusCodes.SIGN_IN_CANCELLED) return { status: 'cancelled' };
      // Otro toque mientras la hoja está abierta: no es un fallo de configuración.
      if (e.code === statusCodes.IN_PROGRESS) return { status: 'cancelled' };
      // Sin Google Play Services (algunos Android) u otro código: el navegador sí funciona.
      return fail(`google_${String(e.code)}`);
    }
    // DEVELOPER_ERROR (SHA-1 o IDs mal cargados en Google Cloud) y demás: al navegador.
    return fail(e instanceof Error ? e.message : String(e));
  }
  if (!idToken) return fail('no_id_token');

  const { error } = await requireSupabase().auth.signInWithIdToken({
    provider: 'google',
    token: idToken,
  });
  if (error) {
    const code = (error as { code?: unknown }).code;
    if (
      error.name === 'AuthRetryableFetchError' ||
      (typeof code === 'string' && PASS_THROUGH.has(code))
    ) {
      throw error;
    }
    // Audiencia no autorizada en Supabase (falta el ID de cliente en el proveedor Google), nonce,
    // proveedor apagado, etc.: el navegador sigue funcionando como siempre.
    return fail(`supabase_${typeof code === 'string' ? code : error.message}`);
  }
  return { status: 'signed_in' };
}

/** Sólo para tests. */
export function resetGoogleNativeForTests() {
  broken = null;
  configured = false;
}
