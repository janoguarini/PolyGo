import { useQueryClient } from '@tanstack/react-query';
import { PlayCircle } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import type { EnergyView } from '@shared/energy';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { adsEnabled, rewardedEnergyAd, useAdsState, adsCanServe } from '@/features/ads';
import { useStrings } from '@/i18n';

import { useAdEnergyStatus } from '../api';
import { energyStrings } from '../strings';

type Phase = 'idle' | 'loading' | 'crediting' | 'late' | 'not_ready';

/** Cada cuánto y cuántas veces se vuelve a leer la energía después del video (la suma el servidor). */
const POLL_MS = 2_000;
const POLL_TRIES = 8;

/**
 * «Ver video · +1 de energía» (AdMob recompensado). Sólo aparece si hay anuncios, no es Plus, la
 * energía no está llena y quedan videos hoy (get_ad_energy_status, 3 por día). La app NUNCA suma la
 * energía: Google avisa al servidor (admob-ssv) y la base la acredita; acá sólo se vuelve a leer la
 * energía hasta que llega.
 */
export function AdEnergyButton({ view }: { view: EnergyView }) {
  const styles = useStyles();
  const t = useStrings(energyStrings);
  const qc = useQueryClient();
  const canServe = useAdsState(adsCanServe);
  const offer = adsEnabled && canServe && !view.plus && view.energy < view.max;
  const status = useAdEnergyStatus(offer);
  const [phase, setPhase] = useState<Phase>('idle');
  const [energyAtStart, setEnergyAtStart] = useState(view.energy);

  // Deja el video cargado mientras el panel está abierto: al tocar, sale enseguida.
  useEffect(() => {
    if (offer) rewardedEnergyAd.preload();
  }, [offer]);

  // Después del video: se relee la energía hasta que el servidor la suma (o se avisa que tarda).
  const credited = phase === 'crediting' && view.energy > energyAtStart;
  useEffect(() => {
    if (credited) void qc.invalidateQueries({ queryKey: ['learning', 'ad-energy'] });
  }, [credited, qc]);
  useEffect(() => {
    if (phase !== 'crediting' || credited) return;
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      void qc.invalidateQueries({ queryKey: ['learning', 'energy'] });
      if (tries >= POLL_TRIES) {
        clearInterval(timer);
        setPhase('late');
        void qc.invalidateQueries({ queryKey: ['learning', 'ad-energy'] });
      }
    }, POLL_MS);
    return () => clearInterval(timer);
  }, [phase, credited, qc]);

  const remaining = status.data?.remaining ?? 0;
  if (credited || phase === 'late') {
    return (
      <Text variant="caption" color={credited ? 'info' : 'textMuted'} align="center">
        {credited ? t.adDone : t.adLate}
      </Text>
    );
  }
  if (!offer || !status.data || remaining <= 0) return null;

  const busy = phase === 'loading' || phase === 'crediting';
  const watch = async () => {
    if (busy) return;
    setPhase('loading');
    setEnergyAtStart(view.energy);
    const result = await rewardedEnergyAd.show();
    if (result.outcome === 'watched') setPhase('crediting');
    else if (result.outcome === 'not_ready') {
      rewardedEnergyAd.preload();
      setPhase('not_ready');
    } else setPhase('idle');
  };

  return (
    <View style={{ gap: spacing.xxs }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${t.adWatch}. ${t.adLeft(remaining)}`}
        accessibilityState={{ busy, disabled: busy }}
        disabled={busy}
        onPress={() => void watch()}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        {busy ? (
          <ActivityIndicator color={colors.info} />
        ) : (
          <PlayCircle color={colors.info} size={20} />
        )}
        <View style={styles.flex}>
          <Text variant="bodyStrong" color="textStrong">
            {phase === 'loading' ? t.adLoading : phase === 'crediting' ? t.adCrediting : t.adWatch}
          </Text>
          <Text variant="caption">{t.adLeft(remaining)}</Text>
        </View>
      </Pressable>
      {phase === 'not_ready' ? (
        <Text variant="caption" color="textMuted" align="center">
          {t.adNotReady}
        </Text>
      ) : null}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      minHeight: 52,
      paddingHorizontal: spacing.md,
      borderRadius: radii.pill,
      borderWidth: 1.5,
      borderColor: colors.info,
      backgroundColor: 'rgba(34,211,238,0.08)',
    },
    pressed: { opacity: 0.8 },
    flex: { flex: 1 },
  }),
);
