import { StyleSheet, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import type { CosmeticItem } from '@shared/cosmetics';

import { calmEnter, Text } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { cosmeticStrings } from '@/features/cosmetics/strings';
import { useInterfaceLanguage, useStrings } from '@/i18n';

import { buyPolysStrings } from '../buyPolysStrings';
import { Accent } from './Accent';
import { DressedAvatar, Figure, type Outfit } from './Figure';
import { formatPolys } from './formatPolys';
import type { StoreSizes } from './layout';
import { C, COIN } from './theme';

/** Cómo queda vestido con el look: con un avatar nuevo, sólo lo del look; si no, lo suyo más el look. */
export function dressedWith(look: readonly CosmeticItem[], mine: Outfit): Outfit {
  const id = (kind: CosmeticItem['kind']) => look.find((i) => i.kind === kind)?.id ?? null;
  const skin = id('skin');
  return {
    avatarId: skin ?? mine.avatarId,
    photoUrl: skin ? null : mine.photoUrl,
    frameId: id('frame') ?? (skin ? null : mine.frameId),
    backgroundId: id('background'),
    rating: mine.rating,
  };
}

/** Poly con lo que alcanza con el pack elegido, y debajo sus nombres y precios. */
export function LookShowcase({
  polys,
  look,
  mine,
  sizes,
}: {
  polys: number;
  look: readonly CosmeticItem[];
  /** null mientras carga: su lugar queda reservado. */
  mine: Outfit | null;
  sizes: StoreSizes;
}) {
  const t = useStrings(buyPolysStrings);
  const cosmetics = useStrings(cosmeticStrings);
  const language = useInterfaceLanguage();
  const reduced = useReducedMotion();
  const amount = formatPolys(polys, language);
  const name = look.map((i) => i.id).join('+') || 'mine';
  return (
    <>
      <View style={[styles.stage, { minHeight: sizes.figure }]}>
        {mine ? (
          <Figure size={sizes.figure} name={name}>
            <DressedAvatar size={sizes.figure} outfit={dressedWith(look, mine)} />
          </Figure>
        ) : null}
      </View>
      {look.length || !mine ? (
        <Accent text={t.reach(amount)} accent={amount} style={styles.say} />
      ) : (
        <Text style={styles.say}>{t.sums}</Text>
      )}
      <View style={[styles.chips, { marginTop: sizes.chipTop }]}>
        {look.map((item, i) => (
          <Animated.View
            key={`${polys}-${item.id}`}
            entering={reduced ? undefined : calmEnter(70 * i)}
            style={styles.chip}
            accessible
            accessibilityLabel={`${cosmetics.name(item)}, ${t.polys(formatPolys(item.price!, language))}`}
          >
            <Text style={styles.chipName} numberOfLines={1} adjustsFontSizeToFit>
              {cosmetics.name(item)}
            </Text>
            <View style={styles.chipPrice}>
              <AppImage source={COIN} style={styles.coin} resizeMode="contain" />
              <Text style={styles.chipPolys}>{formatPolys(item.price!, language)}</Text>
            </View>
          </Animated.View>
        ))}
      </View>
    </>
  );
}

const shadow = {
  textShadowColor: 'rgba(0,0,0,0.8)',
  textShadowRadius: 8,
  textShadowOffset: { width: 0, height: 1 },
};
const styles = StyleSheet.create({
  stage: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  say: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '700',
    color: C.white,
    textAlign: 'center',
    ...shadow,
  },
  chips: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'stretch',
    gap: 6,
    minHeight: 47,
  },
  chip: {
    flexShrink: 1,
    flexBasis: 118,
    alignItems: 'center',
    paddingTop: 5,
    paddingBottom: 6,
    paddingHorizontal: 6,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'rgba(164,125,255,0.45)',
    backgroundColor: 'rgba(29,17,70,0.9)',
  },
  chipName: { fontSize: 14, lineHeight: 17, fontWeight: '700', color: C.white },
  chipPrice: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  coin: { width: 14, height: 14 },
  chipPolys: {
    fontSize: 14,
    lineHeight: 17,
    fontWeight: '900',
    color: C.gold,
    fontVariant: ['tabular-nums'],
  },
});
