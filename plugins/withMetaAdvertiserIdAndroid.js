/**
 * Android: el SDK de Meta arranca YA con el Advertising ID (com.facebook.sdk.AdvertiserIDCollectionEnabled
 * = true en el manifiesto). iOS no cambia: sigue en false y depende del aviso de rastreo de Apple.
 *
 * Antes el manifiesto decía false y src/lib/metaEvents.ts lo prendía recién DESPUÉS de initializeSDK():
 * el ping de instalación y la primera activación salían sin el id de anuncios, y Meta no podía unirlos
 * con el clic en el anuncio (ni el registro del onboarding, que llega minutos después).
 *
 * El consentimiento se respeta igual: con isAutoInitEnabled false el SDK sólo se inicia si la analítica
 * está prendida (metaEvents.initMeta), y el interruptor de Ajustes lo vuelve a apagar
 * (setMetaEnabled → setAdvertiserIDCollectionEnabled(false)).
 *
 * ORDEN: app.config.ts lo agrega ANTES de "react-native-fbsdk-next" (los mods del manifiesto corren en
 * orden inverso: así éste escribe true después de que Meta lo ponga en false); plugins/__tests__
 * comprueba el orden y el valor final.
 */
const { AndroidConfig, withAndroidManifest } = require('expo/config-plugins');

const META_AD_ID_COLLECTION = 'com.facebook.sdk.AdvertiserIDCollectionEnabled';

/** Pone el meta-data en true en la <application> del manifiesto (lo agrega si no está). */
function enableAdvertiserIdCollection(manifest) {
  const app = AndroidConfig.Manifest.getMainApplicationOrThrow(manifest);
  AndroidConfig.Manifest.addMetaDataItemToMainApplication(app, META_AD_ID_COLLECTION, 'true');
  return manifest;
}

function withMetaAdvertiserIdAndroid(config) {
  return withAndroidManifest(config, (cfg) => {
    cfg.modResults = enableAdvertiserIdCollection(cfg.modResults);
    return cfg;
  });
}

module.exports = withMetaAdvertiserIdAndroid;
module.exports.enableAdvertiserIdCollection = enableAdvertiserIdCollection;
module.exports.META_AD_ID_COLLECTION = META_AD_ID_COLLECTION;
