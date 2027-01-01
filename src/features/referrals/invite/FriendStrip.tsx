import { BookOpen, Gift, Plus, Send } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Text } from '@/design-system';
import { C } from '@/features/polys/store/theme';
import { useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';

import type { InvitedFriend } from '../prizes';
import { FriendFace, useFriendTexts } from './FriendFace';
import type { InviteSizes } from './layout';

const STEP_ICONS = [Send, BookOpen, Gift];

/** Sin amigos todavía: cómo se gana un premio, en tres pasos. */
export function HowItWorks({ sizes }: { sizes: InviteSizes }) {
  const s = useStrings(inviteFriendsStrings);
  return (
    <View style={styles.how}>
      {STEP_ICONS.map((Icon, i) => (
        <View key={i} style={[styles.howStep, { gap: sizes.howGap }]} accessible>
          <View
            style={[
              styles.howIcon,
              { width: sizes.how, height: sizes.how, borderRadius: sizes.how / 2 },
            ]}
          >
            <Icon color={C.gold} size={sizes.howIcon} />
          </View>
          <Text
            style={[styles.howText, { fontSize: sizes.howText, lineHeight: sizes.howLine }]}
            numberOfLines={3}
          >
            {s.how[i]}
          </Text>
        </View>
      ))}
    </View>
  );
}

/** Los amigos que vinieron, con lo que les falta, y «+» para invitar. Se desliza de costado. */
export function FriendStrip({
  friends,
  sizes,
  onOpen,
  onInvite,
}: {
  friends: readonly InvitedFriend[];
  sizes: InviteSizes;
  onOpen: (friend: InvitedFriend) => void;
  onInvite: () => void;
}) {
  const s = useStrings(inviteFriendsStrings);
  const texts = useFriendTexts();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.strip}
      contentContainerStyle={styles.stripContent}
      testID="invited-friends"
    >
      {friends.map((who, i) => {
        const { name, status } = texts(who);
        return (
          <Pressable
            key={`${who.invite.joined_at}-${i}`}
            accessibilityRole="button"
            accessibilityLabel={`${name}. ${status}`}
            onPress={() => onOpen(who)}
            style={({ pressed }) => [styles.pal, pressed && styles.pressed]}
          >
            <FriendFace who={who} size={sizes.ring} />
            <Text style={styles.name} numberOfLines={1}>
              {name}
            </Text>
            <Text
              style={[styles.status, who.invite.status === 'qualified' && styles.counts]}
              numberOfLines={2}
            >
              {status}
            </Text>
          </Pressable>
        );
      })}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={s.cta}
        onPress={onInvite}
        style={({ pressed }) => [styles.pal, pressed && styles.pressed]}
        testID="invite-more"
      >
        <View
          style={[
            styles.add,
            { width: sizes.ring, height: sizes.ring, borderRadius: sizes.ring / 2 },
          ]}
        >
          <Plus color="#C4A8FF" size={24} />
        </View>
        <Text style={styles.name} numberOfLines={1} adjustsFontSizeToFit>
          {s.inviteMore}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  how: { flexDirection: 'row', paddingHorizontal: 14 },
  howStep: { flex: 1, alignItems: 'center', paddingHorizontal: 5 },
  howIcon: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#33217A' },
  howText: { fontWeight: '600', color: C.soft, textAlign: 'center' },
  strip: { flexGrow: 0 },
  stripContent: { gap: 4, paddingHorizontal: 10 },
  pal: { width: 100, alignItems: 'center' },
  pressed: { opacity: 0.7 },
  name: {
    maxWidth: 96,
    marginTop: 4,
    fontSize: 15,
    lineHeight: 19,
    fontWeight: '800',
    color: C.white,
  },
  status: {
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '600',
    color: '#B9ADDF',
    textAlign: 'center',
  },
  counts: { color: '#7FF0C6' },
  add: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderStyle: 'dashed',
    borderColor: '#7C5FD0',
  },
});
