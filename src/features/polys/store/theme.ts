import type { ImageSourcePropType } from 'react-native';

import type { PolyProductId } from '@shared/polyPacks';

/** Paleta propia: la pantalla es oscura en los dos temas. */
export const C = {
  night: '#0C0820',
  white: '#FFFFFF',
  soft: '#D9CCFF',
  muted: '#A99CD6',
  gold: '#FFD54A',
  goldEdge: '#FFC94A',
  onGold: '#1A1040',
} as const;

export const PACK_ART: Record<PolyProductId, ImageSourcePropType> = {
  polygo_polys_200: require('../../../../assets/rewards/polys/pack-200.webp'),
  polygo_polys_650: require('../../../../assets/rewards/polys/pack-650.webp'),
  polygo_polys_1150: require('../../../../assets/rewards/polys/pack-1150.webp'),
  polygo_polys_2400: require('../../../../assets/rewards/polys/pack-2400.webp'),
  polygo_polys_5000: require('../../../../assets/rewards/polys/pack-5000.webp'),
};

export const STREAK_FLAME: ImageSourcePropType = require('../../../../assets/rewards/polys/streak-flame.webp');

/** La moneda ilustrada, sólo de esta pantalla: el resto de la app usa PolyCoin. */
export const COIN: ImageSourcePropType = require('../../../../assets/rewards/polys/coin.webp');
