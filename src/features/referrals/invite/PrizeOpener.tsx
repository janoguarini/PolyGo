import * as Haptics from 'expo-haptics';
import { X } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  BackHandler,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/design-system';
import { GoldButton } from '@/features/polys/store/GoldButton';
import { Glow } from '@/features/polys/store/Scene';
import { C } from '@/features/polys/store/theme';
import { ChestArt, ChestScene } from '@/features/starChests/ChestScene';
import { starChestStrings } from '@/features/starChests/strings';
import { useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';
import { playSound } from '@/lib/sounds';

import type { InvitePrize } from '../prizes';
import type { InviteSizes } from './layout';
import { PrizeArt, usePrizeTexts } from './PrizeArt';
import { PrizeExtras } from './PrizeExtras';

/** Lo que se ve el cofre abierto antes de que aparezca el premio. */
const OPENING_MS = 420;

/**
 * El festejo de los premios ya entregados, de a uno y del más chico al más grande. Va adentro de la
 * pantalla, sin otra ventana: así «Invitar a otro» abre el menú del teléfono enseguida. Cerrarlo antes de
 * tocar el cofre lo deja por abrir.
 */
export function PrizeOpener({
  prizes,
  canInvite,
  sizes,
  moving,
  onOpened,
  onClose,
  onInvite,
}: {
  prizes: readonly InvitePrize[];
  /** Si queda algún premio por ganar. */
  canInvite: boolean;
  sizes: InviteSizes;
  moving: boolean;
  onOpened: (at: number) => void;
  onClose: () => void;
  onInvite: () => void;
}) {
  const s = useStrings(inviteFriendsStrings);
  const close = useStrings(starChestStrings).close;
  const texts = usePrizeTexts();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const calm = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'closed' | 'opening' | 'open'>('closed');
  const prize = prizes[index]!;
  const last = index === prizes.length - 1;
  const { title, extras, all } = texts(prize);
  const size = height < 700 ? 180 : 230;

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => sub.remove();
  }, [onClose]);

  /** Un toque de más no lo abre dos veces. */
  const busy = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const tap = () => {
    if (busy.current) return;
    busy.current = true;
    onOpened(prize.at);
    playSound('star3');
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setPhase('opening');
    timer.current = setTimeout(
      () => {
        setPhase('open');
        playSound('complete');
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        AccessibilityInfo.announceForAccessibility(all);
      },
      calm ? 0 : OPENING_MS,
    );
  };
  const next = () => {
    if (last) return onClose();
    busy.current = false;
    setIndex(index + 1);
    setPhase('closed');
  };

  return (
    <Animated.View
      entering={calm ? undefined : FadeIn.duration(250)}
      style={styles.root}
      accessibilityViewIsModal
      testID="prize-opener"
    >
      <ChestScene backdrop={<Glow name="win" center={0.4} seconds={40} moving={moving} />}>
        <ChestArt
          size={size}
          open={phase !== 'closed'}
          name={`${prize.at}-${phase}`}
          prize={phase === 'open' ? <PrizeArt prize={prize} size={size} /> : undefined}
          coins={phase === 'open'}
          label={s.tapChest}
          shaking={moving}
          onPress={tap}
        />
        <Text style={styles.title} accessibilityRole="header">
          {phase === 'open' ? title : s.friends(prize.at)}
        </Text>
        {phase === 'open' ? (
          <>
            <PrizeExtras extras={extras} sizes={sizes} />
            <View style={styles.actions}>
              <GoldButton label={s.great} sizes={sizes} moving={moving} onPress={next} />
              {last && canInvite ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={onInvite}
                  style={({ pressed }) => [styles.link, pressed && styles.pressed]}
                >
                  <Text style={styles.linkText}>{s.inviteAnother}</Text>
                </Pressable>
              ) : null}
            </View>
          </>
        ) : (
          <Text style={styles.hint}>{s.tapChest}</Text>
        )}
      </ChestScene>
      {phase === 'closed' ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={close}
          onPress={onClose}
          style={({ pressed }) => [
            styles.close,
            { top: insets.top + 4 },
            pressed && styles.pressed,
          ]}
        >
          <X color={C.white} size={24} />
        </Pressable>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { ...StyleSheet.absoluteFill, zIndex: 8, backgroundColor: C.night, overflow: 'hidden' },
  title: {
    fontSize: 31,
    lineHeight: 36,
    fontWeight: '900',
    letterSpacing: -0.9,
    color: C.white,
    textAlign: 'center',
  },
  hint: { fontSize: 17, lineHeight: 23, fontWeight: '600', color: '#EFE9FF', textAlign: 'center' },
  actions: { alignSelf: 'stretch', marginTop: 8 },
  link: { minHeight: 44, marginTop: 4, alignItems: 'center', justifyContent: 'center' },
  linkText: { fontSize: 16, lineHeight: 22, fontWeight: '700', color: C.soft },
  pressed: { opacity: 0.7 },
  close: {
    position: 'absolute',
    right: 14,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(12,8,32,0.5)',
  },
});
