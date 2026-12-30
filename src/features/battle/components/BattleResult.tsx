import * as Haptics from 'expo-haptics';
import { RotateCcw, Share2 } from 'lucide-react-native';
import { useEffect, useState, type ReactNode } from 'react';
import { Share, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import type { BattleFinish, PlayerResult } from '@shared/protocol';
import { getRank } from '@shared/ranking';
import { generateVictoryLink } from '@shared/smartLinks';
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
import { FixCard } from '@/features/coach/plan/FixCard';
import { HitCard } from '@/features/coach/plan/HitCard';
import { TierBadge } from '@/features/profile/components/AchievementBadge';
import { useRankLabels } from '@/features/ranked/strings';
import { trackSmartLinkCreated } from '@/features/referrals/smartLinks';
import { useStrings } from '@/i18n';
import { smartLinkStrings } from '@/i18n/screens/smartLink';
import { playSound } from '@/lib/sounds';

import { BattleAnalysisCard } from '../analysis/BattleAnalysis';
import { RankUpAsk } from '@/features/push/components/PushAskSheet';
import { RankUpCelebration, rankUpKind, rankUpShare } from './RankUpCelebration';
import { ResultHero } from './ResultHero';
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
  /**
   * Código de invitación de quien juega (profiles.public_code): «Compartir victoria» lo pone en el
   * enlace, así quien se instale desde ahí queda atribuido. Sin él, el enlace sale sin código.
   */
  inviteCode?: string | null;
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
  inviteCode = null,
  language = null,
}: Props) {
  const styles = useStyles();
  const t = useStrings(battleStrings);
  const achievementTitle = useAchievementTitle();
  const ts = useStrings(smartLinkStrings);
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

  return (
    <View style={styles.wrap}>
      {heroOutcome ? (
        <ResultHero
          outcome={heroOutcome}
          // Sin ELO, aunque llegara un rating no se muestra ningún cambio.
          ratingBefore={unrated ? null : me.ratingBefore}
          ratingAfter={unrated ? null : me.ratingAfter}
          placedBefore={me.placedBefore ?? true}
          subtitle={subtitle}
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

      {/* Algo que antes fallaba y hoy le salió (sólo con el Coach nuevo encendido). */}
      {practice ? null : <HitCard battleId={result.battleId} />}

      {/* Un error de esta partida para arreglar ahora (gratis; sólo con el Coach nuevo encendido). */}
      {result.mistakeCount ? <FixCard battleId={result.battleId} /> : null}

      {result.mistakeCount ? (
        // Con errores: el marcador y «Analiza tus N errores» (la puerta a Plus) en una sola tarjeta.
        <BattleAnalysisCard battleId={result.battleId} count={result.mistakeCount}>
          <Line label={t.you} player={me} highlight />
          {opponent ? <Line label={opponent.username} player={opponent} /> : null}
        </BattleAnalysisCard>
      ) : (
        <Card style={styles.gap}>
          <Line label={t.you} player={me} highlight />
          {opponent ? <Line label={opponent.username} player={opponent} /> : null}
        </Card>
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

      {result.achievementsUnlocked.length > 0 ? (
        <Animated.View entering={calmEnter(300)}>
          <Card style={[styles.gap, styles.achievements]} accessibilityLabel={t.newAchievements}>
            <Text variant="overline" color="gold">
              {t.achievementsUnlocked(result.achievementsUnlocked.length)}
            </Text>
            {result.achievementsUnlocked.map((a) => (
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
      />
      {victory && !rankUpShare(rankUp, me.ratingAfter, language) ? (
        // Si el festejo ya ofreció compartir la historia, no se ofrece de nuevo por la misma partida.
        <Button
          label={ts.shareVictory}
          variant="secondary"
          icon={<Share2 color={colors.text} size={20} />}
          onPress={() => {
            void Share.share({ message: ts.victoryMessage(generateVictoryLink(inviteCode)) }).catch(
              () => {},
            );
            trackSmartLinkCreated('victory', Boolean(inviteCode));
          }}
        />
      ) : null}
      <Button label={t.back} variant="ghost" onPress={onExit} />
      {rankUp && celebrating && me.ratingBefore != null && me.ratingAfter != null ? (
        <RankUpCelebration
          ratingBefore={me.ratingBefore}
          ratingAfter={me.ratingAfter}
          kind={rankUp}
          battleId={result.battleId}
          language={language}
          onClose={() => setCelebrating(false)}
        />
      ) : null}
      {rankUp ? <RankUpAsk active={!celebrating} rating={me.ratingAfter!} /> : null}
    </View>
  );
}

function Line({
  label,
  player,
  highlight,
}: {
  label: string;
  player: PlayerResult;
  highlight?: boolean;
}) {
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
        <Text
          variant="bodyStrong"
          color={highlight ? 'textStrong' : 'text'}
          numberOfLines={1}
          style={styles.shrink}
        >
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
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    flex: { flex: 1 },
    score: { minWidth: 56, textAlign: 'right' },
    rating: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
    achievements: { borderColor: colors.goldStrong },
  }),
);
