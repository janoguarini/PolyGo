import { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { ArcadeAnswer, ChallengeView } from '@shared/arcade';

import { TargetText } from '@/features/learning/readings';
import { useStrings } from '@/i18n';

import { arcadeStrings } from './strings';
import { ARCADE_TOUCH, arcade, arcadeRadii, arcadeText } from './theme';

type View_ = Extract<ChallengeView, { kind: 'picture' }>;

/**
 * Imagen: se ve un objeto (emoji del sistema) y se elige cómo se dice en el idioma que se aprende. Sólo
 * llega a builds que avisan que pueden mostrarlo (picturesSupported en src/features/battle/client.ts).
 */
export function PictureBlitz({
  view,
  onAnswer,
}: {
  view: View_;
  onAnswer: (answer: ArcadeAnswer) => void;
}) {
  const t = useStrings(arcadeStrings);
  const answered = useRef(false);

  const choose = (option: number) => {
    if (answered.current) return;
    answered.current = true;
    onAnswer({ kind: 'picture', option });
  };

  return (
    <View style={styles.wrap}>
      <Text style={arcadeText.label}>{t.pictureHint}</Text>
      <View style={styles.pictureArea}>
        <View
          style={styles.halo}
          accessible
          accessibilityRole="image"
          accessibilityLabel={t.pictureA11y}
        >
          {/* Tamaño fijo: con letra grande del sistema el emoji no debe empujar las opciones. */}
          <Text style={styles.emoji} allowFontScaling={false}>
            {view.emoji}
          </Text>
        </View>
      </View>
      <View style={styles.grid}>
        {view.options.map((option, i) => (
          <Pressable
            key={i}
            accessibilityRole="button"
            accessibilityLabel={option}
            onPress={() => choose(i)}
            style={({ pressed }) => [styles.option, pressed && styles.pressed]}
          >
            <TargetText style={arcadeText.option} numberOfLines={2} align="center">
              {option}
            </TargetText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, gap: 16, justifyContent: 'center' },
  pictureArea: { alignItems: 'center', justifyContent: 'center', minHeight: 190 },
  halo: {
    width: 168,
    height: 168,
    borderRadius: 84,
    backgroundColor: arcade.card,
    borderWidth: 2,
    borderColor: arcade.border,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: arcade.violetGlow,
    shadowOpacity: 0.45,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  emoji: { fontSize: 96, lineHeight: 116, textAlign: 'center', includeFontPadding: false },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  option: {
    flexBasis: '47%',
    flexGrow: 1,
    minHeight: ARCADE_TOUCH + 16,
    borderRadius: arcadeRadii.block,
    backgroundColor: arcade.card,
    borderWidth: 2,
    borderColor: arcade.border,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  pressed: { transform: [{ scale: 0.96 }], borderColor: arcade.violetGlow },
});
