import * as Linking from 'expo-linking';

import { getInterfaceLanguage } from '@/i18n';
import { clientPlatform, installedAppVersion } from '@/lib/clientInfo';
import { callPendingRpc, isMissingRpc } from '@/lib/pendingRpc';

export type FeedbackKind = 'bug' | 'idea';

/** Los mismos límites que la base (20270517120000_app_feedback). */
export const FEEDBACK_MIN = 3;
export const FEEDBACK_MAX = 1000;
/** El de la web y las tiendas (website/site.config.json). */
export const CONTACT_EMAIL = 'polygocontacto@gmail.com';

/** La base todavía no recibe mensajes y el teléfono no tiene correo. */
export class NoMailError extends Error {}

/**
 * Manda el mensaje. Si la base todavía no tiene la función, abre el correo con todo escrito ('mail'): falta
 * que la persona lo envíe.
 */
export async function sendFeedback(
  kind: FeedbackKind,
  message: string,
  username: string | null,
): Promise<'sent' | 'mail'> {
  const platform = clientPlatform();
  const version = installedAppVersion();
  try {
    await callPendingRpc('send_app_feedback', {
      p_kind: kind,
      p_message: message,
      p_platform: platform,
      p_version: version,
      p_language: getInterfaceLanguage(),
    });
    return 'sent';
  } catch (error) {
    if (!isMissingRpc(error)) throw error;
  }
  const body = `${message}\n\n—\n${[username, platform, version].filter(Boolean).join(' · ')}`;
  const subject = `PolyGo · ${kind}`;
  await Linking.openURL(
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  ).catch(() => {
    throw new NoMailError();
  });
  return 'mail';
}
