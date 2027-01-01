import { useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import type { ReferralBadgeId, ReferralMissingStep } from '@shared/referrals';

import { useAuth } from '@/features/auth/AuthProvider';
import { getStrings } from '@/i18n';
import { track } from '@/lib/analytics';
import { callPendingRpc, isMissingRpc } from '@/lib/pendingRpc';

import { referralStrings } from './strings';

/**
 * Invitaciones. Todo lo decide el servidor (20261222120100_referrals): la app nunca manda contadores
 * ni estados, sólo el código que el usuario trae y "reevaluá".
 */

export interface ReferralInvite {
  /** Usuario público del invitado (null si todavía no eligió uno). */
  username: string | null;
  status: 'pending' | 'qualified' | 'rejected';
  joined_at: string;
  qualified_at: string | null;
  missing: ReferralMissingStep | null;
}

export interface ReferralMilestoneState {
  at: number;
  polys: number;
  /** Días de Plus (20261225120100_referral_plus_days); ausente en un servidor anterior. */
  plus_days?: number;
  badge: ReferralBadgeId;
  items: string[];
  granted_at: string | null;
}

/** El premio del primer amigo: sólo Polys (20270515120000_referral_first). */
export interface FirstFriendPrize {
  at: number;
  polys: number;
  granted_at: string | null;
}

export interface ReferralStatus {
  code: string;
  qualified: number;
  pending: number;
  /**
   * Hitos entregados en esta consulta. Lo normal es que los entregue la app de quien llegó, así que sirve
   * sólo para medir: el festejo mira `granted_at` (waitingPrizes).
   */
  just_granted: { milestone: number }[];
  /** null o ausente: apagado, o un servidor anterior. */
  first?: FirstFriendPrize | null;
  milestones: ReferralMilestoneState[];
  invites: ReferralInvite[];
}

export interface MyReferral {
  attributed: boolean;
  status: ReferralInvite['status'] | null;
  referrer_username: string | null;
  can_claim: boolean;
}

export const referralKeys = {
  status: (userId: string) => ['referrals', 'status', userId] as const,
  mine: (userId: string) => ['referrals', 'mine', userId] as const,
};

/** null = la migración todavía no está aplicada (la pantalla muestra "muy pronto"). */
export async function fetchReferralStatus(): Promise<ReferralStatus | null> {
  try {
    const status = await callPendingRpc<ReferralStatus>('get_referral_status');
    // Hitos que el servidor acaba de entregar (la acreditación ya ocurrió allá; esto sólo mide).
    for (const g of status?.just_granted ?? []) {
      track('referral_reward_credited', { milestone: g.milestone });
    }
    return status;
  } catch (error) {
    if (isMissingRpc(error)) return null;
    throw error;
  }
}

export function useReferralStatus(options?: { enabled: boolean; staleTime: number }) {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: referralKeys.status(userId ?? 'anonymous'),
    queryFn: fetchReferralStatus,
    ...options,
    enabled: Boolean(userId) && (options?.enabled ?? true),
  });
}

export async function syncMyReferral(): Promise<MyReferral | null> {
  try {
    return await callPendingRpc<MyReferral>('sync_referral');
  } catch (error) {
    if (isMissingRpc(error)) return null;
    throw error;
  }
}

/** Lado del invitado: su invitación (y si todavía puede cargar un código). */
export function useMyReferral() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: referralKeys.mine(userId ?? 'anonymous'),
    queryFn: syncMyReferral,
    enabled: Boolean(userId),
  });
}

export async function claimReferral(code: string) {
  return callPendingRpc<{
    referrer_username: string;
    status: ReferralInvite['status'];
    /** Quedaron amigos (20270410120000_referral_friendship); ausente en un servidor anterior. */
    friends?: boolean;
  }>('claim_referral', { p_code: code });
}

/** Con el código usado: quien invitó y quien llegó quedan amigos, y ya no se puede cargar otro. */
export function refreshAfterClaim(qc: QueryClient) {
  return Promise.all([
    qc.invalidateQueries({ queryKey: ['referrals'] }),
    qc.invalidateQueries({ queryKey: ['friends'] }),
  ]);
}

