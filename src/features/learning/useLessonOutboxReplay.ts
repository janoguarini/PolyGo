import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { useAuth } from '@/features/auth/AuthProvider';
import { coachOutbox, sendCoachFinish } from '@/features/coach/coachFinish';

import { invalidateLearningProgress } from './invalidate';
import { lessonOutbox } from './lessonOutbox';

/**
 * Reenvía las lecciones (lessonOutbox) y las sesiones del Coach (coachOutbox) sin guardar al abrir la app y cada vez que vuelve
 * a primer plano. Si alguna se guardó, refresca progreso, racha y logros.
 */
export function useLessonOutboxReplay(): void {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;

  useEffect(() => {
    if (!userId) return;
    const run = () => {
      void Promise.all([lessonOutbox.replay(userId), coachOutbox.replay(userId, sendCoachFinish)])
        .then(([lessons, coach]) => {
          if (lessons + coach === 0) return;
          void invalidateLearningProgress(qc);
          void qc.invalidateQueries({ queryKey: ['profile', 'achievements'] });
          void qc.invalidateQueries({ queryKey: ['profile', 'player'] });
        })
        .catch(() => {});
    };
    run();
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') run();
    });
    return () => sub.remove();
  }, [userId, qc]);
}
