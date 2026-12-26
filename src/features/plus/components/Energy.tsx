import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ChevronRight, CloudOff, Infinity as InfinityIcon, Zap } from 'lucide-react-native';
import { useRef, useState, type ComponentRef } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import type { EnergyView } from '@shared/energy';

import { Button, Card, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { getStrings, useStrings } from '@/i18n';

import { useEnergy } from '../api';
import { plusHref, type PlusSource } from '../plusLink';
import { energyStrings, energyWait } from '../strings';
import { AdEnergyButton } from './AdEnergyButton';
import { PlusBadge } from './PlusBadge';

/** Texto de estado: «Llena», «Próxima en 2 h 10 min». */
export function energyStatusText(view: EnergyView): string {
  const t = getStrings(energyStrings);
  if (view.plus) return t.statusPlus;
  if (view.msToNext === null) return t.statusFull;
  const next = t.statusNext(energyWait(view.msToNext));
  return view.energy === 0 ? t.statusEmpty(next) : next;
}

export function energyA11yLabel(view: EnergyView): string {
  const t = getStrings(energyStrings);
  if (view.plus) return t.a11yPlus;
  return t.a11y(view.energy, view.max, energyStatusText(view));
}

/** Chip de energía del encabezado de Aprender. Al tocarlo abre/cierra la explicación. */
export function EnergyChip({ open, onPress }: { open: boolean; onPress: () => void }) {
  const styles = useStyles();
  const t = useStrings(energyStrings);
  const { view, isError } = useEnergy();
  const empty = view && !view.plus && view.energy === 0;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={view ? energyA11yLabel(view) : t.chipLabel}
      accessibilityHint={open ? t.chipHideHint : t.chipShowHint}
      accessibilityState={{ expanded: open }}
      hitSlop={8}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        empty && styles.chipEmpty,
        open && styles.chipOpen,
        pressed && styles.pressed,
      ]}
    >
      <Zap
        color={empty ? colors.textSubtle : colors.info}
        fill={empty ? 'transparent' : colors.info}
        size={18}
      />
      {view?.plus ? (
        <InfinityIcon color={colors.info} size={18} />
      ) : (
        <Text variant="bodyStrong" color={empty ? 'textMuted' : 'info'} style={styles.amount}>
          {view ? view.energy : isError ? '!' : '–'}
        </Text>
      )}
    </Pressable>
  );
}

/**
 * Chip de energía con su globo: al tocarlo, el panel aparece al instante flotando debajo del chip
 * (sin mover la pantalla). El estado abierto vive acá, no en la pantalla de Aprender: abrirlo no
 * vuelve a dibujar el mapa de lecciones, que era lo que lo hacía lento.
 */
export function EnergyButton() {
  const styles = useStyles();
  const t = useStrings(energyStrings);
  const anchor = useRef<ComponentRef<typeof View>>(null);
  const [top, setTop] = useState<number | null>(null);
  const close = () => setTop(null);
  const open = () => {
    const node = anchor.current;
    if (!node) return;
    node.measureInWindow((_x, y, _w, h) => setTop(y + h + 8));
  };
  return (
    <>
      <View ref={anchor} collapsable={false}>
        <EnergyChip open={top !== null} onPress={top === null ? open : close} />
      </View>
      <Modal transparent visible={top !== null} animationType="none" onRequestClose={close}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={close}
          accessibilityLabel={t.chipHideHint}
        />
        {top !== null ? (
          <Animated.View
            entering={FadeIn.duration(120)}
            style={[styles.popover, { top }]}
            pointerEvents="box-none"
          >
            <EnergyPanel onNavigate={close} />
          </Animated.View>
        ) : null}
      </Modal>
    </>
  );
}

/** Barra de unidades (5 segmentos). */
function EnergyPips({ view }: { view: EnergyView }) {
  const styles = useStyles();
  return (
    <View style={styles.pips} importantForAccessibility="no-hide-descendants">
      {Array.from({ length: view.max }, (_, i) => (
        <View key={i} style={[styles.pip, i < view.energy && styles.pipOn]} />
      ))}
    </View>
  );
}

