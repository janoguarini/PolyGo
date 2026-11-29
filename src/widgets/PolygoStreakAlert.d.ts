// Tipos de la importación "@/widgets/PolygoStreakAlert": Metro resuelve PolygoStreakAlert.ios.tsx en
// iOS y PolygoStreakAlert.android.ts (vacío) en Android. Es un widget sólo de iOS (pantalla de bloqueo).
import type { Widget } from 'expo-widgets';

import type { StreakAlertProps } from '@/features/widgets/streakAlert';

declare const PolygoStreakAlert: Widget<StreakAlertProps> | null;
export default PolygoStreakAlert;
