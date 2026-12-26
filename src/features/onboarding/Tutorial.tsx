import { router } from 'expo-router';
import { useState } from 'react';

import { useMyProfile } from '@/features/profile/hooks';
import { track } from '@/lib/analytics';

import { AppTour } from './AppTour';
import { useFinishTour, useNextLessonId } from './tour';
import { TrialMatchScreen } from './trial/TrialMatchScreen';

/**
 * Tutorial de las cuentas nuevas: una partida de prueba contra un bot (se puede saltar) y un cartel que
 * muestra el camino de lecciones. Al cerrarlo llegan las 100 Polys de bienvenida, haya ganado, perdido o
 * saltado la partida.
 */
export function Tutorial({ userId }: { userId: string | undefined }) {
  const finish = useFinishTour(userId);
  const lessonId = useNextLessonId();
  // «Rehacer» desde Configuración: las Polys ya se cobraron, no se prometen otra vez.
  const firstTime = !useMyProfile().data?.profile.tutorial_completed_at;
  const [played, setPlayed] = useState<boolean | null>(null);

  if (played === null) return <TrialMatchScreen gift={firstTime} onDone={setPlayed} />;

  const choose = (next: 'lesson' | 'ranked' | 'exit') => {
    track('tutorial_next_chosen', { next, played_trial: played });
    finish.mutate(played);
    if (next === 'ranked') router.navigate('/ranked');
    else if (next === 'lesson' && lessonId)
      router.push({ pathname: '/lesson/[id]', params: { id: lessonId } });
  };
  return (
    <AppTour
      onLesson={() => choose('lesson')}
      onRanked={() => choose('ranked')}
      onExit={() => choose('exit')}
    />
  );
}
