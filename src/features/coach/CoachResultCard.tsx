import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { CalendarClock, Check, Crown, Sparkles, Trophy } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { errorJourney } from '@shared/coach';

import { Button, Text, colors, radii, spacing } from '@/design-system';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { useMyWords } from '@/features/learning/hooks';
import { useMyProfile } from '@/features/profile/hooks';
import type { PlayerState } from '@/features/learning/player';
import type { WordRow } from '@/features/learning/api';
import { GoldButton } from '@/features/plus/components/GoldButton';
import { plusHref } from '@/features/plus/plusLink';
import { useStrings } from '@/i18n';
import { coachStrings } from '@/i18n/screens/coach';

import { useCoachStatus, useImprovedThisMonth } from './api';

/**
 * Cierre de una sesión del Coach (dentro de los resultados del repaso), con TUS palabras: qué errores
 * corregiste (la última respuesta de la sesión fue correcta), cuáles siguen en entrenamiento, cuándo
 * es el próximo control y cuántos errores mejoraste (este mes, del historial error_improvements) (shared/coach errorJourney,
 * con tus palabras ya actualizadas: se muestra recién cuando la sesión se guardó). Después, qué sigue:
 * otra sesión gratis, el plan, o Plus si ya no quedan pruebas (las cuenta el servidor).
 */
export function CoachResultCard({
  accuracy,
  state,
  words,
}: {
  accuracy: number;
  state: PlayerState;
  words: Record<string, WordRow>;
}) {
  const t = useStrings(coachStrings);
  const status = useCoachStatus();
  const coach = status.data;
  const mine = useMyWords().data ?? [];
  const improvedMonth =
    useImprovedThisMonth(useMyProfile().data?.profile.target_language).data ?? null;
  const [now] = useState(() => Date.now());
  const p = Math.round(accuracy * 100);
  const exhausted = coach ? !coach.plus && coach.trialRemaining === 0 : false;

  // Resultado de cada palabra en la sesión: la última respuesta (después de los reintentos).
  const last = new Map<string, boolean>();
  for (const a of state.attempts) last.set(a.exerciseId, a.correct);
  const errorIds = new Set(mine.filter((e) => e.incorrectCount > 0).map((e) => e.word.id));
  const fixed: WordRow[] = [];
  const pending: WordRow[] = [];
  for (const ex of state.exercises) {
    const wordId = ex.wordIds[0];
    const word = wordId ? words[wordId] : undefined;
    if (!word || !errorIds.has(word.id) || !last.has(ex.id)) continue;
    if (last.get(ex.id)) fixed.push(word);
    else pending.push(word);
  }
  const eliminated = errorJourney(mine, now).eliminated.length;
  const title =
    fixed.length > 0
      ? t.resultFixed(fixed.length)
      : p >= 85
        ? t.resultGreat
        : p >= 60
          ? t.resultGood
          : t.resultTough;

  return (
    <LinearGradient
      colors={['#5B2BC2', '#3A1C86', '#241258']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.top}>
        <View style={styles.flex}>
          <View style={styles.row}>
            <Sparkles color={colors.gold} size={16} />
            <Text style={styles.overline}>{t.overline}</Text>
          </View>
          <Text style={styles.title} color="textStrong">
            {title}
          </Text>
        </View>
        <View pointerEvents="none">
          <FramedAvatar avatarId="skin-academic" size={56} instant />
        </View>
      </View>
      <Text color="text">{t.resultBody(p)}</Text>

      {fixed.length > 0 ? (
        <View style={styles.chips}>
          {fixed.map((w) => (
            <View key={w.id} style={[styles.chip, styles.chipFixed]}>
              <Check color="#34D399" size={14} strokeWidth={3} />
              <Text variant="caption" color="textStrong" style={styles.bold}>
                {w.text}
              </Text>
            </View>
          ))}
        </View>
      ) : null}
      {pending.length > 0 ? (
        <View style={styles.gapSm}>
          <Text variant="caption" color="text" style={styles.bold}>
            {t.resultPending}
          </Text>
          <View style={styles.chips}>
            {pending.map((w) => (
              <View key={w.id} style={[styles.chip, styles.chipPending]}>
                <Text variant="caption" color="textStrong" style={styles.bold}>
                  {w.text}
                </Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}
      {fixed.length > 0 ? (
        <View style={styles.row}>
          <CalendarClock color="#FBBF24" size={16} />
          <Text variant="caption" color="textStrong" style={[styles.bold, styles.flex]}>
            {t.resultCheckTomorrow}
          </Text>
        </View>
      ) : null}
      {improvedMonth || eliminated > 0 ? (
        <View style={styles.row}>
          <Trophy color={colors.gold} size={16} />
          <Text variant="caption" color="gold" style={[styles.bold, styles.flex]}>
            {improvedMonth ? t.resultMonth(improvedMonth) : t.resultEliminatedTotal(eliminated)}
          </Text>
        </View>
      ) : null}

      {coach ? (
        coach.plus ? (
          <View style={styles.row}>
            <Crown color={colors.gold} fill={colors.gold} size={16} />
            <Text variant="caption" color="textStrong" style={styles.bold}>
              {t.resultPlus}
            </Text>
          </View>
        ) : exhausted ? (
          <View style={styles.gap}>
            <Text variant="bodyStrong" color="textStrong">
              {t.resultLast}
            </Text>
            <Text variant="caption" color="text">
              {t.resultLastBody}
            </Text>
            <GoldButton
              label={t.unlock}
              sublabel={t.unlockSub}
              onPress={() => router.push(plusHref('coach_result'))}
            />
          </View>
        ) : (
          <View style={styles.row}>
            {Array.from({ length: coach.trialLimit }, (_, i) => (
              <View key={i} style={[styles.token, i < coach.trialRemaining && styles.tokenOn]} />
            ))}
            <Text variant="caption" color="textStrong" style={styles.bold}>
              {t.resultLeft(coach.trialRemaining)}
            </Text>
          </View>
        )
      ) : null}

      {exhausted ? null : (
        <Button label={t.seePlan} variant="secondary" onPress={() => router.replace('/coach')} />
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: 'rgba(251,191,36,0.5)',
  },
  top: { flexDirection: 'row', alignItems: 'flex-start' },
  flex: { flex: 1 },
  gap: { gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  bold: { fontWeight: '700' },
  overline: { color: colors.gold, fontSize: 12, fontWeight: '900', letterSpacing: 1.2 },
  title: { fontSize: 22, lineHeight: 26, fontWeight: '900', fontStyle: 'italic', marginTop: 2 },
  gapSm: { gap: spacing.xs },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radii.pill,
    borderWidth: 1.5,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  chipFixed: { borderColor: '#34D399' },
  chipPending: { borderColor: '#FB7185' },
  token: { width: 10, height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.18)' },
  tokenOn: { backgroundColor: colors.gold },
});
