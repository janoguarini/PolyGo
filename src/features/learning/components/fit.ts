import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';
import type { ViewInstance } from 'react-native';

/** Cuánto se achica el ejercicio para entrar sin desplazarse: normal, compacto o mínimo. */
export type Fit = 0 | 1 | 2;

/** Lo da SessionPlayer. Fuera de una sesión (nivelación), normal. */
export const FitContext = createContext<Fit>(0);
export const useFit = () => useContext(FitContext);

const height = (ref: RefObject<ViewInstance | null>) =>
  ref.current?.getBoundingClientRect?.().height ?? 0;

/**
 * Empieza en normal con cada `key` y achica mientras el contenido no entre en lo que se ve. Se mide y se
 * corrige antes de pintar (useLayoutEffect), así no salta; y sólo achica, así no va y viene. Si en el mínimo
 * tampoco entra, se desplaza.
 */
export function useFitLevel(key: string, enabled: boolean) {
  const viewport = useRef<ViewInstance>(null);
  const content = useRef<ViewInstance>(null);
  const [state, setState] = useState<{ key: string; fit: Fit }>({ key, fit: 0 });
  const fit = state.key === key ? state.fit : 0;
  const measure = () => {
    const room = height(viewport);
    if (!enabled || fit === 2 || room === 0 || height(content) <= room + 0.5) return;
    setState((now) =>
      (now.key === key ? now.fit : 0) === fit ? { key, fit: (fit + 1) as Fit } : now,
    );
  };
  useLayoutEffect(measure);
  return { fit, viewport, content, measure };
}
