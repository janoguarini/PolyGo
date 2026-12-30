import { useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuth } from '@/features/auth/AuthProvider';
import { localDateString } from '@/features/learning/api';

import { useCoachOn } from './api';
import {
  cardHidden,
  closeCard,
  learnCardReady,
  loadCard,
  saveCard,
  type CardClosed,
} from './moments';
import { daysBetween } from './result';
import { simulating } from './simulate';

const cardKey = (userId: string | undefined) => ['coach', 'learn-card', userId] as const;

function useCardClosed() {
  const userId = useAuth().session?.user.id;
  const { data } = useQuery({
    queryKey: cardKey(userId),
    queryFn: () => loadCard(userId!),
    enabled: Boolean(userId),
    staleTime: Infinity,
    // Se lee del teléfono: también sin conexión.
    networkMode: 'always',
  });
  return { userId, closed: data };
}

/**
 * La tarjeta de Aprender. `close` devuelve si con esta vez queda en pausa; `check`, si hoy se comprueba
 * algo que le salió otro día.
 */
export function useLearnCard(lessonsDone: number) {
  const qc = useQueryClient();
  const home = useCoachOn();
  const { userId, closed } = useCardClosed();
  const visible = Boolean(
    home && closed && learnCardReady(home, lessonsDone) && !cardHidden(closed, localDateString()),
  );
  const close = () => {
    const next = closeCard(closed!, localDateString());
    qc.setQueryData<CardClosed>(cardKey(userId), next);
    // Con un estado simulado se cierra en pantalla y no se guarda nada.
    if (userId && !simulating()) void saveCard(userId, next);
    return next.paused;
  };
  const checkOn = home?.check_on;
  const check = checkOn ? (daysBetween(checkOn, localDateString()) === 1 ? 'ayer' : 'antes') : null;
  return { visible, close, check };
}

/** Punto en la pestaña Coach: sus errores sin presentar, o cerró la tarjeta y el día sigue sin hacer. */
export function useCoachDot(): boolean {
  const home = useCoachOn();
  const { closed } = useCardClosed();
  if (home?.news || home?.plan?.intro) return true;
  return Boolean(home?.today.status === 'ready' && closed && cardHidden(closed, localDateString()));
}
