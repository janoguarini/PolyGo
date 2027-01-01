import type { ImageSourcePropType } from 'react-native';

import { cosmeticById } from '@shared/cosmetics';

import { AppImage } from '@/design-system/components/AppImage';
import { BADGE_IMAGES } from '@/features/cosmetics/assets';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { cosmeticStrings } from '@/features/cosmetics/strings';
import { DressedAvatar, Figure } from '@/features/polys/store/Figure';
import { formatPolys } from '@/features/polys/store/formatPolys';
import { COIN, PACK_ART } from '@/features/polys/store/theme';
import { STAR_CHEST_ART } from '@/features/starChests/art';
import { useInterfaceLanguage, useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';

import type { InvitePrize } from '../prizes';
import { referralStrings } from '../strings';

const PLUS_FOX = require('../../../../assets/plus/plus-fox.webp') as number;

const itemOf = (prize: InvitePrize, kind: 'skin' | 'frame') =>
  prize.items.map((id) => cosmeticById(id)).find((i) => i?.kind === kind);

/** La imagen de un premio sin skin: el zorro de Plus, los Polys o su insignia. */
const plainArt = (prize: InvitePrize): ImageSourcePropType =>
  prize.plusDays > 0
    ? PLUS_FOX
    : prize.polys > 0 || !prize.badge
      ? PACK_ART.polygo_polys_200
      : BADGE_IMAGES[prize.badge];

/** El premio, grande. Con marco, el avatar se achica para que el marco entre. */
export function PrizeArt({ prize, size }: { prize: InvitePrize; size: number }) {
  const skin = itemOf(prize, 'skin');
  const frame = itemOf(prize, 'frame');
  return (
    <Figure size={size} name={String(prize.at)}>
      {skin ? (
        <DressedAvatar
          size={frame ? size * 0.7 : size}
          outfit={{ avatarId: skin.id, photoUrl: null, frameId: frame?.id ?? null, rating: null }}
        />
      ) : (
        <AppImage
          source={plainArt(prize)}
          style={{ width: size * 1.5, height: size }}
          resizeMode="contain"
          accessible={false}
        />
      )}
    </Figure>
  );
}

/** El premio en su círculo del camino; por abrir, el cofre. */
export function PrizeIcon({
  prize,
  chest,
  icon,
  skin: skinSize,
}: {
  prize: InvitePrize;
  chest: boolean;
  icon: number;
  skin: number;
}) {
  const skin = itemOf(prize, 'skin');
  if (skin && !chest) return <FramedAvatar avatarId={skin.id} size={skinSize} />;
  return (
    <AppImage
      source={chest ? STAR_CHEST_ART.closed : plainArt(prize)}
      style={{ width: icon, height: icon }}
      resizeMode="contain"
      accessible={false}
    />
  );
}

export interface PrizeExtra {
  image: ImageSourcePropType | null;
  label: string;
}

/** Cómo se llama un premio y qué más trae: lo principal es la skin, los días de Plus o los Polys. */
export function usePrizeTexts() {
  const s = useStrings(inviteFriendsStrings);
  const r = useStrings(referralStrings);
  const cosmetics = useStrings(cosmeticStrings);
  const language = useInterfaceLanguage();
  return (prize: InvitePrize): { title: string; extras: PrizeExtra[]; all: string } => {
    const skin = itemOf(prize, 'skin');
    const polys = s.prizePolys(formatPolys(prize.polys, language));
    const parts: (PrizeExtra & { full?: string })[] = [
      ...(skin ? [{ image: null, label: cosmetics.name(skin) }] : []),
      ...(itemOf(prize, 'frame') ? [{ image: null, label: s.frame }] : []),
      ...(prize.plusDays > 0 ? [{ image: null, label: s.prizePlus(prize.plusDays) }] : []),
      ...(prize.polys > 0 ? [{ image: COIN, label: polys }] : []),
    ];
    const [main, ...extras] = parts;
    if (prize.badge) {
      const { name } = r.badges[prize.badge];
      const full = s.badge(name);
      // Con tres, la insignia va sólo con su nombre: la imagen ya dice qué es.
      extras.push({
        image: BADGE_IMAGES[prize.badge],
        label: extras.length > 1 ? name : full,
        full,
      });
    }
    const title = main?.label ?? polys;
    return { title, extras, all: [title, ...extras.map((e) => e.full ?? e.label)].join(', ') };
  };
}
