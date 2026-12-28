import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Check, ChevronRight, Crown, Lock, Plus } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Button, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import {
  widgetFlame,
  widgetFlameOff,
  widgetStreakDone,
  widgetStreakPending,
} from '@/design-system/imageData.generated';
import { useLearningSummary, useWordOfTheDay } from '@/features/learning/hooks';
import { usePlus } from '@/features/plus/api';
import { PLUS_INK } from '@/features/plus/components/GoldButton';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';

import { WIDGET_CONTENT_OPTIONS } from './content';
import { useSetWidgetContent, useWidgetContentPref } from './preferences';
import { widgetStrings } from './strings';
import { widgetsSupported } from './sync';
import { AppImage } from '@/design-system/components/AppImage';
import { plusHref } from '@/features/plus/plusLink';

/** Colores del widget «Racha» (los mismos de src/widgets/PolygoStreak.*). */
const FLAME_ON = '#FF9600';
const FLAME_OFF = '#D9D5E4';

/** En iOS «Palabra» va en la pantalla bloqueada; en Android, en inicio (no hay otra opción). */
const WORD_ON_LOCK_SCREEN = Platform.OS === 'ios';

/**
 * Widgets en la pestaña Repaso. Que se entienda con la imagen: la Racha real (zorro feliz o triste,
 * fuego naranja o gris) y la Palabra donde va a estar (pantalla bloqueada en iOS, inicio en Android).
 * Un botón abre la guía (ni iOS ni Android dejan que la app agregue widgets sola). Sin Plus, una línea
 * que invita a «cada hora + elegir»; con Plus, el selector de palabras.
 */
export function WidgetsCard() {
  const styles = useStyles();
  const t = useStrings(widgetStrings);
  const plus = usePlus() === true;
  const [guide, setGuide] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text variant="heading" color="textStrong" accessibilityRole="header">
          {t.cardTitle}
        </Text>
        <Text variant="caption" color="text">
          {t.cardSubtitle}
        </Text>
      </View>

      <View style={styles.previews}>
        <StreakPreview />
        <WordPreview plus={plus} />
      </View>

      {widgetsSupported ? (
        <Button
          label={t.add}
          size="lg"
          icon={<Plus color={colors.onPrimary} size={20} />}
          onPress={() => setGuide(true)}
        />
      ) : (
        <Text variant="caption" color="streak" align="center" style={styles.bold}>
          {t.unavailable}
        </Text>
      )}

      {plus ? <ContentChips /> : <PlusPitch />}

      <GuideSheet visible={guide} onClose={() => setGuide(false)} />
    </View>
  );
}

/** El widget «Racha» como lo vas a ver hoy: tu número y el zorro feliz o triste. */
function StreakPreview() {
  const styles = useStyles();
  const t = useStrings(widgetStrings);
  const summary = useLearningSummary().data;
  const days = summary?.streak_days ?? 0;
  const done = Boolean(summary?.active_today);
  const color = done ? FLAME_ON : FLAME_OFF;
  return (
    <View style={styles.previewCol}>
      <View
        style={styles.tile}
        accessible
        accessibilityLabel={`${t.streakName}: ${days} ${t.streakDays(days)}`}
      >
        <AppImage
          source={done ? widgetStreakDone : widgetStreakPending}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
        />
        <View style={styles.streakOverlay}>
          <View style={styles.streakRow}>
            <AppImage source={done ? widgetFlame : widgetFlameOff} style={styles.flame} />
            <Text style={[styles.streakNumber, { color }]}>{days}</Text>
          </View>
          <Text style={[styles.streakLabel, { color }]} numberOfLines={1}>
            {t.streakDays(days)}
          </Text>
        </View>
      </View>
      <PreviewCaption name={t.streakName} place={t.placeHome} />
    </View>
  );
}

