import { LinearGradient } from 'expo-linear-gradient';
import { Star } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { ErrorState, Text, gradients, radii, spacing, useTheme } from '@/design-system';
import { useStrings } from '@/i18n';

import { useCurriculum } from '../hooks';
import { starTotals } from '../path';
import { statsStrings } from '../strings';

/** Metas de estrellas cada 25 (la última, el total del curso). */
const GOAL_STEP = 25;

const GOLD = '#F5C542';
const GOLD_SOFT = '#FDE68A';
/** Fondo de trofeo: dorado oscuro que se funde con el violeta de la app. */
const TROPHY_BG = ['#5A3A06', '#3A1F6B', '#1A1240'] as const;

/**
 * Sección «Aprendizaje» del perfil: sólo las estrellas, como un trofeo. Número grande, barra dorada,
 * tres fichas (doradas, % completado, próxima meta) y un empujón hacia la siguiente meta. Quieta: sin
 * animaciones de entrada.
 */
export function LearningStats() {
  useTheme();
  const t = useStrings(statsStrings);
  const curriculum = useCurriculum();

  if (curriculum.isError)
    return <ErrorState message={t.loadError} onRetry={() => void curriculum.refetch()} />;
  if (!curriculum.data) return <Text variant="caption">{t.loading}</Text>;

  const { earned, max, golden } = starTotals(curriculum.data.units);
  const progress = max ? earned / max : 0;
  const percent = Math.round(progress * 100);
  const done = max > 0 && earned >= max;
  const target = Math.min(max, (Math.floor(earned / GOAL_STEP) + 1) * GOAL_STEP);

  return (
    <LinearGradient
      colors={TROPHY_BG}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
      accessible
      accessibilityLabel={t.starsA11y(earned, max, golden)}
    >
      <Text variant="overline" style={styles.overline}>
        {t.starsTitle}
      </Text>

      <View style={styles.heroRow}>
        <View style={styles.starBadge}>
          <View style={styles.starGlow} />
          <Star color={GOLD} fill={GOLD} size={44} strokeWidth={1.5} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.bigNumber}>
            {earned}
            <Text style={styles.ofMax}> / {max}</Text>
          </Text>
          <Text variant="caption" style={styles.soft}>
            {t.starsCaption(golden)}
          </Text>
        </View>
      </View>

      {/* Barra gruesa dorada, con el porcentaje dentro. */}
      <View style={styles.track}>
        <LinearGradient
          colors={gradients.gold}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.fill, { width: `${Math.max(6, percent)}%` }]}
        />
        <Text style={styles.trackLabel}>{percent}%</Text>
      </View>

      <View style={styles.chips}>
        <Chip emoji="🌟" value={String(golden)} label={t.goldenLabel} />
        <Chip emoji="🏆" value={`${percent}%`} label={t.completeLabel} />
        <Chip emoji="🎯" value={done ? '✓' : String(target)} label={t.nextGoalLabel} />
      </View>

      <View style={styles.nudge}>
        <Text style={styles.nudgeText}>
          {done ? t.allStars : t.nextGoal(target - earned, target)}
        </Text>
      </View>

      <Text variant="caption" style={styles.explain}>
        {t.starsExplain}
      </Text>
    </LinearGradient>
  );
}

function Chip({ emoji, value, label }: { emoji: string; value: string; label: string }) {
  return (
    <View style={styles.chip} accessible accessibilityLabel={`${label}: ${value}`}>
      <Text style={styles.chipEmoji}>{emoji}</Text>
      <Text style={styles.chipValue} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <Text variant="caption" style={styles.soft} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radii.xl,
    borderWidth: 1.5,
    borderColor: 'rgba(245,197,66,0.45)',
    overflow: 'hidden',
  },
  overline: { color: GOLD_SOFT, letterSpacing: 1.5 },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  starBadge: { width: 76, height: 76, alignItems: 'center', justifyContent: 'center' },
  starGlow: {
    position: 'absolute',
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: 'rgba(245,197,66,0.22)',
    borderWidth: 2,
    borderColor: 'rgba(245,197,66,0.5)',
  },
  flex: { flex: 1 },
  bigNumber: {
    color: '#FFFFFF',
    fontSize: 44,
    lineHeight: 50,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    textShadowColor: 'rgba(245,197,66,0.6)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  ofMax: { color: 'rgba(255,255,255,0.55)', fontSize: 22, fontWeight: '800' },
  soft: { color: 'rgba(255,255,255,0.82)' },
  track: {
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(0,0,0,0.35)',
    overflow: 'hidden',
    justifyContent: 'center',
  },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: 11 },
  trackLabel: {
    alignSelf: 'center',
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  chips: { flexDirection: 'row', gap: spacing.sm },
  chip: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    paddingVertical: spacing.sm,
    borderRadius: radii.lg,
    backgroundColor: 'rgba(0,0,0,0.28)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  chipEmoji: { fontSize: 22 },
  chipValue: { color: '#FFFFFF', fontSize: 20, fontWeight: '900', fontVariant: ['tabular-nums'] },
  nudge: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(245,197,66,0.16)',
    alignItems: 'center',
  },
  nudgeText: { color: GOLD_SOFT, fontWeight: '800', fontSize: 15, textAlign: 'center' },
  explain: { color: 'rgba(255,255,255,0.6)', textAlign: 'center' },
});
