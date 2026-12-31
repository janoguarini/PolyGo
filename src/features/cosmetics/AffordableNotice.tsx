import { router, type Href } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import type { CosmeticItem } from '@shared/cosmetics';

import { Text, calmEnter, colors, radii, spacing, themedStyles } from '@/design-system';
import { useMyProfile } from '@/features/profile/hooks';
import { useStrings } from '@/i18n';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';

import { ItemPreview } from './CosmeticTiles';
import { cosmeticStrings } from './strings';

/** «¡Ya te alcanza! Zorro Ninja por 250 Polys»: abre la Tienda con ese ítem ya probado. */
export function AffordableNotice({
  item,
  beforeOpen,
}: {
  item: CosmeticItem;
  /** Para cerrar antes una capa que quedaría encima de la Tienda. */
  beforeOpen?: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(cosmeticStrings);
  const reduceMotion = useReducedMotion();
  const me = useMyProfile().data?.profile;
  const detail = t.affordableItem(item.kind, t.name(item), item.price ?? 0);
  return (
    <Animated.View entering={reduceMotion ? undefined : calmEnter()}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${t.affordable} ${detail}`}
        onPress={() => {
          beforeOpen?.();
          router.push({ pathname: '/shop', params: { item: item.id } } as unknown as Href);
        }}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <View style={item.kind === 'background' ? styles.wide : undefined}>
          <ItemPreview
            item={item}
            avatarId={me?.avatar_id ?? 'skin-classic'}
            photoUrl={avatarPhotoUrl(me?.avatar_path)}
            rating={null}
            size={44}
          />
        </View>
        <View style={styles.text}>
          <Text variant="bodyStrong" style={styles.title}>
            {t.affordable}
          </Text>
          <Text variant="caption" style={styles.detail} numberOfLines={2}>
            {detail}
          </Text>
        </View>
        <ChevronRight color={colors.gold} size={22} strokeWidth={2.5} />
      </Pressable>
    </Animated.View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1,
      borderColor: colors.gold,
      // Violeta fijo: el texto es claro en ambos temas.
      backgroundColor: '#2A1866',
    },
    pressed: { opacity: 0.85 },
    wide: { width: 72 },
    text: { flex: 1, minWidth: 0 },
    title: { color: '#FFFFFF', fontWeight: '800' },
    detail: { color: '#DDD6FE' },
  }),
);
