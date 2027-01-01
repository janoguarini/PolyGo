import * as Haptics from 'expo-haptics';
import { ChevronDown } from 'lucide-react-native';
import { useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Pressable,
  View,
  useWindowDimensions,
  type LayoutChangeEvent,
} from 'react-native';

import { Text, colors } from '@/design-system';
import { useStrings } from '@/i18n';
import { friendsScreenStrings } from '@/i18n/screens/friends';
import { playSound } from '@/lib/sounds';

import { StatusAvatar } from '../components/PlayerRow';
import { friendsStrings } from '../strings';
import { isCheerGone } from './api';
import { Burst, Hop, PopIn, Shine } from './Celebrate';
import { feedRows, type FeedEvent, type FeedKind, type FeedRow } from './feed';
import {
  CheerSticker,
  FeedButton,
  FeedLine,
  FeedTitle,
  KindIcon,
  useFeedSize,
  useStyles,
} from './parts';
import { friendFeedStrings } from './strings';
import { feedLine, feedWhen } from './text';

/** Amigos a la vista antes de tocar «Ver todos». */
const PREVIEW = 3;
const STARS = ['star1', 'star2', 'star3'] as const;

export interface FeedPort {
  /** Falla si la base la rechaza. */
  send: (row: FeedRow) => Promise<void>;
  /** El logro ya no está: volver a pedir la lista. */
  reload: () => void;
  open: (userId: string, kind: FeedKind) => void;
}

/**
 * «Actividad reciente»: una fila por amigo. Sin nada para mostrar no aparece, ni el título. Lo felicitado
 * queda quieto mientras el componente siga montado: el que lo usa lo monta de nuevo en cada visita.
 */
export function FriendFeedView({
  events,
  now,
  port,
  onLayout,
}: {
  events: readonly FeedEvent[];
  now: number;
  port: FeedPort;
  onLayout?: (e: LayoutChangeEvent) => void;
}) {
  const styles = useStyles();
  const s = useStrings(friendsScreenStrings);
  const t = useStrings(friendFeedStrings);
  const [showAll, setShowAll] = useState(false);
  const [held, setHeld] = useState<ReadonlyMap<string, FeedRow>>(new Map());
  const [failed, setFailed] = useState<string | null>(null);
  // Los dos toques seguidos llegan antes de que el botón se vaya.
  const sent = useRef(new Set<string>());

  const rows = feedRows(events, held);
  if (rows.length === 0) return null;

  const cheer = async (row: FeedRow) => {
    if (sent.current.has(row.userId)) return;
    sent.current.add(row.userId);
    setFailed(null);
    setHeld((had) => new Map(had).set(row.userId, row));
    playSound(STARS[Math.min(sent.current.size, STARS.length) - 1]!);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    AccessibilityInfo.announceForAccessibility(t.cheeredA11y(row.username));
    try {
      await port.send(row);
    } catch (error) {
      sent.current.delete(row.userId);
      setHeld((had) => new Map([...had].filter(([userId]) => userId !== row.userId)));
      if (isCheerGone(error)) port.reload();
      else setFailed(row.userId);
    }
  };

  return (
    <View style={styles.section} onLayout={onLayout} testID="friend-feed">
      <FeedTitle>{s.recentActivity}</FeedTitle>
      <View style={styles.box}>
        {(showAll ? rows : rows.slice(0, PREVIEW)).map((row, i) => (
          <Row
            key={row.userId}
            row={row}
            now={now}
            divided={i > 0}
            justSent={held.has(row.userId)}
            failed={failed === row.userId}
            onOpen={() => port.open(row.userId, row.kind)}
            onCheer={() => void cheer(row)}
          />
        ))}
        {rows.length > PREVIEW ? (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showAll }}
            onPress={() => setShowAll(!showAll)}
            style={({ pressed }) => [styles.all, pressed && styles.pressed]}
          >
            <Text variant="bodyStrong" color="primarySoft" style={styles.allText}>
              {s.seeAll(showAll)}
            </Text>
            <ChevronDown color={colors.primarySoft} size={17} style={showAll ? styles.up : null} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

function Row({
  row,
  now,
  divided,
  justSent,
  failed,
  onOpen,
  onCheer,
}: {
  row: FeedRow;
  now: number;
  divided: boolean;
  justSent: boolean;
  failed: boolean;
  onOpen: () => void;
  onCheer: () => void;
}) {
  const styles = useStyles();
  const { width } = useWindowDimensions();
  const t = useStrings(friendFeedStrings);
  const a11y = useStrings(friendsStrings).activityA11y;
  const { tiny } = useFeedSize();
  const face = tiny ? 38 : 42;
  const line = feedLine(row);
  const when = feedWhen(row, now);
  return (
    <View style={[divided && styles.divided, justSent && ABOVE]}>
      {justSent ? <Shine width={width} /> : null}
      <View style={styles.row}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={a11y(row.username, line, when)}
          onPress={onOpen}
          style={({ pressed }) => [styles.who, tiny && styles.whoTiny, pressed && styles.pressed]}
        >
          {/* Ancho fijo: un marco asoma por los costados, pero los nombres quedan alineados. */}
          <View style={{ width: face, alignItems: 'center' }}>
            <Hop on={justSent}>
              <StatusAvatar player={row} size={face} />
            </Hop>
          </View>
          <View style={styles.text}>
            <View style={styles.line1}>
              <Text variant="bodyStrong" color="textStrong" numberOfLines={1} style={styles.name}>
                {row.username}
              </Text>
              <Text variant="caption" numberOfLines={1} style={styles.when}>
                {when}
              </Text>
            </View>
            <FeedLine icon={<KindIcon kind={row.kind} rating={row.value2} />}>{line}</FeedLine>
          </View>
        </Pressable>
        {row.eventKey ? (
          <View>
            {justSent ? <Burst /> : null}
            {row.cheered ? (
              <PopIn on={justSent}>
                <CheerSticker
                  kind={row.kind}
                  thanked={row.thanked}
                  label={row.thanked ? t.thankedA11y(row.username) : t.cheeredA11y(row.username)}
                />
              </PopIn>
            ) : (
              <FeedButton
                label={t.cheer}
                accessibilityLabel={t.cheerA11y(row.username, line)}
                onPress={onCheer}
              />
            )}
          </View>
        ) : null}
      </View>
      {failed ? (
        <Text
          variant="caption"
          color="danger"
          style={styles.error}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          {t.error}
        </Text>
      ) : null}
    </View>
  );
}

/** El confeti pasa por encima de las filas de al lado. */
const ABOVE = { zIndex: 1 } as const;
