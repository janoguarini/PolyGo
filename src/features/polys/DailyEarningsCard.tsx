import { BookOpen, Check, Swords, Target } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import type { PolyBucket } from '@shared/polysDaily';

import {
  Card,
  PolyCoin,
  ProgressBar,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { useStrings } from '@/i18n';

import { usePolys } from './api';
import { BUCKET_ORDER, isCapped, type BucketProgress } from './daily';
import { polysDailyStrings } from './dailyStrings';

const ICONS: Record<PolyBucket, typeof Target> = {
  lessons: BookOpen,
  ranked: Swords,
  missions: Target,
};

/**
 * Polys de hoy: lecciones, Ranked y misiones sobre su máximo, y el total sobre 150. Los datos vienen
 * de la última sincronización (sync_polys los devuelve sólo con la economía v2 encendida; sin ellos
 * no se dibuja nada). Llegar al máximo nunca bloquea nada: sólo se avisa que se puede seguir.
 */
export function DailyEarningsCard() {
  const styles = useStyles();
  const t = useStrings(polysDailyStrings);
  const daily = usePolys().data?.daily;
  if (!daily) return null;

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text variant="overline" color="textStrong" style={styles.flex}>
          {t.title}
        </Text>
        <View
          style={styles.total}
          accessible
          accessibilityLabel={t.rowA11y(t.total, daily.total.earned, daily.total.cap)}
        >
          <PolyCoin size={18} />
          <Text variant="bodyStrong" color="gold" style={styles.tabular}>
            {daily.total.earned} / {daily.total.cap}
          </Text>
        </View>
      </View>
      {BUCKET_ORDER.map((bucket) => (
        <BucketRow
          key={bucket}
          label={t.buckets[bucket]}
          progress={daily[bucket]}
          icon={ICONS[bucket]}
          note={isCapped(daily[bucket]) ? t.keepGoing[bucket] : null}
        />
      ))}
      <Text variant="caption" align="center">
        {t.resetHint}
      </Text>
    </Card>
  );
}

function BucketRow({
  label,
  progress,
  icon: Icon,
  note,
}: {
  label: string;
  progress: BucketProgress;
  icon: typeof Target;
  note: string | null;
}) {
  const styles = useStyles();
  const t = useStrings(polysDailyStrings);
  const full = isCapped(progress);
  return (
    <View style={styles.rowWrap}>
      <View
        style={styles.row}
        accessible
        accessibilityLabel={`${t.rowA11y(label, progress.earned, progress.cap)}${note ? `. ${note}` : ''}`}
      >
        <View style={[styles.icon, full && styles.iconFull]}>
          {full ? (
            <Check color={colors.onPrimary} size={18} strokeWidth={3} />
          ) : (
            <Icon color={colors.primaryBright} size={18} />
          )}
        </View>
        <View style={styles.flex}>
          <Text variant="bodyStrong" color="textStrong">
            {label}
          </Text>
          <ProgressBar
            value={progress.cap ? progress.earned / progress.cap : 0}
            height={8}
            colors={
              full ? [colors.success, colors.successStrong] : [colors.gold, colors.goldStrong]
            }
          />
        </View>
        <Text variant="caption" color={full ? 'success' : 'text'} style={styles.tabular}>
          {progress.earned}/{progress.cap}
        </Text>
      </View>
      {note ? (
        <Text variant="caption" color="success" style={styles.note}>
          {note}
        </Text>
      ) : null}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1, gap: spacing.xs },
    card: { gap: spacing.md },
    header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    total: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs },
    tabular: { fontVariant: ['tabular-nums'] },
    rowWrap: { gap: spacing.xxs },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    icon: {
      width: 36,
      height: 36,
      borderRadius: radii.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceRaised,
    },
    iconFull: { backgroundColor: colors.successDeep },
    note: { marginLeft: 36 + spacing.md },
  }),
);
