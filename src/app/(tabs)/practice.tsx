import { LoadingState } from '@/design-system';
import { useCoachHome } from '@/features/coach/plan/api';
import { CoachTab } from '@/features/coach/plan/CoachTab';
import { ReviewTab } from '@/features/learning/ReviewTab';

/**
 * La pestaña Coach (antes, Repaso; la ruta es la misma para no romper widgets, avisos ni enlaces). Con el
 * interruptor del servidor apagado, o si no se puede saber, queda la de siempre.
 */
export default function PracticeScreen() {
  const home = useCoachHome();
  if (home.isPending) return <LoadingState />;
  return home.data?.enabled ? (
    <CoachTab
      home={home.data}
      refreshing={home.isRefetching}
      onRefresh={() => void home.refetch()}
    />
  ) : (
    <ReviewTab />
  );
}
