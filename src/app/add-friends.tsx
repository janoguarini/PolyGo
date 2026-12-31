import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, Text as RNText, View } from 'react-native';
import Animated, { FadeOut } from 'react-native-reanimated';

import {
  Card,
  ErrorState,
  LoadingState,
  Screen,
  ScreenHeader,
  Text,
  calmEnter,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { FormMessage } from '@/features/auth/FormMessage';
import { useFriendSuggestions, useFriends } from '@/features/friends/api';
import { IncomingRequestCard } from '@/features/friends/components/IncomingRequestCard';
import { PlayerRow } from '@/features/friends/components/PlayerRow';
import { PlayerSearchResults, SearchBar } from '@/features/friends/components/PlayerSearch';
import {
  CancelRequest,
  SearchAction,
  type Feedback,
} from '@/features/friends/components/RequestActions';
import { useStrings } from '@/i18n';
import { addFriendsStrings } from '@/i18n/screens/add-friends';

/** Cuánto queda a la vista el aviso de la última acción. */
const FEEDBACK_MS = 4000;

/**
 * Solicitudes de amistad (y buscador de jugadores): sin búsqueda, las recibidas en un renglón con ✓ y ✕
 * y las enviadas. Tu código vive en Invitar amigos. Mientras buscás, sólo los resultados.
 */
export default function AddFriendsScreen() {
  const styles = useStyles();
  const s = useStrings(addFriendsStrings);
  // Desde «Solicitudes» (Amigos) el título es ése; desde Invitar → buscar, «Agregar amigos».
  // `focus`: se llega tocando la barra de Invitar amigos, así que el teclado ya se abre.
  const { view, focus } = useLocalSearchParams<{ view?: string; focus?: string }>();
  const friends = useFriends();
  const suggestionsQuery = useFriendSuggestions();
  const suggestions = suggestionsQuery.data ?? [];
  const [query, setQuery] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  useEffect(() => {
    if (!feedback) return;
    const t = setTimeout(() => setFeedback(null), FEEDBACK_MS);
    return () => clearTimeout(t);
  }, [feedback]);

  const refresh = () => {
    void friends.refetch();
    void suggestionsQuery.refetch();
  };
  const back = () => (router.canGoBack() ? router.back() : router.replace('/friends'));

  if (friends.isPending) return <LoadingState />;
  if (friends.isError || !friends.data)
    return <ErrorState onRetry={() => void friends.refetch()} />;

  const incoming = friends.data.filter((f) => f.state === 'incoming');
  const outgoing = friends.data.filter((f) => f.state === 'outgoing');
  const searching = query.trim().length > 0;
  const pending = incoming.length > 0;

  const received = (
    <Section emoji="📬" title={s.received} count={incoming.length} highlight>
      {pending ? (
        incoming.map((f) => (
          <IncomingRequestCard key={f.userId} request={f} onFeedback={setFeedback} />
        ))
      ) : (
        <Empty emoji="📭" text={s.receivedEmpty} />
      )}
    </Section>
  );

  // Amigos de tus amigos. Sin ninguno (o si no cargaron) no ocupa lugar.
  const suggested =
    suggestions.length > 0 ? (
      <Section emoji="👋" title={s.suggested} count={0}>
        {suggestions.map((p) => (
          <Card key={p.userId} style={styles.sentCard}>
            <PlayerRow
              player={p}
              mutual={p.mutual}
              trailing={
                <SearchAction
                  userId={p.userId}
                  username={p.username}
                  state="none"
                  onFeedback={setFeedback}
                />
              }
            />
          </Card>
        ))}
      </Section>
    ) : null;
  // Lo que espera tu respuesta va primero; si no hay nada, primero a quién sumar.
  const receivedFirst = pending || view === 'requests';

  return (
    <Screen onRefresh={refresh} refreshing={friends.isRefetching}>
      <ScreenHeader title={view === 'requests' ? s.requestsTitle : s.title} onBack={back} />

      <SearchBar query={query} onChange={setQuery} autoFocus={focus === '1'} />

      {feedback ? (
        <Animated.View entering={calmEnter()} exiting={FadeOut.duration(200)}>
          <FormMessage tone={feedback.tone} message={feedback.message} />
        </Animated.View>
      ) : null}

      {searching ? (
        <PlayerSearchResults query={query} onFeedback={setFeedback} />
      ) : (
        <Animated.View entering={calmEnter()} style={styles.sections}>
          {receivedFirst ? received : suggested}
          {receivedFirst ? suggested : received}

          <Section emoji="⏳" title={s.sent} count={outgoing.length}>
            {outgoing.length === 0 ? (
              <Empty emoji="🔍" text={s.sentEmpty} />
            ) : (
              <>
                {outgoing.map((f) => (
                  <Card key={f.userId} style={styles.sentCard}>
                    <PlayerRow
                      player={f}
                      subtitle={s.pending}
                      trailing={
                        <CancelRequest
                          userId={f.userId}
                          username={f.username}
                          onFeedback={setFeedback}
                        />
                      }
                    />
                  </Card>
                ))}
                <Text variant="caption" color="textSubtle" align="center">
                  {s.declinedNote}
                </Text>
              </>
            )}
          </Section>
        </Animated.View>
      )}
    </Screen>
  );
}

function Section({
  emoji,
  title,
  count,
  highlight,
  children,
}: {
  emoji: string;
  title: string;
  count: number;
  /** El contador va en dorado (solicitudes que esperan tu respuesta). */
  highlight?: boolean;
  children: ReactNode;
}) {
  const styles = useStyles();
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <RNText style={styles.sectionEmoji}>{emoji}</RNText>
        <Text variant="heading" color="textStrong" style={styles.flex}>
          {title}
        </Text>
        {count > 0 ? (
          <View style={[styles.count, highlight && styles.countHot]}>
            <Text
              variant="caption"
              color={highlight ? 'onPrimary' : 'text'}
              style={[styles.bold, highlight && styles.countHotText]}
            >
              {count}
            </Text>
          </View>
        ) : null}
      </View>
      {children}
    </View>
  );
}

function Empty({ emoji, text }: { emoji: string; text: string }) {
  const styles = useStyles();
  return (
    <View style={styles.empty}>
      <RNText style={styles.emptyEmoji}>{emoji}</RNText>
      <Text variant="caption" color="textMuted" style={styles.flex}>
        {text}
      </Text>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    sections: { gap: spacing.xxl },
    section: { gap: spacing.md },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    sectionEmoji: { fontSize: 22, lineHeight: 28 },
    count: {
      minWidth: 26,
      height: 26,
      paddingHorizontal: spacing.xs,
      borderRadius: 13,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceHighlight,
    },
    countHot: { backgroundColor: colors.gold },
    countHotText: { color: '#1A1300' },
    bold: { fontWeight: '800' },
    empty: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      borderRadius: radii.lg,
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: colors.borderStrong,
    },
    emptyEmoji: { fontSize: 26, lineHeight: 32 },
    sentCard: { paddingVertical: spacing.md, borderColor: 'rgba(167, 139, 250, 0.2)' },
  }),
);
