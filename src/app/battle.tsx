import { router, useLocalSearchParams } from 'expo-router';
import { Search, Send, Share2, Swords, X } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  BackHandler,
  Pressable,
  Share,
  StyleSheet,
  Text as RNText,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { ArcadeAnswer } from '@shared/arcade';

import { gameLink } from '@shared/gameLink';
import { languageConfig } from '@shared/languages';
import {
  WORD_RUSH,
  isPartyDifficulty,
  type BattleMode,
  type ErrorCode,
  type PartyDifficulty,
  type PublicPlayer,
} from '@shared/protocol';
import { isPlaced } from '@shared/ranking';

import {
  Button,
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
  RankEmblemForRating,
  Screen,
  Text,
  colors,
  spacing,
  useTheme,
} from '@/design-system';
import {
  ArcadeLobby,
  PendingGlow,
  PlayerBanner,
  VersusDivider,
  WaitingBanner,
} from '@/features/battle/arcade/ArcadeLobby';
import { ArcadeSearching } from '@/features/battle/arcade/ArcadeSearching';
import { ArcadeStage } from '@/features/battle/arcade/ArcadeStage';
import { arcade, arcadeText } from '@/features/battle/arcade/theme';
import {
  battleGivesXp,
  battleXp,
  isRankedSearch,
  matchLabel,
  ratingNote,
} from '@/features/battle/labels';
import { rankedDisabled, rankedOpen } from '@/features/battle/availability';
import { battleErrorMessage, battleServerConfigured } from '@/features/battle/client';
import { usesArcadeShell } from '@/features/battle/format';
import { playerLook } from '@/features/battle/rivalLook';
import { BattleHud } from '@/features/battle/components/BattleHud';
import { BattleResult } from '@/features/battle/components/BattleResult';
import { withPacedAd } from '@/features/ads';
import { AdActivityRecorder } from '@/features/ads/AdActivity';
import { QuestionCard } from '@/features/battle/components/QuestionCard';
import {
  isRated,
  myLine,
  opponentLine,
  opponentPlayer,
  remainingMs,
  type BattleState,
} from '@/features/battle/state';
import { useBattleStore } from '@/features/battle/store';
import { useBattleSession, useNow } from '@/features/battle/useBattleSession';
import { battleStrings, cancelStrings } from '@/features/battle/strings';
import { useLocalBattleSession, type ChallengeRole } from '@/features/battle/useLocalBattleSession';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { ChallengeDifficultyPicker } from '@/features/friends/components/ChallengeDifficultyPicker';
import { ChallengeLanguagePicker } from '@/features/friends/components/ChallengeLanguagePicker';
import { SessionLanguageProvider } from '@/features/learning/SessionLanguageProvider';
import { useSpeechLanguage } from '@/features/learning/speech';
import { useMyProfile, usePublicProfile } from '@/features/profile/hooks';
import { trackSmartLinkCreated } from '@/features/referrals/smartLinks';
import { useXp, type XpState } from '@/features/xp/api';
import { useRankedGrantsToday } from '@/features/xp/grantsToday';
import { useLevelUpGate } from '@/features/xp/useLevelUpGate';
import { XpRewardCard } from '@/features/xp/XpRewardCard';
import { useRankLabels } from '@/features/ranked/strings';
import { getStrings, useInterfaceLanguage, useStrings } from '@/i18n';
import { recordPractice } from '@/features/reminders/practiceLog';
import { battleCountsForStreak, useRecordBattleStreak } from '@/features/battle/battleStreak';
import { useCelebrationGate } from '@/features/learning/useCelebrationGate';
import { track } from '@/lib/analytics';
import { battleScreenStrings } from '@/i18n/screens/battle';
import { partyStrings } from '@/i18n/screens/party';
import { languageShortName } from '@/i18n/languages';
import { challengeFriendStrings } from '@/i18n/screens/challenge-friend';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';

