import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';

import { LoadingState } from '@/design-system';
import { useCoachHome } from '@/features/coach/plan/api';
import { CoachTab } from '@/features/coach/plan/CoachTab';
import { SimulationFrame } from '@/features/coach/plan/SimulationFrame';
import { UpdatedNotice } from '@/features/coach/plan/UpdatedNotice';
import { ReviewTab } from '@/features/learning/ReviewTab';
import { track } from '@/lib/analytics';

/**
 * La pestaña Coach (antes, Repaso; la ruta es la misma para no romper widgets, avisos ni enlaces). Con el
 * interruptor del servidor apagado, o si no se puede saber, queda la de siempre.
 */
export default function PracticeScreen() {
  const home = useCoachHome();
  const { from } = useLocalSearchParams<{ from?: string }>();
  useEffect(() => {
    if (from !== 'widget') return;
    track('widget_link_opened', { widget: 'word' });
    // La pestaña sigue montada: sin esto, el próximo toque en el widget no se contaría.
    router.setParams({ from: undefined });
  }, [from]);
  // isLoading y no isPending: sin red la consulta queda en pausa, y va la pestaña de siempre.
  if (home.isLoading) return <LoadingState />;
  return home.data?.enabled ? (
    <SimulationFrame>
      <CoachTab
        home={home.data}
        refreshing={home.isRefetching}
        onRefresh={() => void home.refetch()}
      />
      <UpdatedNotice />
    </SimulationFrame>
  ) : (
    <ReviewTab />
  );
}
