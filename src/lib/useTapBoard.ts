import { type ComponentRef, useCallback, useRef, useState } from 'react';
import type { AccessibilityActionEvent, GestureResponderEvent, View } from 'react-native';

type ViewNode = ComponentRef<typeof View>;

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Margen alrededor de cada casilla: un toque en el hueco entre dos cuenta para la más cercana. */
const GAP_SLOP = 6;
/** Más que esto entre apoyar y levantar el dedo es un arrastre (o un scroll), no un toque. */
const MOVE_SLOP = 14;

/**
 * Tablero de toques rápidos (unir palabras en lecciones y en Ranked).
 *
 * Con un Pressable por casilla, React Native atiende un solo dedo a la vez: si se toca una palabra
 * mientras el otro dedo todavía no se levantó de la anterior, el segundo toque se pierde. Acá el
 * tablero recibe los toques crudos de cada dedo (`onTouchStart`/`onTouchEnd` llegan uno por dedo,
 * aunque haya otro apoyado), ubica la casilla por coordenadas y nunca se traga uno.
 *
 * - `fireOn: 'down'`: responde al apoyar el dedo (Ranked: cada milisegundo cuenta).
 * - `fireOn: 'up'`: al levantarlo sin haberlo movido (lecciones, que pueden estar dentro de un
 *   scroll: si la pantalla se desplaza, el toque se cancela).
 *
 * Las casillas no reciben toques (el tablero es `box-only`); lectores de pantalla: cada casilla
 * expone la acción «activate» (`cellA11y`).
 */
export function useTapBoard<K extends string | number>(
  onTap: (key: K) => void,
  { fireOn = 'down' as 'down' | 'up' } = {},
) {
  const board = useRef<ViewNode | null>(null);
  const nodes = useRef(new Map<K, ViewNode>());
  const rects = useRef(new Map<K, Rect>());
  const refCallbacks = useRef(new Map<K, (node: ViewNode | null) => void>());
  const touches = useRef(new Map<string, { key: K; x: number; y: number }>());
  const [pressed, setPressed] = useState<K | null>(null);

  const measure = useCallback((key: K) => {
    const node = nodes.current.get(key);
    const parent = board.current;
    if (!node || !parent) return;
    node.measureLayout(
      parent,
      (x, y, w, h) => rects.current.set(key, { x, y, w, h }),
      () => undefined,
    );
  }, []);

  const measureAll = useCallback(() => {
    for (const key of nodes.current.keys()) measure(key);
  }, [measure]);

  const hit = (x: number, y: number): K | null => {
    let best: K | null = null;
    let bestDistance = Infinity;
    for (const [key, r] of rects.current) {
      const dx = Math.max(r.x - x, 0, x - (r.x + r.w));
      const dy = Math.max(r.y - y, 0, y - (r.y + r.h));
      const distance = Math.hypot(dx, dy);
      if (distance <= GAP_SLOP && distance < bestDistance) {
        best = key;
        bestDistance = distance;
      }
    }
    return best;
  };

  const onTouchStart = (e: GestureResponderEvent) => {
    for (const t of e.nativeEvent.changedTouches) {
      const key = hit(t.locationX, t.locationY);
      if (key === null) continue;
      if (fireOn === 'down') onTap(key);
      else {
        touches.current.set(String(t.identifier), { key, x: t.pageX, y: t.pageY });
        setPressed(key);
      }
    }
  };

  const onTouchEnd = (e: GestureResponderEvent) => {
    if (fireOn === 'down') return;
    for (const t of e.nativeEvent.changedTouches) {
      const start = touches.current.get(String(t.identifier));
      touches.current.delete(String(t.identifier));
      if (!start) continue;
      const still = Math.hypot(t.pageX - start.x, t.pageY - start.y) <= MOVE_SLOP;
      if (still && hit(t.locationX, t.locationY) === start.key) onTap(start.key);
    }
    if (touches.current.size === 0) setPressed(null);
  };

  const onTouchCancel = () => {
    touches.current.clear();
    setPressed(null);
  };

  /** Props del contenedor del tablero. */
  const boardProps = {
    ref: board,
    pointerEvents: 'box-only' as const,
    onLayout: measureAll,
    onTouchStart,
    onTouchEnd,
    onTouchCancel,
  };

  /** Ref de cada casilla (estable por clave: no se vuelve a medir en cada render). */
  const cellRef = (key: K) => {
    let callback = refCallbacks.current.get(key);
    if (!callback) {
      callback = (node: ViewNode | null) => {
        if (node) nodes.current.set(key, node);
        else {
          nodes.current.delete(key);
          rects.current.delete(key);
        }
      };
      refCallbacks.current.set(key, callback);
    }
    return callback;
  };

  /** Props de accesibilidad y medida de cada casilla. */
  const cellProps = (key: K) => ({
    ref: cellRef(key),
    onLayout: () => measure(key),
    accessible: true,
    accessibilityActions: [{ name: 'activate' as const }],
    onAccessibilityAction: (event: AccessibilityActionEvent) => {
      if (event.nativeEvent.actionName === 'activate') onTap(key);
    },
  });

  return { boardProps, cellProps, pressed };
}

/** Lo que cada casilla recibe de `useTapBoard(...).cellProps(key)`. */
export type TapCellProps = ReturnType<ReturnType<typeof useTapBoard>['cellProps']>;
