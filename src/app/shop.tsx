import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams, type Href } from 'expo-router';
import { Check, Paintbrush, PlusCircle, ScanFace, Smile } from 'lucide-react-native';
import { memo, useCallback, useDeferredValue, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';

import { cosmeticById, type CosmeticItem, type CosmeticKind } from '@shared/cosmetics';

import {
  Button,
  ErrorState,
  LoadingState,
  PolyCoin,
  Screen,
  ScreenHeader,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { FormMessage } from '@/features/auth/FormMessage';
import {
  CosmeticAction,
  ItemTile,
  RankLadder,
  useCosmeticContext,
} from '@/features/cosmetics/CosmeticTiles';
import { useCoachEnabled } from '@/features/coach/plan/api';
import { useEquipCosmetic, useOwnedCosmetics, useVisibleCosmetics } from '@/features/cosmetics/api';
import { cosmeticStatus, type CosmeticStatus } from '@/features/cosmetics/state';
import { cosmeticStrings } from '@/features/cosmetics/strings';
import { RARITY_COLORS } from '@/features/cosmetics/visuals';
import { useDailyMissions } from '@/features/missions/api';
import { MyPlayerCard } from '@/features/profile/components/MyPlayerCard';
import { useMyProfile } from '@/features/profile/hooks';
import { DailyEarningsCard } from '@/features/polys/DailyEarningsCard';
import { usePolys, useStreakRepair } from '@/features/polys/api';
import { buyPolysStrings } from '@/features/polys/buyPolysStrings';
import { FreezeCard, StreakRepairCard } from '@/features/polys/StreakCards';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';
import { useStrings } from '@/i18n';
import { shopStrings } from '@/i18n/screens/shop';
import { toUserMessage } from '@/lib/errors';
import { playSound } from '@/lib/sounds';

type TabLabel = 'tabSkins' | 'tabFrames' | 'tabBackgrounds';

const TABS: { kind: CosmeticKind; label: TabLabel; Icon: typeof ScanFace }[] = [
  { kind: 'skin', label: 'tabSkins', Icon: Smile },
  { kind: 'frame', label: 'tabFrames', Icon: ScanFace },
  { kind: 'background', label: 'tabBackgrounds', Icon: Paintbrush },
];

/** Alto de pantalla desde el que la tarjeta queda fija. */
const STICKY_MIN_HEIGHT = 740;

/**
 * Tienda de Polys: cuidar la racha (recuperarla o comprar protectores) y cosméticos. Tocar un ítem
 * lo prueba arriba, en tu misma tarjeta del Perfil; recién el botón lo compra o lo pone. Con `?item=`
 * (aviso «¡Ya te alcanza!») abre con ese ítem elegido y la vista previa arriba de todo.
 */
export default function ShopScreen() {
  const styles = useStyles();
  const t = useStrings(shopStrings);
  const buy = useStrings(buyPolysStrings);
  const profile = useMyProfile();
  const owned = useOwnedCosmetics();
  const polys = usePolys();
  const missions = useDailyMissions();
  const repair = useStreakRepair();
  const { height } = useWindowDimensions();
  const { item: itemParam, visit } = useLocalSearchParams<{ item?: string; visit?: string }>();
  const [linked] = useState(() => cosmeticById(itemParam));
  const [kind, setKind] = useState<CosmeticKind>(linked?.kind ?? 'skin');
  const [selectedId, setSelectedId] = useState<string | null>(linked?.id ?? null);
  // De «Comprar Polys» se vuelve a esta misma Tienda con otro artículo: cada vuelta trae su `visit`.
  const [seenVisit, setSeenVisit] = useState(visit);
  if (visit !== seenVisit) {
    setSeenVisit(visit);
    const next = cosmeticById(itemParam);
    if (next) {
      setKind(next.kind);
      setSelectedId(next.id);
    }
  }
  const ownedSet = useMemo(() => new Set(owned.data ?? []), [owned.data]);
  const items = useVisibleCosmetics(kind, ownedSet, useCoachEnabled());
  const ctx = useCosmeticContext(ownedSet);
  // Primer dibujo sin la grilla (abre al instante); React la agrega enseguida con prioridad baja.
  const gridReady = useDeferredValue(true, false);
  const selectItem = useCallback((id: string) => {
    void Haptics.selectionAsync();
    setSelectedId(id);
  }, []);

  if (profile.isPending || owned.isPending) return <LoadingState label={t.loading} />;
  if (profile.isError || owned.isError || !profile.data) {
    return (
      <ErrorState
        onRetry={() => {
          void profile.refetch();
          void owned.refetch();
        }}
      />
    );
  }

  const me = profile.data.profile;
  const equippedId =
    kind === 'skin' ? me.avatar_id : kind === 'frame' ? me.frame_id : me.background_id;
  const selected =
    items.find((c) => c.id === selectedId) ?? items.find((c) => c.id === equippedId) ?? items[0]!;
  const statusOf = (item: CosmeticItem) => cosmeticStatus(item, ctx, equippedId);
  const photoUrl = avatarPhotoUrl(me.avatar_path);
  const care = (
    <>
      {/* Polys de hoy (sólo con la economía v2 encendida: si no, no dibuja nada). */}
      <DailyEarningsCard />
      {repair.data ? <StreakRepairCard offer={repair.data} /> : null}
      {missions.data ? (
        <FreezeCard freezes={missions.data.freezes} max={missions.data.max_freezes} />
      ) : null}
    </>
  );

  return (
    <Screen
      edges={['top', 'bottom']}
      onRefresh={() => {
        void owned.refetch();
        void repair.refetch();
        void polys.refetch();
      }}
      refreshing={owned.isRefetching}
      header={
        <View style={styles.header}>
          <View style={styles.flex}>
            <ScreenHeader title={t.title} onBack={() => router.back()} />
          </View>
          {/* Tocar el saldo abre «Comprar Polys». */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.balanceA11y(polys.data?.balance ?? 0)}
            accessibilityHint={buy.title}
            onPress={() => router.push('/buy-polys' as Href)}
            hitSlop={6}
            style={({ pressed }) => [styles.balance, pressed && styles.balancePressed]}
          >
            <PolyCoin size={22} />
            <Text variant="heading" color="gold" style={styles.tabular}>
              {polys.data?.balance ?? '–'}
            </Text>
            <PlusCircle color={colors.gold} size={18} />
          </Pressable>
        </View>
      }
      // Las pestañas y tu tarjeta quedan fijas: lo que pruebas se ve aunque bajes por la grilla.
      // En teléfonos bajos no: con la barra de abajo casi no quedaría lugar para la grilla.
      stickyHeaderIndices={height >= STICKY_MIN_HEIGHT ? [linked ? 0 : 1] : undefined}
      // El ítem elegido y su botón, siempre a mano.
      footer={
        <ItemBar
          key={selected.id}
          item={selected}
          status={statusOf(selected)}
          balance={polys.data?.balance ?? 0}
        />
      }
      contentStyle={styles.content}
    >
      {linked ? null : care}

      <View style={styles.sticky}>
        <View style={styles.tabs} accessibilityRole="tablist">
          {TABS.map(({ kind: k, label, Icon }) => {
            const active = k === kind;
            return (
              <Pressable
                key={k}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                onPress={() => {
                  setKind(k);
                  setSelectedId(null);
                }}
                style={[styles.tab, active && styles.tabActive]}
              >
                <Icon color={active ? colors.onPrimary : colors.textMuted} size={16} />
                <Text variant="bodyStrong" color={active ? 'onPrimary' : 'textMuted'}>
                  {t[label]}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* La misma tarjeta del Perfil, al mismo tamaño, con el ítem elegido puesto. */}
        <MyPlayerCard
          preview
          profile={{
            ...me,
            avatar_id: kind === 'skin' && selected.available ? selected.id : me.avatar_id,
            frame_id: kind === 'frame' ? selected.id : me.frame_id,
            background_id: kind === 'background' ? selected.id : me.background_id,
          }}
          // El marco de rango sin rango todavía: el de Bronce como muestra.
          rating={
            ctx.rating !== null
              ? profile.data.rating
              : selected.id === 'frame_rank'
                ? { rating: 200, wins: 1 }
                : null
          }
        />
      </View>

      {/* La grilla entra un instante después: la pantalla se abre sin esperar a dibujar todas las fichas. */}
      {gridReady ? (
        <View style={styles.grid}>
          {items.map((item) => (
            <ShopTile
              key={item.id}
              item={item}
              status={statusOf(item)}
              avatarId={me.avatar_id}
              photoUrl={photoUrl}
              rating={ctx.rating}
              selected={item.id === selected.id}
              onSelect={selectItem}
            />
          ))}
        </View>
      ) : (
        <View style={styles.gridPlaceholder} />
      )}

      {kind === 'frame' && gridReady ? <RankLadder rating={ctx.rating} /> : null}
      {linked ? care : null}

      <Text variant="caption" align="center">
        {t.footer}
      </Text>
    </Screen>
  );
}

type ShopTileProps = Omit<Parameters<typeof ItemTile>[0], 'onPress'> & {
  onSelect: (id: string) => void;
};

/**
 * Ficha memorizada: al elegir otro ítem sólo se redibujan las dos que cambian (la que se deselecciona y
 * la nueva), no la grilla entera. El estado se compara por contenido (cosmeticStatus arma uno nuevo).
 */
const ShopTile = memo(
  function ShopTile({ onSelect, ...props }: ShopTileProps) {
    return <ItemTile {...props} onPress={() => onSelect(props.item.id)} />;
  },
  (a, b) =>
    a.item === b.item &&
    a.selected === b.selected &&
    a.avatarId === b.avatarId &&
    a.photoUrl === b.photoUrl &&
    a.rating === b.rating &&
    a.onSelect === b.onSelect &&
    JSON.stringify(a.status) === JSON.stringify(b.status),
);

/** Barra fija de abajo con el ítem elegido: nombre, rareza y la acción que corresponda. */
function ItemBar({
  item,
  status,
  balance,
}: {
  item: CosmeticItem;
  status: CosmeticStatus;
  balance: number;
}) {
  const styles = useStyles();
  const t = useStrings(shopStrings);
  const names = useStrings(cosmeticStrings);
  const equip = useEquipCosmetic();
  const rarity = RARITY_COLORS[item.rarity];
  const done = () => {
    playSound('complete');
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  let action;
  if (status.kind === 'equipped') {
    // Una skin no se "saca": se elige otro avatar.
    action =
      item.kind === 'skin' ? null : (
        <Button
          label={t.unequip}
          variant="ghost"
          loading={equip.isPending}
          onPress={() => equip.mutate({ kind: item.kind, itemId: null })}
        />
      );
  } else if (status.kind === 'unlocked') {
    action = (
      <Button
        label={t.equip}
        icon={<Check color={colors.onPrimary} size={20} />}
        loading={equip.isPending}
        onPress={() => equip.mutate({ kind: item.kind, itemId: item.id }, { onSuccess: done })}
      />
    );
  } else {
    action = <CosmeticAction item={item} status={status} balance={balance} bar />;
  }

  return (
    <View style={styles.bar}>
      <View style={styles.barInfo}>
        <Text variant="heading" color="textStrong" numberOfLines={1} style={styles.shrink}>
          {names.name(item)}
        </Text>
        <Text variant="caption" style={[styles.shrink, { color: rarity }]}>
          {t.rarity[item.rarity]} · {t.source[item.source]}
          {status.kind === 'equipped' ? t.equipped : status.kind === 'unlocked' ? t.unlocked : ''}
        </Text>
      </View>
      {action}
      {equip.error ? <FormMessage tone="error" message={toUserMessage(equip.error)} /> : null}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingHorizontal: spacing.xl,
      paddingTop: spacing.xl,
      paddingBottom: spacing.sm,
    },
    content: { paddingTop: spacing.sm },
    // Opaco y de borde a borde: la grilla pasa por debajo sin verse.
    sticky: {
      gap: spacing.lg,
      marginHorizontal: -spacing.xl,
      marginBottom: -spacing.sm,
      paddingHorizontal: spacing.xl,
      paddingBottom: spacing.sm,
      backgroundColor: colors.background,
    },
    balancePressed: { opacity: 0.75 },
    balance: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.md,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.border,
    },
    tabular: { fontVariant: ['tabular-nums'] },
    tabs: {
      flexDirection: 'row',
      padding: spacing.xs,
      gap: spacing.xs,
      borderRadius: radii.pill,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    tab: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      minHeight: 40,
      borderRadius: radii.pill,
    },
    tabActive: { backgroundColor: colors.primary },
    shrink: { flexShrink: 1 },
    bar: { gap: spacing.sm },
    barInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    gridPlaceholder: { minHeight: 240 },
  }),
);
