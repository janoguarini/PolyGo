import { ChevronDown } from 'lucide-react-native';
import { useRef, useState, type ComponentRef } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { useLanguageName, useLanguageShortName } from '@/i18n/languages';
import { learnStrings } from '@/i18n/screens/learn';
import { popIn, useInstantPress } from '@/lib/motion';
import { useDeferredMount } from '@/lib/useDeferredMount';

import { CourseSwitcher } from './CourseSwitcher';
import { useCourseList } from './useCourseList';

/**
 * Idioma que estudias, arriba a la izquierda de Aprender y en el encabezado de Ranked (`compact`: sólo la
 * bandera, del alto de los otros botones). Al apoyar el dedo sale un globo con tus
 * cursos (cambiar o «+» para agregar otro).
 *
 * Tiene su propio estado y el globo flota (Modal): abrirlo no redibuja Aprender ni empuja el mapa
 * (antes la fila se insertaba en el encabezado, el camino se volvía a medir y saltaba el scroll).
 */
export function CourseMenu({
  language,
  compact = false,
}: {
  language: { code: string; flag: string; status?: string };
  compact?: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(learnStrings);
  const languageName = useLanguageName();
  const shortName = useLanguageShortName();
  const reduceMotion = useReducedMotion();
  // La lista queda cargada aunque el globo esté cerrado: al abrirlo ya está. Se pide un rato después de
  // abrir Aprender (son los caminos de todos los idiomas, ~885 KB): no compite con el primer dibujo.
  const warm = useDeferredMount(COURSE_LIST_WARM_DELAY_MS);
  const anchor = useRef<ComponentRef<typeof View>>(null);
  const [at, setAt] = useState<{ top: number; originX: number } | null>(null);

  const close = () => setAt(null);
  const toggle = () => {
    if (at) return close();
    anchor.current?.measureInWindow((x, y, _w, h) =>
      // El globo sale de la bandera (≈ 14 px dentro del botón).
      setAt({ top: y + h + spacing.sm, originX: x + 14 - spacing.lg }),
    );
  };
  const press = useInstantPress(toggle);
  const name = languageName(language.code);
  const beta = language.status === 'beta';

  return (
    <>
      {warm ? <CourseListWarmup /> : null}
      <View ref={anchor} collapsable={false} style={[styles.anchor, compact && styles.centered]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.studying(name, beta)}
          accessibilityHint={t.languagesHint}
          accessibilityState={{ expanded: at !== null }}
          {...press}
          hitSlop={8}
          style={({ pressed }) => [
            styles.language,
            compact && styles.compact,
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.flag, compact && styles.flagCompact]}>{language.flag}</Text>
          {/* El nombre corto («CHINO»; el entero está en la lista). Si aun así no entra, se achica. */}
          {compact ? null : (
            <Text
              variant="overline"
              color="primarySoft"
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.6}
              style={styles.name}
            >
              {shortName(language.code).toUpperCase()}
              {beta ? ' · BETA' : ''}
            </Text>
          )}
          {compact ? null : (
            <ChevronDown
              color={colors.primarySoft}
              size={14}
              style={at ? styles.chevronOpen : undefined}
            />
          )}
        </Pressable>
      </View>
      <Modal transparent visible={at !== null} animationType="none" onRequestClose={close}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={close}
          accessibilityLabel={t.hideCourses}
        />
        {at ? (
          <Animated.View
            entering={reduceMotion ? FadeIn.duration(80) : popIn}
            style={[styles.popover, { top: at.top, transformOrigin: [at.originX, 0, 0] }]}
          >
            <CourseSwitcher open onClose={close} />
          </Animated.View>
        ) : null}
      </Modal>
    </>
  );
}

/** Pausa antes de precargar la lista de cursos. */
const COURSE_LIST_WARM_DELAY_MS = 2500;

/** Mantiene cargada la lista de cursos (y los caminos de cada idioma) sin dibujar nada. */
function CourseListWarmup() {
  useCourseList();
  return null;
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    anchor: { alignSelf: 'flex-start', maxWidth: '100%' },
    language: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    centered: { alignSelf: 'center' },
    compact: {
      minHeight: 40,
      paddingHorizontal: spacing.sm + 2,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceHighlight,
      borderWidth: 1.5,
      borderColor: colors.primaryBright,
    },
    flagCompact: { fontSize: 25, lineHeight: 30 },
    flag: { fontSize: 20, lineHeight: 24 },
    name: { flexShrink: 1 },
    chevronOpen: { transform: [{ rotate: '180deg' }] },
    pressed: { opacity: 0.7 },
    popover: {
      position: 'absolute',
      left: spacing.lg,
      right: spacing.lg,
      padding: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.borderStrong,
      shadowColor: '#000',
      shadowOpacity: 0.5,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 8 },
      elevation: 16,
    },
  }),
);
