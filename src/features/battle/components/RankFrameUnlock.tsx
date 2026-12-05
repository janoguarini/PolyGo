import { Check } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { getRank, TIERS } from '@shared/ranking';

import { useEquipCosmetic } from '@/features/cosmetics/api';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import type { RatingPeak } from '@/features/profile/api';
import { useMyProfile, useMyRatingPeaks } from '@/features/profile/hooks';
import { useStrings } from '@/i18n';

import { battleStrings } from '../strings';

const RANK_FRAME = 'frame_rank';

const tierIndex = (rating: number) => TIERS.findIndex((t) => t.id === getRank(rating).tier.id);

/**
 * El marco de un rango se desbloquea una sola vez, para todos los idiomas: si en otro idioma ya
 * llegaste a ese rango (o a uno más alto), no hay nada nuevo. En el mismo idioma cuenta sólo un pico
 * de un rango más alto (el pico ya incluye esta partida, así que el rango de ahora no dice nada).
 */
export function rankFrameAlreadyUnlocked(
  peaks: readonly RatingPeak[],
  language: string | null | undefined,
  rating: number,
): boolean {
  const tier = tierIndex(rating);
  return peaks.some((p) =>
    p.language === language ? tierIndex(p.peak) > tier : tierIndex(p.peak) >= tier,
  );
}

/**
 * Aviso del marco de rango dentro de la celebración (al entrar al ranking o al llegar a un rango
 * nuevo): tu avatar con el marco del rango nuevo y «Ponérmelo», que lo equipa ahí mismo. Si ya lo
 * tenés puesto, sólo avisa que cambió de color. Si ese marco ya lo desbloqueaste en otro idioma, no
 * aparece. El servidor lo deja equipar estando posicionado.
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
  const peaks = useMyRatingPeaks();
  const equip = useEquipCosmetic();
  const [done, setDone] = useState(false);
  const wearing = profile?.frame_id === RANK_FRAME;
  const equipped = done || (wearing && !equip.isPending);
  // Ya lo tenía puesto antes de la partida: no hay nada que desbloquear, sólo subió de color.
  const upgradedOnly = wearing && !done;

  // Hasta saber si ya lo tenías, no se promete nada (si la consulta falla, se muestra como antes).
  if (!upgradedOnly && !done && peaks.isPending) return null;
  if (
    !upgradedOnly &&
    !done &&
    peaks.data &&
    rankFrameAlreadyUnlocked(peaks.data, profile?.target_language, rating)
  ) {
    return null;
  }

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
        <Text style={styles.title}>
          {upgradedOnly ? t.rankFrameUpgraded(tierLabel) : t.rankFrameUnlocked(tierLabel)}
        </Text>
        {equip.isError ? <Text style={styles.error}>{t.rankFrameError}</Text> : null}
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
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
  // El texto usa todo el ancho de la tarjeta (el botón va debajo), así se lee entero.
  body: { flex: 1, gap: 8, alignItems: 'flex-start' },
  title: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  error: { color: '#FCA5A5', fontSize: 12, fontWeight: '600' },
  equip: {
    minHeight: 36,
    minWidth: 104,
    borderRadius: 999,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  equipText: { color: '#1A1033', fontSize: 15, fontWeight: '900' },
  pressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },
  done: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 36 },
  doneText: { color: '#7CF5B0', fontSize: 15, fontWeight: '900' },
});
