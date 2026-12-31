import { router } from 'expo-router';
import { ChevronRight, Layers, ListChecks, Play, Zap } from 'lucide-react-native';
import { useCallback, useRef, useState, type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type ScrollViewInstance,
  type ViewInstance,
  type ViewStyle,
} from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import {
  BrandCard,
  Button,
  Mascot,
  MIN_TOUCH,
  Screen,
  Text,
  colors,
  spacing,
  themedStyles,
} from '@/design-system';
import type { CoachChest } from '@shared/coachPlanService';

import { plusHref } from '@/features/plus/plusLink';
import { useNextLessonId } from '@/features/onboarding/tour';
import { LegendaryChest } from '@/features/welcomeRewards/LegendaryChest';
import { useStrings } from '@/i18n';
import { coachGameStrings } from '@/i18n/screens/coachGame';
import { coachWeekStrings } from '@/i18n/screens/coachWeek';
import { useTabPressScroll } from '@/lib/useTabPressScroll';

import { useIntroSeen, type CoachHomeOn } from './api';
import { ChestReady } from './ChestPrize';
import { usePlanCopy } from './copy';
import { trackCoach, useSeen } from './events';
import { launch, useFlight } from './flight';
import { FlightLayer } from './FlightLayer';
import { FOX_HEIGHT, LeanFox } from './LeanFox';
import { PlanIntro } from './PlanIntro';
import { asksFirst, TodayCard } from './TodayCard';
import { WeekPath } from './WeekPath';
import { WordCard } from './WordCard';

/** La pestaña Coach: hoy, la palabra del día, la semana, y el repaso libre. */
export function CoachTab({
  home,
  refreshing,
  onRefresh,
}: {
  home: CoachHomeOn;
  refreshing: boolean;
  onRefresh: () => void;
}) {
  const styles = useStyles();
  const t = usePlanCopy();
  const scrollRef = useRef<ScrollViewInstance>(null);
  useTabPressScroll(scrollRef);
  const g = useStrings(coachGameStrings);
  const reduced = useReducedMotion();
  const seen = useIntroSeen();
  const weekY = useRef(0);
  const flight = useFlight();
  // La tira de los 7 días: cada tema de la presentación vuela a su lugar.
  const days = useRef(new Map<number, ViewInstance | null>());
  const [ready, setReady] = useState(false);
  const dayRef = useCallback((day: number, view: ViewInstance | null) => {
    days.current.set(day, view);
  }, []);
  const { plan, started, news } = home;
  const found = plan?.intro ?? (plan ? news : null);
  useSeen(
    'plan_viewed',
    plan && !found
      ? {
          day: home.today.day,
          status: home.today.status,
          week: plan.week,
          free_left: home.trial_remaining,
          plus: home.plus,
        }
      : null,
  );
  if (plan && found) {
    const kind = plan.intro ? 'first' : 'news';
    return (
      <PlanIntro
        key={kind}
        kind={kind}
        errors={found.errors}
        rows={found.rows ?? []}
        offer={home.today.status === 'locked'}
        freeLeft={home.trial_remaining}
        plus={home.plus}
        onWeek={(tiles) => {
          setReady(false);
          launch(tiles);
          seen(plan.id);
        }}
        onPlus={() => {
          trackCoach('plus_offer_tapped', { place: 'intro', type: kind });
          seen(plan.id);
          router.push(plusHref('coach_intro'));
        }}
      />
    );
  }

  const ask = plan !== null && asksFirst(home);
  const { status } = home.today;
  const { to_train: left } = home.counts;
  const pending = home.chest?.pending;
  return (
    <Screen
      scrollRef={scrollRef}
      onRefresh={onRefresh}
      refreshing={refreshing}
      contentStyle={styles.content}
      overlay={
        flight && ready ? (
          <FlightLayer flight={flight} dayView={(day) => days.current.get(day)} />
        ) : null
      }
    >
      <View style={[styles.header, status === 'done' && plan && styles.headerDone]}>
        <Text variant="display" accessibilityRole="header" style={styles.flex}>
          {t.title}
        </Text>
        {/* Sobre el borde de la tarjeta de hoy. Con las 6 preguntas, el zorro va adentro. */}
        {ask ? null : plan ? (
          <View pointerEvents="none" style={styles.fox}>
            {status === 'done' ? <Mascot pose="celebrate" height={FOX_HEIGHT} /> : <LeanFox />}
          </View>
        ) : (
          <View pointerEvents="none">
            <Mascot pose="thinking" height={64} />
          </View>
        )}
      </View>

      {pending ? <PendingChest {...pending} chest={home.chest!} /> : null}

      {!started ? (
        <NoLessons />
      ) : plan ? (
        <TodayCard
          home={home}
          dayRef={dayRef}
          onReady={() => setReady(true)}
          onWeek={() => scrollRef.current?.scrollTo({ y: weekY.current, animated: !reduced })}
        />
      ) : (
        <ClassicToday />
      )}

      <WordCard />

      {/* Antes de las 6 preguntas todavía no hay semana que mostrar. */}
      {plan && !ask ? (
        <View style={styles.apart} onLayout={(e) => (weekY.current = e.nativeEvent.layout.y)}>
          <Section title={t.week}>
            <WeekPath home={home} />
          </Section>
        </View>
      ) : null}

      {started ? (
        <View style={styles.apart}>
          <Row
            icon={<ListChecks color={colors.primarySoft} size={22} />}
            title={t.allErrors}
            subtitle={left > 0 ? `${left} ${g.toTrain}` : undefined}
            onPress={() => router.push('/coach-errors')}
          />
        </View>
      ) : null}

      <Section title={t.freeReview} style={styles.apart}>
        <Row
          icon={<Zap color={colors.primarySoft} size={22} />}
          title={t.freePractice}
          subtitle={t.freePracticeSub}
          onPress={() => router.push({ pathname: '/review', params: { mode: 'practice' } })}
        />
        <Row
          icon={<Layers color={colors.primarySoft} size={22} />}
          title={t.topicReview}
          subtitle={t.topicReviewSub}
          onPress={() => router.push('/review-topics')}
        />
      </Section>
    </Screen>
  );
}

