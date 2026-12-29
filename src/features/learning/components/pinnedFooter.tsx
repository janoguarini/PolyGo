import {
  createContext,
  useContext,
  useLayoutEffect,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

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

/** Lo da el Coach. null (lecciones y repaso) = el pie va dentro del ejercicio, como siempre. */
export const PinnedFooterContext = createContext<FooterSlot | null>(null);

/** Manda el pie al lugar fijo; devuelve false si no hay. */
export function usePinnedFooter(footer: ReactNode): boolean {
  const slot = useContext(PinnedFooterContext);
  useLayoutEffect(() => slot?.set(footer), [slot, footer]);
  useLayoutEffect(() => () => slot?.set(null), [slot]);
  return slot !== null;
}

/** El lugar fijo: se actualiza solo, sin volver a dibujar el ejercicio. */
export function PinnedFooter({
  slot,
  wrap,
}: {
  slot: FooterSlot;
  wrap: (node: ReactNode) => ReactNode;
}) {
  const node = useSyncExternalStore(slot.subscribe, slot.get, slot.get);
  return node ? wrap(node) : null;
}
