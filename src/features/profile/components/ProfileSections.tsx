import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { BarChart3, ChevronRight, Crown, Flame, Settings, Trophy } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Alert, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';

import { defaultCourseFor } from '@shared/courses';

import {
  BrandCard,
  ProgressBar,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { useLearningSummary } from '@/features/learning/hooks';
import { useEnergy } from '@/features/plus/api';
import { PolysChip } from '@/features/polys/PolysChip';
import { qaReadOnly } from '@/features/xp/previewGate';
import { brandLogo } from '@/design-system/imageData.generated';
import { useLocale, useStrings } from '@/i18n';
import { useLanguageName } from '@/i18n/languages';
import type { PlayerRatingRow } from '@/lib/database.types';

import { useSwitchCourse } from '@/features/courses/hooks';

import { useMyAchievements } from '../hooks';
import { flameTier } from '@/features/learning/streakLevels';

import { levelColor } from '../levelColor';
import { useLanguageRows, type LanguageProgressRow } from '../languageProgress';
import { sectionsStrings } from '../strings';
import { AchievementsCarousel } from './AchievementsCarousel';
import { AppImage } from '@/design-system/components/AppImage';

/**
 * Encabezado en una sola fila: marca PolyGo, racha, Polys y Ajustes. Sin título «Perfil» (la pestaña ya
 * lo dice): ese alto se lo lleva la tarjeta del jugador. En teléfonos de menos de 360 pt queda sólo el
 * logo, así los dos chips y la rueda entran sin apretarse.
 */
export function ProfileTopBar() {
  const styles = useStyles();
  const t = useStrings(sectionsStrings);
  const summary = useLearningSummary();
  const { width } = useWindowDimensions();
  const streak = summary.data?.streak_days;
  // Igual que en Aprender: el fuego se prende sólo si hoy ya practicó (si no, la racha está en riesgo).
  const lit = Boolean(summary.data?.active_today);
  // Color del nivel de la llama (Chispa, Fuego, azul, violeta, dorada), como en Aprender.
  const flame = flameTier(streak ?? 0).color;
  const showWordmark = width >= 360;
  return (
    <View style={styles.topBar}>
      <View style={styles.brand}>
        <AppImage source={brandLogo} style={styles.logo} fadeDuration={0} accessible={false} />
        {showWordmark ? (
          <Text variant="title" color="textStrong" numberOfLines={1}>
            PolyGo
          </Text>
        ) : null}
      </View>
      <View
        style={styles.chip}
        accessible
        accessibilityLabel={streak === undefined ? t.streak : t.streakA11y(streak)}
      >
        <Flame
          color={lit ? flame : colors.textSubtle}
          fill={lit ? flame : 'transparent'}
          size={18}
        />
        <Text
          variant="bodyStrong"
          color="textMuted"
          style={[styles.tabular, lit && { color: flame }]}
        >
          {streak ?? '–'}
        </Text>
      </View>
      <PolysChip />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.settings}
        hitSlop={8}
        onPress={() => router.push('/settings')}
        style={({ pressed }) => [styles.gear, pressed && styles.pressed]}
      >
        <Settings color={colors.text} size={20} />
      </Pressable>
    </View>
  );
}

/** Victorias, partidas y porcentaje de victorias del idioma que estudiás (datos de ranked). */
export function StatsRow({
  rating,
  streak,
}: {
  rating: Pick<PlayerRatingRow, 'games_played' | 'wins'> | null;
  /** Racha actual de días de estudio (perfil de otro jugador): cuarta columna, con fuego. */
  streak?: number;
}) {
  const styles = useStyles();
  const t = useStrings(sectionsStrings);
  const games = rating?.games_played ?? 0;
  const wins = rating?.wins ?? 0;
  const winRate = games > 0 ? `${Math.round((wins / games) * 100)}%` : '–';
  // Una sola franja con tres columnas iguales: ícono grande, número destacado y etiqueta debajo.
  return (
    <View style={styles.stats}>
      <StatCell
        emoji="🏆"
        tint={['rgba(250, 204, 21, 0.38)', 'rgba(180, 83, 9, 0.12)']}
        glow="#FACC15"
        value={String(wins)}
        label={t.wins}
      />
      <View style={styles.statDivider} />
      <StatCell
        emoji="⚔️"
        tint={['rgba(167, 139, 250, 0.42)', 'rgba(76, 29, 149, 0.14)']}
        glow="#A78BFA"
        value={String(games)}
        label={t.games}
      />
      <View style={styles.statDivider} />
      <StatCell
        emoji="🎯"
        tint={['rgba(248, 113, 113, 0.38)', 'rgba(153, 27, 27, 0.12)']}
        glow="#F87171"
        value={winRate}
        label={t.winRate}
      />
      {streak !== undefined ? (
        <>
          <View style={styles.statDivider} />
          <StatCell
            emoji="🔥"
            tint={['rgba(251, 146, 60, 0.45)', 'rgba(194, 65, 12, 0.14)']}
            glow="#FB923C"
            value={String(streak)}
            label={t.streak}
          />
        </>
      ) : null}
    </View>
  );
}

