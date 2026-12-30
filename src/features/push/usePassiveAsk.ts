import { useEffect, useState } from 'react';

import { mayAskForPush, recordPushAsk, type PushAskSource } from './ask';

/**
 * Un ofrecimiento dentro de otra pantalla (la tarjeta de Amigos, el botón de la racha). `active`: tiene
 * sentido mostrarlo. Devuelve true si además hoy corresponde, y lo deja anotado.
 */
export function usePassiveAsk(
  source: Extract<PushAskSource, 'friends' | 'reminder'>,
  active: boolean,
): boolean {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    void mayAskForPush(source).then((yes) => {
      if (cancelled || !yes) return;
      setOk(true);
      void recordPushAsk(source);
    });
    return () => {
      cancelled = true;
    };
  }, [source, active]);
  return active && ok;
}
