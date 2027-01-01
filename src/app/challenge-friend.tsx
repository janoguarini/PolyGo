import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import {
  Check,
  Crown,
  KeyRound,
  PartyPopper,
  Send,
  Sparkles,
  Timer,
  UserPlus,
  Users,
  Zap,
} from 'lucide-react-native';
import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { PartyDifficulty } from '@shared/protocol';

import {
  Button,
  Card,
  RankEmblemForRating,
  Screen,
  ScreenHeader,
  Text,
  colors,
  elevation,
  radii,
  spacing,
  themedStyles,
  gradients,
} from '@/design-system';
import {
  DEFAULT_GAME_MODE,
  GAME_MODES,
  type GameMode,
  type GameModeId,
} from '@/features/battle/gameModes';
import { partyApi } from '@/features/battle/partyApi';
import { useFriends, type FriendEntry } from '@/features/friends/api';
import { usePlus } from '@/features/plus/api';
import { ChallengeAction } from '@/features/friends/components/ChallengeFriendsCard';
import { JoinCodeModal } from '@/features/friends/components/JoinCodeModal';
import { ChallengeDifficultyPicker } from '@/features/friends/components/ChallengeDifficultyPicker';
import {
  ChallengeLanguagePicker,
  defaultChallengeLanguage,
} from '@/features/friends/components/ChallengeLanguagePicker';
import { StatusAvatar } from '@/features/friends/components/PlayerRow';
import { presenceLabel } from '@/features/friends/format';
import { plusHref } from '@/features/plus/plusLink';
import { useMyProfile } from '@/features/profile/hooks';
import { inviteHref } from '@/features/referrals/href';
import { useStrings } from '@/i18n';
import { challengeFriendStrings } from '@/i18n/screens/challenge-friend';
import { partyStrings } from '@/i18n/screens/party';

/**
 * Desafiar. Sin amigo elegido es el centro de desafíos: «Tengo un código» (casillas que entran solas),
 * «Crear código» (idioma y dificultad se eligen en la pantalla de espera, junto al código), «Crear
 * sala» (se eligen dentro de la sala) y tus amigos con «Desafiar». Con `friend` (id) y `friendName`,
 * el desafío dirigido a ese amigo: elige el idioma (cualquiera con partidas, lo estudien o no) y el modo.
 */
export default function ChallengeFriendScreen() {
  const params = useLocalSearchParams<{ friend?: string; friendName?: string }>();
  return params.friend ? (
    <DirectChallenge friendId={params.friend} friendName={params.friendName} />
  ) : (
    <ChallengeHub />
  );
}

const back = () => (router.canGoBack() ? router.back() : router.replace('/friends'));

/** Amigos para desafiar: primero quien te desafió, después los conectados, después el resto. */
function rankFriends(friends: FriendEntry[]): FriendEntry[] {
  const score = (f: FriendEntry) => (f.inviteCode ? 0 : f.online ? 1 : 2);
  return friends
    .filter((f) => f.state === 'friends')
    .sort((a, b) => score(a) - score(b) || a.username.localeCompare(b.username));
}