/**
 * Columna de estadística: emoji a color (en iOS, el estilo 3D de Apple) sobre un medallón con degradé
 * y halo del color de la estadística, número destacado y etiqueta.
 */
function StatCell({
  emoji,
  tint,
  glow,
  value,
  label,
}: {
  emoji: string;
  tint: readonly [string, string];
  glow: string;
  value: string;
  label: string;
}) {
  const styles = useStyles();
  return (
    <View style={styles.stat} accessible accessibilityLabel={`${label}: ${value}`}>
      <View style={[styles.statHalo, { shadowColor: glow }]}>
        <LinearGradient
          colors={tint}
          start={{ x: 0.2, y: 0 }}
          end={{ x: 0.8, y: 1 }}
          style={[styles.statIcon, { borderColor: `${glow}66` }]}
        >
          <Text style={styles.statEmoji} accessible={false}>
            {emoji}
          </Text>
        </LinearGradient>
      </View>
      <Text variant="heading" color="textStrong" style={styles.tabular} numberOfLines={1}>
        {value}
      </Text>
      <Text variant="caption" color="text" numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

/**
 * Mis idiomas: el que estudiás y los que empezaste, con su nivel MCER en curso y el progreso real
 * del nivel (lecciones completadas, como en Aprender). Tocar otro idioma lo elige; «Gestionar» abre
 * el selector con todos.
 */
export function LanguagesCard({ current, startLevel }: { current: string; startLevel: string }) {
  const styles = useStyles();
  const t = useStrings(sectionsStrings);
  const languageName = useLanguageName();
  const { rows, isPending, isError, refetch } = useLanguageRows(current, startLevel);
  const switchCourse = useSwitchCourse();
  const narrow = useWindowDimensions().width < 360;
  const choose = (row: LanguageProgressRow) => {
    if (row.current) return;
    if (qaReadOnly) {
      Alert.alert(t.previewTitle, t.previewLanguage);
      return;
    }
    switchCourse.mutate(defaultCourseFor(row.language.code), {
      onError: () => Alert.alert(t.switchErrorTitle, t.switchErrorMessage),
    });
  };
  return (
    <BrandCard>
      <SectionTitle
        icon={<BarChart3 color={colors.primarySoft} size={20} />}
        title={t.myLanguages}
        action={
          qaReadOnly ? undefined : { label: t.manage, onPress: () => router.push('/courses') }
        }
      />
      {isError ? (
        <Pressable accessibilityRole="button" onPress={refetch}>
          <Text variant="caption">{t.progressError}</Text>
        </Pressable>
      ) : isPending ? (
        <Text variant="caption">{t.loadingLanguages}</Text>
      ) : (
        rows.map((row, i) => (
          <Pressable
            key={row.language.code}
            accessibilityRole="button"
            accessibilityLabel={t.languageA11y(
              languageName(row.language.code),
              row.progress?.level ?? null,
              Math.round((row.progress?.ratio ?? 0) * 100),
              row.current,
            )}
            onPress={() => choose(row)}
            style={({ pressed }) => [
              styles.langRow,
              narrow && styles.langRowNarrow,
              i > 0 && styles.langDivider,
              pressed && !row.current && styles.pressed,
            ]}
          >
            <Text style={styles.flag}>{row.language.flag}</Text>
            <View style={styles.langName}>
              <Text variant="bodyStrong" color="textStrong" numberOfLines={1}>
                {languageName(row.language.code)}
              </Text>
              {row.current ? (
                <Text variant="caption" color="primarySoft">
                  {t.studying}
                </Text>
              ) : null}
            </View>
            {row.progress ? (
              <>
                <View
                  style={[styles.levelPill, { backgroundColor: levelColor(row.progress.level) }]}
                >
                  <Text variant="caption" color="onPrimary" style={styles.levelText}>
                    {row.progress.level}
                  </Text>
                </View>
                <View style={styles.langBar}>
                  <ProgressBar
                    value={row.progress.ratio}
                    accessibilityLabel={t.levelProgress(row.progress.level)}
                  />
                </View>
                <Text variant="caption" color="text" style={[styles.tabular, styles.percent]}>
                  {Math.round(row.progress.ratio * 100)}%
                </Text>
              </>
            ) : null}
            <ChevronRight color={colors.textMuted} size={18} />
          </Pressable>
        ))
      )}
    </BrandCard>
  );
}

/** Logros: desbloqueados sobre el total y las familias destacadas. */
export function AchievementsCard() {
  const t = useStrings(sectionsStrings);
  const achievements = useMyAchievements();
  const total = achievements.data?.length;
  const unlocked = achievements.data?.filter((a) => a.unlockedAt).length;
  return (
    <BrandCard>
      <SectionTitle
        icon={<Trophy color={colors.gold} size={20} />}
        title={total ? t.achievementsCount(unlocked ?? 0, total) : t.achievements}
        action={{ label: t.seeAll, onPress: () => router.push('/achievements') }}
      />
      <AchievementsCarousel />
    </BrandCard>
  );
}

/** PolyGo Plus: beneficios reales (los de la pantalla de Plus) o tu suscripción activa. */
export function PlusCard() {
  const styles = useStyles();
  const t = useStrings(sectionsStrings);
  const locale = useLocale();
  const energy = useEnergy();
  const plus = energy.view?.plus;
  return (
    <BrandCard
      glow={!plus}
      highlight
      onPress={() => router.push('/plus')}
      accessibilityLabel={plus ? t.plusActiveA11y : t.plusLearnA11y}
      contentStyle={styles.plus}
    >
      <Crown color={colors.gold} fill={colors.gold} size={40} />
      <View style={styles.flex}>
        <Text variant="heading" color="textStrong">
          PolyGo Plus
        </Text>
        <Text variant="caption" color="text">
          {plus
            ? energy.plusExpiresAt
              ? t.plusUntil(new Date(energy.plusExpiresAt).toLocaleDateString(locale))
              : t.plusActive
            : t.plusPitch}
        </Text>
      </View>
      <ChevronRight color={colors.textStrong} size={24} />
    </BrandCard>
  );
}

export function SectionTitle({
  icon,
  title,
  action,
}: {
  icon?: ReactNode;
  title: string;
  action?: { label: string; onPress: () => void };
}) {
  const styles = useStyles();
  return (
    <View style={styles.section}>
      {icon}
      <Text variant="heading" color="textStrong" style={styles.flex}>
        {title}
      </Text>
      {action ? (
        <Pressable
          accessibilityRole="button"
          hitSlop={8}
          onPress={action.onPress}
          style={styles.sectionAction}
        >
          <Text variant="bodyStrong" color="primarySoft">
            {action.label}
          </Text>
          <ChevronRight color={colors.primarySoft} size={16} />
        </Pressable>
      ) : null}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    tabular: { fontVariant: ['tabular-nums'] },
    pressed: { opacity: 0.75 },
    topBar: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    brand: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    // El logo ya trae sus esquinas redondeadas (como el ícono de la app).
    logo: { width: 36, height: 36 },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.xxs,
      paddingHorizontal: spacing.sm,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.border,
    },
    gear: {
      width: 40,
      height: 40,
      borderRadius: radii.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    stats: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: spacing.sm + 2,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    stat: { flex: 1, minWidth: 0, alignItems: 'center', gap: 1 },
    statHalo: {
      borderRadius: 20,
      marginBottom: 1,
      shadowOpacity: 0.5,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 0 },
    },
    statIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    statEmoji: { fontSize: 21, lineHeight: 26, textAlign: 'center' },
    statDivider: {
      width: 1,
      alignSelf: 'stretch',
      marginVertical: spacing.sm,
      backgroundColor: colors.brandBorder,
    },
    goal: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      minHeight: 48,
      paddingVertical: spacing.xs,
    },
    goalIcon: {
      width: 34,
      height: 34,
      borderRadius: 17,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.inset,
    },
    goalBody: { flex: 1, minWidth: 0, gap: spacing.xxs },
    goalBottom: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    goalDetail: { flexShrink: 0, maxWidth: '55%', fontVariant: ['tabular-nums'] },
    section: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    sectionAction: { flexDirection: 'row', alignItems: 'center', gap: 2 },
    langRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      minHeight: 48,
    },
    langDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.brandBorder },
    flag: { fontSize: 26, lineHeight: 32 },
    // Nombre y barra se reparten el ancho libre (la barra un poco más); el nombre se corta con … y
    // la barra conserva un mínimo legible en pantallas angostas.
    langName: { flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: 52 },
    levelPill: {
      minWidth: 36,
      alignItems: 'center',
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: radii.sm,
    },
    levelText: { fontWeight: '800' },
    langBar: { flexGrow: 1.3, flexShrink: 1, flexBasis: 0, minWidth: 36 },
    percent: { width: 34, textAlign: 'right' },
    // Menos aire entre columnas en teléfonos de menos de 360 pt: todo entra sin cortar la barra.
    langRowNarrow: { gap: spacing.xs + 2 },
    plus: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  }),
);
