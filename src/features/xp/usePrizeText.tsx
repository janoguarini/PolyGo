import { Crown, Medal, Zap } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { cosmeticById } from '@shared/cosmetics';

import { PolyCoin, colors, radii } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { ProfileBackdrop } from '@/features/cosmetics/ProfileBackdrop';
import { cosmeticStrings } from '@/features/cosmetics/strings';
import { useStrings } from '@/i18n';

import type { Prize } from './levelRewards';
import { levelStage } from './levelStage';
import { roadStrings } from './roadStrings';
import { xpStrings } from './strings';

/** Nombre de cada premio en el idioma de la interfaz. */
export function usePrizeText(): (prize: Prize) => string {
  const r = useStrings(roadStrings);
  const x = useStrings(xpStrings);
  const c = useStrings(cosmeticStrings);
  return (prize) => {
    switch (prize.kind) {
      case 'badge':
        return r.badge(r.emblems[prize.level] ?? '');
      case 'title':
        return r.title(x.title(prize.title));
      case 'item': {
        const item = cosmeticById(prize.id);
        if (!item) return prize.id;
        return item.kind === 'frame' ? r.frame(c.name(item)) : r.background(c.name(item));
      }
      case 'energy':
        return r.energy;
      case 'polys':
        return r.polys(prize.amount);
    }
  };
}

export function PrizeIcon({
  prize,
  size = 24,
  avatarId,
}: {
  prize: Prize;
  size?: number;
  /** Con el avatar propio, el marco se ve puesto en él. */
  avatarId?: string | null;
}) {
  switch (prize.kind) {
    case 'badge':
      return (
        <AppImage
          source={levelStage(prize.level).gem}
          style={{ width: size, height: size }}
          resizeMode="contain"
        />
      );
    case 'title':
      return <Crown color={colors.gold} fill={colors.gold} size={size} />;
    case 'item':
      if (prize.id.startsWith('bg_')) {
        return (
          <ProfileBackdrop
            backgroundId={prize.id}
            style={[styles.background, { width: size * 2.6, height: size * 1.6 }]}
          >
            <View />
          </ProfileBackdrop>
        );
      }
      return avatarId ? (
        <FramedAvatar avatarId={avatarId} size={Math.round(size * 1.3)} frameId={prize.id} />
      ) : (
        <Medal color={colors.primarySoft} size={size} />
      );
    case 'energy':
      return <Zap color={colors.info} fill={colors.info} size={size} />;
    case 'polys':
      return <PolyCoin size={size} />;
  }
}

const styles = StyleSheet.create({ background: { padding: 0, borderRadius: radii.sm } });
