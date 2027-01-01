import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import type { PolyProductId } from '@shared/polyPacks';

import { Text } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { useInterfaceLanguage, useStrings } from '@/i18n';

import type { PolyPackOffer } from '../buyPolys';
import { buyPolysStrings } from '../buyPolysStrings';
import { formatPolys } from './formatPolys';
import type { StoreSizes } from './layout';
import { forSale } from './packs';
import { C, PACK_ART } from './theme';

/** Los packs: tres arriba y dos abajo. Tocar uno lo elige; se compra con el botón. */
export function PackGrid({
  packs,
  loading,
  selected,
  tags,
  locked,
  sizes,
  onSelect,
}: {
  packs: readonly PolyPackOffer[];
  /** Los precios están en camino: su lugar queda reservado. */
  loading: boolean;
  selected: PolyProductId;
  tags: Partial<Record<PolyProductId, string>>;
  /** Pagando: no se cambia de pack. */
  locked: boolean;
  sizes: StoreSizes;
  onSelect: (pack: PolyPackOffer) => void;
}) {
  const t = useStrings(buyPolysStrings);
  const long = packs.some((p) => (p.priceString?.length ?? 0) > 10);
  const row = (items: readonly PolyPackOffer[], wide: boolean) => (
    <View style={[styles.row, { gap: sizes.gapX }]}>
      {items.map((pack) => (
        <PackCard
          key={pack.productId}
          pack={pack}
          wide={wide}
          long={long}
          loading={loading}
          checked={pack.productId === selected && (loading || forSale(pack))}
          tag={loading || forSale(pack) ? (tags[pack.productId] ?? null) : null}
          locked={locked}
          sizes={sizes}
          onPress={() => onSelect(pack)}
        />
      ))}
    </View>
  );
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={t.title}
      style={[styles.grid, { gap: sizes.gapY, paddingTop: sizes.packsTop }]}
    >
      {row(packs.slice(0, 3), false)}
      {row(packs.slice(3), true)}
    </View>
  );
}

function PackCard({
  pack,
  wide,
  long,
  loading,
  checked,
  tag,
  locked,
  sizes,
  onPress,
}: {
  pack: PolyPackOffer;
  wide: boolean;
  long: boolean;
  loading: boolean;
  checked: boolean;
  tag: string | null;
  locked: boolean;
  sizes: StoreSizes;
  onPress: () => void;
}) {
  const t = useStrings(buyPolysStrings);
  const language = useInterfaceLanguage();
  const reduced = useReducedMotion();
  const off = !loading && !forSale(pack);
  const polys = formatPolys(pack.polys, language);
  const extra = pack.bonusPct ? t.bonus(pack.bonusPct) : '';
  const price = pack.priceString ?? (loading ? t.loadingPrice : t.unavailablePrice);
  const size = wide ? sizes.low : sizes.high;

  // Salta al quedar elegido, no al abrir la pantalla.
  const hop = useSharedValue(0);
  const was = useRef(checked);
  useEffect(() => {
    if (checked && !was.current && !reduced) {
      hop.value = withSequence(
        withTiming(1, { duration: 175, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration: 325, easing: Easing.bezier(0.2, 1.4, 0.4, 1) }),
      );
    }
    was.current = checked;
  }, [checked, reduced, hop]);
  const hopStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -9 * hop.value }, { scale: 1 + 0.14 * hop.value }],
  }));

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked, disabled: off || locked }}
      aria-checked={checked}
      accessibilityLabel={[t.polys(polys), price, extra, tag].filter(Boolean).join(', ')}
      disabled={off || locked}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          minHeight: size.height,
          borderRadius: sizes.radius,
          paddingBottom: size.bottom,
        },
        wide && styles.wide,
        checked && styles.checked,
        off && styles.off,
        pressed && styles.pressed,
      ]}
      testID={`pack-${pack.polys}`}
    >
      <LinearGradient
        colors={checked ? ['#8B4DFF', '#5320BD'] : ['#2A1A63', '#1A1045']}
        style={[StyleSheet.absoluteFill, { borderRadius: sizes.radius - 2 }]}
      />
      <Animated.View
        style={[wide ? { flex: long ? 0.7 : 1 } : { marginBottom: size.artGap }, hopStyle]}
      >
        <AppImage
          source={PACK_ART[pack.productId]}
          style={{ width: '100%', height: size.art }}
          resizeMode="contain"
        />
      </Animated.View>
      <View style={wide && { flex: long ? 1.3 : 1.02 }}>
        <Text
          style={[
            styles.polys,
            !wide && styles.centered,
            { fontSize: size.polys, lineHeight: size.polysLine },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {polys}
        </Text>
        <Text
          style={[
            styles.extra,
            !wide && styles.centered,
            { lineHeight: sizes.extraLine, minHeight: sizes.extraLine },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {extra}
        </Text>
        {loading && !forSale(pack) ? (
          <View style={{ minHeight: sizes.priceLine, justifyContent: 'center' }}>
            <View style={[styles.reserved, !wide && styles.middle]} />
          </View>
        ) : (
          <Text
            style={[
              styles.price,
              !wide && styles.centered,
              {
                fontSize: off || (long && wide) ? 13 : long ? 14 : sizes.price,
                lineHeight: sizes.priceLine,
              },
              checked && styles.priceOn,
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.6}
          >
            {price}
          </Text>
        )}
      </View>
      {tag ? (
        <View style={[styles.tagRow, wide && styles.tagLeft]} pointerEvents="none">
          <View style={styles.tag}>
            <Text style={styles.tagText} numberOfLines={1} adjustsFontSizeToFit>
              {tag}
            </Text>
          </View>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  grid: { paddingHorizontal: 14 },
  row: { flexDirection: 'row' },
  card: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 5,
    borderWidth: 2,
    borderColor: '#4A3391',
  },
  wide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 4,
    paddingRight: 9,
  },
  checked: { borderColor: C.goldEdge, boxShadow: '0 0 22px rgba(255,201,74,0.28)' },
  off: { opacity: 0.45 },
  pressed: { transform: [{ scale: 0.97 }] },
  centered: { textAlign: 'center' },
  middle: { alignSelf: 'center' },
  polys: {
    fontWeight: '900',
    letterSpacing: -0.4,
    color: C.white,
    fontVariant: ['tabular-nums'],
  },
  extra: { fontSize: 13, fontWeight: '800', color: C.gold },
  price: { fontWeight: '700', color: C.soft },
  priceOn: { color: C.white },
  reserved: {
    width: 62,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(217,204,255,0.22)',
  },
  tagRow: { position: 'absolute', top: -13, left: -6, right: -6, alignItems: 'center' },
  tagLeft: { left: 10, right: 0, alignItems: 'flex-start' },
  tag: {
    maxWidth: '100%',
    minHeight: 22,
    justifyContent: 'center',
    borderRadius: 99,
    paddingHorizontal: 10,
    backgroundColor: C.gold,
  },
  tagText: { fontSize: 13, lineHeight: 18, fontWeight: '900', color: '#3A1D00' },
});
