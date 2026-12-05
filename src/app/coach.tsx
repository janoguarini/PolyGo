import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
  BookOpen,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock,
  Crown,
  Lock,
  Play,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react-native';
import { useMemo, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  coachSessionPlan,
  diagnose,
  errorJourney,
  pickCoachReview,
  sessionMix,
  type CoachArea,
} from '@shared/coach';
import type { TopicUnit } from '@shared/focusReview';
import { LANGUAGES } from '@shared/languages';
import { COACH } from '@shared/plus';

import {
  Button,
  ErrorState,
  LoadingState,
  Screen,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { useCoachStatus, useImprovedThisMonth, type CoachStatus } from '@/features/coach/api';
import { PatternCard } from '@/features/coach/PatternCard';
import { RankedCoachCard } from '@/features/coach/RankedCoachCard';
import { PATTERN_SESSION_UNIT, patternCourse, useCoachPatterns } from '@/features/coach/patterns';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { coachProgress, sessionAccuracy } from '@/features/coach/progress';
import type { WordProgressEntry } from '@/features/learning/api';
import { useCurriculum, useMyWords } from '@/features/learning/hooks';
import { useMyProfile } from '@/features/profile/hooks';
import { GoldButton, PLUS_INK } from '@/features/plus/components/GoldButton';
import { useInterfaceLanguage, useLocale, useStrings } from '@/i18n';
import { languageShortName } from '@/i18n/languages';
import { coachStrings } from '@/i18n/screens/coach';
import { coachPatternStrings } from '@/i18n/screens/coachPatterns';

/** Palabras que se muestran como adelanto de la sesión. */
const PREVIEW_WORDS = 8;
/** Colores de las etapas de un error: por mejorar (rojo), en control (ámbar), mejorado (verde). */
const STAGE_COLORS = { toFix: '#FB7185', inCheck: '#FBBF24', eliminated: '#34D399' } as const;
/** Colores de prioridad de las áreas a mejorar (1.ª, 2.ª, 3.ª). */
const PRIORITY = ['#FB7185', '#FB923C', '#A78BFA'] as const;

/**
 * Coach (PolyGo Plus, primera versión sin IA generativa), con el mismo lenguaje visual que el repaso
 * inteligente y el repaso por tema. Todo sale de datos reales: arriba, las palabras en las que te
 * equivocas (lo que el Coach entrena); el diagnóstico por reglas (shared/coach), la sesión propuesta
 * con las mismas reglas que usa el servidor (coachSessionPlan / pickCoachReview: primero tus errores
 * y después refuerzo, de 10 a 12 ejercicios) y tus sesiones anteriores (get_coach_status). Se
 * desbloquea al completar una unidad. Diagnóstico, plan e historial son gratis; empezar una sesión
 * requiere Plus o una de las 2 de prueba (las cuenta el servidor).
 */
export default function CoachScreen() {
  const styles = useStyles();
  const t = useStrings(coachStrings);
  const ui = useInterfaceLanguage();
  const words = useMyWords();
  const curriculum = useCurriculum();
  const status = useCoachStatus();
  // Coach por patrones (fase 4): en los cursos con reglas propias (por ahora, inglés para
  // hispanohablantes) lo primero es lo que detectó en tus errores y la sesión se arma con eso.
  const patterns = useCoachPatterns();
  const tp = useStrings(coachPatternStrings);

  const units = useMemo<TopicUnit[]>(
    () =>
      (curriculum.data?.units ?? []).map((u) => ({
        id: u.id,
        level: u.level,
        emoji: u.emoji,
        title: ui === 'en' && u.titleEn ? u.titleEn : u.title,
      })),
    [curriculum.data, ui],
  );
  const diagnosis = useMemo(
    () => (words.data ? diagnose(units, words.data) : null),
    [units, words.data],
  );
  const plan = useMemo(
    () => (diagnosis && words.data ? coachSessionPlan(diagnosis, words.data) : null),
    [diagnosis, words.data],
  );
  const preview = useMemo<WordProgressEntry[]>(
    () => (words.data && plan ? pickCoachReview(words.data, plan.unitIds, PREVIEW_WORDS) : []),
    [words.data, plan],
  );
  // Tus errores según el repaso espaciado: por mejorar, en control (1, 3 y 7 días) y mejorados.
  const [now] = useState(() => Date.now());
  const journey = useMemo(() => errorJourney(words.data ?? [], now), [words.data, now]);
  // La sesión que se propone, tal como la arma el servidor: para mostrar su mezcla.
  const sessionWords = useMemo<WordProgressEntry[]>(
    () => (words.data && plan ? pickCoachReview(words.data, plan.unitIds) : []),
    [words.data, plan],
  );
  const me = useMyProfile().data?.profile;
  const name = me?.display_name?.trim() || me?.username || '';
  const improvedMonth = useImprovedThisMonth(me?.target_language).data ?? null;
  // El Coach se desbloquea al completar una unidad: antes no hay errores suficientes para entrenar.
  const unitGate = useMemo(() => {
    const all = curriculum.data?.units ?? [];
    const scored = all
      .filter((u) => u.lessons.length > 0)
      .map((u) => ({ id: u.id, done: u.completedCount, total: u.lessons.length }));
    const best = [...scored].sort((a, b) => b.done / b.total - a.done / a.total)[0] ?? null;
    return {
      unlocked: scored.some((u) => u.done >= u.total),
      // Coach por patrones: alcanza con haber hecho una lección (con pocos o ningún error, la sesión
      // se completa con el diagnóstico exprés).
      started: scored.some((u) => u.done > 0),
      best,
    };
  }, [curriculum.data]);

  if (words.isPending || curriculum.isPending || status.isPending) return <LoadingState />;
  if (words.isError || curriculum.isError || !diagnosis) {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <ErrorState
          message={t.loadError}
          onRetry={() => {
            void words.refetch();
            void curriculum.refetch();
          }}
        />
      </Screen>
    );
  }

  const coach = status.data;
  const patternMode = patternCourse(patterns.data) !== null;
  const found = patternMode ? patterns.data!.patterns.slice(0, 3) : [];
  // Por unidades: una unidad completa. Por patrones: una lección.
  const unlocked = patternMode ? unitGate.started : unitGate.unlocked;
  const weak = diagnosis.status === 'ok' ? diagnosis.weak : [];
  const strong = diagnosis.status === 'insufficient_data' ? [] : diagnosis.strong;
  // Sesión sólo con la unidad completada y al menos COACH.minSession ejercicios: nunca de 1 o 2.
  const ready = unitGate.unlocked && plan !== null && plan.exercises >= COACH.minSession;
  const mix = sessionMix(sessionWords);
  const bestUnit = unitGate.best;
  const bestUnitTitle = bestUnit ? (units.find((u) => u.id === bestUnit.id)?.title ?? '') : '';
  // El Coach te habla a vos: tu nombre y la palabra concreta que más te cuesta de esta sesión.
  const worst = sessionWords.find((e) => e.incorrectCount > 0 && e.stage <= 0);
  const bubble = !unlocked
    ? patternMode
      ? tp.bubbleLocked
      : t.bubbleLocked
    : diagnosis.status === 'insufficient_data'
      ? t.bubbleNew(diagnosis.studied, diagnosis.needed)
      : ready && worst && name
        ? t.bubbleWord(name, worst.word.text, worst.incorrectCount)
        : ready && mix.checks > 0 && name
          ? t.bubbleChecks(name, mix.checks)
          : ready && plan.kind === 'focus'
            ? t.bubbleFocus(weak.map((a) => a.unit.title))
            : ready
              ? t.bubbleTraining(mix.errors + mix.checks, plan.exercises)
              : t.bubbleClean;
  const start = () =>
    plan &&
    router.push({ pathname: '/review', params: { mode: 'coach', units: plan.unitIds.join(',') } });

  return (
    <Screen edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.back}
          hitSlop={8}
          onPress={() => router.back()}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <ChevronLeft color={colors.textStrong} size={26} />
        </Pressable>
        <View style={styles.headerTitle}>
          <Sparkles color={colors.gold} size={22} />
          <Text variant="heading" color="textStrong" accessibilityRole="header">
            {t.title}
          </Text>
        </View>
        {coach ? <StatusPill coach={coach} /> : null}
      </View>

      {/* Lo primero que ves: tu ruta para mejorar tus errores (por mejorar → en control → mejorados). */}
      <LinearGradient
        colors={['#7A1F4E', '#4A1A8A', '#241258']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.heroHead}>
          <Text style={[styles.errorsOverline, styles.flex]}>{t.journeyTitle}</Text>
          <View style={styles.sourceTag}>
            <Text style={styles.sourceTagText}>{t.sourceLessons}</Text>
          </View>
        </View>
        {journey.total > 0 ? (
          <>
            <View style={styles.stages}>
              <Stage color={STAGE_COLORS.toFix} value={journey.toFix.length} label={t.stageToFix} />
              <ChevronRight color="rgba(255,255,255,0.45)" size={18} />
              <Stage
                color={STAGE_COLORS.inCheck}
                value={journey.inCheck.length}
                label={t.stageInCheck}
              />
              <ChevronRight color="rgba(255,255,255,0.45)" size={18} />
              <Stage
                color={STAGE_COLORS.eliminated}
                value={journey.eliminated.length}
                label={t.stageEliminated}
              />
            </View>
            <View style={{ gap: spacing.xs }}>
              <View style={styles.lockTrack}>
                <View
                  style={[
                    styles.eliminatedFill,
                    {
                      width: `${Math.max(3, (journey.eliminated.length / journey.total) * 100)}%`,
                    },
                  ]}
                />
              </View>
              <Text variant="caption" color="textStrong" style={styles.bold}>
                🏆 {t.eliminatedProgress(journey.eliminated.length, journey.total)}
                {improvedMonth ? ` · ${t.monthImproved(improvedMonth)}` : ''}
              </Text>
            </View>
            {journey.toFix.length > 0 ? (
              <View style={styles.chips}>
                {journey.toFix.slice(0, 6).map((e) => (
                  <View key={e.word.id} style={styles.errorChip}>
                    <Text style={styles.chipText} color="textStrong">
                      {e.word.text}
                    </Text>
                    <Text style={styles.errorTimes}>×{e.incorrectCount}</Text>
                  </View>
                ))}
                {journey.toFix.length > 6 ? (
                  <View style={styles.errorChip}>
                    <Text style={styles.chipText} color="text">
                      +{journey.toFix.length - 6}
                    </Text>
                  </View>
                ) : null}
              </View>
            ) : null}
            {journey.checksDue > 0 || journey.nextCheck ? (
              <View style={styles.row}>
                <CalendarClock color={STAGE_COLORS.inCheck} size={16} />
                <Text variant="caption" color="textStrong" style={[styles.bold, styles.flex]}>
                  {journey.checksDue > 0
                    ? t.checksDueNow(journey.checksDue)
                    : t.nextCheckIn(journey.nextCheck!.days, journey.nextCheck!.count)}
                </Text>
              </View>
            ) : null}
          </>
        ) : (
          <View style={styles.errorsHead}>
            <CircleCheck color={colors.success} size={36} />
            <View style={styles.flex}>
              <Text variant="heading" color="textStrong">
                {t.errorsNone}
              </Text>
              <Text style={styles.errorsPromise} color="text">
                {t.errorsNoneBody}
              </Text>
            </View>
          </View>
        )}
      </LinearGradient>

      {/* Tus errores de Ranked, con de qué partida salen: todo se entrena desde el Coach. */}
      <RankedCoachCard />

      {/* Coach por patrones: debajo de tu ruta, lo que detectó en TUS errores (con tu ejemplo real). */}
      {patternMode ? (
        <View style={styles.patterns}>
          <Text style={styles.overline}>{tp.overline}</Text>
          {found.length > 0 ? (
            found.map((p, i) => <PatternCard key={p.key} pattern={p} index={i} compact />)
          ) : (
            <View style={styles.patternsEmpty}>
              <Text variant="bodyStrong" color="textStrong">
                {tp.emptyTitle}
              </Text>
              <Text variant="caption" color="text">
                {tp.emptyBody}
              </Text>
            </View>
          )}
          {unlocked && coach ? (
            coach.canStart ? (
              <GoldButton
                label={found.length > 0 ? tp.startPatterns : tp.startDiagnostic}
                sublabel={
                  coach.plus
                    ? t.startSubPlus
                    : t.startSubTrial(coach.trialRemaining, coach.trialLimit)
                }
                icon={<Play color={PLUS_INK} fill={PLUS_INK} size={18} />}
                onPress={() => router.push('/coach-session')}
              />
            ) : (
              <View style={[styles.sessionCard, styles.locked]}>
                <View style={styles.row}>
                  <View style={styles.lockIcon}>
                    <Lock color={PLUS_INK} size={16} />
                  </View>
                  <Text variant="heading" color="textStrong" style={styles.flex}>
                    {t.lockedTitle}
                  </Text>
                </View>
                <Text color="text">{t.lockedBody(coach.trialLimit)}</Text>
                <GoldButton
                  label={t.unlock}
                  sublabel={t.unlockSub}
                  onPress={() => router.push('/plus')}
                />
              </View>
            )
          ) : null}
        </View>
      ) : null}

      {/* El Coach te habla: diagnóstico corto y honesto. */}
      <View style={styles.bubbleRow}>
        <View style={styles.avatar} pointerEvents="none">
          {/* El zorro académico (anteojos, birrete y libro): tu profe. */}
          <FramedAvatar avatarId="skin-academic" size={64} instant />
        </View>
        <View style={styles.bubble}>
          <Text style={styles.overline}>{t.overline}</Text>
          <Text color="textStrong" style={styles.bubbleText}>
            {bubble}
          </Text>
        </View>
      </View>

      {!unlocked ? (
        <>
          {patternMode ? (
            <Button
              label={t.goLearn}
              size="lg"
              icon={<BookOpen color={colors.onPrimary} size={20} />}
              onPress={() => router.dismissTo('/')}
            />
          ) : (
            <UnitLock
              progress={bestUnit}
              unitTitle={bestUnitTitle}
              onLearn={() => router.dismissTo('/')}
            />
          )}
          {/* Sin Plus: el CTA dorado también mientras el Coach espera la primera unidad. */}
          {coach && !coach.plus ? (
            <GoldButton
              label={t.unlock}
              sublabel={t.unlockSub}
              icon={<Crown color={PLUS_INK} fill={PLUS_INK} size={18} />}
              onPress={() => router.push('/plus')}
            />
          ) : null}
        </>
      ) : patternMode ? null : ready && coach ? (
        coach.canStart ? (
          <View style={styles.sessionCard}>
            <View style={styles.sessionTop}>
              <Text variant="heading" color="textStrong">
                {plan.kind === 'focus' ? t.sessionFocus : t.sessionErrors}
              </Text>
              <View style={styles.metaRow}>
                <Meta
                  icon={<Clock color={colors.text} size={14} />}
                  label={t.minutes(plan.minutes.low, plan.minutes.high)}
                />
                <Meta
                  icon={<Play color={colors.text} size={14} />}
                  label={t.exercises(plan.exercises)}
                />
              </View>
            </View>
            {/* Qué trae TU sesión: errores por eliminar, controles y refuerzo. */}
            <View style={styles.chips}>
              {mix.errors > 0 ? (
                <MixChip color={STAGE_COLORS.toFix} label={t.mixErrors(mix.errors)} />
              ) : null}
              {mix.checks > 0 ? (
                <MixChip color={STAGE_COLORS.inCheck} label={t.mixChecks(mix.checks)} />
              ) : null}
              {mix.boost > 0 ? (
                <MixChip color={colors.primarySoft} label={t.mixBoost(mix.boost)} />
              ) : null}
            </View>
            {preview.length > 0 ? (
              <View style={styles.chips}>
                {preview.map((e) => (
                  <View
                    key={e.word.id}
                    style={[
                      styles.chip,
                      e.incorrectCount > 0 && {
                        borderColor: e.stage <= 0 ? STAGE_COLORS.toFix : STAGE_COLORS.inCheck,
                      },
                    ]}
                  >
                    <Text style={styles.chipText} color="textStrong">
                      {e.word.text}
                    </Text>
                  </View>
                ))}
              </View>
            ) : null}
            <GoldButton
              label={t.start}
              sublabel={
                coach.plus
                  ? t.startSubPlus
                  : t.startSubTrial(coach.trialRemaining, coach.trialLimit)
              }
              icon={<Play color={PLUS_INK} fill={PLUS_INK} size={18} />}
              onPress={start}
            />
          </View>
        ) : (
          <View style={[styles.sessionCard, styles.locked]}>
            <View style={styles.row}>
              <View style={styles.lockIcon}>
                <Lock color={PLUS_INK} size={16} />
              </View>
              <Text variant="heading" color="textStrong" style={styles.flex}>
                {t.lockedTitle}
              </Text>
            </View>
            <Text color="text">{t.lockedBody(coach.trialLimit)}</Text>
            <GoldButton
              label={t.unlock}
              sublabel={t.unlockSub}
              onPress={() => router.push('/plus')}
            />
          </View>
        )
      ) : diagnosis.status === 'insufficient_data' || (plan && !ready) ? (
        <Button
          label={t.goLearn}
          size="lg"
          icon={<BookOpen color={colors.onPrimary} size={20} />}
          onPress={() => router.dismissTo('/')}
        />
      ) : null}

      {!patternMode && weak.length > 0 ? (
        <View style={styles.section}>
          <SectionTitle icon={<Target color={colors.streak} size={20} />} title={t.plan} />
          {weak.map((a, i) => (
            <AreaCard key={a.unit.id} area={a} index={i} />
          ))}
        </View>
      ) : null}

      {strong.length > 0 ? (
        <View style={styles.section}>
          <SectionTitle
            icon={<CircleCheck color={colors.success} size={20} />}
            title={t.strengths}
          />
          <View style={styles.chips}>
            {strong.map((a) => (
              <View key={a.unit.id} style={styles.strongChip}>
                <Text>{a.unit.emoji}</Text>
                <Text variant="caption" color="textStrong" style={styles.bold}>
                  {a.unit.title}
                </Text>
                <Text variant="caption" color="success" style={styles.bold}>
                  {Math.round((1 - a.errorRate) * 100)}%
                </Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}

      {coach && coach.sessions.length > 0 ? <Progress coach={coach} units={units} /> : null}
    </Screen>
  );
}

/** Una etapa del recorrido de errores: número grande con su color y el nombre debajo. */
function Stage({ color, value, label }: { color: string; value: number; label: string }) {
  const styles = useStyles();
  return (
    <View style={styles.stage} accessible accessibilityLabel={`${label}: ${value}`}>
      <Text style={[styles.stageValue, { color }]}>{value}</Text>
      <Text style={styles.stageLabel} color="textStrong" numberOfLines={1} adjustsFontSizeToFit>
        {label}
      </Text>
    </View>
  );
}

/** Pastilla de la mezcla de la sesión (punto de color + texto). */
function MixChip({ color, label }: { color: string; label: string }) {
  const styles = useStyles();
  return (
    <View style={[styles.mixChip, { borderColor: color }]}>
      <View style={[styles.mixDot, { backgroundColor: color }]} />
      <Text variant="caption" color="textStrong" style={styles.bold}>
        {label}
      </Text>
    </View>
  );
}

/** Coach bloqueado: completa una unidad. Barra con la unidad más avanzada y botón a Aprender. */
function UnitLock({
  progress,
  unitTitle,
  onLearn,
}: {
  progress: { done: number; total: number } | null;
  unitTitle: string;
  onLearn: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(coachStrings);
  const ratio = progress && progress.total > 0 ? progress.done / progress.total : 0;
  return (
    <View style={[styles.sessionCard, styles.locked]}>
      <View style={styles.row}>
        <View style={styles.lockIcon}>
          <Lock color={PLUS_INK} size={16} />
        </View>
        <Text variant="heading" color="textStrong" style={styles.flex}>
          {t.lockTitle}
        </Text>
      </View>
      <Text color="text">{t.lockBody}</Text>
      {progress ? (
        <View style={{ gap: spacing.xs }}>
          <View style={styles.lockTrack}>
            <View style={[styles.lockFill, { width: `${Math.max(4, ratio * 100)}%` }]} />
          </View>
          <Text variant="caption" color="text">
            {t.lockProgress(unitTitle, progress.done, progress.total)}
          </Text>
        </View>
      ) : null}
      <Button
        label={t.goLearn}
        size="lg"
        icon={<BookOpen color={colors.onPrimary} size={20} />}
        onPress={onLearn}
      />
    </View>
  );
}

function StatusPill({ coach }: { coach: CoachStatus }) {
  const styles = useStyles();
  const t = useStrings(coachStrings);
  if (coach.plus) {
    return (
      <View style={styles.pillGold} accessible accessibilityLabel={t.unlimitedA11y}>
        <Crown color={PLUS_INK} fill={PLUS_INK} size={13} />
        <Text style={styles.pillGoldText}>{t.unlimited}</Text>
      </View>
    );
  }
  return (
    <View
      style={styles.pill}
      accessible
      accessibilityLabel={t.freeLeftA11y(coach.trialRemaining, coach.trialLimit)}
    >
      {Array.from({ length: coach.trialLimit }, (_, i) => (
        <View key={i} style={[styles.token, i < coach.trialRemaining && styles.tokenOn]} />
      ))}
      <Text variant="caption" color="textStrong" style={styles.bold}>
        {t.freeLeft(coach.trialRemaining)}
      </Text>
    </View>
  );
}

function SectionTitle({ icon, title }: { icon: ReactNode; title: string }) {
  const styles = useStyles();
  return (
    <View style={styles.row}>
      {icon}
      <Text variant="heading" color="textStrong" accessibilityRole="header">
        {title}
      </Text>
    </View>
  );
}

function Meta({ icon, label }: { icon: ReactNode; label: string }) {
  const styles = useStyles();
  return (
    <View style={styles.meta}>
      {icon}
      <Text variant="caption" color="text" style={styles.bold}>
        {label}
      </Text>
    </View>
  );
}

function AreaCard({ area, index }: { area: CoachArea; index: number }) {
  const styles = useStyles();
  const t = useStrings(coachStrings);
  const accuracy = Math.round((1 - area.errorRate) * 100);
  const color = PRIORITY[index] ?? PRIORITY[2];
  const priority = t.priority(index);
  return (
    <View
      style={styles.area}
      accessible
      accessibilityLabel={t.areaA11y(
        index + 1,
        area.unit.title,
        t.accuracy(accuracy),
        t.struggling(area.struggling),
        priority,
      )}
    >
      <View style={[styles.areaRank, { backgroundColor: color }]}>
        <Text style={styles.areaRankText}>{index + 1}</Text>
      </View>
      <View style={styles.flex}>
        <View style={styles.areaTop}>
          <Text variant="bodyStrong" color="textStrong" numberOfLines={1} style={styles.flex}>
            {area.unit.emoji} {area.unit.title}
          </Text>
          <View style={[styles.priority, { borderColor: color }]}>
            <Text style={[styles.priorityText, { color }]}>{priority}</Text>
          </View>
        </View>
        <View style={styles.bar}>
          <View style={[styles.barFill, { width: `${accuracy}%`, backgroundColor: color }]} />
        </View>
        <Text variant="caption" color="text">
          {t.accuracy(accuracy)} · {t.struggling(area.struggling)}
        </Text>
      </View>
    </View>
  );
}

function Progress({ coach, units }: { coach: CoachStatus; units: TopicUnit[] }) {
  const styles = useStyles();
  const t = useStrings(coachStrings);
  const locale = useLocale();
  const progress = coachProgress(coach.sessions);
  const tp = useStrings(coachPatternStrings);
  const ui = useInterfaceLanguage();
  // Nombre e ícono de cada sesión: la unidad del curso actual con su emoji; si es de otro curso
  // (p. ej. «it-a1-u01»), «Italiano A1 · Unidad 1» con la bandera; las de patrones, con 🧩.
  const describe = (ids: string[]): { icon: string; title: string } => {
    if (ids.includes(PATTERN_SESSION_UNIT)) return { icon: '🧩', title: tp.patternSessionLabel };
    const names = ids.map((id) => {
      const unit = units.find((u) => u.id === id);
      if (unit) return { icon: unit.emoji, title: unit.title };
      const m = /^(?:([a-z]{2})-)?(?:[a-z]{2}-)?(a1|a2|b1|b2)-u0*(\d+)/i.exec(id);
      if (!m) return { icon: '📘', title: id };
      const lang = m[1] ? LANGUAGES.find((l) => l.code === m[1]!.toLowerCase()) : undefined;
      const rest = `${m[2]!.toUpperCase()} · ${t.unitN(Number(m[3]))}`;
      return {
        icon: lang?.flag ?? '📘',
        title: lang ? `${languageShortName(lang.code, ui)} ${rest}` : rest,
      };
    });
    return { icon: names[0]?.icon ?? '📘', title: names.map((n) => n.title).join(' · ') };
  };
  return (
    <View style={styles.section}>
      <SectionTitle icon={<TrendingUp color={colors.success} size={20} />} title={t.progress} />
      {progress.lastAccuracy !== null ? (
        <View style={styles.progressTop}>
          <View>
            <Text variant="caption" color="text">
              {t.lastSession}
            </Text>
            <Text style={styles.progressValue} color="textStrong">
              {progress.lastAccuracy}%
            </Text>
          </View>
          <View style={styles.flex}>
            {progress.delta !== null ? (
              <View style={[styles.deltaChip, progress.delta < 0 && styles.deltaDown]}>
                <TrendingUp
                  color={progress.delta >= 0 ? colors.success : colors.streak}
                  size={14}
                />
                <Text
                  variant="caption"
                  style={[
                    styles.bold,
                    { color: progress.delta >= 0 ? colors.success : colors.streak },
                  ]}
                >
                  {t.delta(progress.delta)}
                </Text>
              </View>
            ) : null}
            <Text variant="caption" color="text">
              {t.sessionsDone(progress.completed)}
            </Text>
          </View>
        </View>
      ) : null}
      {coach.sessions.slice(0, 5).map((s) => {
        const acc = sessionAccuracy(s);
        const { icon, title } = describe(s.unitIds);
        return (
          <View key={s.sessionId} style={styles.historyRow}>
            <View style={styles.historyIcon}>
              <Text style={styles.historyEmoji}>{icon}</Text>
            </View>
            <View style={styles.flex}>
              <Text variant="bodyStrong" color="textStrong" numberOfLines={1}>
                {title}
              </Text>
              <Text variant="caption" color="text">
                {new Date(s.createdAt).toLocaleDateString(locale)}
                {s.trial ? ` · ${t.trialTag}` : ''}
              </Text>
            </View>
            {acc !== null ? (
              <View style={styles.historyAcc}>
                <View style={styles.miniBar}>
                  <View style={[styles.miniFill, { width: `${acc}%` }]} />
                </View>
                <Text variant="caption" color="textStrong" style={styles.bold}>
                  {acc}%
                </Text>
              </View>
            ) : s.unitIds.includes(PATTERN_SESSION_UNIT) ? null : (
              <Text variant="caption" color="textMuted">
                {t.notFinished}
              </Text>
            )}
          </View>
        );
      })}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    patterns: { gap: spacing.sm },
    patternsEmpty: {
      gap: spacing.xs,
      padding: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    flex: { flex: 1 },
    bold: { fontWeight: '700' },
    pressed: { opacity: 0.75 },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    back: { width: 36, height: 44, justifyContent: 'center' },
    headerTitle: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    pill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: spacing.sm,
      paddingVertical: 5,
      borderRadius: radii.pill,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    token: { width: 9, height: 9, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.18)' },
    tokenOn: { backgroundColor: colors.gold },
    pillGold: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: spacing.sm,
      paddingVertical: 5,
      borderRadius: radii.pill,
      backgroundColor: colors.gold,
    },
    pillGoldText: { color: PLUS_INK, fontWeight: '900', fontSize: 13 },
    hero: {
      gap: spacing.sm,
      padding: spacing.lg,
      borderRadius: radii.xl,
      borderWidth: 1,
      borderColor: 'rgba(251,113,133,0.45)',
      shadowColor: '#F43F5E',
      shadowOpacity: 0.55,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 0 },
      elevation: 10,
    },
    heroHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    sourceTag: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 3,
      borderRadius: radii.pill,
      backgroundColor: 'rgba(253,164,175,0.14)',
      borderWidth: 1,
      borderColor: 'rgba(253,164,175,0.45)',
    },
    sourceTagText: { color: '#FDA4AF', fontSize: 12, fontWeight: '800' },
    errorsOverline: { color: '#FDA4AF', fontSize: 12, fontWeight: '900', letterSpacing: 1.5 },
    errorsHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    errorChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: spacing.sm + 2,
      paddingVertical: 6,
      borderRadius: radii.pill,
      backgroundColor: 'rgba(0,0,0,0.28)',
      borderWidth: 1,
      borderColor: 'rgba(251,113,133,0.4)',
    },
    errorTimes: { color: '#FB7185', fontSize: 13, fontWeight: '900' },
    errorsPromise: { fontSize: 13, lineHeight: 18 },
    lockTrack: {
      height: 10,
      borderRadius: 5,
      overflow: 'hidden',
      backgroundColor: 'rgba(255,255,255,0.1)',
    },
    lockFill: { height: '100%', borderRadius: 5, backgroundColor: colors.gold },
    eliminatedFill: { height: '100%', borderRadius: 5, backgroundColor: STAGE_COLORS.eliminated },
    stages: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    stage: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: spacing.sm,
      borderRadius: radii.lg,
      backgroundColor: 'rgba(0,0,0,0.25)',
    },
    stageValue: { fontSize: 30, lineHeight: 36, fontWeight: '900', fontVariant: ['tabular-nums'] },
    stageLabel: { fontSize: 12, fontWeight: '800' },
    mixChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: spacing.sm + 2,
      paddingVertical: 4,
      borderRadius: radii.pill,
      borderWidth: 1.5,
      backgroundColor: 'rgba(0,0,0,0.2)',
    },
    mixDot: { width: 8, height: 8, borderRadius: 4 },
    bubbleRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm },
    avatar: {
      width: 64,
      height: 64,
      borderRadius: 32,
      overflow: 'hidden',
      alignItems: 'center',
      justifyContent: 'flex-end',
      backgroundColor: 'rgba(168,85,247,0.25)',
      borderWidth: 2,
      borderColor: colors.gold,
    },
    bubble: {
      flex: 1,
      gap: 2,
      padding: spacing.md,
      borderRadius: radii.lg,
      borderBottomLeftRadius: 4,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    overline: { color: colors.gold, fontSize: 11, fontWeight: '900', letterSpacing: 1.2 },
    bubbleText: { fontSize: 15, lineHeight: 20, fontWeight: '600' },
    sessionCard: {
      gap: spacing.md,
      padding: spacing.lg,
      borderRadius: radii.xl,
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: 'rgba(251,191,36,0.55)',
    },
    sessionTop: { gap: spacing.xs },
    locked: { backgroundColor: 'rgba(251,191,36,0.06)' },
    lockIcon: {
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.gold,
    },
    metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
    meta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: spacing.sm,
      paddingVertical: 3,
      borderRadius: radii.pill,
      backgroundColor: colors.inset,
    },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
    chip: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 6,
      borderRadius: radii.pill,
      backgroundColor: 'rgba(139,92,246,0.18)',
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    chipText: { fontSize: 14, fontWeight: '800' },
    section: { gap: spacing.sm },
    area: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    areaRank: {
      width: 30,
      height: 30,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
    },
    areaRankText: { color: PLUS_INK, fontWeight: '900', fontSize: 15 },
    areaTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    priority: {
      paddingHorizontal: spacing.xs,
      paddingVertical: 1,
      borderRadius: radii.pill,
      borderWidth: 1,
    },
    priorityText: { fontSize: 11, fontWeight: '800' },
    bar: {
      height: 8,
      borderRadius: 4,
      backgroundColor: 'rgba(255,255,255,0.10)',
      overflow: 'hidden',
      marginVertical: 6,
    },
    barFill: { height: '100%', borderRadius: 4 },
    strongChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radii.pill,
      backgroundColor: 'rgba(34,197,94,0.12)',
      borderWidth: 1,
      borderColor: 'rgba(34,197,94,0.45)',
    },
    progressTop: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.lg,
      padding: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    progressValue: { fontSize: 32, lineHeight: 36, fontWeight: '900' },
    deltaChip: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      gap: 4,
      paddingHorizontal: spacing.sm,
      paddingVertical: 3,
      borderRadius: radii.pill,
      backgroundColor: 'rgba(34,197,94,0.14)',
      marginBottom: 4,
    },
    deltaDown: { backgroundColor: 'rgba(251,146,60,0.14)' },
    historyRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.brandBorder,
    },
    historyIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(139,92,246,0.16)',
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    historyEmoji: { fontSize: 20, lineHeight: 24 },
    historyAcc: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    miniBar: {
      width: 56,
      height: 6,
      borderRadius: 3,
      backgroundColor: 'rgba(255,255,255,0.10)',
      overflow: 'hidden',
    },
    miniFill: { height: '100%', borderRadius: 3, backgroundColor: colors.success },
  }),
);
