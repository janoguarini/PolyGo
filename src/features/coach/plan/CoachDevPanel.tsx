import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button, Card, Text, spacing } from '@/design-system';
import { forceAllowed } from '@/features/experiments/force';
import { env } from '@/lib/env';
import { requireSupabase } from '@/lib/supabase';

import { plusHref } from '@/features/plus/plusLink';
import { PLUS_PREVIEWS, previewHref } from '@/features/plus/screen/previews';
import { setTrialSimulation } from '@/features/plus/simulateTrial';
import { xpKeys } from '@/features/xp/api';

import { ageMoments } from './moments';
import { setSimulation, type Simulation } from './simulate';

const DAY = { doneToday: false, free: 0, plus: true } as const;
/** Los 12 casos de la muestra, con el mismo orden y nombre. */
export const CASES: { label: string; sim: Simulation }[] = [
  { label: '24 errores', sim: { ...DAY, day: 1, free: 2, plus: false, errors: 24, intro: true } },
  {
    label: 'Día 2: empieza por la que se te escapó',
    sim: { ...DAY, day: 2, free: 1, plus: false, slipped: true },
  },
  { label: 'Día 3: ver si se quedó', sim: { ...DAY, day: 3 } },
  {
    label: 'Recién llega, con 1 error: 6 preguntas',
    sim: { ...DAY, day: 1, free: 2, plus: false, errors: 1, ask: true },
  },
  {
    label: 'Solo palabras sueltas',
    sim: { ...DAY, day: 1, free: 2, plus: false, errors: 4, words: true, intro: true },
  },
  {
    label: 'Sin ningún error: palabras nuevas',
    sim: { ...DAY, day: 2, free: 1, plus: false, errors: 0 },
  },
  { label: 'Se terminaron los días gratis', sim: { ...DAY, day: 3, plus: false } },
  { label: 'Vuelve con 10 errores nuevos', sim: { ...DAY, day: 3, errors: 27, news: true } },
  {
    label: '10 errores nuevos, sin días gratis',
    sim: { ...DAY, day: 3, plus: false, errors: 27, news: true },
  },
  { label: 'Día hecho, con Plus', sim: { ...DAY, day: 2, doneToday: true, advanced: true } },
  { label: 'Día 7: el cofre', sim: { ...DAY, day: 7 } },
  {
    label: 'Nombres largos, en francés (pon la app en francés)',
    sim: { ...DAY, day: 1, free: 2, plus: false, intro: true, long: true },
  },
];
const SIMULATIONS: { label: string; sim: Simulation }[] = [
  ...CASES.map(({ label, sim }, i) => ({ label: `${i + 1}. ${label}`, sim })),
  ...[4, 5, 6].map((day) => ({ label: `Día ${day} · Plus`, sim: { ...DAY, day } })),
  { label: 'Día 2, hecho hoy el 1', sim: { day: 2, doneToday: true, free: 1, plus: false } },
  { label: 'Cofre sin abrir (el 8)', sim: { ...DAY, day: 1, chest: 8 } },
  { label: 'Día 1 · 0 gratis', sim: { ...DAY, day: 1, plus: false } },
];
export const PREVIEWS = [
  ['found', '4. Después de las preguntas: falló 2'],
  ['found_few', '4. Después de las preguntas: falló 1'],
  ['found_win', '4. Después de las preguntas: 6 de 6'],
  ['found_new', '4. 6 de 6 y ningún error'],
  ['round', 'Ronda de 30 segundos'],
  ['improved', 'Final: con mejora'],
  ['none', 'Final: sin mejora'],
  ['mastered', 'Final: Superado'],
  ['escaped', 'Final: se le escapó'],
  ['offer', 'Final: segundo día gratis, con oferta'],
  ['clean', 'Final: preguntas sin fallos'],
  ['chest_1', 'Cofre 1: marco Semana 1'],
  ['chest_4', 'Cofre 4: fondo Amanecer'],
  ['chest_8', 'Cofre 8: personaje Entrenador'],
  ['chest_12', 'Cofre 12: fondo Puerto'],
  ['chest_16', 'Cofre 16: marco Ola'],
  ['chest_20', 'Cofre 20: personaje Astronauta'],
  ['chest_24', 'Cofre 24: fondo Luna'],
  ['chest_2', 'Cofre 2: solo 50 Polys'],
  ['chest_28', 'Cofre 28: 150 Polys'],
  ['chest_unknown', 'Cofre con un premio que esta versión no conoce'],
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
      // Sólo lo que cambia con el día: volver a pedir toda la app lo hacía lento.
      await Promise.all([
        qc.invalidateQueries({ queryKey: ['learning'] }),
        data.session && qc.invalidateQueries({ queryKey: xpKeys.state(data.session.user.id) }),
      ]);
    },
  });
  if (!forceAllowed()) return null;
  const show = (sim: Simulation | null, label?: string) => {
    setSimulation(sim, label);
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
          <Button
            key={s.label}
            label={s.label}
            variant="secondary"
            onPress={() => show(s.sim, s.label)}
          />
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
        <Text variant="heading">Pantalla de Plus</Text>
        {PLUS_PREVIEWS.flatMap((make, i) =>
          (['available', 'unavailable'] as const).map((trial) => (
            <Button
              key={`${i}-${trial}`}
              label={`${i + 1}. ${make().label} · ${trial === 'available' ? 'con' : 'sin'} días gratis`}
              variant="secondary"
              onPress={() => router.push(previewHref(i, trial))}
            />
          )),
        )}
        <Text variant="heading">Coach</Text>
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
