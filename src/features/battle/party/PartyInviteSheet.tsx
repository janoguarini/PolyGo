import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Check } from 'lucide-react-native';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type { PartyLobby } from '@shared/protocol';

import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { useFriends } from '@/features/friends/api';
import { sortFriends } from '@/features/friends/format';
import { inviteHref } from '@/features/referrals/href';
import { useStrings } from '@/i18n';
import { partyStrings } from '@/i18n/screens/party';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';

import { arcade, arcadeRadii, ARCADE_TOUCH } from '../arcade/theme';
import { partyApi } from '../partyApi';

type InviteState = 'sending' | 'sent';

/**
 * Hoja para que el anfitrión invite a sus amigos de la app: en línea primero; un toque en «Invitar» y
 * al amigo le llega el aviso (push y dentro de la app). Los que ya están en la sala lo dicen.
 */
export function PartyInviteSheet({
  lobby,
  visible,
  onClose,
}: {
  lobby: PartyLobby;
  visible: boolean;
  onClose: () => void;
}) {
  const t = useStrings(partyStrings);
  const friends = useFriends();
  const [states, setStates] = useState<Record<string, InviteState>>({});
  const list = sortFriends((friends.data ?? []).filter((f) => f.state === 'friends'));
  const inRoom = new Set(lobby.members.map((m) => m.username));

  const invite = async (userId: string) => {
    void Haptics.selectionAsync();
    setStates((s) => ({ ...s, [userId]: 'sending' }));
    try {
      await partyApi.inviteFriend(lobby.code, userId);
      setStates((s) => ({ ...s, [userId]: 'sent' }));
    } catch {
      setStates((s) => {
        const next = { ...s };
        delete next[userId];
        return next;
      });
      Alert.alert(t.inviteFailed);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.title}>{t.inviteTitle}</Text>
          <Text style={styles.hint}>{t.inviteHint}</Text>
          {friends.isPending ? (
            <ActivityIndicator color={arcade.violetGlow} />
          ) : list.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.hint}>{t.noFriends}</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  onClose();
                  router.push(inviteHref('party'));
                }}
                style={({ pressed }) => [styles.action, pressed && styles.pressed]}
              >
                <Text style={styles.actionText}>{t.addFriends}</Text>
              </Pressable>
            </View>
          ) : (
            <ScrollView contentContainerStyle={styles.list}>
              {list.map((f) => {
                const here = inRoom.has(f.username);
                const state = states[f.userId];
                return (
                  <View key={f.userId} style={styles.row}>
                    <View>
                      <FramedAvatar
                        avatarId={f.avatarId}
                        photoUrl={avatarPhotoUrl(f.avatarPath)}
                        frameId={f.frameId}
                        size={40}
                      />
                      {f.online ? <View style={styles.dot} /> : null}
                    </View>
                    <Text style={styles.name} numberOfLines={1}>
                      {f.username}
                    </Text>
                    {here ? (
                      <Text style={styles.status}>{t.inRoom}</Text>
                    ) : state === 'sent' ? (
                      <View style={styles.sent} accessibilityLabel={t.invited}>
                        <Check color={arcade.gold} size={16} />
                        <Text style={styles.sentText}>{t.invited}</Text>
                      </View>
                    ) : (
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`${t.inviteOne} ${f.username}`}
                        disabled={state === 'sending'}
                        onPress={() => void invite(f.userId)}
                        style={({ pressed }) => [styles.action, pressed && styles.pressed]}
                      >
                        {state === 'sending' ? (
                          <ActivityIndicator color={arcade.bgDeep} size="small" />
                        ) : (
                          <Text style={styles.actionText}>{t.inviteOne}</Text>
                        )}
                      </Pressable>
                    )}
                  </View>
                );
              })}
            </ScrollView>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(6, 3, 15, 0.75)', justifyContent: 'flex-end' },
  sheet: {
    maxHeight: '80%',
    gap: 10,
    padding: 20,
    paddingBottom: 36,
    borderTopLeftRadius: arcadeRadii.card,
    borderTopRightRadius: arcadeRadii.card,
    backgroundColor: arcade.card,
    borderWidth: 1,
    borderColor: arcade.border,
  },
  title: { color: arcade.text, fontSize: 18, fontWeight: '900', textAlign: 'center' },
  hint: { color: arcade.muted, fontSize: 14, fontWeight: '600', textAlign: 'center' },
  empty: { alignItems: 'center', gap: 12, paddingVertical: 8 },
  list: { gap: 8, paddingTop: 4 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: ARCADE_TOUCH,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: arcadeRadii.block,
    backgroundColor: arcade.cardRaised,
  },
  dot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: arcade.success,
    borderWidth: 2,
    borderColor: arcade.cardRaised,
  },
  name: { flex: 1, color: arcade.text, fontSize: 16, fontWeight: '800' },
  status: { color: arcade.muted, fontSize: 13, fontWeight: '700' },
  action: {
    minWidth: 92,
    minHeight: 40,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: arcadeRadii.pill,
    backgroundColor: arcade.gold,
  },
  actionText: { color: arcade.bgDeep, fontSize: 15, fontWeight: '900' },
  sent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minWidth: 92,
    justifyContent: 'center',
  },
  sentText: { color: arcade.gold, fontSize: 14, fontWeight: '800' },
  pressed: { opacity: 0.8 },
});
