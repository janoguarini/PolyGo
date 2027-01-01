import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  Button,
  MIN_TOUCH,
  Mascot,
  Screen,
  ScreenHeader,
  Text,
  TextField,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { FormMessage } from '@/features/auth/FormMessage';
import {
  CONTACT_EMAIL,
  FEEDBACK_MAX,
  FEEDBACK_MIN,
  NoMailError,
  sendFeedback,
  type FeedbackKind,
} from '@/features/feedback/api';
import { feedbackStrings } from '@/features/feedback/strings';
import { useMyProfile } from '@/features/profile/hooks';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';
import { toUserMessage } from '@/lib/errors';

const KINDS: [FeedbackKind, string][] = [
  ['bug', '🐞'],
  ['idea', '💡'],
];

/** Ajustes → Ayuda: avisar un error o sugerir una mejora. Si falla, el texto queda escrito. */
export default function FeedbackScreen() {
  const styles = useStyles();
  const t = useStrings(feedbackStrings);
  const username = useMyProfile().data?.profile.username ?? null;
  const [kind, setKind] = useState<FeedbackKind>('bug');
  const [text, setText] = useState('');
  const message = text.trim();
  const send = useMutation({
    mutationFn: () => sendFeedback(kind, message, username),
    // Sin señal falla en el momento, en vez de quedar esperando.
    networkMode: 'always',
    onSuccess: (via) => track('feedback_sent', { kind, via }),
  });

  if (send.data === 'sent')
    return (
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader title={t.title} onBack={() => router.back()} />
        <View style={styles.thanks} accessibilityLiveRegion="polite">
          <Mascot pose="celebrate" height={170} />
          <Text variant="title" align="center" accessibilityRole="header">
            {t.thanks}
          </Text>
          <Text color="textMuted" align="center">
            {t.received}
          </Text>
        </View>
        <Button label={t.done} size="lg" onPress={() => router.back()} />
        <Button
          label={t.another}
          variant="ghost"
          onPress={() => {
            setText('');
            send.reset();
          }}
        />
      </Screen>
    );

  const error = !send.error
    ? null
    : send.error instanceof NoMailError
      ? t.noMail(CONTACT_EMAIL)
      : /feedback_limit/.test(send.error.message)
        ? t.limit
        : toUserMessage(send.error);

  return (
    <Screen edges={['top', 'bottom']}>
      <ScreenHeader title={t.title} onBack={() => router.back()} />
      <View style={styles.kinds} accessibilityRole="radiogroup" accessibilityLabel={t.kind}>
        {KINDS.map(([id, emoji]) => (
          <Pressable
            key={id}
            accessibilityRole="radio"
            accessibilityState={{ checked: kind === id }}
            accessibilityLabel={t[id]}
            disabled={send.isPending}
            onPress={() => setKind(id)}
            style={[styles.kind, kind === id && styles.kindOn]}
          >
            <Text>{emoji}</Text>
            <Text variant="bodyStrong" color="textStrong" numberOfLines={1} style={styles.shrink}>
              {t[id]}
            </Text>
          </Pressable>
        ))}
      </View>
      <TextField
        label={t.message}
        placeholder={kind === 'bug' ? t.bugHint : t.ideaHint}
        hint={t.includes}
        value={text}
        onChangeText={setText}
        maxLength={FEEDBACK_MAX}
        multiline
        editable={!send.isPending}
        style={styles.area}
      />
      {error ? <FormMessage tone="error" message={error} /> : null}
      {send.data === 'mail' ? <FormMessage tone="success" message={t.mailOpened} /> : null}
      <Button
        label={t.send}
        size="lg"
        disabled={message.length < FEEDBACK_MIN}
        loading={send.isPending}
        onPress={() => send.mutate()}
      />
    </Screen>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    kinds: { flexDirection: 'row', gap: spacing.sm },
    kind: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      minHeight: MIN_TOUCH + 4,
      paddingHorizontal: spacing.sm,
      borderRadius: radii.lg,
      borderWidth: 1.5,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    kindOn: { borderColor: colors.primaryBright, backgroundColor: 'rgba(124, 58, 237, 0.14)' },
    shrink: { flexShrink: 1 },
    area: { minHeight: 150, maxHeight: 260, textAlignVertical: 'top' },
    thanks: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  }),
);
