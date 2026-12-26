import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

import { courseByCode, type CourseDef } from '@shared/courses';
import type { PlacementBank, PlacementResult } from '@shared/placement';

import { EmptyState, Screen } from '@/design-system';
import type { SaveStatus } from '@/features/placement/components/PlacementResultView';
import { PlacementTest } from '@/features/placement/components/PlacementTest';
import { goToLearn } from '@/features/placement/navigation';
import { placementBankFor } from '@/features/placement/session';
import { PlacementUnsupportedError, useStartCourse } from '@/features/placement/startCourse';
import { placementStrings } from '@/features/placement/strings';
import { useStrings } from '@/i18n';

/**
 * Test de nivel de un curso nuevo (Fase 4, docs/PLACEMENT_TEST.md). Todo vive en memoria hasta
 * «Comenzar curso»: salir no guarda nada y un error al guardar deja el resultado para reintentar.
 */
export default function PlacementScreen() {
  const t = useStrings(placementStrings);
  const { code } = useLocalSearchParams<{ code: string }>();
  const course = courseByCode(code);
  const bank = course ? placementBankFor(course) : null;

  if (!course || !bank) {
    return (
      <Screen edges={['top', 'bottom']}>
        <EmptyState
          title={t.noTestTitle}
          message={t.noTestMessage}
          actionLabel={t.exitConfirm}
          onAction={() => router.back()}
        />
      </Screen>
    );
  }
  return <NewCourseTest course={course} bank={bank} />;
}

function NewCourseTest({ course, bank }: { course: CourseDef; bank: PlacementBank }) {
  const t = useStrings(placementStrings);
  const [status, setStatus] = useState<SaveStatus>('idle');
  const start = useStartCourse();

  // Nivel elegido en el último intento de guardar (el reintento repite la misma elección).
  const [chosen, setChosen] = useState<string | null>(null);
  const save = (result: PlacementResult, startLevel: string) => {
    if (start.isPending) return;
    setChosen(startLevel);
    setStatus('saving');
    start.mutate(
      {
        course,
        startLevel,
        placement: {
          level: result.level,
          correct: result.correct,
          total: result.answered,
          version: result.version,
        },
      },
      {
        onSuccess: (outcome) => {
          setStatus('idle');
          if (!outcome.created) {
            Alert.alert(t.alreadyTitle, t.alreadyMessage(outcome.startLevel), [
              { text: t.ok, onPress: goToLearn },
            ]);
            return;
          }
          goToLearn();
        },
        onError: (error) =>
          setStatus(error instanceof PlacementUnsupportedError ? 'unsupported' : 'error'),
      },
    );
  };

  // Sin la migración del test sólo se puede empezar desde A1 sin guardar el resultado.
  const startFromA1 = (result: PlacementResult) => {
    if (status !== 'unsupported') {
      save(result, bank.levels[0]!.level);
      return;
    }
    setStatus('saving');
    start.mutate(
      { course, startLevel: bank.levels[0]!.level, placement: null },
      { onSuccess: goToLearn, onError: () => setStatus('unsupported') },
    );
  };

  return (
    <PlacementTest
      course={course}
      bank={bank}
      status={status}
      onExit={() => router.back()}
      onStart={(result) => save(result, status === 'error' && chosen ? chosen : result.level)}
      onStartFromA1={startFromA1}
      onRetake={() => {
        setStatus('idle');
        setChosen(null);
      }}
    />
  );
}
