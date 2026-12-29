import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { CalendarClock, ChevronRight, CircleCheck, Lock } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { elapsed, useRankedTrace } from '@/features/battle/analysis/trace';
import { trainingStrings } from '@/features/battle/analysis/trainingStrings';
import { useCoachOn } from '@/features/coach/plan/api';
import { useStudyCourse } from '@/features/learning/hooks';
import { useStrings } from '@/i18n';
import { coachStrings } from '@/i18n/screens/coach';

/** Errores que se ven en la tarjeta (mezclados: Ranked y lecciones). */
const SHOWN = 4;

/** Un error de lecciones: el patrón (o la palabra) y, si hay, tu ejemplo real. */
export interface LessonErrorRow {
  key: string;
  title: string;
  wrong?: string;
  right?: string;
  times: number;
}

interface Row {
  key: string;
  source: 'lesson' | 'ranked';
  /** Lecciones: el patrón. Ranked: contra quién y cuándo. */
  context: string;
  wrong?: string;
  right?: string;
  locked?: boolean;
  times: number;
}

/**
 * Todos tus errores en un solo lugar: los de las lecciones y los de Ranked, juntos. Arriba cuántos
 * te quedan (y de dónde salen), la barra de mejorados; después los errores mezclados, cada uno con
 * su origen («vs. Lucía · hace 2 h» o el patrón de la lección) y un solo botón para entrenarlos.
 */
