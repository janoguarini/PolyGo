import { LinearGradient } from 'expo-linear-gradient';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  BottomSheet,
  Button,
  ErrorState,
  ProgressBar,
  Text,
  colors,
  gradients,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { openLesson, useStarLessonId } from '@/features/learning/nextLesson';
import { PolyAmount } from '@/features/polys/PolyAmount';
import { useLocale, useStrings } from '@/i18n';
import { track } from '@/lib/analytics';
import { starChestAt, starChestsReached, type StarChest } from '@shared/starChests';

import { STAR_CHEST_ART } from './art';
import { useStars, type StarChests } from './api';
import { starProgress } from './lessonStars';
import { ShakingChest } from './ShakingChest';
import { StarChestOpener } from './StarChestOpener';
import { starChestStrings } from './strings';

/** Fondo de trofeo: dorado oscuro que se funde con el violeta de la app. Fijo en los dos temas. */
export const STAR_CARD = {
  colors: ['#5A3A06', '#3A1F6B', '#1A1240'] as const,
  locations: [0, 0.6, 1] as const,
  border: 'rgba(245,197,66,0.45)',
  soft: '#FDE68A',
};

/**
 * Tarjeta de estrellas del perfil: el total, la barra, lo que falta y cuál es el próximo premio; con
 * cofres listos, además, el botón para abrirlos. Con los cofres apagados muestra el total y la próxima meta, sin
 * nombrarlos. Tocarla abre la lista y «Sumar estrellas».
 */
