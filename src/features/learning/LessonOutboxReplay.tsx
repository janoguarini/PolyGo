import { onlineManager, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { useAuth } from '@/features/auth/AuthProvider';
import { coachOutbox, sendCoachFinish } from '@/features/coach/coachFinish';
import { useEnergy } from '@/features/plus/api';
import { useUnconfirmed } from '@/features/plus/unconfirmed';

import { invalidateLearningProgress } from './invalidate';
import { resendLessons } from './lessonSaves';

/**
 * Reenvía las lecciones (lessonOutbox) y las sesiones del Coach (coachOutbox) sin guardar al abrir la app,
 * al volver a primer plano y al volver la conexión. Una lección que quedó por falta de energía sale además
 * apenas el servidor tiene con qué cobrarla: video, regalo, recarga o Plus. No dibuja nada.
 */
export function LessonOutboxReplay() {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;

  useEffect(() => {
    if (!userId) return;
    const run = () => {
      void resendLessons(qc, userId).catch(() => {});
      void coachOutbox
        .replay(userId, sendCoachFinish)
        .then((sent) => {
          if (sent === 0) return;
          void invalidateLearningProgress(qc);
          void qc.invalidateQueries({ queryKey: ['profile', 'achievements'] });
          void qc.invalidateQueries({ queryKey: ['profile', 'player'] });
        })
        .catch(() => {});
    };
    run();
    const app = AppState.addEventListener('change', (state) => {
      if (state === 'active') run();
    });
    const offOnline = onlineManager.subscribe((online) => {
      if (online) run();
    });
    return () => {
      app.remove();
      offOnline();
    };
  }, [userId, qc]);

  // Cuándo fue el último «sin energía»: sólo una lectura pedida después dice si ahora alcanza.
  const refusedAt = useUnconfirmed((all) =>
    Math.max(
      0,
      ...all.filter((e) => e.userId === userId && e.state === 'no_energy').map((e) => e.at),
    ),
  );
  const { server } = useEnergy();
  const askedAt = server?.askedAt ?? 0;
  const canPay = refusedAt > 0 && askedAt > refusedAt && Boolean(server?.view.canStartLesson);
  useEffect(() => {
    if (canPay && userId) void resendLessons(qc, userId).catch(() => {});
  }, [canPay, askedAt, qc, userId]);

  return null;
}
