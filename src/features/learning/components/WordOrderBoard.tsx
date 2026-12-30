import * as Haptics from 'expo-haptics';
import {
  type ReactNode,
  type ComponentProps,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  Animated,
  type GestureResponderEvent,
  type LayoutRectangle,
  PanResponder,
  type PanResponderGestureState,
  type PanResponderInstance,
  ScrollView,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';

/**
 * «Ordena las palabras», igual en lecciones, nivelación y Ranked:
 * - Tocar una ficha de abajo la pone al final de la frase; tocar una de la frase la saca.
 * - Mantener apretada una ficha (o arrastrarla) la levanta: se suelta en cualquier hueco de la frase
 *   para cambiar el orden, o abajo para sacarla.
 *
 * Sin dependencias nativas nuevas (sirve sin build): PanResponder + Animated de React Native.
 */

/** Variante con la que el que llama dibuja cada ficha. */
export type WordTokenVariant = 'placed' | 'bank' | 'used' | 'lifted' | 'dragSource';

/**
 * Mientras se arrastra una ficha, el ScrollView de la pantalla no debe moverse (si no, se roba el
 * gesto). Las pantallas con scroll proveen este bloqueo; sin proveedor no hace nada.
 */
export const ScrollLockContext = createContext<(locked: boolean) => void>(() => {});

/** ScrollView que se queda quieto mientras se arrastra una ficha adentro. */
export function DragScrollView(props: ComponentProps<typeof ScrollView>) {
  const [locked, setLocked] = useState(false);
  return (
    <ScrollLockContext.Provider value={setLocked}>
      <ScrollView {...props} scrollEnabled={!locked && props.scrollEnabled !== false} />
    </ScrollLockContext.Provider>
  );
}

/** Al mantener apretado este tiempo la ficha se levanta. */
const LONG_PRESS_MS = 220;
/** Si el dedo se mueve más que esto antes, también se levanta (arrastre directo). */
const MOVE_SLOP = 8;
/** Margen alrededor de la frase que todavía cuenta como «soltar en la frase». */
const ANSWER_SLACK = 28;

type Source = 'answer' | 'bank';
type Target = { kind: 'answer'; pos: number } | { kind: 'bank' };
type Measurable = { measureInWindow: (cb: (x: number, y: number) => void) => void };
type Caret = { left: number; top: number; height: number };
type DragView = {
  index: number;
  source: Source;
  target: Target | null;
  caret: Caret | null;
} | null;

interface Synced {
  chosen: readonly number[];
  onChange: (next: number[]) => void;
  disabled: boolean;
  gap: number;
  lockScroll: (locked: boolean) => void;
  setDrag: (drag: DragView) => void;
}

/**
 * Estado del gesto fuera de React (posiciones medidas, ficha levantada, timers). La pantalla lo crea
 * una vez y le pasa lo último renderizado en un efecto; los manejadores del gesto leen de acá.
 */
class DragController {
  constructor(private readonly floating: Animated.ValueXY) {}
  private board: Measurable | null = null;
  private origin = { x: 0, y: 0 };
  private answerRect: LayoutRectangle = { x: 0, y: 0, width: 0, height: 0 };
  private placedRects = new Map<number, LayoutRectangle>();
  private target: Target | null = null;
  private drag: { index: number; source: Source } | null = null;
  private synced: Synced = {
    chosen: [],
    onChange: () => {},
    disabled: false,
    gap: 8,
    lockScroll: () => {},
    setDrag: () => {},
  };

  sync(synced: Synced) {
    this.synced = synced;
  }

  setBoard(view: Measurable) {
    this.board = view;
    this.measureBoard();
  }

  measureBoard() {
    this.board?.measureInWindow((x, y) => {
      this.origin = { x, y };
    });
  }

  setAnswerRect(rect: LayoutRectangle) {
    this.answerRect = rect;
  }

  setPlacedRect(index: number, rect: LayoutRectangle) {
    this.placedRects.set(index, rect);
  }

  canTap(index: number, source: Source) {
    return !this.synced.disabled && (source === 'answer' || !this.synced.chosen.includes(index));
  }

  tap(index: number, source: Source) {
    if (!this.canTap(index, source)) return;
    const { chosen, onChange } = this.synced;
    onChange(source === 'answer' ? chosen.filter((i) => i !== index) : [...chosen, index]);
  }

  start(index: number, source: Source) {
    this.drag = { index, source };
    this.target = null;
    this.synced.lockScroll(true);
    this.measureBoard();
    this.publish();
    void Haptics.selectionAsync().catch(() => {});
  }

  move(pageX: number, pageY: number, grab: { x: number; y: number }) {
    if (!this.drag) return;
    const px = pageX - this.origin.x;
    const py = pageY - this.origin.y;
    this.floating.setValue({ x: px - grab.x, y: py - grab.y });
    const next = this.targetAt(this.drag.index, px, py);
    const prev = this.target;
    const same =
      prev?.kind === next.kind && (next.kind === 'bank' || (prev as typeof next).pos === next.pos);
    if (same) return;
    this.target = next;
    this.publish();
  }

  end(drop: boolean) {
    const drag = this.drag;
    const target = this.target;
    this.drag = null;
    this.target = null;
    this.synced.lockScroll(false);
    this.publish();
    if (!drop || !drag || !target) return;
    const { chosen, onChange } = this.synced;
    const without = chosen.filter((i) => i !== drag.index);
    if (target.kind === 'answer') {
      const next = [...without.slice(0, target.pos), drag.index, ...without.slice(target.pos)];
      if (next.length !== chosen.length || next.some((v, k) => v !== chosen[k])) {
        onChange(next);
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      }
    } else if (drag.source === 'answer') {
      onChange(without);
    }
  }

  /** Avisa a React qué se está arrastrando, a dónde caería y dónde va la marca de inserción. */
  private publish() {
    const d = this.drag;
    this.synced.setDrag(
      d ? { ...d, target: this.target, caret: this.caretFor(d.index, this.target) } : null,
    );
  }

  /** Fichas de la frase sin la levantada, con sus posiciones (si ya se midieron todas). */
  private others(index: number) {
    const list = this.synced.chosen.filter((i) => i !== index);
    const rects = list.map((i) => this.placedRects.get(i));
    return rects.every(Boolean) ? (rects as LayoutRectangle[]) : null;
  }

  /** Dónde caería la ficha si se suelta en (px, py), relativo al tablero. */
  private targetAt(index: number, px: number, py: number): Target {
    const a = this.answerRect;
    if (py < a.y - ANSWER_SLACK || py > a.y + a.height + ANSWER_SLACK) return { kind: 'bank' };
    const rects = this.others(index);
    if (!rects || rects.length === 0) return { kind: 'answer', pos: rects?.length ?? 0 };
    const minY = Math.min(...rects.map((r) => r.y));
    const maxY = Math.max(...rects.map((r) => r.y + r.height));
    const ax = px - a.x;
    const ay = Math.min(Math.max(py - a.y, minY), maxY - 1);
    for (let pos = 0; pos < rects.length; pos++) {
      const r = rects[pos]!;
      if (ay < r.y) return { kind: 'answer', pos };
      if (ay <= r.y + r.height && ax < r.x + r.width / 2) return { kind: 'answer', pos };
    }
    return { kind: 'answer', pos: rects.length };
  }

  private caretFor(index: number, target: Target | null): Caret | null {
    if (target?.kind !== 'answer') return null;
    const rects = this.others(index);
    if (!rects || rects.length === 0) return null;
    const half = this.synced.gap / 2;
    const r = rects[Math.min(target.pos, rects.length - 1)]!;
    const x = target.pos < rects.length ? r.x - half : r.x + r.width + half;
    return { left: x - 2, top: r.y, height: r.height };
  }

  /** Gesto de una ficha: tocar = poner/sacar; mantener o arrastrar = levantarla. */
  responder(index: number, source: Source, setPressed: (p: boolean) => void): PanResponderInstance {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let dragging = false;
    let moved = false;
    let grab = { x: 0, y: 0 };
    let last = { x: 0, y: 0 };
    const clearTimer = () => {
      if (timer) clearTimeout(timer);
      timer = null;
    };
    const lift = () => {
      clearTimer();
      // Las de abajo ya puestas no se levantan (su lugar es la frase).
      if (dragging || !this.canTap(index, source)) return;
      dragging = true;
      setPressed(false);
      this.start(index, source);
      this.move(last.x, last.y, grab);
    };
    const finish = (drop: boolean) => {
      clearTimer();
      setPressed(false);
      if (!dragging) return;
      dragging = false;
      this.end(drop);
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => this.canTap(index, source),
      onPanResponderGrant: (e: GestureResponderEvent) => {
        const { locationX, locationY, pageX, pageY } = e.nativeEvent;
        moved = false;
        dragging = false;
        grab = { x: locationX, y: locationY };
        last = { x: pageX, y: pageY };
        setPressed(true);
        clearTimer();
        timer = setTimeout(lift, LONG_PRESS_MS);
      },
      onPanResponderMove: (e: GestureResponderEvent, g: PanResponderGestureState) => {
        last = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY };
        if (dragging) {
          this.move(last.x, last.y, grab);
        } else if (!moved && Math.hypot(g.dx, g.dy) > MOVE_SLOP) {
          moved = true;
          lift();
        }
      },
      onPanResponderRelease: () => {
        const wasTap = !dragging && !moved;
        finish(true);
        if (wasTap) this.tap(index, source);
      },
      onPanResponderTerminate: () => finish(false),
      // Mientras se arrastra, nadie (ni el scroll) se queda con el gesto.
      onPanResponderTerminationRequest: () => !dragging,
      onShouldBlockNativeResponder: () => true,
    });
  }
}

