import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { nextStartLevel } from '@shared/profile';

import { EmptyState, ErrorState, LoadingState, Screen } from '@/design-system';
import { useCurriculum, useStudyCourse } from '@/features/learning/hooks';
import { uuid } from '@/features/learning/random';
import { SessionLanguageProvider } from '@/features/learning/SessionLanguageProvider';
import { useEnergy } from '@/features/plus/api';
import { NoEnergyState } from '@/features/plus/components/NoEnergyState';
import { goToLearn } from '@/features/placement/navigation';
import { SkipLevelTest } from '@/features/skip-level/components/SkipLevelTest';
import { usePaySkipAttempt, useSkipLevel, useSkipQuestions } from '@/features/skip-level/hooks';
import { skipLevelStrings } from '@/features/skip-level/strings';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';

/**
 * Prueba para saltar de nivel: se abre desde el final del camino («¿Ya sabes A1?»). `level` es el nivel
 * que se rinde; aprobarla permite pasar al siguiente. Cada intento
 * gasta energía al empezar, como una lección. El nivel no cambia hasta tocar «Pasar a A2».
 */
export default function SkipLevelScreen() {
  const t = useStrings(skipLevelStrings);
  const { level } = useLocalSearchParams<{ level: string }>();
  const course = useStudyCourse();
  const curriculum = useCurriculum();
  const all = curriculum.data?.units;
  const next = nextStartLevel(level)?.id;
  const available = Boolean(next && all?.some((u) => u.level === next));
  // `id` identifica el cobro del intento; `started`, si ya se cobró.
  const [attempt, setAttempt] = useState(() => ({ n: 0, id: uuid(), started: false }));
  const energy = useEnergy();
  const pay = usePaySkipAttempt();
  const questions = useSkipQuestions(
    course?.code,
    available ? all?.filter((u) => u.level === level) : undefined,
    attempt.n,
  );
  const skip = useSkipLevel();

  if (curriculum.isError && !all) {
    return <ErrorState onRetry={() => void curriculum.refetch()} />;
  }
  if (!all || !course) return <LoadingState label={t.loading} />;
  if (questions.isError) return <ErrorState onRetry={() => void questions.refetch()} />;
  if (!available || !next || questions.data?.length === 0) {
    return (
      <Screen edges={['top', 'bottom']}>
        <EmptyState
          title={t.unavailable}
          message=""
          actionLabel={t.back}
          onAction={() => router.back()}
        />
      </Screen>
    );
  }
  // Sólo antes de empezar: el intento que se está cobrando o ya se cobró sigue aunque haya gastado la
  // última energía.
  const charging = attempt.started || pay.isPending || pay.isSuccess;
  if (!charging && energy.view && !energy.view.canStartLesson) {
    return <NoEnergyState view={energy.view} source="skip_level" />;
  }
  if (!questions.data) return <LoadingState label={t.loading} />;

  const props = { course: course.code, level };
  return (
    <SessionLanguageProvider>
      <SkipLevelTest
        key={attempt.n}
        level={level}
        next={next}
        questions={questions.data}
        started={attempt.started}
        starting={pay.isPending}
        startFailed={pay.isError}
        saving={skip.isPending}
        saveFailed={skip.isError}
        onStart={() => {
          if (pay.isPending) return;
          pay.mutate(attempt.id, {
            onSuccess: () => {
              track('skip_level_started', props);
              setAttempt((a) => ({ ...a, started: true }));
            },
          });
        }}
        onFinish={(passed, correct) => track('skip_level_finished', { ...props, passed, correct })}
        onRetry={() => {
          pay.reset();
          setAttempt((a) => ({ n: a.n + 1, id: uuid(), started: false }));
        }}
        onExit={() => router.back()}
        onSkip={() => {
          if (skip.isPending) return;
          skip.mutate(
            { courseCode: course.code, level: next },
            {
              onSuccess: () => {
                track('skip_level_accepted', props);
                goToLearn();
              },
            },
          );
        }}
      />
    </SessionLanguageProvider>
  );
}