function RankedUnavailable({ language }: { language: string }) {
  const t = useStrings(battleScreenStrings);
  return (
    <Screen edges={['top', 'bottom']} scroll={false}>
      <EmptyState
        title={t.noMatchesIn(language)}
        message={t.noMatchesBody}
        actionLabel={t.back}
        onAction={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      />
    </Screen>
  );
}

/**
 * Esta build no tiene un servidor de partidas válido (EXPO_PUBLIC_BATTLE_SERVER_URL falta o es
 * inválida). En preview/production no se reemplaza por el Ranked legacy: se avisa. Los desafíos con
 * amigos siguen disponibles porque no pasan por el servidor de partidas.
 */
function RankedServerUnavailable() {
  const t = useStrings(battleScreenStrings);
  const title = useStrings(battleStrings).rankedUnavailableTitle;
  return (
    <Screen edges={['top', 'bottom']} scroll={false}>
      <EmptyState
        title={title}
        message={__DEV__ ? t.serverMissingDev : t.serverMissing}
        actionLabel={t.back}
        onAction={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      />
    </Screen>
  );
}

/**
 * Con servidor de partidas: ranked entre personas (y bots). Sin servidor, sólo en desarrollo: contra
 * bots en el teléfono (Ranked legacy). Si Ranked está deshabilitado, MatchBattle no se monta.
 */
const useSession = battleServerConfigured ? useBattleSession : useLocalBattleSession;

export default function BattleScreen() {
  const params = useLocalSearchParams<{
    mode?: string;
    challenge?: string;
    code?: string;
    /** Desafío dirigido: id y nombre del amigo invitado. */
    friend?: string;
    friendName?: string;
    /** Modo elegido en /challenge-friend (hoy siempre word_rush). */
    game?: string;
    /** Idioma elegido para el desafío en /challenge-friend (puede no ser el que estudia). */
    language?: string;
    /** Dificultad elegida al crear el código en /challenge-friend (como en las salas). */
    difficulty?: string;
  }>();
  const me = useMyProfile().data;
  const isChallenge = params.challenge === 'host' || Boolean(params.code);
  // Idiomas en preparación: no hay Ranked. Los desafíos van en el idioma elegido al
  // crearlos (siempre uno con partidas; la base lo controla), no en el del perfil.
  if (!isChallenge && me && !rankedOpen(me)) {
    return <RankedUnavailable language={me.profile.target_language} />;
  }
  if (params.challenge === 'host') {
    return (
      <ChallengeBattle
        challenge={{
          role: 'host',
          inviteeId: params.friend,
          language: params.language,
          difficulty: isPartyDifficulty(params.difficulty) ? params.difficulty : undefined,
        }}
        inviteeName={params.friend ? params.friendName : undefined}
      />
    );
  }
  if (params.code) {
    return <ChallengeBattle key={params.code} challenge={{ role: 'guest', code: params.code }} />;
  }
  // Ranked y Práctica sin servidor de partidas válido: aviso, nunca el sistema legacy en silencio.
  if (rankedDisabled) return <RankedServerUnavailable />;
  return <MatchBattle mode={params.mode === 'practice' ? 'practice' : 'ranked'} />;
}

interface Session {
  ready: () => void;
  /** Opción elegida o texto escrito (formato clásico de 75 s: desafíos con amigos). */
  answer: (choice: number | string) => void;
  /** Word Rush (motor interno Arcade, sólo con el servidor de partidas). */
  arcadeAnswer?: (answer: ArcadeAnswer) => void;
  leave: () => void;
  /** Esperando con un código: cambiar idioma o dificultad (siempre el mismo código). */
  updateChallenge?: ChallengeUpdate;
  /** Sala 1 vs 1: el anfitrión la arranca; y del resultado, de vuelta a la sala. */
  startRoom?: StartRoom;
  roomBack?: () => void;
}

type StartRoom = () => Promise<ErrorCode | 'connection' | null>;

/** Devuelve si se pudo (el idioma se guarda en la base: puede fallar). */
type ChallengeUpdate = (settings: {
  language?: string;
  difficulty?: PartyDifficulty;
}) => Promise<boolean>;

/**
 * Ranked y práctica: Word Rush con el servidor de partidas. Si no aparece una persona, el servidor pone
 * un bot de tu nivel a los pocos segundos (con o sin ELO según el cupo de calibración).
 */
function MatchBattle({ mode }: { mode: BattleMode }) {
  const session = useSession();
  return (
    <BattleView
      session={session}
      rankedRoute={mode === 'ranked'}
      onStart={(m) => session.start(m ?? mode)}
    />
  );
}

/**
 * Desafío a un amigo: con servidor de partidas, la MISMA partida que Ranked (Word Rush de 60 s con los
 * microjuegos), sin ELO. Sin servidor (sólo en desarrollo), la partida clásica por Supabase. Jugar
 * otra = crear un desafío nuevo.
 */
const useChallengeSession = battleServerConfigured ? useBattleSession : useLocalBattleSession;

function ChallengeBattle({
  challenge,
  inviteeName,
}: {
  challenge: ChallengeRole;
  inviteeName?: string;
}) {
  const session = useChallengeSession();
  // Otra partida: a quien invitaste lo volvés a invitar; con código, un código nuevo (en el mismo
  // idioma de la partida que acaban de jugar; la dificultad la fija quien crea el código).
  const again = (): ChallengeRole =>
    challenge.role === 'host'
      ? challenge
      : { role: 'host', language: useBattleStore.getState().languageCode ?? undefined };
  return (
    <BattleView
      session={session}
      inviteeName={inviteeName}
      onStart={(_, isAgain) => {
        // Sala 1 vs 1: «Volver a la sala» (mismo código, el anfitrión arranca otra).
        const back = (session as Partial<Pick<Session, 'roomBack'>>).roomBack;
        if (isAgain && useBattleStore.getState().room && back) return back();
        session.start('ranked', isAgain ? again() : challenge);
      }}
    />
  );
}

function BattleView({
  session,
  inviteeName,
  rankedRoute = false,
  onStart,
}: {
  session: Session;
  inviteeName?: string;
  /** Se entró a buscar partida Ranked: desde el primer instante se ve «Buscando rival». */
  rankedRoute?: boolean;
  /** again: el usuario pidió otra partida (no es el arranque al montar). */
  onStart: (mode: BattleMode | undefined, again: boolean) => void;
}) {
  useTheme();
  const t = useStrings(battleScreenStrings);
  const state = useBattleStore();
  const now = useNow();
  const myProfile = useMyProfile().data?.profile;
  // Amistoso en otro idioma: mientras dura, la voz habla ese idioma; al salir, vuelve al del perfil.
  const battleLanguage = state.languageCode;
  const profileLanguage = myProfile?.target_language;
  // Siempre el de la partida (aunque sea el del perfil): otra pantalla pudo dejar la voz en otro
  // idioma, y entonces el italiano sonaba con la voz del teléfono en inglés.
  useSpeechLanguage(battleLanguage ?? profileLanguage);
  // XP de antes de cada partida (para mostrar cuánto se ganó en el resultado). Se toma mientras se
  // juega; el servidor la acredita al liquidar.
  const xp = useXp();
  const [xpBefore, setXpBefore] = useState<{ battleId: string; xp: XpState | null } | null>(null);
  // Las ranked que ya dieron XP hoy, antes de ésta: queda fija al terminar (después la cuenta la incluye).
  const rankedNow = useRankedGrantsToday();
  const [rankedBefore, setRankedBefore] = useState(rankedNow);
  if (state.phase !== 'finished' && rankedBefore !== rankedNow) setRankedBefore(rankedNow);
  if (
    state.battleId &&
    state.phase !== 'finished' &&
    xp.data !== undefined &&
    xpBefore?.battleId !== state.battleId
  ) {
    setXpBefore({ battleId: state.battleId, xp: xp.data });
  }

  // Analítica: partida empezada y terminada (una vez por partida).
  const playingId = state.phase === 'playing' ? state.battleId : null;
  useEffect(() => {
    if (!playingId) return;
    const s = useBattleStore.getState();
    track('battle_started', { mode: s.mode, friendly: Boolean(s.friendly) });
  }, [playingId]);
  const finish = state.result;
  // Las partidas guardadas también suman a la racha; si la extienden, festejo antes de salir o jugar otra.
  const streak = useRecordBattleStreak();
  const celebration = useCelebrationGate(streak);
  const recordStreak = streak.mutate;
  useEffect(() => {
    if (!finish) return;
    const me = finish.players.find((p) => p.slot === finish.yourSlot);
    if (battleCountsForStreak(finish)) recordStreak(finish.battleId);
    void recordPractice();
    track('battle_finished', {
      mode: finish.mode,
      status: finish.status,
      friendly: Boolean(finish.friendly),
      outcome: me?.outcome ?? null,
      vs_bot: finish.players.some((p) => p.slot !== finish.yourSlot && p.isBot),
      correct: me?.correct,
      answered: me?.answered,
    });
  }, [finish, recordStreak]);

  useEffect(() => {
    onStart(undefined, false);
    // Sólo al montar: después el usuario elige "jugar otra" o "practicar".
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const exit = useCallback(() => {
    const current = useBattleStore.getState();
    // En plena partida, abandonar es perder: se confirma en Ranked con ELO y en los amistosos.
    if (
      current.phase === 'playing' &&
      (current.friendly || (current.mode === 'ranked' && current.rating !== 'unrated'))
    ) {
      const s = getStrings(battleScreenStrings);
      Alert.alert(s.leaveTitle, current.friendly ? s.leaveFriendly : s.leaveRanked, [
        { text: s.keepPlaying, style: 'cancel' },
        {
          text: s.forfeit,
          style: 'destructive',
          onPress: () => {
            session.leave();
            leaveScreen();
          },
        },
      ]);
      return;
    }
    session.leave();
    leaveScreen();
  }, [session]);

  // Botón atrás de Android: mismo criterio que la X.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      exit();
      return true;
    });
    return () => sub.remove();
  }, [exit]);

  // Si subiste de nivel, las pantallas de nivel van antes de jugar otra o de salir.
  const xpPrior = finish && xpBefore?.battleId === finish.battleId ? xpBefore.xp : undefined;
  const predictedGain =
    finish && xpPrior ? battleXp(finish, rankedBefore, xpPrior.ranked_after_cap) : undefined;
  const levelUp = useLevelUpGate({
    before: xpPrior,
    predictedGain,
    actions: {
      again: celebration.guard(() => onStart(state.mode, true), { staysHere: true }),
      exit: celebration.guard(exit),
    },
    staysHere: 'again',
  });

  if (celebration.screen) return celebration.screen;
  if (levelUp.screen) return levelUp.screen;

  // Word Rush: desde el rival encontrado hasta el «¡Tiempo!», pantalla completa oscura (la misma
  // identidad que el juego, sin saltos de tema). La práctica sola entra directo a la cuenta regresiva.
  // La búsqueda de Ranked también va con la identidad oscura (ArcadeSearching), y desde el primer
  // instante: mientras conecta y entra a la cola ya se ve «Buscando rival» (sin «Preparando…»).
  const rankedSearch = isRankedSearch(state, rankedRoute);
  // Los amistosos que el servidor juega en Arcade (60 s) van a la misma pantalla que Ranked, con sus
  // reglas; los del formato clásico (sin servidor), a la pantalla clásica de 75 s (format.ts).
  const wordRushShell = usesArcadeShell({
    arcadeCapable: session.arcadeAnswer !== undefined,
    friendly: state.friendly,
    hasArcade: state.arcade !== null,
    phase: state.phase,
    rankedSearch,
  });
  if (wordRushShell && session.arcadeAnswer) {
    return (
      <View style={styles.arcadeRoot}>
        <SafeAreaView edges={['top', 'bottom']} style={styles.arcadeSafe}>
          <View style={styles.topBar}>
            <RNText style={arcadeText.label}>{matchLabel(state, t)}</RNText>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={state.phase === 'playing' ? t.forfeit : t.exit}
              accessibilityHint={
                state.phase === 'playing' && isRated(state) ? t.forfeitHint : t.exitHint
              }
              onPress={exit}
              hitSlop={12}
              style={styles.arcadeExit}
            >
              <X color={arcade.muted} size={20} />
            </Pressable>
          </View>
          {rankedSearch ? (
            <ArcadeSearching waitedMs={state.queue?.waitedMs ?? 0} onCancel={exit} />
          ) : state.phase === 'playing' && state.arcade ? (
            <ArcadeStage state={state} now={now} onAnswer={session.arcadeAnswer} />
          ) : state.arcade ? (
            <ArcadeLobby
              state={state}
              now={now}
              onReady={session.ready}
              myLook={{
                avatarId: myProfile?.avatar_id,
                frameId: myProfile?.frame_id,
                backgroundId: myProfile?.background_id,
                level: xp.data?.level,
              }}
            />
          ) : (
            <View style={styles.arcadeLoading}>
              <ActivityIndicator color={arcade.violetGlow} />
              <RNText style={arcadeText.label}>{t.preparing}</RNText>
            </View>
          )}
        </SafeAreaView>
      </View>
    );
  }

  return (
    <Screen edges={['top', 'bottom']}>
      {/* En el resultado no va la barra (modo + Salir): así «Analiza tus N errores» se ve sin
          desplazar; para salir está «Volver» abajo. */}
      {state.phase === 'finished' && state.result ? null : (
        <View style={styles.topBar}>
          <Text variant="overline">{matchLabel(state, t)}</Text>
          <Button
            label={state.phase === 'playing' ? t.forfeit : t.exit}
            variant="ghost"
            icon={<X color={colors.textMuted} size={18} />}
            onPress={celebration.guard(exit)}
            accessibilityHint={
              state.phase === 'playing' && isRated(state) ? t.forfeitHint : t.exitHint
            }
          />
        </View>
      )}
      <Body
        state={state}
        now={now}
        onReady={session.ready}
        onAnswer={session.answer}
        onRetry={levelUp.guard('again')}
        onExit={levelUp.guard('exit')}
        inviteeName={inviteeName}
        xpBefore={xpPrior}
        predictedGain={predictedGain}
        onUpdateChallenge={session.updateChallenge}
        onStartRoom={session.startRoom}
      />
    </Screen>
  );
}

