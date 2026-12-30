import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { MIN_TOUCH, Text, colors, spacing, themedStyles } from '@/design-system';
import { forceAllowed } from '@/features/experiments/force';
import { setTrialSimulation } from '@/features/plus/simulateTrial';

import { setSimulation, useSimulationLabel } from './simulate';

/**
 * Con un caso simulado puesto lo dice arriba: si no, «Empezar» no abre nada y parece un error. Sólo existe
 * en development y preview (sin traducir). Lo de abajo no se vuelve a montar al sacarlo.
 */
export function SimulationFrame({ children }: { children: ReactNode }) {
  if (!forceAllowed()) return children;
  return (
    <View style={fill}>
      <Strip />
      {/* Mide sus propios márgenes: con la franja puesta, el de arriba ya está cubierto. */}
      <SafeAreaProvider style={fill}>{children}</SafeAreaProvider>
    </View>
  );
}

function Strip() {
  const styles = useStyles();
  const { top } = useSafeAreaInsets();
  const label = useSimulationLabel();
  if (label === null) return null;
  const number = /^\d+(?=\. )/.exec(label)?.[0];
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        setSimulation(null);
        setTrialSimulation(null);
      }}
      style={[styles.strip, { paddingTop: top }]}
    >
      <View style={styles.text}>
        <Text variant="caption" color="background" align="center">
          {`Caso de prueba${number ? ` ${number}` : `: ${label}`}. Tocá para volver a tus datos`}
        </Text>
      </View>
    </Pressable>
  );
}

const { fill } = StyleSheet.create({ fill: { flex: 1 } });
const useStyles = themedStyles(() =>
  StyleSheet.create({
    strip: { backgroundColor: colors.gold },
    text: { minHeight: MIN_TOUCH, justifyContent: 'center', paddingHorizontal: spacing.lg },
  }),
);
