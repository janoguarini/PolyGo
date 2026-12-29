import { useQueryClient } from '@tanstack/react-query';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Check } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { coachCheckAnswer } from '@shared/coachSession';

import {
  BrandCard,
  Button,
  calmEnter,
  ErrorState,
  LoadingState,
  Screen,
  Text,
  colors,
  spacing,
} from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { coachFinishInput, finishCoachSession } from '@/features/coach/coachFinish';
import { useCoachHome } from '@/features/coach/plan/api';
import { usePlanCopy } from '@/features/coach/plan/copy';
import { NewPhrase } from '@/features/coach/plan/BeforeNow';
import { useOnceCheer } from '@/features/coach/plan/useOnceCheer';
import { trackCoach } from '@/features/coach/plan/events';
import { useBattleFix, useMarkFixed, type BattleFix } from '@/features/coach/plan/fix';
import { SessionPlayer, type RemoteGrader } from '@/features/learning/components/SessionPlayer';
import { invalidateLearningProgress } from '@/features/learning/invalidate';
import { SessionLanguageProvider } from '@/features/learning/SessionLanguageProvider';
import { useStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

const grade: RemoteGrader = (exercise, answer, context) =>
  Promise.resolve({
    verdict: coachCheckAnswer(exercise, answer),
    response: answer,
    responseMs: context.responseMs,
    explanation: exercise.explanation,
  });

/** Si falla, vuelve ahí mismo hasta que le salga (o cierre). */
const TRIES = 20;

const close = () => (router.canGoBack() ? router.back() : router.replace('/ranked'));

/** Arreglar el error de la partida que acaba de terminar: un ejercicio, gratis, sin gastar nada. */
export default function CoachFixRoute() {
  const { battleId = '' } = useLocalSearchParams<{ battleId?: string }>();
  const t = useStrings(coachMomentsStrings);
  const plan = usePlanCopy();
  const query = useBattleFix(battleId);
  const home = useCoachHome();
  // La sesión con la que entró: al marcarla como arreglada, la pantalla sigue mostrando el final.
  const [open, setOpen] = useState<BattleFix | null>(null);
  const fix = open ?? (query.data?.phase === 'fix' ? query.data : null);
  if (fix) {
    return (
      <SessionLanguageProvider>
        <FixScreen battleId={battleId} fix={fix} onOpen={() => setOpen(fix)} />
      </SessionLanguageProvider>
    );
  }
  if (home.isLoading || query.isLoading) return <LoadingState label={plan.preparing} />;
  // Con el Coach apagado o en un curso sin plan, o si ya no hay nada para arreglar: la pestaña.
  const never = !battleId || (home.data && !(home.data.enabled && home.data.supported));
  if (query.data || never) return <Redirect href="/practice" />;
  return (
    <Screen edges={['top', 'bottom']} scroll={false}>
      <ErrorState
        message={t.fixError}
        offline={query.isPaused || home.isPaused}
        onRetry={() => void (home.data ? query : home).refetch()}
      />
      <Button label={t.notNow} variant="secondary" onPress={close} />
    </Screen>
  );
}

function FixScreen({
  battleId,
  fix,
  onOpen,
}: {
  battleId: string;
  fix: BattleFix;
  onOpen: () => void;
}) {
  const plan = usePlanCopy();
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  const markFixed = useMarkFixed(battleId);
  const [done, setDone] = useState(false);
  const item = Object.values(fix.items)[0]!;
  if (done) return <Fixed fix={fix} />;
  return (
    <SessionPlayer
      exercises={fix.exercises}
      words={{}}
      seed={fix.session_id}
      grade={grade}
      badges={{
        [fix.exercises[0]!.id]: {
          label: plan.fromRanked(item.opponent ?? null),
          color: colors.primarySoft,
        },
      }}
      maxRetries={TRIES}
      retryPraise={plan.nowYes}
      onClose={close}
      onFinished={(state) => {
        onOpen();
        markFixed();
        trackCoach('ranked_fix_completed', {
          first_try: state.attempts.some((a) => a.firstTry && a.correct),
        });
        setDone(true);
        if (userId) {
          // Se guarda en segundo plano, con reintentos: sin conexión también queda.
          void finishCoachSession(userId, coachFinishInput(fix.session_id, state.attempts)).then(
            () => invalidateLearningProgress(qc),
          );
        }
      }}
    />
  );
}

/** «Arreglada»: la vieja tachada, la nueva en verde y qué pasa mañana. */
function Fixed({ fix }: { fix: BattleFix }) {
  const t = useStrings(coachMomentsStrings);
  const item = Object.values(fix.items)[0]!;
  const sentence = (item.expected ?? '').trim().includes(' ');
  useOnceCheer();
  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.content}
      footer={
        <>
          <Button
            label={t.seeWeek}
            size="lg"
            onPress={() => {
              router.dismissTo('/practice');
            }}
          />
          <Button label={t.notNow} variant="ghost" onPress={close} />
        </>
      }
    >
      <View style={styles.seal}>
        <Check color={colors.background} size={40} strokeWidth={4} />
      </View>
      <Text variant="title" color="success" align="center" accessibilityRole="header">
        {t.fixed}
      </Text>
      <Animated.View entering={calmEnter(120)} style={styles.stretch}>
        <BrandCard highlight glow contentStyle={styles.card}>
          {item.given ? (
            <Text color="textMuted" align="center" style={styles.old}>
              {item.given}
            </Text>
          ) : null}
          <NewPhrase
            phrase={{
              given: item.given ?? null,
              text: sentence ? item.expected! : (item.prompt ?? item.expected ?? ''),
              meaning: sentence ? null : (item.expected ?? null),
            }}
          />
        </BrandCard>
      </Animated.View>
      <Text color="text" align="center">
        {t.fixedNext}
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg },
  stretch: { alignSelf: 'stretch' },
  card: { gap: spacing.md, paddingVertical: spacing.xl },
  old: { textDecorationLine: 'line-through' },
  seal: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.success,
  },
});
