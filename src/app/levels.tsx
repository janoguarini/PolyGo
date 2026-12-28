import { router } from 'expo-router';

import { LoadingState, Screen, ScreenHeader } from '@/design-system';
import { useXp } from '@/features/xp/api';
import { LevelRoad } from '@/features/xp/LevelRoad';
import { roadStrings } from '@/features/xp/roadStrings';
import { xpOrStart } from '@/features/xp/startingXp';
import { useStrings } from '@/i18n';

/** «Tu camino»: todos los niveles hasta el 100 y lo que da cada uno. */
export default function LevelsScreen() {
  const r = useStrings(roadStrings);
  const xp = xpOrStart(useXp().data);
  return (
    <Screen scroll={false} edges={['top', 'bottom']}>
      <ScreenHeader title={r.road} onBack={() => router.back()} />
      {xp ? <LevelRoad xp={xp} /> : <LoadingState />}
    </Screen>
  );
}
