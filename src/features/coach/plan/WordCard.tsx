import { Smartphone } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { MIN_TOUCH, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { SpeakButton } from '@/features/learning/components/SpeakButton';
import { useWordDay } from '@/features/learning/hooks';
import { WordExample } from '@/features/learning/ReviewTab';
import { GuideSheet } from '@/features/widgets/WidgetsCard';
import { useStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

import { trackCoach } from './events';
import { wordReason } from './moments';

/** Palabra del día, compacta: la misma en la app, el widget y el aviso. */
export function WordCard() {
  const styles = useStyles();
  const t = useStrings(coachMomentsStrings);
  const today = useWordDay().data;
  const [guide, setGuide] = useState(false);
  if (!today) return null;
  const { word } = today;
  const reason = wordReason(t, today);
  const reading = [word.romanization, word.ipa].filter(Boolean).join(' · ');
  return (
    <View style={styles.card}>
      <Text variant="caption" color="textMuted">
        {t.word}
      </Text>
      <View style={styles.row}>
        <View style={styles.flex}>
          <Text variant="title" color="textStrong">
            {word.text}
          </Text>
          {reading ? <Text variant="caption">{reading}</Text> : null}
          <Text color="text">{word.translation_es}</Text>
        </View>
        <SpeakButton text={word.text} onPlay={() => trackCoach('word_card_played')} />
      </View>
      <WordExample word={word} />
      {reason ? (
        <Text variant="caption" style={styles.reason}>
          {reason}
        </Text>
      ) : null}
      <Pressable
        accessibilityRole="button"
        onPress={() => setGuide(true)}
        style={({ pressed }) => [styles.pin, pressed && styles.pressed]}
      >
        <Smartphone color={colors.primarySoft} size={18} />
        <Text variant="bodyStrong" color="primarySoft">
          {t.pin}
        </Text>
      </Pressable>
      <GuideSheet full visible={guide} onClose={() => setGuide(false)} />
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: {
      gap: spacing.sm,
      padding: spacing.lg,
      borderRadius: radii.xl,
      backgroundColor: colors.surface,
    },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    flex: { flex: 1, gap: 2 },
    reason: { color: colors.gold },
    pin: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: MIN_TOUCH },
    pressed: { opacity: 0.7 },
  }),
);
