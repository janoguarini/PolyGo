import { Smartphone } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { MIN_TOUCH, Text, colors, spacing } from '@/design-system';
import { WordOfDayCard } from '@/features/learning/components/WordOfDayCard';
import { useWordDay } from '@/features/learning/hooks';
import { usePushedWord } from '@/features/learning/usePushedWord';
import { GuideSheet } from '@/features/widgets/WidgetsCard';
import { useStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

import { trackCoach } from './events';
import { wordReason } from './moments';

/** Palabra del día: la misma en la app, el widget y el aviso, con por qué salió. */
export function WordCard() {
  const t = useStrings(coachMomentsStrings);
  const day = useWordDay().data;
  // Desde un aviso: la palabra que decía el aviso.
  const pushed = usePushedWord();
  const today = pushed ? { word: pushed, reason: null, seen: true } : day;
  const [guide, setGuide] = useState(false);
  if (!today) return null;
  const reason = wordReason(t, today);
  return (
    <WordOfDayCard compact word={today.word} onPlay={() => trackCoach('word_card_played')}>
      {reason ? (
        <Text variant="caption" color="gold" align="center">
          {reason}
        </Text>
      ) : null}
      <Pressable
        accessibilityRole="button"
        onPress={() => setGuide(true)}
        hitSlop={(MIN_TOUCH - PIN_HEIGHT) / 2}
        style={({ pressed }) => [styles.pin, pressed && styles.pressed]}
      >
        <Smartphone color={colors.primarySoft} size={18} />
        <Text variant="bodyStrong" color="primarySoft">
          {t.pin}
        </Text>
      </Pressable>
      <GuideSheet full visible={guide} onClose={() => setGuide(false)} />
    </WordOfDayCard>
  );
}

const PIN_HEIGHT = 40;

const styles = StyleSheet.create({
  pin: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: PIN_HEIGHT },
  pressed: { opacity: 0.7 },
});
