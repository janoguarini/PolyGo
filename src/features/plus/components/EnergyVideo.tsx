import { useIsFocused } from 'expo-router';
import { CircleCheck } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, colors, spacing } from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { useLocale, useStrings } from '@/i18n';
import { lessonStrings } from '@/i18n/screens/lesson';

import { saveDeadline } from '../saveDeadline';
import { energyStrings } from '../strings';
import {
  energyTick,
  isUnsaved,
  useUnconfirmed,
  type EnergyNow,
  type Unconfirmed,
} from '../unconfirmed';
import { AdEnergyButton, useVideoOffer } from './AdEnergyButton';

/** La lección terminada que se quedó sin energía al guardarse y vence primero. */
export function useLessonOwed(): Unconfirmed | undefined {
  const userId = useAuth().session?.user.id;
  return useUnconfirmed((all) =>
    all
      .filter((e) => e.userId === userId && e.owed && isUnsaved(e))
      .reduce<Unconfirmed | undefined>(
        (first, e) => (first && (first.startedAt ?? 0) <= (e.startedAt ?? 0) ? first : e),
        undefined,
      ),
  );
}

/**
 * El video que da energía, con lo que pasa con la lección que la está esperando: arriba, hasta qué hora
 * se puede guardar; cuando se guarda con esto a la vista (por el video, el regalo o la recarga), la
 * confirmación en lugar de «+1 de energía», hasta que se sale de la pantalla o se pide otro video.
 */
export function EnergyVideo({ view }: { view: EnergyNow }) {
  const t = useStrings(energyStrings);
  const tl = useStrings(lessonStrings);
  const locale = useLocale();
  const userId = useAuth().session?.user.id;
  const offer = useVideoOffer(view);

  // Sólo cuenta lo que se guarda con la pantalla a la vista: Aprender sigue armada debajo de las demás.
  const focused = useIsFocused();
  const [wasFocused, setWasFocused] = useState(focused);
  const [since, setSince] = useState(energyTick);
  if (wasFocused !== focused) {
    setWasFocused(focused);
    setSince(energyTick());
  }
  const lastSaved = useUnconfirmed((all) =>
    Math.max(
      0,
      ...all.filter((e) => e.userId === userId && e.owed && e.state === 'saved').map((e) => e.at),
    ),
  );
  const savedAt = focused && lastSaved > since ? lastSaved : 0;
  const owed = useLessonOwed();
  const deadline = owed?.startedAt ? saveDeadline(owed.startedAt, locale) : null;

  return (
    <View style={styles.box}>
      {savedAt > 0 ? (
        <View accessibilityLiveRegion="polite" style={styles.saved}>
          <View style={styles.row}>
            <CircleCheck color={colors.success} size={20} />
            <Text variant="bodyStrong" color="success">
              {t.lessonSaved}
            </Text>
          </View>
          {offer && !view.canStartLesson ? (
            <Text variant="caption" align="center">
              {t.anotherVideo}
            </Text>
          ) : null}
        </View>
      ) : null}
      {deadline && !view.plus ? (
        <Text variant="caption" align="center">
          {owed?.state === 'network' ? tl.networkBody(deadline) : t.outUnsaved(deadline)}
        </Text>
      ) : null}
      <AdEnergyButton
        view={view}
        lessonWaiting={owed?.state === 'no_energy'}
        savedAt={savedAt}
        onWatch={() => setSince(energyTick())}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm },
  saved: { alignItems: 'center', gap: spacing.xxs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});
