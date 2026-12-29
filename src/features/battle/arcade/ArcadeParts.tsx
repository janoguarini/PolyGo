import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  FadeOutUp,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  ZoomIn,
} from 'react-native-reanimated';

import type { ArcadeAnswer, ChallengeKind, ChallengeView } from '@shared/arcade';

import { prefetchSpeech } from '@/features/learning/speech';
import { useStrings } from '@/i18n';
import { playSound, RANKED_VOLUME } from '@/lib/sounds';

import type { ArcadeClientState, ArcadeVerdict } from './arcadeState';
import { AudioBlitz } from './AudioBlitz';
import { ConnectBattle } from './ConnectBattle';
import { PictureBlitz } from './PictureBlitz';
import { SentenceRush } from './SentenceRush';
import { arcadeStrings } from './strings';
import { SwipeBattle } from './SwipeBattle';
import { arcade, arcadeRadii, arcadeText } from './theme';

/** Lo que comparten la Ranked (ArcadeStage) y la ronda de 30 segundos del Coach. */

const TITLES: Record<
  ChallengeKind,
  'swipeTitle' | 'connectTitle' | 'sentenceTitle' | 'audioTitle' | 'pictureTitle'
> = {
  swipe: 'swipeTitle',
  connect: 'connectTitle',
  sentence: 'sentenceTitle',
  audio: 'audioTitle',
  picture: 'pictureTitle',
};

/** El formato en pantalla. Entre uno y otro no hay transición: entra con un fundido corto. */
export function ArcadeGame({
  view,
  solved,
  pending,
  wrong,
  lines,
  onAnswer,
}: {
  view: ChallengeView;
  solved: ArcadeClientState['solved'];
  pending: ArcadeClientState['connectPending'];
  wrong: ArcadeClientState['connectWrong'];
  /** Renglones de la tarjeta de Swipe (la ronda del Coach trae frases enteras). */
  lines?: number;
  onAnswer: (answer: ArcadeAnswer) => void;
}) {
  const t = useStrings(arcadeStrings);
  return (
    <Animated.View key={view.index} entering={FadeIn.duration(110)} style={styles.fill}>
      <Text style={styles.kind}>{t[TITLES[view.kind]]}</Text>
      {view.kind === 'swipe' ? (
        <SwipeBattle view={view} lines={lines} onAnswer={onAnswer} />
      ) : view.kind === 'connect' ? (
        <ConnectBattle
          view={view}
          solved={solved}
          pending={pending}
          wrong={wrong}
          onAnswer={onAnswer}
        />
      ) : view.kind === 'sentence' ? (
        <SentenceRush view={view} onAnswer={onAnswer} />
      ) : view.kind === 'picture' ? (
        <PictureBlitz view={view} onAnswer={onAnswer} />
      ) : (
        <AudioBlitz view={view} onAnswer={onAnswer} />
      )}
    </Animated.View>
  );
}

/**
 * «+114 x2» en su franja, arriba del desafío, y se va. En los fallos muestra la respuesta un instante,
 * en la misma línea.
 */
export function VerdictFlash({
  verdict,
  lines = 1,
}: {
  verdict: ArcadeVerdict | null;
  /** Renglones de la respuesta. La ronda del Coach muestra frases enteras. */
  lines?: number;
}) {
  const t = useStrings(arcadeStrings);
  const reduceMotion = useReducedMotion();
  // El veredicto se ve hasta que vence su tiempo (se guarda cuál ya se escondió).
  const [hiddenId, setHiddenId] = useState(0);
  useEffect(() => {
    if (!verdict) return;
    const id = verdict.id;
    const timer = setTimeout(() => setHiddenId(id), verdict.correct ? 650 : 1_300);
    return () => clearTimeout(timer);
  }, [verdict]);
  const shown = verdict && verdict.id !== hiddenId ? verdict : null;
  if (!shown) return null;
  return (
    <Animated.View
      key={shown.id}
      entering={reduceMotion ? undefined : ZoomIn.duration(140)}
      exiting={reduceMotion ? undefined : FadeOutUp.duration(200)}
      style={[styles.flash, shown.correct ? styles.flashOk : styles.flashBad]}
      pointerEvents="none"
      accessibilityLiveRegion="polite"
    >
      {shown.correct ? (
        <Text style={[styles.flashPoints, shown.frenzy && styles.flashFrenzy]}>
          +{shown.points}
          {shown.multiplier > 1 ? (
            <Text style={styles.flashMult}>{`  x${shown.multiplier}`}</Text>
          ) : null}
        </Text>
      ) : (
        <>
          <Text style={styles.flashWrong}>
            {shown.tooFast ? t.tooFast : shown.comboBroken ? t.comboBroken : '✕'}
          </Text>
          {shown.solution && shown.kind !== 'connect' ? (
            <Text style={styles.flashSolution} numberOfLines={lines}>
              {shown.solution}
            </Text>
          ) : null}
        </>
      )}
    </Animated.View>
  );
}

