import { useSegments } from 'expo-router';
import { Bell } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';

import { Button, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { openPushAsk, releasePushAsk } from '@/features/push/openAsk';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';

import { acceptPushOffer } from './acceptPush';
import { remindersSupported } from './notifications';
import { loadPracticeTimes } from './practiceLog';
import { pushOfferStrings } from './pushOfferStrings';

/** Con una pestaña a la vista: si en ese rato se abre la recompensa diaria, espera a la vuelta. */
const DELAY_MS = 1200;

/**
 * Ofrece los avisos al volver a una pestaña después de la primera lección, repaso o partida (cuándo:
 * features/push/ask.ts). Sólo «Sí» abre el permiso del sistema. Si ya está decidido, no aparece.
 */
export function PushOfferPrompt({ enabled }: { enabled: boolean }) {
  const userId = useAuth().session?.user.id;
  const [visible, setVisible] = useState(false);
  const [test, setTest] = useState(false);
  const onTabs = useSegments()[0] === '(tabs)';
  const ready = enabled && remindersSupported && onTabs;

  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    const id = setTimeout(() => {
      void (async () => {
        const practiceTimes = await loadPracticeTimes();
        const ask = await openPushAsk('prompt', userId, () => cancelled, practiceTimes);
        if (!ask) return;
        if (cancelled) return releasePushAsk();
        setTest(ask.test);
        setVisible(true);
      })();
    }, DELAY_MS);
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [ready, userId]);

  useEffect(() => (visible ? releasePushAsk : undefined), [visible]);

  const close = () => setVisible(false);

  return (
    <PushOfferView
      visible={visible}
      test={test}
      onAccept={() => {
        close();
        void acceptPushOffer('prompt');
      }}
      onLater={() => {
        track('push_prompt_dismissed', { source: 'prompt' });
        close();
      }}
    />
  );
}

/** La vista (separada para probarla sin depender de cuándo aparece). */
export function PushOfferView({
  visible,
  test = false,
  onAccept,
  onLater,
}: {
  visible: boolean;
  /** Prueba «permiso-al-registro»: sin nombrar el máximo por día. */
  test?: boolean;
  onAccept: () => void;
  onLater: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(pushOfferStrings);
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onLater}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.icon}>
            <Bell color={colors.gold} size={36} />
          </View>
          <Text variant="title" align="center" accessibilityRole="header">
            {t.title}
          </Text>
          <Text color="text" align="center">
            {test ? t.bodyTest : t.body}
          </Text>
          <View style={styles.actions}>
            <Button label={t.accept} size="lg" onPress={onAccept} />
            <Button label={t.later} variant="secondary" onPress={onLater} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    backdrop: {
      flex: 1,
      justifyContent: 'center',
      padding: spacing.lg,
      backgroundColor: 'rgba(7,6,15,0.78)',
    },
    sheet: {
      width: '100%',
      maxWidth: 420,
      alignSelf: 'center',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.xl,
      borderRadius: radii.xl,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    icon: {
      width: 72,
      height: 72,
      borderRadius: 36,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.inset,
    },
    actions: { alignSelf: 'stretch', gap: spacing.sm, marginTop: spacing.xs },
  }),
);
