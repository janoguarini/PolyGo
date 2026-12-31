import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { Swords, Zap } from 'lucide-react-native';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { ENERGY } from '@shared/energy';

import { Button, LoadingState, Screen, Text, colors, spacing, useTheme } from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { EXPERIMENTS, useExperiment, useForced } from '@/features/experiments';
import { useLocale, useStrings } from '@/i18n';
import { plusStrings } from '@/i18n/screens/plus';
import { plusTrialStrings } from '@/i18n/screens/plusTrial';
import { track } from '@/lib/analytics';

import { plusHref } from '../plusLink';
import { plusOfferQuery, storeSupported } from '../purchases';
import { energyStrings, energyWait } from '../strings';
import { useUnconfirmed, type EnergyNow } from '../unconfirmed';
import { AdEnergyButton } from './AdEnergyButton';
import { EnergyPanel } from './Energy';
import { saveDeadline } from '../saveDeadline';
import { GoldButton } from './GoldButton';

/** Lo que se espera el precio de la tienda; después, la pantalla de siempre. */
const PRICE_WAIT_MS = 1000;
/** Sólo al forzar B en development o preview, donde Google Play puede no dar precios. */
const SAMPLE_PRICE = 'US$ 29,99';

/**
 * En lugar del reproductor (lección o Práctica libre) cuando no queda energía. No es un muro:
 * propone lo que sigue siendo gratis (Ranked) y deja la recarga y Plus como opciones, sin insistir.
 *
 * Prueba «plus-sin-energia», grupo B: Plus (con los días gratis o el precio del anual), el video y Ranked fijos abajo.
 */
export function NoEnergyState({
  view,
  source,
}: {
  view: EnergyNow;
  source: 'lesson' | 'practice' | 'skip_level';
}) {
  useTheme();
  const t = useStrings(energyStrings);
  const tp = useStrings(plusStrings);
  const tt = useStrings(plusTrialStrings);
  const userId = useAuth().session?.user.id ?? 'anonymous';
  const locale = useLocale();
  // Una lección terminada que quedó sin guardar por esto: la próxima energía es para ella.
  const unsaved = useUnconfirmed((all) =>
    all.find((e) => e.userId === userId && e.state === 'no_energy'),
  );
  const offer = useQuery(plusOfferQuery(userId));
  const price =
    offer.data?.status === 'available' ? (offer.data.offer.monthly?.priceString ?? null) : null;
  // Lo que ofrece /plus, que abre con el anual elegido: sus días gratis o su precio.
  const annual = offer.data?.status === 'available' ? offer.data.offer.annual : null;
  const offered = annual?.trialDays
    ? tt.freeDays(annual.trialDays)
    : annual
      ? tp.perYear(annual.priceString)
      : price !== null
        ? tp.perMonth(price)
        : `${tp.perYear(SAMPLE_PRICE)} · precio de prueba`;
  const forcedAll = useForced();
  const waiting = forcedAll === null || (storeSupported() && offer.isPending);
  const isForced = Boolean(forcedAll?.[EXPERIMENTS.noEnergyPlus]);
  const ready = price !== null || isForced;
  const eligible = view.plus ? false : ready ? true : waiting ? null : false;
  const { variant, forced, settled } = useExperiment(
    EXPERIMENTS.noEnergyPlus,
    eligible,
    PRICE_WAIT_MS,
  );

  useEffect(() => {
    if (settled) track('energy_empty_shown', { source });
  }, [settled, source]);

  if (!settled) return <LoadingState />;

  const wait = view.msToNext === null ? null : energyWait(view.msToNext);
  const recharge = wait ? t.outWait(wait) : t.outRecharging;
  const hero = (
    <View style={styles.hero}>
      <Zap color={colors.textSubtle} size={52} />
      <Text variant="title" align="center" accessibilityRole="header">
        {t.outTitle}
      </Text>
      <Text color="textMuted" align="center">
        {unsaved?.startedAt
          ? t.outUnsaved(saveDeadline(unsaved.startedAt, locale))
          : `${recharge} ${t.outMeanwhile}`}
      </Text>
    </View>
  );
  const ranked = (
    <Button
      label={t.playRanked}
      size="lg"
      variant={variant === 'test' ? 'secondary' : undefined}
      icon={<Swords color={variant === 'test' ? colors.text : colors.onPrimary} size={18} />}
      onPress={() => router.dismissTo('/ranked')}
    />
  );
  const back = <Button label={t.backToPath} variant="ghost" onPress={() => router.back()} />;

  if (variant === 'test' && (price !== null || forced)) {
    return (
      <Screen
        edges={['top', 'bottom']}
        footer={
          <View style={styles.actions}>
            <GoldButton
              label={t.plusNow}
              sublabel={offered}
              onPress={() => router.push(plusHref('no_energy', 'energy'))}
            />
            <AdEnergyButton view={view} />
            {ranked}
          </View>
        }
      >
        {hero}
        {back}
      </Screen>
    );
  }

  return (
    <Screen edges={['top', 'bottom']}>
      {hero}
      <EnergyPanel compact source="no_energy" />
      <View style={styles.actions}>
        {ranked}
        {back}
      </View>
      <Text variant="caption" align="center">
        {t.outFooter(ENERGY.lessonCost)}
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: spacing.md, paddingTop: spacing.xxl },
  actions: { gap: spacing.sm },
});
