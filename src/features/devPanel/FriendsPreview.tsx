import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Card, Screen, Text, spacing } from '@/design-system';
import { EmptyFriends } from '@/features/friends/feed/EmptyFriends';
import type { ReceivedCheers } from '@/features/friends/feed/cheers';
import type { FeedEvent } from '@/features/friends/feed/feed';
import { FriendFeedView, type FeedPort } from '@/features/friends/feed/FriendFeedView';
import { ReceivedCheersView } from '@/features/friends/feed/ReceivedCheersView';

export type FriendsCase =
  'five' | 'one' | 'no_button' | 'cheered' | 'nobody' | 'got_one' | 'got_three';
export const FRIENDS_CASES: [FriendsCase, string][] = [
  ['five', 'Cinco amigos'],
  ['one', 'Un solo amigo'],
  ['no_button', 'Sin Felicitar (base sin el cambio)'],
  ['cheered', 'Ya felicitados y uno que agradeció'],
  ['nobody', 'Sin amigos'],
  ['got_one', 'Te felicitó una persona'],
  ['got_three', 'Te felicitaron tres'],
];

const HOUR = 3_600_000;
const NOW = Date.parse('2027-01-01T18:00:00Z');

const event = (
  username: string,
  avatarId: string,
  hoursAgo: number,
  what: Pick<FeedEvent, 'kind'> & Partial<FeedEvent>,
): FeedEvent => ({
  userId: username,
  username,
  avatarId,
  avatarPath: null,
  frameId: null,
  value: null,
  value2: null,
  label: null,
  happenedAt: new Date(NOW - hoursAgo * HOUR).toISOString(),
  eventKey: `${what.kind}:${username}`,
  cheered: false,
  thanked: false,
  ...what,
});

const FIVE: FeedEvent[] = [
  event('Sofi', 'skin-arctic', 18, { kind: 'streak', value: 30, frameId: 'frame_plus' }),
  event('Mati', 'skin-pirate', 5, { kind: 'rank_up', value: 995, value2: 1024 }),
  event('Juli', 'skin-ninja', 9, { kind: 'achievement', label: 'Campeón' }),
  event('Nico', 'skin-dj', 11, { kind: 'wins_week', value: 20 }),
  event('Lu', 'avatar_01', 15, { kind: 'lessons_week', value: 6 }),
];
const CASES: Record<FriendsCase, FeedEvent[]> = {
  five: FIVE,
  one: [event('Sofi', 'skin-arctic', 3, { kind: 'lessons_week', value: 6 })],
  no_button: FIVE.map((e) => ({ ...e, eventKey: null })),
  cheered: FIVE.slice(0, 3).map((e, i) => ({ ...e, cheered: true, thanked: i === 1 })),
  nobody: [],
  got_one: FIVE.slice(0, 3),
  got_three: FIVE.slice(0, 3),
};

const face = (username: string, avatar_id: string) => ({
  user_id: username,
  username,
  avatar_id,
  avatar_path: null,
  frame_id: null,
});
const NICO = face('Nico', 'skin-dj');
const RECEIVED: Partial<Record<FriendsCase, ReceivedCheers>> = {
  got_one: { last_id: 1, people: 1, kind: 'streak', faces: [NICO] },
  got_three: { last_id: 3, people: 3, kind: 'streak', faces: [NICO, face('Mati', 'skin-pirate')] },
};

const PORT: FeedPort = { send: async () => {}, reload: () => {}, open: () => {} };

/** «Actividad de amigos» con sus componentes reales y gente de ejemplo: no llama al servidor ni mide. */
export function FriendsPreview({ name, onClose }: { name: FriendsCase; onClose: () => void }) {
  const [again, setAgain] = useState(0);
  return (
    <Screen edges={['top', 'bottom']} footer={<Button label="Cerrar" onPress={onClose} />}>
      <Text variant="caption">Prueba: amigos de ejemplo, no manda nada</Text>
      <ReceivedCheersView
        key={`got${again}`}
        cheers={RECEIVED[name] ?? null}
        thank={async () => {}}
      />
      <Card>
        <Text color="textMuted">Lo demás de la pestaña Amigos</Text>
      </Card>
      {name === 'nobody' ? (
        <EmptyFriends onInvite={() => {}} />
      ) : (
        <FriendFeedView key={again} events={CASES[name]} now={NOW} port={PORT} />
      )}
      <View style={styles.again}>
        <Button label="Empezar de nuevo" variant="ghost" onPress={() => setAgain(again + 1)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({ again: { marginTop: spacing.xl } });
