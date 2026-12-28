import { useIsFocused } from 'expo-router';
import { useEffect, useRef } from 'react';

import { simulatingTrial } from '@/features/plus/simulateTrial';
import { track, type AnalyticsEvent } from '@/lib/analytics';

import { simulating } from './simulate';

type Props = Parameters<typeof track>[1];

/** Un estado simulado del panel interno nunca manda eventos. */
export function trackCoach(event: AnalyticsEvent, props?: Props) {
  if (!simulating() && !simulatingTrial()) track(event, props);
}

/** Una vez por aparición real: con la pantalla a la vista, y otra vez sólo si vuelve. null = no se ve. */
export function useSeen(event: AnalyticsEvent, props: Props | null) {
  const focused = useIsFocused();
  const sent = useRef(false);
  const latest = useRef(props);
  const visible = focused && props !== null;
  useEffect(() => {
    latest.current = props;
  });
  useEffect(() => {
    if (!focused) sent.current = false;
    if (!visible || sent.current) return;
    sent.current = true;
    trackCoach(event, latest.current ?? undefined);
  }, [focused, visible, event]);
}
