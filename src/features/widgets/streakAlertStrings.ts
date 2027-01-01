import { STREAK_ALERT_TEXTS } from '@shared/streakAlert';

import { defineStrings } from '@/i18n';

/** Textos de la alerta de racha. Viven en shared/: el servidor manda los mismos. */
export const streakAlertStrings = defineStrings(STREAK_ALERT_TEXTS);
