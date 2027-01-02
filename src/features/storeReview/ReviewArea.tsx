import { useIsFocused } from 'expo-router';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { View, type GestureResponderEvent, type StyleProp, type ViewStyle } from 'react-native';

import { useAppActive } from '@/features/friends/social';

import { hasStore, useTriedEnough } from './activities';
import { askReview, type ReviewMoment } from './askReview';
import { watchLeaving } from './leaving';

export const REVIEW_DELAY_MS = 2000;
/** Más que esto es desplazar, no tocar. */
const TAP_MOVE = 10;

/**
 * Rodea unos resultados y pide la reseña 2 segundos después de que pasó algo bueno (`moment`), con la
 * pantalla quieta y a la vista. Desplazar empieza la espera de nuevo; tocar la cancela por esta vez, sin
 * gastar el intento. Con `moment` null no corresponde (todavía).
 */
export function ReviewArea({
  moment,
  style,
  children,
}: {
  moment: ReviewMoment | null;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  const [touching, setTouching] = useState(false);
  const [done, setDone] = useState(false);
  const cancelled = useRef(false);
  const leaving = useRef<ReturnType<typeof watchLeaving> | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);

  const cancel = useCallback(() => {
    cancelled.current = true;
    setDone(true);
  }, []);
  useEffect(() => {
    // También lo cancelan los botones de salir, que con el lector de pantalla no pasan por el toque.
    const watch = watchLeaving(cancel);
    leaving.current = watch;
    return () => {
      cancelled.current = true;
      watch.release();
    };
  }, [cancel]);

  const release = (e: GestureResponderEvent) => {
    const from = start.current;
    start.current = null;
    setTouching(false);
    const { pageX, pageY } = e.nativeEvent;
    if (from && Math.hypot(pageX - from.x, pageY - from.y) < TAP_MOVE) cancel();
  };

  return (
    <View
      testID="review-area"
      style={style}
      onTouchStart={(e) => {
        // Lo que se toca antes (cerrar el festejo) no cuenta.
        if (!moment) return;
        start.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY };
        setTouching(true);
      }}
      onTouchEnd={release}
      onTouchCancel={() => {
        start.current = null;
        setTouching(false);
      }}
    >
      {children}
      {moment && hasStore && !done && !touching ? (
        <ReviewTimer
          moment={moment}
          cancelled={() => cancelled.current}
          onAsk={() => {
            leaving.current?.asked();
            setDone(true);
          }}
          onDone={() => setDone(true)}
        />
      ) : null}
    </View>
  );
}

function ReviewTimer({
  moment,
  cancelled,
  onAsk,
  onDone,
}: {
  moment: ReviewMoment;
  cancelled: () => boolean;
  onAsk: () => void;
  onDone: () => void;
}) {
  const enough = useTriedEnough();
  const focused = useIsFocused();
  const active = useAppActive();
  const ready = enough && focused && active;
  const latest = useRef({ cancelled, onAsk, onDone });
  useEffect(() => {
    latest.current = { cancelled, onAsk, onDone };
  });

  useEffect(() => {
    if (!ready) return;
    let stopped = false;
    const id = setTimeout(() => {
      const { cancelled: gone, onAsk: asked, onDone: finished } = latest.current;
      void askReview(moment, () => stopped || gone(), asked).then(() => {
        if (!stopped) finished();
      });
    }, REVIEW_DELAY_MS);
    return () => {
      stopped = true;
      clearTimeout(id);
    };
  }, [ready, moment]);
  return null;
}
