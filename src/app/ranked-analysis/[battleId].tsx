import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { ChevronRight, Crown, Lock, X } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import {
  Button,
  Card,
  ErrorState,
  LoadingState,
  Screen,
  Text,
  calmEnter,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import {
  GradientCta,
  KindChips,
  LockedCard,
  MistakeCard,
  PLUS_GRADIENT,
  PRACTICE_GRADIENT,
} from '@/features/battle/analysis/AnalysisParts';
import { useBattleAnalysis } from '@/features/battle/analysis/api';
import { analysisStrings } from '@/features/battle/analysis/strings';
import { trainingStrings } from '@/features/battle/analysis/trainingStrings';
import { useTraining } from '@/features/coach/plan/train';
import { SessionLanguageProvider } from '@/features/learning/SessionLanguageProvider';
import { plusAfterMatch } from '@/features/plus/plusLink';
import { useMyProfile } from '@/features/profile/hooks';
import { useStrings } from '@/i18n';

/**
 * Análisis de una partida de Ranked (pantalla aparte desde el resultado). Qué se ve lo decide la base
 * (get_battle_analysis): Plus, todo; gratis, el primer análisis del día completo y los siguientes con
 * el primer error a la vista y el resto bloqueado. En chino, el pinyin encima (SessionLanguageProvider).
 * Abajo, entrenar los errores: la pestaña Coach (sin empezar el día), o el entrenamiento con todos los pendientes si no
 * hay plan (useTraining).
 */
/** Texto oscuro sobre el dorado del Coach (como «Practicar mis errores»). */
const COACH_INK = '#1F1300';

export default function RankedAnalysisRoute() {
  return (
    <SessionLanguageProvider>
      <RankedAnalysisScreen />
    </SessionLanguageProvider>
  );
}

function RankedAnalysisScreen() {
  const styles = useStyles();
  const t = useStrings(analysisStrings);
  const tt = useStrings(trainingStrings);
  const { battleId } = useLocalSearchParams<{ battleId: string }>();
  const query = useBattleAnalysis(battleId ?? '', Boolean(battleId));
  const analysis = query.data;
  const language = useMyProfile().data?.profile.target_language;
  const training = useTraining('analysis', language, '/ranked-training');
  const classic = training?.door.kind === 'classic';
  const locked = training?.door.kind === 'locked';

  const close = (
    <View style={styles.topBar}>
      <Pressable
        onPress={() => router.back()}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel={t.close}
        style={styles.close}
      >
        <X color={colors.textMuted} size={24} />
      </Pressable>
      <Text variant="heading" color="textStrong" style={styles.flex} numberOfLines={1}>
        {t.title}
      </Text>
    </View>
  );

  if (query.isPending) return <LoadingState label={t.loading} />;
  if (query.isError || !analysis) {
    return (
      <Screen edges={['top', 'bottom']} scroll={false} header={close}>
        <ErrorState message={t.error} onRetry={() => void query.refetch()} />
      </Screen>
    );
  }

  const kinds = [...analysis.mistakes.map((m) => m.kind), ...analysis.locked];
  const practice = training ? (
    <GradientCta
      emoji={locked ? '💎' : '🎯'}
      title={training.title ?? tt.practiceCta}
      sub={
        training.left === null
          ? tt.practiceSub(Math.max(training.count, analysis.total))
          : locked
            ? training.note!
            : [training.left, training.note].filter(Boolean).join('. ')
      }
      gradient={locked ? PLUS_GRADIENT : PRACTICE_GRADIENT}
      dark={!locked}
      onPress={training.open}
      testID="ranked-analysis-practice"
    />
  ) : undefined;

  return (
    <Screen edges={['top', 'bottom']} header={close} footer={practice}>
      <Animated.View entering={calmEnter()}>
        <LinearGradient
          colors={['rgba(244,63,94,0.22)', 'rgba(139,92,246,0.18)', 'rgba(56,189,248,0.10)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroTop}>
            <View style={styles.countCircle}>
              <Text style={styles.count}>{analysis.total}</Text>
            </View>
            <View style={styles.flex}>
              <Text variant="title" color="textStrong">
                {tt.mistakesWord(analysis.total)}
              </Text>
              <Text variant="bodyStrong" color="textMuted" numberOfLines={1}>
                {tt.against(analysis.opponent)}
              </Text>
              <AccessChip access={analysis.access} />
            </View>
          </View>
          {classic && analysis.total > 0 ? (
            // Desde el primer vistazo: estos errores se practican con el Coach (lo mismo que el botón de abajo).
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${tt.heroCoach(analysis.total)}. ${tt.heroCoachSub}`}
              onPress={training.open}
              style={({ pressed }) => pressed && styles.pressed}
              testID="ranked-analysis-hero-coach"
            >
              <LinearGradient
                colors={PRACTICE_GRADIENT}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.heroCoach}
              >
                <Text style={styles.heroCoachEmoji}>🦊</Text>
                <View style={styles.flex}>
                  <Text style={styles.heroCoachTitle}>{tt.heroCoach(analysis.total)}</Text>
                  <Text style={styles.heroCoachSub} numberOfLines={2}>
                    {tt.heroCoachSub}
                  </Text>
                </View>
                <ChevronRight color={COACH_INK} size={22} strokeWidth={2.6} />
              </LinearGradient>
            </Pressable>
          ) : null}
        </LinearGradient>
      </Animated.View>

      {kinds.length > 0 ? (
        <Animated.View entering={calmEnter(60)} style={styles.section}>
          <Text variant="overline">{tt.whereTitle}</Text>
          <KindChips kinds={kinds} />
        </Animated.View>
      ) : null}

      <Animated.View entering={calmEnter(120)} style={styles.list}>
        {analysis.mistakes.length === 0 && analysis.locked.length === 0 ? (
          <Text color="textMuted" align="center">
            {t.empty}
          </Text>
        ) : null}
        {analysis.mistakes.map((m, i) => (
          <MistakeCard key={`${m.kind}-${i}`} mistake={m} index={i + 1} />
        ))}
        {analysis.locked.map((kind, i) => (
          <LockedCard
            key={`locked-${i}`}
            kind={kind}
            onUnlock={() => router.push(plusAfterMatch(analysis.total))}
          />
        ))}
        {analysis.locked.length > 0 ? (
          <Card style={styles.upsell}>
            <View style={styles.row}>
              <Lock color={colors.gold} size={18} />
              <Text variant="bodyStrong" color="textStrong" style={styles.flex}>
                {t.lockedTitle(analysis.locked.length)}
              </Text>
            </View>
            <Text variant="caption">{t.lockedBody}</Text>
            <Button
              label={t.unlock}
              icon={<Crown color={colors.onPrimary} size={18} />}
              onPress={() => router.push(plusAfterMatch(analysis.total))}
              testID="battle-analysis-plus"
            />
          </Card>
        ) : null}
      </Animated.View>
    </Screen>
  );
}

function AccessChip({ access }: { access: 'plus' | 'free' | 'partial' | 'none' }) {
  const styles = useStyles();
  const t = useStrings(analysisStrings);
  if (access === 'plus') {
    return (
      <LinearGradient
        colors={PLUS_GRADIENT}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.chip}
      >
        <Text style={styles.chipText}>💎 {t.plusBadge}</Text>
      </LinearGradient>
    );
  }
  if (access === 'free') {
    return (
      <View style={[styles.chip, styles.chipFree]}>
        <Text style={styles.chipText}>🎁 {t.freeToday}</Text>
      </View>
    );
  }
  return null;
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
    },
    close: { padding: spacing.xs },
    hero: {
      gap: spacing.md,
      padding: spacing.lg,
      borderRadius: radii.xl,
      borderWidth: 1,
      borderColor: 'rgba(244,63,94,0.35)',
    },
    heroTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
    heroCoach: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radii.lg,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.35)',
    },
    heroCoachEmoji: { fontSize: 30, lineHeight: 36 },
    heroCoachTitle: { color: COACH_INK, fontSize: 17, lineHeight: 22, fontWeight: '900' },
    heroCoachSub: {
      color: COACH_INK,
      fontSize: 13,
      lineHeight: 17,
      fontWeight: '700',
      opacity: 0.85,
    },
    pressed: { opacity: 0.88, transform: [{ scale: 0.99 }] },
    countCircle: {
      width: 84,
      height: 84,
      borderRadius: 42,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#F43F5E',
      borderWidth: 3,
      borderColor: 'rgba(255,255,255,0.85)',
      shadowColor: '#F43F5E',
      shadowOpacity: 0.6,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 0 },
      elevation: 8,
    },
    count: { color: '#FFFFFF', fontSize: 40, lineHeight: 46, fontWeight: '900' },
    chip: {
      alignSelf: 'flex-start',
      marginTop: spacing.xs,
      paddingHorizontal: spacing.sm,
      paddingVertical: 3,
      borderRadius: radii.pill,
    },
    chipFree: { backgroundColor: 'rgba(52,211,153,0.22)', borderWidth: 1, borderColor: '#34D399' },
    chipText: { color: '#FFFFFF', fontSize: 12, lineHeight: 16, fontWeight: '800' },
    section: { gap: spacing.sm },
    list: { gap: spacing.md },
    upsell: { gap: spacing.sm, borderColor: colors.goldStrong },
  }),
);
