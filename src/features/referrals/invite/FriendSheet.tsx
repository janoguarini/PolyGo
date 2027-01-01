import { Check } from 'lucide-react-native';
import { useRef } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Text } from '@/design-system';
import { BottomSheet } from '@/design-system/components/BottomSheet';
import { C } from '@/features/polys/store/theme';
import { starChestStrings } from '@/features/starChests/strings';
import { useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';

import { inviteSteps, type InvitedFriend } from '../prizes';
import { GREEN, INK_GREEN } from './colors';
import { FriendFace, useFriendTexts } from './FriendFace';

/** Lo que hizo un amigo y lo que le falta: recordárselo o, si ya cuenta, desafiarlo. */
export function FriendSheet({
  who,
  visible,
  onClose,
  onNudge,
  onChallenge,
}: {
  /** Se conserva mientras la hoja se cierra. */
  who: InvitedFriend;
  visible: boolean;
  onClose: () => void;
  onNudge: (who: InvitedFriend) => void;
  onChallenge: (friend: { userId: string; name: string }) => void;
}) {
  const s = useStrings(inviteFriendsStrings);
  const close = useStrings(starChestStrings).close;
  const { name, status } = useFriendTexts()(who);
  /** iOS no abre otra ventana mientras esta se cierra: lo elegido espera a que termine. */
  const then = useRef<(() => void) | null>(null);
  const leave = (action: () => void) => {
    then.current = action;
    onClose();
  };
  const { invite, friend } = who;
  const pending = invite.status === 'pending';
  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      onClosed={() => {
        const action = then.current;
        then.current = null;
        action?.();
      }}
      closeLabel={close}
    >
      <View style={styles.top}>
        <FriendFace who={who} size={84} />
        <Text variant="heading" align="center" numberOfLines={2} accessibilityRole="header">
          {name}
        </Text>
        {invite.status === 'rejected' ? (
          <Text align="center" color="textMuted">
            {status}
          </Text>
        ) : null}
      </View>
      <View>
        {inviteSteps(who).map(({ id, done }) => (
          <View
            key={id}
            style={styles.step}
            accessible
            accessibilityRole="checkbox"
            accessibilityState={{ checked: done }}
            accessibilityLabel={s.steps[id]}
          >
            <View style={[styles.dot, done && styles.dotDone]}>
              {done ? <Check color={INK_GREEN} size={15} strokeWidth={3.6} /> : null}
            </View>
            <Text style={[styles.stepText, !done && styles.stepLeft]}>{s.steps[id]}</Text>
          </View>
        ))}
      </View>
      {pending ? (
        <Button
          label={s.nudge}
          variant="gold"
          size="lg"
          onPress={() => leave(() => onNudge(who))}
        />
      ) : invite.status === 'qualified' && friend ? (
        <Button
          label={s.challengeFriend(name)}
          variant="gold"
          size="lg"
          onPress={() => leave(() => onChallenge({ userId: friend.userId, name }))}
        />
      ) : null}
      <Button label={close} variant="secondary" onPress={onClose} />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  top: { alignItems: 'center', gap: 6, paddingHorizontal: 40 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 40 },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderStyle: 'dashed',
    borderColor: C.gold,
  },
  dotDone: { borderWidth: 0, backgroundColor: GREEN },
  stepText: { flex: 1, fontSize: 16, lineHeight: 22, fontWeight: '600', color: C.soft },
  stepLeft: { fontWeight: '800', color: C.white },
});
