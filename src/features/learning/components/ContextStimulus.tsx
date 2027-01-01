import { Pause, Turtle, Volume2 } from 'lucide-react-native';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import type {
  ContextStimulus as Stimulus,
  ListeningStimulus,
  ReadingStimulus,
  StimulusVisual,
} from '@shared/exercises';

import { Avatar, MIN_TOUCH, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import { TargetText, useSessionLanguage } from '../readings';
import { speakDialogue } from '../speech';
import { stimulusImageSource } from '../stimulusImages';
import { stimulusStrings } from '../strings';
import { useFit } from './fit';

/**
 * Último estímulo de audio que sonó solo. Las preguntas de un mismo audio comparten el estímulo: suena
 * solo al llegar a la primera; en las siguientes se repite con el botón.
 */
let lastAutoplayed: string | null = null;

/** Sólo para pruebas. */
export function resetStimulusAutoplay() {
  lastAutoplayed = null;
}

/**
 * Estímulo de comprensión en contexto (fase C): el texto para leer o el mensaje para escuchar, bien
 * separado de la pregunta. En escucha, la transcripción se muestra recién después de responder
 * (`answered`): antes invalidaría la evaluación.
 */
export function ContextStimulus({
  stimulus,
  question,
  answered,
  noAudio = false,
}: {
  stimulus: Stimulus;
  question: string;
  answered: boolean;
  /** «Ahora no puedo escuchar»: no suena solo y la transcripción se ve desde el principio. */
  noAudio?: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(stimulusStrings);
  return (
    <View style={styles.wrapper}>
      <Text variant="caption">{stimulus.setting}</Text>
      {stimulus.kind === 'reading' ? (
        <ReadingCard stimulus={stimulus} answered={answered} />
      ) : (
        <ListeningCard stimulus={stimulus} answered={answered} noAudio={noAudio} />
      )}
      <View style={styles.question} accessibilityRole="header">
        <Text variant="overline" color="primarySoft">
          {t.question}
        </Text>
        <Text variant="heading" color="textStrong">
          {question}
        </Text>
      </View>
    </View>
  );
}

function ReadingCard({ stimulus, answered }: { stimulus: ReadingStimulus; answered: boolean }) {
  const styles = useStyles();
  const tight = useFit() > 0;
  const t = useStrings(stimulusStrings);
  return (
    <View
      style={[styles.card, tight && styles.cardTight]}
      accessibilityLabel={t.toRead(t.documents[stimulus.document])}
    >
      <Text variant="overline" color="info">
        {t.documents[stimulus.document]}
      </Text>
      {stimulus.from || stimulus.to ? (
        <Text variant="caption">
          {[stimulus.from && t.from(stimulus.from), stimulus.to && t.to(stimulus.to)]
            .filter(Boolean)
            .join(' · ')}
        </Text>
      ) : null}
      {stimulus.title ? (
        <TargetText variant="heading" color="textStrong">
          {stimulus.title}
        </TargetText>
      ) : null}
      <StimulusVisualSlot visual={stimulus.visual} answered={answered} at="with_stimulus" />
      {stimulus.lines.map((line, i) => (
        <TargetText key={i} variant="body" color="textStrong">
          {line}
        </TargetText>
      ))}
      <StimulusVisualSlot visual={stimulus.visual} answered={answered} at="after_answer" />
    </View>
  );
}

type AudioState =
  | { status: 'idle'; heard: boolean }
  /** `single`: suena sólo ese mensaje (lo tocó) y mientras tanto se lee. */
  | { status: 'playing'; line: number; slow: boolean; single?: boolean }
  | { status: 'error' };

function ListeningCard({
  stimulus,
  answered,
  noAudio,
}: {
  stimulus: ListeningStimulus;
  answered: boolean;
  noAudio: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(stimulusStrings);
  const { language } = useSessionLanguage();
  const tight = useFit() > 0;
  const [audio, setAudio] = useState<AudioState>({ status: 'idle', heard: false });
  /** Lo que de verdad tiene el dispositivo (se sabe al empezar a reproducir). */
  const [voices, setVoices] = useState<{ available: boolean; distinct: boolean } | null>(null);
  const cancel = useRef<(() => void) | null>(null);
  const voiceOf = new Map(stimulus.speakers.map((s) => [s.name, s.voice]));

  /** Arranca el motor; el estado cambia sólo desde sus callbacks. */
  const begin = (slow: boolean) => {
    cancel.current?.();
    cancel.current = speakDialogue(
      stimulus.lines.map((l) => ({ text: l.text, voice: voiceOf.get(l.speaker) ?? 'a' })),
      stimulus.rate,
      {
        slow,
        onLine: (line) => setAudio({ status: 'playing', line, slow }),
        onDone: () => setAudio({ status: 'idle', heard: true }),
        onError: () => setAudio({ status: 'error' }),
        onVoices: setVoices,
      },
    );
  };

  /** Desde un botón: muestra «reproduciendo» enseguida, aunque el motor tarde en cargar la voz. */
  const play = (slow: boolean) => {
    setAudio({ status: 'playing', line: 0, slow });
    begin(slow);
  };

  /** Tocar un mensaje: suena sólo ese; tocarlo otra vez mientras suena lo corta. */
  const playOne = (line: number) => {
    if (audio.status === 'playing' && audio.single && audio.line === line) return stop();
    const { text, speaker } = stimulus.lines[line]!;
    setAudio({ status: 'playing', line, slow: false, single: true });
    cancel.current?.();
    cancel.current = speakDialogue([{ text, voice: voiceOf.get(speaker) ?? 'a' }], stimulus.rate, {
      slow: false,
      onDone: () => setAudio({ status: 'idle', heard: true }),
      onError: () => setAudio({ status: 'error' }),
      onVoices: ({ available }) => setVoices((v) => ({ distinct: v?.distinct ?? true, available })),
    });
  };

  const stop = () => {
    cancel.current?.();
    cancel.current = null;
    setAudio({ status: 'idle', heard: true });
  };

  // Suena solo al aparecer el estímulo por primera vez; al irse la pantalla, se corta.
  useEffect(() => {
    if (!noAudio && lastAutoplayed !== stimulus.id) {
      lastAutoplayed = stimulus.id;
      begin(false);
    }
    return () => cancel.current?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stimulus.id]);

  const playing = audio.status === 'playing';
  const names = stimulus.speakers.map((s) => s.name);

  return (
    <View style={[styles.card, tight && styles.cardTight]}>
      <Text variant="overline" color="info">
        {stimulus.speakers.length > 1 ? t.conversation : t.voiceMessage}
      </Text>
      <StimulusVisualSlot visual={stimulus.visual} answered={answered} at="with_stimulus" />
      <ChatDialogue
        stimulus={stimulus}
        revealed={answered || noAudio}
        playingLine={playing ? audio.line : null}
        readingLine={playing && audio.single ? audio.line : null}
        onPressLine={playOne}
      />
      <View style={styles.controls}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={playing ? t.stopAudio : t.playAudio}
          onPress={() => (playing ? stop() : play(false))}
          hitSlop={8}
          style={({ pressed }) => [
            styles.play,
            tight && styles.playTight,
            pressed && styles.pressed,
          ]}
        >
          {playing ? (
            <Pause color={colors.info} size={36} />
          ) : (
            <Volume2 color={colors.info} size={36} />
          )}
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.playSlow}
          onPress={() => play(true)}
          hitSlop={8}
          style={({ pressed }) => [styles.slow, pressed && styles.pressed]}
        >
          <Turtle color={colors.info} size={22} />
        </Pressable>
        <View style={styles.flex} accessibilityLiveRegion="polite">
          <Text variant="caption" color={audio.status === 'error' ? 'danger' : 'textMuted'}>
            {audio.status === 'error'
              ? t.audioError
              : playing
                ? t.playing(audio.slow, audio.line + 1, stimulus.lines.length)
                : audio.status === 'idle' && audio.heard
                  ? stimulus.lines.length > 1
                    ? t.listenOne
                    : t.listenAgain
                  : t.tapToListen}
          </Text>
        </View>
      </View>
      <Text variant="caption">
        {t.speakers(names)} · {t.synthesizedVoice}
      </Text>
      {voices && !voices.available ? (
        <Text variant="caption" color="gold">
          {t.noVoice(language)}
        </Text>
      ) : voices && names.length > 1 && !voices.distinct ? (
        <Text variant="caption" color="gold">
          {t.oneVoice(language)}
        </Text>
      ) : null}
      <StimulusVisualSlot visual={stimulus.visual} answered={answered} at="after_answer" />
    </View>
  );
}

/**
 * Avatares de los dos personajes del diálogo: el zorro clásico a la izquierda y el zorro estudiante
 * (skin Académico) a la derecha. Los avatares viejos (panda, gato) no se usan acá.
 */
const SPEAKER_AVATARS = ['skin-classic', 'skin-academic'] as const;

/**
 * El diálogo como un chat: cada personaje con su avatar, uno a la izquierda y otro a la derecha, y la
 * línea que suena resaltada. Antes de responder las burbujas van tapadas («• • •»): leer la
 * transcripción invalidaría la escucha. Después (o sin audio) muestran el texto. Cada burbuja se toca para
 * escuchar sólo ese mensaje, y mientras suena se lee.
 */
function ChatDialogue({
  stimulus,
  revealed,
  playingLine,
  readingLine,
  onPressLine,
}: {
  stimulus: ListeningStimulus;
  revealed: boolean;
  playingLine: number | null;
  /** La que se está escuchando sola: muestra su texto. */
  readingLine: number | null;
  onPressLine: (line: number) => void;
}) {
  const styles = useStyles();
  const t = useStrings(stimulusStrings);
  // Achicado y con el texto tapado, el nombre va adentro de la burbuja: una línea por turno.
  const inline = useFit() > 0 && !revealed;
  const sideOf = new Map(stimulus.speakers.map((s, i) => [s.name, i % 2]));
  return (
    <View
      style={[styles.chat, inline && styles.chatInline]}
      accessibilityLabel={revealed ? t.transcriptLabel : undefined}
    >
      {stimulus.lines.map((line, i) => {
        const side = sideOf.get(line.speaker) ?? 0;
        const right = side === 1;
        const active = playingLine === i;
        const readable = revealed || readingLine === i;
        // Primera línea de una tanda del mismo personaje: lleva avatar y nombre.
        const first = i === 0 || stimulus.lines[i - 1]!.speaker !== line.speaker;
        return (
          <View key={i} style={[styles.chatRow, right && styles.chatRowRight]}>
            <View style={styles.chatAvatar}>
              {first ? <Avatar avatarId={SPEAKER_AVATARS[side]} size={inline ? 32 : 40} /> : null}
            </View>
            <View style={[styles.chatColumn, right && styles.chatColumnRight]}>
              {first && !inline ? (
                <Text variant="caption" color="textMuted">
                  {line.speaker}
                </Text>
              ) : null}
              <Pressable
                accessibilityRole="button"
                // Con el texto a la vista se lee el texto; tapado, de quién es el mensaje.
                accessibilityLabel={readable ? undefined : t.playLine(line.speaker, i + 1)}
                accessibilityHint={readable ? t.playLineHint : undefined}
                onPress={() => onPressLine(i)}
                hitSlop={4}
                style={({ pressed }) => [
                  styles.chatBubble,
                  right ? styles.chatBubbleRight : styles.chatBubbleLeft,
                  active && styles.chatBubbleActive,
                  inline && styles.chatBubbleInline,
                  pressed && styles.pressed,
                ]}
              >
                {readable ? (
                  <TargetText variant="body" color="textStrong">
                    {line.text}
                  </TargetText>
                ) : (
                  <Text
                    variant="bodyStrong"
                    color={active ? 'info' : 'textMuted'}
                    accessibilityElementsHidden
                    importantForAccessibility="no"
                  >
                    {inline && first ? `${line.speaker}  ` : ''}
                    {active ? '🔊  • • •' : '• • •'}
                  </Text>
                )}
              </Pressable>
            </View>
          </View>
        );
      })}
    </View>
  );
}

/**
 * Imagen de apoyo del estímulo (fase C.9.1) en su momento: `with_stimulus` junto al texto o el
 * audio; `after_answer` recién después de responder. Sin imagen, sin recurso local con ese hash o si
 * no carga, no ocupa lugar: el estímulo se ve como siempre.
 */
function StimulusVisualSlot({
  visual,
  answered,
  at,
}: {
  visual: StimulusVisual | undefined;
  answered: boolean;
  at: StimulusVisual['display'];
}) {
  if (!visual || visual.display !== at || (at === 'after_answer' && !answered)) return null;
  const image = <StimulusImage key={`${visual.id}:${visual.sha256}`} visual={visual} />;
  if (at === 'with_stimulus') return image;
  return <AfterAnswerVisual visual={visual}>{image}</AfterAnswerVisual>;
}

function AfterAnswerVisual({ visual, children }: { visual: StimulusVisual; children: ReactNode }) {
  const styles = useStyles();
  // Encabezado de una imagen que aparece después de responder (como la transcripción).
  const t = useStrings(stimulusStrings);
  // Sin recurso, tampoco el encabezado.
  if (!stimulusImageSource(visual)) return null;
  return (
    <View style={styles.transcript}>
      <Text variant="overline">{t.visuals[visual.kind]}</Text>
      {children}
    </View>
  );
}

function StimulusImage({ visual }: { visual: StimulusVisual }) {
  const styles = useStyles();
  const [failed, setFailed] = useState(false);
  const source = stimulusImageSource(visual);
  if (!source || failed) return null;
  return (
    <Image
      testID={`stimulus-image-${visual.id}`}
      source={source}
      accessible
      accessibilityRole="image"
      accessibilityLabel={visual.alt}
      resizeMode="contain"
      onError={() => setFailed(true)}
      style={[styles.image, { aspectRatio: visual.width / visual.height }]}
    />
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrapper: { gap: spacing.md },
    flex: { flex: 1 },
    card: {
      gap: spacing.sm,
      padding: spacing.lg,
      borderRadius: radii.lg,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.border,
    },
    cardTight: { gap: 6, padding: 14 },
    question: {
      gap: spacing.xs,
      paddingTop: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    chat: { gap: spacing.sm, paddingVertical: spacing.xs },
    chatInline: { gap: spacing.xs, paddingVertical: 0 },
    chatRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm },
    chatRowRight: { flexDirection: 'row-reverse' },
    chatAvatar: { width: 40 },
    chatColumn: { flexShrink: 1, maxWidth: '80%', gap: 2, alignItems: 'flex-start' },
    chatColumnRight: { alignItems: 'flex-end' },
    chatBubble: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radii.lg,
      borderWidth: 1.5,
    },
    chatBubbleInline: { paddingVertical: spacing.xs },
    chatBubbleLeft: {
      borderBottomLeftRadius: 4,
      backgroundColor: colors.surface,
      borderColor: colors.border,
    },
    chatBubbleRight: {
      borderBottomRightRadius: 4,
      backgroundColor: colors.surfaceHighlight,
      borderColor: colors.brandBorder,
    },
    // La línea que está sonando.
    chatBubbleActive: { borderColor: colors.info, transform: [{ scale: 1.03 }] },
    controls: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    play: {
      width: 72,
      height: 72,
      borderRadius: radii.xl,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.borderStrong,
    },
    playTight: { width: 56, height: 56 },
    slow: {
      width: MIN_TOUCH,
      height: MIN_TOUCH,
      borderRadius: radii.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.borderStrong,
    },
    pressed: { opacity: 0.8, transform: [{ scale: 0.96 }] },
    image: {
      width: '100%',
      borderRadius: radii.md,
      backgroundColor: colors.surface,
    },
    transcript: {
      gap: spacing.xs,
      marginTop: spacing.sm,
      paddingTop: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
  }),
);
