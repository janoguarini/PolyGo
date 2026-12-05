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
 * - advertiserIDCollectionEnabled: false → el IDFA / Advertising ID se activa en tiempo de ejecución
 *   sólo si la persona no apagó la analítica (y en iOS, si aceptó el aviso de rastreo).
 *
 * Las compras se registran a mano (logPurchase): en el panel de Meta hay que apagar «Registrar
 * compras dentro de la app automáticamente» en las tarjetas de iOS y Android para no contarlas dos
 * veces.
 */
export default ({ config }: ConfigContext): ExpoConfig => {
  const appID = process.env.META_APP_ID?.trim();
  const clientToken = process.env.META_CLIENT_TOKEN?.trim();
  const meta = Boolean(appID && clientToken);
  const base = config as ExpoConfig;
  return {
    ...base,
    ...smartLinkConfig(base),
    plugins: [
      ...(base.plugins ?? []),
      ...(meta
        ? [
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
    extra: { ...base.extra, metaEnabled: meta },
  };
};
