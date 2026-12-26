import { Heart, ListChecks, X, Zap } from 'lucide-react-native';
import { useEffect, useEffectEvent, useState, type ReactNode } from 'react';
import {
  Alert,
  BackHandler,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AnswerVerdict } from '@shared/answers';
import { ENERGY } from '@shared/energy';
import type { Exercise } from '@shared/exercises';

import {
  BrandCard,
  Button,
  Mascot,
  ProgressBar,
  Text,
  colors,
  spacing,
  themedStyles,
} from '@/design-system';
import { DragScrollView } from '@/features/learning/components/WordOrderBoard';
import { stopSpeaking } from '@/features/learning/speech';
import { TestQuestion } from '@/features/placement/components/PlacementQuestion';
import { useStrings } from '@/i18n';

import { SKIP_HEARTS, skipOutcome } from '../questions';
import { skipLevelStrings } from '../strings';
import { Hearts } from './Hearts';

/** Un intento de la prueba: bienvenida, preguntas de a una y resultado. No guarda nada por su cuenta. */
export function SkipLevelTest({
  level,
  next,
  questions,
  started,
  starting,
  startFailed,
  saving,
  saveFailed,
  onStart,
  onFinish,
  onRetry,
  onExit,
  onSkip,
}: {
  /** Nivel que se rinde y nivel al que se pasa. */
  level: string;
  next: string;
  questions: readonly Exercise[];
  /** Ya se cobró la energía de este intento (quien lo muestra la cobra en onStart). */
  started: boolean;
  starting: boolean;
  startFailed: boolean;
  saving: boolean;
  saveFailed: boolean;
  onStart: () => void;
  onFinish: (passed: boolean, correct: number) => void;
  onRetry: () => void;
  onExit: () => void;
  onSkip: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(skipLevelStrings);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [last, setLast] = useState<{ verdict: AnswerVerdict; answer: string } | null>(null);
  const outcome = skipOutcome(answers);
  const finished = outcome.finished && !last;
  const inTest = started && !finished;
  // Con el feedback a la vista, la pregunta sigue siendo la que se acaba de responder.
  const index = last ? answers.length - 1 : answers.length;

  useEffect(() => stopSpeaking, []);

  const leave = () => {
    // Cobrando o guardando el nivel nuevo: salir ahora dejaría sin saber si pasó.
    if (saving || starting) return;
    if (!inTest) {
      onExit();
      return;
    }
    Alert.alert(t.exitTitle, t.exitMessage, [
      { text: t.exitCancel, style: 'cancel' },
      { text: t.exitConfirm, style: 'destructive', onPress: onExit },
    ]);
  };
  const onBack = useEffectEvent(leave);
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();
      return true;
    });
    return () => sub.remove();
  }, []);

  let body: ReactNode;
  if (!started) {
    body = (
      <>
        <BrandCard glow highlight contentStyle={styles.hero}>
          <Mascot pose="wave" height={130} />
          <Text variant="display" color="textStrong" align="center" accessibilityRole="header">
            {t.introTitle(level)}
          </Text>
          <Text color="text" align="center">
            {t.introBody(next)}
          </Text>
        </BrandCard>
        <View style={styles.rules}>
          <Rule
            icon={<ListChecks color={colors.primaryBright} size={20} />}
            text={t.ruleQuestions(questions.length, level)}
          />
          <Rule
            icon={<Heart color={colors.danger} fill={colors.danger} size={20} />}
            text={t.ruleHearts(SKIP_HEARTS)}
          />
          <Rule
            icon={<Zap color={colors.info} fill={colors.info} size={20} />}
            text={t.ruleEnergy(ENERGY.lessonCost)}
          />
        </View>
        <View style={styles.actions}>
          {startFailed && !starting ? (
            <View accessibilityLiveRegion="polite">
              <Text color="danger" align="center">
                {t.startError}
              </Text>
            </View>
          ) : null}
          <Button
            label={t.start}
            size="lg"
            loading={starting}
            disabled={starting}
            onPress={onStart}
          />
        </View>
      </>
    );
  } else if (!finished) {
    body = (
      <TestQuestion
        exercise={questions[index]!}
        number={index + 1}
        level={level}
        seed={`skip:${level}`}
        last={last}
        continueLabel={outcome.finished ? t.seeResult : t.next}
        onAnswer={(verdict, answer) => {
          const given = [...answers, verdict.correct];
          setAnswers(given);
          setLast({ verdict, answer });
          const now = skipOutcome(given);
          if (now.finished) onFinish(now.passed, now.correct);
        }}
        onContinue={() => setLast(null)}
      />
    );
  } else {
    body = (
      <>
        <BrandCard glow={outcome.passed} highlight={outcome.passed} contentStyle={styles.hero}>
          <Mascot pose={outcome.passed ? 'pointUp' : 'thinking'} height={140} />
          <Text variant="display" color="textStrong" align="center" accessibilityRole="header">
            {outcome.passed ? t.passedTitle : t.failedTitle}
          </Text>
          <Text variant="bodyStrong" color={outcome.passed ? 'success' : 'textMuted'}>
            {t.score(outcome.correct, answers.length)}
          </Text>
          <Text color="text" align="center">
            {outcome.passed ? t.passedBody(level, next) : t.failedBody(level)}
          </Text>
        </BrandCard>
        {outcome.passed && saveFailed && !saving ? (
          <View accessibilityLiveRegion="polite">
            <Text color="danger" align="center">
              {t.saveError}
            </Text>
          </View>
        ) : null}
        <View style={styles.actions}>
          {outcome.passed ? (
            <Button
              label={t.go(next)}
              size="lg"
              loading={saving}
              disabled={saving}
              onPress={onSkip}
            />
          ) : (
            <Button label={t.retry} size="lg" onPress={onRetry} />
          )}
          <Button label={t.stay(level)} variant="ghost" disabled={saving} onPress={onExit} />
        </View>
      </>
    );
  }

  return (
    <SafeAreaView style={styles.fill} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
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
                value={answers.length / questions.length}
                height={10}
                accessibilityLabel={t.progress(index + 1, questions.length)}
              />
            ) : (
              <Text variant="bodyStrong" color="textStrong" numberOfLines={1}>
                {t.title(next)}
              </Text>
            )}
          </View>
          {inTest ? <Hearts left={outcome.hearts} total={SKIP_HEARTS} /> : null}
        </View>
        <DragScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {body}
        </DragScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Rule({ icon, text }: { icon: ReactNode; text: string }) {
  const styles = useStyles();
  return (
    <View style={styles.rule}>
      {icon}
      <Text color="text" style={styles.flex}>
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
    hero: { alignItems: 'center', gap: spacing.sm },
    rules: { gap: spacing.md },
    rule: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    actions: { marginTop: 'auto', gap: spacing.sm },
  }),
);
