import * as Haptics from 'expo-haptics';
import { RotateCcw } from 'lucide-react-native';
import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import type { BattleFinish, PlayerResult } from '@shared/protocol';
import { getRank } from '@shared/ranking';
import { accuracy } from '@shared/wordRush';

import {
  calmEnter,
  Button,
  Card,
  RankEmblemForRating,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { TierBadge } from '@/features/profile/components/AchievementBadge';
import { shownUnlocks } from '@/features/profile/families';
import { useRankLabels } from '@/features/ranked/strings';
import { useStrings } from '@/i18n';
import { playSound } from '@/lib/sounds';

import { BattleAnalysisCard } from '../analysis/BattleAnalysis';
import { ReviewArea } from '@/features/storeReview/ReviewArea';
import { battleGivesXp } from '../labels';
import { RankUpAsk } from '@/features/push/components/PushAskSheet';
import { RankUpCelebration, rankUpKind } from './RankUpCelebration';
import { ResultHero } from './ResultHero';
import { ScoreDuel } from './ScoreDuel';
import { battleStrings } from '../strings';
import { useAchievementTitle } from '@/features/profile/strings';

interface Props {
  result: BattleFinish;
  onPlayAgain: () => void;
  /** Otro texto para el botón principal (sala 1 vs 1: «Volver a la sala»). */
  playAgainLabel?: string;
  onExit: () => void;
  /** Recompensa bajo el encabezado (la XP de la partida: XpRewardCard). */
  reward?: ReactNode;
  /** Idioma en que se jugó: el rango y la primera victoria son de ese idioma, no del perfil. */
  language?: string | null;
}

const TITLES = { win: 'victory', loss: 'defeat', draw: 'draw' } as const;
/** Emoji grande del encabezado: sólido y a color, como los del resto de la app. */
const EMOJIS = { win: '🏆', loss: '💪', draw: '🤝', practice: '🎯' } as const;

export function BattleResult({
  result,
  onPlayAgain,
  playAgainLabel,
  onExit,
  reward,
  language = null,
}: Props) {
  const styles = useStyles();
  const t = useStrings(battleStrings);
  const achievementTitle = useAchievementTitle();
  const me = result.players.find((p) => p.slot === result.yourSlot)!;
  const opponent = result.players.find((p) => p.slot !== result.yourSlot);
  const practice = result.mode === 'practice';
  // Contra un bot fuera del cupo de calibración (el servidor lo pone solo) o una práctica contra bot
  // pedida por una build anterior: no movió el ELO y no se muestra ningún cambio de rating.
  const unrated = result.mode === 'bot_practice' || result.rating === 'unrated';
  const title = practice ? t.practiceDone : t[TITLES[me.outcome ?? 'draw']];
  const subtitle = practice
    ? t.practiceSubtitle
    : result.status === 'forfeited'
      ? me.forfeited
        ? t.youForfeited
        : t.opponentForfeited(opponent?.username)
      : result.friendly
        ? t.friendlySubtitle
        : unrated
          ? t.unratedSubtitle
          : result.rating === 'calibration' && result.calibration
            ? t.calibrationSubtitle(result.calibration.used, result.calibration.limit)
            : null;
  const victory = !practice && me.outcome === 'win';
  // Subiste de división, de rango o entraste al ranking: celebración a pantalla completa (una vez).
  const rankUp =
    practice || unrated || result.friendly
      ? null
      : rankUpKind(me.ratingBefore, me.ratingAfter, me.placedBefore ?? true, victory);
  const [celebrating, setCelebrating] = useState(rankUp !== null);
  const unlocked = shownUnlocks(result.achievementsUnlocked);
  // La reseña: al ganar con ELO, o al cerrar el festejo si no compartió ni le toca el pedido de avisos.
  const [shared, setShared] = useState(false);
  const [pushSkipped, setPushSkipped] = useState(false);
  const reviewMoment = rankUp
    ? !celebrating && !shared && pushSkipped
      ? 'rank_up'
      : null
    : victory && battleGivesXp(result)
      ? 'ranked_win'
      : null;
  // Ganaste: acorde y vibración cuando cae el zorro (subir de rango ya trae su propio festejo).
  const cheer = victory && rankUp === null;
  useEffect(() => {
    if (!cheer) return;
    const timer = setTimeout(() => {
      playSound('star3');
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }, 300);
    return () => clearTimeout(timer);
  }, [cheer]);
  // Victorias y derrotas llevan al zorro; empates y prácticas, el encabezado simple.
  const heroOutcome = practice
    ? null
    : me.outcome === 'win' || me.outcome === 'loss'
      ? me.outcome
      : null;

  // «Jugar otra» entra al lado de «Volver»; los textos largos (sala, práctica, desafío), uno por fila.
  const sideBySide = !playAgainLabel && result.mode === 'ranked' && !result.friendly;

  const score = opponent ? (
    <ScoreDuel me={me} opponent={opponent} />
  ) : (
    <Line label={t.you} player={me} />
  );

  return (
    <ReviewArea moment={reviewMoment} style={styles.wrap}>
      {heroOutcome ? (
        <ResultHero
          outcome={heroOutcome}
          // Sin ELO, aunque llegara un rating no se muestra ningún cambio.
          ratingBefore={unrated ? null : me.ratingBefore}
          ratingAfter={unrated ? null : me.ratingAfter}
          placedBefore={me.placedBefore ?? true}
          subtitle={subtitle}
          analysis={Boolean(result.mistakeCount)}
        />
      ) : (
        <Animated.View entering={calmEnter()} style={styles.header}>
          <Animated.View
            entering={calmEnter()}
            style={[styles.emojiWrap, me.outcome === 'win' && styles.emojiWin]}
          >
            <Text style={styles.emoji} accessibilityElementsHidden importantForAccessibility="no">
              {EMOJIS[practice ? 'practice' : (me.outcome ?? 'draw')]}
            </Text>
          </Animated.View>
          <Text
            variant="display"
            align="center"
            color={me.outcome === 'win' ? 'gold' : 'textStrong'}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text color="textMuted" align="center">
              {subtitle}
            </Text>
          ) : null}
        </Animated.View>
      )}

      {reward}

      {result.mistakeCount ? (
        // Con errores: el marcador y «Analiza tus N errores» (la puerta a Plus) en una sola tarjeta.
        <BattleAnalysisCard battleId={result.battleId} count={result.mistakeCount}>
          {score}
        </BattleAnalysisCard>
      ) : (
        <Card style={styles.scoreCard}>{score}</Card>
      )}

      {!heroOutcome &&
      !practice &&
      !unrated &&
      me.ratingBefore !== null &&
      me.ratingAfter !== null ? (
        <RatingChange
          before={me.ratingBefore}
          after={me.ratingAfter}
          placedBefore={me.placedBefore ?? true}
          won={me.outcome === 'win'}
        />
      ) : null}

      {unlocked.length > 0 ? (
        <Animated.View entering={calmEnter(300)}>
          <Card style={[styles.gap, styles.achievements]} accessibilityLabel={t.newAchievements}>
            <Text variant="overline" color="gold">
              {t.achievementsUnlocked(unlocked.length)}
            </Text>
            {unlocked.map((a) => (
              <View key={a.id} style={styles.row}>
                <TierBadge id={a.id} size={52} />
                <Text variant="bodyStrong" color="textStrong">
                  {achievementTitle(a.id, a.title)}
                </Text>
              </View>
            ))}
          </Card>
        </Animated.View>
      ) : null}

      <View style={sideBySide ? styles.buttonRow : styles.buttons}>
        <Button
          label={
            playAgainLabel ??
            (practice || result.mode === 'bot_practice'
              ? t.practiceAgain
              : result.friendly
                ? t.newChallenge
                : t.playAgain)
          }
          size="lg"
          icon={<RotateCcw color={colors.onPrimary} size={20} />}
          onPress={onPlayAgain}
          style={sideBySide ? styles.flex : undefined}
        />
        <Button
          label={t.back}
          variant={sideBySide ? 'secondary' : 'ghost'}
          size={sideBySide ? 'lg' : 'md'}
          onPress={onExit}
        />
      </View>
      {rankUp && celebrating && me.ratingBefore != null && me.ratingAfter != null ? (
        <RankUpCelebration
          ratingBefore={me.ratingBefore}
          ratingAfter={me.ratingAfter}
          kind={rankUp}
          battleId={result.battleId}
          language={language}
          onShare={() => setShared(true)}
          onClose={() => setCelebrating(false)}
        />
      ) : null}
      {rankUp ? (
        <RankUpAsk active={!celebrating} rating={me.ratingAfter!} onSkip={setPushSkipped} />
      ) : null}
    </ReviewArea>
  );
}

