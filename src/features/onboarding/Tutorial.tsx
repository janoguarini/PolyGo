import { router } from 'expo-router';
import { useEffect, useState } from 'react';

import { languageConfig } from '@shared/languages';

import { EXPERIMENTS, useExperiment } from '@/features/experiments';
import { useStudyCourse } from '@/features/learning/hooks';
import { useMyProfile } from '@/features/profile/hooks';
import { mayAskForPush } from '@/features/push/ask';
import { SignupPushScreen } from '@/features/push/components/SignupPushScreen';
import { remindersSupported } from '@/features/reminders/notifications';
import { track } from '@/lib/analytics';

import { AppTour } from './AppTour';
import { useFinishTour, useNextLessonId } from './tour';
import { TrialMatchScreen } from './trial/TrialMatchScreen';

/**
 * Tutorial de las cuentas nuevas: una partida de prueba contra un bot (se puede saltar), en la prueba
 * «permiso-al-registro» la hora de los avisos, y un cartel que muestra el camino de lecciones. Al cerrarlo llegan las 100 Polys de bienvenida, haya ganado, perdido o
 * saltado la partida.
 */
export function Tutorial({ userId }: { userId: string | undefined }) {
  const finish = useFinishTour(userId);
  const lessonId = useNextLessonId();
  const target = useStudyCourse()?.target;
  // «Rehacer» desde Configuración: las Polys ya se cobraron, no se prometen otra vez.
  const firstTime = !useMyProfile().data?.profile.tutorial_completed_at;
  const [played, setPlayed] = useState<boolean | null>(null);

  // La hora para defender la racha: sólo la primera vez y a quien todavía no dio el permiso.
  const [mayAsk, setMayAsk] = useState<boolean | null>(
    firstTime && remindersSupported ? null : false,
  );
  const [asked, setAsked] = useState(false);
  useEffect(() => {
    if (mayAsk === null) void mayAskForPush('signup').then(setMayAsk);
  }, [mayAsk]);
  const askHour = useExperiment(EXPERIMENTS.signupPermission, mayAsk).variant === 'test';

  if (played === null) return <TrialMatchScreen gift={firstTime} onDone={setPlayed} />;
  if (askHour && !asked) return <SignupPushScreen onDone={() => setAsked(true)} />;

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
      ranked={target !== undefined && languageConfig(target).ranked}
    />
  );
}
