import { useCallback, useRef, useState, type ComponentRef } from 'react';
import { Modal, Platform, Share, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Text, colors, spacing, themedStyles } from '@/design-system';
import { useMyProfile } from '@/features/profile/hooks';
import { FlipIn } from '@/features/share/ShareAchievement';
import { CARD_HEIGHT, CARD_WIDTH, ShareCard, type ShareCoachDay } from '@/features/share/ShareCard';
import { shareStrings } from '@/features/share/strings';
import { useStrings } from '@/i18n';

import { trackCoach } from './events';

/** «Compartir mi día»: la misma tarjeta de los logros, sólo la imagen. Sin Polys, sin código y sin enlace. */
export function ShareDay({ content, onClose }: { content: ShareCoachDay; onClose: () => void }) {
  const styles = useStyles();
  const t = useStrings(shareStrings);
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const reduceMotion = useReducedMotion();
  const profile = useMyProfile().data?.profile;
  const card = useRef<ComponentRef<typeof View>>(null);
  const [settled, setSettled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const onSettled = useCallback(() => setSettled(true), []);
  const scale = Math.min(
    1,
    (width - 48) / CARD_WIDTH,
    (height - insets.top - insets.bottom - 200) / CARD_HEIGHT,
  );

  const share = async () => {
    if (busy || !card.current) return;
    setBusy(true);
    setError(false);
    try {
      const { captureRef } = await import('react-native-view-shot');
      const uri = await captureRef(card, { format: 'png', quality: 1, result: 'tmpfile' });
      let shared = true;
      if (Platform.OS === 'ios') {
        shared = (await Share.share({ url: uri })).action === Share.sharedAction;
      } else {
        const Sharing = await import('expo-sharing');
        await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: t.shareDialogTitle });
      }
      if (shared) {
        trackCoach('coach_day_shared', { day: content.day });
        onClose();
      }
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal visible transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <View
        style={[styles.root, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}
      >
        <View style={{ width: CARD_WIDTH * scale, height: CARD_HEIGHT * scale }}>
          <FlipIn scale={scale} reduceMotion={reduceMotion}>
            <View ref={card} collapsable={false}>
              <ShareCard
                achievement={content}
                username={profile?.username ?? null}
                code={null}
                avatarId={profile?.avatar_id}
                onSettled={onSettled}
              />
            </View>
          </FlipIn>
        </View>
        <View style={styles.actions}>
          {error ? (
            <Text color="danger" align="center">
              {t.shareError}
            </Text>
          ) : null}
          <Button
            label={t.shareButtonDone}
            size="lg"
            loading={busy}
            disabled={!settled}
            onPress={() => void share()}
          />
          <Button label={t.notNow} variant="ghost" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    root: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.lg,
      paddingHorizontal: spacing.xl,
      backgroundColor: colors.backgroundDeep,
    },
    actions: { alignSelf: 'stretch', gap: spacing.sm },
  }),
);
