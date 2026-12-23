import { useQueryClient } from '@tanstack/react-query';
import * as Notifications from 'expo-notifications';
import { useSegments } from 'expo-router';
import { Bell } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';

import { Button, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { registerForPush } from '@/features/friends/push';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';
import { claimPrompt, releasePrompt } from '@/lib/promptGate';

import { permissionKey } from './hooks';
import { remindersSupported, requestReminderPermission } from './notifications';
import { loadPracticeTimes } from './practiceLog';
import {
  loadOfferHistory,
  markPushAsked,
  saveOfferHistory,
  shouldOfferPush,
  wasPushAsked,
} from './pushOffer';
import { pushOfferStrings } from './pushOfferStrings';

const PROMPT_ID = 'push-offer';
/** Con una pestaña a la vista: si en ese rato se abre la recompensa diaria, espera a la vuelta. */
const DELAY_MS = 1200;

/**
 * Ofrece los avisos al volver a una pestaña después de la primera lección, repaso o partida (cuándo:
 * pushOffer.ts). Sólo «Sí» abre el permiso del sistema. Si ya está decidido, no aparece.
 */
export function PushOfferPrompt({ enabled }: { enabled: boolean }) {
  const qc = useQueryClient();
  const [visible, setVisible] = useState(false);
  const onTabs = useSegments()[0] === '(tabs)';
  const ready = enabled && remindersSupported && onTabs;

  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    const id = setTimeout(() => {
      void (async () => {
        try {
          const [asked, history, practiceTimes, permission] = await Promise.all([
            wasPushAsked(),
            loadOfferHistory(),
            loadPracticeTimes(),
            Notifications.getPermissionsAsync(),
          ]);
          const now = Date.now();
          if (cancelled || permission.granted || !permission.canAskAgain) return;
          if (!shouldOfferPush({ asked, history, practiceTimes, now })) return;
          if (!claimPrompt(PROMPT_ID)) return;
          setVisible(true);
          track('push_prompt_shown', { times: history.times + 1 });
          // Se anota al mostrarla: aunque cierre la app, cuenta como ofrecida.
          await saveOfferHistory({ times: history.times + 1, lastAt: now });
        } catch {
          // Nunca rompe la app.
        }
      })();
    }, DELAY_MS);
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [ready]);

  useEffect(() => () => releasePrompt(PROMPT_ID), []);

  const close = () => {
    setVisible(false);
    releasePrompt(PROMPT_ID);
  };

  const accept = async () => {
    close();
    track('push_prompt_accepted');
    try {
      await markPushAsked();
      const result = await requestReminderPermission();
      track('push_permission', { result });
      // Con permiso: useReminderSync programa los avisos ya mismo.
      await qc.invalidateQueries({ queryKey: permissionKey });
      if (result === 'granted') await registerForPush({ ask: false });
    } catch {
      // Nunca rompe la app.
    }
  };

  return (
    <PushOfferView
      visible={visible}
      onAccept={() => void accept()}
      onLater={() => {
        track('push_prompt_dismissed');
        close();
      }}
    />
  );
}

/** La vista (separada para probarla sin depender de cuándo aparece). */
export function PushOfferView({
  visible,
  onAccept,
  onLater,
}: {
  visible: boolean;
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
            {t.body}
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
