import { router } from 'expo-router';
import {
  BookOpen,
  Check,
  Dumbbell,
  Headphones,
  Lock,
  Play,
  Repeat,
  RotateCcw,
  Star,
  Trophy,
  type LucideIcon,
} from 'lucide-react-native';
import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { popIn, useInstantPress } from '@/lib/motion';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, Path, RadialGradient, Stop } from 'react-native-svg';

import {
  Button,
  Card,
  ProgressBar,
  Text,
  colors,
  elevation,
  gradients,
  pathGold,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { useTourTarget } from '@/features/onboarding/tourTargets';

import { energyStatusText } from '@/features/plus/components/Energy';
import { useEnergy } from '@/features/plus/api';
import { ShakingChest } from '@/features/starChests/ShakingChest';
import { STAR_CHEST_ART } from '@/features/starChests/art';
import { SkipLevelCard } from '@/features/skip-level/components/SkipLevelCard';
import { xpStrings } from '@/features/xp/strings';
import { XpPill } from '@/features/xp/XpPill';
import { useStrings } from '@/i18n';

import type { LessonStatus, UnitWithStatus } from '../curriculum';
import type { DailyChest } from '../dailyChest';
import type { DailyLoop } from '../dailyLoop';
import {
  MAP_CURRENT_SIZE,
  MAP_NODE_SIZE,
  arcPath,
  circleLayout,
  lessonKind,
  lessonStars,
  lessonXp,
  mapLayout,
  mapRowHeight,
  segmentPath,
  type LessonKind,
  type PathPoint,
  type UnitTop,
} from '../path';
import { pathStrings } from '../strings';

type Strings = (typeof pathStrings)['es'];

const LIP = 6;
/** Violeta del recorrido: nodos completados. */
const PATH_VIOLET = { fill: '#7C3AED', lip: '#4C1D95' } as const;
/** Degradado de la tarjeta de cada unidad. */
const UNIT_GRADIENT = ['#8B5CF6', '#6D28D9', '#4C1D95'] as const;
/** Color de lo bloqueado (se lee al dibujar: depende del tema). */
const lockedAccent = () => ({ fill: colors.surfaceHighlight, lip: colors.borderStrong });
type Accent = { fill: string; lip: string };
/** Nodos de muestra del nivel siguiente: el camino sigue aunque todavía no haya contenido. */
const UPCOMING_NODES = 4;

/** Ícono dentro del nodo de la lección actual. */
const KIND_ICON: Record<LessonKind, LucideIcon> = {
  lesson: Play,
  review: Dumbbell,
  listening: Headphones,
  words: BookOpen,
  final: Trophy,
};

interface PathNode {
  key: string;
  status: LessonStatus;
  kind: LessonKind;
  label: string;
  /** Encabezado del recuadro: «LECCIÓN 3», «REPASO»… */
  overline: string;
  title: string;
  bestAccuracy: number | null;
  stars: 0 | 1 | 2 | 3;
  /** Ya la completaste alguna vez (da menos XP); sin valor en las que todavía no existen. */
  repeated?: boolean;
  /** Texto del recuadro cuando está bloqueada. */
  lockedMessage: string;
  onStart?: () => void;
}

/** Zona visible del scroll, en coordenadas del contenido (px). */
export interface PathViewport {
  top: number;
  bottom: number;
}

interface Props {
  units: UnitWithStatus[];
  /** Dónde empieza cada unidad, en orden: la pantalla fija arriba el título de la que estás viendo. */
  onUnitTops?: (tops: UnitTop[]) => void;
  /**
   * Posición Y (dentro del contenido del scroll) del nodo actual. Se informa al medir el camino
   * y otra vez cada vez que cambia la lección actual (p. ej. al volver de completar una). `unitTop`:
   * dónde empieza su unidad (null si es la primera del camino).
   */
  onCurrentLayout?: (y: number, unitTop: number | null) => void;
  /**
   * Lección con el recuadro abierto; la controla la pantalla, que lo cierra con cualquier toque
   * (el recuadro frena la propagación de los suyos).
   */
  selected: string | null;
  onSelectedChange: (key: string | null) => void;
  /** Nivel que sigue a este camino; `ready` = ya tiene unidades cargadas. */
  nextLevel?: { id: string; ready: boolean } | null;
  /**
   * Unidades previstas de este nivel que todavía no existen (idiomas en preparación): el camino
   * termina en «Más unidades en camino» en vez de dar el nivel por completo.
   */
  pendingUnits?: number;
  /** Curso terminado: el camino sigue en el círculo del repaso diario, en vez de «próximamente». */
  daily?: DailyLoop | null;
  /** El cofre del centro del círculo; null: sin cofre (la base todavía no lo tiene). */
  dailyChest?: DailyChest | null;
  onOpenDailyChest?: () => void;
  /** Lecciones repetidas que ya dieron XP hoy (useLessonRepeatsToday). */
  repeatsToday?: number;
  /**
   * Con valor (Android), sólo se dibuja el recorrido de las unidades cerca de esta zona (más la de la
   * lección actual y sus vecinas); las demás dejan su hueco con el alto exacto, así el scroll y la
   * posición de la lección actual no cambian. `null`: todavía no hubo scroll. Sin valor (iOS, web,
   * tests): se dibuja todo, como siempre.
   */
  viewport?: PathViewport | null;
}

/** Clave de la sección final (lo que viene después de la última unidad) entre las medidas. */
const END_SECTION = 'end';

/** Margen de recorridos dibujados por encima y por debajo de lo visible, en altos de pantalla. */
const WINDOW_MARGIN_SCREENS = 1.5;

/** Medidas del camino (raíz, secciones, recorridos) para decidir qué unidades dibujar. */
interface PathMeasures {
  root: number;
  sections: ReadonlyMap<string, number>;
  paths: ReadonlyMap<string, number>;
}

/**
 * Mapa de aprendizaje: la tarjeta de la primera unidad, una línea al empezar cada una de las otras (su
 * título lo muestra la tarjeta fija de la pantalla al llegar, nunca dos a la vez) y el recorrido de sus lecciones (en el orden real
 * del currículo). Los nodos van sin texto: el título y las estrellas aparecen al tocar cada uno.
 */
export function LessonPath({
  units,
  onUnitTops,
  onCurrentLayout,
  selected,
  onSelectedChange,
  nextLevel,
  pendingUnits = 0,
  daily = null,
  dailyChest = null,
  onOpenDailyChest,
  repeatsToday = 0,
  viewport,
}: Props) {
  const styles = useStyles();
  const t = useStrings(pathStrings);
  // Offsets medidos con onLayout: raíz → sección → camino → nodo.
  const rootY = useRef<number | null>(null);
  const sectionY = useRef(new Map<string, number>());
  const pathY = useRef(new Map<string, number>());
  const reportedKey = useRef<string | null>(null);
  const windowed = viewport !== undefined;

  // Una vez por camino nuevo (no en cada render de la pantalla: el reloj, la energía, el botón
  // «Mi lección» al scrollear): los nodos quedan con la misma referencia y las secciones no se redibujan.
  const { sections, nextIndex, currentUnitId, currentNodeY } = useMemo(
    () => buildSections(units, t),
    [units, t],
  );
  const dailyNodes = useMemo(() => (daily ? buildDaily(daily, units, t) : null), [daily, units, t]);
  const dailyIndex = dailyNodes?.findIndex((n) => n.status === 'current') ?? -1;
  // Con el curso terminado, «tu lección» es la del círculo (con las 5 hechas, el círculo).
  const currentKey = currentUnitId
    ? `${currentUnitId}:${currentNodeY}`
    : daily
      ? `daily:${daily.day}:${dailyIndex}`
      : null;

  const tryReport = () => {
    if (!onCurrentLayout || !currentKey || reportedKey.current === currentKey) return;
    const section = currentUnitId ?? END_SECTION;
    const s = sectionY.current.get(section);
    const p = pathY.current.get(section);
    if (rootY.current === null || s === undefined || p === undefined) return;
    reportedKey.current = currentKey;
    onCurrentLayout(
      // El círculo entero entra en pantalla: se centra su nodo de arriba.
      rootY.current + s + p + (currentUnitId ? currentNodeY : MAP_CURRENT_SIZE / 2),
      currentUnitId === units[0]?.id ? null : rootY.current + s,
    );
  };

  const reportTops = () => {
    const root = rootY.current;
    if (!onUnitTops || root === null) return;
    const tops: UnitTop[] = [];
    for (const { unit } of sections) {
      const top = sectionY.current.get(unit.id);
      if (top === undefined) return;
      tops.push({ unitId: unit.id, top: root + top });
    }
    const end = sectionY.current.get(END_SECTION);
    if (end !== undefined) tops.push({ unitId: null, top: root + end });
    onUnitTops(tops);
  };

  // Ventana (sólo con `viewport`): las medidas pasan a estado una vez por cuadro, no por cada onLayout.
  const [measures, setMeasures] = useState<PathMeasures | null>(null);
  const snapScheduled = useRef(false);
  const scheduleMeasures = () => {
    if (!windowed || snapScheduled.current) return;
    snapScheduled.current = true;
    requestAnimationFrame(() => {
      snapScheduled.current = false;
      if (rootY.current === null) return;
      setMeasures({
        root: rootY.current,
        sections: new Map(sectionY.current),
        paths: new Map(pathY.current),
      });
    });
  };

  // Lo último de cada render, para los callbacks estables de las secciones.
  const latest = useRef({ tryReport, scheduleMeasures, selected, onSelectedChange });
  useLayoutEffect(() => {
    latest.current = { tryReport, scheduleMeasures, selected, onSelectedChange };
  });

  // Si las medidas no cambian, onLayout no vuelve a dispararse: se reintenta tras cada render (sólo
  // informa una vez por lección actual).
  useEffect(() => {
    tryReport();
  });

  const thisLevel = units[0]?.level ?? '';
  const nextId = nextLevel?.id ?? '';
  const pending = pendingUnits > 0;
  const firstPending = units.length + 1;
  const lockedMessage = pending
    ? t.preparingRange(firstPending, units.length + pendingUnits, thisLevel)
    : nextLevel?.ready
      ? t.finishLevel(thisLevel, nextId)
      : t.preparingLevel(nextId);
  const upcomingOverline = t.levelN(pending ? thisLevel : nextId);
  const upcoming = useMemo(
    (): PathNode[] =>
      Array.from({ length: UPCOMING_NODES }, (_, i) => ({
        key: `upcoming-${i}`,
        status: 'locked',
        kind: i === UPCOMING_NODES - 1 ? 'final' : 'lesson',
        label: t.soonLocked,
        overline: upcomingOverline,
        title: t.soon,
        bestAccuracy: null,
        stars: 0,
        lockedMessage,
      })),
    [t, upcomingOverline, lockedMessage],
  );

  // Estables: tocar un nodo o medir un recorrido no redibuja las demás secciones.
  const select = useCallback((key: string) => {
    const { selected: open, onSelectedChange: change } = latest.current;
    change(open === key ? null : key);
  }, []);
  const onPathLayout = useCallback((unitId: string, y: number) => {
    pathY.current.set(unitId, y);
    latest.current.tryReport();
    latest.current.scheduleMeasures();
  }, []);

  const owns = (nodes: PathNode[]) => selected !== null && nodes.some((n) => n.key === selected);
  const currentIndex = sections.findIndex((s) => s.unit.id === currentUnitId);
  /** ¿Se dibuja el recorrido de esta sección? Siempre, salvo con ventana y lejos de lo visible. */
  const isActive = (index: number, unitId: string, height: number, owned: boolean) => {
    if (!windowed || owned) return true;
    // La lección actual y sus vecinas siempre: es donde abre la pantalla (y el tutorial la ilumina).
    if (Math.abs(index - (currentIndex >= 0 ? currentIndex : 0)) <= 1) return true;
    if (!viewport || !measures) return false;
    const s = measures.sections.get(unitId);
    const p = measures.paths.get(unitId);
    if (s === undefined || p === undefined) return false;
    const top = measures.root + s + p;
    const margin = (viewport.bottom - viewport.top) * WINDOW_MARGIN_SCREENS;
    return top + height >= viewport.top - margin && top <= viewport.bottom + margin;
  };

  return (
    <View
      testID="lesson-map"
      style={styles.root}
      onLayout={(e) => {
        rootY.current = e.nativeEvent.layout.y;
        tryReport();
        reportTops();
        scheduleMeasures();
      }}
    >
      {sections.map(({ unit, first, nodes, height }, index) => {
        const owned = owns(nodes);
        return (
          <View
            key={unit.id}
            testID="lesson-map-section"
            // La sección con el recuadro abierto va por encima de las siguientes.
            style={[styles.section, owned && styles.raised]}
            onLayout={(e) => {
              sectionY.current.set(unit.id, e.nativeEvent.layout.y);
              tryReport();
              reportTops();
              scheduleMeasures();
            }}
          >
            {index === 0 ? <UnitHeader unit={unit} /> : <UnitDivider unit={unit} />}
            <PathSection
              unitId={unit.id}
              firstIndex={first}
              nodes={nodes}
              // Sólo la sección dueña del recuadro recibe la selección: las demás no se redibujan.
              selected={owned ? selected : null}
              onSelect={select}
              onPathLayout={onPathLayout}
              repeatsToday={repeatsToday}
              active={isActive(index, unit.id, height, owned)}
            />
          </View>
        );
      })}

      {daily && dailyNodes ? (
        <View
          testID="daily-loop"
          style={[styles.section, styles.daily, owns(dailyNodes) && styles.raised]}
          onLayout={(e) => {
            sectionY.current.set(END_SECTION, e.nativeEvent.layout.y);
            tryReport();
            reportTops();
          }}
        >
          <UnitBanner
            overline={t.dailyOverline}
            title={t.dailyTitle}
            description={t.dailyDescription}
          />
          <PathSection
            unitId={END_SECTION}
            firstIndex={nextIndex}
            nodes={dailyNodes}
            selected={owns(dailyNodes) ? selected : null}
            onSelect={select}
            onPathLayout={onPathLayout}
            circle
            repeatsToday={repeatsToday}
            chest={dailyChest}
            onOpenChest={onOpenDailyChest}
          />
          {daily.done.size === daily.lessons.length || dailyChest ? (
            <Text variant="bodyStrong" color="textStrong" align="center" style={styles.onScene}>
              {dailyChest?.state === 'ready'
                ? t.dailyChestReady
                : dailyChest && daily.done.size < daily.lessons.length
                  ? t.dailyChestGoal(daily.lessons.length, dailyChest.polys)
                  : t.dailyDone}
            </Text>
          ) : null}
        </View>
      ) : pending || nextLevel ? (
        <View
          testID="lesson-map-section"
          style={[styles.section, owns(upcoming) && styles.raised]}
          onLayout={(e) => {
            sectionY.current.set(END_SECTION, e.nativeEvent.layout.y);
            reportTops();
          }}
        >
          <UnitBanner
            locked
            overline={
              pending
                ? t.levelUnits(thisLevel, units.length, units.length + pendingUnits)
                : t.nextLevel(nextId)
            }
            title={pending ? t.moreUnits : t.pathContinues}
            description={
              pending
                ? t.pendingDescription(thisLevel, firstPending, units.length + pendingUnits)
                : nextLevel?.ready
                  ? t.nextReadyDescription(thisLevel, nextId)
                  : t.nextPendingDescription
            }
          />
          {/* Quien ya sabe este nivel puede rendir una prueba y pasar al siguiente. */}
          {!pending && nextLevel?.ready ? (
            <SkipLevelCard
              level={thisLevel}
              next={nextId}
              onPress={() =>
                router.push({ pathname: '/skip-level/[level]', params: { level: thisLevel } })
              }
            />
          ) : null}
          <PathSection
            firstIndex={nextIndex}
            nodes={upcoming}
            selected={owns(upcoming) ? selected : null}
            onSelect={select}
          />
        </View>
      ) : null}
    </View>
  );
}

/** Nodos del repaso diario: los hechos hoy, el que toca y los que siguen. */
function buildDaily(daily: DailyLoop, units: UnitWithStatus[], t: Strings): PathNode[] {
  return daily.lessons.map((lesson): PathNode => {
    const status: LessonStatus = daily.done.has(lesson.id)
      ? 'completed'
      : lesson.id === daily.current?.id
        ? 'current'
        : 'locked';
    const kind = lessonKind(lesson.id);
    const unit = units.find((u) => u.id === lesson.unitId);
    const stars = lessonStars(lesson.bestAccuracy);
    const overline = unit ? `${unit.level} · ${t.unitN(unit.position)}` : t.dailyTitle;
    return {
      // No es la clave de la lección: la misma está más arriba, en su unidad.
      key: `daily:${lesson.id}`,
      status,
      kind,
      overline,
      title: lesson.title,
      bestAccuracy: lesson.bestAccuracy,
      stars,
      // Por el curso, no por el círculo: ya las habías completado.
      repeated: lesson.status === 'completed',
      label: `${overline}: ${lesson.title}. ${
        status === 'locked'
          ? t.locked
          : status === 'current'
            ? t.nextLesson
            : t.completedStars(stars)
      }`,
      lockedMessage: t.lockedPrevious,
      onStart: () =>
        router.push({ pathname: '/lesson/[id]', params: { id: lesson.id, from: 'path' } }),
    };
  });
}

/** Nodos de cada unidad, el índice global donde arranca su tramo del camino y el alto del tramo. */
function buildSections(units: UnitWithStatus[], t: Strings) {
  let nextIndex = 0;
  let currentUnitId: string | null = null;
  let currentNodeY = 0;
  const sections = units.map((unit) => {
    const first = nextIndex;
    nextIndex += unit.lessons.length;
    const currentIndex = unit.lessons.findIndex((l) => l.status === 'current');
    if (currentIndex >= 0 && currentUnitId === null) {
      currentUnitId = unit.id;
      // El alto de las filas no depende del ancho: se puede calcular antes de medir.
      currentNodeY =
        unit.lessons.slice(0, currentIndex).reduce((y, l) => y + mapRowHeight(l.status), 0) +
        mapRowHeight('current') / 2;
    }
    let lessonNumber = 0;
    const nodes = unit.lessons.map((lesson): PathNode => {
      const kind = lessonKind(lesson.id);
      if (kind === 'lesson') lessonNumber += 1;
      const overline = kind === 'lesson' ? t.lessonN(lessonNumber) : t.kinds[kind];
      const stars = lessonStars(lesson.bestAccuracy);
      return {
        key: lesson.id,
        status: lesson.status,
        kind,
        overline,
        title: lesson.title,
        bestAccuracy: lesson.bestAccuracy,
        stars,
        repeated: lesson.status === 'completed',
        label: `${overline}: ${lesson.title}. ${
          lesson.status === 'locked'
            ? t.locked
            : lesson.status === 'current'
              ? t.nextLesson
              : t.completedStars(stars)
        }`,
        lockedMessage: t.lockedPrevious,
        onStart: () =>
          router.push({ pathname: '/lesson/[id]', params: { id: lesson.id, from: 'path' } }),
      };
    });
    // Mismo alto que mapLayout (no depende del ancho).
    const height = unit.lessons.reduce((y, l) => y + mapRowHeight(l.status), 0);
    return { unit, first, nodes, height };
  });
  return { sections, nextIndex, currentUnitId: currentUnitId as string | null, currentNodeY };
}

/** Comienzo de una unidad en el camino: una línea con su número. */
function UnitDivider({ unit }: { unit: UnitWithStatus }) {
  const styles = useStyles();
  const t = useStrings(pathStrings);
  return (
    <View
      style={styles.divider}
      accessible
      accessibilityRole="header"
      // La tarjeta fija no la lee el lector de pantalla: el título y el avance van acá.
      accessibilityLabel={`${t.unitN(unit.position)}: ${unit.title}. ${t.unitProgress(
        `${unit.completedCount}/${unit.lessons.length}`,
      )}`}
    >
      <View style={styles.dividerLine} />
      <Text variant="heading" color="textStrong" style={styles.dividerText}>
        {t.unitN(unit.position)}
      </Text>
      <View style={styles.dividerLine} />
    </View>
  );
}

/** Título de una unidad: el mismo en el camino y fijo arriba mientras se recorre (Aprender). */
export function UnitHeader({ unit }: { unit: UnitWithStatus }) {
  const t = useStrings(pathStrings);
  const total = unit.lessons.length;
  return (
    <UnitBanner
      overline={`${t.unitN(unit.position)} · ${unit.level}`}
      title={`${unit.emoji} ${unit.title}`}
      progress={total ? unit.completedCount / total : 0}
      progressLabel={`${unit.completedCount}/${total}`}
    />
  );
}

/** Tarjeta de la unidad, lo más baja posible: número y nivel, título y progreso real. */
const UnitBanner = memo(function UnitBanner(props: {
  /** Banner gris de lo que todavía no existe: texto del tema (en claro el fondo es claro). */
  locked?: boolean;
  overline: string;
  title: string;
  /** En lo que todavía no existe (qué falta) y en el repaso diario. */
  description?: string;
  progress?: number;
  progressLabel?: string;
}) {
  const styles = useStyles();
  const t = useStrings(pathStrings);
  // Sobre el violeta de la unidad el texto va blanco en los dos temas.
  const strong = props.locked ? 'textStrong' : 'onPrimary';
  return (
    <Card
      gradient={props.locked ? gradients.locked : UNIT_GRADIENT}
      style={[styles.banner, !props.locked && styles.bannerBrand]}
    >
      <View style={styles.bannerTop}>
        <Text variant="overline" color={strong} style={styles.flex} numberOfLines={1}>
          {props.overline}
        </Text>
        {props.progressLabel ? (
          <Text variant="caption" color={strong} style={[styles.tabular, styles.bannerCount]}>
            {props.progressLabel}
          </Text>
        ) : null}
      </View>
      <Text variant="heading" color={strong} numberOfLines={1} style={styles.bannerTitle}>
        {props.title}
      </Text>
      {props.description ? (
        <Text
          variant="caption"
          color={props.locked ? 'text' : strong}
          numberOfLines={2}
          style={styles.bannerDescription}
        >
          {props.description}
        </Text>
      ) : null}
      {props.progress !== undefined ? (
        <ProgressBar
          value={props.progress}
          height={4}
          colors={[colors.onPrimary, '#DDD6FE']}
          accessibilityLabel={t.unitProgress(props.progressLabel ?? '')}
        />
      ) : null}
    </Card>
  );
});

/** Tramos entre nodos: los andados (hasta la lección actual) como camino luminoso; el resto, puntos. */
const PathTrail = memo(function PathTrail({
  points,
  nodes,
  width,
  height,
  radius,
}: {
  points: PathPoint[];
  nodes: PathNode[];
  width: number;
  height: number;
  /** Con valor, el camino es un círculo de este radio que se cierra con las lecciones del día hechas. */
  radius?: number;
}) {
  const segments = points.slice(1).flatMap((to, i) => {
    const from = points[i];
    const node = nodes[i + 1];
    return from && node
      ? [
          {
            key: node.key,
            d: radius === undefined ? segmentPath(from, to) : arcPath(from, to, radius),
            lit: node.status !== 'locked',
          },
        ]
      : [];
  });
  const [first] = points;
  const last = points.at(-1);
  if (radius !== undefined && first && last && points.length > 2) {
    segments.push({
      key: 'close',
      d: arcPath(last, first, radius),
      lit: nodes.every((n) => n.status === 'completed'),
    });
  }
  return (
    <Svg width={width} height={height} style={StyleSheet.absoluteFill} pointerEvents="none">
      {segments
        .filter((s) => !s.lit)
        .map((s) => (
          <Path
            key={s.key}
            d={s.d}
            // Violeta claro: el gris del borde se perdía sobre las escenas oscuras.
            stroke={colors.primarySoft}
            strokeOpacity={0.6}
            strokeWidth={8}
            strokeLinecap="round"
            strokeDasharray="0.1 15"
            fill="none"
          />
        ))}
      {/* Brillo ancho y translúcido debajo, trazo claro encima: el camino «iluminado». */}
      {segments
        .filter((s) => s.lit)
        .map((s) => (
          <Path
            key={`glow-${s.key}`}
            d={s.d}
            stroke={colors.primaryBright}
            strokeOpacity={0.3}
            strokeWidth={16}
            strokeLinecap="round"
            fill="none"
          />
        ))}
      {segments
        .filter((s) => s.lit)
        .map((s) => (
          <Path
            key={`core-${s.key}`}
            d={s.d}
            stroke={colors.primarySoft}
            strokeWidth={6}
            strokeLinecap="round"
            fill="none"
          />
        ))}
    </Svg>
  );
});

/**
 * Recorrido de una unidad. Con `active` en false (ventana de Android, lejos de lo visible) queda sólo
 * su hueco, con el mismo alto: ni nodos ni trazos (cada ícono y estrella es un SVG).
 */
const PathSection = memo(function PathSection({
  unitId,
  firstIndex,
  nodes,
  selected,
  onSelect,
  onPathLayout,
  active = true,
  circle = false,
  repeatsToday = 0,
  chest = null,
  onOpenChest,
}: {
  unitId?: string;
  firstIndex: number;
  nodes: PathNode[];
  selected: string | null;
  onSelect: (key: string) => void;
  /** Posición del recorrido dentro de su sección (para ubicar la lección actual). */
  onPathLayout?: (unitId: string, y: number) => void;
  active?: boolean;
  /** El repaso diario: en círculo, con cuántas llevas en el centro. */
  circle?: boolean;
  repeatsToday?: number;
  chest?: DailyChest | null;
  onOpenChest?: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(pathStrings);
  const [width, setWidth] = useState(0);
  const { points, height, ring } = useMemo(() => {
    if (circle) {
      const layout = circleLayout(nodes.length, width || 1);
      return { ...layout, ring: layout };
    }
    const statuses = nodes.map((n) => n.status);
    return { ...mapLayout(firstIndex, statuses, width || 1), ring: null };
  }, [circle, firstIndex, nodes, width]);
  const done = nodes.filter((n) => n.status === 'completed').length;
  const openIndex = nodes.findIndex((n) => n.key === selected);
  const open = nodes[openIndex];
  const openPoint = points[openIndex];

  return (
    <View
      testID="lesson-map-path"
      style={[styles.path, { height }]}
      onLayout={(e) => {
        setWidth(e.nativeEvent.layout.width);
        if (unitId) onPathLayout?.(unitId, e.nativeEvent.layout.y);
      }}
    >
      {width && active ? (
        <>
          <PathTrail
            points={points}
            nodes={nodes}
            width={width}
            height={height}
            radius={ring?.radius}
          />
          {ring && chest?.state === 'ready' ? (
            <Pressable
              style={[
                styles.ringCenter,
                { left: ring.center.x - RING_CENTER / 2, top: ring.center.y - RING_CENTER / 2 },
              ]}
              accessibilityRole="button"
              accessibilityLabel={t.dailyChestOpen}
              hitSlop={12}
              onPress={onOpenChest}
            >
              <ShakingChest size={80} />
            </Pressable>
          ) : ring ? (
            <View
              style={[
                styles.ringCenter,
                { left: ring.center.x - RING_CENTER / 2, top: ring.center.y - RING_CENTER / 2 },
              ]}
              accessible
              accessibilityLabel={t.dailyProgress(done, nodes.length)}
            >
              {chest ? (
                <AppImage
                  source={chest.state === 'opened' ? STAR_CHEST_ART.open : STAR_CHEST_ART.closed}
                  style={styles.ringChest}
                  resizeMode="contain"
                  accessible={false}
                />
              ) : done === nodes.length ? (
                <Check color={colors.success} size={30} strokeWidth={3.5} />
              ) : (
                <Repeat color={colors.primarySoft} size={26} strokeWidth={2.75} />
              )}
              <Text variant="title" color="textStrong" style={styles.tabular}>
                {`${done}/${nodes.length}`}
              </Text>
            </View>
          ) : null}

          {nodes.map((node, i) => (
            <LessonNode
              key={node.key}
              node={node}
              x={points[i]?.x ?? 0}
              y={points[i]?.y ?? 0}
              onSelect={onSelect}
            />
          ))}

          {open && openPoint ? (
            <LessonPopover
              // Una instancia por lección: al pasar de una a otra se vuelve a abrir con su animación.
              key={open.key}
              node={open}
              xp={open.repeated === undefined ? null : lessonXp(open.repeated, repeatsToday)}
              x={openPoint.x}
              top={
                openPoint.y +
                (open.status === 'current' ? MAP_CURRENT_SIZE / 2 : (MAP_NODE_SIZE + LIP) / 2) +
                spacing.md
              }
              accent={open.stars === 3 ? pathGold : PATH_VIOLET}
            />
          ) : null}
        </>
      ) : null}
    </View>
  );
});

const LessonNode = memo(function LessonNode({
  node,
  x,
  y,
  onSelect,
}: {
  node: PathNode;
  x: number;
  y: number;
  onSelect: (key: string) => void;
}) {
  const styles = useStyles();
  const locked = node.status === 'locked';
  const current = node.status === 'current';
  const golden = node.stars === 3;
  const accent: Accent = locked ? lockedAccent() : golden ? pathGold : PATH_VIOLET;
  const onPress = () => onSelect(node.key);
  // El tutorial ilumina la lección actual (sólo la vista del nodo actual usa esta ref).
  const tourRef = useTourTarget('learn-lesson');
  const press = useInstantPress(onPress);
  const iconColor = locked ? colors.textMuted : golden ? colors.background : colors.onPrimary;

  if (current) {
    const Icon = KIND_ICON[node.kind];
    const glow = MAP_CURRENT_SIZE * 1.8;
    const gradientId = `glow-${node.key}`;
    return (
      <View
        ref={tourRef}
        collapsable={false}
        style={[
          styles.currentSlot,
          { left: x - MAP_CURRENT_SIZE / 2, top: y - MAP_CURRENT_SIZE / 2 },
        ]}
      >
        <Svg
          width={glow}
          height={glow}
          style={[
            styles.currentGlow,
            { left: -(glow - MAP_CURRENT_SIZE) / 2, top: -(glow - MAP_CURRENT_SIZE) / 2 },
          ]}
          pointerEvents="none"
        >
          <Defs>
            <RadialGradient id={gradientId} cx="50%" cy="50%" r="50%">
              <Stop offset="0.35" stopColor={colors.primaryBright} stopOpacity={0.55} />
              <Stop offset="1" stopColor={colors.primaryBright} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={glow / 2} cy={glow / 2} r={glow / 2} fill={`url(#${gradientId})`} />
        </Svg>
        <PulseRing color={colors.primaryBright} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={node.label}
          {...press}
          onTouchStart={(e) => e.stopPropagation()}
          hitSlop={8}
          style={styles.currentRing}
        >
          {({ pressed }) => (
            <View style={[styles.currentFace, pressed && styles.currentFacePressed]}>
              <Icon
                color={colors.onPrimary}
                size={32}
                strokeWidth={2.75}
                fill={node.kind === 'lesson' ? colors.onPrimary : 'transparent'}
              />
            </View>
          )}
        </Pressable>
      </View>
    );
  }

  const Icon = node.kind === 'final' && !locked ? Trophy : locked ? Lock : Check;
  return (
    <View
      style={[styles.nodeSlot, { left: x - MAP_NODE_SIZE / 2, top: y - (MAP_NODE_SIZE + LIP) / 2 }]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={node.label}
        {...press}
        // El nodo decide solo (abre el suyo o cierra si ya estaba abierto): que la pantalla no
        // cierre el recuadro antes y lo vuelva a abrir.
        onTouchStart={(e) => e.stopPropagation()}
        hitSlop={8}
      >
        {({ pressed }) => (
          <View style={styles.nodeBody}>
            <View style={[styles.nodeLip, { backgroundColor: accent.lip }]} />
            <View
              style={[
                styles.nodeFace,
                locked && styles.nodeFaceLocked,
                { backgroundColor: accent.fill, transform: [{ translateY: pressed ? LIP : 0 }] },
              ]}
            >
              <Icon color={iconColor} size={locked ? 26 : 30} strokeWidth={locked ? 2.5 : 3.5} />
            </View>
          </View>
        )}
      </Pressable>
    </View>
  );
});

/** Recuadro bajo una lección: título, estado, estrellas y empezar/repetir, o qué falta si está bloqueada. */
function LessonPopover({
  node,
  xp,
  x,
  top,
  accent,
}: {
  node: PathNode;
  /** La XP que vas a ganar; null: no se sabe. */
  xp: number | null;
  x: number;
  top: number;
  accent: Accent;
}) {
  const styles = useStyles();
  const locked = node.status === 'locked';
  const current = node.status === 'current';
  const perfect = node.stars === 3;
  const percent = Math.round((node.bestAccuracy ?? 0) * 100);
  const energy = useEnergy().view;
  const t = useStrings(pathStrings);
  const tx = useStrings(xpStrings);
  const reduceMotion = useReducedMotion();

  return (
    <Animated.View
      entering={reduceMotion ? FadeIn.duration(80) : popIn}
      // Los toques dentro del recuadro no llegan a la pantalla, que lo cerraría.
      onTouchStart={(e) => e.stopPropagation()}
      style={[
        styles.popover,
        // Crece desde la flechita, que apunta a la lección tocada.
        { top, transformOrigin: [x, 0, 0] },
        !locked && { borderColor: accent.fill },
      ]}
    >
      <View
        style={[styles.arrow, { left: x - ARROW / 2 - 1 }, !locked && { borderColor: accent.fill }]}
      />
      <View style={styles.popoverTop}>
        <Text
          variant="overline"
          color={locked ? 'textMuted' : perfect ? 'gold' : 'primarySoft'}
          style={styles.flex}
        >
          {node.overline} · {locked ? t.locked : current ? t.statusPending : t.statusDone}
        </Text>
        {locked && xp ? <XpPill amount={xp} /> : null}
      </View>
      <Text variant="heading">{node.title}</Text>

      {locked ? (
        <Text color="textMuted">{node.lockedMessage}</Text>
      ) : (
        <>
          <View style={styles.popoverStars} accessible accessibilityLabel={t.starsOf(node.stars)}>
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                size={28}
                color={n <= node.stars ? colors.gold : colors.textSubtle}
                fill={n <= node.stars ? colors.gold : 'transparent'}
              />
            ))}
          </View>
          <Text color="textMuted">
            {current ? t.currentHint : perfect ? t.perfectHint : t.bestHint(percent)}
          </Text>
          <Button
            label={current ? t.start : t.redo}
            icon={
              current ? (
                <Play color={colors.onPrimary} fill={colors.onPrimary} size={18} />
              ) : (
                <RotateCcw color={colors.onPrimary} size={18} />
              )
            }
            trailing={xp ? <XpPill amount={xp} /> : undefined}
            onPress={node.onStart ?? (() => {})}
          />
          {xp === 0 ? (
            <Text variant="caption" align="center">
              {tx.repeatCap}
            </Text>
          ) : null}
          {energy && !energy.plus ? (
            <Text variant="caption" align="center">
              {t.energyCost(energy.energy, energy.max)}
              {energy.energy === 0 ? ` · ${energyStatusText(energy)}` : ''}
            </Text>
          ) : null}
        </>
      )}
    </Animated.View>
  );
}

