import { useQueryClient } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import { Redirect, router } from 'expo-router';
import { Check, Lock, X } from 'lucide-react-native';
import { useCallback, useRef, useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import type { ChallengeKind } from '@shared/arcade';
import { coachCheckAnswer, type RankedMistake } from '@shared/coachSession';
import type { CoachStartPayload } from '@shared/coachStart';
import type { Exercise, UserAnswer } from '@shared/exercises';

import {
  Button,
  Card,
  ErrorState,
  LoadingState,
  Mascot,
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
  KindHeader,
  MistakeBody,
  PLUS_GRADIENT,
  PRACTICE_GRADIENT,
  useKindLabel,
} from '@/features/battle/analysis/AnalysisParts';
import { analysisStrings } from '@/features/battle/analysis/strings';
import { elapsed, useRankedTrace, type TraceItem } from '@/features/battle/analysis/trace';
import { KIND_EMOJI, trainingStrings } from '@/features/battle/analysis/trainingStrings';
import { useAuth } from '@/features/auth/AuthProvider';
import { coachFinishInput, finishCoachSession } from '@/features/coach/coachFinish';
import { CoachPatternsError, startCoachSession } from '@/features/coach/patterns';
import { invalidateCoach, useCoachHome, useCoachOn } from '@/features/coach/plan/api';
import { trainDoor } from '@/features/coach/plan/train';
import { SessionPlayer, type RemoteGrader } from '@/features/learning/components/SessionPlayer';
import { useStudyCourse } from '@/features/learning/hooks';
import { invalidateLearningProgress } from '@/features/learning/invalidate';
import type { PlayerState } from '@/features/learning/player';
import { uuid } from '@/features/learning/random';
import { SessionLanguageProvider } from '@/features/learning/SessionLanguageProvider';
import { usePlus } from '@/features/plus/api';
import { plusHref } from '@/features/plus/plusLink';
import { useStrings } from '@/i18n';
import { coachPatternStrings } from '@/i18n/screens/coachPatterns';
import { track } from '@/lib/analytics';

/** Ejercicios por entrenamiento, como mucho (shared/coachStart.ts). */
const TRAINING_MAX = 12;

/**
 * «Entrena tus errores de Ranked»: el Coach de Ranked en una pantalla aparte.
 *   1. Trazabilidad (ranked_mistakes_trace): cada error pendiente con contra quién, cuándo, en qué
 *      formato y cuántas veces lo falló. Lo que todavía no se le mostró llega bloqueado (Plus).
 *   2. «Practicar mis errores»: el servidor arma una lección con hasta 12 (shared/coachStart.ts). Con 8 o
 *      más cuenta como una sesión del Coach (Plus o una prueba; sin pruebas, a Plus); con menos es
 *      gratis, sólo con los errores que ya se pueden ver.
 *   3. Resultado: cuántos dominó; los que resolvió quedan entrenados (y salen de la lista).
 * No toca el repaso espaciado.
 */
export default function RankedTrainingRoute() {
  // Con el Coach nuevo, en un curso con plan esta pantalla no es una puerta: un enlace directo termina en la
  // pestaña, donde la tarjeta de hoy dice qué toca y si gasta una gratis. Se decide una vez, al entrar.
  const door = trainDoor(useCoachHome())?.kind;
  const [classic, setClassic] = useState(false);
  if (door === 'classic' && !classic) setClassic(true);
  if (!classic && door !== 'classic')
    return door ? <Redirect href="/practice" /> : <LoadingState />;
  return (
    <SessionLanguageProvider>
      <RankedTrainingScreen />
    </SessionLanguageProvider>
  );
}

type Phase =
  | { kind: 'trace' }
  | { kind: 'claiming' }
  | { kind: 'session'; sessionId: string; plan: CoachStartPayload }
  | { kind: 'results'; rows: { mistake: RankedMistake; right: boolean }[]; left: number };

const grade: RemoteGrader = (exercise: Exercise, answer: UserAnswer, context) =>
  Promise.resolve({
    verdict: coachCheckAnswer(exercise, answer),
    response: answer,
    responseMs: context.responseMs,
    explanation: exercise.explanation,
  });

function RankedTrainingScreen() {
  const tt = useStrings(trainingStrings);
  const t = useStrings(analysisStrings);
  const tc = useStrings(coachPatternStrings);
  const qc = useQueryClient();
  const course = useStudyCourse();
  const trace = useRankedTrace(course?.target);
  // Con el Coach nuevo (curso sin plan), cuenta los suyos: cada error una vez.
  const counted = useCoachOn()?.counts.from_ranked;
  const pending = counted ?? trace.data?.pending ?? 0;
  const [phase, setPhase] = useState<Phase>({ kind: 'trace' });

  const userId = useAuth().session?.user.id;
  /** El mismo id hasta que la sesión llega: reintentar no gasta otra. */
  const requestId = useRef<string | null>(null);

  const start = useCallback(async () => {
    if (!course) return;
    requestId.current ??= uuid();
    setPhase({ kind: 'claiming' });
    try {
      const res = await startCoachSession({ sessionId: requestId.current, kind: 'ranked' });
      if (res.phase === 'session') {
        requestId.current = null;
        invalidateCoach(qc, userId);
        track('ranked_training_started', {
          mistakes: res.mistakes.length,
          exercises: res.exercises.length,
        });
        setPhase({ kind: 'session', sessionId: res.session_id, plan: res });
        return;
      }
      setPhase({ kind: 'trace' });
      // Todo lo que queda está bloqueado: se abre con Plus.
      if (res.phase === 'locked') router.push(plusHref('ranked_training'));
      else void trace.refetch();
    } catch (e) {
      setPhase({ kind: 'trace' });
      if (e instanceof CoachPatternsError && e.code === 'coach_trial_exhausted') {
        router.push(plusHref('ranked_training'));
      } else if (e instanceof CoachPatternsError && e.code === 'plan_only') {
        // Coach nuevo sin Plus: la única sesión es la del día.
        router.replace('/practice');
      } else {
        Alert.alert(t.error);
      }
    }
  }, [course, qc, userId, t.error, trace]);

  const finish = useCallback(
    ({ plan, sessionId }: Extract<Phase, { kind: 'session' }>, state: PlayerState) => {
      const input = coachFinishInput(sessionId, state.attempts);
      if (userId) {
        void finishCoachSession(userId, input).then(() => invalidateLearningProgress(qc));
      }
      const results = new Map(input.results.map((r) => [plan.rankedOf[r.id], r]));
      const rows = plan.mistakes.map((mistake) => ({
        mistake,
        right: results.get(mistake.id)?.first ?? false,
      }));
      // Lo resuelto queda entrenado, con sus repeticiones (el mismo ítem fallado en otras partidas).
      const trained = plan.mistakes
        .filter((m) => results.get(m.id)?.solved)
        .reduce((n, m) => n + (counted === undefined ? m.times : 1), 0);
      const left = Math.max(0, pending - trained);
      track('ranked_training_completed', {
        exercises: rows.length,
        first_try: rows.filter((r) => r.right).length,
        trained,
      });
      setPhase({ kind: 'results', rows, left });
    },
    [qc, pending, counted, userId],
  );

  const confirmExit = useCallback(
    () =>
      Alert.alert(tc.exitTitle, tc.exitBody, [
        { text: tc.stay, style: 'cancel' },
        { text: tc.leave, style: 'destructive', onPress: () => setPhase({ kind: 'trace' }) },
      ]),
    [tc],
  );

  if (phase.kind === 'claiming') return <LoadingState label={t.loading} />;
  if (phase.kind === 'session') {
    return (
      <SessionPlayer
        key={phase.sessionId}
        exercises={phase.plan.exercises}
        words={{}}
        seed={phase.sessionId}
        grade={grade}
        badges={Object.fromEntries(
          Object.entries(phase.plan.badges).map(([id, b]) => [
            id,
            { label: b.label, color: colors.primarySoft },
          ]),
        )}
        onClose={confirmExit}
        onFinished={(state) => finish(phase, state)}
      />
    );
  }
  if (phase.kind === 'results') {
    return (
      <Results
        rows={phase.rows}
        left={phase.left}
        onAgain={() => {
          setPhase({ kind: 'trace' });
          void trace.refetch();
        }}
      />
    );
  }

  if (!course || trace.isLoading) return <LoadingState label={t.loading} />;
  if (!trace.data) {
    return (
      <Screen edges={['top', 'bottom']} scroll={false} header={<TopBar title={tt.trainingTitle} />}>
        <ErrorState
          message={t.error}
          offline={trace.isPaused}
          onRetry={() => void trace.refetch()}
        />
      </Screen>
    );
  }
  return <Trace data={trace.data} pending={pending} onStart={() => void start()} />;
}

function TopBar({ title }: { title: string }) {
  const styles = useStyles();
  const t = useStrings(analysisStrings);
  return (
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
        {title}
      </Text>
    </View>
  );
}

function Trace({
  data,
  pending,
  onStart,
}: {
  data: NonNullable<ReturnType<typeof useRankedTrace>['data']>;
  pending: number;
  onStart: () => void;
}) {
  const styles = useStyles();
  const tt = useStrings(trainingStrings);
  const plus = usePlus() === true || data.plus;
  const locked = data.items.filter((i) => i.locked).length;
  const exercises = Math.min(TRAINING_MAX, data.itemsTotal);

  if (data.items.length === 0) {
    return (
      <Screen edges={['top', 'bottom']} header={<TopBar title={tt.trainingTitle} />}>
        <View style={styles.empty}>
          <Mascot pose="wave" height={150} />
          <Text variant="title" align="center" color="textStrong">
            {tt.emptyTitle}
          </Text>
          <Text align="center">{tt.emptyBody}</Text>
          {data.trained > 0 ? (
            <Text variant="bodyStrong" color="success" align="center">
              ✅ {data.trained} {tt.statTrained}
            </Text>
          ) : null}
        </View>
        <Button label={tt.playRanked} size="lg" onPress={() => router.navigate('/ranked')} />
      </Screen>
    );
  }

  const footer = (
    <View style={styles.footer}>
      <GradientCta
        emoji="🎯"
        title={tt.start}
        sub={tt.startSub(exercises)}
        gradient={PRACTICE_GRADIENT}
        dark
        onPress={onStart}
        testID="ranked-training-start"
      />
      <Text variant="caption" color={plus ? 'primarySoft' : 'textMuted'} align="center">
        💎 {plus ? tt.plusNote : tt.freeNote}
      </Text>
    </View>
  );

  return (
    <Screen edges={['top', 'bottom']} header={<TopBar title={tt.trainingTitle} />} footer={footer}>
      <Animated.View entering={calmEnter()} style={styles.section}>
        <Text color="textMuted">{tt.trainingSub}</Text>
        <View style={styles.stats}>
          <Stat value={pending} label={tt.statPending} emoji="🎯" hot />
          <Stat value={data.battles} label={tt.statBattles} emoji="⚔️" />
          <Stat value={data.opponents} label={tt.statRivals} emoji="👥" />
        </View>
      </Animated.View>

      <Animated.View entering={calmEnter(60)} style={styles.section}>
        <Text variant="overline">{tt.whereMost}</Text>
        <KindBars items={data.items} />
      </Animated.View>

      <Animated.View entering={calmEnter(120)} style={styles.section}>
        <Text variant="overline">{tt.listTitle}</Text>
        {data.items.map((item, i) => (
          <TraceCard key={`${item.kind}-${i}`} item={item} />
        ))}
        {locked > 0 && !plus ? (
          <Card style={styles.upsell}>
            <View style={styles.row}>
              <Lock color={colors.gold} size={18} />
              <Text variant="bodyStrong" color="textStrong" style={styles.flex}>
                {tt.lockedMore(locked)}
              </Text>
            </View>
            <GradientCta
              emoji="💎"
              title={tt.seeAll}
              gradient={PLUS_GRADIENT}
              onPress={() => router.push(plusHref('ranked_training'))}
              testID="ranked-training-plus"
            />
          </Card>
        ) : null}
      </Animated.View>
    </Screen>
  );
}

function Stat({
  value,
  label,
  emoji,
  hot = false,
}: {
  value: number;
  label: string;
  emoji: string;
  hot?: boolean;
}) {
  const styles = useStyles();
  return (
    <View
      style={[styles.stat, hot && styles.statHot]}
      accessible
      accessibilityLabel={`${value} ${label}`}
    >
      <Text style={styles.statEmoji}>{emoji}</Text>
      <Text variant="stat" color={hot ? 'textStrong' : 'text'}>
        {value}
      </Text>
      <Text variant="caption" numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

/** Barras por formato (cuántas palabras/frases pendientes de cada uno), de mayor a menor. */
function KindBars({ items }: { items: readonly TraceItem[] }) {
  const styles = useStyles();
  const kindLabel = useKindLabel();
  const counts = new Map<ChallengeKind, number>();
  for (const i of items) counts.set(i.kind, (counts.get(i.kind) ?? 0) + i.times);
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...sorted.map(([, n]) => n));
  return (
    <Card style={styles.bars}>
      {sorted.map(([kind, n], i) => (
        <View
          key={kind}
          style={styles.barRow}
          accessible
          accessibilityLabel={`${kindLabel(kind)}: ${n}`}
        >
          <Text style={styles.barEmoji}>{KIND_EMOJI[kind]}</Text>
          <Text variant="caption" style={styles.barLabel} numberOfLines={1}>
            {kindLabel(kind)}
          </Text>
          <View style={styles.track}>
            <LinearGradient
              colors={i === 0 ? ['#F43F5E', '#FB7185'] : ['#8B5CF6', '#A78BFA']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.fill, { width: `${Math.max(8, (n / max) * 100)}%` }]}
            />
          </View>
          <Text variant="bodyStrong" color="textStrong" style={styles.barCount}>
            {n}
          </Text>
        </View>
      ))}
    </Card>
  );
}

/** Un error con su origen: contra quién, cuándo y cuántas veces. */
function TraceCard({ item }: { item: TraceItem }) {
  const styles = useStyles();
  const tt = useStrings(trainingStrings);
  const t = useStrings(analysisStrings);
  const repeated = item.times > 1;
  const origin = [tt.vs(item.opponent), tt.ago(elapsed(item.lastAt))].join(' · ');
  const timesBadge = repeated ? (
    <View style={styles.times}>
      <Text style={styles.timesText}>🔥 ×{item.times}</Text>
    </View>
  ) : null;
  return (
    <Card style={[styles.card, repeated && styles.cardHot]}>
      {item.locked || !item.prompt || !item.expected ? (
        <View accessible accessibilityLabel={t.lockedA11y} style={styles.card}>
          <KindHeader
            kind={item.kind}
            right={timesBadge ?? <Lock color={colors.gold} size={16} />}
          />
          <View style={[styles.lockBar, styles.lockWide]} />
          <View style={[styles.lockBar, styles.lockMid]} />
        </View>
      ) : (
        <>
          <KindHeader
            kind={item.kind}
            right={timesBadge}
            spoken={
              item.kind === 'sentence' || item.kind === 'picture' ? item.expected : item.prompt
            }
          />
          <MistakeBody
            mistake={{
              kind: item.kind,
              prompt: item.prompt,
              expected: item.expected,
              given: item.given,
            }}
          />
        </>
      )}
      <View style={styles.origin}>
        <Text variant="caption" color="textMuted" style={styles.flex} numberOfLines={1}>
          ⚔️ {origin}
        </Text>
        {repeated ? (
          <Text variant="caption" color="danger" style={styles.bold}>
            {tt.times(item.times)}
            {item.battles > 1 ? ` ${tt.inBattles(item.battles)}` : ''}
          </Text>
        ) : item.locked ? (
          <Text variant="caption" color="gold" style={styles.bold}>
            {tt.lockedRow}
          </Text>
        ) : null}
      </View>
    </Card>
  );
}

function Results({
  rows,
  left,
  onAgain,
}: {
  rows: { mistake: RankedMistake; right: boolean }[];
  left: number;
  onAgain: () => void;
}) {
  const styles = useStyles();
  const tt = useStrings(trainingStrings);
  const right = rows.filter((r) => r.right).length;
  const good = right * 2 >= rows.length;
  return (
    <Screen
      edges={['top', 'bottom']}
      footer={
        <View style={styles.footer}>
          {left > 0 ? (
            <GradientCta
              emoji="🎯"
              title={tt.again}
              sub={tt.leftPending(left)}
              gradient={PRACTICE_GRADIENT}
              dark
              onPress={onAgain}
            />
          ) : null}
          <Button
            label={tt.done}
            size="lg"
            variant={left > 0 ? 'secondary' : 'primary'}
            onPress={() => router.back()}
          />
        </View>
      }
    >
      <Animated.View entering={calmEnter()} style={styles.empty}>
        <Mascot pose={good ? 'wave' : 'thinking'} height={130} />
        <Text variant="title" align="center" color="textStrong" accessibilityRole="header">
          {tt.resultTitle}
        </Text>
        <LinearGradient
          colors={['rgba(251,191,36,0.25)', 'rgba(249,115,22,0.18)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.score}
        >
          <Text style={styles.scoreValue}>
            {right}
            <Text style={styles.scoreTotal}>/{rows.length}</Text>
          </Text>
          <Text variant="bodyStrong" color="gold">
            🏆 {tt.mastered}
          </Text>
        </LinearGradient>
        {left > 0 ? null : (
          <Text variant="bodyStrong" color="success" align="center">
            {tt.allDone}
          </Text>
        )}
      </Animated.View>
      <View style={styles.section}>
        {rows.map(({ mistake, right: ok }) => (
          <View key={mistake.id} style={styles.resultRow}>
            <View style={[styles.dot, ok ? styles.dotOk : styles.dotBad]}>
              {ok ? (
                <Check color="#FFFFFF" size={14} strokeWidth={3} />
              ) : (
                <X color="#FFFFFF" size={14} strokeWidth={3} />
              )}
            </View>
            <Text style={styles.resultEmoji}>{KIND_EMOJI[mistake.kind]}</Text>
            <Text variant="body" color="textStrong" style={styles.flex} numberOfLines={1}>
              {mistake.prompt} → {mistake.expected}
            </Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    bold: { fontWeight: '700' },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
    },
    close: { padding: spacing.xs },
    section: { gap: spacing.md },
    footer: { gap: spacing.sm },
    empty: { alignItems: 'center', gap: spacing.md, paddingTop: spacing.lg },
    stats: { flexDirection: 'row', gap: spacing.sm },
    stat: {
      flex: 1,
      alignItems: 'center',
      gap: 2,
      paddingVertical: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    statHot: { borderColor: '#F43F5E', backgroundColor: 'rgba(244,63,94,0.12)' },
    statEmoji: { fontSize: 20, lineHeight: 26 },
    bars: { gap: spacing.sm },
    barRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    barEmoji: { fontSize: 16, lineHeight: 20, width: 22 },
    barLabel: { width: 96 },
    track: {
      flex: 1,
      height: 10,
      borderRadius: radii.pill,
      backgroundColor: colors.inset,
      overflow: 'hidden',
    },
    fill: { height: 10, borderRadius: radii.pill },
    barCount: { width: 28, textAlign: 'right' },
    card: { gap: spacing.sm },
    cardHot: { borderColor: 'rgba(244,63,94,0.55)' },
    times: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: radii.pill,
      backgroundColor: 'rgba(244,63,94,0.18)',
    },
    timesText: { color: '#FB7185', fontSize: 12, lineHeight: 16, fontWeight: '900' },
    lockBar: { height: 14, borderRadius: radii.pill, backgroundColor: colors.surfaceHighlight },
    lockWide: { width: '65%', height: 20 },
    lockMid: { width: '45%' },
    origin: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingTop: spacing.xs,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.border,
    },
    upsell: { gap: spacing.md, borderColor: colors.goldStrong },
    score: {
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.xl,
      borderRadius: radii.xl,
      borderWidth: 1,
      borderColor: 'rgba(251,191,36,0.5)',
    },
    scoreValue: { color: '#FBBF24', fontSize: 56, lineHeight: 62, fontWeight: '900' },
    scoreTotal: { color: '#FBBF24', fontSize: 28, lineHeight: 62, fontWeight: '800', opacity: 0.7 },
    resultRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      padding: spacing.sm,
      borderRadius: radii.md,
      backgroundColor: colors.surface,
    },
    dot: {
      width: 24,
      height: 24,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    dotOk: { backgroundColor: '#10B981' },
    dotBad: { backgroundColor: '#F43F5E' },
    resultEmoji: { fontSize: 16, lineHeight: 20 },
  }),
);
