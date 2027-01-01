import { themedStyles } from '../theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useEffect, useRef, useState, type ReactNode, type Ref } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  type ScrollViewInstance,
  type ScrollViewProps,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { colors, gradients, spacing } from '../tokens';

export interface ScreenProps {
  children: ReactNode;
  scroll?: boolean;
  /** false: si el contenido entra entero, la pantalla queda fija (iOS no rebota). */
  bounceWhenFits?: boolean;
  /** Bordes con safe area; las pantallas con tab bar no necesitan 'bottom'. */
  edges?: Edge[];
  contentStyle?: ViewStyle;
  footer?: ReactNode;
  /** Pull-to-refresh (sólo con scroll). */
  onRefresh?: () => void;
  refreshing?: boolean;
  /** Ref del ScrollView (p. ej. para desplazarse a un elemento al montar). */
  scrollRef?: Ref<ScrollViewInstance>;
  /** Contenido fijo arriba del scroll (no se desplaza). */
  header?: ReactNode;
  /** Hijos que, al llegar arriba, quedan fijos mientras el resto sigue pasando por debajo. */
  stickyHeaderIndices?: number[];
  /** Contenido flotante sobre el scroll (p. ej. un botón de acceso rápido). */
  overlay?: ReactNode;
  /** Ilustración fija detrás del scroll (no recibe toques; el contenido pasa por encima). */
  background?: ReactNode;
  onScroll?: ScrollViewProps['onScroll'];
  onScrollBeginDrag?: ScrollViewProps['onScrollBeginDrag'];
  /** Cualquier toque dentro del contenido (burbujea desde los hijos; p. ej. cerrar un recuadro). */
  onTouchStart?: ScrollViewProps['onTouchStart'];
}

/** En la web (computadora) el contenido va en una columna centrada, como en el teléfono. */
const webColumn =
  Platform.OS === 'web' ? ({ width: '100%', maxWidth: 680, alignSelf: 'center' } as const) : null;

export function Screen({
  children,
  scroll = true,
  bounceWhenFits,
  edges = ['top'],
  contentStyle,
  footer,
  onRefresh,
  refreshing = false,
  scrollRef,
  header,
  stickyHeaderIndices,
  overlay,
  background,
  onScroll,
  onScrollBeginDrag,
  onTouchStart,
}: ScreenProps) {
  const styles = useStyles();
  const pull = usePullOnlyRefresh(onRefresh, refreshing);
  const content = scroll ? (
    <ScrollView
      ref={scrollRef}
      stickyHeaderIndices={stickyHeaderIndices}
      // El SafeAreaView ya aplica el margen superior; sin esto iOS lo suma otra vez dentro del scroll.
      contentInsetAdjustmentBehavior="never"
      automaticallyAdjustContentInsets={false}
      alwaysBounceVertical={bounceWhenFits}
      onScroll={onScroll}
      onScrollBeginDrag={onScrollBeginDrag}
      onTouchStart={onTouchStart}
      scrollEventThrottle={onScroll ? 32 : undefined}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={pull.refreshing}
            onRefresh={pull.onRefresh}
            tintColor={colors.primaryBright}
          />
        ) : undefined
      }
      contentContainerStyle={[styles.content, webColumn, contentStyle]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View
      style={[styles.content, styles.fill, webColumn, contentStyle]}
      onTouchStart={onTouchStart}
    >
      {children}
    </View>
  );

  return (
    <LinearGradient colors={gradients.screen} style={styles.fill}>
      <SafeAreaView edges={edges} style={styles.fill}>
        {/* También en Android: la app va de borde a borde y la ventana ya no se achica con el teclado. */}
        <KeyboardAvoidingView style={styles.fill} behavior="padding">
          {header ? Platform.OS === 'web' ? <View style={webColumn}>{header}</View> : header : null}
          <View style={styles.fill}>
            {background ? (
              <View
                style={StyleSheet.absoluteFill}
                pointerEvents="none"
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                {background}
              </View>
            ) : null}
            {content}
            {overlay}
          </View>
          {footer ? <View style={[styles.footer, webColumn]}>{footer}</View> : null}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

/**
 * La ruedita sólo aparece cuando la persona tira hacia abajo. Las pantallas pasan
 * `query.isRefetching`, que también se prende con las recargas en segundo plano (al
 * volver a la pestaña, al abrir la app, por intervalo): mostrarla ahí baja todo el
 * contenido y parece que la pantalla se recarga sola.
 */
export function usePullOnlyRefresh(onRefresh: (() => void) | undefined, refreshing: boolean) {
  const [pulled, setPulled] = useState(false);
  const sawRefreshing = useRef(false);

  useEffect(() => {
    if (!pulled) return;
    if (refreshing) {
      sawRefreshing.current = true;
      return;
    }
    if (sawRefreshing.current) {
      setPulled(false);
      return;
    }
    // La recarga no llegó a empezar (datos frescos, sin red, etc.): soltar igual.
    const t = setTimeout(() => setPulled(false), 800);
    return () => clearTimeout(t);
  }, [pulled, refreshing]);

  const handleRefresh = useCallback(() => {
    sawRefreshing.current = false;
    setPulled(true);
    onRefresh?.();
  }, [onRefresh]);

  return { refreshing: pulled, onRefresh: handleRefresh };
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    fill: { flex: 1, backgroundColor: 'transparent' },
    content: { padding: spacing.xl, gap: spacing.lg, flexGrow: 1 },
    footer: {
      paddingHorizontal: spacing.xl,
      paddingTop: spacing.md,
      paddingBottom: spacing.lg,
      gap: spacing.sm,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.border,
    },
  }),
);
