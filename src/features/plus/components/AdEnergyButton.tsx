import { useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { PlayCircle } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { adsEnabled, rewardedEnergyAd, useAdsState, adsCanServe } from '@/features/ads';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';

import { CLAIM_RETRY_MS, adGiftAfterFailure, claimAdEnergy, startAdWatch } from '../adEnergy';
import type { EnergyNow } from '../unconfirmed';

import { energyStrings } from '../strings';

type Phase =
  'idle' | 'loading' | 'crediting' | 'done' | 'gift' | 'late' | 'not_ready' | 'try_again';

/** Cada cuánto y cuántas veces se vuelve a leer la energía después del video (la suma el servidor). */
const POLL_MS = 2_000;
const POLL_TRIES = 8;
/** Si al tocar todavía no hay video, se lo espera hasta esto mostrando «Cargando el video…». */
const WAIT_FOR_AD_MS = 10_000;
/** Y a la base, para saber si hay regalo: con mala señal no se suma otra espera larga. */
const GIFT_WAIT_MS = 3_000;

/** ¿Se le puede ofrecer un video? Con una lección sin guardar cuenta lo que tiene el servidor. */
export function useVideoOffer(view: EnergyNow): boolean {
  const canServe = useAdsState(adsCanServe);
  return adsEnabled && canServe && !view.plus && view.energy + (view.reserved ?? 0) < view.max;
}

/**
 * «Ver video · +1 de energía» (AdMob recompensado). Sólo aparece si hay anuncios, no es Plus, la
 * energía no está llena. Sin límite de videos por día (migración 20270202120000).
 *
 * Al instante: al tocar se pide un ticket al servidor y, cuando el SDK avisa que el video se vio
 * COMPLETO, se canjea (claim_ad_energy, adEnergy.ts) y la energía se suma ya. Si se cierra o se sale
 * antes de terminar, el SDK no da premio y no hay canje. Si el canje no se puede (sin red, cuenta en
 * revisión), la energía llega por el aviso de Google (admob-ssv) y acá se relee hasta que aparece.
 *
 * Sin video dos veces seguidas (la carga que se hace sola al abrir el panel también cuenta), la base
 * puede regalar 1 de energía, una vez por día.
 */
export function AdEnergyButton({
  view,
  lessonWaiting = false,
  savedAt = 0,
  onWatch,
}: {
  view: EnergyNow;
  /** La energía que llegue es para una lección sin guardar: «+1» recién si sobra. */
  lessonWaiting?: boolean;
  /** Momento (energyTick) en que se guardó esa lección, mientras se muestra la confirmación. */
  savedAt?: number;
  onWatch?: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(energyStrings);
  const qc = useQueryClient();
  const offer = useVideoOffer(view);
  // Lo que tiene el servidor: con una lección sin guardar, la energía del video se ve acá aunque ya
  // esté destinada a esa lección.
  const serverEnergy = view.energy + (view.reserved ?? 0);
  const [phase, setPhase] = useState<Phase>('idle');
  const [energyAtStart, setEnergyAtStart] = useState(serverEnergy);
  // La energía del video ya se usó (guardó una lección pendiente): se puede ver otro.
  const [seenEnergy, setSeenEnergy] = useState(serverEnergy);
  if (seenEnergy !== serverEnergy) {
    setSeenEnergy(serverEnergy);
    if (serverEnergy < seenEnergy) {
      setEnergyAtStart(serverEnergy);
      if (phase !== 'loading') setPhase('idle');
    }
  }
  const [seenSaved, setSeenSaved] = useState(savedAt);
  if (savedAt > seenSaved) {
    setSeenSaved(savedAt);
    if (phase !== 'loading') setPhase('idle');
  }

  // Deja el video cargado mientras el panel está abierto: al tocar, sale enseguida.
  useEffect(() => {
    if (offer) rewardedEnergyAd.preload();
  }, [offer]);

  // Después del video: se relee la energía hasta que el servidor la suma (o se avisa que tarda).
  const credited = phase === 'crediting' && serverEnergy > energyAtStart;
  useEffect(() => {
    if (phase !== 'crediting' || credited) return;
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      void qc.invalidateQueries({ queryKey: ['learning', 'energy'] });
      if (tries >= POLL_TRIES) {
        clearInterval(timer);
        setPhase('late');
      }
    }, POLL_MS);
    return () => clearInterval(timer);
  }, [phase, credited, qc]);

  // Ya está sumada, pero se está usando en la lección que faltaba guardar.
  const using = lessonWaiting && (credited || phase === 'done');
  if (!using && (credited || phase === 'done' || phase === 'gift' || phase === 'late')) {
    const ok = credited || phase !== 'late';
    return (
      <Text variant="caption" color={ok ? 'info' : 'textMuted'} align="center">
        {phase === 'gift' ? t.adGift : ok ? t.adDone : t.adLate}
      </Text>
    );
  }
  if (!offer && !using) return null;

  const busy = phase === 'loading' || phase === 'crediting' || using;
  /** Canjea el ticket; true si la energía ya se sumó. Un video muy corto se reintenta una vez. */
  const claimNow = async (ticket: string | null): Promise<boolean> => {
    if (!ticket) return false;
    try {
      let status = await claimAdEnergy(ticket);
      if (status === 'too_soon') {
        await new Promise((resolve) => setTimeout(resolve, CLAIM_RETRY_MS));
        status = await claimAdEnergy(ticket);
      }
      track('ad_energy_claim', { status });
      return status === 'granted';
    } catch {
      return false;
    }
  };
  /** No hubo video: +1 de regalo, «prueba una vez más» o el mensaje de siempre. */
  const withoutVideo = async (): Promise<Phase> => {
    const code = rewardedEnergyAd.lastError ?? 'timeout';
    let late = false;
    const answer = adGiftAfterFailure(rewardedEnergyAd.failedInARow, code, () => late).then(
      (status) => {
        if (status !== 'off') track('ad_gift', { result: status, code });
        return status;
      },
      () => {
        track('ad_gift', { result: 'error', code });
        return null;
      },
    );
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tooLong = new Promise<null>((resolve) => {
      timer = setTimeout(() => {
        late = true;
        resolve(null);
      }, GIFT_WAIT_MS);
    });
    const status = await Promise.race([answer, tooLong]);
    clearTimeout(timer);
    if (late) {
      // El regalo pudo haberse dado justo ahí: cuando conteste (o se corte), se vuelve a leer la energía.
      void answer.then(() => qc.invalidateQueries({ queryKey: ['learning', 'energy'] }));
    }
    return status === 'granted' ? 'gift' : status === 'ready' ? 'try_again' : 'not_ready';
  };
  const watch = async () => {
    if (busy) return;
    onWatch?.();
    setPhase('loading');
    setEnergyAtStart(serverEnergy);
    const startedAt = Date.now();
    // El ticket se pide en paralelo: no demora el video.
    const ticket = startAdWatch().catch(() => null);
    const result = await rewardedEnergyAd.show({ waitMs: WAIT_FOR_AD_MS });
    track('ad_show_result', {
      placement: 'energy',
      outcome: result.outcome,
      waited_ms: Date.now() - startedAt,
      code: result.outcome === 'error' ? result.error : (rewardedEnergyAd.lastError ?? undefined),
    });
    if (result.outcome === 'watched') {
      setPhase('crediting');
      if (await claimNow(await ticket)) {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setPhase((now) => (now === 'crediting' ? 'done' : now));
      }
      void qc.invalidateQueries({ queryKey: ['learning', 'energy'] });
    } else if (result.outcome === 'not_ready') {
      const next = await withoutVideo();
      if (next === 'gift') {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        void qc.invalidateQueries({ queryKey: ['learning', 'energy'] });
      }
      setPhase(next);
    } else setPhase('idle');
  };

  return (
    <View style={{ gap: spacing.xxs }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.adWatch}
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
            {phase === 'loading' ? t.adLoading : busy ? t.adCrediting : t.adWatch}
          </Text>
        </View>
      </Pressable>
      {phase === 'not_ready' || phase === 'try_again' ? (
        <Text variant="caption" color="textMuted" align="center">
          {phase === 'try_again' ? t.adTryAgain : t.adNotReady}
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