/** Sin rival (práctica): aciertos y puntos. */
function Line({ label, player }: { label: string; player: PlayerResult }) {
  const styles = useStyles();
  const t = useStrings(battleStrings);
  const pct = Math.round(accuracy(player) * 100);
  return (
    <View
      style={styles.row}
      accessible
      accessibilityLabel={t.lineA11y(label, player.score, player.correct, player.answered)}
    >
      <View style={[styles.flex, styles.nameRow]}>
        <Text variant="bodyStrong" color="textStrong" numberOfLines={1} style={styles.shrink}>
          {label}
        </Text>
      </View>
      <Text variant="caption">
        {player.correct}/{player.answered} · {pct}%
      </Text>
      <Text variant="heading" style={styles.score}>
        {player.score}
      </Text>
    </View>
  );
}

function RatingChange({
  before,
  after,
  placedBefore,
  won,
}: {
  before: number;
  after: number;
  /** Si ya estaba posicionado antes de esta partida. */
  placedBefore: boolean;
  won: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(battleStrings);
  const ranks = useRankLabels();
  const delta = after - before;
  const sign = delta > 0 ? '+' : '';
  const rankBefore = ranks.label(getRank(before));
  const rankAfter = ranks.label(getRank(after));

  if (!placedBefore) {
    return (
      <Card
        style={styles.rating}
        accessibilityLabel={won ? t.placedA11y(rankAfter, after) : t.stillUnplaced}
      >
        <RankEmblemForRating rating={after} size={48} dimmed={!won} />
        <View style={styles.flex}>
          <Text variant="overline">{won ? t.placedOverline : t.unplacedOverline}</Text>
          <Text variant="heading">{won ? `${rankAfter} · ${after} ELO` : t.noRankYet}</Text>
          <Text variant="caption">{won ? t.placedHint : t.unplacedHint}</Text>
        </View>
      </Card>
    );
  }

  return (
    <Card
      style={styles.rating}
      accessibilityLabel={t.eloChangeA11y(before, after, `${sign}${delta}`)}
    >
      <RankEmblemForRating rating={after} size={48} />
      <View style={styles.flex}>
        <Text variant="overline">ELO</Text>
        <Text variant="heading">
          {before} → {after}{' '}
          <Text
            variant="heading"
            color={delta > 0 ? 'success' : delta < 0 ? 'danger' : 'textMuted'}
          >
            ({sign}
            {delta})
          </Text>
        </Text>
        <Text variant="caption">
          {rankBefore !== rankAfter ? `${rankBefore} → ${rankAfter}` : rankAfter}
        </Text>
      </View>
    </Card>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    nameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    shrink: { flexShrink: 1 },
    wrap: { gap: spacing.lg },
    header: { alignItems: 'center', gap: spacing.sm, marginVertical: spacing.lg },
    emojiWrap: {
      width: 112,
      height: 112,
      borderRadius: radii.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceRaised,
    },
    emojiWin: { backgroundColor: 'rgba(247, 215, 116, 0.16)' },
    emoji: { fontSize: 64, lineHeight: 78, textAlign: 'center' },
    gap: { gap: spacing.md },
    scoreCard: { paddingVertical: spacing.md },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    flex: { flex: 1 },
    buttons: { gap: spacing.lg },
    buttonRow: { flexDirection: 'row-reverse', gap: spacing.md },
    score: { minWidth: 56, textAlign: 'right' },
    rating: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
    achievements: { borderColor: colors.goldStrong },
  }),
);
