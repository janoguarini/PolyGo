/**
 * Android: el SDK de Meta arranca YA del todo inicializado y con el Advertising ID
 * (com.facebook.sdk.AutoInitEnabled = true y com.facebook.sdk.AdvertiserIDCollectionEnabled = true en el
 * manifiesto). iOS no cambia: sigue con FacebookAutoInitEnabled false y el IDFA depende del aviso de
 * rastreo de Apple.
 *
 * Por qué AutoInitEnabled (facebook-core 18.3.0): FacebookInitProvider llama a sdkInitialize() al
 * arrancar el proceso, antes que React Native; de ahí sale, una sola vez, el ping de instalación
 * (activateApp → publishInstallAsync). Con AutoInitEnabled false el SDK no está "fully initialized"
 * hasta que src/lib/metaEvents.ts llama a initializeSDK(), así que ese pedido volvía con «GraphRequest
 * can't be used when Facebook SDK isn't fully initialized» y no se reintenta nunca: Meta no recibía
 * instalaciones de Android (las activaciones sí, porque la cola de eventos se guarda y sale después).
 *
 * Por qué AdvertiserIDCollectionEnabled: antes el manifiesto decía false y metaEvents.ts lo prendía
 * recién después de initializeSDK(): instalación y primera activación salían sin el id de anuncios.
 *
 * Consentimiento: la instalación y la primera apertura salen al abrir la app, antes de cualquier
 * elección. El interruptor de analítica sigue apagando Meta en las aperturas siguientes
 * (setMetaEnabled → setAutoLogAppEventsEnabled(false), que el SDK guarda en el teléfono).
 *
 * ORDEN: app.config.ts lo agrega ANTES de "react-native-fbsdk-next" (los mods del manifiesto corren en
 * orden inverso: así éste escribe true después de que Meta los ponga en false); plugins/__tests__
 * comprueba el orden y el valor final.
 */
const { AndroidConfig, withAndroidManifest } = require('expo/config-plugins');

const META_AD_ID_COLLECTION = 'com.facebook.sdk.AdvertiserIDCollectionEnabled';
const META_AUTO_INIT = 'com.facebook.sdk.AutoInitEnabled';

/** Pone ambos meta-data en true en la <application> del manifiesto (los agrega si no están). */
function enableAdvertiserIdCollection(manifest) {
  const app = AndroidConfig.Manifest.getMainApplicationOrThrow(manifest);
  AndroidConfig.Manifest.addMetaDataItemToMainApplication(app, META_AD_ID_COLLECTION, 'true');
  AndroidConfig.Manifest.addMetaDataItemToMainApplication(app, META_AUTO_INIT, 'true');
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
module.exports.META_AUTO_INIT = META_AUTO_INIT;
