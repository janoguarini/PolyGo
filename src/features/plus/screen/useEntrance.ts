import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

import { playSound } from '@/lib/sounds';

import { endStage, entrance, startStage, type Stage } from './entrance';
import type { Hero } from './hero';

export const buzz = () => {
  if (Platform.OS !== 'web') void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
};

/** La entrada, paso a paso. `still`: todo terminado desde el principio y sin sonidos. */
export function useEntrance(hero: Hero | null, rows: number, still: boolean) {
  const [stage, setStage] = useState<Stage | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => {
    if (!hero || still) return;
    const running = entrance(hero, rows).map((step) =>
      setTimeout(() => {
        setStage((s) => ({ ...(s ?? startStage(hero)), ...step.set }));
        if (step.sound) playSound(step.sound, { volume: 0.5 });
        if (step.buzz) buzz();
      }, step.at),
    );
    timers.current = running;
    return () => running.forEach(clearTimeout);
  }, [hero, rows, still]);

  const finish = () => {
    if (!hero) return;
    timers.current.forEach(clearTimeout);
    setStage(endStage(hero, rows));
  };
  if (!hero) return { stage: null, finish };
  return { stage: still ? endStage(hero, rows) : (stage ?? startStage(hero)), finish };
}
