import { Award } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { ACHIEVEMENT_FAMILIES, type AchievementFamilyDef } from '@shared/achievements';

import { colors, useTheme } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';

import { ART, ART_GRAY, ART_SMALL, RING_ART, RING_ART_SMALL } from '../achievementArt';
import { familyOfAchievement, ringOf } from '../families';

/** Por debajo de este tamaño alcanzan las versiones de 128 px: las listas no cargan de más. */
const SMALL_BELOW = 44;

/** Cada logro tiene su ícono propio en el catálogo: identifica al dibujo. */
const METRIC_BY_ICON = new Map(ACHIEVEMENT_FAMILIES.map((f) => [f.icon, f.metric]));

/**
 * Medalla de un logro: su dibujo y, encima, el aro del nivel (los de la escalera de Ranked). Sin nivel,
 * el dibujo en gris y el aro bloqueado; con `gray`, el dibujo en gris dentro del aro del nivel (lo que se puede
 * ganar). Decorativa: quien la usa pone el texto accesible.
 */
export function FamilyBadge({
  family,
  level,
  size = 64,
  gray = false,
}: {
  family: Pick<AchievementFamilyDef, 'icon' | 'colors'>;
  level: number;
  size?: number;
  gray?: boolean;
}) {
  useTheme();
  const metric = METRIC_BY_ICON.get(family.icon);
  const small = size < SMALL_BELOW;
  const art = gray || level <= 0 ? ART_GRAY : small ? ART_SMALL : ART;
  return (
    <View
      style={{ width: size, height: size }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {metric ? (
        <AppImage source={art[metric]} style={StyleSheet.absoluteFill} resizeMode="contain" />
      ) : (
        // Un logro que esta versión todavía no conoce: aro con un ícono neutro.
        <View style={[StyleSheet.absoluteFill, styles.center]}>
          <Award color={colors.textStrong} size={size * 0.4} strokeWidth={2.4} />
        </View>
      )}
      <AppImage
        source={(small ? RING_ART_SMALL : RING_ART)[ringOf(family, level)]}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />
    </View>
  );
}

/** Medalla de un nivel recién desbloqueado (resultados de lección o partida). */
export function TierBadge({ id, size = 44 }: { id: string; size?: number }) {
  const family = familyOfAchievement(id);
  if (!family)
    return (
      <FamilyBadge
        family={{ icon: 'award', colors: ['#3A3566', '#221E42'] }}
        level={1}
        size={size}
      />
    );
  const level = family.tiers.findIndex((t) => t.id === id) + 1;
  return <FamilyBadge family={family} level={level} size={size} />;
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
});
