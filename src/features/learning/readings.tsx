import { createContext, useContext } from 'react';
import { StyleSheet, View } from 'react-native';

import { isJapaneseText } from '@shared/japanese';
import { DEFAULT_LANGUAGE, type LanguageConfig } from '@shared/languages';
import { hasHan, type ReadingDictionary } from '@shared/readings';

import { jaDisplaySegments } from './jaReadings';
import { zhDisplaySegments } from './zhFallbackReadings';

import { Text, spacing } from '@/design-system';

/**
 * Idioma de la sesión y pinyin encima de los caracteres chinos (shared/readings.ts). Los
 * componentes de ejercicio lo leen por contexto: sin proveedor (tests, inglés) se comportan como
 * siempre (el proveedor está en SessionLanguageProvider.tsx).
 */

export interface SessionLanguage {
  language: LanguageConfig;
  /**
   * Idioma de las traducciones y consignas: el de origen del curso (en-from-pt → 'pt', fr-from-en →
   * 'en'). Sin curso, el de apoyo del idioma (shared/languages.ts `support`) o español.
   */
  supportCode?: string;
  /** Diccionario de lecturas; null si el idioma no usa caracteres chinos. */
  readings: ReadingDictionary | null;
  /** Japonés: palabras del banco (texto → romaji) para el teclado japonés (japaneseIme.ts). */
  jaWords?: ReadonlyMap<string, string> | null;
  showReadings: boolean;
  setShowReadings: (show: boolean) => void;
}

export const SessionLanguageContext = createContext<SessionLanguage>({
  language: DEFAULT_LANGUAGE,
  readings: null,
  showReadings: false,
  setShowReadings: () => {},
});

export const useSessionLanguage = () => useContext(SessionLanguageContext);

type TargetTextProps = Omit<React.ComponentProps<typeof Text>, 'children'> & { children: string };

/**
 * Texto en el idioma que se aprende. En chino, con el pinyin encima de cada palabra; en japonés, con
 * el romaji (jaReadings.ts); los dos se pueden ocultar. En el resto, igual que Text.
 */
export function TargetText({ children, ...props }: TargetTextProps) {
  const { language, readings, jaWords, showReadings } = useSessionLanguage();
  const japanese =
    language.script === 'ja' && jaWords && showReadings && isJapaneseText(children);
  if (!japanese && (!readings || !showReadings || !hasHan(children)))
    return <Text {...props}>{children}</Text>;
  const justify =
    props.align === 'center' ? 'center' : props.align === 'right' ? 'flex-end' : 'flex-start';
  const segments = japanese
    ? jaDisplaySegments(children, jaWords)
    : zhDisplaySegments(children, readings!);
  return (
    <View
      style={[styles.row, japanese && styles.rowJa, { justifyContent: justify }]}
      accessible
      accessibilityLabel={children}
    >
      {segments.map((s, i) => (
        <View key={i} style={styles.segment}>
          <Text variant="caption" color="primarySoft" align="center">
            {s.reading ?? ' '}
          </Text>
          <Text {...props}>{s.text}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', columnGap: spacing.xxs },
  // Japonés: las palabras van separadas (el texto se escribe con espacios entre palabras).
  rowJa: { columnGap: spacing.sm },
  segment: { alignItems: 'center' },
});
