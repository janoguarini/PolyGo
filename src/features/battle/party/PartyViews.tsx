import { Crown, Share2, Users } from 'lucide-react-native';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, ZoomIn } from 'react-native-reanimated';

import { languageConfig } from '@shared/languages';
import type { PartyLobby, PartyRankLine, PartyResult } from '@shared/protocol';

import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { useStrings } from '@/i18n';
import { useLanguageName } from '@/i18n/languages';
import { partyStrings } from '@/i18n/screens/party';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';

import { arcade, arcadeRadii, arcadeText, ARCADE_TOUCH } from '../arcade/theme';
import { playerLook } from '../rivalLook';

/**
 * Sala de espera: el código grande para dictar o compartir, quiénes entraron (en vivo) y, para el
 * anfitrión, «Empezar». Los demás esperan a que empiece.
 */
export function PartyLobbyView({
  lobby,
  starting,
  onStart,
  onShare,
}: {
  lobby: PartyLobby;
  starting: boolean;
  onStart: () => void;
  onShare: () => void;
}) {
  const t = useStrings(partyStrings);
  const languageName = useLanguageName();
  const language = languageConfig(lobby.languageCode);
  const count = lobby.members.length;
  const canStart = count >= 2 && !lobby.playing && !starting;
  return (
    <View style={styles.fill}>
      <ScrollView contentContainerStyle={styles.lobby} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(220)} style={styles.codeCard}>
          <Text style={arcadeText.label}>{t.roomCode}</Text>
          <Text
            style={styles.code}
            selectable
            accessibilityLabel={`${t.roomCode}: ${lobby.code.split('').join(' ')}`}
          >
            {lobby.code}
          </Text>
          <View style={styles.chips}>
            <View style={styles.chip}>
              <Text style={styles.chipText}>
                {language.flag} {languageName(lobby.languageCode)}
              </Text>
            </View>
            <View style={styles.chip}>
              <Users color={arcade.muted} size={14} />
              <Text style={styles.chipText}>{t.players(count, lobby.maxPlayers)}</Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={onShare}
            style={({ pressed }) => [styles.share, pressed && styles.pressed]}
          >
            <Share2 color={arcade.bgDeep} size={18} />
            <Text style={styles.shareText}>{t.share}</Text>
          </Pressable>
        </Animated.View>

        <View style={styles.grid}>
          {lobby.members.map((m, i) => (
            <Animated.View
              key={`${m.username}-${i}`}
              entering={ZoomIn.duration(200)}
              style={[styles.member, m.isYou && styles.memberYou]}
            >
              <FramedAvatar
                avatarId={playerLook(m).avatarId}
                photoUrl={avatarPhotoUrl(m.avatarPath)}
                frameId={m.frameId ?? null}
                size={44}
              />
              <Text style={styles.memberName} numberOfLines={1}>
                {m.isYou ? t.you : m.username}
              </Text>
              {m.isHost ? (
                <View style={styles.hostBadge} accessibilityLabel={t.host}>
                  <Crown color={arcade.bgDeep} size={11} fill={arcade.bgDeep} />
                </View>
              ) : null}
            </Animated.View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {lobby.playing ? (
          <Text style={styles.note}>{t.playingNow}</Text>
        ) : lobby.isHost ? (
          <>
            {count < 2 ? <Text style={styles.note}>{t.needMore}</Text> : null}
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: !canStart }}
              disabled={!canStart}
              onPress={onStart}
              style={({ pressed }) => [
                styles.start,
                !canStart && styles.startOff,
                pressed && styles.pressed,
              ]}
            >
              {starting ? (
                <ActivityIndicator color={arcade.text} />
              ) : (
                <Text style={styles.startText}>{t.start(count)}</Text>
              )}
            </Pressable>
          </>
        ) : (
          <View style={styles.waiting}>
            <ActivityIndicator color={arcade.violetGlow} />
            <Text style={styles.note}>{t.waitingHost(lobby.hostName)}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

/** Cuenta regresiva antes de la partida (todos a la vez). */
export function PartyCountdown({ seconds }: { seconds: number | null }) {
  const t = useStrings(partyStrings);
  return (
    <View style={[styles.fill, styles.center]} accessibilityLiveRegion="assertive">
      <Text style={arcadeText.title}>{t.getReady}</Text>
      {seconds !== null && seconds > 0 ? (
        <Animated.Text key={seconds} entering={ZoomIn.duration(250)} style={styles.count}>
          {seconds}
        </Animated.Text>
      ) : (
        <ActivityIndicator color={arcade.violetGlow} size="large" />
      )}
      <Text style={arcadeText.label}>{t.sameQuestions}</Text>
    </View>
  );
}

const MEDAL = ['🥇', '🥈', '🥉'] as const;

/**
 * Resultado de la sala: tu puesto en grande, el podio (1.º, 2.º, 3.º) y el ranking completo. Desde acá
 * se vuelve a la sala (el anfitrión puede empezar otra) o se sale.
 */
export function PartyResults({
  result,
  roomOpen,
  onBackToRoom,
  onExit,
}: {
  result: PartyResult;
  /** La sala sigue abierta (si el anfitrión se fue, sólo queda salir). */
  roomOpen: boolean;
  onBackToRoom: () => void;
  onExit: () => void;
}) {
  const t = useStrings(partyStrings);
  const podium = result.ranking.filter((l) => l.rank <= 3).slice(0, 3);
  // Orden visual del podio: 2.º, 1.º, 3.º.
  const visual = [podium[1], podium[0], podium[2]].filter((l): l is PartyRankLine => Boolean(l));
  const mine = result.ranking.find((l) => l.rank === result.rank);
  return (
    <View style={styles.fill}>
      <ScrollView contentContainerStyle={styles.results} showsVerticalScrollIndicator={false}>
        <Animated.View entering={ZoomIn.duration(300)} style={styles.placeCard}>
          <Text style={styles.placeEmoji}>{MEDAL[result.rank - 1] ?? '🎉'}</Text>
          <Text style={arcadeText.title}>{t.rankTitle(result.rank)}</Text>
          <Text style={styles.placeText}>{t.yourPlace(result.rank, result.total)}</Text>
          {mine ? <Text style={styles.note}>{t.points(mine.score)}</Text> : null}
        </Animated.View>

        <View style={styles.podium}>
          {visual.map((line) => (
            <Animated.View
              key={line.slot}
              entering={FadeInDown.delay(150 * line.rank).duration(300)}
              style={styles.podiumCol}
            >
              <FramedAvatar
                avatarId={playerLook(line).avatarId}
                photoUrl={avatarPhotoUrl(line.avatarPath)}
                frameId={line.frameId ?? null}
                size={line.rank === 1 ? 56 : 46}
              />
              <Text style={styles.podiumName} numberOfLines={1}>
                {line.username}
              </Text>
              <Text style={styles.podiumScore}>{line.score}</Text>
              <View
                style={[
                  styles.step,
                  { height: line.rank === 1 ? 96 : line.rank === 2 ? 72 : 54 },
                  line.rank === 1 && styles.stepGold,
                ]}
              >
                <Text style={styles.stepMedal}>{MEDAL[line.rank - 1]}</Text>
              </View>
            </Animated.View>
          ))}
        </View>

        <Animated.View entering={FadeIn.delay(500)} style={styles.list}>
          {result.ranking.map((line) => {
            const isMe = mine?.slot === line.slot;
            return (
              <View key={line.slot} style={[styles.row, isMe && styles.rowMe]}>
                <Text style={styles.rowRank}>{line.rank}</Text>
                <FramedAvatar
                  avatarId={playerLook(line).avatarId}
                  photoUrl={avatarPhotoUrl(line.avatarPath)}
                  frameId={null}
                  size={30}
                />
                <View style={styles.rowName}>
                  <Text style={styles.rowNameText} numberOfLines={1}>
                    {isMe ? t.you : line.username}
                  </Text>
                  <Text style={styles.rowSub} numberOfLines={1}>
                    {t.correct(line.correct)}
                    {line.left ? ` · ${t.left}` : ''}
                  </Text>
                </View>
                <Text style={styles.rowScore}>{line.score}</Text>
              </View>
            );
          })}
        </Animated.View>
      </ScrollView>
      <View style={styles.footer}>
        {roomOpen ? (
          <Pressable
            accessibilityRole="button"
            onPress={onBackToRoom}
            style={({ pressed }) => [styles.start, pressed && styles.pressed]}
          >
            <Text style={styles.startText}>{t.backToRoom}</Text>
          </Pressable>
        ) : null}
        <Pressable
          accessibilityRole="button"
          onPress={onExit}
          style={({ pressed }) => [styles.ghost, pressed && styles.pressed]}
        >
          <Text style={styles.ghostText}>{roomOpen ? t.leave : t.back}</Text>
        </Pressable>
      </View>
    </View>
  );
}

/** Mensaje a pantalla completa (sala cerrada, error) con un botón para salir. */
export function PartyMessage({
  title,
  body,
  action,
  onAction,
}: {
  title: string;
  body?: string;
  action: string;
  onAction: () => void;
}) {
  return (
    <View style={[styles.fill, styles.center]}>
      <Text style={styles.bigEmoji}>🎉</Text>
      <Text style={arcadeText.title}>{title}</Text>
      {body ? <Text style={styles.note}>{body}</Text> : null}
      <Pressable
        accessibilityRole="button"
        onPress={onAction}
        style={({ pressed }) => [styles.start, styles.messageButton, pressed && styles.pressed]}
      >
        <Text style={styles.startText}>{action}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center', gap: 16, paddingHorizontal: 24 },
  lobby: { gap: 18, paddingBottom: 24 },
  codeCard: {
    alignItems: 'center',
    gap: 10,
    padding: 20,
    borderRadius: arcadeRadii.card,
    backgroundColor: arcade.card,
    borderWidth: 1.5,
    borderColor: arcade.violet,
  },
  code: {
    color: arcade.gold,
    fontSize: 44,
    lineHeight: 52,
    fontWeight: '900',
    letterSpacing: 6,
    fontVariant: ['tabular-nums'],
  },
  chips: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: arcadeRadii.pill,
    backgroundColor: arcade.cardRaised,
  },
  chipText: { color: arcade.text, fontSize: 13, fontWeight: '700' },
  share: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
    paddingHorizontal: 22,
    minHeight: 44,
    borderRadius: arcadeRadii.pill,
    backgroundColor: arcade.gold,
  },
  shareText: { color: arcade.bgDeep, fontSize: 16, fontWeight: '900' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  member: {
    width: 76,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 8,
    borderRadius: arcadeRadii.block,
    backgroundColor: arcade.card,
  },
  memberYou: { borderWidth: 1.5, borderColor: arcade.violetGlow },
  memberName: { color: arcade.text, fontSize: 11, fontWeight: '700', maxWidth: 68 },
  hostBadge: {
    position: 'absolute',
    top: 4,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: arcade.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: { gap: 10, paddingTop: 10 },
  note: { color: arcade.muted, fontSize: 14, fontWeight: '600', textAlign: 'center' },
  waiting: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  start: {
    minHeight: ARCADE_TOUCH,
    borderRadius: arcadeRadii.pill,
    backgroundColor: arcade.violet,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  startOff: { opacity: 0.45 },
  startText: { color: arcade.text, fontSize: 18, fontWeight: '900' },
  ghost: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  ghostText: { color: arcade.muted, fontSize: 16, fontWeight: '800' },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  count: { color: arcade.gold, fontSize: 96, lineHeight: 110, fontWeight: '900' },
  results: { gap: 18, paddingBottom: 24 },
  placeCard: {
    alignItems: 'center',
    gap: 4,
    padding: 18,
    borderRadius: arcadeRadii.card,
    backgroundColor: arcade.card,
    borderWidth: 1.5,
    borderColor: arcade.gold,
  },
  placeEmoji: { fontSize: 48, lineHeight: 58 },
  placeText: { color: arcade.text, fontSize: 18, fontWeight: '800' },
  podium: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 10 },
  podiumCol: { width: 96, alignItems: 'center', gap: 4 },
  podiumName: { color: arcade.text, fontSize: 12, fontWeight: '800', maxWidth: 92 },
  podiumScore: { color: arcade.muted, fontSize: 12, fontWeight: '800' },
  step: {
    width: '100%',
    marginTop: 4,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: arcade.cardRaised,
    alignItems: 'center',
    paddingTop: 8,
  },
  stepGold: { backgroundColor: arcade.violet },
  stepMedal: { fontSize: 26 },
  list: { gap: 6 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: arcadeRadii.block,
    backgroundColor: arcade.card,
  },
  rowMe: { borderWidth: 1.5, borderColor: arcade.violetGlow },
  rowRank: {
    width: 24,
    color: arcade.muted,
    fontSize: 15,
    fontWeight: '900',
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  rowName: { flex: 1 },
  rowNameText: { color: arcade.text, fontSize: 14, fontWeight: '800' },
  rowSub: { color: arcade.muted, fontSize: 11, fontWeight: '600' },
  rowScore: {
    color: arcade.gold,
    fontSize: 16,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  bigEmoji: { fontSize: 56, lineHeight: 66 },
  messageButton: { alignSelf: 'stretch' },
});
