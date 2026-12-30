import { useLocalSearchParams } from 'expo-router';

import { useWordPool, useWordWeek } from './hooks';

/** La palabra del aviso que se tocó (/practice?word=…), con su bandera de vista. */
export function usePushedWord() {
  const { word: id } = useLocalSearchParams<{ word?: string }>();
  const pool = useWordPool().data;
  const week = useWordWeek().data;
  if (!id) return null;
  return week?.find((d) => d.word.id === id)?.word ?? pool?.find((w) => w.id === id) ?? null;
}
