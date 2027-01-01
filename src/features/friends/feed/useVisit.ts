import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import {
  Dimensions,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

/** Cuánto de la sección tiene que asomar para decir que se vio: el título y la primera fila. */
const PEEK = 90;
/** La cabecera del sistema y las pestañas, hasta que el primer desplazamiento dé el alto real. */
const CHROME = 150;
/** Tocar la pestaña sube la lista al principio: se mira después de eso. */
const SETTLE_MS = 600;

/**
 * Una visita a la pestaña: `visit` cambia al salir (lo que dura «hasta salir» se monta con esa clave) y
 * `seen` se prende cuando la sección de abajo de todo entra de verdad en la pantalla.
 */
export function useTabVisit() {
  const [visit, setVisit] = useState(0);
  const [seen, setSeen] = useState(false);
  const top = useRef<number | null>(null);
  const bottom = useRef(Dimensions.get('window').height - CHROME);
  const ready = useRef(false);

  const check = useCallback(() => {
    if (ready.current && top.current !== null && bottom.current >= top.current + PEEK)
      setSeen(true);
  }, []);

  useFocusEffect(
    useCallback(() => {
      const timer = setTimeout(() => {
        ready.current = true;
        check();
      }, SETTLE_MS);
      return () => {
        clearTimeout(timer);
        ready.current = false;
        setSeen(false);
        setVisit((v) => v + 1);
      };
    }, [check]),
  );

  const onScroll = useCallback(
    ({ nativeEvent: e }: NativeSyntheticEvent<NativeScrollEvent>) => {
      bottom.current = e.contentOffset.y + e.layoutMeasurement.height;
      check();
    },
    [check],
  );
  const onSection = useCallback(
    (e: LayoutChangeEvent) => {
      top.current = e.nativeEvent.layout.y;
      check();
    },
    [check],
  );
  return { visit, seen, onScroll, onSection };
}
