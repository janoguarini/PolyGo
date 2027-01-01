import type { ImageSourcePropType } from 'react-native';

/**
 * Arte de las skins (avatares de la colección, assets/profile/avatars). Las skins se guardan en
 * profiles.avatar_id ('skin-<nombre>'), así que el componente Avatar las resuelve igual que a los
 * zorros de siempre. Una skin sin arte todavía (o desconocida para esta versión de la app) se ve
 * como el avatar predeterminado.
 */
export const SKIN_IMAGES: Partial<Record<string, ImageSourcePropType>> = {
  'skin-classic': require('../../assets/profile/avatars/classic.webp'),
  'skin-ninja': require('../../assets/profile/avatars/ninja.webp'),
  'skin-explorer': require('../../assets/profile/avatars/explorer.webp'),
  'skin-academic': require('../../assets/profile/avatars/academic.webp'),
  'skin-cyber': require('../../assets/profile/avatars/cyber.webp'),
  'skin-aztec': require('../../assets/profile/avatars/aztec.webp'),
  'skin-dragon': require('../../assets/profile/avatars/dragon.webp'),
  'skin-king': require('../../assets/profile/avatars/king.webp'),
  'skin-titan': require('../../assets/profile/avatars/titan.webp'),
  'skin-diamond': require('../../assets/profile/avatars/diamond.webp'),
  // Colección 3 (WebP optimizados desde los PNG originales; ver docs/CATALOG_EXPANSION_PLAN.md).
  'skin-samurai': require('../../assets/profile/avatars/samurai.webp'),
  'skin-guardian': require('../../assets/profile/avatars/guardian.webp'),
  'skin-omega': require('../../assets/profile/avatars/omega.webp'),
  'skin-social-explorer': require('../../assets/profile/avatars/social-explorer.webp'),
  'skin-team-legend': require('../../assets/profile/avatars/team-legend.webp'),
  'skin-french': require('../../assets/profile/avatars/french.webp'),
  'skin-british': require('../../assets/profile/avatars/british.webp'),
  'skin-italian': require('../../assets/profile/avatars/italian.webp'),
  'skin-chinese': require('../../assets/profile/avatars/chinese.webp'),
  'skin-portuguese': require('../../assets/profile/avatars/portuguese.webp'),
  'skin-spanish': require('../../assets/profile/avatars/spanish.webp'),
  'skin-german': require('../../assets/profile/avatars/german.webp'),
  'skin-japanese': require('../../assets/profile/avatars/japanese.webp'),
  // Los del cofre del Coach.
  'skin-coach': require('../../assets/profile/avatars/coach.webp'),
  'skin-astronaut': require('../../assets/profile/avatars/astronaut.webp'),
  // Colección 4.
  'skin-footballer': require('../../assets/profile/avatars/footballer.webp'),
  'skin-dj': require('../../assets/profile/avatars/dj.webp'),
  'skin-arctic': require('../../assets/profile/avatars/arctic.webp'),
  'skin-pirate': require('../../assets/profile/avatars/pirate.webp'),
  'skin-viking': require('../../assets/profile/avatars/viking.webp'),
  'skin-cosmonaut': require('../../assets/profile/avatars/cosmonaut.webp'),
  'skin-pharaoh': require('../../assets/profile/avatars/pharaoh.webp'),
  'skin-phoenix': require('../../assets/profile/avatars/phoenix.webp'),
};