function ChallengeHub() {
  const styles = useStyles();
  const s = useStrings(challengeFriendStrings);
  const friends = useFriends();
  const [joining, setJoining] = useState(false);
  const [now] = useState(() => Date.now());
  const studied = useMyProfile().data?.profile.target_language;
  // Arranca en el que estudia (si tiene partidas); se cambia en la espera del código o en la sala.
  const language = defaultChallengeLanguage(studied);
  const mode = GAME_MODES.find((m) => m.id === DEFAULT_GAME_MODE) ?? GAME_MODES[0]!;
  const list = rankFriends(friends.data ?? []);

  const toggleJoin = () => {
    void Haptics.selectionAsync();
    setJoining((j) => !j);
  };
  const createCode = () => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.replace({
      pathname: '/battle',
      params: { challenge: 'host', game: mode.id, language },
    });
  };
  // El mismo casillero sirve para un desafío o para una sala: la base dice de qué es el código.
  // Un código que nadie creó no lleva a ningún lado: devuelve false y la caja dice «no es válido».
  // Sin conexión (no se pudo comprobar), sigue como antes y la pantalla de la partida avisa.
  const join = async (code: string): Promise<boolean> => {
    const kind = await partyApi.lookup(code).catch(() => 'unknown' as const);
    if (kind === null) return false;
    setJoining(false);
    router.replace({ pathname: kind === 'party' ? '/party' : '/battle', params: { code } });
    return true;
  };
  // Sala tipo Kahoot: crearla es de Plus (unirse, gratis). Sin Plus, a la pantalla de Plus.
  const plus = usePlus();
  const p = useStrings(partyStrings);
  const createRoom = () => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (plus === false) return router.push(plusHref('challenge_friend'));
    router.replace({ pathname: '/party', params: { host: '1', language } });
  };

  return (
    <Screen>
      <ScreenHeader title={s.title} onBack={back} />

      {/* El modo (hoy uno solo): una línea, sin elegir. */}
      <View
        style={styles.modeChip}
        accessible
        accessibilityLabel={`${mode.name}, ${mode.duration}`}
      >
        <Zap color={colors.gold} fill={colors.gold} size={14} />
        <Text variant="caption" color="textStrong" style={styles.modeName}>
          {mode.name}
        </Text>
        <Text variant="caption" color="textMuted">
          · {mode.duration} · {s.friendlyShort}
        </Text>
      </View>

      <View style={styles.choices}>
        <ChoiceTile
          icon={<KeyRound color={colors.gold} size={26} />}
          title={s.haveCode}
          subtitle={s.haveCodeSub}
          tone="gold"
          active={joining}
          onPress={toggleJoin}
        />
        <ChoiceTile
          icon={<Sparkles color={colors.onPrimary} size={26} />}
          title={s.createCode}
          subtitle={s.createCodeSub}
          tone="brand"
          accessibilityHint={s.codeHint}
          onPress={createCode}
        />
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${p.createRoom}. ${p.createRoomSub}`}
        accessibilityHint={p.createRoomHint}
        onPress={createRoom}
        style={({ pressed }) => [styles.choiceWrap, pressed && styles.choicePressed]}
      >
        <LinearGradient
          colors={['#7B2EFF', '#FF7A45']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.room}
        >
          <View style={[styles.choiceIcon, styles.choiceIconBrand]}>
            <PartyPopper color={colors.onPrimary} size={26} />
          </View>
          <View style={styles.flex}>
            <Text variant="bodyStrong" color="textStrong">
              {p.createRoom}
            </Text>
            <Text variant="caption" color="text">
              {p.createRoomSub}
            </Text>
          </View>
          <View style={styles.plusBadge}>
            <Crown color="#1A1033" size={12} fill="#1A1033" />
            <Text variant="caption" style={styles.plusBadgeText}>
              {p.plusBadge}
            </Text>
          </View>
        </LinearGradient>
      </Pressable>

      {/* «Tengo un código»: caja centrada encima (la pantalla de atrás no se mueve). */}
      <JoinCodeModal
        visible={joining}
        onClose={() => setJoining(false)}
        onComplete={join}
        title={s.enterCode}
        hint={s.enterCodeHint}
        invalidLabel={s.invalidCode}
        cancelLabel={s.closeCode}
        boxesA11y={s.codeBoxesA11y}
      />

      <View style={styles.sectionHead}>
        <Users color={colors.primarySoft} size={18} />
        <Text
          variant="overline"
          color="textStrong"
          style={[styles.overline, styles.sectionTitle]}
          numberOfLines={1}
        >
          {s.yourFriends}
        </Text>
        {/* Sin amigos, el botón ya está en la tarjeta de abajo. */}
        {list.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => router.push('/add-friends')}
            style={({ pressed }) => [styles.addFriends, pressed && styles.pressed]}
          >
            <UserPlus color={colors.primarySoft} size={16} />
            <Text variant="caption" color="primarySoft" style={styles.addFriendsText}>
              {s.addFriends}
            </Text>
          </Pressable>
        ) : null}
      </View>
      {list.length === 0 ? (
        friends.isPending ? null : (
          <Card style={styles.empty}>
            <Text variant="heading" color="textStrong" align="center">
              {s.noFriendsTitle}
            </Text>
            <Text variant="caption" align="center">
              {s.noFriendsBody}
            </Text>
            <Button
              label={s.addFriends}
              variant="secondary"
              icon={<UserPlus color={colors.textStrong} size={18} />}
              onPress={() => router.push(inviteHref('challenge'))}
            />
          </Card>
        )
      ) : (
        <>
          <Text variant="caption" style={styles.hint}>
            {s.friendsHint}
          </Text>
          <View style={styles.list}>
            {list.map((f) => (
              <Card key={f.userId} style={styles.friend}>
                <StatusAvatar player={f} size={44} online={f.online} />
                <View style={styles.flex}>
                  <Text variant="bodyStrong" color="textStrong" numberOfLines={1}>
                    {f.username}
                  </Text>
                  <Text
                    variant="caption"
                    color={f.online ? 'success' : 'textMuted'}
                    numberOfLines={1}
                  >
                    {presenceLabel(f, now)}
                  </Text>
                </View>
                <ChallengeAction friend={f} />
              </Card>
            ))}
          </View>
        </>
      )}
    </Screen>
  );
}

/** Una de las dos opciones grandes del centro de desafíos. */
function ChoiceTile({
  icon,
  title,
  subtitle,
  tone,
  active,
  accessibilityHint,
  onPress,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  tone: 'gold' | 'brand';
  active?: boolean;
  accessibilityHint?: string;
  onPress: () => void;
}) {
  const styles = useStyles();
  const brand = tone === 'brand';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${subtitle}`}
      accessibilityHint={accessibilityHint}
      accessibilityState={active === undefined ? undefined : { expanded: active }}
      onPress={onPress}
      style={({ pressed }) => [styles.choiceWrap, pressed && styles.choicePressed]}
    >
      <LinearGradient
        colors={
          brand
            ? [gradients.brand[0], gradients.brand[1]]
            : active
              ? ['rgba(245, 197, 66, 0.22)', 'rgba(245, 197, 66, 0.06)']
              : [colors.surfaceRaised, colors.surface]
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.choice,
          brand ? styles.choiceBrand : active ? styles.choiceGoldActive : styles.choiceGold,
        ]}
      >
        <View style={[styles.choiceIcon, brand ? styles.choiceIconBrand : styles.choiceIconGold]}>
          {icon}
        </View>
        <Text variant="bodyStrong" color="textStrong" align="center">
          {title}
        </Text>
        <Text variant="caption" color={brand ? 'text' : 'textMuted'} align="center">
          {subtitle}
        </Text>
      </LinearGradient>
    </Pressable>
  );
}

