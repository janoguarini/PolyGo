import { StyleSheet, View } from 'react-native';

import type { Exercise } from '@shared/exercises';

import { Text, colors, radii, spacing, themedStyles, type ColorToken } from '@/design-system';
import { useStrings } from '@/i18n';

import { exerciseTagStrings } from '../strings';

type TagKey = keyof (typeof exerciseTagStrings)['es'];

/** Emoji, texto y color de acento de cada tipo de ejercicio. */
function tagFor(
  exercise: Exercise,
  spoken: boolean,
): { emoji: string; key: TagKey; color: ColorToken } {
  const p = exercise.payload;
  if (spoken) return { emoji: '🎙️', key: 'speak', color: 'streak' };
  switch (p.type) {
    case 'translation_choice':
      return { emoji: '📖', key: 'vocab', color: 'infoAlt' };
    case 'image_choice':
      return { emoji: '🖼️', key: 'image', color: 'streak' };
    case 'translate_write':
      return { emoji: '✍️', key: 'write', color: 'gold' };
    case 'complete_word':
      return { emoji: '🔤', key: 'spell', color: 'success' };
    case 'fill_blank':
      return { emoji: '✏️', key: 'complete', color: 'gold' };
    case 'order_words':
      return { emoji: '🧩', key: 'order', color: 'success' };
    case 'listen_choice':
      return { emoji: '🎧', key: 'listen', color: 'info' };
    case 'match_pairs':
      return { emoji: '🔗', key: 'match', color: 'primarySoft' };
    case 'short_answer':
      return { emoji: '💬', key: 'dialogue', color: 'primarySoft' };
    case 'context_choice':
      return p.stimulus.kind === 'listening'
        ? { emoji: '🎧', key: 'listen', color: 'info' }
        : { emoji: '📖', key: 'read', color: 'infoAlt' };
  }
}

/** Etiqueta de color arriba de la consigna: «🎧 Escuchar», «🧩 Ordenar»… */
export function ExerciseTag({
  exercise,
  spoken = false,
}: {
  exercise: Exercise;
  spoken?: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(exerciseTagStrings);
  const { emoji, key, color } = tagFor(exercise, spoken);
  const accent = colors[color];
  return (
    <View
      style={[styles.tag, { borderColor: accent, backgroundColor: `${accent}1F` }]}
      accessibilityRole="text"
    >
      <Text style={styles.emoji} accessible={false}>
        {emoji}
      </Text>
      <Text variant="overline" color={color} style={styles.label}>
        {t[key]}
      </Text>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    tag: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      gap: 6,
      paddingHorizontal: spacing.md,
      paddingVertical: 5,
      borderRadius: radii.pill,
      borderWidth: 1.5,
    },
    emoji: { fontSize: 15, lineHeight: 19 },
    label: { fontWeight: '800', letterSpacing: 0.8, textTransform: 'uppercase' },
  }),
);
