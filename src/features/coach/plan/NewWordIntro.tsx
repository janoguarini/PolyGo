import { StyleSheet } from 'react-native';

import type { NewWord } from '@shared/coachPlan';

import { Button, Screen } from '@/design-system';
import { WordOfDayCard } from '@/features/learning/components/WordOfDayCard';

import { usePlanCopy } from './copy';

/** «Palabra nueva»: antes de la primera pregunta, la enseña. Con la tarjeta de la Palabra del día. */
export function NewWordIntro({ word, onDone }: { word: NewWord; onDone: () => void }) {
  const t = usePlanCopy();
  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.content}
      footer={<Button label={t.newWordGo} size="lg" onPress={onDone} />}
    >
      <WordOfDayCard word={word} label={t.newWord.toLocaleUpperCase()} translated />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, justifyContent: 'center' },
});
