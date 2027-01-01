import * as Haptics from 'expo-haptics';
import { StatusBar } from 'expo-status-bar';
import { ChevronLeft, Copy, UserSearch } from 'lucide-react-native';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AccessibilityInfo,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  Share,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, { FadeIn, FadeOut, useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { inviteLink } from '@shared/referrals';

import { Text } from '@/design-system';
import { BottomSheet } from '@/design-system/components/BottomSheet';
import { usePullOnlyRefresh } from '@/design-system/components/Screen';
import { GoldButton } from '@/features/polys/store/GoldButton';
import { useOnScreen } from '@/features/polys/store/motion';
import { Scene } from '@/features/polys/store/Scene';
import { C } from '@/features/polys/store/theme';
import { canCopyText, copyText } from '@/features/share/native';
import { ShakingChest } from '@/features/starChests/ShakingChest';
import { starChestStrings } from '@/features/starChests/strings';
import { useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';
import type { AnalyticsEvent } from '@/lib/analytics';
import { playSound, type SoundEffect } from '@/lib/sounds';

import type { ReferralStatus } from '../api';
import {
  nextPrize,
  prizesOf,
  prizeWithItem,
  waitingPrizes,
  type InvitedFriend,
  type InvitePrize,
} from '../prizes';
import { FriendSheet } from './FriendSheet';
import { FriendStrip, HowItWorks } from './FriendStrip';
import { inviteLayout, LINK, MIN_BOTTOM } from './layout';
import { PrizeArt, usePrizeTexts } from './PrizeArt';
import { PrizeExtras } from './PrizeExtras';
import { PrizeOpener } from './PrizeOpener';
import { PrizePath } from './PrizePath';

const PICK_SOUNDS: readonly SoundEffect[] = ['star1', 'star1', 'star2', 'star3'];
const TOAST_MS = 2600;

export type InviteEvent = Extract<AnalyticsEvent, `invite_${string}`>;

/** Lo que sale de la pantalla. La prueba de Configuración pasa uno que no mide ni navega. */
export interface InvitePort {
  track: (event: InviteEvent, props?: Record<string, string | number>) => void;
  /** Al tocar invitar, antes de saber si lo mandó. */
  linkCreated: () => void;
  challenge: (friend: { userId: string; name: string }) => void;
  search: () => void;
  back: () => void;
}

/**
 * «Invita amigos»: el próximo premio en grande, el camino, los amigos que vinieron y el botón. Todo lo
 * decide y lo entrega el servidor; acá sólo se muestra, y abrir un cofre es nada más que el festejo.
 */
export function InviteView({
  port,
  status,
  now,
  opened,
  onOpened,
  friends,
  itemId,
  canClaim = false,
  claimForm = null,
  banner,
  onRefresh,
  refreshing = false,
}: {
  port: InvitePort;
  status: ReferralStatus;
  /** Cuándo contestó el servidor. */
  now: number;
  opened: ReadonlySet<number>;
  onOpened: (at: number) => void;
  friends: readonly InvitedFriend[];
  /** El artículo desde el que se llegó: abre con su premio elegido. */
  itemId?: string;
  /** Todavía puede cargar el código de quien lo invitó. */
  canClaim?: boolean;
  /** El formulario. Sigue en su hoja después de usarlo, con la confirmación. */
  claimForm?: ReactNode;
  /** Aviso fijo arriba de todo (la prueba dice que no es de verdad). */
  banner?: string;
  onRefresh?: () => void;
  refreshing?: boolean;
}) {
  const s = useStrings(inviteFriendsStrings);
  const close = useStrings(starChestStrings).close;
  const texts = usePrizeTexts();
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const [height, setHeight] = useState(window.height);
  const bottom = Math.max(insets.bottom, MIN_BOTTOM);
  const [claiming, setClaiming] = useState(false);
  const sizes = inviteLayout(height - insets.top - insets.bottom - (canClaim ? LINK : 0));
  const moving = useOnScreen();
  const pull = usePullOnlyRefresh(onRefresh, refreshing);

  const prizes = prizesOf(status);
  const waiting = waitingPrizes(prizes, opened, now);
  const next = nextPrize(prizes, status.qualified);
  const [picked, setPicked] = useState<number | null>(() => prizeWithItem(prizes, itemId));
  const shown =
    prizes.find((p) => p.at === picked) ?? waiting[0] ?? next ?? prizes[prizes.length - 1]!;
  /** Los que se están abriendo: la lista no cambia aunque ya queden marcados. */
  const [opening, setOpening] = useState<InvitePrize[] | null>(null);
  const [who, setWho] = useState<InvitedFriend | null>(null);
  const [friendOpen, setFriendOpen] = useState(false);

  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    if (!toast) return;
    AccessibilityInfo.announceForAccessibility(toast);
    const timer = setTimeout(() => setToast(null), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  /** Un toque de más no abre dos veces el menú del teléfono. */
  const sharing = useRef(false);
  const openShare = async (message: string): Promise<boolean> => {
    if (sharing.current) return false;
    sharing.current = true;
    const result = await Share.share({ message }).catch(() => null);
    sharing.current = false;
    // Android no dice si se mandó o se cerró el menú.
    return Platform.OS === 'ios' && result?.action === Share.sharedAction;
  };
  const invite = async () => {
    if (sharing.current) return;
    port.linkCreated();
    if (await openShare(s.message(s.challenge, status.code, inviteLink(status.code)))) {
      port.track('invite_shared', { counted: status.qualified });
    }
  };
  const nudge = (friend: InvitedFriend) => {
    port.track('invite_nudge', { missing: friend.invite.missing ?? 'unknown' });
    void openShare(s.nudgeMessage);
  };
  const copyCode = async () => {
    if (!canCopyText()) return void openShare(status.code);
    try {
      await copyText(status.code);
    } catch {
      return void openShare(status.code);
    }
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setToast(s.codeCopied);
  };
  const select = (at: number) => {
    if (at === shown.at) return;
    setPicked(at);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    playSound(PICK_SOUNDS[prizes.findIndex((p) => p.at === at)] ?? 'star1');
    port.track('invite_prize_viewed', { prize: at });
  };
  const open = () => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setOpening(waiting);
  };
  const closeOpener = () => {
    setOpening(null);
    setPicked(null);
  };

  const isChest = waiting.includes(shown);
  const isMine = shown.grantedAt !== null && !isChest;
  const { title, extras } = texts(shown);
  const pill = isMine
    ? s.yours
    : isChest
      ? s.won
      : shown.at === 1
        ? s.needFirst
        : s.need(Math.max(1, shown.at - status.qualified));

  return (
    <View style={styles.root} onLayout={(e) => setHeight(e.nativeEvent.layout.height)}>
      <StatusBar style="light" />
      <View
        style={styles.fill}
        accessibilityElementsHidden={opening !== null}
        importantForAccessibility={opening ? 'no-hide-descendants' : 'auto'}
      >
        <ScrollView
          contentInsetAdjustmentBehavior="never"
          alwaysBounceVertical={Boolean(onRefresh)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.page}
          refreshControl={
            onRefresh ? (
              <RefreshControl
                refreshing={pull.refreshing}
                onRefresh={pull.onRefresh}
                tintColor={C.gold}
                progressViewOffset={insets.top}
              />
            ) : undefined
          }
          testID="invite-scroll"
        >
          <View style={[styles.hero, { paddingTop: insets.top, paddingBottom: sizes.heroBottom }]}>
            <View style={styles.scene}>
              <Scene backgroundId={null} moving={moving && !opening} />
            </View>
            {banner ? <Text style={styles.banner}>{banner}</Text> : null}
            <View style={[styles.bar, { minHeight: sizes.bar }]}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={s.back}
                onPress={port.back}
                style={({ pressed }) => [styles.round, pressed && styles.pressed]}
              >
                <ChevronLeft color={C.white} size={26} />
              </Pressable>
              <Text
                style={styles.title}
                accessibilityRole="header"
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {s.title}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={s.searchByUsername}
                onPress={port.search}
                style={({ pressed }) => [styles.round, pressed && styles.pressed]}
              >
                <UserSearch color={C.white} size={22} />
              </Pressable>
            </View>
            <View
              style={[
                styles.pill,
                { minHeight: sizes.need, marginTop: sizes.needTop },
                isMine && styles.pillMine,
                isChest && styles.pillWon,
              ]}
            >
              <Text
                style={[
                  styles.pillText,
                  { fontSize: sizes.needText },
                  isMine && styles.pillTextMine,
                  isChest && styles.pillTextWon,
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {pill}
              </Text>
            </View>
            <View style={[styles.art, { minHeight: sizes.art }]}>
              {isChest ? (
                <Pressable accessibilityRole="button" accessibilityLabel={s.ctaOpen} onPress={open}>
                  <ShakingChest size={sizes.art} shaking={moving && !opening} />
                </Pressable>
              ) : (
                <PrizeArt prize={shown} size={sizes.art} />
              )}
            </View>
            <Text
              style={[styles.prize, { fontSize: sizes.title, lineHeight: sizes.titleLine }]}
              numberOfLines={1}
              adjustsFontSizeToFit
              accessibilityLiveRegion="polite"
            >
              {isChest ? s.openIt : title}
            </Text>
            <PrizeExtras extras={isChest ? [] : extras} sizes={sizes} />
          </View>
          <PrizePath
            prizes={prizes}
            qualified={status.qualified}
            waiting={waiting}
            next={next}
            selected={shown.at}
            sizes={sizes}
            moving={moving && !opening}
            onSelect={select}
          />
          <View style={[styles.mid, { minHeight: sizes.mid, paddingTop: sizes.midTop }]}>
            {friends.length ? (
              <FriendStrip
                friends={friends}
                sizes={sizes}
                onOpen={(friend) => {
                  setWho(friend);
                  setFriendOpen(true);
                }}
                onInvite={() => void invite()}
              />
            ) : (
              <HowItWorks sizes={sizes} />
            )}
          </View>
        </ScrollView>
        <View style={[styles.foot, { paddingTop: sizes.footTop, paddingBottom: bottom }]}>
          {waiting.length ? (
            <GoldButton label={s.ctaOpen} sizes={sizes} moving={moving} onPress={open} />
          ) : (
            <GoldButton
              label={s.cta}
              detail={s.ctaSub(s.challenge)}
              sizes={sizes}
              moving={moving && !opening}
              onPress={() => void invite()}
            />
          )}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={s.codeA11y(status.code.split('').join(' '))}
            accessibilityHint={canCopyText() ? undefined : s.codeHint}
            onPress={() => void copyCode()}
            style={({ pressed }) => [
              styles.code,
              { minHeight: sizes.code },
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.codeText} numberOfLines={1} adjustsFontSizeToFit>
              {`${s.yourCode} `}
              <Text style={[styles.codeText, styles.codeStrong]}>{status.code}</Text>
            </Text>
            <Copy color="#B9ADDF" size={18} />
          </Pressable>
          {canClaim ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => setClaiming(true)}
              style={({ pressed }) => [styles.link, pressed && styles.pressed]}
            >
              <Text style={styles.linkText}>{s.invitedBySomeone}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      {toast ? <Toast text={toast} top={insets.top + sizes.bar + 12} /> : null}
      {who ? (
        <FriendSheet
          who={who}
          visible={friendOpen}
          onClose={() => setFriendOpen(false)}
          onNudge={nudge}
          onChallenge={port.challenge}
        />
      ) : null}
      <BottomSheet
        visible={claiming}
        onClose={() => setClaiming(false)}
        closeLabel={close}
        avoidKeyboard
      >
        {claimForm}
      </BottomSheet>
      {opening ? (
        <PrizeOpener
          prizes={opening}
          canInvite={next !== null}
          sizes={sizes}
          moving={moving}
          onOpened={(at) => {
            onOpened(at);
            port.track('invite_reward_opened', { prize: at });
          }}
          onClose={closeOpener}
          onInvite={() => {
            closeOpener();
            void invite();
          }}
        />
      ) : null}
    </View>
  );
}

function Toast({ text, top }: { text: string; top: number }) {
  const calm = useReducedMotion();
  return (
    <Animated.View
      entering={calm ? undefined : FadeIn.duration(150)}
      exiting={calm ? undefined : FadeOut.duration(150)}
      pointerEvents="none"
      style={[styles.toast, { top }]}
    >
      <Text style={styles.toastText}>{text}</Text>
    </Animated.View>
  );
}

const shadow = {
  textShadowColor: 'rgba(0,0,0,0.67)',
  textShadowRadius: 12,
  textShadowOffset: { width: 0, height: 2 },
};
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.night },
  fill: { flex: 1 },
  page: { flexGrow: 1 },
  hero: { flexGrow: 1, alignItems: 'center' },
  // El brillo se pierde detrás del camino.
  scene: { position: 'absolute', top: 0, left: 0, right: 0, bottom: -30 },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    gap: 10,
    paddingHorizontal: 14,
  },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(12,8,32,0.5)',
  },
  pressed: { opacity: 0.7 },
  title: {
    flex: 1,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '900',
    letterSpacing: -0.4,
    color: C.white,
    ...shadow,
  },
  pill: {
    maxWidth: '90%',
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 99,
    backgroundColor: 'rgba(12,8,32,0.7)',
  },
  pillWon: { backgroundColor: C.gold },
  pillMine: { backgroundColor: '#0F5F46' },
  pillText: { lineHeight: 20, fontWeight: '800', color: C.gold },
  pillTextWon: { color: '#3A1D00' },
  pillTextMine: { color: '#D5FFEE' },
  art: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  prize: {
    alignSelf: 'stretch',
    paddingHorizontal: 12,
    fontWeight: '900',
    letterSpacing: -0.75,
    color: C.white,
    textAlign: 'center',
    ...shadow,
  },
  mid: { justifyContent: 'center' },
  foot: { paddingHorizontal: 14, backgroundColor: C.night },
  code: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: 8,
    paddingHorizontal: 14,
  },
  codeText: { flexShrink: 1, fontSize: 15, lineHeight: 20, fontWeight: '600', color: '#B9ADDF' },
  codeStrong: { fontWeight: '800', letterSpacing: 0.6, color: C.white },
  link: {
    minHeight: LINK,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  linkText: { fontSize: 15, lineHeight: 20, fontWeight: '700', color: C.soft },
  banner: {
    alignSelf: 'stretch',
    paddingVertical: 4,
    paddingHorizontal: 14,
    fontSize: 13,
    lineHeight: 17,
    fontWeight: '800',
    color: '#3A1D00',
    textAlign: 'center',
    backgroundColor: C.gold,
  },
  toast: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 9,
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: C.white,
    boxShadow: '0 10px 30px rgba(0,0,0,0.67)',
  },
  toastText: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
    color: '#16112E',
    textAlign: 'center',
  },
});
