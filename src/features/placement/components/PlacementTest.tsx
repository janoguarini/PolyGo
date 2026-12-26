import { BookOpen, Layers, MessageCircle, Puzzle, Shield, Type, X, Zap } from 'lucide-react-native';
import { useEffect, useEffectEvent, useMemo, useReducer, type ReactNode } from 'react';
import {
  Alert,
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { courseLanguage, type CourseDef } from '@shared/courses';
import {
  PLACEMENT_DIMENSIONS,
  maxQuestions,
  placementProgress,
  type PlacementBank,
  type PlacementDimension,
  type PlacementResult,
} from '@shared/placement';

import {
  calmEnter,
  BrandCard,
  Button,
  Mascot,
  ProgressBar,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { DragScrollView } from '@/features/learning/components/WordOrderBoard';
import { SessionLanguageContext } from '@/features/learning/readings';
import { stopSpeaking, useSpeechLanguage } from '@/features/learning/speech';
import { useStrings } from '@/i18n';
import { useLanguageName } from '@/i18n/languages';

import { createSession, questionNumber, sessionReducer, sessionResult } from '../session';
import { placementStrings } from '../strings';
import { PlacementQuestion } from './PlacementQuestion';
import { PlacementResultView, type SaveStatus } from './PlacementResultView';

/**
 * Test de nivel a pantalla completa (docs/PLACEMENT_TEST.md): bienvenida, preguntas de a una con
 * progreso y feedback, y el resultado con su nivel estimado. No guarda nada: quien lo muestra decide
 * qué hacer con el resultado (un curso nuevo lo inscribe, /placement/[code]; el registro lo usa como
 * nivel inicial, src/app/onboarding.tsx).
 */
export function PlacementTest({
  course,
  bank,
  status = 'idle',
  startLabel,
  firstCourse = false,
  onExit,
  onStart,
  onStartFromA1,
  onRetake,
}: {
  course: CourseDef;
  bank: PlacementBank;
  /** Estado del guardado del resultado (si quien lo muestra guarda algo). */
  status?: SaveStatus;
  /** Texto del botón que acepta el nivel estimado; sin él, «Comenzar curso». */
  startLabel?: string;
  /** En el registro: todavía no hay otros cursos ni XP, así que no se los nombra. */
  firstCourse?: boolean;
  onExit: () => void;
  onStart: (result: PlacementResult) => void;
  onStartFromA1: (result: PlacementResult) => void;
  onRetake?: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(placementStrings);
  const languageName = useLanguageName();
  const language = courseLanguage(course);
  const [session, dispatch] = useReducer(sessionReducer, bank, createSession);
  const result = sessionResult(session);
  const max = maxQuestions(bank);

  // Las preguntas son del idioma del curso (no del que estudia ahora): voz y textos de ese idioma.
  useSpeechLanguage(course.target);
  useEffect(() => stopSpeaking, []);
  // En chino, el pinyin viaja con el banco (bank.readings): todavía no hay banco de palabras del curso.
  const languageContext = useMemo(() => {
    const readings = bank.readings ? new Map(Object.entries(bank.readings)) : null;
    return { language, readings, showReadings: readings !== null, setShowReadings: () => {} };
  }, [language, bank.readings]);

  const inTest = session.phase === 'question' || session.phase === 'feedback';
  const leave = () => {
    if (!inTest) {
      onExit();
      return;
    }
    Alert.alert(t.exitTitle, t.exitMessage, [
      { text: t.exitCancel, style: 'cancel' },
      { text: t.exitConfirm, style: 'destructive', onPress: onExit },
    ]);
  };

  // «Atrás» de Android: lo mismo que la X (si no, en el registro cerraría la app).
  const onBack = useEffectEvent(leave);
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();
      return true;
    });
    return () => sub.remove();
  }, []);

  let body: ReactNode;
  if (session.phase === 'intro') {
    body = (
      <Intro
        title={t.title(languageName(course.target))}
        flag={language.flag}
        max={max}
        firstCourse={firstCourse}
        onStart={() => dispatch({ type: 'start' })}
      />
    );
  } else if (result) {
    body = (
      <PlacementResultView
        result={result}
        bank={bank}
        status={status}
        startLabel={startLabel}
        onStart={() => onStart(result)}
        onStartFromA1={() => onStartFromA1(result)}
        onRetake={() => {
          onRetake?.();
          dispatch({ type: 'restart' });
        }}
      />
    );
  } else {
    body = (
      <PlacementQuestion session={session} dispatch={dispatch} seed={`placement:${course.code}`} />
    );
  }

  return (
    <SessionLanguageContext.Provider value={languageContext}>
      <SafeAreaView style={styles.fill} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.top}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t.exit}
              onPress={leave}
              hitSlop={12}
              style={styles.close}
            >
              <X color={colors.textMuted} size={26} />
            </Pressable>
            <View style={styles.flex}>
              {inTest ? (
                <ProgressBar
                  value={placementProgress(session.test)}
                  height={10}
                  accessibilityLabel={t.progress(questionNumber(session), max)}
                />
              ) : (
                <Text variant="bodyStrong" color="textStrong" numberOfLines={1}>
                  {t.title(languageName(course.target))}
                </Text>
              )}
            </View>
          </View>
          <DragScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
          >
            {body}
          </DragScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SessionLanguageContext.Provider>
  );
}

