/**
 * A dónde lleva «Actualizar ahora». En orden:
 *   1. el enlace de la política del servidor (app_client_policy.update_url, por plataforma);
 *   2. el de la configuración de la app (app.json → ios.appStoreUrl / android.playStoreUrl);
 *   3. Android: la ficha de Play armada con el paquete (android.package);
 *   4. web: el sitio (tiene los enlaces a las dos tiendas).
 *   5. iOS sin enlace todavía (PolyGo aún no tiene id de App Store): abre la App Store, donde está
 *      «Actualizaciones». Cuando se publique, cargar ios.appStoreUrl en app.json o update_url.
 */
export interface StoreConfig {
  ios?: { appStoreUrl?: string } | null;
  android?: { playStoreUrl?: string; package?: string } | null;
}

const IOS_APP_STORE_HOME = 'itms-apps://apps.apple.com';
const WEBSITE = 'https://polygoidiomas.com';

export function resolveUpdateUrl(
  serverUrl: string | null,
  platform: string,
  config: StoreConfig | null | undefined,
): string | null {
  if (serverUrl) return serverUrl;
  if (platform === 'ios') return config?.ios?.appStoreUrl || IOS_APP_STORE_HOME;
  if (platform === 'android') {
    if (config?.android?.playStoreUrl) return config.android.playStoreUrl;
    const pkg = config?.android?.package;
    return pkg ? `https://play.google.com/store/apps/details?id=${encodeURIComponent(pkg)}` : null;
  }
  if (platform === 'web') return WEBSITE;
  return null;
}
