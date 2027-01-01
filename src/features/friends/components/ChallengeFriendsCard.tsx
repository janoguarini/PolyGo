import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ChevronRight, Gift, Swords } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  Button,
  MIN_TOUCH,
  Text,
  colors,
  elevation,
  radii,
  spacing,
  themedStyles,
  gradients,
} from '@/design-system';
import { mascotChallenge } from '@/design-system/imageData.generated';
import { inviteHref } from '@/features/referrals/href';
import { useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';

import type { FriendEntry } from '../api';
import { friendsStrings } from '../strings';
import { IconTile } from './IconTile';
import { StatusTag } from './PlayerRow';
import { AppImage } from '@/design-system/components/AppImage';

/** Ancho / alto de assets/mascot/challenge.webp. */
const FOX_ASPECT = 520 / 486;
const FOX_HEIGHT = 136;
const FOX_WIDTH = FOX_HEIGHT * FOX_ASPECT;
/** Cuánto lo tapa el botón de abajo. */
const FOX_TUCK = 6;
/** Alto de la parte de arriba: el zorro entra entero, sin pasarse del borde. */
const HERO_HEIGHT = FOX_HEIGHT - spacing.lg - FOX_TUCK - spacing.xs;

/**
 * Desafía al amigo: primero la pantalla para elegir el idioma (cualquiera con partidas, aunque ninguno
 * de los dos lo estudie) y el modo; desde ahí sale la invitación.
 */
export function challengeFriend(friend: Pick<FriendEntry, 'userId' | 'username'>) {
  router.push({
    pathname: '/challenge-friend',
    params: { friend: friend.userId, friendName: friend.username },
  });
}

export function acceptInvite(code: string) {
  router.push({ pathname: '/battle', params: { code } });
}

/** Desafiar / Aceptar / Desafío enviado, según el estado del amigo. */
export function ChallengeAction({ friend, outline }: { friend: FriendEntry; outline?: boolean }) {
  const t = useStrings(friendsStrings);
  if (friend.inviteCode) {
    const code = friend.inviteCode;
    return (
      <Pill
        label={t.accept}
        accessibilityLabel={t.acceptChallengeA11y(friend.username)}
        onPress={() => acceptInvite(code)}
        highlight
        compact={outline}
      />
    );
  }
  if (friend.invitedByMe) return <StatusTag label={t.challengeSent} color="primarySoft" />;
  return (
    <Pill
      label={t.challenge}
      accessibilityLabel={t.challengeA11y(friend.username)}
      onPress={() => challengeFriend(friend)}
      outline={outline}
      compact={outline}
    />
  );
}

function Pill({
  label,
  accessibilityLabel,
  onPress,
  highlight,
  outline,
  compact,
}: {
  label: string;
  accessibilityLabel: string;
  onPress: () => void;
  highlight?: boolean;
  outline?: boolean;
  compact?: boolean;
}) {
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.pill,
        compact && styles.pillCompact,
        outline && styles.pillOutline,
        highlight && styles.pillHighlight,
        pressed && styles.pressed,
      ]}
    >
      <Swords color={outline ? colors.primarySoft : colors.onPrimary} size={16} />
      <Text variant="bodyStrong" color={outline ? 'textStrong' : 'onPrimary'}>
        {label}
      </Text>
    </Pressable>
  );
}

