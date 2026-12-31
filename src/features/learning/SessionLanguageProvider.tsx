import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo, type ReactNode } from 'react';

import { readingDictionary } from '@shared/readings';

import { deviceStorage } from '@/lib/secureStorage';

import { useStudyCourse, useStudyLanguage, useWordPool } from './hooks';
import { JA_EXTRA_READINGS } from './jaExtraReadings.generated';
import { SessionLanguageContext } from './readings';
import { useSpeechLanguage } from './speech';

/** Idioma de la sesión y pinyin (se puede ocultar para practicar la lectura; queda en el dispositivo). */
const KEY = 'polygo.show-pinyin';
const prefKey = ['preferences', 'show-pinyin'] as const;

function useShowPinyinPref() {
  return useQuery({
    queryKey: prefKey,
    queryFn: async () => {
      try {
        return (await deviceStorage.getItem(KEY)) !== 'off';
      } catch {
        return true;
      }
    },
    staleTime: Infinity,
  });
}

export type SessionReadings = readonly { text: string; romanization?: string | null }[];
const NONE: SessionReadings = [];

/**
 * Se monta en las pantallas de lección y repaso, con el idioma del perfil. `fallbackReadings`: lecturas que
 * ya están en el teléfono, para lo que el banco de palabras no trae o todavía no bajó.
 */
export function SessionLanguageProvider({
  children,
  fallbackReadings = NONE,
}: {
  children: ReactNode;
  fallbackReadings?: SessionReadings;
}) {
  const language = useStudyLanguage();
  const supportCode = useStudyCourse()?.source;
  useSpeechLanguage(language.code);
  const pool = useWordPool();
  const pref = useShowPinyinPref();
  const qc = useQueryClient();
  const save = useMutation({
    mutationFn: async (show: boolean) => {
      qc.setQueryData(prefKey, show);
      await deviceStorage.setItem(KEY, show ? 'on' : 'off');
    },
  });
  const readings = useMemo(
    // Chino: aunque el banco de palabras todavía no llegó, el pinyin de respaldo ya se ve.
    () =>
      language.script === 'han'
        ? readingDictionary([...fallbackReadings, ...(pool.data ?? [])])
        : null,
    [language.script, pool.data, fallbackReadings],
  );
  // Japonés: el banco de palabras (texto → romaji) para el teclado japonés.
  const jaWords = useMemo(
    () =>
      language.script === 'ja'
        ? new Map([
            ...JA_EXTRA_READINGS,
            ...[...fallbackReadings, ...(pool.data ?? [])].flatMap((w) =>
              w.romanization ? [[w.text, w.romanization] as const] : [],
            ),
          ])
        : null,
    [language.script, pool.data, fallbackReadings],
  );
  const value = useMemo(
    () => ({
      language,
      supportCode,
      readings,
      jaWords,
      showReadings: pref.data ?? true,
      setShowReadings: (show: boolean) => save.mutate(show),
    }),
    [language, supportCode, readings, jaWords, pref.data, save],
  );
  return (
    <SessionLanguageContext.Provider value={value}>{children}</SessionLanguageContext.Provider>
  );
}
