import { router } from 'expo-router';
import { ChevronRight, Globe, Mountain, Trophy } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  Card,
  ErrorState,
  Text,
  colors,
  gradients,
  radii,
  spacing,
  useTheme,
} from '@/design-system';
import { useMyLeaderboardPosition } from '@/features/ranked/api';
import { useStrings } from '@/i18n';

import type { MatchHistoryEntry } from '../api';
import { useMatchHistory, useMyProfile, useRatingHistory } from '../hooks';
import { formatDelta, type MatchResult } from '../stats';
import { historyStrings } from '../strings';
import { MatchHistoryItem } from './MatchHistoryItem';
import { RatingChart } from './RatingChart';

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
 * Historial competitivo del perfil propio, como un marcador de juego: ELO actual con su variación,
 * récord y puesto en el ranking mundial del idioma; la forma de las últimas 10 partidas en fichas de color; el gráfico de
 * ELO y las 3 últimas partidas. Sin partidas, lo dice: no se inventan datos.
 */
export function CompetitiveHistory() {
  useTheme();
  const t = useStrings(historyStrings);
  const history = useRatingHistory();
  const matches = useMatchHistory(FORM);
  const recent = matches.data?.pages[0] ?? [];
  const series = history.data ?? [];
  const current = series.length ? series[series.length - 1]!.rating : null;
  const best = series.length ? Math.max(...series.map((p) => p.rating)) : null;
  const change = series.length >= 2 ? series[series.length - 1]!.rating - series[0]!.rating : null;
  const streak = currentWinStreak(recent);
  // Puesto en el ranking mundial del idioma que estudia (el mismo del gráfico).
  const language = useMyProfile().data?.profile.target_language ?? null;
  const ranking = useMyLeaderboardPosition(language).data;

  return (
    <>
      <Card gradient={gradients.rankCard} style={styles.scoreboard}>
        <View style={styles.tiles}>
          <Tile
            icon={<Trophy color={colors.gold} size={20} />}
            value={current === null ? '—' : String(current)}
            label={t.currentElo}
            sub={change !== null && change !== 0 ? formatDelta(change) : null}
            subColor={change !== null && change > 0 ? colors.success : colors.danger}
          />
          <Tile
            icon={<Mountain color="#A78BFA" size={20} />}
            value={best === null ? '—' : String(best)}
            label={t.bestElo}
          />
          <Tile
            icon={<Globe color="#22D3EE" size={20} />}
            value={ranking?.position ? `#${ranking.position.toLocaleString()}` : '—'}
            label={t.rankingLabel}
            sub={ranking?.position ? t.ofTotal(ranking.total) : null}
            subColor="rgba(255,255,255,0.7)"
          />
        </View>
        {streak >= 2 ? (
          <View style={styles.fire}>
            <Text style={styles.fireText}>{t.onFire(streak)}</Text>
          </View>
        ) : null}

        {recent.length > 0 ? (
          <View style={{ gap: spacing.xs }}>
            <Text variant="overline" style={styles.soft}>
              {t.recentForm}
            </Text>
            <View style={styles.form}>
              {/* De la más vieja (izquierda) a la más nueva (derecha), como se lee una racha. */}
              {[...recent].reverse().map((m) => (
                <View
                  key={m.battleId}
                  style={[
                    styles.pip,
                    { backgroundColor: m.result ? RESULT_BG[m.result] : '#3A3566' },
                  ]}
                  accessible
                  accessibilityLabel={t.result(m.result)}
                >
                  <Text style={styles.pipText}>{m.result ? t.formLetter[m.result] : '·'}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : null}
      </Card>

      <Card style={styles.gap}>
        <Text variant="overline">{t.eloEvolution}</Text>
        {history.isError ? (
          <ErrorState message={t.evolutionError} onRetry={() => void history.refetch()} />
        ) : !history.data ? (
          <Text variant="caption">{t.loading}</Text>
        ) : history.data.length < 2 ? (
          <Text color="textMuted">{t.evolutionEmpty}</Text>
        ) : (
          <RatingChart series={history.data} />
        )}
      </Card>

      <Card style={styles.gap}>
        <Text variant="overline">{t.recentMatches}</Text>
        {matches.isError ? (
          <ErrorState message={t.matchesError} onRetry={() => void matches.refetch()} />
        ) : matches.isPending ? (
          <Text variant="caption">{t.loading}</Text>
        ) : recent.length === 0 ? (
          <Text color="textMuted">{t.matchesEmpty}</Text>
        ) : (
          <View>
            {recent.slice(0, PREVIEW).map((m) => (
              <MatchHistoryItem key={m.battleId} match={m} />
            ))}
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/matches')}
              style={({ pressed }) => [styles.more, pressed && { opacity: 0.8 }]}
            >
              <Text variant="bodyStrong" color="primarySoft">
                {t.fullHistory}
              </Text>
              <ChevronRight color={colors.primarySoft} size={18} />
            </Pressable>
          </View>
        )}
      </Card>
    </>
  );
}

/**
 * Ficha del marcador. Las tres tienen la misma estructura (ícono, número, línea chica y nombre) y la
 * línea chica ocupa su lugar aunque esté vacía: quedan alineadas y del mismo alto.
 */
function Tile({
  icon,
  value,
  label,
  sub,
  subColor,
}: {
  icon: ReactNode;
  value: string;
  label: string;
  sub?: string | null;
  subColor?: string;
}) {
  return (
    <View
      style={styles.tile}
      accessible
      accessibilityLabel={`${label}: ${value}${sub ? ` (${sub})` : ''}`}
    >
      {icon}
      <Text style={styles.tileValue} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>
        {value}
      </Text>
      <Text style={[styles.tileSub, subColor ? { color: subColor } : null]} numberOfLines={1}>
        {sub ?? ' '}
      </Text>
      <Text variant="caption" style={styles.soft} numberOfLines={1} adjustsFontSizeToFit>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  gap: { gap: spacing.sm },
  scoreboard: { gap: spacing.md },
  tiles: { flexDirection: 'row', gap: spacing.sm },
  tile: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    gap: 2,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xs,
    borderRadius: radii.lg,
    backgroundColor: 'rgba(0,0,0,0.28)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  // lineHeight explícito: sin él los números grandes se cortan arriba en iOS.
  tileValue: {
    alignSelf: 'stretch',
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  tileSub: { fontSize: 13, lineHeight: 16, fontWeight: '900', fontVariant: ['tabular-nums'] },
  soft: { color: 'rgba(255,255,255,0.8)' },
  fire: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(251,146,60,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(251,146,60,0.5)',
  },
  fireText: { color: '#FDBA74', fontWeight: '900', fontSize: 15 },
  // Una sola fila: las 10 fichas se reparten el ancho.
  form: { flexDirection: 'row', gap: 4 },
  pip: {
    flex: 1,
    maxWidth: 34,
    aspectRatio: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pipText: { color: '#FFFFFF', fontWeight: '900', fontSize: 13 },
  more: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingTop: spacing.md,
  },
});
