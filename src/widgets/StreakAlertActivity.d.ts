// Tipos de la importación "@/widgets/StreakAlertActivity": Metro resuelve StreakAlertActivity.ios.tsx
// en iOS y StreakAlertActivity.android.ts (vacío) en Android. Live Activities: sólo iOS.
import type { LiveActivityFactory } from 'expo-widgets';

import type { StreakAlertActivityProps } from '@/features/widgets/streakAlert';

declare const StreakAlertActivity: LiveActivityFactory<StreakAlertActivityProps> | null;
export default StreakAlertActivity;
