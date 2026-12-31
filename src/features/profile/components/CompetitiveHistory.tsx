import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Card, ErrorState, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useMyLeaderboardPosition } from '@/features/ranked/api';
import { useStrings } from '@/i18n';

import type { MatchHistoryEntry } from '../api';
import { useMatchHistory, useMyProfile, useRatingHistory } from '../hooks';
import type { MatchResult } from '../stats';
import { historyStrings } from '../strings';
import { MATCH_ROW_HEIGHT, MatchHistoryItem } from './MatchHistoryItem';
import { SectionTitle } from './ProfileSections';
import { RATING_CHART_HEIGHT, RatingChart } from './RatingChart';

/** Partidas que se piden: las 10 de la «forma reciente»; abajo se detallan las 3 últimas. */
const FORM = 10;
const PREVIEW = 3;

const RESULT_BG: Record<MatchResult, string> = {
  win: '#10B981',
  loss: '#EF4444',
  draw: '#6B6599',
};

/** Victorias seguidas desde la última partida (la lista viene de la más nueva a la más vieja). */
export function currentWinStreak(matches: Pick<MatchHistoryEntry, 'result'>[]): number {
  let n = 0;
  for (const m of matches) {
    if (m.result !== 'win') break;
    n++;
  }
  return n;
}

/**
 * Competitivo, en una sola tarjeta: puesto en el ranking mundial del idioma, récord y victorias seguidas;
 * la forma de las últimas 10 partidas; el gráfico de ELO (se puede tocar) y las 3 últimas partidas. El
 * ELO actual no se repite: está en la tarjeta de rango. Mientras carga ocupa el mismo lugar.
 */
export function CompetitiveHistory() {
  const styles = useStyles();
  const t = useStrings(historyStrings);
  const history = useRatingHistory();
  const matches = useMatchHistory(FORM);
  const recent = matches.data?.pages[0] ?? [];
  const best = history.data?.length ? Math.max(...history.data.map((p) => p.rating)) : null;
  const streak = currentWinStreak(recent);
  const language = useMyProfile().data?.profile.target_language ?? null;
  const ranking = useMyLeaderboardPosition(language).data;
  const position = ranking?.position ? `#${ranking.position.toLocaleString()}` : '–';

  return (
    <Card style={styles.card}>
      <SectionTitle
        title={t.title}
        action={{ label: t.history, onPress: () => router.push('/matches') }}
      />
      <View style={styles.tiles}>
        <Tile
          value={position}
          label={ranking?.position ? t.ofTotal(ranking.total) : t.position}
          a11y={t.position}
        />
        <Tile value={best === null ? '–' : String(best)} label={t.bestElo} />
        <Tile
          // Se miran las últimas 10: si ganó todas, pueden ser más.
          value={matches.data ? (streak === FORM ? `${FORM}+` : String(streak)) : '–'}
          label={streak >= 2 ? `${t.inARow} 🔥` : t.inARow}
          a11y={t.inARowA11y}
        />
      </View>

      {matches.isPending || recent.length > 0 ? (
        // De la más vieja (izquierda) a la más nueva (derecha), como se lee una racha.
        <View
          style={styles.form}
          accessible
          accessibilityLabel={`${t.recentForm}: ${[...recent]
            .reverse()
            .map((m) => t.result(m.result))
            .join(', ')}`}
        >
          {[...recent].reverse().map((m) => (
            <View
              key={m.battleId}
              style={[styles.pip, { backgroundColor: m.result ? RESULT_BG[m.result] : '#3A3566' }]}
            >
              <Text style={styles.pipText}>{m.result ? t.formLetter[m.result] : '·'}</Text>
            </View>
          ))}
        </View>
      ) : null}

      {history.isError ? (
        <ErrorState message={t.evolutionError} onRetry={() => void history.refetch()} />
      ) : !history.data ? (
        <View style={styles.chartSlot} />
      ) : history.data.length < 2 ? (
        <Text color="textMuted">{t.evolutionEmpty}</Text>
      ) : (
        <RatingChart series={history.data} />
      )}

      {matches.isError ? (
        <ErrorState message={t.matchesError} onRetry={() => void matches.refetch()} />
      ) : matches.isPending ? (
        <View style={styles.matchesSlot} />
      ) : recent.length === 0 ? (
        <Text color="textMuted">{t.matchesEmpty}</Text>
      ) : (
        <View style={styles.matches}>
          {recent.slice(0, PREVIEW).map((m) => (
            <MatchHistoryItem key={m.battleId} match={m} compact />
          ))}
        </View>
      )}
    </Card>
  );
}

/** Número grande y su nombre debajo. También en «Sus números», en el perfil de otro jugador. */
export function Tile({
  value,
  label,
  a11y,
  emoji,
}: {
  value: string;
  label: string;
  a11y?: string;
  /** Arriba del número; el lector de pantalla no lo dice. */
  emoji?: string;
}) {
  const styles = useStyles();
  return (
    <View
      style={styles.tile}
      accessible
      accessibilityLabel={a11y ? `${a11y}: ${value} ${label}` : `${label}: ${value}`}
    >
      {emoji ? <Text style={styles.tileEmoji}>{emoji}</Text> : null}
      <Text style={styles.tileValue} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>
        {value}
      </Text>
      <Text variant="caption" numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
        {label}
      </Text>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: { gap: spacing.md, borderRadius: radii.xl },
    tiles: { flexDirection: 'row', gap: spacing.sm },
    tile: {
      flex: 1,
      minWidth: 0,
      alignItems: 'center',
      paddingVertical: 10,
      paddingHorizontal: spacing.xs,
      borderRadius: 14,
      backgroundColor: colors.surfaceRaised,
    },
    tileEmoji: { fontSize: 24, lineHeight: 31 },
    // lineHeight explícito: sin él los números grandes se cortan arriba en iOS.
    tileValue: {
      alignSelf: 'stretch',
      textAlign: 'center',
      color: colors.textStrong,
      fontSize: 22,
      lineHeight: 27,
      fontWeight: '800',
      fontVariant: ['tabular-nums'],
    },
    // Una sola fila: las 10 fichas se reparten el ancho.
    form: { flexDirection: 'row', gap: 5, height: 26 },
    pip: { flex: 1, maxWidth: 34, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
    pipText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13, lineHeight: 18 },
    chartSlot: { height: RATING_CHART_HEIGHT },
    matches: { gap: spacing.xs },
    matchesSlot: { height: MATCH_ROW_HEIGHT * PREVIEW + spacing.xs * (PREVIEW - 1) },
  }),
);
