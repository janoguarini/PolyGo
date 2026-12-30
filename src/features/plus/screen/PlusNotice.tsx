import { Check, Info } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform, Pressable, StyleSheet } from 'react-native';

import { useScreenReader } from '@/lib/useScreenReader';

import { C, T } from './look';

const STAYS_MS = 8000;

/**
 * Cómo salió la compra, o que Plus venció: flota encima de los planes sin mover nada. Se va con un toque o
 * solo; con lector de pantalla se queda hasta tocarlo. Va con `key`: uno nuevo vuelve a aparecer.
 */
export function PlusNotice({ text, good }: { text: string; good: boolean }) {
  const [gone, setGone] = useState(false);
  const reader = useScreenReader();
  useEffect(() => {
    // En Android lo lee accessibilityLiveRegion.
    if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibility(text);
  }, [text]);
  useEffect(() => {
    if (reader) return;
    const timer = setTimeout(() => setGone(true), STAYS_MS);
    return () => clearTimeout(timer);
  }, [reader]);
  if (gone) return null;
  const Icon = good ? Check : Info;
  return (
    <Pressable
      onPress={() => setGone(true)}
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
      style={[styles.notice, good && styles.good]}
      testID="plus-notice"
    >
      <Icon color={good ? C.ok : C.gold} size={20} strokeWidth={2.6} />
      <T size={14} line={19} weight="600" style={styles.text}>
        {text}
      </T>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  notice: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: '100%',
    marginBottom: 16,
    zIndex: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: C.gold,
    backgroundColor: '#241D4A',
    boxShadow: '0 10px 30px rgba(0,0,0,0.65)',
  },
  good: { borderColor: C.ok },
  text: { flex: 1 },
});
