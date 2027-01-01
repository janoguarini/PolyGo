import type { StarChest } from '@shared/starChests';

import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';

import { useOpenStarChest } from './api';
import { ChestOpener } from './ChestOpener';
import { starChestStrings } from './strings';

/** Abrir los cofres de estrellas que estén listos. */
export function StarChestOpener({
  chests,
  place,
  onOpened,
  onClose,
}: {
  /** En el orden en que se abren. */
  chests: readonly StarChest[];
  place: 'profile' | 'lesson';
  /** Cada vez que uno se abre. */
  onOpened?: () => void;
  onClose: () => void;
}) {
  const t = useStrings(starChestStrings);
  return (
    <ChestOpener
      chests={chests.map((c) => ({ id: c.stars, title: t.reached(c.stars) }))}
      open={useOpenStarChest()}
      onOpened={(result) => {
        onOpened?.();
        if (!result.duplicate)
          track('star_chest_opened', { chest: result.stars, polys: result.polys, place });
      }}
      onClose={onClose}
    />
  );
}