export function useClaimReferral() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: claimReferral,
    onSuccess: async (res) => {
      // Código cargado a mano (el camino de iOS para quien instaló desde un enlace).
      track('referral_validated', {
        kind: 'manual',
        source: 'manual',
        status: res?.status ?? null,
      });
      await clearPendingInviteCode();
      await refreshAfterClaim(qc);
    },
  });
}

// ---------- código recibido por enlace, guardado hasta que la cuenta esté lista ----------
const PENDING_KEY = 'polygo.pendingInviteCode';

/** De dónde vino el código guardado (para medir qué contenido trae más invitados). */
export interface PendingReferral {
  code: string;
  /** Tipo de enlace: invite, achievement, victory, challenge (o 'legacy' para polygo://invite/…). */
  kind: string;
  /**
   * link = se abrió un enlace con la app instalada; install_referrer = vino por Google Play;
   * manual = escrito en el registro.
   */
  source: 'link' | 'install_referrer' | 'manual';
  savedAt: string;
}

/**
 * Guarda el código de un enlace (antes de tener cuenta o de terminar el registro). Sobrevive a que se
 * cierre la app. Sólo es una sugerencia: el servidor (claim_referral) decide si vale y una atribución
 * ya confirmada no se puede cambiar desde acá.
 */
export async function savePendingInviteCode(
  code: string,
  meta: Pick<PendingReferral, 'kind' | 'source'> = { kind: 'legacy', source: 'link' },
): Promise<void> {
  const value = JSON.stringify({ code, ...meta, savedAt: new Date().toISOString() });
  try {
    if (Platform.OS === 'web') globalThis.localStorage?.setItem(PENDING_KEY, value);
    else await SecureStore.setItemAsync(PENDING_KEY, value);
  } catch {
    // Sin almacenamiento el usuario puede cargar el código a mano en Invitar amigos.
  }
}

/** Lo guardado (acepta también el formato viejo: el código solo, sin JSON). */
export async function readPendingReferral(): Promise<PendingReferral | null> {
  let raw: string | null = null;
  try {
    raw =
      Platform.OS === 'web'
        ? (globalThis.localStorage?.getItem(PENDING_KEY) ?? null)
        : await SecureStore.getItemAsync(PENDING_KEY);
  } catch {
    return null;
  }
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<PendingReferral>;
    if (typeof parsed?.code === 'string') {
      return {
        code: parsed.code,
        kind: typeof parsed.kind === 'string' ? parsed.kind : 'legacy',
        source:
          parsed.source === 'install_referrer' || parsed.source === 'manual'
            ? parsed.source
            : 'link',
        savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : '',
      };
    }
  } catch {
    // formato viejo: el código solo
  }
  return { code: raw, kind: 'legacy', source: 'link', savedAt: '' };
}

export async function readPendingInviteCode(): Promise<string | null> {
  return (await readPendingReferral())?.code ?? null;
}

export async function clearPendingInviteCode(): Promise<void> {
  try {
    if (Platform.OS === 'web') globalThis.localStorage?.removeItem(PENDING_KEY);
    else await SecureStore.deleteItemAsync(PENDING_KEY);
  } catch {
    // nada que limpiar
  }
}

/** Errores del servidor → texto para el usuario. */
export function referralErrorMessage(error: unknown): string {
  const t = getStrings(referralStrings);
  const msg = (error as { message?: string } | null)?.message ?? '';
  if (msg.includes('self_referral')) return t.errorSelf;
  if (msg.includes('already_attributed')) return t.errorAlreadyAttributed;
  if (msg.includes('attribution_window_closed')) return t.errorWindowClosed;
  if (msg.includes('referral_not_eligible')) return t.errorNotEligible;
  if (msg.includes('invalid_code')) return t.errorInvalidCode;
  return t.errorGeneric;
}