function PulseRing({ color }: { color: string }) {
  const styles = useStyles();
  const reduceMotion = useReducedMotion();
  const t = useSharedValue(0);

  useEffect(() => {
    if (!reduceMotion) t.value = withRepeat(withTiming(1, { duration: 1600 }), -1, false);
  }, [reduceMotion, t]);

  const style = useAnimatedStyle(() => ({
    opacity: reduceMotion ? 0.3 : 0.5 * (1 - t.value),
    transform: [{ scale: reduceMotion ? 1.1 : 1 + 0.3 * t.value }],
  }));

  return <Animated.View style={[styles.pulse, { borderColor: color }, style]} />;
}

const ARROW = 16;
const RING_CENTER = 96;
const useStyles = themedStyles(() =>
  StyleSheet.create({
    root: { gap: spacing.xxl },
    section: { gap: spacing.sm },
    raised: { zIndex: 2 },
    // Lugar para el recuadro de las lecciones de abajo del círculo: es lo último de la pantalla.
    daily: { gap: spacing.lg, paddingBottom: 260 },
    onScene: {
      textShadowColor: colors.backgroundDeep,
      textShadowRadius: 6,
      textShadowOffset: { width: 0, height: 1 },
    },
    ringCenter: {
      position: 'absolute',
      width: RING_CENTER,
      height: RING_CENTER,
      borderRadius: RING_CENTER / 2,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceRaised,
    },
    ringChest: { width: 50, height: 50 },
    flex: { flex: 1 },
    tabular: { fontVariant: ['tabular-nums'] },

    // Tarjeta compacta: deja ver más lecciones del recorrido en la primera pantalla.
    banner: { gap: spacing.xs, paddingVertical: spacing.sm, paddingHorizontal: spacing.lg },
    bannerBrand: { borderColor: 'rgba(196, 181, 253, 0.55)', ...elevation.glow },
    bannerTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    bannerTitle: { fontSize: 16, lineHeight: 20 },
    bannerDescription: { fontSize: 12, lineHeight: 16 },
    bannerCount: { fontSize: 12, lineHeight: 14, fontWeight: '700' },

    divider: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.xs,
    },
    dividerLine: {
      flex: 1,
      height: 2,
      borderRadius: 1,
      backgroundColor: 'rgba(196, 181, 253, 0.4)',
    },
    dividerText: {
      fontSize: 18,
      lineHeight: 24,
      fontWeight: '800',
      letterSpacing: 1.5,
      textShadowColor: colors.backgroundDeep,
      textShadowRadius: 6,
      textShadowOffset: { width: 0, height: 1 },
    },

    path: { width: '100%' },
    nodeSlot: { position: 'absolute', width: MAP_NODE_SIZE, alignItems: 'center' },
    nodeBody: { width: MAP_NODE_SIZE, height: MAP_NODE_SIZE + LIP },
    nodeLip: {
      position: 'absolute',
      bottom: 0,
      width: MAP_NODE_SIZE,
      height: MAP_NODE_SIZE,
      borderRadius: MAP_NODE_SIZE / 2,
    },
    nodeFace: {
      width: MAP_NODE_SIZE,
      height: MAP_NODE_SIZE,
      borderRadius: MAP_NODE_SIZE / 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    nodeFaceLocked: { borderWidth: 1.5, borderColor: colors.borderStrong },

    currentSlot: {
      position: 'absolute',
      width: MAP_CURRENT_SIZE,
      height: MAP_CURRENT_SIZE,
      alignItems: 'center',
      justifyContent: 'center',
    },
    currentGlow: { position: 'absolute' },
    currentRing: {
      width: MAP_CURRENT_SIZE,
      height: MAP_CURRENT_SIZE,
      borderRadius: MAP_CURRENT_SIZE / 2,
      borderWidth: 3,
      borderColor: colors.primaryBright,
      backgroundColor: colors.backgroundDeep,
      alignItems: 'center',
      justifyContent: 'center',
    },
    currentFace: {
      width: MAP_CURRENT_SIZE - 18,
      height: MAP_CURRENT_SIZE - 18,
      borderRadius: (MAP_CURRENT_SIZE - 18) / 2,
      borderWidth: 3,
      borderColor: '#EDE9FE',
      backgroundColor: PATH_VIOLET.fill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    currentFacePressed: { transform: [{ scale: 0.94 }] },
    pulse: {
      position: 'absolute',
      width: MAP_CURRENT_SIZE,
      height: MAP_CURRENT_SIZE,
      borderRadius: MAP_CURRENT_SIZE / 2,
      borderWidth: 4,
    },

    popover: {
      position: 'absolute',
      left: 0,
      right: 0,
      zIndex: 10,
      gap: spacing.sm,
      padding: spacing.lg,
      borderRadius: radii.xl,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.borderStrong,
      ...elevation.card,
      elevation: 12,
    },
    arrow: {
      position: 'absolute',
      top: -ARROW / 2 - 1,
      width: ARROW,
      height: ARROW,
      backgroundColor: colors.surfaceRaised,
      borderLeftWidth: 1,
      borderTopWidth: 1,
      borderColor: colors.borderStrong,
      transform: [{ rotate: '45deg' }],
    },
    popoverTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    popoverStars: { flexDirection: 'row', gap: spacing.xs },
  }),
);
