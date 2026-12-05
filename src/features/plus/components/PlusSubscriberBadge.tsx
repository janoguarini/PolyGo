import { LinearGradient } from 'expo-linear-gradient';
import { Gem } from 'lucide-react-native';
import { StyleSheet } from 'react-native';

import { Text, spacing } from '@/design-system';

/**
 * Insignia de PolyGo Plus: diamante sobre el violeta-celeste del marco Plus. Identidad, no ventaja:
 * se muestra sólo si el servidor confirma Plus activo. La misma en el perfil y en el ranking.
 * `iconOnly`: sólo el diamante en un círculo, para las filas de la tabla de posiciones (ahí el
 * texto «PLUS» le quita lugar al nombre).
 */
export function PlusSubscriberBadge({
  label,
  iconOnly = false,
}: {
  label: string;
  iconOnly?: boolean;
}) {
  return (
    <LinearGradient
      colors={['#8B5CF6', '#6366F1', '#38BDF8']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={iconOnly ? styles.dot : styles.badge}
      accessible
      accessibilityLabel={label}
    >
      <Gem color="#FFFFFF" size={iconOnly ? 11 : 12} />
      {iconOnly ? null : (
        <Text variant="caption" color="onPrimary" style={styles.text}>
          PLUS
        </Text>
      )}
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
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
