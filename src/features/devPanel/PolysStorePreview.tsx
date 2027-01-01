import { useState } from 'react';

import { PolysStore, type StorePort } from '@/features/polys/store/PolysStore';
import { resolveGoal, type GoalRequest } from '@/features/polys/store/goal';
import { PACKS_WITHOUT_PRICES } from '@/features/polys/store/packs';

export type PolysCase = 'plain' | 'item' | 'streak' | 'offline' | 'pending';
export const POLYS_CASES: [PolysCase, string][] = [
  ['plain', 'Sin meta'],
  ['item', 'Falta para el Pirata'],
  ['streak', 'Racha perdida de 12 días'],
  ['offline', 'Tienda sin conexión'],
  ['pending', 'Compra pendiente'],
];

const BALANCE = 140;
const MINE = {
  avatarId: 'avatar_01',
  photoUrl: null,
  frameId: null,
  backgroundId: null,
  rating: null,
};
const REQUESTS: Partial<Record<PolysCase, GoalRequest>> = {
  item: { item: 'skin-pirate' },
  streak: { goal: 'streak' },
};
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

interface Purse {
  balance: number;
  owned: ReadonlySet<string>;
  repaired: boolean;
}
const START: Purse = { balance: BALANCE, owned: new Set(), repaired: false };

/** La tienda y el servidor de mentira: una billetera en memoria. */
function simulatedPort(name: PolysCase, show: (purse: Purse) => void): StorePort {
  let purse = START;
  const update = (next: Partial<Purse>) => {
    purse = { ...purse, ...next };
    show(purse);
    return purse.balance;
  };
  return {
    load: async () => {
      await wait(600);
      if (name === 'offline') {
        return { status: 'error', reason: 'network', packs: [...PACKS_WITHOUT_PRICES] };
      }
      return {
        status: 'available',
        packs: PACKS_WITHOUT_PRICES.map((p) => ({
          ...p,
          price: p.usd,
          currencyCode: 'USD',
          priceString: `USD ${p.usd.toFixed(2)}`,
        })),
      };
    },
    buy: async ({ polys }) => {
      await wait(900);
      if (name === 'pending') return { status: 'pending' };
      return { status: 'success', polys, balance: update({ balance: purse.balance + polys }) };
    },
    use: async (goal) => {
      await wait(600);
      const balance = purse.balance - goal.price;
      return {
        balance: update(
          goal.kind === 'item'
            ? { balance, owned: new Set([goal.item.id]) }
            : { balance, repaired: true },
        ),
      };
    },
    recover: async () => null,
    track: () => {},
  };
}

/**
 * «Comprar Polys» con sus componentes reales y todo simulado: no llama a la tienda ni al servidor, no
 * suma ni gasta Polys y no mide nada.
 */
export function PolysStorePreview({ name, onClose }: { name: PolysCase; onClose: () => void }) {
  const [purse, setPurse] = useState(START);
  const [port] = useState(() => simulatedPort(name, setPurse));
  const { balance, owned, repaired } = purse;
  return (
    <PolysStore
      port={port}
      balance={balance}
      shopper={{ owned, onSale: null }}
      mine={MINE}
      goal={resolveGoal(REQUESTS[name] ?? {}, {
        balance,
        owned,
        onSale: null,
        repair: repaired ? null : { lost_streak: 12, price: 250 },
      })}
      banner="Prueba: compra simulada, no cobra nada"
      onBack={onClose}
      onDone={onClose}
      onShop={onClose}
    />
  );
}
