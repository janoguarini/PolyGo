import * as Haptics from 'expo-haptics';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { playSound } from '@/lib/sounds';

/** Sonido corto y vibración suave, una sola vez por pantalla final. */
export function useOnceCheer(on = true) {
  useEffect(() => {
    if (!on) return;
    playSound('complete');
    if (Platform.OS !== 'web') void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, [on]);
}