/** El widget «Palabra» donde va a estar, con la palabra del día real si ya cargó. */
function WordPreview({ plus }: { plus: boolean }) {
  const styles = useStyles();
  const t = useStrings(widgetStrings);
  const word = useWordOfTheDay().data;
  const text = word?.text ?? 'hello';
  const translation = word?.translation_es ?? 'hola';
  return (
    <View style={styles.previewCol}>
      {WORD_ON_LOCK_SCREEN ? (
        <LinearGradient
          colors={['#4C2AA8', '#160C3A']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0.6, y: 1 }}
          style={[styles.tile, styles.lockTile]}
          accessible={false}
        >
          <Lock color="rgba(255,255,255,0.85)" size={12} />
          <Text style={styles.lockTime}>9:41</Text>
          <View style={styles.lockWidget}>
            <Text style={styles.lockLabel} numberOfLines={1}>
              {t.previewDaily}
            </Text>
            <Text style={styles.lockWord} numberOfLines={1} adjustsFontSizeToFit>
              {text}
            </Text>
            <Text style={styles.lockSub} numberOfLines={1}>
              {translation}
            </Text>
          </View>
        </LinearGradient>
      ) : (
        <LinearGradient
          colors={['#5B2BC2', '#2A1566']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.tile, styles.homeTile]}
          accessible={false}
        >
          <Text style={styles.homeLabel}>{t.previewDaily}</Text>
          <Text style={styles.homeWord} numberOfLines={1} adjustsFontSizeToFit>
            {text}
          </Text>
          <Text style={styles.homeSub} numberOfLines={1}>
            {translation}
          </Text>
        </LinearGradient>
      )}
      <PreviewCaption
        name={t.wordName}
        place={WORD_ON_LOCK_SCREEN ? t.placeLock : t.placeHome}
        note={plus ? t.wordPlus : t.wordFree}
        plusNote={plus ? null : t.wordPlus}
      />
    </View>
  );
}

