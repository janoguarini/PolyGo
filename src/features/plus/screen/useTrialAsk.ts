import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { openPushAsk, releasePushAsk } from '@/features/push/openAsk';
import { acceptPushOffer } from '@/features/reminders/acceptPush';
import { trialReminder } from '@/features/reminders/hooks';
import { scheduleTrialNotice } from '@/features/reminders/notifications';
import { useLocale } from '@/i18n';

import { getActiveTrial } from '../purchases';
import type { ActiveTrial } from '../trial';
import { trialKey } from '../useTrial';

/** La hoja no puede salir mientras el festejo todavía se está cerrando (iPhone). */
const SETTLE_MS = 450;
/** Si la tienda no contesta qué prueba empezó, no se deja a la persona esperando. */
const STORE_MS = 2500;
/** El aviso, si todavía hay tiempo de mandarlo. */
const pendingNotice = (trial: ActiveTrial | null, locale: string) => {
  const planned = trialReminder(trial, locale);
  return planned && planned.date.getTime() > Date.now() ? planned : null;
};
const after = (ms: number) => new Promise<null>((done) => setTimeout(() => done(null), ms));

/**
 * «¿Te avisamos 2 días antes del cobro?», al cerrar el festejo de los días gratis: sólo si falta el permiso,
 * el teléfono deja pedirlo y hay algo que avisar. `onDone`: seguir como siempre.
 */
export function useTrialAsk(userId: string, onDone: () => void) {
  const qc = useQueryClient();
  const locale = useLocale();
  const [trial, setTrial] = useState<ActiveTrial | null>(null);
  const [sample, setSample] = useState(false);
  const close = () => {
    if (trial) releasePushAsk();
    setTrial(null);
    setSample(false);
    onDone();
  };
  return {
    visible: trial !== null || sample,
    /** `simulated`: del panel interno; se ve y no pide ni guarda nada. */
    offer: async (simulated: boolean) => {
      if (simulated) {
        await after(SETTLE_MS);
        setSample(true);
        return;
      }
      const [started] = await Promise.all([
        Promise.race([getActiveTrial().catch(() => null), after(STORE_MS)]),
        after(SETTLE_MS),
      ]);
      // Con esto, los avisos de siempre ya cuentan con el de la prueba.
      if (started) qc.setQueryData(trialKey(userId), started);
      if (!started || !pendingNotice(started, locale)) return onDone();
      if (!(await openPushAsk('trial', userId, () => false))) return onDone();
      setTrial(started);
    },
    accept: () => {
      if (sample) return close();
      const planned = pendingNotice(trial, locale);
      void acceptPushOffer('trial').then((result) => {
        if (result === 'granted' && planned) void scheduleTrialNotice(planned).catch(() => {});
        close();
      });
    },
    later: close,
  };
}
