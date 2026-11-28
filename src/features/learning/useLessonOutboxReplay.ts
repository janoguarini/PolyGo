import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { useAuth } from '@/features/auth/AuthProvider';

import { invalidateLearningProgress } from './invalidate';
import { lessonOutbox } from './lessonOutbox';

/**
 * Reenvía las lecciones que quedaron sin guardar (lessonOutbox) al abrir la app y cada vez que vuelve
 * a primer plano. Si alguna se guardó, refresca progreso, racha y logros.
 */
export function useLessonOutboxReplay(): void {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;

  useEffect(() => {
    if (!userId) return;
    const run = () => {
      void lessonOutbox
        .replay(userId)
        .then((sent) => {
          if (sent === 0) return;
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