/** Alto de las tarjetas en la espera del desafío directo: grandes, y todo entra sin desplazar. */
const INVITE_BANNER = 152;

/** Si se entró por un link de desafío no hay pantalla anterior: vuelve a Ranked. */
function leaveScreen() {
  if (router.canGoBack()) router.back();
  else router.replace('/ranked');
}

interface BodyProps {
  state: BattleState;
  now: number;
  onReady: () => void;
  onAnswer: (choice: number | string) => void;
  onRetry: () => void;
  onExit: () => void;
  inviteeName?: string;
  /** XP de antes de la partida que terminó. */
  xpBefore?: XpState | null;
  /** XP que da la partida según las reglas (battleXp): se ve al instante. */
  predictedGain?: number;
  onUpdateChallenge?: ChallengeUpdate;
  onStartRoom?: StartRoom;
}

function Body({
  state,
  now,
  onReady,
  onAnswer,
  onRetry,
  onExit,
  inviteeName,
  xpBefore,
  predictedGain,
  onUpdateChallenge,
  onStartRoom,
}: BodyProps) {
  useTheme();
  const t = useStrings(battleScreenStrings);
  const cancelMessages = useStrings(cancelStrings);
  const me = state.players.find((p) => p.slot === state.yourSlot);
  const opponent = opponentPlayer(state);
  const mine = useMyProfile().data;
  const myRating = mine?.rating;

  switch (state.phase) {
    case 'idle':
    case 'connecting':
      return <LoadingState label={t.preparing} />;

    case 'error':
      if (state.friendly && state.errorCode === 'challenge_declined') {
        return (
          <EmptyState
            title={t.declinedTitle(inviteeName)}
            message={battleErrorMessage('challenge_declined')}
            actionLabel={t.back}
            onAction={onExit}
          />
        );
      }
      if (state.friendly && state.errorCode?.startsWith('challenge_')) {
        return (
          <EmptyState
            title={t.challengeFailedTitle}
            message={battleErrorMessage(state.errorCode)}
            actionLabel={t.createOwnChallenge}
            onAction={onRetry}
          />
        );
      }
      return (
        <ErrorState
          message={battleErrorMessage(state.errorCode ?? 'connection')}
          onRetry={state.errorCode === 'protocol_mismatch' ? undefined : onRetry}
        />
      );

    case 'searching': {
      if (state.challenge)
        return (
          <ChallengeWaiting
            code={state.challenge.code}
            challenge={state.challenge}
            room={state.room}
            inviteeName={inviteeName}
            onExit={onExit}
            onUpdate={onUpdateChallenge}
            onStartRoom={onStartRoom}
          />
        );
      const waited = state.queue?.waitedMs ?? 0;
      const mm = Math.floor(waited / 60_000);
      const ss = String(Math.floor(waited / 1000) % 60).padStart(2, '0');
      // Primero una persona de tu nivel; si no aparece, el servidor pone un bot a los pocos segundos
      // (sin ELO si ya usaste las partidas de calibración). No hay que elegir nada.
      return (
        <View style={styles.center}>
          <Card style={styles.searchCard}>
            <Search color={colors.primaryBright} size={40} />
            <Text variant="title" align="center">
              {t.searching}
            </Text>
            <Text variant="stat" align="center" accessibilityLabel={t.waitingA11y(mm, ss)}>
              {mm}:{ss}
            </Text>
            <Text color="textMuted" align="center">
              {t.searchingSub(null)}
            </Text>
          </Card>
          <Button label={t.cancelSearch} variant="ghost" onPress={onExit} />
        </View>
      );
    }

    case 'found': {
      const left = remainingMs(state.readyDeadline, state.clockOffset, now);
      return (
        <View style={styles.center}>
          <Text variant="title" align="center">
            {t.opponentFound}
          </Text>
          <View style={styles.versus}>
            <PlayerBadge
              username={t.you}
              avatarId={me?.avatarId}
              avatarPath={me?.avatarPath}
              frameId={me?.frameId}
              rating={me?.rating}
              placed={myRating ? isPlaced(myRating) : true}
            />
            <Swords color={colors.primaryBright} size={32} />
            <PlayerBadge
              username={opponent?.username ?? '…'}
              avatarId={playerLook(opponent).avatarId ?? undefined}
              avatarPath={opponent?.avatarPath}
              frameId={playerLook(opponent).frameId}
              rating={opponent?.rating}
              placed={opponent?.isBot || (opponent?.gamesPlayed ?? 0) > 0}
            />
          </View>
          {/* Formato clásico de 75 s (sin servidor de partidas): Arcade se presenta en ArcadeLobby. */}
          <Text color="textMuted" align="center">
            {t.rules}
          </Text>
          {ratingNote(state, t) ? (
            <Text variant="bodyStrong" align="center">
              {ratingNote(state, t)}
            </Text>
          ) : null}
          <Button
            label={state.iAmReady ? t.waitingOpponent : t.ready}
            size="lg"
            disabled={state.iAmReady}
            onPress={onReady}
          />
          {left !== null ? (
            <Text variant="caption" align="center">
              {t.confirmIn(Math.ceil(left / 1000))}
            </Text>
          ) : null}
        </View>
      );
    }

    case 'countdown': {
      const left = remainingMs(state.startsAt, state.clockOffset, now);
      return (
        <View style={styles.center}>
          {left === null ? (
            <LoadingState label={t.preparing} />
          ) : (
            <Text
              variant="display"
              align="center"
              style={styles.countdown}
              accessibilityLiveRegion="polite"
            >
              {left > 0 ? Math.ceil(left / 1000) : t.go}
            </Text>
          )}
        </View>
      );
    }

    case 'playing': {
      const left = remainingMs(state.endsAt, state.clockOffset, now) ?? 0;
      const grace = state.opponent.connected
        ? null
        : remainingMs(state.opponent.graceEndsAt, state.clockOffset, now);
      return (
        <View style={styles.gap}>
          <BattleHud
            remainingMs={left}
            durationMs={WORD_RUSH.durationMs}
            me={me}
            myLine={myLine(state)}
            opponent={opponent}
            opponentLine={opponentLine(state)}
            opponentGraceMs={grace}
          />
          {left <= 0 ? (
            <LoadingState label={t.timeUp} />
          ) : state.question ? (
            <SessionLanguageProvider>
              <QuestionCard
                question={state.question}
                feedback={state.feedback}
                streak={state.streak}
                disabled={state.answering}
                onAnswer={onAnswer}
              />
            </SessionLanguageProvider>
          ) : state.feedback || state.answering ? null : (
            <LoadingState label={t.allAnswered} />
          )}
        </View>
      );
    }

    case 'finished':
      return state.result ? (
        <>
          {/* Ranked (no amistosos ni práctica) cuenta para el intersticial: cada 3, al salir. */}
          {state.result.mode === 'ranked' && !state.result.friendly ? (
            <AdActivityRecorder kind="ranked" sessionKey={state.result.battleId} />
          ) : null}
          <BattleResult
            result={state.result}
            onPlayAgain={withPacedAd(() => onRetry())}
            playAgainLabel={state.room ? t.backToRoom : undefined}
            onExit={withPacedAd(onExit)}
            language={state.languageCode ?? mine?.profile.target_language ?? null}
            reward={
              // Sólo las ranked con ELO dan XP (ganar o perder); el resultado ya llega liquidado.
              battleGivesXp(state.result) ? (
                <XpRewardCard before={xpBefore} predictedGain={predictedGain} saved compact />
              ) : null
            }
          />
        </>
      ) : null;

    case 'cancelled':
      return (
        <EmptyState
          title={state.cancelReason ? t.cancelledTitle : t.missedEndTitle}
          message={state.cancelReason ? cancelMessages[state.cancelReason] : t.missedEndBody}
          actionLabel={
            state.friendly
              ? t.newChallenge
              : state.mode === 'practice' || state.mode === 'bot_practice'
                ? t.practiceAgain
                : t.findAnother
          }
          onAction={onRetry}
        />
      );
  }
}

