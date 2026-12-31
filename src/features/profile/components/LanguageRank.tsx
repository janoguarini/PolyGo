import { StyleSheet, View } from 'react-native';

import { RankEmblemForRating, Text, spacing } from '@/design-system';
import { useRankLabels } from '@/features/ranked/strings';

/** Rango Ranked de un idioma, para «Mis idiomas» e «Idiomas que estudia». */
export interface LanguageStanding {
  /** ELO en ese idioma; null si nunca jugó. */
  rating: number | null;
  /** Ganó al menos una partida (isPlaced). */
  placed: boolean;
}

/**
 * De mayor a menor ELO; los sin posicionar al final. Estable: a igual ELO queda el orden que traía
 * (el idioma que estudia ahora primero).
 */
export function sortByStanding<T>(
  items: readonly T[],
  standing: (item: T) => LanguageStanding,
): T[] {
  const score = (s: LanguageStanding) => (s.placed && s.rating !== null ? s.rating : -1);
  return items
    .map((item, index) => ({ item, index, score: score(standing(item)) }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((x) => x.item);
}

/** Escudo del rango + «Plata III»; «Sin posicionar» si todavía no ganó en ese idioma. */
export function LanguageRankBadge({ rating, placed }: LanguageStanding) {
  const ranks = useRankLabels();
  if (!placed || rating === null) {
    return (
      <Text variant="caption" color="textMuted" style={styles.unplaced} numberOfLines={1}>
        {ranks.unplaced}
      </Text>
    );
  }
  return (
    <View style={styles.badge}>
      <RankEmblemForRating rating={rating} size={26} />
      <Text variant="caption" color="textStrong" style={styles.label} numberOfLines={1}>
        {ranks.forRating(rating)}
      </Text>
    </View>
  );
}

/** Texto del rango para lectores de pantalla. */
export function useLanguageRankText() {
  const ranks = useRankLabels();
  return ({ rating, placed }: LanguageStanding) =>
    placed && rating !== null ? ranks.forRating(rating) : ranks.unplaced;
}

const styles = StyleSheet.create({
  badge: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  label: { fontWeight: '900' },
  unplaced: { fontWeight: '700' },
});
