import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';

import { isCosmeticCompatible } from '@shared/cosmeticCompatibility';
import { COSMETICS, isHiddenCourseItem, type CosmeticItem } from '@shared/cosmetics';

import { useAuth } from '@/features/auth/AuthProvider';
import { usePolys } from '@/features/polys/api';
import { useMyProfile } from '@/features/profile/hooks';

import { useOnSale, useOwnedCosmetics } from './api';

/** Lo ya avisado en este teléfono: el último día y los ítems. */
export interface AffordableSeen {
  day: string | null;
  ids: string[];
}

const NOTHING_SEEN: AffordableSeen = { day: null, ids: [] };

/**
 * Lo que se puede comprar ya con ese saldo y queda puesto al comprarlo (combina con el avatar), del
 * más caro al más barato.
 */
export function affordableItems(
  balance: number,
  owned: ReadonlySet<string>,
  avatarId: string | null,
  /** Lo que la base vende hoy. */
  onSale: ReadonlySet<string>,
): CosmeticItem[] {
  return COSMETICS.filter(
    (c) =>
      c.available &&
      !c.retired &&
      !isHiddenCourseItem(c) &&
      c.price !== null &&
      c.price <= balance &&
      onSale.has(c.id) &&
      !owned.has(c.id) &&
      isCosmeticCompatible(avatarId, c.id),
  ).sort((a, b) => b.price! - a.price!);
}

/**
 * Qué avisar y cómo queda el registro. Una vez por ítem y como máximo un aviso por día. Se da por
 * avisado TODO lo que hoy alcanza, no sólo lo que se muestra: así el próximo aviso llega cuando el
 * saldo alcanza para algo nuevo, y no uno por día con la lista de siempre.
 */
export function nextAffordableNotice(
  items: readonly CosmeticItem[],
  seen: AffordableSeen,
  today: string,
): { item: CosmeticItem; seen: AffordableSeen } | null {
  if (seen.day === today) return null;
  const item = items.find((c) => !seen.ids.includes(c.id));
  if (!item) return null;
  return {
    item,
    seen: { day: today, ids: [...new Set([...seen.ids, ...items.map((c) => c.id)])] },
  };
}

function localDay(now = new Date()): string {
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].join('-');
}

function parseSeen(raw: string | null): AffordableSeen {
  if (!raw) return NOTHING_SEEN;
  try {
    const value = JSON.parse(raw) as Partial<AffordableSeen>;
    return {
      day: typeof value.day === 'string' ? value.day : null,
      ids: Array.isArray(value.ids) ? value.ids : [],
    };
  } catch {
    return NOTHING_SEEN;
  }
}

/** Saldo, lo que ya tiene, su avatar y lo que está en venta: lo que hace falta para saber qué puede comprar. */
function useShopper() {
  const balance = usePolys().data?.balance;
  const owned = useOwnedCosmetics().data;
  const avatarId = useMyProfile().data?.profile.avatar_id;
  const onSale = useOnSale();
  return balance !== undefined && owned && avatarId !== undefined && onSale
    ? { balance, owned, avatarId, onSale }
    : null;
}

/** Lo mejor que ya puede comprar, sin el límite de un aviso por día: al terminar de abrir cofres. */
export function useTopAffordable(enabled: boolean): CosmeticItem | null {
  const shopper = useShopper();
  if (!enabled || !shopper) return null;
  return (
    affordableItems(shopper.balance, new Set(shopper.owned), shopper.avatarId, shopper.onSale)[0] ??
    null
  );
}

/**
 * El ítem del aviso «¡Ya te alcanza!», o null. Se decide una sola vez, cuando `enabled` pasa a true y
 * los datos están; después no cambia aunque cambie el saldo.
 */
export function useAffordableNotice(enabled: boolean): CosmeticItem | null {
  const userId = useAuth().session?.user.id;
  const shopper = useShopper();
  const [item, setItem] = useState<CosmeticItem | null>(null);
  const [decided, setDecided] = useState(false);
  const { balance, owned, avatarId, onSale } = shopper ?? {};
  const ready =
    enabled &&
    !decided &&
    userId &&
    balance !== undefined &&
    owned &&
    avatarId !== undefined &&
    onSale;

  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    const key = `affordable_seen_${userId}`;
    void SecureStore.getItemAsync(key)
      .then((raw) => {
        if (cancelled) return;
        const next = nextAffordableNotice(
          affordableItems(balance, new Set(owned), avatarId, onSale),
          parseSeen(raw),
          localDay(),
        );
        setDecided(true);
        if (!next) return;
        setItem(next.item);
        return SecureStore.setItemAsync(key, JSON.stringify(next.seen));
      })
      // Sin poder leer o guardar el registro, no se avisa: mejor de menos que repetido.
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [ready, userId, balance, owned, avatarId, onSale]);

  return enabled ? item : null;
}
