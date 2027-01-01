import { Check } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { Avatar } from '@/design-system';
import { useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';
import { C } from '@/features/polys/store/theme';

import { inviteSteps, type InvitedFriend } from '../prizes';
import { referralStrings } from '../strings';
import { GREEN, INK_GREEN } from './colors';

const RING = 4;

/** El nombre de quien llegó y en qué anda: ya cuenta, qué le falta o por qué no cuenta. */
export function useFriendTexts() {
  const s = useStrings(inviteFriendsStrings);
  const r = useStrings(referralStrings);
  return ({ invite }: InvitedFriend): { name: string; status: string } => ({
    name: invite.username ?? s.newAccount,
    status:
      invite.status === 'qualified'
        ? s.counts
        : invite.status === 'rejected'
          ? s.rejected
          : invite.missing === 'first_activity'
            ? s.lacksLesson
            : // Paso desconocido (servidor más nuevo) o sin paso: «Validando…».
              ((invite.missing && (r.missingStep[invite.missing] as string | undefined)) ??
              r.validating),
  });
}

/** Su cara, con un aro que se llena con lo que ya hizo. Si ya no son amigos, Poly clásico. */
export function FriendFace({ who, size }: { who: InvitedFriend; size: number }) {
  const counts = who.invite.status === 'qualified';
  const steps = inviteSteps(who);
  const part = steps.filter((x) => x.done).length / steps.length;
  const r = (size - RING) / 2;
  const round = 2 * Math.PI * r;
  const tick = size > 60 ? 26 : 20;
  return (
    <View style={[styles.box, { width: size, height: size }]}>
      <Svg width={size} height={size} style={[StyleSheet.absoluteFill, styles.fromTop]}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={counts ? GREEN : '#3A2B73'}
          strokeWidth={RING}
          fill="#1D1146"
        />
        {!counts && part > 0 ? (
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke={C.gold}
            strokeWidth={RING}
            fill="none"
            strokeDasharray={[part * round, round]}
          />
        ) : null}
      </Svg>
      <Avatar
        avatarId={who.friend?.avatarId ?? null}
        photoUrl={who.friend?.photoUrl ?? null}
        size={size - 2 * RING}
      />
      {counts ? (
        <View style={[styles.tick, { width: tick, height: tick, borderRadius: tick / 2 }]}>
          <Check color={INK_GREEN} size={tick * 0.6} strokeWidth={3.6} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center' },
  fromTop: { transform: [{ rotate: '-90deg' }] },
  tick: {
    position: 'absolute',
    right: -3,
    bottom: -1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GREEN,
  },
});
