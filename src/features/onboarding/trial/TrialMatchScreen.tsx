import * as Haptics from 'expo-haptics';
import { useEffect, useEffectEvent, useMemo, useReducer, useRef, useState } from 'react';
import { BackHandler, Pressable, StyleSheet, Text as RNText, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { ArcadeAnswer } from '@shared/arcade';

import { Button, PolyCoin, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { ArcadeLobby, PlayerBanner, VersusDivider } from '@/features/battle/arcade/ArcadeLobby';
import { ArcadeStage } from '@/features/battle/arcade/ArcadeStage';
import { currentChallenge, verdictSound } from '@/features/battle/arcade/arcadeState';
import { arcade, arcadeText } from '@/features/battle/arcade/theme';
import { picturesSupported } from '@/features/battle/client';
import { ResultHero } from '@/features/battle/components/ResultHero';
import { battleReducer, initialBattleState, type BattleAction } from '@/features/battle/state';
import { useNow } from '@/features/battle/useBattleSession';
import { useLanguageStartLevel } from '@/features/courses/hooks';
import { useStudyCourse } from '@/features/learning/hooks';
import { SessionLanguageProvider } from '@/features/learning/SessionLanguageProvider';
import { TargetText } from '@/features/learning/readings';
import { useMyProfile } from '@/features/profile/hooks';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';
import { playSound, RANKED_VOLUME } from '@/lib/sounds';

import { trialStrings } from './strings';
import {
  BOT_LOOK,
  NO_RATING,
  createTrialMatch,
  type TrialMatch,
  type TrialResult,
} from './trialMatch';
import { trialWords } from './words';

/**
 * Lo primero que se ve al terminar el registro: una partida de prueba de 60 s, igual que una Ranked, para
 * que se entienda jugando qué tiene de distinto PolyGo. Tapa la app entera. `onDone(false)` = la saltó.
 */
export function TrialMatchScreen({
  gift,
  onDone,
}: {
  /** Si al terminar el tutorial recibe las Polys de bienvenida (no al rehacerlo). */
  gift: boolean;
  onDone: (played: boolean) => void;
}) {
  const styles = useStyles();
  const t = useStrings(trialStrings);
  const profile = useMyProfile().data?.profile;
  const course = useStudyCourse();
  const level = useLanguageStartLevel() ?? profile?.start_level ?? 'A1';
  const [state, dispatch] = useReducer(battleReducer, initialBattleState);
  const beginner = level === 'A1';
  const words = useMemo(() => (course ? trialWords(course, beginner) : []), [course, beginner]);
  // Quien empieza de cero ve las palabras antes de jugar: si no, sería adivinar.
  const [learning, setLearning] = useState(false);
  const [result, setResult] = useState<TrialResult | null>(null);
  const match = useRef<TrialMatch | null>(null);
  const now = useNow();
  useEffect(() => () => match.current?.stop(), []);

  const me = useMemo(
    () => ({
      username: profile?.username ?? '',
      avatarId: profile?.avatar_id ?? 'skin-classic',
      avatarPath: profile?.avatar_path ?? null,
      frameId: profile?.frame_id ?? null,
      rating: NO_RATING,
      gamesPlayed: 0,
    }),
    [profile?.username, profile?.avatar_id, profile?.avatar_path, profile?.frame_id],
  );
  const look = {
    avatarId: me.avatarId,
    frameId: me.frameId,
    backgroundId: profile?.background_id ?? null,
  };

  const start = () => {
    if (!course || match.current) return;
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    track('trial_match_started', { course: course.code, level });
    match.current = createTrialMatch({
      words,
      beginner,
      languageCode: course.target,
      me,
      pictures: picturesSupported,
      emit: dispatch,
      onFinish: (r) => {
        track('trial_match_finished', { ...r });
        if (r.outcome === 'win') {
          playSound('star3');
          void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        setResult(r);
      },
    });
    match.current.start();
  };

  /** Como useBattleSession.arcadeAnswer, con la corrección en el momento. */
  const answer = (a: ArcadeAnswer) => {
    const view = state.arcade ? currentChallenge(state.arcade) : null;
    if (!view || view.kind !== a.kind) return;
    const pair: [number, number] | undefined = a.kind === 'connect' ? [a.left, a.right] : undefined;
    const graded = match.current?.answer(view.index, a);
    if (!graded) return;
    const actions: BattleAction[] = [
      { type: 'arcade_submit', challengeIndex: view.index, ...(pair ? { pair } : {}) },
      { type: 'arcade_result', result: graded },
    ];
    let next = state;
    for (const action of actions) {
      next = battleReducer(next, action);
      dispatch(action);
    }
    const verdict = next.arcade?.verdict;
    const sound = verdict ? verdictSound(verdict) : null;
    if (sound) playSound(sound, { volume: RANKED_VOLUME });
    if (graded.correct) {
      void Haptics.impactAsync(
        verdict?.tierUp ? Haptics.ImpactFeedbackStyle.Heavy : Haptics.ImpactFeedbackStyle.Light,
      );
    } else {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  const leave = () => {
    match.current?.stop();
    onDone(result !== null);
  };
  // «Atrás» de Android: en el resultado sigue; antes, no hace nada (para salir está «Saltar»).
  const onBack = useEffectEvent(() => {
    if (result) leave();
  });
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();
      return true;
    });
    return () => sub.remove();
  }, []);

  if (result) return <TrialResultView result={result} gift={gift} onNext={leave} />;

  const bot = {
    slot: 2,
    username: t.botName,
    avatarId: BOT_LOOK.avatarId,
    rating: NO_RATING,
    gamesPlayed: 0,
  };
  return (
    <View style={[styles.root, styles.arcade]} accessibilityViewIsModal>
      <SafeAreaView edges={['top', 'bottom']} style={styles.safe}>
        <View style={styles.topBar}>
          <RNText style={arcadeText.label}>{t.label}</RNText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.skipA11y}
            onPress={leave}
            hitSlop={12}
            style={styles.skip}
          >
            <RNText style={styles.skipText}>{t.skip}</RNText>
          </Pressable>
        </View>
        {state.phase === 'idle' && learning ? (
          <View style={styles.intro}>
            <View style={styles.introTexts}>
              <RNText style={arcadeText.title} accessibilityRole="header">
                {t.wordsTitle}
              </RNText>
              <RNText style={styles.body}>{t.wordsBody}</RNText>
            </View>
            {/* Con pinyin / romaji, como en la partida. */}
            <SessionLanguageProvider>
              <View style={styles.words}>
                {words.map((w) => (
                  <View key={w.id} style={styles.word} accessible>
                    <RNText style={styles.wordEmoji}>{w.picture}</RNText>
                    <TargetText style={arcadeText.option} align="center">
                      {w.text}
                    </TargetText>
                    <RNText style={styles.wordTranslation}>{w.translationEs}</RNText>
                  </View>
                ))}
              </View>
            </SessionLanguageProvider>
            <Button label={t.ready} size="lg" onPress={start} />
          </View>
        ) : state.phase === 'idle' ? (
          <View style={styles.intro}>
            <View style={styles.introTexts}>
              <RNText style={arcadeText.title} accessibilityRole="header">
                {t.title}
              </RNText>
              <RNText style={styles.body}>{t.body}</RNText>
            </View>
            <View style={styles.versus}>
              <PlayerBanner
                player={{ ...me, slot: 1 }}
                name={me.username}
                override={look}
                compact
              />
              <VersusDivider />
              <PlayerBanner player={bot} name={t.botName} override={BOT_LOOK} compact />
            </View>
            <View style={styles.introFooter}>
              <RNText style={styles.note}>{t.botNote}</RNText>
              <Button
                label={t.play}
                size="lg"
                disabled={!course}
                onPress={beginner ? () => setLearning(true) : start}
              />
            </View>
          </View>
        ) : state.phase === 'playing' ? (
          <ArcadeStage state={state} now={now} onAnswer={answer} />
        ) : (
          <ArcadeLobby
            state={state}
            now={now}
            onReady={() => {}}
            myLook={look}
            rivalLook={BOT_LOOK}
          />
        )}
      </SafeAreaView>
    </View>
  );
}

