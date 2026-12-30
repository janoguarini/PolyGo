import Constants from 'expo-constants';
import { requireOptionalNativeModule } from 'expo';
import type { ComponentRef } from 'react';
import { NativeModules, Platform, Share, type View } from 'react-native';

import { ShareStory } from '../../../modules/share-story';

/**
 * Compartir imágenes necesita la app nativa con react-native-view-shot (y expo-sharing en Android).
 * Una app vieja que recibe este JS sin esos módulos nativos (dev build u OTA sobre un build anterior)
 * no debe romperse al importar: los módulos se cargan recién al compartir y, si faltan, no se ofrece.
 */
function nativeShareAvailable(): boolean {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') return false;
  try {
    if (NativeModules.RNViewShot == null) return false;
    return Platform.OS === 'ios' || requireOptionalNativeModule('ExpoSharing') != null;
  } catch {
    return false;
  }
}
export const canShareImages = nativeShareAvailable();

/* eslint-disable @typescript-eslint/no-require-imports */

/** Saca la foto de una vista. */
export async function capture(
  view: { current: ComponentRef<typeof View> | null },
  story = false,
): Promise<string> {
  const { captureRef } =
    require('react-native-view-shot') as typeof import('react-native-view-shot');
  return captureRef(view, {
    format: 'png',
    quality: 1,
    result: 'tmpfile',
    // iPhone: dibuja las capas de la historia a su tamaño real, aunque en la pantalla se vea achicada.
    ...(story ? { useRenderInContext: true } : {}),
  });
}

/**
 * El menú de compartir del teléfono con la imagen. iOS avisa si la persona canceló; Android no: ahí cerrar
 * el menú cuenta como compartido. El texto sólo viaja en iOS (expo-sharing comparte sólo el archivo).
 */
export async function openShareMenu(
  uri: string,
  dialogTitle: string,
  message?: string,
): Promise<{ shared: boolean; confirmed: boolean }> {
  if (Platform.OS === 'ios') {
    const result = await Share.share(message ? { url: uri, message } : { url: uri });
    const shared = result.action === Share.sharedAction;
    return { shared, confirmed: shared };
  }
  const Sharing = require('expo-sharing') as typeof import('expo-sharing');
  await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle });
  return { shared: true, confirmed: false };
}

/* eslint-enable @typescript-eslint/no-require-imports */

/** El App ID de Meta (app.config.ts): sin él, Instagram no acepta la historia. */
const metaAppId = (): string | null => {
  const id: unknown = Constants.expoConfig?.extra?.metaAppId;
  return typeof id === 'string' && id ? id : null;
};

export const canCopyText = () => ShareStory != null;

/** ¿Se puede abrir la historia de Instagram? No, si falta la app, el módulo (builds anteriores) o el App ID. */
export async function canShareToInstagram(): Promise<boolean> {
  try {
    return Boolean(ShareStory && metaAppId() && (await ShareStory.isInstagramAvailable()));
  } catch {
    return false;
  }
}

export async function shareToInstagram(uri: string): Promise<void> {
  const id = metaAppId();
  if (!ShareStory || !id) throw new Error('unavailable');
  await ShareStory.shareToInstagram(uri, id);
}

export async function copyText(text: string): Promise<void> {
  if (!ShareStory) throw new Error('unavailable');
  await ShareStory.copyText(text);
}
