import { router, useFocusEffect, useIsFocused } from 'expo-router';
import { ChevronRight, Plus, Target, UserPlus, Users } from 'lucide-react-native';
import { useCallback, useRef, useState, type ReactNode } from 'react';
import { AppState, Pressable, StyleSheet, View, type ScrollViewInstance } from 'react-native';

import {
  Card,
  ErrorState,
  LoadingState,
  MIN_TOUCH,
  RankEmblemForRating,
  Screen,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { useFriends, type FriendEntry } from '@/features/friends/api';
import {
  ChallengeAction,
  ChallengeFriendsCard,
} from '@/features/friends/components/ChallengeFriendsCard';
import { FriendActivityFeed } from '@/features/friends/components/FriendActivityFeed';
import { ReceivedCheers } from '@/features/friends/components/ReceivedCheers';
import { StatusAvatar, openPlayer } from '@/features/friends/components/PlayerRow';
import { useRefreshFeed } from '@/features/friends/feed/api';
import { EmptyFriends } from '@/features/friends/feed/EmptyFriends';
import { useTabVisit } from '@/features/friends/feed/useVisit';
import { PushPromptCard } from '@/features/friends/components/PushPromptCard';
import { DailyMissionsCard } from '@/features/friends/components/DailyMissionsCard';
import { presenceLabel, sortFriends } from '@/features/friends/format';
import { inviteHref } from '@/features/referrals/href';
import { useWaitingPrizes } from '@/features/referrals/openedPrizes';
import { useStrings } from '@/i18n';
import { friendsScreenStrings } from '@/i18n/screens/friends';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';
import { useTabPressScroll } from '@/lib/useTabPressScroll';

/** Cada cuánto se refrescan la lista (en línea, invitaciones) y los "hace X min". */
const REFRESH_MS = 30_000;
/** Cada cuánto se vuelve a mirar si hay un premio de invitaciones por abrir. */
const PRIZE_STALE_MS = 5 * 60_000;
/** Amigos visibles antes de tocar "Ver todos". */
const FRIENDS_PREVIEW = 5;

export default function FriendsScreen() {
  const styles = useStyles();
  const s = useStrings(friendsScreenStrings);
  const rewardWaiting = useStrings(inviteFriendsStrings).rewardWaiting;
  const friends = useFriends();
  const focused = useIsFocused();
  const prizeWaiting =
    (useWaitingPrizes({ enabled: focused, staleTime: PRIZE_STALE_MS })?.length ?? 0) > 0;
  const { visit, seen, onScroll, onSection } = useTabVisit();
  const refreshFeed = useRefreshFeed();
  const scrollRef = useRef<ScrollViewInstance>(null);
  useTabPressScroll(scrollRef);
  const [now, setNow] = useState(() => Date.now());
  const [showAll, setShowAll] = useState(false);

  // Sólo con la pestaña a la vista y la app en primer plano: las pestañas quedan montadas, y antes
  // esto seguía recargando cada 30 s desde cualquier otra pestaña (y en segundo plano en Android).
  const { refetch } = friends;
  useFocusEffect(
    useCallback(() => {
      const t = setInterval(() => {
        if (AppState.currentState !== 'active') return;
        setNow(Date.now());
        void refetch();
      }, REFRESH_MS);
      return () => clearInterval(t);
    }, [refetch]),
  );

  if (friends.isPending) return <LoadingState />;
  if (friends.isError || !friends.data)
    return <ErrorState onRetry={() => void friends.refetch()} />;

  const incoming = friends.data.filter((f) => f.state === 'incoming');
  const outgoing = friends.data.filter((f) => f.state === 'outgoing').length;
  const accepted = sortFriends(friends.data.filter((f) => f.state === 'friends'));

  return (
    <Screen
      scrollRef={scrollRef}
      onRefresh={() => {
        setNow(Date.now());
        void friends.refetch();
        refreshFeed();
      }}
      refreshing={friends.isRefetching}
      onScroll={onScroll}
    >
      <View style={styles.header}>
        <View style={styles.flex}>
          <Text variant="title">{s.title}</Text>
          <Text color="textMuted">{s.subtitle}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={prizeWaiting ? `${s.addFriends}. ${rewardWaiting}` : s.addFriends}
          // Abre Invitar amigos; la búsqueda por usuario sigue en /add-friends (enlace desde Invitar).
          // Las solicitudes, con el botón al lado de «Mis amigos».
          onPress={() => router.push(inviteHref('friends'))}
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
        >
          <Plus color={colors.onPrimary} size={18} />
          <Text variant="bodyStrong" color="onPrimary">
            {s.add}
          </Text>
          {prizeWaiting ? <View style={styles.prizeDot} testID="prize-dot" /> : null}
        </Pressable>
      </View>

      <ReceivedCheers focused={focused} visit={visit} />

      <ChallengeFriendsCard friends={accepted} prizeWaiting={prizeWaiting} />

      {accepted.length > 0 ? <PushPromptCard /> : null}

      <SectionTitle icon={<Target color={colors.primarySoft} size={20} />}>
        <Text variant="overline" color="textStrong" style={styles.overline}>
          {s.dailyMissions}
        </Text>
      </SectionTitle>
      <DailyMissionsCard now={now} />

      <View style={styles.friendsHeader}>
        <SectionTitle icon={<Users color={colors.primarySoft} size={22} />}>
          <Text variant="heading" color="textStrong" numberOfLines={1}>
            {s.myFriends}
            {accepted.length > 0 ? (
              <Text variant="heading" color="textMuted">
                {` (${accepted.length})`}
              </Text>
            ) : null}
          </Text>
        </SectionTitle>
        {/* Las solicitudes van aparte: tus amigos siempre quedan primeros en la lista. */}
        {incoming.length > 0 || outgoing > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={s.requestsA11y(incoming.length)}
            onPress={() => router.push({ pathname: '/add-friends', params: { view: 'requests' } })}
            hitSlop={6}
            style={({ pressed }) => [
              styles.requestsButton,
              incoming.length > 0 && styles.requestsButtonHot,
              pressed && styles.pressed,
            ]}
          >
            <UserPlus color={incoming.length > 0 ? colors.gold : colors.primarySoft} size={16} />
            <Text variant="bodyStrong" color={incoming.length > 0 ? 'gold' : 'primarySoft'}>
              {s.requests}
            </Text>
            {incoming.length > 0 ? (
              <View style={styles.badge}>
                <Text variant="caption" style={styles.badgeText}>
                  {incoming.length}
                </Text>
              </View>
            ) : null}
          </Pressable>
        ) : null}
      </View>
      {accepted.length === 0 ? (
        <EmptyFriends onInvite={() => router.push(inviteHref('friends_empty'))} />
      ) : (
        <View style={styles.list}>
          {(showAll ? accepted : accepted.slice(0, FRIENDS_PREVIEW)).map((f) => (
            <FriendCard key={f.userId} friend={f} now={now} />
          ))}
          {accepted.length > FRIENDS_PREVIEW ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={s.seeAllA11y(showAll)}
              onPress={() => setShowAll((v) => !v)}
              hitSlop={8}
              style={({ pressed }) => [styles.seeAll, pressed && styles.pressed]}
            >
              <Text variant="bodyStrong" color="primarySoft">
                {s.seeAll(showAll)}
              </Text>
              <ChevronRight
                color={colors.primarySoft}
                size={18}
                style={showAll ? styles.chevronUp : styles.chevronDown}
              />
            </Pressable>
          ) : null}
        </View>
      )}

      {accepted.length > 0 ? (
        <FriendActivityFeed
          now={now}
          focused={focused}
          visit={visit}
          seen={seen}
          onLayout={onSection}
        />
      ) : null}
    </Screen>
  );
}

