import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
  ScreenHeader,
  Text,
  spacing,
} from '@/design-system';
import { useCoachErrors, useCoachOn, type CoachState } from '@/features/coach/plan/api';
import { usePlanCopy } from '@/features/coach/plan/copy';
import { useTraining } from '@/features/coach/plan/train';
import { ErrorRow } from '@/features/coach/plan/ErrorRow';

const STATES: CoachState[] = [0, 1, 2];

/** Todos tus errores del curso, por estado. */
export default function CoachErrorsScreen() {
  const t = usePlanCopy();
  const home = useCoachOn();
  const training = useTraining('errors', null, '/coach');
  const errors = useCoachErrors();
  const items = errors.data?.items ?? [];
  return (
    <Screen
      edges={['top', 'bottom']}
      header={<ScreenHeader title={t.allErrors} onBack={() => router.back()} />}
      footer={
        items.length > 0 && home?.plan && training?.title ? (
          <Button
            label={training.title}
            variant={training.door.kind === 'locked' ? 'gold' : 'primary'}
            size="lg"
            onPress={training.open}
          />
        ) : null
      }
    >
      {errors.isLoading ? (
        <LoadingState />
      ) : !errors.data ? (
        <ErrorState offline={errors.isPaused} onRetry={() => void errors.refetch()} />
      ) : items.length === 0 ? (
        <EmptyState title={t.errorsEmpty} />
      ) : (
        STATES.map((state) => {
          const list = items.filter((i) => i.state === state);
          return list.length === 0 ? null : (
            <View key={state} style={styles.section}>
              <Text variant="heading" color="textStrong" accessibilityRole="header">
                {t.states[state]}
              </Text>
              {list.map((e) => (
                <ErrorRow key={e.key} error={e} />
              ))}
            </View>
          );
        })
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({ section: { marginBottom: spacing.lg } });
