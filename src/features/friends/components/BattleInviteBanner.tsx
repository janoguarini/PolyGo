import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { PartyPopper, Swords } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, { FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { calmEnter, Button, Card, Text, colors, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import { useDeclineBattleInvite, useDeclinePartyInvite, type PresenceInvites } from '../social';
import { friendsStrings } from '../strings';
import { StatusAvatar } from './PlayerRow';

/**
 * Aviso arriba de las pestañas cuando un amigo te invita a un amistoso o a su sala. Las invitaciones
 * llegan con el latido de presencia; sólo existen mientras quien invita sigue esperando.
 */
export function BattleInviteBanner({ invites }: { invites: PresenceInvites }) {
  const styles = useStyles();
  const t = useStrings(friendsStrings);
  const insets = useSafeAreaInsets();
  const declineBattle = useDeclineBattleInvite();
  const declineParty = useDeclinePartyInvite();
  // Las que ya respondiste en esta sesión no vuelven a aparecer aunque el próximo latido las traiga.
  const [handled, setHandled] = useState<Set<string>>(() => new Set());
  // Primero los desafíos 1 a 1 (esperan a una sola persona), después las salas.
  const battle = invites.battle.find((i) => !handled.has(i.code));
  const partyInvite = battle ? undefined : invites.party.find((i) => !handled.has(i.code));
  const invite = battle ?? partyInvite;
  const isParty = Boolean(partyInvite);
  const decline = isParty ? declineParty : declineBattle;

  const lastBuzzed = useRef<string | null>(null);
  useEffect(() => {
    if (!invite || lastBuzzed.current === invite.code) return;
    lastBuzzed.current = invite.code;
    if (Platform.OS !== 'web')
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, [invite]);

  if (!invite) return null;
  const markHandled = () => setHandled((prev) => new Set(prev).add(invite.code));

  return (
    <Animated.View
      key={invite.code}
      entering={calmEnter()}
      exiting={FadeOutUp}
      style={[styles.wrap, { top: insets.top + spacing.sm }]}
      pointerEvents="box-none"
      accessibilityLiveRegion="polite"
    >
      <Card style={styles.card}>
        <View style={styles.row}>
          <StatusAvatar player={invite} size={40} online />
          <View style={styles.flex}>
            <Text variant="bodyStrong" color="textStrong" numberOfLines={1}>
              {isParty ? t.partyInvitedYou(invite.username) : t.challengedYou(invite.username)}
            </Text>
            <View style={styles.sub}>
              {isParty ? (
                <PartyPopper color={colors.primarySoft} size={14} />
              ) : (
                <Swords color={colors.primarySoft} size={14} />
              )}
              <Text variant="caption">{isParty ? t.partyInviteSub : t.friendlyNoElo}</Text>
            </View>
          </View>
        </View>
        <View style={styles.row}>
          <Button
            label={t.notNow}
            variant="ghost"
            style={styles.flex}
            disabled={decline.isPending}
            onPress={() => {
              markHandled();
              decline.mutate(invite.code);
            }}
          />
          <Button
            label={isParty ? t.joinRoom : t.play}
            style={styles.flex}
            onPress={() => {
              markHandled();
              router.push({
                pathname: isParty ? '/party' : '/battle',
                params: { code: invite.code },
              });
            }}
          />
        </View>
      </Card>
    </Animated.View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: { position: 'absolute', left: spacing.lg, right: spacing.lg, zIndex: 10 },
    card: {
      gap: spacing.md,
      borderWidth: 1,
      borderColor: colors.primary,
      shadowColor: '#000',
      shadowOpacity: 0.4,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 8,
    },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    flex: { flex: 1, gap: spacing.xxs },
    sub: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  }),
);