function TrialResultView({
  result,
  gift,
  onNext,
}: {
  result: TrialResult;
  gift: boolean;
  onNext: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(trialStrings);
  const won = result.outcome === 'win';
  return (
    <View style={[styles.root, styles.resultRoot]} accessibilityViewIsModal>
      <SafeAreaView edges={['top', 'bottom']} style={styles.safe}>
        <View style={styles.result}>
          <ResultHero
            outcome={result.outcome}
            ratingBefore={null}
            ratingAfter={null}
            placedBefore={false}
            subtitle={won ? t.winSubtitle : t.lossSubtitle}
          />
          <View style={styles.scores}>
            <Score label={t.you} score={result.score} detail={t.hits(result.correct)} strong />
            <Score label={t.botName} score={result.botScore} />
          </View>
          {gift ? (
            <View style={styles.gift}>
              <PolyCoin size={26} />
              <Text variant="bodyStrong" color="gold">
                {t.gift}
              </Text>
            </View>
          ) : null}
        </View>
        <Button label={t.next} size="lg" onPress={onNext} />
      </SafeAreaView>
    </View>
  );
}

function Score({
  label,
  score,
  detail,
  strong,
}: {
  label: string;
  score: number;
  detail?: string;
  strong?: boolean;
}) {
  const styles = useStyles();
  return (
    <View style={[styles.score, strong && styles.scoreStrong]} accessible>
      <Text variant="caption" color="textMuted" numberOfLines={1}>
        {label}
      </Text>
      <Text variant="stat" color="textStrong">
        {score}
      </Text>
      {detail ? <Text variant="caption">{detail}</Text> : null}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    root: { ...StyleSheet.absoluteFill, zIndex: 100 },
    arcade: { backgroundColor: arcade.bg },
    resultRoot: { backgroundColor: colors.background },
    safe: { flex: 1, paddingHorizontal: spacing.xl, paddingVertical: spacing.sm },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      minHeight: 44,
    },
    skip: { minHeight: 44, justifyContent: 'center', paddingLeft: spacing.lg },
    skipText: { color: arcade.muted, fontSize: 15, lineHeight: 20, fontWeight: '700' },
    intro: { flex: 1, justifyContent: 'space-between', gap: spacing.lg, paddingTop: spacing.lg },
    introTexts: { gap: spacing.sm },
    body: {
      color: arcade.muted,
      fontSize: 16,
      lineHeight: 22,
      fontWeight: '600',
      textAlign: 'center',
    },
    versus: { gap: spacing.sm },
    words: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
    word: {
      flexGrow: 1,
      flexBasis: '45%',
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.lg,
      borderRadius: radii.xl,
      borderWidth: 1.5,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    wordEmoji: { fontSize: 48, lineHeight: 60 },
    wordTranslation: { color: arcade.muted, fontSize: 15, lineHeight: 20, fontWeight: '600' },
    introFooter: { gap: spacing.md },
    note: { color: arcade.muted, fontSize: 13, lineHeight: 18, textAlign: 'center' },
    result: { flex: 1, justifyContent: 'center', gap: spacing.lg },
    scores: { flexDirection: 'row', gap: spacing.md },
    score: {
      flex: 1,
      alignItems: 'center',
      gap: spacing.xxs,
      padding: spacing.md,
      borderRadius: radii.xl,
      borderWidth: 1.5,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    scoreStrong: { borderColor: colors.primaryBright, backgroundColor: colors.surfaceRaised },
    gift: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
    },
  }),
);
