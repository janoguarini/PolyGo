import { Image as ExpoImage, type ImageContentFit, type ImageProps } from 'expo-image';
import { memo } from 'react';
import type { ImageResizeMode, ImageSourcePropType, ImageStyle, StyleProp } from 'react-native';

const FIT: Record<ImageResizeMode, ImageContentFit> = {
  cover: 'cover',
  contain: 'contain',
  stretch: 'fill',
  center: 'scale-down',
  repeat: 'cover',
  none: 'none',
};

type AppImageProps = Omit<ImageProps, 'source' | 'style'> & {
  source: ImageSourcePropType | null | undefined;
  style?: StyleProp<ImageStyle>;
  /** Como en el Image de React Native (se traduce a contentFit). */
  resizeMode?: ImageResizeMode;
  /** Del Image de React Native: acá no hay fundido nunca, se ignora. */
  fadeDuration?: number;
};

/**
 * Imagen de la app (expo-image en vez del Image de React Native). Guarda la imagen ya decodificada en
 * memoria (y en disco): la segunda vez que aparece —volver a Amigos, a Ranked, al perfil, la tienda—
 * se dibuja en el mismo cuadro, sin el hueco vacío de antes. Sin fundido: aparece de una.
 */
function AppImageBase({ source, resizeMode, fadeDuration: _fade, ...rest }: AppImageProps) {
  return (
    <ExpoImage
      cachePolicy="memory-disk"
      transition={null}
      contentFit={resizeMode ? FIT[resizeMode] : 'cover'}
      {...rest}
      source={source as ImageProps['source']}
    />
  );
}

export const AppImage = memo(AppImageBase);