/** Desafío a un amigo puntual: el rival y el modo (hoy uno solo, la misma partida que Ranked). */
function DirectChallenge({ friendId, friendName }: { friendId: string; friendName?: string }) {
  const styles = useStyles();
  const s = useStrings(challengeFriendStrings);
  const friends = useFriends();
  const [mode, setMode] = useState<GameModeId>(DEFAULT_GAME_MODE);
  const [now] = useState(() => Date.now());
  const studied = useMyProfile().data?.profile.target_language;
  const [picked, setLanguage] = useState<string | null>(null);
  const language = picked ?? defaultChallengeLanguage(studied);
  const [difficulty, setDifficulty] = useState<PartyDifficulty>('auto');

  const friend = friends.data?.find((f) => f.userId === friendId && f.state === 'friends');
  const name = friend?.username ?? friendName;

  const start = () => {
    router.replace({
      pathname: '/battle',
      params: {
        challenge: 'host',
        friend: friendId,
        friendName: name ?? '',
        game: mode,
        language,
        difficulty,
      },
    });
  };

  return (
    <Screen
      footer={
        <Button
          label={s.sendChallenge}
          size="lg"
          icon={<Send color={colors.onPrimary} size={20} />}
          accessibilityHint={s.sendHint(name)}
          onPress={start}
        />
      }
    >
      <ScreenHeader title={s.title} onBack={back} />

      <Card style={styles.rival}>
        {friend ? <StatusAvatar player={friend} size={56} online={friend.online} /> : null}
        <View style={styles.flex}>
          <Text variant="overline" color="primarySoft">
            {s.yourRival}
          </Text>
          <Text variant="heading" color="textStrong" numberOfLines={1}>
            {name ?? s.yourFriend}
          </Text>
          {friend ? (
            <Text variant="caption" color={friend.online ? 'success' : 'textMuted'}>
              {presenceLabel(friend, now)}
            </Text>
          ) : null}
        </View>
        {friend?.placed && friend.rating !== null ? (
          <View style={styles.elo}>
            <RankEmblemForRating rating={friend.rating} size={24} />
            <Text variant="caption" color="text">
              {s.elo(friend.rating)}
            </Text>
          </View>
        ) : null}
      </Card>

      <Text variant="overline" color="textStrong" style={styles.overline}>
        {s.pickLanguage}
      </Text>
      <ChallengeLanguagePicker
        value={language}
        onChange={setLanguage}
        studied={studied}
        studiedLabel={s.youStudy}
      />
      <Text variant="caption" style={styles.hint}>
        {s.languageNote}
      </Text>

      <Text variant="overline" color="textStrong" style={styles.overline}>
        {s.pickDifficulty}
      </Text>
      <ChallengeDifficultyPicker value={difficulty} onChange={setDifficulty} />

      <Text variant="overline" color="textStrong" style={styles.overline}>
        {s.pickMode}
      </Text>
      <View style={styles.modes} accessibilityRole="radiogroup">
        {GAME_MODES.map((m) => (
          <ModeCard key={m.id} mode={m} selected={m.id === mode} onPress={() => setMode(m.id)} />
        ))}
        <View style={styles.soon}>
          <Sparkles color={colors.textSubtle} size={18} />
          <Text variant="caption" color="textMuted">
            {s.moreModes}
          </Text>
        </View>
      </View>

      <Text variant="caption" align="center">
        {s.friendlyNote}
      </Text>
    </Screen>
  );
}

