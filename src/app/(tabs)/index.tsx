import { LinearGradient } from 'expo-linear-gradient';
import { router, useIsFocused } from 'expo-router';
import { ArrowDown, ArrowUp, ChevronRight, Flame, Snowflake } from 'lucide-react-native';
import { useCallback, useRef, useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewInstance,
} from 'react-native';
import Animated, { FadeOutDown } from 'react-native-reanimated';

import { PLANNED_UNITS_PER_LEVEL, languageConfig } from '@shared/languages';
import { nextStartLevel } from '@shared/profile';

import {
  calmEnter,
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
  Text,
  colors,
  elevation,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { LearnCoachCard } from '@/features/coach/plan/LearnCoachCard';
import { LearnHero } from '@/features/learning/components/LearnHero';
import {
  LessonPath,
  UnitHeader,
  type PathViewport,
} from '@/features/learning/components/LessonPath';
import { PathScenery } from '@/features/learning/components/PathScenery';
import { StreakCalendar } from '@/features/learning/components/StreakCalendar';
import {
  DyingFlame,
  StreakRiskBanner,
  streakAtRisk,
  useNow,
} from '@/features/learning/components/StreakRiskBanner';
import { useCurriculum, useLearningSummary } from '@/features/learning/hooks';
import { pathLevel } from '@/features/learning/curriculum';
import { DailyChestOpener } from '@/features/learning/components/DailyChestOpener';
import { useDailyChest } from '@/features/learning/dailyChest';
import { useDailyLoop } from '@/features/learning/dailyLoop';
import { useLessonRepeatsToday } from '@/features/xp/repeatsToday';
import { lessonScrollY, pinnedUnitId, type UnitTop } from '@/features/learning/path';
import { WarmLesson } from '@/features/learning/lessonWarmup';
import { daysLabel } from '@/features/learning/streak';
import { flameTier } from '@/features/learning/streakLevels';
import { streakStrings } from '@/features/learning/strings';
import { useDailyMissions } from '@/features/missions/api';
import { EnergyButton, EnergyPanel } from '@/features/plus/components/Energy';
import { useEnergy } from '@/features/plus/api';
import { PolysChip } from '@/features/polys/PolysChip';
import { useStreakRepair } from '@/features/polys/api';
import { useTourPending } from '@/features/onboarding/tour';
import { StreakLostAsk } from '@/features/push/components/PushAskSheet';
import { useStreakLost } from '@/features/push/useStreakLost';
import { useTabPressScroll } from '@/lib/useTabPressScroll';
import { LevelCompleteShare } from '@/features/share/LevelCompleteShare';
import { StreakWidgetPrompt } from '@/features/widgets/StreakWidgetPrompt';
import { CourseMenu } from '@/features/courses/CourseMenu';
import { useLanguageStartLevel } from '@/features/courses/hooks';
import { useMyProfile } from '@/features/profile/hooks';
import { XpStrip } from '@/features/xp/XpStrip';
import { useStrings } from '@/i18n';
import { learnStrings } from '@/i18n/screens/learn';

/** Fracción del alto visible donde queda la lección actual al centrarla. */
const FOCUS_RATIO = 0.4;
/** Alto de la tarjeta de unidad fija hasta que se mide. */
const PINNED_HEIGHT = 64;
/**
 * Android: el camino de un nivel son ~170 lecciones y cada una dibuja varios SVG (ícono, candado,
 * estrellas, tramos). En Android cada SVG es una vista que se pinta en su propio bitmap: montarlas todas
 * trababa la apertura y el scroll. Ahí sólo se dibuja el recorrido cerca de lo visible.
 */
const WINDOWED_PATH = Platform.OS === 'android';

/**
 * Inicio: el mapa de aprendizaje (título, nivel, unidades y su recorrido de lecciones sobre un
 * paisaje de montañas). Se abre centrado en la lección que toca y, si te alejás
 * scrolleando, aparece un botón para volver a ella.
 */
export default function HomeScreen() {
  const styles = useStyles();
  const t = useStrings(learnStrings);
  const streakT = useStrings(streakStrings);
  const me = useMyProfile();
  // Nivel del curso que estudia (modelo de cursos; sin él, profiles.start_level).
  const courseLevel = useLanguageStartLevel();
  const summary = useLearningSummary();
  const curriculum = useCurriculum();
  const daily = useDailyLoop();
  const dailyChest = useDailyChest(daily);
  const repeatsToday = useLessonRepeatsToday();
  const [chestOpen, setChestOpen] = useState(false);
  const openDailyChest = useCallback(() => setChestOpen(true), []);
  const missions = useDailyMissions();
  const streakRepair = useStreakRepair();
  const energy = useEnergy();
  const lost = useStreakLost(summary.data?.streak_days, streakRepair.data?.lost_streak);
  const focused = useIsFocused();
  const tourPending = useTourPending(useAuth().session?.user.id);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const now = useNow();
  // Los caminos de los otros idiomas los precarga el menú de cursos (CourseMenu), un rato después de abrir.
  const scrollRef = useRef<ScrollViewInstance>(null);
  const { height } = useWindowDimensions();
  // Posición del nodo actual en el contenido y alto visible del scroll (medidos).
  const currentY = useRef<number | null>(null);
  // Dónde empieza la unidad de esa lección (null si es la primera).
  const currentUnitTop = useRef<number | null>(null);
  const viewport = useRef(height * 0.7);
  // Hacia dónde quedó tu lección cuando no se ve; null si está en pantalla.
  const [away, setAway] = useState<'up' | 'down' | null>(null);
  // Lección con el recuadro abierto: se cierra al tocar cualquier otra parte o al scrollear.
  const [openLesson, setOpenLesson] = useState<string | null>(null);
  const closeLesson = () => setOpenLesson(null);
  // Android: zona visible (en pasos de media pantalla) para dibujar sólo el recorrido de las unidades
  // cercanas (LessonPath → viewport). En iOS se dibuja todo, como siempre.
  const [pathViewport, setPathViewport] = useState<PathViewport | null>(null);

  // Unidad que estás recorriendo: su tarjeta queda fija arriba y cambia al llegar a la siguiente.
  const unitTops = useRef<UnitTop[]>([]);
  const scrollY = useRef(0);
  const pinnedBottom = useRef(spacing.xs + PINNED_HEIGHT);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  // La línea de una unidad ya se metió debajo de la tarjeta: recién ahí la tarjeta cambia.
  const switchLine = () => pinnedBottom.current - spacing.xl;
  const updatePinned = () => {
    setPinnedId(pinnedUnitId(unitTops.current, scrollY.current, spacing.xs, switchLine()));
  };

  const scrollToCurrent = (animated: boolean) => {
    if (currentY.current === null) return;
    const y = lessonScrollY(
      currentY.current,
      currentUnitTop.current,
      viewport.current * FOCUS_RATIO,
      switchLine(),
    );
    scrollRef.current?.scrollTo({ y, animated });
  };

  // Tocar la pestaña te devuelve a tu lección (el "inicio" del camino).
  useTabPressScroll(scrollRef, scrollToCurrent);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, layoutMeasurement } = e.nativeEvent;
    viewport.current = layoutMeasurement.height;
    scrollY.current = contentOffset.y;
    updatePinned();
    const y = currentY.current;
    const next =
      y === null
        ? null
        : y < contentOffset.y + (pinnedId ? pinnedBottom.current : 0)
          ? 'up'
          : y > contentOffset.y + layoutMeasurement.height
            ? 'down'
            : null;
    if (next !== away) setAway(next);
    if (WINDOWED_PATH) {
      const step = Math.max(1, layoutMeasurement.height / 2);
      const top = Math.floor(Math.max(0, contentOffset.y) / step) * step;
      if (pathViewport?.top !== top) {
        setPathViewport({ top, bottom: top + layoutMeasurement.height + step });
      }
    }
  };

  if (me.isPending || curriculum.isPending) return <LoadingState label={t.loading} />;
  if (me.isError || !me.data) return <ErrorState onRetry={() => void me.refetch()} />;
  if (curriculum.isError || !curriculum.data) {
    return <ErrorState onRetry={() => void curriculum.refetch()} />;
  }

  const { profile } = me.data;
  // Sin selector de nivel: el camino es el primer nivel sin terminar desde el que empezaste.
  const allUnits = curriculum.data.units;
  const startLevel = courseLevel ?? profile.start_level;
  const { level, levels, reachable } = pathLevel(allUnits, startLevel);
  const units = allUnits.filter((u) => u.level === level);
  const pinnedUnit = units.find((u) => u.id === pinnedId);
  const following = nextStartLevel(level);
  const nextLevel = following ? { id: following.id, ready: levels.includes(following.id) } : null;
  const language = languageConfig(profile.target_language);
  // Último nivel terminado entero (con todas sus unidades planificadas): festejo para compartir.
  const doneLevel =
    reachable
      .filter((l) => {
        const ofLevel = allUnits.filter((u) => u.level === l);
        return (
          ofLevel.length >= PLANNED_UNITS_PER_LEVEL &&
          ofLevel.every((u) => u.lessons.length > 0 && u.completedCount >= u.lessons.length)
        );
      })
      .at(-1) ?? null;
  // Idiomas en preparación: el nivel no se muestra como completo si le faltan unidades.
  const pendingUnits = Math.max(0, PLANNED_UNITS_PER_LEVEL - units.length);
  const streak = summary.data?.streak_days ?? 0;
  const activeToday = Boolean(summary.data?.active_today);
  const freezes = summary.data?.streak_freezes ?? 0;
  // La llama lleva el color de su nivel (Chispa, Fuego, azul, violeta, dorada) cuando hoy ya practicó.
  const flame = flameTier(streak).color;
  // De noche y sin practicar hoy: aviso «se apaga en…» y la llama del chip titila (no si ya la perdió).
  const atRisk = streakAtRisk(streak, activeToday, now) && !streakRepair.data;
  // Con el curso terminado, la que toca del repaso diario.
  const currentLesson = (curriculum.data.currentByLevel[level] ?? daily?.current)?.id;
  const claimable = Boolean(missions.data?.all_done && !missions.data.claimed);
  const outOfEnergy = Boolean(energy.view && !energy.view.plus && energy.view.energy === 0);

  const header = (
    <View style={styles.header} onTouchStart={openLesson ? closeLesson : undefined}>
      <View style={styles.headerRow}>
        <View style={styles.flex}>
          {/* Curso que estudias: al tocarlo sale un globo con tus cursos; su «+» abre «Tus cursos». */}
          <CourseMenu language={language} />
        </View>
        <View style={styles.stats}>
          <EnergyButton />
          <PolysChip />
          {/* Tocar la racha abre su calendario (sólo lectura: no cambia la racha). */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.streakA11y(streak, activeToday, freezes)}
            accessibilityHint={streakT.openCalendarHint}
            onPress={() => setCalendarOpen(true)}
            hitSlop={6}
            style={({ pressed }) => [
              styles.streak,
              activeToday && { backgroundColor: `${flame}24`, borderColor: flame },
              pressed && styles.pressed,
            ]}
          >
            {atRisk ? (
              <DyingFlame color={flame} size={22} />
            ) : (
              <Flame
                color={activeToday ? flame : colors.textSubtle}
                fill={activeToday ? flame : 'transparent'}
                size={22}
              />
            )}
            <Text
              variant="heading"
              color="textMuted"
              style={[styles.tabular, activeToday && { color: flame }]}
            >
              {streak}
            </Text>
            {freezes ? (
              <View style={styles.freezeBadge}>
                <Snowflake color={colors.info} size={12} />
                <Text variant="caption" color="info">
                  {freezes}
                </Text>
              </View>
            ) : null}
          </Pressable>
        </View>
      </View>
      <XpStrip />
      <StreakCalendar
        visible={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        streak={streak}
        activeToday={activeToday}
        freezes={freezes}
      />
      {atRisk ? (
        <StreakRiskBanner
          streak={streak}
          freezes={freezes}
          now={now}
          onSave={() =>
            currentLesson
              ? router.push({ pathname: '/lesson/[id]', params: { id: currentLesson } })
              : setCalendarOpen(true)
          }
        />
      ) : null}
      {/* Sin energía, el panel queda a la vista; si no, se abre en un globo desde el chip. */}
      {outOfEnergy ? <EnergyPanel compact /> : null}
      {streakRepair.data ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.lostStreakA11y(daysLabel(streakRepair.data.lost_streak))}
          onPress={() => router.push('/shop')}
          style={({ pressed }) => [styles.banner, styles.risk, pressed && styles.riskPressed]}
        >
          <Flame color={colors.streak} size={22} />
          <View style={styles.flex}>
            <Text variant="bodyStrong" color="streak">
              {t.lostStreak(daysLabel(streakRepair.data.lost_streak))}
            </Text>
            <Text variant="caption">{t.recoverable}</Text>
          </View>
          <ChevronRight color={colors.streak} size={20} />
        </Pressable>
      ) : null}
      {claimable ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.missionsA11y}
          onPress={() => router.push('/missions')}
          style={({ pressed }) => [styles.banner, styles.claim, pressed && styles.riskPressed]}
        >
          <Snowflake color={colors.info} size={22} />
          <View style={styles.flex}>
            <Text variant="bodyStrong" color="info">
              {t.missionsDone}
            </Text>
            <Text variant="caption">{t.openChest}</Text>
          </View>
          <ChevronRight color={colors.info} size={20} />
        </Pressable>
      ) : null}
      {/* Fija arriba del camino: la pantalla abre centrada en tu lección y, si scrolleara, no se vería. */}
      <LearnCoachCard lessonsDone={summary.data?.lessons_completed ?? 0} />
    </View>
  );

  return (
    <Screen
      header={header}
      scrollRef={scrollRef}
      onRefresh={() => {
        void summary.refetch();
        void curriculum.refetch();
        void missions.refetch();
      }}
      refreshing={curriculum.isRefetching}
      contentStyle={styles.content}
      background={<PathScenery language={language.code} />}
      onScroll={handleScroll}
      onScrollBeginDrag={openLesson ? closeLesson : undefined}
      // Tocar en cualquier parte del camino cierra el recuadro (el recuadro frena sus propios toques).
      onTouchStart={openLesson ? closeLesson : undefined}
      overlay={
        <>
          {pinnedUnit ? (
            // El lector de pantalla lee el título en el camino.
            <View
              testID="pinned-unit"
              style={styles.pinned}
              pointerEvents="box-none"
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
            >
              {/* Lo que pasa por detrás se funde con el encabezado: no asoma por encima de la tarjeta. */}
              <LinearGradient
                colors={[colors.background, colors.background, `${colors.background}00`]}
                locations={[0, 0.3, 1]}
                style={StyleSheet.absoluteFill}
                pointerEvents="none"
              />
              <View
                style={styles.pinnedColumn}
                onLayout={(e) => {
                  pinnedBottom.current = e.nativeEvent.layout.y + e.nativeEvent.layout.height;
                }}
              >
                {/* Una por unidad: la barra no se desliza desde el avance de la anterior. */}
                <UnitHeader key={pinnedUnit.id} unit={pinnedUnit} />
              </View>
            </View>
          ) : null}
          {away ? (
            <Animated.View
              entering={calmEnter()}
              exiting={FadeOutDown.duration(140)}
              style={styles.fabWrap}
              pointerEvents="box-none"
            >
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t.goToLesson}
                onPress={() => scrollToCurrent(true)}
                style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
              >
                {away === 'up' ? (
                  <ArrowUp color={colors.onPrimary} size={20} strokeWidth={3} />
                ) : (
                  <ArrowDown color={colors.onPrimary} size={20} strokeWidth={3} />
                )}
                <Text variant="bodyStrong" color="onPrimary">
                  {t.myLesson}
                </Text>
              </Pressable>
            </Animated.View>
          ) : null}
        </>
      }
    >
      {/* Terminaste un nivel entero: festejo con la tarjeta para compartir (una vez). */}
      <LevelCompleteShare language={language.code} level={doneLevel} />
      {/* Tras la 3.ª lección, una vez: «¡Protege tu racha!» con el widget de la racha. */}
      <StreakWidgetPrompt />
      <StreakLostAsk days={focused && !tourPending ? lost.days : null} onShown={lost.done} />
      {/* La lección que toca se precarga: al tocarla abre al instante (lessonWarmup.ts). */}
      <WarmLesson lessonId={currentLesson} />
      {chestOpen && daily ? (
        <DailyChestOpener loop={daily} onClose={() => setChestOpen(false)} />
      ) : null}
      <LearnHero />
      {units.length === 0 ? (
        <EmptyState title={t.noUnits} />
      ) : (
        <LessonPath
          key={level}
          units={units}
          nextLevel={nextLevel}
          pendingUnits={pendingUnits}
          daily={daily}
          repeatsToday={repeatsToday}
          dailyChest={dailyChest}
          onOpenDailyChest={openDailyChest}
          viewport={WINDOWED_PATH ? pathViewport : undefined}
          selected={openLesson}
          onUnitTops={(tops) => {
            unitTops.current = tops;
            updatePinned();
          }}
          onSelectedChange={setOpenLesson}
          onCurrentLayout={(y, unitTop) => {
            const first = currentY.current === null;
            currentY.current = y;
            currentUnitTop.current = unitTop;
            // Al abrir salta directo; si cambió (terminaste una lección), se desliza hasta la nueva.
            scrollToCurrent(!first);
          }}
        />
      )}
      <Text variant="caption" align="center">
        {t.cefr}
      </Text>
    </Screen>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    header: {
      paddingHorizontal: spacing.xl,
      paddingTop: spacing.sm,
      paddingBottom: spacing.xs,
      gap: spacing.sm,
    },
    headerRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    stats: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    pressed: { opacity: 0.7 },
    flex: { flex: 1 },
    // Racha: apagada mientras no estudiaste hoy, encendida en naranja cuando ya cumpliste.
    streak: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.xxs,
      paddingHorizontal: spacing.md,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.border,
    },
    tabular: { fontVariant: ['tabular-nums'] },
    banner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.md,
      borderRadius: radii.md,
      borderWidth: 1,
      backgroundColor: colors.surfaceRaised,
    },
    risk: { borderColor: colors.streak },
    claim: { borderColor: colors.info },
    freezeBadge: { flexDirection: 'row', alignItems: 'center', gap: 2, marginLeft: 2 },
    riskPressed: { opacity: 0.85 },
    content: { paddingTop: spacing.sm, paddingBottom: spacing.huge * 2 },
    pinned: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      paddingTop: spacing.xs,
      alignItems: 'center',
    },
    // Mismo ancho que el contenido del scroll (en la web, la columna centrada de Screen).
    pinnedColumn: {
      width: '100%',
      maxWidth: Platform.OS === 'web' ? 680 : undefined,
      paddingHorizontal: spacing.xl,
    },
    fabWrap: { position: 'absolute', bottom: spacing.lg, left: 0, right: 0, alignItems: 'center' },
    fab: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.md,
      borderRadius: radii.pill,
      backgroundColor: colors.primary,
      borderWidth: 1,
      borderColor: colors.primaryBright,
      ...elevation.glow,
    },
    fabPressed: { backgroundColor: colors.primaryPressed, transform: [{ scale: 0.97 }] },
  }),
);