export function AllErrorsCard({
  lessonPending,
  lessonImproved,
  lessonRows,
  checks,
  improvedMonth,
  cta,
}: {
  lessonPending: number;
  lessonImproved: number;
  lessonRows: readonly LessonErrorRow[];
  /** «3 controles te esperan hoy» o null. */
  checks: string | null;
  improvedMonth: number | null;
  cta: ReactNode;
}) {
  const styles = useStyles();
  const t = useStrings(coachStrings);
  const tt = useStrings(trainingStrings);
  const course = useStudyCourse();
  const trace = useRankedTrace(course?.target).data;

  // Con el Coach nuevo (curso sin plan), los números son los suyos: los mismos que en Ranked y el análisis.
  const counts = useCoachOn()?.counts;
  const rankedPending = counts?.from_ranked ?? trace?.itemsTotal ?? 0;
  const fromLessons = counts?.from_lessons ?? lessonPending;
  const pending = counts?.to_train ?? lessonPending + rankedPending;
  const improved = counts?.mastered ?? lessonImproved + (trace?.trained ?? 0);
  const total = pending + improved;

  const ranked: Row[] = (trace?.items ?? []).map((i, n) => ({
    key: `r-${n}`,
    source: 'ranked',
    context: `${tt.vs(i.opponent)} · ${tt.ago(elapsed(i.lastAt))}`,
    wrong: i.given ?? undefined,
    right: i.expected ?? undefined,
    locked: i.locked || !i.expected,
    times: i.times,
  }));
  const lessons: Row[] = lessonRows.map((r) => ({
    key: `l-${r.key}`,
    source: 'lesson',
    context: r.title,
    wrong: r.wrong,
    right: r.right,
    times: r.times,
  }));
  // Mezclados: uno de Ranked, uno de lecciones, y así.
  const mixed: Row[] = [];
  for (let i = 0; i < Math.max(ranked.length, lessons.length); i++) {
    if (ranked[i]) mixed.push(ranked[i]!);
    if (lessons[i]) mixed.push(lessons[i]!);
  }
  const shown = mixed.slice(0, SHOWN);
  const hidden = Math.max(0, pending - shown.length);

  return (
    <LinearGradient
      colors={['#7A1F4E', '#4A1A8A', '#241258']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <Text style={styles.overline}>{t.allErrorsOverline}</Text>

      {pending > 0 ? (
        <>
          <View style={styles.top}>
            <Text style={styles.big}>{pending}</Text>
            <View style={styles.flex}>
              <Text variant="heading" color="textStrong">
                {t.errorsToImprove(pending)}
              </Text>
              <View style={styles.sources}>
                {fromLessons > 0 ? (
                  <View style={[styles.source, styles.sourceLesson]}>
                    <Text style={styles.sourceText}>{t.fromLessons(fromLessons)}</Text>
                  </View>
                ) : null}
                {rankedPending > 0 ? (
                  <View style={[styles.source, styles.sourceRanked]}>
                    <Text style={[styles.sourceText, styles.rankedInk]}>
                      {t.fromRanked(rankedPending)}
                    </Text>
                  </View>
                ) : null}
              </View>
            </View>
          </View>

          {total > 0 ? (
            <View style={styles.progress}>
              <View style={styles.track}>
                <View
                  style={[styles.fill, { width: `${Math.max(3, (improved / total) * 100)}%` }]}
                />
              </View>
              <Text variant="caption" color="textStrong" style={styles.bold}>
                🏆 {t.improvedCount(improved)}
                {improvedMonth ? ` · ${t.monthImproved(improvedMonth)}` : ''}
              </Text>
            </View>
          ) : null}

          <View style={styles.list}>
            {shown.map((r) => (
              <ErrorRow key={r.key} row={r} />
            ))}
            {hidden > 0 ? (
              <Text variant="caption" color="text" style={[styles.bold, styles.more]}>
                {t.moreErrors(hidden)}
              </Text>
            ) : null}
          </View>

          {checks ? (
            <View style={styles.checks}>
              <CalendarClock color="#FBBF24" size={16} />
              <Text variant="caption" color="textStrong" style={[styles.bold, styles.flex]}>
                {checks}
              </Text>
            </View>
          ) : null}
        </>
      ) : (
        <View style={styles.top}>
          <CircleCheck color={colors.success} size={36} />
          <View style={styles.flex}>
            <Text variant="heading" color="textStrong">
              {t.errorsNone}
            </Text>
            <Text variant="caption" color="text">
              {t.errorsNoneBody}
            </Text>
          </View>
        </View>
      )}

      {cta}
    </LinearGradient>
  );
}

function ErrorRow({ row }: { row: Row }) {
  const styles = useStyles();
  const t = useStrings(coachStrings);
  const isRanked = row.source === 'ranked';
  const body = (
    <>
      <View style={[styles.badge, isRanked ? styles.badgeRanked : styles.badgeLesson]}>
        <Text style={styles.badgeEmoji}>{isRanked ? '⚔️' : '📚'}</Text>
      </View>
      <View style={styles.flex}>
        <Text
          variant="caption"
          style={[styles.context, isRanked && styles.rankedInk]}
          color="textStrong"
          numberOfLines={1}
        >
          {row.context}
        </Text>
        {row.locked ? (
          <View style={styles.line}>
            <Lock color={colors.gold} size={13} />
            <Text variant="caption" color="gold" style={styles.bold}>
              {t.rankedLocked}
            </Text>
          </View>
        ) : row.right ? (
          <Text variant="caption" numberOfLines={1}>
            {row.wrong ? (
              <>
                <Text variant="caption" style={styles.wrong}>
                  {row.wrong}
                </Text>
                <Text variant="caption" color="textMuted">
                  {'  →  '}
                </Text>
              </>
            ) : null}
            <Text variant="caption" style={styles.right}>
              {row.right}
            </Text>
          </Text>
        ) : null}
      </View>
      {row.times > 1 ? <Text style={styles.times}>×{row.times}</Text> : null}
      {isRanked ? <ChevronRight color="rgba(255,255,255,0.5)" size={16} /> : null}
    </>
  );
  // Los de Ranked abren su detalle (de qué partida salen, todos uno por uno).
  return isRanked ? (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${row.context}. ${row.wrong ?? ''} ${row.right ?? ''}`}
      onPress={() => router.push('/ranked-training')}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {body}
    </Pressable>
  ) : (
    <View style={styles.row} accessible>
      {body}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: {
      gap: spacing.md,
      padding: spacing.lg,
      borderRadius: radii.xl,
      borderWidth: 1,
      borderColor: 'rgba(251,113,133,0.45)',
      shadowColor: '#F43F5E',
      shadowOpacity: 0.55,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 8 },
      elevation: 10,
    },
    overline: {
      color: '#FDA4AF',
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 1.5,
      textTransform: 'uppercase',
    },
    top: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    big: { color: '#FB7185', fontSize: 56, lineHeight: 60, fontWeight: '900' },
    sources: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginTop: spacing.xs },
    source: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 3,
      borderRadius: radii.pill,
      borderWidth: 1,
    },
    sourceLesson: {
      backgroundColor: 'rgba(167,139,250,0.18)',
      borderColor: 'rgba(167,139,250,0.5)',
    },
    sourceRanked: { backgroundColor: 'rgba(251,191,36,0.16)', borderColor: 'rgba(251,191,36,0.5)' },
    sourceText: { color: '#DDD6FE', fontSize: 13, fontWeight: '800' },
    rankedInk: { color: '#FCD34D' },
    progress: { gap: spacing.xs },
    track: {
      height: 8,
      borderRadius: 4,
      backgroundColor: 'rgba(255,255,255,0.14)',
      overflow: 'hidden',
    },
    fill: { height: '100%', borderRadius: 4, backgroundColor: colors.success },
    list: { gap: spacing.xs },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.sm,
      borderRadius: radii.lg,
      backgroundColor: 'rgba(0,0,0,0.25)',
    },
    pressed: { opacity: 0.8 },
    badge: {
      width: 34,
      height: 34,
      borderRadius: 17,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
    },
    badgeLesson: {
      backgroundColor: 'rgba(167,139,250,0.18)',
      borderColor: 'rgba(167,139,250,0.5)',
    },
    badgeRanked: { backgroundColor: 'rgba(251,191,36,0.16)', borderColor: 'rgba(251,191,36,0.5)' },
    badgeEmoji: { fontSize: 16, lineHeight: 20 },
    context: { fontWeight: '800' },
    line: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    wrong: { color: '#FB7185', textDecorationLine: 'line-through', fontWeight: '700' },
    right: { color: '#34D399', fontWeight: '700' },
    times: { color: '#FB7185', fontSize: 13, fontWeight: '900' },
    more: { textAlign: 'center' },
    checks: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    flex: { flex: 1, gap: 2 },
    bold: { fontWeight: '700' },
  }),
);