/** Terminó una semana y no abrió su cofre: sigue acá hasta que lo abra. */
function PendingChest({ plan, week, chest }: { plan: string; week: number; chest: CoachChest }) {
  const styles = useStyles();
  const w = useStrings(coachWeekStrings);
  const button = (
    <Button
      label={chest.next ? w.open : w.pendingCta}
      variant="gold"
      size={chest.next ? 'lg' : 'md'}
      onPress={() => router.push({ pathname: '/coach-week', params: { plan } })}
    />
  );
  if (chest.next) return <ChestReady next={chest.next} month={chest.month} action={button} />;
  return (
    <BrandCard contentStyle={styles.card}>
      <View style={styles.pending}>
        <LegendaryChest size={72} open={false} celebrate={false} />
        <View style={styles.flex}>
          <Text variant="bodyStrong" color="textStrong" accessibilityRole="header">
            {w.pendingTitle}
          </Text>
          <Text color="text">{w.pendingBody(week)}</Text>
        </View>
      </View>
      {button}
    </BrandCard>
  );
}

/** Todavía no hizo ninguna lección: su Coach necesita una para empezar. */
function NoLessons() {
  const styles = useStyles();
  const t = usePlanCopy();
  const lesson = useNextLessonId();
  return (
    <BrandCard highlight glow contentStyle={styles.card}>
      <Text variant="title" color="textStrong" accessibilityRole="header">
        {t.noLessons}
      </Text>
      <Button
        label={t.noLessonsCta}
        size="lg"
        onPress={() =>
          lesson
            ? router.push({ pathname: '/lesson/[id]', params: { id: lesson } })
            : router.navigate('/')
        }
      />
    </BrandCard>
  );
}

/** Curso sin plan: la sesión de siempre. */
function ClassicToday() {
  const styles = useStyles();
  const t = usePlanCopy();
  return (
    <BrandCard highlight glow contentStyle={styles.card}>
      <Text variant="title" color="textStrong" accessibilityRole="header">
        {t.classicTitle}
      </Text>
      <Text color="text">{t.classicBody}</Text>
      <Button
        label={t.start}
        size="lg"
        icon={<Play color={colors.onPrimary} fill={colors.onPrimary} size={18} />}
        onPress={() => router.push('/coach')}
      />
    </BrandCard>
  );
}

function Section({
  title,
  style,
  children,
}: {
  title: string;
  style?: ViewStyle;
  children: ReactNode;
}) {
  const styles = useStyles();
  return (
    <View style={[styles.section, style]}>
      <Text variant="heading" color="textStrong" accessibilityRole="header">
        {title}
      </Text>
      {children}
    </View>
  );
}

export function Row({
  icon,
  title,
  subtitle,
  onPress,
}: {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  onPress: () => void;
}) {
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {icon}
      <View style={styles.flex}>
        <Text variant="bodyStrong" color="textStrong">
          {title}
        </Text>
        {subtitle ? <Text variant="caption">{subtitle}</Text> : null}
      </View>
      <ChevronRight color={colors.textSubtle} size={20} />
    </Pressable>
  );
}

/** Entre el título y la tarjeta, y entre tarjetas. */
const TITLE_GAP = 12;
const CARD_GAP = 14;

const useStyles = themedStyles(() =>
  StyleSheet.create({
    // Medidas justas para que la palabra del día se vea sin bajar.
    content: { gap: CARD_GAP, paddingTop: spacing.sm },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: TITLE_GAP - CARD_GAP,
      zIndex: 1,
    },
    // El que festeja va entero arriba del borde.
    headerDone: { minHeight: FOX_HEIGHT - TITLE_GAP - spacing.sm },
    fox: { position: 'absolute', right: 24, bottom: -TITLE_GAP },
    /** Lo que no son las dos tarjetas de arriba respira más. */
    apart: { marginTop: 10 },
    flex: { flex: 1 },
    card: { gap: spacing.md, padding: spacing.xl },
    pending: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    section: { gap: spacing.sm },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: MIN_TOUCH + 12,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.sm,
    },
    pressed: { opacity: 0.7 },
  }),
);
