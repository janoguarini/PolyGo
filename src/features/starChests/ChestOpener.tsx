import type { UseMutationResult } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Modal,
  Platform,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { Button, PolyCoin, Text, softPop, spacing, themedStyles } from '@/design-system';
import { AffordableNotice } from '@/features/cosmetics/AffordableNotice';
import { useTopAffordable } from '@/features/cosmetics/affordable';
import { useLocale, useStrings } from '@/i18n';
import { playSound } from '@/lib/sounds';

import { ChestArt, ChestScene } from './ChestScene';
import { starChestStrings } from './strings';

/** Lo que contesta el servidor al abrir un cofre. */
export interface OpenedChest {
  polys: number;
  balance: number;
  /** Ya estaba abierto (un reintento u otro teléfono): no volvió a pagar. */
  duplicate: boolean;
}

/**
 * Abrir cofres, a pantalla completa y de a uno. Los Polys se muestran cuando el servidor contesta: si
 * falla, el cofre queda cerrado y se puede reintentar. Es una capa sobre la pantalla que la abre: no
 * cuenta como salir de los resultados (ni dispara un anuncio).
 */
export function ChestOpener<R extends OpenedChest>({
  chests,
  open,
  onOpened,
  onClose,
}: {
  /** En el orden en que se abren; `id` es lo que recibe `open`. */
  chests: readonly { id: number; title: string }[];
  open: Pick<UseMutationResult<R, Error, number>, 'mutate' | 'isPending' | 'isError'>;
  /** Cada vez que uno se abre. */
  onOpened?: (result: R) => void;
  onClose: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(starChestStrings);
  const nf = new Intl.NumberFormat(useLocale());
  const { height } = useWindowDimensions();
  const calm = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [got, setGot] = useState<OpenedChest | null>(null);
  const [sum, setSum] = useState(0);
  const chest = chests[index]!;
  const left = chests.length - index - 1;
  const affordable = useTopAffordable(got !== null && left === 0);
  const size = height < 700 ? 200 : 250;

  // Un toque de más (o dos seguidos) no manda dos pedidos.
  const busy = useRef(false);
  const tap = () => {
    if (busy.current || got) return;
    busy.current = true;
    open.mutate(chest.id, {
      onSuccess: (result) => {
        setGot(result);
        onOpened?.(result);
        if (!result.duplicate) setSum((n) => n + result.polys);
        playSound('complete');
        if (Platform.OS !== 'web')
          void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        AccessibilityInfo.announceForAccessibility(
          `+${result.polys} Polys. ${t.balance(nf.format(result.balance))}`,
        );
      },
      onSettled: () => {
        busy.current = false;
      },
    });
  };
  const next = () => {
    setGot(null);
    setIndex(index + 1);
  };

  return (
    <Modal visible animationType={calm ? 'none' : 'fade'} onRequestClose={onClose}>
      <ChestScene>
        <Text variant="display" align="center" accessibilityRole="header" style={styles.white}>
          {chest.title}
        </Text>
        <ChestArt
          size={size}
          open={got !== null}
          name={index}
          label={t.tap}
          disabled={open.isPending}
          onPress={tap}
        />
        {got ? (
          <>
            {/* Alto fijo: lo de abajo no se mueve mientras aparece. */}
            <View style={styles.plusBox}>
              <Animated.View
                entering={calm ? undefined : softPop(80, 0.7)}
                style={styles.plus}
                accessible
                accessibilityLabel={`+${got.polys} Polys`}
              >
                <PolyCoin size={40} />
                <Text style={styles.plusText}>+{got.polys}</Text>
              </Animated.View>
            </View>
            <Text align="center" style={styles.soft}>
              {left === 0 && sum > got.polys
                ? t.balanceMore(nf.format(got.balance), nf.format(sum))
                : t.balance(nf.format(got.balance))}
            </Text>
            <View style={styles.actions}>
              {left > 0 ? (
                <Button label={t.next(left)} variant="gold" size="lg" onPress={next} />
              ) : (
                <>
                  {affordable ? (
                    // La capa se cierra antes de abrir la Tienda.
                    <AffordableNotice item={affordable} beforeOpen={onClose} />
                  ) : null}
                  <Button label={t.done} variant="gold" size="lg" onPress={onClose} />
                </>
              )}
            </View>
          </>
        ) : (
          <>
            <Text
              align="center"
              color={open.isError ? 'danger' : undefined}
              style={open.isError ? undefined : styles.soft}
              accessibilityLiveRegion="polite"
            >
              {open.isError ? t.error : t.tap}
            </Text>
            <View style={styles.actions}>
              <Button
                label={t.openIt}
                variant="gold"
                size="lg"
                loading={open.isPending}
                onPress={tap}
              />
              {/* Sin abrirlo no se pierde: queda en el perfil. */}
              <Button label={t.later} variant="ghost" onPress={onClose} />
            </View>
          </>
        )}
      </ChestScene>
    </Modal>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    // La escena es oscura en los dos temas.
    white: { color: '#FFFFFF' },
    soft: { color: '#DDD6FE' },
    plusBox: { height: 52 },
    plus: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    plusText: {
      color: '#FFC94A',
      fontSize: 44,
      lineHeight: 52,
      fontWeight: '900',
      fontVariant: ['tabular-nums'],
    },
    actions: {
      alignSelf: 'stretch',
      width: '100%',
      maxWidth: 340,
      marginHorizontal: 'auto',
      gap: spacing.md,
    },
  }),
);