/** Quien desafía espera con el código a la vista y lo puede compartir. */
function ChallengeWaiting({
  code,
  challenge,
  room,
  inviteeName,
  onExit,
  onUpdate,
  onStartRoom,
}: {
  code: string;
  challenge: BattleState['challenge'];
  /** Sala 1 vs 1 (con el servidor de partidas nuevo): quién está y qué se eligió. */
  room: BattleState['room'];
  inviteeName?: string;
  onExit: () => void;
  /** Cambiar idioma o dificultad mientras se espera (sólo con el servidor de partidas). */
  onUpdate?: ChallengeUpdate;
  onStartRoom?: StartRoom;
}) {
  useTheme();
  const t = useStrings(battleScreenStrings);
  const cf = useStrings(challengeFriendStrings);
  const p = useStrings(partyStrings);
  const ui = useInterfaceLanguage();
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  // El idioma del desafío (el elegido al crearlo) o, sin dato, el que estudia; y el amigo invitado.
  const params = useLocalSearchParams<{ language?: string; friend?: string }>();
  const chosen = params.language;
  // Perfil público del amigo invitado (foto, marco, fondo, país): su tarjeta como en Ranked.
  const invitee = usePublicProfile(inviteeName ? params.friend : undefined);
  const profile = useMyProfile().data;
  const me = profile?.profile;
  const myRating = profile?.rating;
  const myLevel = useXp().data?.level;
  const studied = me?.target_language;
  // Código de invitación de quien comparte: el enlace lo lleva para atribuir a quien se instale.
  const myRef = me?.public_code ?? null;
  const language = languageConfig(challenge?.language ?? chosen ?? studied).code;
  // Idioma tocado en esta pantalla (hasta que llega el código nuevo con ese idioma).
  const [pickedLanguage, setPickedLanguage] = useState<string | null>(null);
  const share = useCallback(() => {
    const link = gameLink(code, myRef);
    void Share.share({
      message: t.shareMessage(code, language, link),
    }).catch(() => {});
    trackSmartLinkCreated('challenge', Boolean(myRef));
  }, [code, language, t, myRef]);
  // ELO en el idioma del desafío (sólo si es el que estudia: es el que trae el perfil).
  const myLanguageRating = language === studied ? myRating : undefined;
  // Mi tarjeta, igual en el desafío directo y en la sala con código.
  const myBanner = (player: PublicPlayer | null, height?: number) => (
    <PlayerBanner
      compact={!height}
      height={height}
      name={me?.username ?? t.you}
      player={
        player ?? {
          slot: 1,
          username: me?.username ?? t.you,
          avatarId: me?.avatar_id ?? 'fox',
          avatarPath: me?.avatar_path ?? null,
          frameId: me?.frame_id ?? null,
          rating: myLanguageRating?.rating ?? 0,
          gamesPlayed: myLanguageRating?.games_played ?? 0,
          country: me?.region ?? null,
        }
      }
      override={{
        avatarId: me?.avatar_id,
        frameId: me?.frame_id,
        backgroundId: me?.background_id,
        level: myLevel,
      }}
    />
  );
  if (inviteeName) {
    // Desafío directo: como «¡Rival encontrado!» de Ranked, con tu amigo abajo esperando que acepte.
    const friend = invitee.data;
    // Tarjetas grandes y la pantalla entera: el versus arriba, el aviso y «Cancelar» abajo.
    return (
      <View style={styles.inviteLobby}>
        <View style={styles.inviteVersus}>
          {myBanner(null, INVITE_BANNER)}
          <VersusDivider big />
          {friend ? (
            <PendingGlow>
              <PlayerBanner
                height={INVITE_BANNER}
                name={friend.username}
                pending={t.inviteSentShort}
                player={{
                  slot: 2,
                  username: friend.username,
                  avatarId: friend.avatar_id,
                  avatarPath: friend.avatar_path ?? null,
                  frameId: friend.frame_id ?? null,
                  rating: friend.rating?.rating ?? 0,
                  gamesPlayed: friend.rating?.games_played ?? 0,
                  country: friend.region ?? null,
                }}
                override={{ backgroundId: friend.background_id ?? null }}
              />
            </PendingGlow>
          ) : (
            <WaitingBanner height={INVITE_BANNER} label={`@${inviteeName}`} />
          )}
        </View>
        <View style={styles.inviteCard}>
          <View style={styles.inviteHead}>
            <View style={styles.inviteIcon}>
              <Send color={arcade.gold} size={18} />
            </View>
            <Text style={styles.inviteTitle} numberOfLines={1} adjustsFontSizeToFit>
              {t.waitingFor(inviteeName)}
            </Text>
          </View>
          <Text style={styles.inviteBody}>{t.inviteSent}</Text>
          <Text variant="caption" align="center">
            {t.inviteNote}
          </Text>
        </View>
        <Button label={t.cancelInvite} variant="ghost" onPress={onExit} />
      </View>
    );
  }
  // Sala 1 vs 1 con código: como «¡Rival encontrado!» de Ranked (tú arriba, VS, el rival o su lugar
  // vacío). El anfitrión elige idioma y dificultad y la arranca; el amigo ve lo elegido y espera.
  const isHost = room ? room.isHost : true;
  const difficulty = room?.difficulty ?? challenge?.difficulty ?? 'auto';
  // Idioma tocado que la base todavía no confirmó: se ve elegido, pero no se comparte hasta que quede.
  const saving = isHost && pickedLanguage !== null && pickedLanguage !== language;
  const shownLanguage = isHost ? (pickedLanguage ?? language) : (room?.languageCode ?? language);

  const mine = room ? (room.isHost ? room.host : room.guest) : null;
  const other = room ? (room.isHost ? room.guest : room.host) : null;
  const canStart = isHost && other !== null && !room?.playing && !starting && !saving;
  const startNow = () => {
    if (!onStartRoom) return;
    setStarting(true);
    setStartError(null);
    void onStartRoom().then((err) => {
      setStarting(false);
      if (err) setStartError(battleErrorMessage(err));
    });
  };
  return (
    <View style={styles.hostLobby}>
      <View style={styles.versusStack}>
        {myBanner(mine)}
        <VersusDivider />
        {other ? (
          <PlayerBanner compact player={other} name={other.username} />
        ) : (
          <WaitingBanner compact label={t.waitingRival} />
        )}
      </View>

      {isHost && onUpdate ? (
        <>
          <View style={styles.pickRow}>
            <Text variant="overline" color="textStrong" style={styles.pickLabel}>
              {t.codeLanguage}
            </Text>
            <ChallengeLanguagePicker
              compact
              value={shownLanguage}
              onChange={(code) => {
                if (code === shownLanguage || room?.playing) return;
                setPickedLanguage(code);
                // Si no se pudo, vuelve al idioma que tiene el código.
                void onUpdate({ language: code }).then((ok) => {
                  if (!ok) setPickedLanguage(null);
                });
              }}
              studied={studied}
              studiedLabel={cf.youStudy}
            />
          </View>
          <View style={styles.pickRow}>
            <Text variant="overline" color="textStrong" style={styles.pickLabel}>
              {t.codeDifficulty}
            </Text>
            <ChallengeDifficultyPicker
              compact
              value={difficulty}
              onChange={(d) => {
                if (!room?.playing) void onUpdate({ difficulty: d });
              }}
            />
          </View>
        </>
      ) : (
        <Card style={styles.roomSummary}>
          <Text style={styles.roomFlag}>{languageConfig(shownLanguage).flag}</Text>
          <View style={styles.flexOne}>
            <Text variant="bodyStrong" color="textStrong">
              {languageShortName(shownLanguage, ui)}
            </Text>
            <Text variant="caption">{p.difficultyName[difficulty]}</Text>
          </View>
        </Card>
      )}

      {isHost ? (
        <>
          {onStartRoom ? (
            <Button
              label={other ? t.startMatch : t.waitingFriend}
              size="lg"
              disabled={!canStart}
              loading={starting || room?.playing === true}
              icon={other ? <Swords color={colors.onPrimary} size={20} /> : undefined}
              onPress={startNow}
            />
          ) : null}
          {startError ? (
            <Text variant="caption" color="danger" align="center">
              {startError}
            </Text>
          ) : null}
          <Card style={styles.codeCard}>
            <Text variant="overline" color="primarySoft" align="center">
              {t.yourCode}
            </Text>
            <Text
              variant="display"
              align="center"
              style={styles.code}
              selectable
              accessibilityLabel={t.codeA11y(code.split('').join(' '))}
            >
              {code}
            </Text>
            <Button
              label={t.shareChallenge}
              size="lg"
              variant={other ? 'secondary' : 'primary'}
              disabled={saving}
              icon={<Share2 color={other ? colors.textStrong : colors.onPrimary} size={20} />}
              onPress={share}
            />
            <Text variant="caption" align="center">
              {t.roomNote}
            </Text>
          </Card>
        </>
      ) : (
        <View style={styles.guestWait}>
          <ActivityIndicator color={colors.primaryBright} />
          <Text variant="bodyStrong" align="center">
            {t.waitingHostStart(other?.username ?? '')}
          </Text>
        </View>
      )}
      <Button label={isHost ? t.cancelChallenge : t.leaveRoom} variant="ghost" onPress={onExit} />
    </View>
  );
}

