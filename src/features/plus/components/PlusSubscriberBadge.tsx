import { LinearGradient } from 'expo-linear-gradient';
import { Gem } from 'lucide-react-native';
import { StyleSheet } from 'react-native';

import { Text, spacing } from '@/design-system';

/**
 * Insignia de PolyGo Plus: diamante sobre el violeta-celeste del marco Plus. Identidad, no ventaja:
 * se muestra sólo si el servidor confirma Plus activo. La misma en el perfil y en el ranking.
 * `compact`: la versión chica de las filas de la tabla de posiciones.
 */
export function PlusSubscriberBadge({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <LinearGradient
      colors={['#8B5CF6', '#6366F1', '#38BDF8']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.badge, compact && styles.compact]}
      accessible
      accessibilityLabel={label}
    >
      <Gem color="#FFFFFF" size={compact ? 10 : 12} />
      <Text
        variant="caption"
        color="onPrimary"
        style={[styles.text, compact && styles.compactText]}
      >
        PLUS
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 999,
  },
  text: { fontWeight: '800', letterSpacing: 1 },
  compact: { gap: 3, paddingHorizontal: 6, paddingVertical: 1 },
  compactText: { fontSize: 10, lineHeight: 14 },
});