/** Nombre del widget, dónde va y (opcional) cada cuánto cambia: gratis «1 por día», Plus «cada hora». */
function PreviewCaption({
  name,
  place,
  note,
  plusNote,
}: {
  name: string;
  place: string;
  note?: string;
  plusNote?: string | null;
}) {
  const styles = useStyles();
  return (
    <View style={styles.caption}>
      <View style={styles.captionRow}>
        <Text variant="caption" color="textStrong" style={styles.bold}>
          {name}
        </Text>
        <View style={styles.placePill}>
          <Text style={styles.placeText}>{place}</Text>
        </View>
      </View>
      {note ? (
        <View style={styles.captionRow}>
          <Text variant="caption" color="textMuted">
            {note}
          </Text>
          {plusNote ? (
            <View style={styles.plusPill}>
              <Crown color={PLUS_INK} size={10} />
              <Text style={styles.plusPillText}>{plusNote}</Text>
            </View>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

/** Sin Plus: una sola línea que cuenta el diferencial y lleva a Plus. */
function PlusPitch({ onOpen }: { onOpen?: () => void }) {
  const styles = useStyles();
  const t = useStrings(widgetStrings);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t.plusPitch}
      onPress={() => {
        onOpen?.();
        router.push(plusHref('widgets'));
      }}
      style={({ pressed }) => [styles.pitch, pressed && styles.pressed]}
    >
      <View style={styles.pitchIcon}>
        <Crown color={PLUS_INK} size={16} />
      </View>
      <Text color="textStrong" style={styles.pitchText}>
        {t.plusPitch}
      </Text>
      <ChevronRight color={colors.gold} size={18} />
    </Pressable>
  );
}

/** Con Plus: qué palabras muestra «Palabra». */
function ContentChips() {
  const styles = useStyles();
  const t = useStrings(widgetStrings);
  const current = useWidgetContentPref().data ?? 'mixed';
  const setPref = useSetWidgetContent();
  return (
    <View style={styles.pickerBlock}>
      <Text variant="caption" color="textStrong" style={styles.bold}>
        {t.pickerTitle}
      </Text>
      <View style={styles.chips}>
        {WIDGET_CONTENT_OPTIONS.map((o) => {
          const selected = current === o.id;
          return (
            <Pressable
              key={o.id}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={`${t.options[o.id].title}. ${t.options[o.id].caption}`}
              onPress={() => setPref.mutate(o.id)}
              style={({ pressed }) => [
                styles.chip,
                selected && styles.chipOn,
                pressed && styles.pressed,
              ]}
            >
              {selected ? <Check color={colors.onPrimary} size={14} strokeWidth={3} /> : null}
              <Text style={[styles.chipText, selected && styles.chipTextOn]} color="textStrong">
                {t.options[o.id].title}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/**
 * Guía corta: en iOS, dos bloques (Racha en inicio, Palabra en bloqueo); en Android, uno. `full`
 * (pestaña Coach): además cómo se ve cada uno y, con Plus, qué palabras muestra.
 */
export function GuideSheet({
  visible,
  onClose,
  full = false,
}: {
  visible: boolean;
  onClose: () => void;
  full?: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(widgetStrings);
  const plus = usePlus() === true;
  // Completa: se elige un widget tocándolo y se ven sus pasos.
  const [picked, setPicked] = useState<'word' | 'streak'>('word');
  useEffect(() => {
    if (visible && full) track('widget_guide_opened', { widget: picked });
  }, [visible, full, picked]);
  const streakBlock = { title: `${t.streakName} · ${t.placeHome}`, steps: t.guide.ios.streak };
  const wordBlock = { title: `${t.wordName} · ${t.placeLock}`, steps: t.guide.ios.word };
  const blocks = WORD_ON_LOCK_SCREEN
    ? full
      ? [picked === 'word' ? wordBlock : streakBlock]
      : [streakBlock, wordBlock]
    : [{ title: `${t.streakName} + ${t.wordName} · ${t.placeHome}`, steps: t.guide.android }];
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => undefined}>
          <ScrollView style={styles.sheetScroll} contentContainerStyle={styles.sheetContent}>
            <Text variant="heading" color="textStrong" accessibilityRole="header">
              {t.guideTitle}
            </Text>
            {full ? (
              <View style={styles.previews}>
                {(['word', 'streak'] as const).map((id) => (
                  <Pressable
                    key={id}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: picked === id }}
                    accessibilityLabel={id === 'word' ? t.wordName : t.streakName}
                    onPress={() => setPicked(id)}
                    style={[styles.pick, picked === id && styles.picked]}
                  >
                    {id === 'word' ? <WordPreview plus={plus} /> : <StreakPreview />}
                  </Pressable>
                ))}
              </View>
            ) : null}
            {full && !widgetsSupported ? (
              <Text variant="caption" color="streak" align="center" style={styles.bold}>
                {t.unavailable}
              </Text>
            ) : null}
            {blocks.map((block) => (
              <View key={block.title} style={styles.guideBlock}>
                <Text variant="caption" color="primary" style={styles.bold}>
                  {block.title}
                </Text>
                {block.steps.map((step, i) => (
                  <View key={i} style={styles.step}>
                    <View style={styles.stepNumber}>
                      <Text style={styles.stepNumberText}>{i + 1}</Text>
                    </View>
                    <Text color="textStrong" style={styles.stepText}>
                      {step}
                    </Text>
                  </View>
                ))}
              </View>
            ))}
            {full ? plus ? <ContentChips /> : <PlusPitch onOpen={onClose} /> : null}
          </ScrollView>
          <Button label={t.guideDone} onPress={onClose} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const shadow = {
  textShadowColor: 'rgba(42,17,112,0.75)',
  textShadowOffset: { width: 0, height: 1 },
  textShadowRadius: 4,
};

const useStyles = themedStyles(() =>
  StyleSheet.create({
    bold: { fontWeight: '700' },
    pressed: { opacity: 0.8 },
    card: {
      gap: spacing.md,
      padding: spacing.lg,
      borderRadius: radii.xl,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    header: { gap: 2 },
    previews: { flexDirection: 'row', gap: spacing.md },
    pick: {
      flex: 1,
      padding: spacing.xs,
      borderRadius: 28,
      borderWidth: 2,
      borderColor: 'transparent',
    },
    picked: { borderColor: colors.gold },
    previewCol: { flex: 1, gap: spacing.xs },
    tile: {
      width: '100%',
      aspectRatio: 1,
      borderRadius: 24,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.14)',
    },
    // Racha
    streakOverlay: { padding: spacing.sm + 2, alignItems: 'center' },
    streakRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    flame: { width: 22, height: 22 },
    streakNumber: { fontSize: 26, lineHeight: 30, fontWeight: '900', ...shadow },
    streakLabel: { fontSize: 11, fontWeight: '800', ...shadow },
    // Palabra en la pantalla bloqueada (iOS)
    lockTile: { alignItems: 'center', paddingTop: spacing.sm, gap: 2 },
    lockTime: { color: '#FFFFFF', fontSize: 36, lineHeight: 40, fontWeight: '300' },
    lockWidget: {
      width: '86%',
      marginTop: spacing.xs,
      paddingHorizontal: 8,
      paddingVertical: 6,
      borderRadius: 12,
      backgroundColor: 'rgba(255,255,255,0.16)',
    },
    lockLabel: {
      color: 'rgba(255,255,255,0.75)',
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 0.6,
    },
    lockWord: { color: '#FFFFFF', fontSize: 16, lineHeight: 19, fontWeight: '900' },
    lockSub: { color: 'rgba(255,255,255,0.85)', fontSize: 11, fontWeight: '600' },
    // Palabra en inicio (Android)
    homeTile: { padding: spacing.md, justifyContent: 'center', gap: 2 },
    homeLabel: {
      color: 'rgba(255,255,255,0.75)',
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1,
    },
    homeWord: { color: '#FFFFFF', fontSize: 24, lineHeight: 28, fontWeight: '900' },
    homeSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: '600' },
    // Pie de cada vista previa
    caption: { gap: 2, paddingHorizontal: 2 },
    captionRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
    placePill: {
      paddingHorizontal: 7,
      paddingVertical: 2,
      borderRadius: radii.pill,
      backgroundColor: colors.inset,
    },
    placeText: { fontSize: 11, fontWeight: '700', color: colors.text },
    plusPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: radii.pill,
      backgroundColor: colors.gold,
    },
    plusPillText: { fontSize: 10, fontWeight: '900', color: PLUS_INK },
    // Invitación a Plus
    pitch: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      padding: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1,
      borderColor: colors.gold,
      backgroundColor: colors.inset,
    },
    pitchIcon: {
      width: 30,
      height: 30,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.gold,
    },
    pitchText: { flex: 1, fontSize: 14, lineHeight: 19, fontWeight: '700' },
    // Selector (Plus)
    pickerBlock: { gap: spacing.xs },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: spacing.md,
      paddingVertical: 8,
      borderRadius: radii.pill,
      backgroundColor: colors.inset,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    chipText: { fontSize: 14, fontWeight: '700' },
    chipTextOn: { color: colors.onPrimary },
    // Guía
    backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' },
    sheet: {
      maxHeight: '90%',
      gap: spacing.md,
      padding: spacing.xl,
      paddingBottom: spacing.xl * 1.5,
      borderTopLeftRadius: radii.xl,
      borderTopRightRadius: radii.xl,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    sheetScroll: { flexShrink: 1 },
    sheetContent: { gap: spacing.md },
    guideBlock: { gap: spacing.sm },
    step: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    stepNumber: {
      width: 28,
      height: 28,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.gold,
    },
    stepNumberText: { color: PLUS_INK, fontWeight: '900', fontSize: 14 },
    stepText: { flex: 1, fontSize: 15, lineHeight: 20, fontWeight: '600' },
  }),
);
