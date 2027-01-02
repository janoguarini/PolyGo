import { BellRing } from 'lucide-react-native';
import { useEffect, useState, type ReactNode } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getRank } from '@shared/ranking';

import { Button, RankEmblem, Text, colors, spacing, themedStyles } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { useAuth } from '@/features/auth/AuthProvider';
import { useRankLabels } from '@/features/ranked/strings';
import { acceptPushOffer } from '@/features/reminders/acceptPush';
import { remindersSupported } from '@/features/reminders/notifications';
import { getStrings, useStrings } from '@/i18n';
import { plusScreenStrings } from '@/i18n/screens/plusScreen';
import { track } from '@/lib/analytics';

import { openPushAsk, releasePushAsk } from '../openAsk';
import { announcePush } from '../PushToast';
import { pushAskStrings } from '../strings';

const FLAME_OFF = require('../../../../assets/streak/flame-3d-off.webp');
const PICTURE = 92;
/** Con la pantalla a la vista: si en ese rato se abre otra ventana, espera a la próxima vez. */
const DELAY_MS = 1200;

/** Perdió la racha. `days` null: no la perdió. `onShown`: ya se le ofreció por esta racha. */
export function StreakLostAsk({ days, onShown }: { days: number | null; onShown: () => void }) {
  const [shownDays, setShownDays] = useState(0);
  const ask = useAsk('streak_lost', days !== null, () => {
    setShownDays(days ?? 0);
    onShown();
  });
  return <StreakLostView {...ask} days={shownDays} />;
}

/** Subió de rango o de división, después del festejo. `onSkip`: esta vez no se pide (que no cambie). */
export function RankUpAsk({
  active,
  rating,
  onSkip,
}: {
  active: boolean;
  rating: number;
  onSkip?: (skipped: true) => void;
}) {
  return <RankUpView {...useAsk('rank_up', active, undefined, onSkip)} rating={rating} />;
}

interface AskProps {
  visible: boolean;
  onAccept: () => void;
  onLater: () => void;
}

function useAsk(
  source: 'streak_lost' | 'rank_up',
  active: boolean,
  onShown?: () => void,
  onSkip?: (skipped: true) => void,
): AskProps {
  const userId = useAuth().session?.user.id;
  const [visible, setVisible] = useState(false);
  const [shown, setShown] = useState(false);
  if (visible && !shown) {
    setShown(true);
    onShown?.();
  }

  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    const id = setTimeout(() => {
      if (!remindersSupported) return onSkip?.(true);
      void openPushAsk(source, userId, () => cancelled).then((ok) => {
        if (!ok) {
          if (!cancelled) onSkip?.(true);
          return;
        }
        if (cancelled) releasePushAsk();
        else setVisible(true);
      });
    }, DELAY_MS);
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [active, source, userId, onSkip]);
  // Si la pantalla se cierra con la ventana abierta, el lugar queda libre.
  useEffect(() => (visible ? releasePushAsk : undefined), [visible]);

  return {
    visible,
    onAccept: () => {
      setVisible(false);
      void acceptPushOffer(source).then((result) => {
        if (result === 'granted') announcePush(getStrings(pushAskStrings).done);
      });
    },
    onLater: () => {
      track('push_prompt_dismissed', { source });
      setVisible(false);
    },
  };
}

/** Al empezar los días gratis: el aviso 2 días antes del cobro. */
export function TrialNoticeView(ask: AskProps) {
  const t = useStrings(plusScreenStrings);
  return (
    <Sheet
      {...ask}
      title={t.askTitle}
      accept={t.askAccept}
      later={t.askLater}
      picture={<BellRing color={colors.gold} size={56} />}
    />
  );
}

/** Las dos vistas (separadas para verlas desde el panel interno sin depender de cuándo aparecen). */
export function StreakLostView({ days, ...ask }: AskProps & { days: number }) {
  const t = useStrings(pushAskStrings);
  return (
    <Sheet
      {...ask}
      title={days > 1 ? t.lostTitle(days) : t.lostTitleOne}
      body={t.lostBody}
      picture={
        <AppImage source={FLAME_OFF} style={styles.flame} resizeMode="contain" accessible={false} />
      }
    />
  );
}

export function RankUpView({ rating, ...ask }: AskProps & { rating: number }) {
  const t = useStrings(pushAskStrings);
  const ranks = useRankLabels();
  const rank = getRank(rating);
  return (
    <Sheet
      {...ask}
      title={t.rankTitle(ranks.label(rank))}
      body={t.rankBody}
      picture={<RankEmblem tier={rank.tier.id} division={rank.division} size={PICTURE} />}
    />
  );
}

function Sheet({
  visible,
  title,
  body,
  picture,
  accept,
  later,
  onAccept,
  onLater,
}: AskProps & {
  title: string;
  body?: string;
  picture: ReactNode;
  /** Los botones, si no son los de siempre. */
  accept?: string;
  later?: string;
}) {
  const themed = useStyles();
  const t = useStrings(pushAskStrings);
  const { bottom } = useSafeAreaInsets();
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onLater}
    >
      <View style={themed.backdrop}>
        <View
          style={[themed.sheet, { paddingBottom: Math.max(bottom, spacing.md) }]}
          accessibilityViewIsModal
        >
          <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {picture}
          </View>
          <Text variant="title" align="center" accessibilityRole="header">
            {title}
          </Text>
          {body ? (
            <Text color="textMuted" align="center">
              {body}
            </Text>
          ) : null}
          <View style={themed.actions}>
            <Button label={accept ?? t.accept} size="lg" onPress={onAccept} />
            <Button label={later ?? t.later} variant="ghost" onPress={onLater} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({ flame: { width: PICTURE, height: PICTURE } });

const useStyles = themedStyles(() =>
  StyleSheet.create({
    backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(7,6,15,0.78)' },
    sheet: {
      width: '100%',
      maxWidth: 480,
      alignSelf: 'center',
      alignItems: 'center',
      gap: spacing.sm,
      paddingTop: spacing.xl,
      paddingHorizontal: spacing.lg,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      borderWidth: 1,
      borderBottomWidth: 0,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    actions: { alignSelf: 'stretch', gap: spacing.xs, marginTop: spacing.sm },
  }),
);