/**
 * Energía: cuánta hay y cuándo vuelve (las barras lo explican, sin reglas en texto) y un solo llamado:
 * «¿Quieres energía ilimitada?», que lleva a PolyGo Plus.
 */
export function EnergyPanel({
  compact = false,
  source = 'energy_panel',
  onNavigate,
}: {
  /** Desde dónde se abre Plus (analítica). */
  source?: PlusSource;
  compact?: boolean;
  /** Se llama antes de ir a otra pantalla (p. ej. cerrar el globo que lo contiene). */
  onNavigate?: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(energyStrings);
  const { view, isPending, isError, isStale, refetch } = useEnergy();

  if (isPending) {
    return (
      <Card style={styles.panel}>
        <Text color="textMuted">{t.loading}</Text>
      </Card>
    );
  }
  if (isError || !view) {
    return (
      <Card style={styles.panel}>
        <View style={styles.row}>
          <CloudOff color={colors.danger} size={20} />
          <Text variant="bodyStrong" color="danger" style={styles.flex}>
            {t.errorTitle}
          </Text>
        </View>
        <Text variant="caption">{t.errorBody}</Text>
        <Button label={t.retry} variant="secondary" onPress={refetch} />
      </Card>
    );
  }

  return (
    <Card style={styles.panel}>
      <View style={styles.row} accessible accessibilityLabel={energyA11yLabel(view)}>
        <Zap color={colors.info} fill={colors.info} size={22} />
        <View style={styles.flex}>
          <Text variant="heading">{view.plus ? t.unlimited : t.amount(view.energy, view.max)}</Text>
          <Text variant="caption" color={view.energy === 0 && !view.plus ? 'streak' : 'textMuted'}>
            {energyStatusText(view)}
          </Text>
        </View>
        {view.plus ? <PlusBadge /> : null}
      </View>
      {view.plus ? null : <EnergyPips view={view} />}
      {isStale ? (
        <View style={styles.row}>
          <CloudOff color={colors.textMuted} size={16} />
          <Text variant="caption" style={styles.flex}>
            {t.stale}
          </Text>
        </View>
      ) : null}
      {/* Sin Plus y con la energía sin llenar: un video da +1 (lo acredita el servidor). */}
      {view.plus ? null : <AdEnergyButton view={view} />}
      {/* Las barras ya explican la energía: sólo un llamado a Plus (sin reglas en texto). */}
      {view.plus ? null : (
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={t.plusLinkA11y}
          onPress={() => {
            onNavigate?.();
            router.push(plusHref(source));
          }}
          style={({ pressed }) => [pressed && styles.pressed]}
        >
          <LinearGradient
            colors={['#8B5CF6', '#6D28D9']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.plusCta}
          >
            <Zap color="#FFE066" fill="#FFE066" size={18} />
            <Text variant="bodyStrong" style={styles.plusCtaText}>
              {t.plusLink}
            </Text>
            <ChevronRight color="#FFFFFF" size={18} />
          </LinearGradient>
        </Pressable>
      )}
    </Card>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xxs,
      paddingVertical: spacing.xxs,
      paddingHorizontal: spacing.sm,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.border,
    },
    chipEmpty: { borderColor: colors.borderStrong },
    chipOpen: { borderColor: colors.info },
    amount: { fontVariant: ['tabular-nums'] },
    pressed: { opacity: 0.75 },
    panel: { gap: spacing.sm },
    popover: {
      position: 'absolute',
      left: spacing.lg,
      right: spacing.lg,
      shadowColor: '#000',
      shadowOpacity: 0.5,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 8 },
      elevation: 16,
    },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    flex: { flex: 1 },
    pips: { flexDirection: 'row', gap: spacing.xs },
    pip: {
      flex: 1,
      height: 8,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceHighlight,
    },
    pipOn: { backgroundColor: colors.info },
    plusCta: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      minHeight: 46,
      paddingHorizontal: spacing.md,
      borderRadius: radii.pill,
    },
    plusCtaText: { color: '#FFFFFF', fontWeight: '800' },
  }),
);
