import * as Haptics from 'expo-haptics';
import { Check, ChevronDown, ChevronRight } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { languageConfig } from '@shared/languages';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { useLanguageName } from '@/i18n/languages';

import {
  initiallyOpen,
  levelRange,
  toggleSection,
  type PickerCourse,
  type PickerSection,
} from './picker';
import { coursePickerStrings } from './strings';

/**
 * Selector de cursos agrupado por idioma de origen (picker.ts), en acordeón: la sección del idioma de
 * la interfaz abierta arriba y las demás cerradas debajo (tocar el título las abre o cierra; puede
 * haber varias abiertas). Cada curso muestra bandera, idioma y niveles; los tuyos van marcados.
 *
 * Jerarquía visual: cada idioma de origen es un bloque propio (barra violeta llena con la bandera
 * grande y, debajo, sus cursos dentro del mismo recuadro), así se ve de un vistazo dónde termina un
 * grupo y empieza «Idiomas para hablantes de …» del siguiente.
 *
 * Lo usan el registro (elige un curso: `selectedCode`) y «Agregar curso» en «Tus cursos» (tocar uno
 * tuyo te pasa a ese curso; uno nuevo abre por dónde empezar). Qué pasa al tocar lo decide `onPick`.
 */
export function CoursePicker({
  sections,
  onPick,
  selectedCode = null,
}: {
  sections: readonly PickerSection[];
  onPick: (course: PickerCourse) => void;
  /** Curso elegido (registro): se resalta con un tilde. */
  selectedCode?: string | null;
}) {
  const styles = useStyles();
  const t = useStrings(coursePickerStrings);
  const [open, setOpen] = useState(() => initiallyOpen(sections));

  return (
    <View style={styles.list}>
      {sections.map((section) => {
        const expanded = open.has(section.source);
        const title = t.section[section.source];
        return (
          <View key={section.source} style={[styles.section, expanded && styles.sectionOpen]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t.sectionA11y(title, section.courses.length)}
              accessibilityHint={t.expandHint}
              accessibilityState={{ expanded }}
              onPress={() => {
                void Haptics.selectionAsync();
                setOpen((o) => toggleSection(o, section.source));
              }}
              style={({ pressed }) => [
                styles.header,
                expanded && styles.headerOpen,
                pressed && styles.headerPressed,
              ]}
            >
              <View style={styles.sourceFlagBox}>
                <Text style={styles.sourceFlag}>{languageConfig(section.source).flag}</Text>
              </View>
              <View style={styles.flex}>
                <Text variant="heading" color="textStrong">
                  {title}
                </Text>
                <Text variant="caption" color="primarySoft">
                  {t.courseCount(section.courses.length)}
                </Text>
              </View>
              <View style={styles.chevronBox}>
                <ChevronDown
                  color={colors.textStrong}
                  size={20}
                  style={expanded ? styles.chevronOpen : undefined}
                />
              </View>
            </Pressable>
            {expanded ? (
              <View style={styles.courses}>
                {section.courses.map((c) => (
                  <CourseOption
                    key={c.course.code}
                    course={c}
                    selected={selectedCode === c.course.code}
                    onPress={() => onPick(c)}
                  />
                ))}
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

function CourseOption({
  course,
  selected,
  onPress,
}: {
  course: PickerCourse;
  selected: boolean;
  onPress: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(coursePickerStrings);
  const languageName = useLanguageName();
  const name = languageName(course.course.target);
  const levels = levelRange(course.levels);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t.courseA11y(name, levels, course.mine)}
      accessibilityState={{ selected }}
      onPress={() => {
        void Haptics.selectionAsync();
        onPress();
      }}
      style={({ pressed }) => [
        styles.row,
        (selected || course.active) && styles.rowSelected,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.flagBox}>
        <Text style={styles.flagText}>{course.language.flag}</Text>
      </View>
      <View style={styles.flex}>
        <Text variant="bodyStrong" color="textStrong" numberOfLines={1}>
          {name}
        </Text>
        <Text variant="caption" color="primarySoft" numberOfLines={1}>
          {levels}
        </Text>
      </View>
      {course.mine ? (
        <View style={styles.minePill}>
          <Check color={colors.success} size={14} strokeWidth={3} />
          <Text variant="caption" color="success" numberOfLines={1}>
            {course.active ? t.active : t.mine}
          </Text>
        </View>
      ) : selected ? (
        <View style={styles.check}>
          <Check color={colors.onPrimary} size={16} strokeWidth={3} />
        </View>
      ) : (
        <ChevronRight color={colors.textMuted} size={18} />
      )}
    </Pressable>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    // Entre un idioma de origen y el siguiente, aire de sobra: son bloques distintos.
    list: { gap: spacing.xxl },
    // El bloque entero: la barra del idioma de origen arriba y sus cursos adentro.
    section: {
      borderRadius: radii.xl,
      borderWidth: 1.5,
      borderColor: colors.borderStrong,
      backgroundColor: colors.backgroundDeep,
      overflow: 'hidden',
    },
    sectionOpen: { borderColor: colors.primaryBright },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: 72,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      backgroundColor: colors.surfaceRaised,
    },
    // Abierto: barra violeta llena, claramente distinta de las tarjetas de curso de abajo.
    headerOpen: { backgroundColor: colors.brandSolid },
    headerPressed: { opacity: 0.85 },
    sourceFlagBox: {
      width: 48,
      height: 48,
      borderRadius: radii.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.inset,
    },
    sourceFlag: { fontSize: 30, lineHeight: 36 },
    chevronBox: {
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.inset,
    },
    chevronOpen: { transform: [{ rotate: '180deg' }] },
    // Los cursos, metidos dentro del bloque (con margen), más livianos que la barra.
    courses: { gap: spacing.sm, padding: spacing.md },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: 64,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    rowSelected: { borderColor: colors.primaryBright, backgroundColor: colors.surfaceHighlight },
    pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
    flagBox: {
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceRaised,
    },
    flagText: { fontSize: 28, lineHeight: 34 },
    minePill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xxs,
      maxWidth: 140,
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
    },
    check: {
      width: 26,
      height: 26,
      borderRadius: 13,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primaryBright,
    },
  }),
);
