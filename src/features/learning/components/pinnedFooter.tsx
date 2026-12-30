import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react';

/** El pie («Comprobar») del ejercicio en pantalla, para dibujarlo fuera de lo que se desplaza. */
export interface FooterSlot {
  get: () => ReactNode;
  set: (node: ReactNode) => void;
  subscribe: (listener: () => void) => () => void;
}

export function createFooterSlot(): FooterSlot {
  let node: ReactNode = null;
  const listeners = new Set<() => void>();
  return {
    get: () => node,
    set: (next) => {
      if (next === node) return;
      node = next;
      listeners.forEach((l) => l());
    },
    subscribe: (l) => {
      listeners.add(l);
      return () => void listeners.delete(l);
    },
  };
}

/** Lo da SessionPlayer. null (nivelación) = el pie va dentro del ejercicio. */
export const PinnedFooterContext = createContext<FooterSlot | null>(null);

/** Manda el pie al lugar fijo; devuelve false si no hay. */
export function usePinnedFooter(footer: ReactNode): boolean {
  const slot = useContext(PinnedFooterContext);
  useLayoutEffect(() => slot?.set(footer), [slot, footer]);
  useLayoutEffect(() => () => slot?.set(null), [slot]);
  return slot !== null;
}

/**
 * El lugar fijo: se actualiza solo, sin volver a dibujar el ejercicio. Va después del ejercicio en la
 * pantalla: así el pie ya está cuando se pinta por primera vez. `onLaidOut`: cambió lo que ocupa.
 */
export function PinnedFooter({
  slot,
  wrap,
  onLaidOut,
}: {
  slot: FooterSlot;
  wrap: (node: ReactNode) => ReactNode;
  onLaidOut: () => void;
}) {
  const [node, setNode] = useState<ReactNode>(null);
  useLayoutEffect(() => {
    const update = () => setNode(slot.get());
    update();
    return slot.subscribe(update);
  }, [slot]);
  useLayoutEffect(onLaidOut);
  return node ? wrap(node) : null;
}
