import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { checkAnswer } from '@shared/answers';
import type { Exercise, UserAnswer } from '@shared/exercises';

import {
  Button,
  MIN_TOUCH,
  Text,
  TextField,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { useStrings } from '@/i18n';
import { useTapBoard } from '@/lib/useTapBoard';

import { shuffle, shuffleDifferent } from '../random';
import { applyJaCandidate, buildJaImeIndex, jaComposition, jaImeCandidates } from '../japaneseIme';
import { applyCandidate, buildImeIndex, composition, imeCandidates } from '../pinyinIme';
import { TargetText, useSessionLanguage } from '../readings';
import { isEcho, splitReply } from '../reply';
import { prefetchSpeech, speak } from '../speech';
import { answerInputStrings } from '../strings';
import { useFit } from './fit';
import { usePinnedFooter } from './pinnedFooter';
import { PinyinCandidateBar } from './PinyinCandidateBar';
import { WordOrderBoard } from './WordOrderBoard';
import { useKeyboardVisible } from '@/lib/useKeyboardVisible';

interface Props {
  exercise: Exercise;
  /** Semilla de la sesión: misma mezcla al volver a un ejercicio dentro de la sesión. */
  seed: string;
  disabled: boolean;
  onSubmit: (answer: UserAnswer) => void;
  /**
   * Opciones en el orden que registró el servidor (exercise_presentations). Si llegan, se muestran
   * tal cual, sin volver a mezclar: lo mostrado es exactamente lo registrado.
   */
  shownOptions?: readonly string[] | null;
  /** Opción elegida (antes de comprobar): «Completar» la muestra dentro del hueco de la frase. */
  onSelect?: (value: string | null) => void;
}

/** Zona de respuesta según el tipo de ejercicio. Siempre termina con "Comprobar". */
export function AnswerInput(props: Props) {
  const { payload } = props.exercise;
  switch (payload.type) {
    case 'image_choice':
    case 'translation_choice':
    case 'fill_blank':
    case 'listen_choice':
    case 'context_choice':
      return <ChoiceInput {...props} options={payload.options} />;
    case 'translate_write':
    case 'complete_word':
    case 'short_answer':
      return <TextInputAnswer {...props} />;
    case 'order_words':
      return <OrderInput {...props} tokens={payload.tokens} />;
    case 'match_pairs':
      return <MatchInput {...props} pairs={payload.pairs} />;
  }
}

/** Hasta este largo, una opción entra cómoda en media fila (grilla 2×2). */
const GRID_MAX_CHARS = 18;

/**
 * Palabras sueltas (elige la traducción o la imagen) en tarjetas 2×2 en vez de lista, si son 4 y
 * todas cortas. Las opciones van sin emoji: la consigna ya lo muestra y emparejar dibujos regalaría
 * la respuesta.
 */
function isWordGrid(exercise: Exercise, options: readonly string[]): boolean {
  return (
    (exercise.type === 'translation_choice' || exercise.type === 'image_choice') &&
    options.length === 4 &&
    options.every((o) => o.length <= GRID_MAX_CHARS)
  );
}

/** Respuestas centradas en el espacio libre (o pegadas al enunciado) y «Comprobar» abajo, siempre a la vista. */
function AnswerLayout({
  children,
  footer,
  alignTop,
}: {
  children: ReactNode;
  footer: ReactNode;
  alignTop?: boolean;
}) {
  const styles = useStyles();
  // Respuesta escrita con el teclado abierto: más junto, así «Comprobar» entra encima del teclado.
  const keyboard = useKeyboardVisible() && alignTop;
  const compact = useFit() > 0 || keyboard;
  const pinned = usePinnedFooter(footer);
  return (
    <View style={[styles.layout, compact && styles.layoutCompact]}>
      <View style={[styles.body, alignTop && styles.bodyTop, compact && styles.bodyCompact]}>
        {children}
      </View>
      {pinned ? null : <View style={styles.footer}>{footer}</View>}
    </View>
  );
}

function ChoiceInput({
  exercise,
  seed,
  disabled,
  onSubmit,
  options,
  shownOptions,
  onSelect,
}: Props & { options: string[] }) {
  const styles = useStyles();
  const t = useStrings(answerInputStrings);
  const shuffled = useMemo(
    () => (shownOptions ? [...shownOptions] : shuffle(options, `${seed}:${exercise.id}`)),
    [shownOptions, options, seed, exercise.id],
  );
  const [selected, setSelected] = useState<string | null>(null);
  const fit = useFit();
  const grid = isWordGrid(exercise, shuffled);

  return (
    <AnswerLayout
      footer={
        <Button
          label={t.check}
          size="lg"
          disabled={disabled || selected === null}
          onPress={() => selected !== null && onSubmit({ kind: 'option', value: selected })}
        />
      }
    >
      <View style={[grid ? styles.grid : styles.options, fit === 2 && styles.optionsMinimal]}>
        {shuffled.map((option) => (
          <Pressable
            key={option}
            accessibilityRole="radio"
            accessibilityState={{ selected: selected === option, disabled }}
            disabled={disabled}
            onPress={() => {
              setSelected(option);
              onSelect?.(option);
            }}
            style={({ pressed }) => [
              styles.option,
              grid && styles.gridCard,
              [null, styles.optionCompact, styles.optionMinimal][fit],
              selected === option && styles.optionSelected,
              pressed && styles.pressed,
            ]}
          >
            <TargetText
              variant={grid ? 'heading' : 'bodyStrong'}
              color={selected === option ? 'textStrong' : 'text'}
              align="center"
            >
              {option}
            </TargetText>
          </Pressable>
        ))}
      </View>
    </AnswerLayout>
  );
}

function TextInputAnswer({ exercise, disabled, onSubmit }: Props) {
  const styles = useStyles();
  const { language, readings, jaWords } = useSessionLanguage();
  const t = useStrings(answerInputStrings);
  const fit = useFit();
  const [value, setValue] = useState('');
  // En chino se escribe el pinyin sin tonos y se eligen los caracteres en la barra de abajo (como
  // un teclado chino). El pinyin con números o marcas (ni3 hao3, nǐ hǎo) sigue valiendo.
  const ime = useMemo(
    () =>
      language.script === 'han' && readings && exercise.type !== 'complete_word'
        ? buildImeIndex(readings)
        : null,
    [language.script, readings, exercise.type],
  );
  // En japonés, igual: se escribe en romaji y se eligen las palabras (kanji, hiragana o katakana).
  const jaIme = useMemo(
    () =>
      language.script === 'ja' && jaWords && exercise.type !== 'complete_word'
        ? buildJaImeIndex(jaWords)
        : null,
    [language.script, jaWords, exercise.type],
  );
  const typing = ime ? composition(value).text : jaIme ? jaComposition(value).text : '';
  const candidates = useMemo(
    () => (ime ? imeCandidates(ime, typing) : jaIme ? jaImeCandidates(jaIme, typing) : []),
    [ime, jaIme, typing],
  );
  // «Contéstale al zorro»: tu globo, con lo que te toca decir. Copiar su pregunta se avisa una vez, antes de
  // corregir (salvo que repetirla esté bien: «Good morning!»).
  const reply = exercise.payload.type === 'short_answer' ? splitReply(exercise.payload) : null;
  const [echo, setEcho] = useState<'no' | 'shown' | 'past'>('no');
  const submit = () => {
    if (!value.trim()) return;
    const answer: UserAnswer = { kind: 'text', value };
    if (
      reply &&
      echo === 'no' &&
      isEcho(value, reply.line) &&
      !checkAnswer(exercise, answer).correct
    ) {
      setEcho('shown');
      return;
    }
    onSubmit(answer);
  };
  return (
    <AnswerLayout
      alignTop
      footer={
        <Button label={t.check} size="lg" disabled={disabled || !value.trim()} onPress={submit} />
      }
    >
      {/* Con el teclado abierto de entrada, el espacio libre lo ocupa el teclado. */}
      {reply ? (
        <View style={styles.replyTask} accessibilityLiveRegion="polite">
          <Text style={styles.replyIcon} accessible={false}>
            {echo === 'shown' ? '🦊' : '👉'}
          </Text>
          <Text variant="bodyStrong" color="gold" style={styles.replyText}>
            {echo === 'shown'
              ? t.echo
              : !reply.task
                ? t.yourTurn
                : reply.task.kind === 'hint'
                  ? t.replyHint(reply.task.text)
                  : reply.task.text}
          </Text>
        </View>
      ) : null}
      <View style={reply ? styles.replyRow : undefined}>
        <TextField
          hideLabel={reply !== null}
          label={
            exercise.type === 'complete_word'
              ? t.completeWord
              : ime
                ? t.yourAnswerChinese
                : t.yourAnswer(language)
          }
          value={value}
          onChangeText={(text) => {
            setValue(text);
            if (echo === 'shown') setEcho('past');
          }}
          editable={!disabled}
          autoFocus
          multiline={exercise.type !== 'complete_word'}
          submitBehavior="submit"
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          returnKeyType="done"
          onSubmitEditing={submit}
          placeholder={
            ime
              ? t.imePlaceholder
              : jaIme
                ? t.jaImePlaceholder
                : language.script === 'han'
                  ? t.pinyinPlaceholder
                  : reply
                    ? t.replyPlaceholder
                    : t.placeholder
          }
          style={[
            exercise.type === 'complete_word'
              ? styles.wordField
              : ime
                ? styles.hanArea
                : [styles.textArea, [null, styles.textCompact, styles.textMinimal][fit]],
            reply && styles.replyField,
          ]}
        />
        {reply ? <View style={styles.replyTail} pointerEvents="none" /> : null}
      </View>
      {ime ? (
        <PinyinCandidateBar
          candidates={candidates}
          typing={typing.trim()}
          disabled={disabled}
          onPick={(c) => setValue((v) => applyCandidate(v, c))}
        />
      ) : jaIme ? (
        <PinyinCandidateBar
          japanese
          candidates={candidates}
          typing={typing.trim()}
          disabled={disabled}
          onPick={(c) => setValue((v) => applyJaCandidate(v, c))}
        />
      ) : null}
    </AnswerLayout>
  );
}

function OrderInput({ exercise, seed, disabled, onSubmit, tokens }: Props & { tokens: string[] }) {
  const styles = useStyles();
  const t = useStrings(answerInputStrings);
  // Cada ficha se identifica por índice: puede haber palabras repetidas.
  const bankOrder = useMemo(
    () =>
      shuffleDifferent(
        tokens.map((text, index) => ({ text, index })),
        `${seed}:${exercise.id}`,
      ).map((t) => t.index),
    [tokens, seed, exercise.id],
  );
  const [chosen, setChosen] = useState<number[]>([]);
  const fit = useFit();
  const tight = fit > 0;

  return (
    <AnswerLayout
      footer={
        <Button
          label={t.check}
          size="lg"
          disabled={disabled || chosen.length !== tokens.length}
          onPress={() => onSubmit({ kind: 'tokens', value: chosen.map((i) => tokens[i]!) })}
        />
      }
    >
      {/* Tocar pone o saca; mantener apretado (o arrastrar) mueve la ficha a cualquier hueco. */}
      <WordOrderBoard
        tokens={tokens}
        bankOrder={bankOrder}
        chosen={chosen}
        onChange={setChosen}
        disabled={disabled}
        style={[styles.board, tight && styles.boardCompact]}
        answerStyle={[
          styles.sentence,
          tight && styles.sentenceCompact,
          chosen.length === 0 && styles.sentenceEmpty,
        ]}
        answerActiveStyle={styles.sentenceActive}
        bankStyle={styles.bank}
        answerLabel={t.yourSentence}
        emptyAnswer={<Text variant="caption">{t.tapInOrder}</Text>}
        caretStyle={styles.caret}
        gap={spacing.sm}
        renderToken={(label, variant, pressed) => (
          <View
            style={[
              styles.token,
              fit === 2 && styles.tokenMinimal,
              (variant === 'used' || variant === 'dragSource') && styles.tokenUsed,
              variant === 'lifted' && styles.tokenLifted,
              pressed && styles.pressed,
            ]}
          >
            <TargetText
              variant="bodyStrong"
              color={variant === 'used' ? 'textSubtle' : 'textStrong'}
            >
              {label}
            </TargetText>
          </View>
        )}
      />
    </AnswerLayout>
  );
}

/** Lo que va entre paréntesis (p. ej. «dado (give)»): en unir parejas suele delatar la respuesta. */
const PARENS = /\s*[(（][^()（）]*[)）]/g;

/**
 * Significados tal como se muestran en «Une cada palabra»: sin lo que va entre paréntesis. Si al
 * sacarlo uno queda vacío o igual a otro del mismo ejercicio, ese conserva el texto completo.
 */
export function matchMeaningLabels(meanings: readonly string[]): Record<string, string> {
  const stripped = meanings.map((m) => m.replace(PARENS, '').replace(/\s+/g, ' ').trim());
  const count = new Map<string, number>();
  for (const s of stripped) count.set(s.toLowerCase(), (count.get(s.toLowerCase()) ?? 0) + 1);
  return Object.fromEntries(
    meanings.map((m, i) => {
      const s = stripped[i]!;
      return [m, s && count.get(s.toLowerCase()) === 1 ? s : m];
    }),
  );
}

function MatchInput({
  exercise,
  seed,
  disabled,
  onSubmit,
  pairs,
}: Props & { pairs: { left: string; right: string }[] }) {
  const styles = useStyles();
  const t = useStrings(answerInputStrings);
  const { language } = useSessionLanguage();
  const fit = useFit();
  const item = [null, styles.matchCompact, styles.matchMinimal][fit];
  const column = [styles.column, fit === 2 && styles.optionsMinimal];
  // En el contenido, `left` es la palabra del idioma que se estudia y `right` su significado.
  // En pantalla van al revés: significado (idioma de la interfaz) a la izquierda y la palabra a
  // aprender a la derecha. La respuesta enviada conserva el formato { left, right } del contenido.
  const targets = useMemo(
    () =>
      shuffle(
        pairs.map((p) => p.left),
        `${seed}:${exercise.id}:l`,
      ),
    [pairs, seed, exercise.id],
  );
  const meanings = useMemo(
    () =>
      shuffle(
        pairs.map((p) => p.right),
        `${seed}:${exercise.id}:r`,
      ),
    [pairs, seed, exercise.id],
  );
  const labels = useMemo(() => matchMeaningLabels(meanings), [meanings]);
  // Las palabras suenan al tocarlas: se bajan sus audios apenas aparece el ejercicio.
  useEffect(() => {
    for (const target of targets) prefetchSpeech(target);
  }, [targets]);
  // Se puede empezar por cualquiera de las dos columnas.
  const [active, setActiveState] = useState<{ side: 'target' | 'meaning'; value: string } | null>(
    null,
  );
  /** palabra → significado */
  const [matches, setMatchesState] = useState<Record<string, string>>({});
  // Lo último que se eligió, sin esperar al render: con toques muy seguidos el segundo tiene que ver
  // la selección del primero (si no, en vez de unir la pareja, empezaba otra y se perdía un toque).
  const latest = useRef({ active, matches });
  const setActive = (next: typeof active) => {
    latest.current.active = next;
    setActiveState(next);
  };
  const setMatches = (next: Record<string, string>) => {
    latest.current.matches = next;
    setMatchesState(next);
  };
  const targetOf = Object.fromEntries(Object.entries(matches).map(([tg, mn]) => [mn, tg]));

  const link = (target: string, meaning: string) => {
    const next = Object.fromEntries(
      Object.entries(latest.current.matches).filter(([, mn]) => mn !== meaning),
    );
    setMatches({ ...next, [target]: meaning });
    setActive(null);
  };

  const pressTarget = (target: string) => {
    // Escuchar la palabra cada vez que se toca: práctica de listening.
    speak(target);
    const current = latest.current.active;
    if (current?.side === 'meaning') {
      link(target, current.value);
      return;
    }
    // Ya unida: tocarla sólo la pronuncia (antes la desunía sin querer y se armaba mal otra pareja).
    // Para cambiarla se toca el significado.
    if (latest.current.matches[target]) return;
    setActive({ side: 'target', value: target });
  };

  const pressMeaning = (meaning: string) => {
    const current = latest.current.active;
    const linked = Object.entries(latest.current.matches).find(([, mn]) => mn === meaning)?.[0];
    if (linked) {
      const { [linked]: _removed, ...rest } = latest.current.matches;
      setMatches(rest);
    }
    if (current?.side === 'target') link(current.value, meaning);
    else setActive({ side: 'meaning', value: meaning });
  };

  // Toques crudos por dedo: con dos dedos rápidos ninguno se pierde (src/lib/useTapBoard.ts).
  // En lecciones cuenta al levantar el dedo: la pantalla puede desplazarse.
  const board = useTapBoard<string>(
    (key) => {
      if (disabled) return;
      const value = key.slice(2);
      if (key.startsWith('m:')) pressMeaning(value);
      else pressTarget(value);
    },
    { fireOn: 'up' },
  );

  const isActive = (side: 'target' | 'meaning', value: string) =>
    active?.side === side && active.value === value;

  return (
    <AnswerLayout
      footer={
        <>
          <Text variant="caption" align="center">
            {t.matchHint(language)}
          </Text>
          <Button
            label={t.check}
            size="lg"
            disabled={disabled || Object.keys(matches).length !== pairs.length}
            onPress={() =>
              onSubmit({
                kind: 'pairs',
                value: Object.entries(matches).map(([left, right]) => ({ left, right })),
              })
            }
          />
        </>
      }
    >
      <View style={styles.match} {...board.boardProps}>
        <View style={column}>
          {meanings.map((meaning) => {
            const linked = targetOf[meaning];
            return (
              <View
                key={meaning}
                {...board.cellProps(`m:${meaning}`)}
                accessibilityRole="button"
                accessibilityLabel={
                  linked ? t.matchedWith(labels[meaning]!, linked) : labels[meaning]
                }
                accessibilityState={{ selected: isActive('meaning', meaning), disabled }}
                style={[
                  styles.matchItem,
                  item,
                  linked && styles.matched,
                  isActive('meaning', meaning) && styles.optionSelected,
                  board.pressed === `m:${meaning}` && styles.pressed,
                ]}
              >
                <Text variant="bodyStrong" align="center">
                  {labels[meaning]}
                </Text>
                {linked ? (
                  <TargetText variant="caption" align="center" color="primarySoft">
                    {linked}
                  </TargetText>
                ) : null}
              </View>
            );
          })}
        </View>
        <View style={column}>
          {targets.map((target) => {
            const used = Boolean(matches[target]);
            return (
              <View
                key={target}
                {...board.cellProps(`t:${target}`)}
                accessibilityRole="button"
                accessibilityLabel={target}
                accessibilityHint={t.tapToHear}
                accessibilityState={{ selected: isActive('target', target), disabled }}
                style={[
                  styles.matchItem,
                  item,
                  used && styles.tokenUsed,
                  isActive('target', target) && styles.optionSelected,
                  board.pressed === `t:${target}` && styles.pressed,
                ]}
              >
                <TargetText
                  variant="bodyStrong"
                  align="center"
                  color={used ? 'textSubtle' : 'textStrong'}
                >
                  {target}
                </TargetText>
              </View>
            );
          })}
        </View>
      </View>
    </AnswerLayout>
  );
}

/** Lado de la punta de tu globo (la misma que la del zorro). */
const TAIL = 14;

const useStyles = themedStyles(() =>
  StyleSheet.create({
    // Crecen desde su contenido (no desde 0): si el enunciado también crece, las respuestas nunca
    // quedan más chicas que lo que necesitan (no se pisan con «Comprobar»).
    layout: { flexGrow: 1, gap: spacing.xl },
    body: { flexGrow: 1, justifyContent: 'center', gap: spacing.lg },
    bodyTop: { justifyContent: 'flex-start' },
    layoutCompact: { gap: spacing.md },
    bodyCompact: { gap: spacing.sm },
    footer: { gap: spacing.md },
    textArea: {
      minHeight: 120,
      fontSize: 20,
      lineHeight: 28,
      paddingTop: spacing.lg,
      paddingBottom: spacing.lg,
      textAlignVertical: 'top',
    },
    textCompact: { minHeight: 92, paddingTop: spacing.md, paddingBottom: spacing.md },
    textMinimal: { minHeight: 64, paddingTop: spacing.md, paddingBottom: spacing.md },
    // Chino: más bajo, para que la barra de caracteres quede a la vista encima del teclado.
    hanArea: {
      minHeight: 64,
      fontSize: 24,
      lineHeight: 32,
      paddingTop: spacing.md,
      paddingBottom: spacing.md,
      textAlignVertical: 'top',
    },
    // «Contéstale al zorro»: tu globo, a la derecha y con la punta hacia ti (el del zorro, al revés).
    replyTask: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
    replyIcon: { fontSize: 18, lineHeight: 24 },
    replyText: { flex: 1 },
    replyRow: { marginLeft: spacing.xl, marginRight: spacing.sm },
    replyField: {
      borderRadius: radii.xl,
      borderColor: colors.primaryBright,
      backgroundColor: colors.surfaceHighlight,
    },
    replyTail: {
      position: 'absolute',
      right: -TAIL / 2,
      top: 24,
      width: TAIL,
      height: TAIL,
      backgroundColor: colors.surfaceHighlight,
      borderTopWidth: 1.5,
      borderRightWidth: 1.5,
      borderColor: colors.primaryBright,
      transform: [{ rotate: '45deg' }],
    },
    wordField: { fontSize: 22, lineHeight: 28, minHeight: 60, textAlign: 'center' },
    options: { gap: spacing.md },
    option: {
      minHeight: MIN_TOUCH + 20,
      justifyContent: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1.5,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
    // Dos por fila: cada tarjeta ocupa la mitad menos el hueco del medio.
    gridCard: {
      flexBasis: '40%',
      flexGrow: 1,
      minHeight: 96,
      alignItems: 'center',
      borderWidth: 2,
      borderBottomWidth: 4,
    },
    optionCompact: { minHeight: 58, paddingVertical: spacing.sm },
    optionMinimal: { minHeight: 52, paddingVertical: spacing.xs },
    optionsMinimal: { gap: spacing.sm },
    optionSelected: { borderColor: colors.primaryBright, backgroundColor: colors.surfaceHighlight },
    pressed: { opacity: 0.85 },
    sentence: {
      minHeight: 96,
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: spacing.sm,
      padding: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1.5,
      borderColor: colors.borderStrong,
      backgroundColor: colors.surface,
    },
    sentenceCompact: { minHeight: 72, padding: spacing.sm },
    sentenceEmpty: { justifyContent: 'center', borderStyle: 'dashed' },
    sentenceActive: { borderColor: colors.primaryBright },
    board: { gap: spacing.lg },
    boardCompact: { gap: spacing.md },
    caret: { backgroundColor: colors.primaryBright },
    tokenLifted: {
      borderColor: colors.primaryBright,
      backgroundColor: colors.surfaceHighlight,
      shadowColor: '#000',
      shadowOpacity: 0.35,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 6 },
    },
    bank: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center' },
    token: {
      minHeight: MIN_TOUCH + 4,
      justifyContent: 'center',
      paddingHorizontal: spacing.lg,
      borderRadius: radii.md,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.borderStrong,
    },
    tokenMinimal: { minHeight: MIN_TOUCH, paddingHorizontal: spacing.md },
    tokenUsed: { opacity: 0.35 },
    match: { flex: 1, maxHeight: 520, flexDirection: 'row', gap: spacing.md },
    column: { flex: 1, gap: spacing.md },
    // Las fichas crecen para ocupar el espacio libre, con tope para no quedar gigantes.
    matchItem: {
      flexGrow: 1,
      flexBasis: MIN_TOUCH + 20,
      maxHeight: 110,
      justifyContent: 'center',
      padding: spacing.sm,
      borderRadius: radii.md,
      borderWidth: 1.5,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    matchCompact: { flexBasis: 58, padding: spacing.xs },
    matchMinimal: { flexBasis: 52, padding: spacing.xs },
    matched: { borderColor: colors.primarySoft },
  }),
);
