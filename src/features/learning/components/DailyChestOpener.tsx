import { ChestOpener } from '@/features/starChests/ChestOpener';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';

import { useOpenDailyChest } from '../dailyChest';
import type { DailyLoop } from '../dailyLoop';
import { pathStrings } from '../strings';

/** Abrir el cofre del repaso diario. */
export function DailyChestOpener({ loop, onClose }: { loop: DailyLoop; onClose: () => void }) {
  const t = useStrings(pathStrings);
  return (
    <ChestOpener
      chests={[{ id: 0, title: t.dailyChestTitle }]}
      open={useOpenDailyChest(loop)}
      onOpened={({ polys, duplicate }) => {
        if (!duplicate) track('daily_loop_chest_opened', { course: loop.course, polys });
      }}
      onClose={onClose}
    />
  );
}