function SectionTitle({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  const styles = useStyles();
  return (
    <View style={styles.sectionTitle}>
      {icon}
      {children}
    </View>
  );
}

/** Tarjeta de "Mis amigos": estado y ELO debajo del nombre, y siempre el botón de desafiar. */
function FriendCard({ friend, now }: { friend: FriendEntry; now: number }) {
  const styles = useStyles();
  const s = useStrings(friendsScreenStrings);
  const rating = friend.placed ? friend.rating : null;
  const elo = rating !== null ? `${rating} ELO` : null;
  const presence = presenceLabel(friend, now);
  return (
    <Card style={styles.friendCard}>
      <Pressable
        style={({ pressed }) => [styles.identity, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel={s.friendA11y(friend.username, presence, elo)}
        onPress={() => openPlayer(friend.userId)}
      >
        <StatusAvatar player={friend} size={52} />
        <View style={styles.flex}>
          <Text variant="heading" color="textStrong" numberOfLines={1}>
            {friend.username}
          </Text>
          <View style={styles.presence}>
            {friend.online ? <View style={styles.onlineDot} /> : null}
            <Text
              variant="caption"
              color={friend.online ? 'text' : 'textMuted'}
              numberOfLines={1}
              style={styles.shrink}
            >
              {presence}
            </Text>
          </View>
          {rating !== null ? (
            <View style={styles.elo}>
              <RankEmblemForRating rating={rating} size={16} />
              <Text variant="caption" color="text" numberOfLines={1}>
                {elo}
              </Text>
            </View>
          ) : null}
        </View>
      </Pressable>
      <ChallengeAction friend={friend} outline />
    </Card>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    flex: { flex: 1, gap: spacing.xxs },
    addButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      minHeight: MIN_TOUCH,
      paddingHorizontal: spacing.lg,
      borderRadius: radii.pill,
      backgroundColor: colors.primary,
    },
    pressed: { opacity: 0.75 },
    prizeDot: {
      position: 'absolute',
      top: -2,
      right: 2,
      width: 14,
      height: 14,
      borderRadius: 7,
      borderWidth: 2,
      borderColor: colors.background,
      backgroundColor: colors.gold,
    },
    requestsButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: radii.pill,
      borderWidth: 1,
      borderColor: 'rgba(167, 139, 250, 0.4)',
      backgroundColor: colors.surface,
    },
    requestsButtonHot: { borderColor: colors.gold, backgroundColor: 'rgba(245, 197, 66, 0.10)' },
    badge: {
      minWidth: 20,
      height: 20,
      paddingHorizontal: 5,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.gold,
    },
    badgeText: { color: '#1A1300', fontWeight: '800' },
    chevronDown: { transform: [{ rotate: '90deg' }] },
    list: { gap: spacing.md },
    overline: { fontSize: 13, letterSpacing: 2 },
    sectionTitle: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexShrink: 1 },
    friendsHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    seeAll: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xxs,
      minHeight: MIN_TOUCH,
    },
    chevronUp: { transform: [{ rotate: '-90deg' }] },
    friendCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.md,
      borderColor: 'rgba(167, 139, 250, 0.2)',
    },
    identity: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    presence: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success },
    shrink: { flexShrink: 1 },
    elo: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs },
  }),
);
