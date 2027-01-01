import { useIsFocused } from 'expo-router';
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { Easing, withTiming } from 'react-native-reanimated';

/** ¿Se está mirando la pantalla? No lo está con otra encima, con la hoja de pago o con la app de fondo. */
export function useOnScreen(): boolean {
  const focused = useIsFocused();
  const [active, setActive] = useState(AppState.currentState !== 'background');
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => setActive(s === 'active'));
    return () => sub.remove();
  }, []);
  return focused && active;
}

/** La figura aparece creciendo, con un rebote corto. */
export const figureIn = () => {
  'worklet';
  return {
    initialValues: { opacity: 0.2, transform: [{ scale: 0.72 }] },
    animations: {
      opacity: withTiming(1, { duration: 200 }),
      transform: [
        { scale: withTiming(1, { duration: 500, easing: Easing.bezier(0.2, 1.5, 0.4, 1) }) },
      ],
    },
  };
};
