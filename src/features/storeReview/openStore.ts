import Constants from 'expo-constants';
import { Linking, Platform } from 'react-native';

import { resolveUpdateUrl, type StoreConfig } from '@/features/compat/storeUrl';
import { track } from '@/lib/analytics';

import { updateReviewHistory } from './history';

/** Dónde se escribe la reseña, en orden: si uno no abre, el siguiente. */
export function reviewUrls(platform: string, config: StoreConfig | null | undefined): string[] {
  const appStore = config?.ios?.appStoreUrl;
  if (platform === 'ios') return appStore ? [`${appStore}?action=write-review`] : [];
  if (platform !== 'android') return [];
  const pkg = config?.android?.package;
  const page = resolveUpdateUrl(null, platform, config);
  return [
    ...(pkg ? [`market://details?id=${encodeURIComponent(pkg)}&showAllReviews=true`] : []),
    ...(page ? [page] : []),
  ];
}

/** Abre la tienda (nunca el cuadro nativo). Devuelve si se pudo. */
export async function openStoreReview(from: 'card' | 'settings'): Promise<boolean> {
  for (const url of reviewUrls(Platform.OS, Constants.expoConfig as StoreConfig | null)) {
    try {
      await Linking.openURL(url);
    } catch {
      continue;
    }
    track('store_review_store_opened', { from });
    await updateReviewHistory((h) => ({ ...h, storeAt: Date.now() })).catch(() => {});
    return true;
  }
  return false;
}