export function StarCard() {
  const styles = useStyles();
  const t = useStrings(starChestStrings);
  const nf = new Intl.NumberFormat(useLocale());
  const stars = useStars();
  const [list, setList] = useState(false);
  // Los que se van a abrir quedan fijos al tocar el botón: la lista del servidor cambia con cada uno.
  const [opening, setOpening] = useState<StarChest[] | null>(null);
  // Desde la lista se abren recién cuando la hoja terminó de cerrarse.
  const afterList = useRef<StarChest[] | null>(null);

  if (stars.isError) return <ErrorState message={t.loadError} onRetry={stars.refetch} />;
  if (!stars.data) return <View style={styles.placeholder} />;
  const { total, chests, next } = stars.data;
  // Fuera de los botones: el React Compiler lee por adelantado lo que usan, y `chests` puede ser null.
  const waiting = chests?.ready ?? [];
  const ready = waiting.length;
  const left = next.stars - total;
  const missing = chests ? t.left(left) : t.leftStars(left, next.stars);
  const prize = chests
    ? ` ${t.nextPrize}: ${t.chestOf(nf.format(next.stars))}, +${next.polys} Polys.`
    : '';
  return (
    <View style={styles.box}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${nf.format(total)} ${t.stars(total)}. ${t.all}. ${missing}.${prize}`}
        onPress={() => {
          track('star_card_opened', { total, ready });
          setList(true);
        }}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <LinearGradient
          colors={STAR_CARD.colors}
          locations={STAR_CARD.locations}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.card}
        >
          <View style={styles.top}>
            <AppImage source={STAR_CHEST_ART.star} style={styles.star} resizeMode="contain" />
            <View style={styles.flex}>
              <Text style={styles.total}>
                {nf.format(total)}
                <Text style={styles.unit}> {t.stars(total)}</Text>
              </Text>
              <Text variant="caption" style={styles.all}>
                {t.all}
              </Text>
            </View>
          </View>
          <ProgressBar
            value={starProgress(total, next.stars)}
            height={16}
            colors={gradients.gold}
          />
          <Text style={styles.missing}>{missing}</Text>
          {chests ? (
            <View style={styles.prize}>
              <AppImage
                source={STAR_CHEST_ART.closedSmall}
                style={styles.chest}
                resizeMode="contain"
              />
              <View style={styles.flex}>
                <Text variant="caption" style={styles.all}>
                  {t.nextPrize}
                </Text>
                <Text style={styles.prizeName}>{t.chestOf(nf.format(next.stars))}</Text>
              </View>
              <PolyAmount amount={next.polys} size={20} />
            </View>
          ) : null}
        </LinearGradient>
      </Pressable>
      {ready ? (
        <Button
          label={t.open(ready)}
          variant="gold"
          size="lg"
          icon={
            <View style={styles.buttonChest}>
              <ShakingChest size={46} />
            </View>
          }
          onPress={() => setOpening(waiting)}
        />
      ) : null}
      <StarList
        visible={list}
        total={total}
        chests={chests}
        onClose={() => setList(false)}
        onOpen={() => {
          afterList.current = waiting;
          setList(false);
        }}
        onClosed={() => {
          const chosen = afterList.current;
          afterList.current = null;
          if (chosen) setOpening(chosen);
        }}
      />
      {opening ? (
        <StarChestOpener chests={opening} place="profile" onClose={() => setOpening(null)} />
      ) : null}
    </View>
  );
}

/** Cuántos cofres se muestran después del que sigue. */
const AHEAD = 2;
/** Y cuántos antes: los últimos ya alcanzados. */
const BEHIND = 3;

/** Los cofres alrededor de donde está la persona: los últimos alcanzados, el que sigue y dos más. */
function around(total: number, chests: StarChests) {
  const reached = Math.max(
    starChestsReached(total),
    ...chests.opened.map((stars) => starChestsReached(stars)),
  );
  const first = chests.ready[0];
  // El más viejo sin abrir siempre está a la vista.
  const from = Math.max(
    0,
    Math.min(reached - BEHIND, first ? starChestsReached(first.stars) - 1 : reached),
  );
  return Array.from({ length: reached + 1 + AHEAD - from }, (_, i) => starChestAt(from + i));
}

function StarList({
  visible,
  total,
  chests,
  onClose,
  onOpen,
  onClosed,
}: {
  visible: boolean;
  total: number;
  chests: StarChests | null;
  onClose: () => void;
  onOpen: () => void;
  onClosed: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(starChestStrings);
  const nf = new Intl.NumberFormat(useLocale());
  const lesson = useStarLessonId();
  return (
    <BottomSheet visible={visible} onClose={onClose} onClosed={onClosed} closeLabel={t.close}>
      <Text variant="title" align="center" accessibilityRole="header" style={styles.title}>
        {chests ? t.yourChests : t.yourStars}
      </Text>
      {chests ? (
        <View>
          {around(total, chests).map((c, i) => {
            const opened = chests.opened.includes(c.stars);
            const ready = chests.ready.some((r) => r.stars === c.stars);
            const now = !opened && (ready || c.stars === chests.next.stars);
            const name = `${nf.format(c.stars)} ${t.stars(c.stars)}`;
            const state = opened ? t.opened : ready ? t.ready : `+${c.polys} Polys`;
            return (
              <View
                key={c.stars}
                accessible
                accessibilityLabel={`${name}: ${state}`}
                style={[styles.row, i > 0 && styles.line]}
              >
                <AppImage
                  source={opened ? STAR_CHEST_ART.openSmall : STAR_CHEST_ART.closedSmall}
                  style={[styles.rowChest, opened && styles.dim]}
                  resizeMode="contain"
                />
                <Text
                  variant="bodyStrong"
                  color={now ? 'textStrong' : 'textMuted'}
                  style={styles.flex}
                >
                  {name}
                </Text>
                {opened || ready ? (
                  <Text variant="bodyStrong" color={ready ? 'gold' : 'textMuted'}>
                    {state}
                  </Text>
                ) : (
                  <PolyAmount amount={c.polys} />
                )}
              </View>
            );
          })}
        </View>
      ) : null}
      <Text align="center">{t.how}</Text>
      {chests?.ready.length ? (
        <Button label={t.open(chests.ready.length)} variant="gold" size="lg" onPress={onOpen} />
      ) : null}
      <Button
        label={t.more}
        variant={chests?.ready.length ? 'ghost' : 'gold'}
        size="lg"
        onPress={() => {
          onClose();
          openLesson(lesson);
        }}
      />
    </BottomSheet>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    box: { gap: spacing.md },
    placeholder: { height: 176, borderRadius: radii.xl, backgroundColor: colors.surface },
    pressed: { opacity: 0.9 },
    card: {
      gap: spacing.md,
      padding: spacing.lg,
      borderRadius: radii.xl,
      borderWidth: 1.5,
      borderColor: STAR_CARD.border,
      overflow: 'hidden',
    },
    top: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    star: { width: 58, height: 58, margin: -4 },
    total: {
      color: '#FFFFFF',
      fontSize: 32,
      lineHeight: 38,
      fontWeight: '900',
      fontVariant: ['tabular-nums'],
    },
    unit: { color: STAR_CARD.soft, fontSize: 16, fontWeight: '700' },
    all: { color: '#DDD6FE' },
    prize: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingTop: spacing.md,
      borderTopWidth: 1,
      borderTopColor: STAR_CARD.border,
    },
    prizeName: { color: '#FFFFFF', fontWeight: '800', fontSize: 16, lineHeight: 21 },
    chest: { width: 48, height: 48, marginVertical: -4 },
    missing: { color: STAR_CARD.soft, fontWeight: '700', fontSize: 15, lineHeight: 20 },
    buttonChest: { marginVertical: -8 },
    title: { paddingHorizontal: 40 },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 48 },
    line: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
    rowChest: { width: 38, height: 38 },
    dim: { opacity: 0.6 },
  }),
);
