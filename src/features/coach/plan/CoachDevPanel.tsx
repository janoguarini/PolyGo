import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button, Card, Text, spacing } from '@/design-system';
import { forceAllowed } from '@/features/experiments/force';
import { env } from '@/lib/env';
import { requireSupabase } from '@/lib/supabase';

import { plusHref } from '@/features/plus/plusLink';
import { setTrialSimulation } from '@/features/plus/simulateTrial';

import { ageMoments } from './moments';
import { setSimulation, type Simulation } from './simulate';

const SIMULATIONS: { label: string; sim: Simulation }[] = [
  { label: 'Primera vez', sim: { day: 1, doneToday: false, free: 2, plus: false, intro: true } },
  ...Array.from({ length: 7 }, (_, i) => ({
    label: `Día ${i + 1}${i < 2 ? ` · ${2 - i} gratis` : ' · Plus'}`,
    sim: { day: i + 1, doneToday: false, free: (i < 2 ? 2 - i : 0) as 0 | 1 | 2, plus: i > 1 },
  })),
  { label: 'Día 2, hecho hoy el 1', sim: { day: 2, doneToday: true, free: 1, plus: false } },
  { label: 'Cofre sin abrir', sim: { day: 1, doneToday: false, free: 0, plus: true, chest: true } },
  { label: 'Día 3 · 0 gratis', sim: { day: 3, doneToday: false, free: 0, plus: false } },
  { label: 'Día 1 · 0 gratis', sim: { day: 1, doneToday: false, free: 0, plus: false } },
];
export const PREVIEWS = [
  ['round', 'Ronda de 30 segundos'],
  ['improved', 'Final: con mejora'],
  ['none', 'Final: sin mejora'],
  ['mastered', 'Final: Superado'],
  ['escaped', 'Final: se le escapó'],
  ['offer', 'Final: segundo día gratis, con oferta'],
  ['clean', 'Final: preguntas sin fallos'],
  ['chest', 'Cofre: Polys y marco'],
  ['chest_two', 'Cofre: segunda semana'],
  ['week', 'Informe de la semana'],
  ['week_empty', 'Informe, sin mejora'],
] as const;

/** Herramienta interna (sin traducir). Nada de esto toca datos reales ni manda eventos. */
export function CoachDevPanel() {
  const qc = useQueryClient();
  const nextDay = useMutation({
    mutationFn: async () => {
      const { data } = await requireSupabase().auth.getSession();
      const res = await fetch(`${env?.supabaseUrl}/dev/v1/next-day`, {
        method: 'POST',
        headers: { authorization: `Bearer ${data.session?.access_token}` },
      });
      if (!res.ok) throw new Error(String(res.status));
      // Lo que se recuerda en el teléfono también es un día más viejo.
      if (data.session) await ageMoments(data.session.user.id);
      await qc.invalidateQueries();
    },
  });
  if (!forceAllowed()) return null;
  const show = (sim: Simulation | null) => {
    setSimulation(sim);
    if (!sim) setTrialSimulation(null);
    router.navigate('/practice');
  };
  return (
    <Card style={styles.panel}>
      {process.env.EXPO_PUBLIC_DEV_BACKEND === '1' ? (
        <>
          <Button
            label={nextDay.isSuccess ? 'Listo: es otro día' : 'Pasar al día siguiente'}
            loading={nextDay.isPending}
            onPress={() => nextDay.mutate()}
          />
          {nextDay.isError ? <Text color="danger">No se pudo pasar de día.</Text> : null}
        </>
      ) : null}
      <Text variant="caption">
        Estados simulados de la pestaña. No tocan tus datos ni mandan eventos.
      </Text>
      <View style={styles.wrap}>
        <Button label="Datos reales" variant="secondary" onPress={() => show(null)} />
        {SIMULATIONS.map((s) => (
          <Button key={s.label} label={s.label} variant="secondary" onPress={() => show(s.sim)} />
        ))}
        <Button
          label="Prueba: disponible (7 días)"
          variant="secondary"
          onPress={() => {
            setTrialSimulation('available');
            router.push(plusHref('coach_day_two'));
          }}
        />
        <Button
          label="Prueba: no disponible"
          variant="secondary"
          onPress={() => {
            setTrialSimulation('unavailable');
            router.push(plusHref('coach_day_two'));
          }}
        />
        <Button
          label="Prueba: por cobrar (2 días)"
          variant="secondary"
          onPress={() => router.push({ pathname: '/trial-reminder', params: { sim: '1' } })}
        />
        {PREVIEWS.map(([state, label]) => (
          <Button
            key={state}
            label={label}
            variant="secondary"
            onPress={() => router.push({ pathname: '/coach-preview', params: { state } })}
          />
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  panel: { gap: spacing.md },
  wrap: { gap: spacing.sm },
});