interface Props {
  tokens: readonly string[];
  /** Orden en que se muestran las fichas de abajo (índices de `tokens`). */
  bankOrder: readonly number[];
  /** Frase armada (índices de `tokens`, en orden). */
  chosen: readonly number[];
  onChange: (next: number[]) => void;
  disabled?: boolean;
  renderToken: (label: string, variant: WordTokenVariant, pressed: boolean) => ReactNode;
  answerStyle: StyleProp<ViewStyle>;
  /** Estilo extra de la frase mientras se arrastra encima. */
  answerActiveStyle?: StyleProp<ViewStyle>;
  bankStyle: StyleProp<ViewStyle>;
  /** Lo que se ve con la frase vacía. */
  emptyAnswer?: ReactNode;
  answerLabel?: string;
  /** Color de la marca de inserción (backgroundColor). */
  caretStyle: StyleProp<ViewStyle>;
  /** Hueco horizontal entre fichas de la frase (para centrar la marca de inserción). */
  gap: number;
  style?: StyleProp<ViewStyle>;
}

export function WordOrderBoard({
  tokens,
  bankOrder,
  chosen,
  onChange,
  disabled = false,
  renderToken,
  answerStyle,
  answerActiveStyle,
  bankStyle,
  emptyAnswer,
  answerLabel,
  caretStyle,
  gap,
  style,
}: Props) {
  const lockScroll = useContext(ScrollLockContext);
  const [floating] = useState(() => new Animated.ValueXY());
  const [controller] = useState(() => new DragController(floating));
  const [drag, setDrag] = useState<DragView>(null);

  useEffect(() => {
    controller.sync({ chosen, onChange, disabled, gap, lockScroll, setDrag });
  }, [controller, chosen, onChange, disabled, gap, lockScroll]);
  // Si la pantalla se va en pleno arrastre, el scroll no queda bloqueado.
  useEffect(() => () => lockScroll(false), [lockScroll]);

  const lifted = drag ? tokens[drag.index] : null;

  return (
    <View
      style={[styles.board, style]}
      onLayout={(e) => controller.setBoard(e.currentTarget as unknown as Measurable)}
    >
      <View
        style={[answerStyle, drag?.target?.kind === 'answer' && answerActiveStyle]}
        accessibilityLabel={answerLabel}
        onLayout={(e) => controller.setAnswerRect(e.nativeEvent.layout)}
      >
        {chosen.length === 0 ? emptyAnswer : null}
        {chosen.map((index) => (
          <DragToken
            key={index}
            controller={controller}
            index={index}
            source="answer"
            label={tokens[index]!}
            disabled={disabled}
            onLayout={(rect) => controller.setPlacedRect(index, rect)}
          >
            {(pressed) =>
              renderToken(tokens[index]!, drag?.index === index ? 'dragSource' : 'placed', pressed)
            }
          </DragToken>
        ))}
        {drag?.caret ? (
          <View pointerEvents="none" style={[styles.caret, caretStyle, drag.caret]} />
        ) : null}
      </View>

      <View style={bankStyle}>
        {bankOrder.map((index) => {
          const used = chosen.includes(index);
          return (
            <DragToken
              key={index}
              controller={controller}
              index={index}
              source="bank"
              label={tokens[index]!}
              disabled={disabled || used}
            >
              {(pressed) =>
                renderToken(
                  tokens[index]!,
                  used ? 'used' : drag?.index === index ? 'dragSource' : 'bank',
                  pressed,
                )
              }
            </DragToken>
          );
        })}
      </View>

      {lifted != null ? (
        <Animated.View
          pointerEvents="none"
          style={[styles.floating, { transform: floating.getTranslateTransform() }]}
        >
          <View style={styles.liftedScale}>{renderToken(lifted, 'lifted', false)}</View>
        </Animated.View>
      ) : null}
    </View>
  );
}

function DragToken({
  controller,
  index,
  source,
  label,
  disabled,
  onLayout,
  children,
}: {
  controller: DragController;
  index: number;
  source: Source;
  label: string;
  disabled: boolean;
  onLayout?: (rect: LayoutRectangle) => void;
  children: (pressed: boolean) => ReactNode;
}) {
  const [pressed, setPressed] = useState(false);
  // Una ficha conserva su índice y su lugar (frase o banco) mientras existe: el gesto se arma una vez.
  const [responder] = useState(() => controller.responder(index, source, setPressed));
  const tap = () => controller.tap(index, source);

  return (
    <View
      {...responder.panHandlers}
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      accessibilityActions={[{ name: 'activate' }]}
      onAccessibilityAction={tap}
      onLayout={onLayout ? (e) => onLayout(e.nativeEvent.layout) : undefined}
      // Para tests (fireEvent.press): tocar = poner o sacar, como el dedo.
      {...({ onPress: tap } as object)}
    >
      {children(pressed)}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { gap: 16 },
  caret: { position: 'absolute', width: 4, borderRadius: 2 },
  floating: { position: 'absolute', left: 0, top: 0, zIndex: 20, elevation: 20 },
  liftedScale: { transform: [{ scale: 1.08 }] },
});
