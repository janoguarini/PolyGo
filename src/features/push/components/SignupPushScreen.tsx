import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Text, colors, spacing, themedStyles } from '@/design-system';
import { FoxBubble } from '@/features/learning/components/FoxBubble';
import { acceptPushOffer } from '@/features/reminders/acceptPush';
import { useSaveReminderPrefs } from '@/features/reminders/hooks';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';

import { recordPushAsk } from '../ask';
import { announcePush } from '../PushToast';
import { pushAskStrings } from '../strings';

const HOURS = [
  { hour: 12, emoji: '☀️' },
  { hour: 18, emoji: '🌇' },
  { hour: 21, emoji: '🌙' },
] as const;

/**
 * Al terminar el registro: ¿a qué hora vas a defender tu racha? Elegir es el sí: guarda la hora y recién
 * después abre el permiso del teléfono. «Ahora no» no lo gasta. `preview`: desde el panel interno, sólo para verla.
 */
export function SignupPushScreen({ onDone, preview }: { onDone: () => void; preview?: boolean }) {
  const styles = useStyles();
  const t = useStrings(pushAskStrings);
  const { height } = useWindowDimensions();
  const save = useSaveReminderPrefs();
  const [chosen, setChosen] = useState<number | null>(null);
  const small = height < 640;

  const shown = useRef(false);
  useEffect(() => {
    if (preview || shown.current) return;
    shown.current = true;
    void recordPushAsk('signup').then((times) =>
      track('push_prompt_shown', { times, source: 'signup' }),
    );
  }, [preview]);

  const choose = async (hour: number) => {
    if (chosen !== null) return;
    if (preview) return onDone();
    setChosen(hour);
    await save({ enabled: true, hour, minute: 0, chosen: true }).catch(() => {});
    if ((await acceptPushOffer('signup', hour)) === 'granted')
      announcePush(t.signupDone(`${hour}:00`));
    onDone();
  };

  return (
    <View style={styles.root} accessibilityViewIsModal>
      <SafeAreaView edges={['top', 'bottom']} style={styles.safe}>
        <View style={styles.center}>
          <FoxBubble pose="pointDown" height={small ? 84 : height < 700 ? 100 : 128}>
            <View style={styles.texts}>
              <Text variant="heading" color="textStrong" accessibilityRole="header">
                {t.signupTitle}
              </Text>
              <Text variant="caption">{t.signupBody}</Text>
            </View>
          </FoxBubble>
          <View style={[styles.hours, small && styles.hoursSmall]}>
            {HOURS.map(({ hour, emoji }) => (
              <Pressable
                key={hour}
                accessibilityRole="button"
                accessibilityLabel={`${t.hours[hour]}, ${hour}:00`}
                accessibilityState={{ disabled: chosen !== null, selected: chosen === hour }}
                disabled={chosen !== null}
                onPress={() => void choose(hour)}
                style={({ pressed }) => [
                  styles.hour,
                  small && styles.hourSmall,
                  (pressed || chosen === hour) && styles.hourOn,
                ]}
              >
                <Text style={styles.emoji}>{emoji}</Text>
                <Text variant="heading" color="textStrong" style={styles.flex}>
                  {t.hours[hour]}
                </Text>
                <Text variant="heading" color="primaryBright" style={styles.time}>
                  {`${hour}:00`}
                </Text>
              </Pressable>
            ))}
          </View>
          <Text variant="caption" align="center">
            {t.signupNote}
          </Text>
        </View>
        <Button
          label={t.later}
          variant="ghost"
          disabled={chosen !== null}
          onPress={() => {
            if (!preview) track('push_prompt_dismissed', { source: 'signup' });
            onDone();
          }}
        />
      </SafeAreaView>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    root: { ...StyleSheet.absoluteFill, zIndex: 100, backgroundColor: colors.background },
    safe: {
      flex: 1,
      width: '100%',
      maxWidth: 480,
      alignSelf: 'center',
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.sm,
    },
    center: { flex: 1, justifyContent: 'center', gap: 14 },
    texts: { gap: spacing.xs },
    flex: { flex: 1 },
    hours: { gap: spacing.md },
    hoursSmall: { gap: spacing.sm },
    hour: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      minHeight: 80,
      paddingVertical: spacing.md,
      paddingHorizontal: 18,
      borderRadius: 20,
      borderWidth: 1.5,
      borderColor: colors.border,
      backgroundColor: colors.surfaceRaised,
    },
    hourSmall: { minHeight: 56, paddingVertical: 6 },
    hourOn: {
      borderColor: colors.primaryBright,
      backgroundColor: colors.surfaceHighlight,
      transform: [{ scale: 0.98 }],
    },
    emoji: { fontSize: 32, lineHeight: 40 },
    time: { fontVariant: ['tabular-nums'] },
  }),
);
