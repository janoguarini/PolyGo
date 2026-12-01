import { Image, type ImageSourcePropType } from 'react-native';

/**
 * Precarga las imágenes en el caché de imágenes. En una build de tienda los assets ya están en el
 * teléfono (file://) y no hace falta; en desarrollo vienen de Metro por la red (http://) y sin esto
 * tardaban en aparecer la primera vez.
 */
export function prefetchImages(sources: readonly ImageSourcePropType[]) {
  for (const source of sources) {
    const uri = Image.resolveAssetSource(source)?.uri;
    if (uri && /^https?:/.test(uri)) void Image.prefetch(uri).catch(() => undefined);
  }
}
