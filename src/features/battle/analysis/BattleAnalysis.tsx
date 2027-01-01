import { useQueryClient } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ChevronRight, Gem, Search } from 'lucide-react-native';
import { useEffect, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card, Text, radii, spacing, themedStyles } from '@/design-system';
import { usePlus } from '@/features/plus/api';
import { useStrings } from '@/i18n';

import { PLUS_GRADIENT } from './AnalysisParts';
import { analysisStrings } from './strings';

interface Props {
  battleId: string;
  /** Errores guardados de la partida (BattleFinish.mistakeCount). */
  count: number;
  /** El marcador (cuánto hizo cada uno), arriba del botón, en la misma tarjeta. */
  children?: ReactNode;
}

/**
 * Marcador + «Analiza tus N errores» en una sola tarjeta: el botón lleva el degradado de Plus porque
 * es la puerta a Plus (1 análisis completo gratis por día; ilimitado con Plus). Abre el análisis en una
 * pantalla aparte (src/app/ranked-analysis/[battleId].tsx). Qué se ve lo decide la base (get_battle_analysis): Plus, todo; gratis, el
 * primer análisis del día completo y los siguientes con el primer error a la vista y el resto bloqueado.
 */
export function BattleAnalysisCard({ battleId, count, children }: Props) {
  const styles = useStyles();
  const t = useStrings(analysisStrings);
  const plus = usePlus();
  const qc = useQueryClient();
  // Errores nuevos: el aviso de la pestaña Ranked («N errores sin entrenar») se vuelve a pedir.
  useEffect(() => {
    void qc.invalidateQueries({ queryKey: ['learning', 'ranked-pending'] });
    void qc.invalidateQueries({ queryKey: ['learning', 'ranked-trace'] });
  }, [qc, battleId]);
  return (
    <Card style={styles.analysisCard}>
      {children}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.seeMistakes(count)}
        accessibilityHint={t.seeMistakesHint}
        onPress={() =>
          router.push({ pathname: '/ranked-analysis/[battleId]', params: { battleId } })
        }
        style={({ pressed }) => [styles.ctaShadow, pressed && styles.pressed]}
        testID="battle-analysis-open"
      >
        <LinearGradient
          colors={PLUS_GRADIENT}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cta}
        >
          <View style={styles.ctaIcon}>
            <Search color="#FFFFFF" size={22} strokeWidth={2.6} />
            <View style={styles.countBubble}>
              <Text style={styles.countText}>{count}</Text>
            </View>
          </View>
          <View style={styles.flex}>
            <Text
              style={styles.ctaTitle}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
            >
              {t.seeMistakes(count)}
            </Text>
            <View style={styles.ctaHintRow}>
              <Gem color="#FFFFFF" size={12} />
              <Text
                style={styles.ctaHint}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.6}
              >
                {plus === true ? t.plusHint : t.freeHint}
              </Text>
            </View>
          </View>
          <ChevronRight color="#FFFFFF" size={24} strokeWidth={2.6} />
        </LinearGradient>
      </Pressable>
    </Card>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    analysisCard: { gap: spacing.md },
    flex: { flex: 1 },
    ctaShadow: {
      borderRadius: radii.lg,
      shadowColor: '#7C3AED',
      shadowOpacity: 0.55,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 4 },
      elevation: 8,
    },
    pressed: { opacity: 0.88, transform: [{ scale: 0.99 }] },
    cta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: 72,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.28)',
    },
    ctaIcon: {
      width: 46,
      height: 46,
      borderRadius: 23,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(255,255,255,0.18)',
    },
    countBubble: {
      position: 'absolute',
      top: -4,
      right: -6,
      minWidth: 22,
      height: 22,
      paddingHorizontal: 5,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#F43F5E',
      borderWidth: 2,
      borderColor: '#FFFFFF',
    },
    countText: { color: '#FFFFFF', fontSize: 12, lineHeight: 15, fontWeight: '900' },
    ctaTitle: { color: '#FFFFFF', fontSize: 18, lineHeight: 23, fontWeight: '900' },
    ctaHintRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 },
    ctaHint: {
      flexShrink: 1,
      color: 'rgba(255,255,255,0.9)',
      fontSize: 13,
      lineHeight: 17,
      fontWeight: '700',
    },
  }),
);