function ModeCard({
  mode,
  selected,
  onPress,
}: {
  mode: GameMode;
  selected: boolean;
  onPress: () => void;
}) {
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={`${mode.name}, ${mode.duration}`}
      accessibilityHint={mode.description}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <LinearGradient
        colors={
          selected ? [gradients.brand[0], gradients.brand[1]] : [colors.surface, colors.surface]
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.mode, selected && styles.modeSelected]}
      >
        <View style={styles.modeIcon}>
          <Zap color={colors.gold} fill={colors.gold} size={24} />
        </View>
        <View style={styles.flex}>
          <Text variant="heading" color="textStrong">
            {mode.name}
          </Text>
          <Text variant="caption" color="text">
            {mode.description}
          </Text>
          <View style={styles.duration}>
            <Timer color={colors.primarySoft} size={14} />
            <Text variant="caption" color="primarySoft">
              {mode.duration}
            </Text>
          </View>
        </View>
        <View style={[styles.radio, selected && styles.radioOn]}>
          {selected ? <Check color={colors.onPrimary} size={16} strokeWidth={3} /> : null}
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1, gap: spacing.xxs },
    rival: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    elo: { alignItems: 'center', gap: spacing.xxs },
    overline: { letterSpacing: 2 },
    modeChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      alignSelf: 'center',
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.md,
      borderRadius: radii.pill,
      backgroundColor: colors.inset,
      borderWidth: 1,
      borderColor: colors.border,
    },
    modeName: { fontWeight: '800' },
    choices: { flexDirection: 'row', gap: spacing.md },
    choiceWrap: { flex: 1 },
    choicePressed: { opacity: 0.9, transform: [{ scale: 0.97 }] },
    choice: {
      flex: 1,
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.md,
      borderRadius: radii.xl,
      borderWidth: 1.5,
    },
    choiceBrand: { borderColor: colors.primaryBright, ...elevation.glow },
    choiceGold: { borderColor: 'rgba(245, 197, 66, 0.45)' },
    choiceGoldActive: { borderColor: colors.gold },
    choiceIcon: {
      width: 56,
      height: 56,
      borderRadius: 28,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.xs,
    },
    choiceIconGold: {
      backgroundColor: 'rgba(245, 197, 66, 0.14)',
      borderWidth: 1,
      borderColor: 'rgba(245, 197, 66, 0.4)',
    },
    choiceIconBrand: { backgroundColor: 'rgba(255, 255, 255, 0.16)' },
    room: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.md,
      borderRadius: radii.lg,
      ...elevation.glow,
    },
    plusBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 999,
      backgroundColor: colors.gold,
    },
    plusBadgeText: { color: '#1A1033', fontWeight: '900' },
    sectionHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    sectionTitle: { flex: 1 },
    addFriends: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      minHeight: 36,
      paddingHorizontal: spacing.md,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    addFriendsText: { fontWeight: '800' },
    hint: { marginTop: -spacing.sm },
    list: { gap: spacing.sm },
    friend: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.sm,
    },
    empty: { gap: spacing.sm, alignItems: 'stretch' },
    modes: { gap: spacing.md },
    mode: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.lg,
      borderRadius: radii.xl,
      borderWidth: 1.5,
      borderColor: colors.border,
    },
    modeSelected: { borderColor: colors.primaryBright, ...elevation.glow },
    modeIcon: {
      width: 52,
      height: 52,
      borderRadius: radii.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(245, 197, 66, 0.12)',
      borderWidth: 1,
      borderColor: 'rgba(245, 197, 66, 0.35)',
    },
    duration: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xxs,
      marginTop: spacing.xxs,
    },
    radio: {
      width: 26,
      height: 26,
      borderRadius: 13,
      borderWidth: 2,
      borderColor: colors.borderStrong,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    soon: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      padding: spacing.md,
      borderRadius: radii.xl,
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: colors.borderStrong,
    },
    pressed: { opacity: 0.85 },
  }),
);