function PlayerBadge({
  username,
  avatarId,
  avatarPath,
  frameId,
  rating,
  placed,
}: {
  username: string;
  avatarId: string | undefined;
  avatarPath: string | null | undefined;
  frameId?: string | null;
  rating: number | undefined;
  placed: boolean;
}) {
  const t = useStrings(battleScreenStrings);
  const ranks = useRankLabels();
  return (
    <View
      style={styles.badge}
      accessible
      accessibilityLabel={t.playerA11y(username, placed ? String(rating ?? '') : null)}
    >
      <FramedAvatar
        avatarId={avatarId}
        photoUrl={avatarPhotoUrl(avatarPath)}
        size={frameId ? 56 : 64}
        frameId={frameId}
      />
      <Text variant="bodyStrong" numberOfLines={1}>
        {username}
      </Text>
      {rating !== undefined ? (
        <View style={styles.badgeRating}>
          <RankEmblemForRating rating={rating} size={22} dimmed={!placed} />
          <Text variant="caption">{placed ? rating : ranks.unplaced}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  center: { flexGrow: 1, justifyContent: 'center', gap: spacing.lg, paddingVertical: spacing.xl },
  gap: { gap: spacing.lg },
  searchCard: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xxl },
  versus: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  badge: { alignItems: 'center', gap: spacing.xs, flex: 1 },
  badgeRating: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  countdown: { fontSize: 96, lineHeight: 110 },
  code: { letterSpacing: 6 },
  // Espera con código: versus arriba, idioma y dificultad, y el código; todo en una pantalla.
  hostLobby: { gap: spacing.md, paddingVertical: spacing.sm },
  inviteLobby: { flex: 1, gap: spacing.lg },
  inviteVersus: { flex: 1, justifyContent: 'center', gap: spacing.md },
  inviteHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, maxWidth: '100%' },
  inviteCard: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 24,
    backgroundColor: arcade.card,
    borderWidth: 1.5,
    borderColor: arcade.violetGlow,
    shadowColor: arcade.violetGlow,
    shadowOpacity: 0.45,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 0 },
  },
  inviteIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 200, 61, 0.14)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 200, 61, 0.5)',
  },
  inviteTitle: { color: arcade.text, fontSize: 22, fontWeight: '900', flexShrink: 1 },
  inviteBody: { color: arcade.muted, fontSize: 17, lineHeight: 24, textAlign: 'center' },
  versusStack: { gap: spacing.xs },
  pickRow: { gap: spacing.xs },
  pickLabel: { letterSpacing: 2 },
  roomSummary: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  roomFlag: { fontSize: 32, lineHeight: 40 },
  flexOne: { flex: 1, gap: 2 },
  guestWait: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.md },
  codeCard: { alignItems: 'stretch', gap: spacing.sm, paddingVertical: spacing.md },
  arcadeRoot: { flex: 1, backgroundColor: arcade.bg },
  arcadeSafe: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  arcadeLoading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
  arcadeExit: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: arcade.card,
  },
});
