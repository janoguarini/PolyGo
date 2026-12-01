import { Check } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { useEquipCosmetic } from '@/features/cosmetics/api';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { useMyProfile } from '@/features/profile/hooks';
import { useStrings } from '@/i18n';

import { battleStrings } from '../strings';

const RANK_FRAME = 'frame_rank';

/**
 * Aviso del marco de rango dentro de la celebración (al entrar al ranking o al llegar a un rango
 * nuevo): tu avatar con el marco del rango nuevo y «Ponérmelo», que lo equipa ahí mismo. Si ya lo
 * tenés puesto, sólo avisa que cambió de color. El servidor lo deja equipar estando posicionado.
 */
export function RankFrameUnlock({
  rating,
  tierLabel,
  accent,
}: {
  rating: number;
  tierLabel: string;
  accent: string;
}) {
  const t = useStrings(battleStrings);
  const profile = useMyProfile().data?.profile;
  const equip = useEquipCosmetic();
  const [done, setDone] = useState(false);
  const wearing = profile?.frame_id === RANK_FRAME;
  const equipped = done || (wearing && !equip.isPending);
  // Ya lo tenía puesto antes de la partida: no hay nada que desbloquear, sólo subió de color.
  const upgradedOnly = wearing && !done;

  return (
    <View style={[styles.card, { borderColor: `${accent}66` }]}>
      <FramedAvatar
        avatarId={profile?.avatar_id ?? null}
        size={56}
        frameId={RANK_FRAME}
        rating={rating}
        instant
      />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {upgradedOnly ? t.rankFrameUpgraded(tierLabel) : t.rankFrameUnlocked(tierLabel)}
        </Text>
        {equip.isError ? <Text style={styles.error}>{t.rankFrameError}</Text> : null}
      </View>
      {upgradedOnly ? null : equipped ? (
        <View style={styles.done} accessibilityLabel={t.rankFrameEquipped}>
          <Check color="#7CF5B0" size={16} strokeWidth={3} />
          <Text style={styles.doneText}>{t.rankFrameEquipped}</Text>
        </View>
      ) : (
        <Pressable
          accessibilityRole="button"
          disabled={equip.isPending || !profile}
          onPress={() =>
            equip.mutate({ kind: 'frame', itemId: RANK_FRAME }, { onSuccess: () => setDone(true) })
          }
          style={({ pressed }) => [
            styles.equip,
            { backgroundColor: accent },
            pressed && styles.pressed,
          ]}
        >
          {equip.isPending ? (
            <ActivityIndicator color="#1A1033" size="small" />
          ) : (
            <Text style={styles.equipText}>{t.rankFrameEquip}</Text>
          )}
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    alignSelf: 'stretch',
    maxWidth: 380,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 18,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
  body: { flex: 1, gap: 2 },
  title: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  error: { color: '#FCA5A5', fontSize: 12, fontWeight: '600' },
  equip: {
    minHeight: 40,
    minWidth: 104,
    borderRadius: 999,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  equipText: { color: '#1A1033', fontSize: 15, fontWeight: '900' },
  pressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },
  done: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 6 },
  doneText: { color: '#7CF5B0', fontSize: 15, fontWeight: '900' },
});
