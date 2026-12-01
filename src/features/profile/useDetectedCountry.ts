import { getLocales } from 'expo-localization';
import { useEffect, useRef } from 'react';

import { detectCountry } from '@shared/countries';

import { storeCountry } from '@/features/plus/purchases';

import { useMyProfile, useUpdateProfile } from './hooks';

/** Región del teléfono (Ajustes → General → Idioma y región). Vacío si no se puede leer. */
function deviceRegions(): (string | null)[] {
  try {
    return getLocales().map((l) => l.regionCode);
  } catch {
    return [];
  }
}

/**
 * País del jugador, detectado (no se elige a mano): el de la cuenta de la tienda y, si no se puede
 * saber, la región del teléfono. Se revisa una vez por sesión y se guarda si cambió (también pisa
 * un país elegido a mano antes). Se muestra por defecto (user_settings.show_region = true); el
 * jugador sólo puede ocultarlo en Configuración.
 */
export function useDetectedCountry() {
  const me = useMyProfile();
  const update = useUpdateProfile();
  const checked = useRef(false);
  const loaded = Boolean(me.data);
  const region = me.data?.profile.region ?? null;
  const mutate = update.mutate;

  useEffect(() => {
    if (!loaded || checked.current) return;
    checked.current = true;
    void (async () => {
      const code = detectCountry(await storeCountry(), deviceRegions());
      if (code && code !== region) mutate({ region: code });
    })();
    // Sólo al cargar el perfil por primera vez en la sesión.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);
}
