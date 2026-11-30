import * as Haptics from 'expo-haptics';
import { Check, X } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card, Text, colors, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { toUserMessage } from '@/lib/errors';

import { useRespondFriendRequest, type FriendEntry } from '../api';
import { friendsStrings } from '../strings';
import { IconAction, StatusAvatar, openPlayer } from './PlayerRow';
import type { Feedback } from './RequestActions';

/**
 * Solicitud recibida en un renglón, como las tarjetas de amigos: avatar, nombre, «quiere ser tu
 * amigo 👋» y a la derecha ✕ (rechazar) y ✓ (aceptar).
 */
export function IncomingRequestCard({
  request,
  onFeedback,
}: {
  request: FriendEntry;
  onFeedback?: (feedback: Feedback) => void;
}) {
  const styles = useStyles();
  const t = useStrings(friendsStrings);
  const respond = useRespondFriendRequest();
  const run = (accept: boolean) => {
    if (accept) void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    respond.mutate(
      { userId: request.userId, accept },
      {
        onSuccess: () =>
          onFeedback?.({
            tone: 'success',
            message: accept ? t.nowFriends(request.username) : t.declinedRequest(request.username),
          }),
        onError: (e) => onFeedback?.({ tone: 'error', message: toUserMessage(e) }),
      },
    );
  };

  return (
    <Card style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${request.username}, ${t.requestLine}. ${t.viewProfile}`}
        onPress={() => openPlayer(request.userId)}
        style={({ pressed }) => [styles.identity, pressed && styles.pressed]}
      >
        <StatusAvatar player={request} size={48} />
        <View style={styles.info}>
          <Text variant="bodyStrong" color="textStrong" numberOfLines={1}>
            {request.username}
          </Text>
          <Text variant="caption" color="primarySoft" numberOfLines={1}>
            {t.requestLine}
          </Text>
        </View>
      </Pressable>
      <IconAction
        label={t.declineRequestA11y(request.username)}
        disabled={respond.isPending}
        onPress={() => run(false)}
      >
        <X color={colors.textMuted} size={20} />
      </IconAction>
      <IconAction
        label={t.acceptRequestA11y(request.username)}
        primary
        disabled={respond.isPending}
        onPress={() => run(true)}
      >
        <Check color={colors.onPrimary} size={22} strokeWidth={2.5} />
      </IconAction>
    </Card>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingVertical: spacing.md,
      borderColor: 'rgba(167, 139, 250, 0.5)',
    },
    identity: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    info: { flex: 1, gap: spacing.xxs },
    pressed: { opacity: 0.7 },
  }),
);
