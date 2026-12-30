import type { ImageSourcePropType } from 'react-native';

import type { StoryImage } from './scene';

/** Las piezas de las historias: el fuego y Poly (con su contorno y su sombra), y el logo. */
export const STORY_IMAGES: Record<StoryImage, ImageSourcePropType> = {
  logo: require('../../../../assets/share/logo.webp'),
  fire3: require('../../../../assets/share/fire-3.webp'),
  fire7: require('../../../../assets/share/fire-7.webp'),
  fire14: require('../../../../assets/share/fire-14.webp'),
  fire30: require('../../../../assets/share/fire-30.webp'),
  polyArms: require('../../../../assets/share/poly-arms.webp'),
  polyWave: require('../../../../assets/share/poly-wave.webp'),
  polyPoint: require('../../../../assets/share/poly-point.webp'),
  polyVictory: require('../../../../assets/share/poly-victory.webp'),
  polyBandana: require('../../../../assets/share/poly-bandana.webp'),
};