const DIMENSION_ICONS: Record<PlacementDimension, typeof Type> = {
  vocabulary: Type,
  grammar: Puzzle,
  sentences: BookOpen,
  structures: Layers,
  context: MessageCircle,
};

function Intro({
  title,
  flag,
  max,
  firstCourse,
  onStart,
}: {
  title: string;
  flag: string;
  max: number;
  firstCourse: boolean;
  onStart: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(placementStrings);
  return (
    <View style={styles.intro}>
      <Animated.View entering={calmEnter()}>
        <BrandCard glow highlight contentStyle={styles.introHero}>
          <Mascot pose="wave" height={120} />
          <Text variant="overline" color="gold">
            {t.introOverline}
          </Text>
          <Text variant="display" color="textStrong" align="center" accessibilityRole="header">
            {t.introTitle}
          </Text>
          <Text color="text" align="center">
            {flag} {title}
          </Text>
          <Text color="text" align="center">
            {t.introBody}
          </Text>
        </BrandCard>
      </Animated.View>

      <Animated.View entering={calmEnter(100)} style={styles.card}>
        <Text variant="overline">{t.whatWeCheck}</Text>
        <View style={styles.dimensions}>
          {PLACEMENT_DIMENSIONS.map((d) => {
            const Icon = DIMENSION_ICONS[d];
            return (
              <View key={d} style={styles.dimension}>
                <Icon color={colors.primaryBright} size={16} />
                <Text variant="caption" color="textStrong">
                  {t.dimension(d)}
                </Text>
              </View>
            );
          })}
        </View>
      </Animated.View>

      <Animated.View entering={calmEnter(180)} style={styles.rules}>
        <Rule icon={<Zap color={colors.gold} size={18} />} text={t.ruleHarder} />
        <Rule icon={<Shield color={colors.success} size={18} />} text={t.ruleStop} />
        <Rule
          icon={<Shield color={colors.primarySoft} size={18} />}
          text={firstCourse ? t.ruleSafeFirst : t.ruleSafe}
        />
      </Animated.View>

      <View style={styles.introFooter}>
        <Text variant="caption" align="center">
          {t.duration(max)}
        </Text>
        <Button label={t.startChallenge} size="lg" onPress={onStart} />
      </View>
    </View>
  );
}

function Rule({ icon, text }: { icon: ReactNode; text: string }) {
  const styles = useStyles();
  return (
    <View style={styles.rule}>
      {icon}
      <Text variant="caption" color="text" style={styles.flex}>
        {text}
      </Text>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    fill: { flex: 1, backgroundColor: colors.background },
    flex: { flex: 1 },
    top: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.md,
    },
    close: { width: 32, height: 44, justifyContent: 'center' },
    content: { padding: spacing.xl, paddingTop: spacing.md, gap: spacing.xl, flexGrow: 1 },
    intro: { flex: 1, gap: spacing.lg },
    introHero: { alignItems: 'center', gap: spacing.sm },
    card: {
      gap: spacing.sm,
      padding: spacing.lg,
      borderRadius: radii.xl,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    dimensions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    dimension: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
    },
    rules: { gap: spacing.sm },
    rule: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    introFooter: { marginTop: 'auto', gap: spacing.sm },
  }),
);
