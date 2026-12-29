import { Button, Text } from '@/design-system';
import { useTrialOfferDays } from '@/features/plus/useTrial';
import { useStrings } from '@/i18n';
import { plusTrialStrings } from '@/i18n/screens/plusTrial';

import { trackCoach, useSeen } from './events';

/**
 * Al final del segundo día gratis, debajo de lo que mejoró. «Gratis» sólo si la tienda confirmó que a esta
 * persona le corresponde la prueba.
 */
export function PlusOffer({ onPlus, onLater }: { onPlus: () => void; onLater: () => void }) {
  const t = useStrings(plusTrialStrings);
  const days = useTrialOfferDays();
  const trial = Boolean(days);
  useSeen('plus_offer_shown', days === undefined ? null : { place: 'day_two', trial });
  return (
    <>
      {trial ? null : (
        <Text variant="bodyStrong" color="textStrong" align="center">
          {t.offerPlus}
        </Text>
      )}
      <Button
        label={trial ? t.offerTrial : t.seePlus}
        variant="gold"
        size="lg"
        onPress={() => {
          trackCoach('plus_offer_tapped', { place: 'day_two', trial });
          onPlus();
        }}
      />
      <Button label={t.notNow} variant="ghost" onPress={onLater} />
    </>
  );
}
