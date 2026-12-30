import { Platform } from 'react-native';

import type { ShareAchievement } from '@shared/share';

import { track, type AnalyticsEvent } from '@/lib/analytics';

type ShareEvent = Extract<AnalyticsEvent, `share_${string}`>;
export type ShareChannel = 'instagram' | 'system' | 'link';

const valueOf = (a: ShareAchievement) => {
  switch (a.kind) {
    case 'streak':
      return a.days;
    case 'rank':
      return a.tier;
    case 'level':
      return a.level;
    case 'win':
      return 'first';
  }
};

/** Los pasos de compartir un logro, siempre con qué logro es, en qué idioma y en qué sistema. */
export function trackShare(
  event: ShareEvent,
  a: ShareAchievement,
  extra: { channel?: ShareChannel; confirmed?: boolean; reason?: string } = {},
): void {
  track(event, {
    kind: a.kind,
    value: valueOf(a),
    language: a.language,
    system: Platform.OS,
    ...extra,
  });
}

/** El motivo de una falla, corto y sin nada personal (rutas de archivos, por ejemplo). */
export function failureReason(error: unknown): string {
  const { code, message } = (error ?? {}) as { code?: string; message?: string };
  const known = /not_installed|no_image|not_opened|unavailable/.exec(String(message));
  return known?.[0] ?? (typeof code === 'string' && code ? code.slice(0, 60) : 'unknown');
}
