import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * Enlaces inteligentes (shared/smartLinks.ts): el dominio (EXPO_PUBLIC_APP_URL, por defecto
 * polygoidiomas.com) y las rutas que abren la app. El cargador de app.config no resuelve imports de
 * TypeScript, así que se repiten acá; shared/__tests__/smartLinks.test.ts exige que coincidan. Así
 * Universal Links (associatedDomains) y App Links (intentFilters) nunca quedan desfasados de los
 * enlaces. Cambiarlos exige un build nuevo y publicar el sitio (apple-app-site-association /
 * assetlinks.json).
 */
export const APP_LINK_PATHS = ['/invitar', '/logro', '/victoria', '/jugar'] as const;

export function appLinkHost(raw: string | undefined): string {
  const value = (raw ?? '').trim().replace(/\/+$/, '');
  return /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(value)
    ? value.slice('https://'.length).toLowerCase()
    : 'polygoidiomas.com';
}

function smartLinkConfig(base: ExpoConfig): Pick<ExpoConfig, 'ios' | 'android'> {
  const host = appLinkHost(process.env.EXPO_PUBLIC_APP_URL);
  // El filtro de app.json (u otro de enlaces https a estas rutas) se reemplaza por el armado acá.
  const paths: readonly string[] = APP_LINK_PATHS;
  const others = (base.android?.intentFilters ?? []).filter(
    (f) =>
      !(Array.isArray(f.data) ? f.data : f.data ? [f.data] : []).some(
        (d) => d.scheme === 'https' && paths.includes(d.pathPrefix ?? ''),
      ),
  );
  return {
    ios: {
      ...base.ios,
      associatedDomains: [
        ...(base.ios?.associatedDomains ?? []).filter((d) => !d.startsWith('applinks:')),
        `applinks:${host}`,
      ],
    },
    android: {
      ...base.android,
      intentFilters: [
        ...others,
        {
          action: 'VIEW',
          autoVerify: true,
          data: APP_LINK_PATHS.map((pathPrefix) => ({ scheme: 'https', host, pathPrefix })),
          category: ['BROWSABLE', 'DEFAULT'],
        },
      ],
    },
  };
}

/**
 * Extiende app.json con el SDK de Meta (eventos de la app para Meta Ads).
 *
 * El plugin sólo se agrega si hay META_APP_ID y META_CLIENT_TOKEN (eas.json → env de cada perfil, o
 * .env en local). Sin ellos la app se arma igual que antes y src/lib/metaEvents.ts no hace nada.
 *
 * - isAutoInitEnabled: false → la app inicia el SDK ella misma (metaEvents.initMeta), así respeta el
 *   interruptor de analítica de Ajustes antes de mandar nada.
 * - autoLogAppEventsEnabled: true → instalación y apertura (las que usa Meta para atribuir).
 * - advertiserIDCollectionEnabled: false → en iOS el IDFA se activa en tiempo de ejecución, sólo si la
 *   persona no apagó la analítica y aceptó el aviso de rastreo. En Android el Advertising ID viene
 *   prendido desde el manifiesto (plugins/withMetaAdvertiserIdAndroid.js): el SDK sólo arranca con la
 *   analítica prendida, y Ajustes lo apaga.
 *
 * Las compras se registran a mano (logPurchase): en el panel de Meta hay que apagar «Registrar
 * compras dentro de la app automáticamente» en las tarjetas de iOS y Android para no contarlas dos
 * veces.
 */
/**
 * Esquema de URL de iOS del inicio nativo con Google (src/features/auth/googleNative.ts): el ID de
 * cliente iOS al revés. Sin EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID el plugin no se agrega (fallaría el
 * prebuild) y la app usa el navegador, como antes. Android no necesita plugin.
 */
export function googleIosUrlScheme(clientId: string | undefined): string | null {
  const id = (clientId ?? '').trim();
  const m = /^([a-z0-9-]+)\.apps\.googleusercontent\.com$/i.exec(id);
  return m ? `com.googleusercontent.apps.${m[1]}` : null;
}

/**
 * Forzar A o B en las pruebas (EXPO_PUBLIC_EXPERIMENTS_FORCE, src/features/experiments) es sólo para
 * los builds de desarrollo y preview: con la variable puesta, cualquier otro perfil no se arma.
 */
const FORCE_PROFILES = ['development', 'development-simulator', 'preview'];

export function assertNoForcedExperiments(profile: string | undefined, force: string | undefined) {
  if (profile && !FORCE_PROFILES.includes(profile) && force?.trim()) {
    throw new Error(
      `EXPO_PUBLIC_EXPERIMENTS_FORCE no puede estar en el build «${profile}»: sólo en development y preview.`,
    );
  }
}

export default ({ config }: ConfigContext): ExpoConfig => {
  assertNoForcedExperiments(
    process.env.EAS_BUILD_PROFILE,
    process.env.EXPO_PUBLIC_EXPERIMENTS_FORCE,
  );
  const appID = process.env.META_APP_ID?.trim();
  const clientToken = process.env.META_CLIENT_TOKEN?.trim();
  const meta = Boolean(appID && clientToken);
  const base = config as ExpoConfig;
  const googleScheme = googleIosUrlScheme(process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID);
  const links = smartLinkConfig(base);
  const schemes = [
    ...((links.ios?.infoPlist?.LSApplicationQueriesSchemes as string[] | undefined) ?? []),
    // Compartir un logro en la historia de Instagram (modules/share-story).
    'instagram-stories',
    ...(googleScheme ? [googleScheme] : []),
  ];
  // La app comprueba con Linking.canOpenURL que esta build registró el esquema antes de abrir el SDK
  // de Google (sin él se cerraría): para poder preguntarlo, el esquema va también en las consultas.
  const ios = {
    ...links.ios,
    infoPlist: { ...links.ios?.infoPlist, LSApplicationQueriesSchemes: [...new Set(schemes)] },
  };
  return {
    ...base,
    ...links,
    ios,
    plugins: [
      ...(base.plugins ?? []),
      ...(googleScheme
        ? [
            ['@react-native-google-signin/google-signin', { iosUrlScheme: googleScheme }] as [
              string,
              Record<string, unknown>,
            ],
          ]
        : []),
      ...(meta
        ? [
            // Android: el Advertising ID desde el arranque. Va ANTES del plugin de Meta: los mods del
            // manifiesto corren en orden inverso, así este escribe true después de que Meta ponga false.
            // iOS sigue en false. Ver plugins/withMetaAdvertiserIdAndroid.js.
            './plugins/withMetaAdvertiserIdAndroid',
            [
              'react-native-fbsdk-next',
              {
                appID,
                clientToken,
                displayName: 'PolyGo',
                scheme: `fb${appID}`,
                isAutoInitEnabled: false,
                autoLogAppEventsEnabled: true,
                advertiserIDCollectionEnabled: false,
              },
            ] as [string, Record<string, unknown>],
          ]
        : []),
    ],
    // metaAppId es público (Instagram lo pide para abrir la historia); el token nunca va en extra.
    extra: { ...base.extra, metaEnabled: meta, metaAppId: appID || null },
  };
};
