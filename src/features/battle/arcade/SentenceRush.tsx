import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { ArcadeAnswer, ChallengeView } from '@shared/arcade';

import { WordOrderBoard } from '@/features/learning/components/WordOrderBoard';
import { TargetText } from '@/features/learning/readings';
import { useStrings } from '@/i18n';

import { arcadeStrings } from './strings';
import { ARCADE_TOUCH, arcade, arcadeRadii, arcadeText } from './theme';

type View_ = Extract<ChallengeView, { kind: 'sentence' }>;

const GAP = 8;
/** Los bloques de abajo, en el orden en que llegan (el servidor ya los mezcla). */
const identity = (n: number) => Array.from({ length: n }, (_, i) => i);

/**
 * Sentence Rush: la consigna en el idioma de apoyo y los bloques mezclados. Igual que en las
 * lecciones: tocar pone o saca una palabra, y mantenerla apretada (o arrastrarla) la mueve a
 * cualquier hueco de la frase o la devuelve abajo. Con todas puestas se envía con «Listo» (así se
 * puede corregir el orden antes).
 */
export function SentenceRush({
  view,
  onAnswer,
}: {
  view: View_;
  onAnswer: (answer: ArcadeAnswer) => void;
}) {
  const t = useStrings(arcadeStrings);
  const [order, setOrder] = useState<number[]>([]);
  const [bankOrder] = useState(() => identity(view.tokens.length));
  const sent = useRef(false);
  const complete = order.length === view.tokens.length;

  const send = () => {
    if (sent.current || !complete) return;
    sent.current = true;
    onAnswer({ kind: 'sentence', order });
  };

  return (
    <View style={styles.wrap}>
      <Text style={arcadeText.label}>{t.sentenceHint}</Text>
      <Text style={styles.translation}>{view.translation}</Text>

      <WordOrderBoard
        tokens={view.tokens}
        bankOrder={bankOrder}
        chosen={order}
        onChange={(next) => !sent.current && setOrder(next)}
        answerStyle={styles.built}
        answerActiveStyle={styles.builtActive}
        bankStyle={styles.pool}
        emptyAnswer={<View style={styles.placeholder} />}
        caretStyle={styles.caret}
        gap={GAP}
        renderToken={(label, variant, pressed) => (
          <View
            style={[
              styles.block,
              variant === 'placed' && styles.blockPlaced,
              variant === 'lifted' && styles.blockLifted,
              (variant === 'used' || variant === 'dragSource') && styles.blockGhost,
              pressed && styles.pressed,
            ]}
          >
            <TargetText
              style={[
                styles.blockText,
                variant === 'used' && styles.ghostText,
                variant === 'dragSource' && styles.dragSourceText,
              ]}
            >
              {label}
            </TargetText>
          </View>
        )}
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.sentenceSend}
        accessibilityState={{ disabled: !complete }}
        disabled={!complete}
        onPress={send}
        hitSlop={8}
        style={({ pressed }) => [
          styles.send,
          !complete && styles.disabled,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.sendText}>{t.sentenceSend}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, gap: 16, justifyContent: 'center' },
  translation: { ...arcadeText.title, fontSize: 22 },
  built: {
    minHeight: 120,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    justifyContent: 'center',
    gap: GAP,
    padding: 12,
    borderRadius: arcadeRadii.card,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: arcade.violet,
    backgroundColor: arcade.bgDeep,
  },
  builtActive: { borderColor: arcade.violetGlow, borderStyle: 'solid' },
  placeholder: { height: ARCADE_TOUCH },
  pool: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  caret: { backgroundColor: arcade.violetGlow },
  block: {
    minHeight: ARCADE_TOUCH,
    minWidth: ARCADE_TOUCH,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: arcadeRadii.block,
    backgroundColor: arcade.cardRaised,
    borderWidth: 2,
    borderColor: arcade.border,
    borderBottomWidth: 4,
  },
  blockPlaced: { borderColor: arcade.violetGlow, backgroundColor: arcade.violet },
  blockLifted: {
    borderColor: arcade.violetGlow,
    backgroundColor: arcade.violet,
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
  },
  blockGhost: { backgroundColor: 'transparent', borderStyle: 'dashed' },
  blockText: { ...arcadeText.option },
  ghostText: { opacity: 0 },
  dragSourceText: { opacity: 0.35 },
  send: {
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: ARCADE_TOUCH,
    borderRadius: arcadeRadii.pill,
    backgroundColor: arcade.violet,
    borderWidth: 2,
    borderColor: arcade.violetGlow,
  },
  sendText: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
  disabled: { opacity: 0.35 },
  pressed: { transform: [{ scale: 0.95 }] },
});
