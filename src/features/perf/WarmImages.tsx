import { useEffect } from 'react';
import { StyleSheet, View, type ImageSourcePropType } from 'react-native';

import { prefetchImages } from './prefetchImages';
import { AppImage } from '@/design-system/components/AppImage';

/**
 * Deja listas (descargadas y decodificadas) imágenes que se van a ver más adelante en el mismo flujo:
 * las monta invisibles, sin tocar el layout ni recibir toques, en los tamaños en que se mostrarán.
 * En una build de tienda el archivo ya está en el teléfono, pero se decodifica recién al dibujarlo;
 * en desarrollo además viene de Metro por la red (prefetchImages). Así, al llegar a esa pantalla,
 * aparecen al instante.
 */
export function WarmImages({
  sources,
  sizes,
  aspect = 1,
}: {
  sources: readonly ImageSourcePropType[];
  /** Anchos (dp) en que se van a mostrar. */
  sizes: readonly number[];
  /** Alto / ancho (1 = cuadrado). */
  aspect?: number;
}) {
  useEffect(() => {
    prefetchImages(sources);
  }, [sources]);
  return (
    <View
      style={styles.hidden}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {sizes.flatMap((size) =>
        sources.map((source, i) => (
          <AppImage
            key={`${size}-${i}`}
            source={source}
            style={{ width: size, height: size * aspect }}
            resizeMode="cover"
            fadeDuration={0}
          />
        )),
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  hidden: {
    position: 'absolute',
    left: 0,
    top: 0,
    opacity: 0,
    overflow: 'hidden',
    width: 1,
    height: 1,
  },
});
