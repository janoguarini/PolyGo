import { useState } from 'react';

import { Button } from '@/design-system';
import { useStrings } from '@/i18n';

import { adsController, adsEnabled, useAdsState } from './index';
import { adsStrings } from './strings';

/**
 * «Privacidad de anuncios»: abre el formulario de opciones de UMP. Sólo aparece cuando UMP indica
 * que hace falta ofrecerlo (p. ej. en el EEE) y el usuario puede recibir anuncios.
 */
export function AdsPrivacyOptionsButton() {
  const t = useStrings(adsStrings);
  const required = useAdsState(
    (s) => s.privacyOptionsRequired && s.eligibility === 'eligible' && s.status !== 'off',
  );
  const [busy, setBusy] = useState(false);
  if (!adsEnabled || !required) return null;
  return (
    <Button
      label={t.privacy}
      variant="secondary"
      loading={busy}
      accessibilityHint={t.privacyHint}
      onPress={() => {
        setBusy(true);
        void adsController.openPrivacyOptions().finally(() => setBusy(false));
      }}
    />
  );
}
