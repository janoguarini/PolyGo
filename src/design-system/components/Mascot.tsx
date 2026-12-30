import { StyleSheet, View, type ImageSourcePropType } from 'react-native';

import {
  mascotCelebrate,
  mascotLean,
  mascotPointDown,
  mascotPointUp,
  mascotRanked,
  mascotThinking,
  mascotWave,
} from '../imageData.generated';
import { AppImage } from './AppImage';

/**
 * Poses del zorro de Polygo: WebP de 480 px con fondo transparente (~40 KB), incrustados en el
 * bundle (scripts/build-image-data.ts) para que aparezcan al instante, sin descarga aparte.
 */
const POSES = {
  wave: mascotWave,
  pointDown: mascotPointDown,
  pointUp: mascotPointUp,
  thinking: mascotThinking,
  celebrate: mascotCelebrate,
  /** Asomado a un borde: el corte del cuerpo está al 80 % del alto. */
  lean: mascotLean,
  ranked: mascotRanked,
} satisfies Record<string, ImageSourcePropType>;

export type MascotPose = keyof typeof POSES;
const POSE_NAMES = Object.keys(POSES) as MascotPose[];

/** Ancho / alto de las imágenes: todas de 480 de ancho y casi todas de 556 de alto. */
const HEIGHTS: Partial<Record<MascotPose, number>> = { celebrate: 510, lean: 613, ranked: 560 };
const aspect = (pose: MascotPose) => 480 / (HEIGHTS[pose] ?? 556);

/** La mascota en una pose. `height` en puntos; el ancho sale de la proporción de la imagen. */
export function Mascot({ pose, height = 200 }: { pose: MascotPose; height?: number }) {
  return (
    <AppImage
      source={POSES[pose]}
      style={{ height, width: height * aspect(pose) }}
      resizeMode="contain"
      fadeDuration={0}
      accessible={false}
    />
  );
}

/**
 * Monta todas las poses invisibles para que ya estén decodificadas cuando se muestran: cambiar de
 * pose (p. ej. al avanzar en el registro) es inmediato. Va una sola vez en la pantalla.
 */
export function MascotWarmup({ height = 280 }: { height?: number }) {
  return (
    <View
      style={styles.warmup}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {POSE_NAMES.map((pose) => (
        <Mascot key={pose} pose={pose} height={height} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  warmup: { position: 'absolute', top: 0, left: 0, opacity: 0 },
});
