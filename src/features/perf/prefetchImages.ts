import { Image as ExpoImage } from 'expo-image';
import { Image, type ImageSourcePropType } from 'react-native';

/** URIs ya pedidas en esta sesión: no se vuelven a pedir. */
const requested = new Set<string>();

/**
 * Deja las imágenes listas en el caché de expo-image (memoria y disco, el mismo que usa AppImage):
 * al aparecer en pantalla se dibujan en el mismo cuadro. Sirve para todo: assets del paquete
 * (file:// en una build de tienda, http:// de Metro en desarrollo), los incrustados (data:) y las
 * fotos de la red.
 */
export function prefetchImages(sources: readonly (ImageSourcePropType | string)[]) {
  const uris: string[] = [];
  for (const source of sources) {
    const uri = typeof source === 'string' ? source : Image.resolveAssetSource(source)?.uri;
    if (!uri || requested.has(uri)) continue;
    requested.add(uri);
    uris.push(uri);
  }
  if (!uris.length) return;
  void ExpoImage.prefetch(uris, 'memory-disk').catch(() => {
    for (const uri of uris) requested.delete(uri);
  });
}
