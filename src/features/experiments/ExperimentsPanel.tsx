import { useMutation } from '@tanstack/react-query';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button, Card, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';

import { EXPERIMENTS, type ExperimentFlag, type ExperimentVariant } from './config';
import { resetExperiments } from './enter';
import { forceAllowed, setForced, useForced } from './force';

const TESTS: { flag: ExperimentFlag; label: string }[] = [
  { flag: EXPERIMENTS.streakPush, label: 'Avisos en la pantalla de racha' },
  { flag: EXPERIMENTS.noEnergyPlus, label: 'Plus sin energía' },
  { flag: EXPERIMENTS.nextReward, label: 'Próximo premio' },
  { flag: EXPERIMENTS.newPushes, label: 'Avisos nuevos' },
  { flag: EXPERIMENTS.signupPermission, label: 'Permiso al registro' },
  { flag: EXPERIMENTS.lastMoment, label: 'Último momento (con Avisos nuevos en B)' },
];
const OPTIONS: { label: string; variant: ExperimentVariant | null }[] = [
  { label: 'Normal', variant: null },
  { label: 'A', variant: 'control' },
  { label: 'B', variant: 'test' },
];

/** Herramienta interna (sin traducir): elegir A o B en cada prueba. No existe en producción. */
export function ExperimentsPanel() {
  const styles = useStyles();
  const forced = useForced();
  const userId = useAuth().session?.user.id;
  const reset = useMutation({ mutationFn: () => resetExperiments(userId) });
  if (!forceAllowed()) return null;
  return (
    <Card style={styles.panel}>
      <Text variant="caption" color="textMuted">
        Solo en development y preview. Lo que elijas aquí no se registra en PostHog.
      </Text>
      {TESTS.map(({ flag, label }) => (
        <View key={flag} style={styles.test}>
          <Text variant="bodyStrong">{label}</Text>
          <View style={styles.options}>
            {OPTIONS.map((o) => {
              const selected = (forced?.[flag] ?? null) === o.variant;
              return (
                <Pressable
                  key={o.label}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  accessibilityLabel={`${label}: ${o.label}`}
                  onPress={() => void setForced(flag, o.variant)}
                  style={[styles.option, selected && styles.selected]}
                >
                  <Text variant="bodyStrong" color={selected ? 'textStrong' : 'textMuted'}>
                    {o.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
      <Button
        label={reset.isSuccess ? 'Pruebas reiniciadas' : 'Reiniciar pruebas'}
        variant="secondary"
        loading={reset.isPending}
        onPress={() => reset.mutate()}
      />
    </Card>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    panel: { gap: spacing.md },
    test: { gap: spacing.xs },
    options: { flexDirection: 'row', gap: spacing.xs },
    option: {
      flex: 1,
      minHeight: 44,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radii.md,
      borderWidth: 1,
      borderColor: colors.border,
    },
    selected: { borderColor: colors.primaryBright, backgroundColor: colors.surfaceHighlight },
  }),
);
