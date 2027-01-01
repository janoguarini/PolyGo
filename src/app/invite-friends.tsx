import { router, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, Gift } from 'lucide-react-native';
import { useEffect, useMemo, useRef } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import {
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
  colors,
  radii,
  themedStyles,
} from '@/design-system';
import { useFriends } from '@/features/friends/api';
import { useMyReferral, useReferralStatus } from '@/features/referrals/api';
import { ClaimCodeCard } from '@/features/referrals/ClaimCodeCard';
import { inviteSource } from '@/features/referrals/href';
import { InviteView, type InvitePort } from '@/features/referrals/invite/InviteView';
import { useOpenedPrizes, useWaitingPrizes } from '@/features/referrals/openedPrizes';
import { nextPrize, prizesOf, type InvitedFriend } from '@/features/referrals/prizes';
import { trackSmartLinkCreated } from '@/features/referrals/smartLinks';
import { useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';
import { track } from '@/lib/analytics';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/friends'));

const PORT: InvitePort = {
  track,
  linkCreated: () => trackSmartLinkCreated('invite', true),
  challenge: ({ userId, name }) =>
    router.push({ pathname: '/challenge-friend', params: { friend: userId, friendName: name } }),
  search: () => router.push({ pathname: '/add-friends', params: { focus: '1' } }),
  back: goBack,
};

/**
 * Invita amigos y gana premios. Todo lo que se ve (código, amigos que cuentan, premios) lo calcula el
 * servidor; la pantalla es InviteView y acá van los datos. Compartir usa el menú del teléfono.
 */
export default function InviteScreen() {
  const s = useStrings(inviteFriendsStrings);
  const params = useLocalSearchParams<{ from?: string; item?: string }>();
  const status = useReferralStatus();
  const mine = useMyReferral();
  const friends = useFriends();
  const { opened, markOpened } = useOpenedPrizes();
  // Un premio nuevo cambia el saldo, Plus, los artículos y las insignias.
  useWaitingPrizes();

  const data = status.data;
  const source = inviteSource(params.from);
  const viewed = useRef(false);
  useEffect(() => {
    if (viewed.current || !data) return;
    viewed.current = true;
    const next = nextPrize(prizesOf(data), data.qualified);
    track('invite_viewed', {
      source,
      counted: data.qualified,
      missing: next ? next.at - data.qualified : 0,
    });
  }, [data, source]);

  const list = friends.data;
  const invites = data?.invites;
  const invited = useMemo<InvitedFriend[]>(() => {
    const byName = new Map(
      (list ?? []).filter((f) => f.state === 'friends').map((f) => [f.username, f]),
    );
    // El servidor los manda del último al primero; en la tira van en el orden en que llegaron.
    return [...(invites ?? [])].reverse().map((invite) => {
      const friend = invite.username ? byName.get(invite.username) : undefined;
      return {
        invite,
        friend: friend
          ? {
              userId: friend.userId,
              avatarId: friend.avatarId,
              photoUrl: avatarPhotoUrl(friend.avatarPath),
            }
          : null,
      };
    });
  }, [list, invites]);

  // El primer intento de las otras dos también se espera: así nada aparece después y corre lo demás.
  const settling = (q: { isPending: boolean; failureCount: number }) =>
    q.isPending && q.failureCount === 0;
  if (status.isPending || !opened || (data && (settling(mine) || settling(friends)))) {
    return <LoadingState />;
  }
  if (status.isError && !data) {
    return <ErrorState message={s.loadError} onRetry={() => void status.refetch()} />;
  }
  if (!data) {
    return (
      <Screen edges={['top', 'bottom']}>
        <BackButton label={s.back} />
        <EmptyState
          icon={<Gift color={colors.textMuted} size={36} />}
          title={s.soonTitle}
          message={s.soonMessage}
        />
      </Screen>
    );
  }
  return (
    <InviteView
      port={PORT}
      status={data}
      now={status.dataUpdatedAt}
      opened={opened}
      onOpened={markOpened}
      friends={invited}
      itemId={params.item}
      canClaim={Boolean(mine.data?.can_claim)}
      claimForm={<ClaimCodeCard />}
      onRefresh={() => {
        void status.refetch();
        void friends.refetch();
        void mine.refetch();
      }}
      refreshing={status.isRefetching}
    />
  );
}

function BackButton({ label }: { label: string }) {
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      onPress={goBack}
      style={({ pressed }) => [styles.back, pressed && styles.pressed]}
    >
      <ChevronLeft color={colors.textStrong} size={24} />
    </Pressable>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    pressed: { opacity: 0.75 },
    back: {
      width: 44,
      height: 44,
      borderRadius: radii.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
  }),
);
