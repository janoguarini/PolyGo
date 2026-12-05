import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ArrowRight, Lock } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { GradientCta, PRACTICE_GRADIENT } from '@/features/battle/analysis/AnalysisParts';
import { elapsed, useRankedTrace, type TraceItem } from '@/features/battle/analysis/trace';
import { KIND_EMOJI, trainingStrings } from '@/features/battle/analysis/trainingStrings';
import { useStudyCourse } from '@/features/learning/hooks';
import { useStrings } from '@/i18n';
import { coachStrings } from '@/i18n/screens/coach';

/** Errores que se muestran en la tarjeta; el resto está en el entrenamiento. */
const SHOWN = 3;

/**
 * Los errores de Ranked dentro del Coach: todos los errores en un mismo lugar. Personalizada: si
 * salen de una sola partida, «Repaso de tu partida contra Lucía»; si no, las palabras que te
 * confundiste con contra quién y cuándo. Lleva al entrenamiento de Ranked (mismo límite del Coach).
 * Sin errores pendientes (o si falla la consulta) no se muestra.
 */
export function RankedCoachCard() {
  const styles = useStyles();
  const t = useStrings(coachStrings);
  const course = useStudyCourse();
  const trace = useRankedTrace(course?.target).data;
  if (!trace || trace.items.length === 0) return null;

  const opponents = [
    ...new Set(trace.items.map((i) => i.opponent).filter((o): o is string => Boolean(o))),
  ];
  const oneBattle = trace.battles <= 1 && opponents.length === 1 ? opponents[0]! : null;
  const shown = trace.items.slice(0, SHOWN);
  const more = Math.max(0, trace.itemsTotal - shown.length);

  return (
    <LinearGradient
      colors={['#3B1F0A', '#2A1650', '#1A1238']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.head}>
        <Text style={styles.overline}>{t.rankedOverline}</Text>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{t.sourceRanked}</Text>
        </View>
      </View>
      <Text variant="heading" color="textStrong">
        {oneBattle ? t.rankedFromBattle(oneBattle) : t.rankedFromMany(trace.itemsTotal)}
      </Text>
      {!oneBattle && opponents.length > 0 ? (
        <Text variant="caption" color="text" style={styles.bold}>
          {t.rankedRivals(opponents.slice(0, 2), opponents.length - 2)}
        </Text>
      ) : null}

      <View style={styles.list}>
        {shown.map((item, i) => (
          <Row key={`${item.kind}-${i}`} item={item} showOpponent={!oneBattle} />
        ))}
        {more > 0 ? (
          <Text variant="caption" color="textMuted" style={styles.bold}>
            {t.rankedMore(more)}
          </Text>
        ) : null}
      </View>

      <GradientCta
        emoji="⚔️"
        title={oneBattle ? t.rankedCtaBattle(oneBattle) : t.rankedCta}
        sub={t.rankedCtaSub(trace.itemsTotal)}
        gradient={PRACTICE_GRADIENT}
        dark
        onPress={() => router.push('/ranked-training')}
        testID="coach-ranked-cta"
      />
    </LinearGradient>
  );
}

/** Un error: lo que pusiste tachado → lo correcto, con contra quién, cuándo y cuántas veces. */
function Row({ item, showOpponent }: { item: TraceItem; showOpponent: boolean }) {
  const styles = useStyles();
  const t = useStrings(coachStrings);
  const tt = useStrings(trainingStrings);
  const when = tt.ago(elapsed(item.lastAt));
  const origin = showOpponent ? `${tt.vs(item.opponent)} · ${when}` : when;
  const locked = item.locked || !item.expected;
  const wrong = item.given ?? item.prompt;
  return (
    <View style={styles.row}>
      <Text style={styles.kind}>{KIND_EMOJI[item.kind]}</Text>
      <View style={styles.flex}>
        {locked ? (
          <View style={styles.line}>
            <Lock color={colors.gold} size={14} />
            <Text variant="bodyStrong" color="gold">
              {t.rankedLocked}
            </Text>
          </View>
        ) : (
          <View style={styles.line}>
            {wrong && item.given ? (
              <>
                <Text style={styles.wrong} numberOfLines={1}>
                  {wrong}
                </Text>
                <ArrowRight color={colors.textMuted} size={14} />
              </>
            ) : null}
            <Text style={styles.right} numberOfLines={1}>
              {item.expected}
            </Text>
          </View>
        )}
        <Text variant="caption" color="textMuted" numberOfLines={1}>
          {origin}
        </Text>
      </View>
      {item.times > 1 ? <Text style={styles.times}>🔥 ×{item.times}</Text> : null}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: {
      gap: spacing.sm,
      padding: spacing.lg,
      borderRadius: radii.xl,
      borderWidth: 1,
      borderColor: 'rgba(251,191,36,0.45)',
      shadowColor: '#F59E0B',
      shadowOpacity: 0.35,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 6 },
      elevation: 8,
    },
    head: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    overline: {
      flex: 1,
      color: '#FCD34D',
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 1.5,
      textTransform: 'uppercase',
    },
    tag: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 3,
      borderRadius: radii.pill,
      backgroundColor: 'rgba(251,191,36,0.16)',
      borderWidth: 1,
      borderColor: 'rgba(251,191,36,0.45)',
    },
    tagText: { color: '#FCD34D', fontSize: 12, fontWeight: '800' },
    list: { gap: spacing.xs },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: 'rgba(0,0,0,0.28)',
    },
    kind: { fontSize: 18, lineHeight: 22 },
    line: { flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 },
    wrong: {
      color: '#FB7185',
      fontWeight: '800',
      textDecorationLine: 'line-through',
      flexShrink: 1,
    },
    right: { color: '#34D399', fontWeight: '800', flexShrink: 1 },
    times: { color: '#FB7185', fontSize: 13, fontWeight: '900' },
    flex: { flex: 1, gap: 2 },
    bold: { fontWeight: '700' },
  }),
);