/**
 * Baja el audio de los desafíos de escuchar apenas llegan (el servidor manda el actual y el
 * siguiente): cuando aparece en pantalla, suena al instante. Va dentro del SessionLanguageProvider
 * para usar la voz del idioma de la partida.
 */
export function AudioPrefetch({ challenges }: { challenges: Record<number, ChallengeView> }) {
  useEffect(() => {
    for (const c of Object.values(challenges)) if (c.kind === 'audio') prefetchSpeech(c.prompt);
  }, [challenges]);
  return null;
}

/** Entrada apenas perceptible del cartel del Frenesí: fundido y un 4 % de escala (sin rebote). */
const softIn = () => {
  'worklet';
  return {
    initialValues: { opacity: 0, transform: [{ scale: 0.96 }] },
    animations: {
      opacity: withTiming(1, { duration: 180 }),
      transform: [{ scale: withTiming(1, { duration: 220 }) }],
    },
  };
};

/** Frenesí: borde dorado que late mientras dura (no recibe toques). */
export function FrenzyBorder({ active }: { active: boolean }) {
  const reduceMotion = useReducedMotion();
  const glow = useSharedValue(0);
  useEffect(() => {
    if (!active) {
      glow.value = withTiming(0, { duration: 150 });
      return;
    }
    glow.value = reduceMotion
      ? withTiming(1, { duration: 0 })
      : withRepeat(
          withSequence(withTiming(1, { duration: 420 }), withTiming(0.45, { duration: 420 })),
          -1,
          true,
        );
  }, [active, reduceMotion, glow]);
  const border = useAnimatedStyle(() => ({ opacity: glow.value }));
  return <Animated.View pointerEvents="none" style={[styles.frenzyBorder, border]} />;
}

/**
 * Cartel del Frenesí: 1,6 s en la franja de arriba (debajo del marcador), sobre el «+114». No pausa
 * nada ni recibe toques. Vibración y sonido (volumen de Ranked) una sola vez al activarse: avisa que empieza el x2.
 */
export function FrenzyBanner({ active }: { active: boolean }) {
  const t = useStrings(arcadeStrings);
  const reduceMotion = useReducedMotion();
  const [banner, setBanner] = useState(false);
  const fired = useRef(false);

  useEffect(() => {
    if (!active || fired.current) return;
    fired.current = true;
    setBanner(true);
    playSound('streak3', { volume: RANKED_VOLUME });
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    const timer = setTimeout(() => setBanner(false), 1_600);
    return () => clearTimeout(timer);
  }, [active]);

  if (!banner) return null;
  return (
    <Animated.View
      pointerEvents="none"
      entering={reduceMotion ? undefined : softIn}
      exiting={reduceMotion ? undefined : FadeOut.duration(220)}
      style={styles.banner}
      accessibilityLiveRegion="assertive"
    >
      <Text style={styles.bannerTitle}>{t.frenzy}</Text>
      <Text style={styles.bannerSub}>{t.frenzySub}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  kind: { ...arcadeText.label, color: arcade.violetGlow, marginBottom: 4 },
  flash: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: arcadeRadii.pill,
    maxWidth: '100%',
  },
  flashOk: { backgroundColor: 'rgba(46,229,157,0.16)' },
  flashBad: { backgroundColor: 'rgba(255,77,109,0.18)' },
  flashPoints: { color: arcade.success, fontSize: 24, fontWeight: '900' },
  flashFrenzy: { color: arcade.gold },
  flashMult: { color: arcade.gold, fontSize: 17, fontWeight: '900' },
  flashWrong: { color: arcade.danger, fontSize: 18, fontWeight: '900' },
  flashSolution: { color: arcade.text, fontSize: 16, fontWeight: '700', flexShrink: 1 },
  frenzyBorder: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    margin: -12,
    borderRadius: 28,
    borderWidth: 4,
    borderColor: arcade.gold,
    shadowColor: arcade.gold,
    shadowOpacity: 0.9,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
  },
  banner: {
    position: 'absolute',
    alignSelf: 'center',
    top: -6,
    zIndex: 10,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: arcadeRadii.card,
    backgroundColor: arcade.gold,
    alignItems: 'center',
  },
  bannerTitle: {
    color: arcade.bgDeep,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '900',
    letterSpacing: 1,
  },
  bannerSub: { color: arcade.bgDeep, fontSize: 14, lineHeight: 18, fontWeight: '900' },
});