/** Tarjeta principal: el zorro, cuántos amigos hay en línea y «Agregar amigos». */
export function ChallengeFriendsCard({
  friends,
  prizeWaiting = false,
}: {
  friends: FriendEntry[];
  /** Hay un premio de invitaciones por abrir. */
  prizeWaiting?: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(friendsStrings);
  const rewardWaiting = useStrings(inviteFriendsStrings).rewardWaiting;
  const inviteDetail = prizeWaiting ? rewardWaiting : t.inviteRewards;
  const online = friends.filter((f) => f.online);
  return (
    <View style={styles.glow}>
      <LinearGradient
        colors={gradients.brand}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.hero}>
          <AppImage
            source={mascotChallenge}
            style={styles.fox}
            resizeMode="contain"
            fadeDuration={0}
            accessible={false}
            pointerEvents="none"
          />
          <View style={styles.intro}>
            <IconTile>
              <Swords color={colors.primarySoft} size={24} />
            </IconTile>
            <Text variant="heading" color="textStrong" style={styles.title}>
              {t.challengeAFriend}
            </Text>
            {online.length > 0 ? (
              <View style={styles.onlineCount}>
                <View style={styles.dot} />
                <Text variant="caption" color="success">
                  {t.onlineCount(online.length)}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        {/* «¡Desafiar!» abre el centro de desafíos: tus amigos, «Tengo un código» o «Crear código». */}
        <Button
          label={t.challengeNow}
          icon={<Swords color={colors.onPrimary} size={20} />}
          accessibilityHint={t.challengeNowHint}
          onPress={() => router.push('/challenge-friend')}
          style={styles.glowButton}
        />
        {/* Invitar tiene premios (Plus, skins): caja dorada a la vista, no un botón escondido. */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${t.addFriends}. ${inviteDetail}`}
          onPress={() => router.push(inviteHref('friends'))}
          style={({ pressed }) => [pressed && styles.invitePressed]}
        >
          <LinearGradient
            colors={['rgba(245, 197, 66, 0.24)', 'rgba(245, 197, 66, 0.07)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.invite}
          >
            <View style={styles.inviteIcon}>
              <Gift color={colors.brandSolid} size={22} strokeWidth={2.4} />
            </View>
            <View style={styles.inviteText}>
              <Text variant="bodyStrong" color="textStrong">
                {t.addFriends}
              </Text>
              <Text variant="caption" color="gold" numberOfLines={1}>
                {inviteDetail}
              </Text>
            </View>
            <ChevronRight color={colors.gold} size={22} />
          </LinearGradient>
        </Pressable>
      </LinearGradient>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    // La sombra va afuera: la tarjeta recorta al zorro con sus bordes redondeados.
    glow: { borderRadius: radii.xl, backgroundColor: colors.brandSolid, ...elevation.glow },
    card: {
      borderRadius: radii.xl,
      padding: spacing.lg,
      gap: spacing.lg,
      borderWidth: 1.5,
      borderColor: colors.brandBorder,
      overflow: 'hidden',
    },
    hero: { minHeight: HERO_HEIGHT, justifyContent: 'center' },
    // Deja lugar a la derecha para el zorro.
    intro: { gap: spacing.sm, paddingRight: FOX_WIDTH - spacing.lg },
    title: { fontSize: 22, lineHeight: 27, fontWeight: '800' },
    onlineCount: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success },
    glowButton: {
      shadowColor: colors.primaryBright,
      shadowOpacity: 0.7,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 0 },
    },
    // Apoyado sobre lo que sigue (el botón lo tapa apenas), como si asomara detrás.
    fox: {
      position: 'absolute',
      right: -spacing.sm,
      bottom: -(spacing.lg + FOX_TUCK),
      width: FOX_WIDTH,
      height: FOX_HEIGHT,
    },
    pill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      minHeight: MIN_TOUCH,
      paddingHorizontal: spacing.lg,
      borderRadius: radii.pill,
      backgroundColor: colors.primary,
    },
    pillCompact: { paddingHorizontal: spacing.md },
    pillOutline: {
      backgroundColor: 'rgba(124, 58, 237, 0.14)',
      borderWidth: 1.5,
      borderColor: colors.primaryBright,
    },
    pillHighlight: { backgroundColor: colors.successDeep },
    pressed: { opacity: 0.75 },
    invite: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1.5,
      borderColor: colors.gold,
    },
    inviteIcon: {
      width: 42,
      height: 42,
      borderRadius: 21,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.gold,
    },
    inviteText: { flex: 1, gap: 2 },
    invitePressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  }),
);
