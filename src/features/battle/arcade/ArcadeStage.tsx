import { WifiOff } from 'lucide-react-native';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import type { ArcadeAnswer } from '@shared/arcade';

import {
  SessionLanguageProvider,
  type SessionReadings,
} from '@/features/learning/SessionLanguageProvider';
import { useStrings } from '@/i18n';

import { ArcadeHud, type PartyStanding } from './ArcadeHud';
import { ArcadeGame, AudioPrefetch, FrenzyBanner, FrenzyBorder, VerdictFlash } from './ArcadeParts';
import { currentChallenge, frenzyActive } from './arcadeState';
import { arcadeStrings } from './strings';
import { arcade, arcadeRadii, arcadeText } from './theme';
import { myLine, opponentLine, opponentPlayer, remainingMs, type BattleState } from '../state';

/** Sala: tu puesto con el marcador que llegó (empates comparten puesto, como en el ranking final). */
function partyStanding(state: BattleState): PartyStanding | undefined {
  const mine = myLine(state);
  if (!mine || state.scores.length === 0) return undefined;
  const leader = state.scores.reduce((a, b) => (b.score > a.score ? b : a));
  return {
    rank: 1 + state.scores.filter((l) => l.score > mine.score).length,
    total: state.scores.length,
    myScore: mine.score,
    leaderName: state.players.find((p) => p.slot === leader.slot)?.username ?? '…',
    leaderScore: leader.score,
  };
}

/**
 * Partida de Word Rush en curso (motor interno «Arcade»). Jerarquía: tiempo → Tug of War → combo →
 * formato actual → veredicto. Entre formatos no hay transición: el siguiente ya está en memoria y entra
 * con un fundido corto. A los 60 s muestra «¡Tiempo!» hasta que llega el resultado.
 */
export function ArcadeStage({
  state,
  now,
  onAnswer,
  fallbackReadings,
}: {
  state: BattleState;
  now: number;
  onAnswer: (answer: ArcadeAnswer) => void;
  /** Pinyin o romaji de lo que se va a ver, por si las palabras del curso no bajaron (partida de prueba). */
  fallbackReadings?: SessionReadings;
}) {
  const t = useStrings(arcadeStrings);
  const a = state.arcade!;
  const left = remainingMs(state.endsAt, state.clockOffset, now) ?? 0;
  const frenzy = frenzyActive(a, state.endsAt, state.clockOffset, now);
  const view = currentChallenge(a);
  const me = state.players.find((p) => p.slot === state.yourSlot);
  const opponent = opponentPlayer(state);
  const standing = state.mode === 'party' ? partyStanding(state) : undefined;

  return (
    <SessionLanguageProvider fallbackReadings={fallbackReadings}>
      <AudioPrefetch challenges={a.challenges} />
      <View style={styles.stage}>
        <FrenzyBorder active={frenzy} />
        <ArcadeHud
          standing={standing}
          remainingMs={left}
          durationMs={a.durationMs}
          frenzy={frenzy}
          me={me}
          opponent={opponent}
          myScore={myLine(state)?.score ?? 0}
          opponentScore={opponentLine(state)?.score ?? 0}
          opponentConnected={state.mode === 'practice' || state.opponent.connected}
          combo={a.combo}
          multiplier={a.multiplier}
          verdictId={a.verdict?.id ?? 0}
          comboBroken={a.verdict?.comboBroken ?? false}
        />
        {state.online ? null : (
          <View style={styles.offline} accessibilityLiveRegion="polite">
            <WifiOff color={arcade.gold} size={16} />
            <Text style={styles.offlineText}>{t.reconnecting}</Text>
          </View>
        )}
        {/* Franja propia, debajo del marcador, para «+114 x2» / «✕ respuesta» y el cartel del Frenesí:
            nunca tapa la palabra ni los botones. */}
        <View style={styles.flashSlot}>
          <VerdictFlash verdict={a.verdict} />
          <FrenzyBanner active={frenzy} />
        </View>
        <View style={styles.game}>
          {left <= 0 ? (
            // El servidor cierra a los 60 s; hasta que llega el resultado no se puede responder.
            <Animated.View
              entering={FadeIn.duration(150)}
              style={[styles.fill, styles.center]}
              accessibilityLiveRegion="assertive"
            >
              <Text style={styles.timeUp}>{t.timeUp}</Text>
              <ActivityIndicator color={arcade.violetGlow} />
              <Text style={arcadeText.label}>{t.timeUpSub}</Text>
            </Animated.View>
          ) : view ? (
            <ArcadeGame
              view={view}
              solved={a.solved}
              pending={a.connectPending}
              wrong={a.connectWrong}
              onAnswer={onAnswer}
            />
          ) : (
            <View style={[styles.fill, styles.center]}>
              <ActivityIndicator color={arcade.violetGlow} />
              <Text style={arcadeText.label}>{t.waiting}</Text>
            </View>
          )}
        </View>
      </View>
    </SessionLanguageProvider>
  );
}

const styles = StyleSheet.create({
  stage: { flex: 1, gap: 14 },
  // Margen abajo: el desafío queda centrado un poco más arriba (no pegado al fondo).
  game: { flex: 1, paddingBottom: 56 },
  fill: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center', gap: 8 },
  timeUp: { color: arcade.gold, fontSize: 44, fontWeight: '900', textAlign: 'center' },
  offline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    alignSelf: 'center',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: arcadeRadii.pill,
    backgroundColor: arcade.cardRaised,
    borderWidth: 1,
    borderColor: arcade.goldDeep,
  },
  offlineText: { color: arcade.text, fontSize: 13, fontWeight: '800' },
  // Altura fija: el cartel aparece y se va sin mover el desafío de lugar.
  flashSlot: { height: 40, alignItems: 'center', justifyContent: 'center' },
});
