// Tipos de la importación "@/widgets/PolygoStreak": Metro resuelve PolygoStreak.ios.tsx o
// PolygoStreak.android.tsx según la plataforma; TypeScript no conoce esos sufijos.
import type { Widget } from 'expo-widgets';

import type { StreakWidgetProps } from '@/features/widgets/streak';

declare const PolygoStreak: Widget<StreakWidgetProps>;
export default PolygoStreak;
