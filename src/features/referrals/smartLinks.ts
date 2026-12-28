import * as Application from 'expo-application';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import { parseInstallReferrer, type ParsedSmartLink, type SmartLinkKind } from '@shared/smartLinks';

import { track } from '@/lib/analytics';

import {
  claimReferral,
  clearPendingInviteCode,
  readPendingReferral,
  savePendingInviteCode,
  type PendingReferral,
} from './api';

/**
 * Lado de la app de los enlaces inteligentes (shared/smartLinks.ts):
 * - captureSmartLink: un enlace abierto con la app instalada (desde +native-intent).
 * - captureInstallReferrerOnce: Android recién instalado desde un enlace (Google Play Install Referrer).
 * - processPendingReferral: canjea el código guardado cuando la cuenta está lista.
 *
 * El código sólo se guarda en el teléfono hasta que el servidor lo valida (claim_referral): abrir un
 * enlace nunca da Polys, una cuenta ya atribuida no cambia de referente y un rechazo es definitivo.
 */

/** Lo que dispara compartir (cualquier tipo): para medir qué se comparte más. */
export function trackSmartLinkCreated(kind: SmartLinkKind, hasRef: boolean): void {
  track('smart_link_created', { kind, has_ref: hasRef });
}

/** Un enlace abierto con la app instalada: guarda el código (si trae) y lo mide. */
export async function captureSmartLink(link: ParsedSmartLink): Promise<void> {
  track('smart_link_app_opened', { kind: link.kind, has_ref: Boolean(link.ref) });
  if (!link.ref) return;
  await savePendingInviteCode(link.ref, { kind: link.kind, source: 'link' });
  track('referral_code_captured', { kind: link.kind, source: 'link' });
}

const REFERRER_CHECKED_KEY = 'polygo.installReferrerChecked';

/**
 * Sólo Android y una sola vez por instalación: si Play dice que llegó desde un enlace de PolyGo,
 * guarda ese código (salvo que ya haya otro, de un enlace abierto después). iOS no tiene equivalente
 * sin un proveedor externo: ahí el código se carga a mano (ver docs/SMART_LINKS.md).
 */
export async function captureInstallReferrerOnce(): Promise<void> {
  if (Platform.OS !== 'android') return;
  try {
    if (await SecureStore.getItemAsync(REFERRER_CHECKED_KEY)) return;
    const raw = await Application.getInstallReferrerAsync().catch(() => null);
    // Marcar antes de guardar: aunque algo falle después, no se vuelve a leer en cada apertura.
    await SecureStore.setItemAsync(REFERRER_CHECKED_KEY, '1');
    const link = parseInstallReferrer(raw);
    if (!link?.ref) return;
    if (await readPendingReferral()) return;
    await savePendingInviteCode(link.ref, { kind: link.kind, source: 'install_referrer' });
    track('referral_code_captured', { kind: link.kind, source: 'install_referrer' });
  } catch {
    // Sin Install Referrer (instalación fuera de Play, emulador…): nada que recuperar.
  }
}

let processing: Promise<boolean> | null = null;

/**
 * Canjea el código guardado (con la cuenta lista: registro terminado). Idempotente y sin
 * reintentos dobles: dos llamadas a la vez comparten la misma. Un rechazo del servidor (código
 * inválido, autorreferido, cuenta ya atribuida o vieja) descarta el código; un error de red lo deja
 * para la próxima. Devuelve si se canjeó un código (cambian los amigos).
 */
export function processPendingReferral(): Promise<boolean> {
  processing ??= run().finally(() => {
    processing = null;
  });
  return processing;
}

async function run(): Promise<boolean> {
  const pending = await readPendingReferral();
  if (!pending) return false;
  const props = (p: PendingReferral) => ({ kind: p.kind, source: p.source });
  try {
    const res = await claimReferral(pending.code);
    await clearPendingInviteCode();
    track('referral_validated', { ...props(pending), status: res?.status ?? null });
    return true;
  } catch (error) {
    const err = error as { code?: string; message?: string } | null;
    if (err?.code) {
      await clearPendingInviteCode();
      track('referral_rejected', { ...props(pending), reason: rejectionReason(err.message) });
    }
    return false;
  }
}

function rejectionReason(message: string | undefined): string {
  const known = [
    'self_referral',
    'already_attributed',
    'attribution_window_closed',
    'referral_not_eligible',
    'invalid_code',
  ];
  return known.find((k) => message?.includes(k)) ?? 'other';
}
