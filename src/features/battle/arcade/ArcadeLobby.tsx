import { Timer, UserRound } from 'lucide-react-native';
import { useEffect, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  FadeIn,
  ZoomIn,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import type { PublicPlayer } from '@shared/protocol';
import { botCountryFor } from '@shared/botIdentities';
import { botLevelFor } from '@shared/botLevel';
import { COUNTRIES, flagEmoji } from '@shared/profile';
import { getRank } from '@shared/ranking';

import { Text as FitText, TIER_COLORS } from '@/design-system';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { ProfileBackdrop } from '@/features/cosmetics/ProfileBackdrop';
import { LevelBadge } from '@/features/xp/LevelBadge';
import { xpStrings } from '@/features/xp/strings';
import { useRankLabels } from '@/features/ranked/strings';
import { useStrings } from '@/i18n';
import { battleScreenStrings } from '@/i18n/screens/battle';
import { editProfileStrings } from '@/i18n/screens/editProfile';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';

import { ratingNote } from '../labels';
import { playerLook } from '../rivalLook';
import { opponentPlayer, remainingMs, type BattleState } from '../state';
import { arcadeStrings } from './strings';
import { ARCADE_TOUCH, arcade, arcadeRadii, arcadeText } from './theme';

/**
 * Antes de jugar Word Rush (rival encontrado y cuenta regresiva), con la misma identidad oscura que la
 * partida: no hay salto de tema al empezar. Presenta el modo como un único juego de 60 s con sus cuatro
 * formatos, quién juega y si mueve el ELO.
 */
export function ArcadeLobby({
  state,
  now,
  onReady,
  myLook,
  rivalLook,
}: {
  state: BattleState;
  now: number;
  onReady: () => void;
  /** Avatar, marco y fondo de tu perfil, para que tu tarjeta tenga el mismo formato que la del rival. */
  myLook?: MyLook;
  /** Fondo del rival cuando no sale del catálogo de bots (la partida de prueba del tutorial). */
  rivalLook?: MyLook;
}) {
  const t = useStrings(battleScreenStrings);
  const a = useStrings(arcadeStrings);
  const reduceMotion = useReducedMotion();
  const me = state.players.find((p) => p.slot === state.yourSlot);
  const opponent = opponentPlayer(state);
  const seconds = Math.round((state.arcade?.durationMs ?? 60_000) / 1000);
  const note = ratingNote(state, t);

  const { height } = useWindowDimensions();
  const size = lobbySize(height);

  // Un solo armado para «¡Rival encontrado!» y la cuenta regresiva: el encabezado, las tarjetas, lo del
  // medio (VS o número) y lo de abajo ocupan siempre lo mismo, así al empezar nada se mueve de lugar.
  const counting = state.phase === 'countdown';
  const startsIn = counting ? remainingMs(state.startsAt, state.clockOffset, now) : null;
  const shown = startsIn !== null && startsIn > 0 ? Math.ceil(startsIn / 1000) : null;
  const left = counting ? null : remainingMs(state.readyDeadline, state.clockOffset, now);
  const middle = !counting ? (
    <VersusDivider />
  ) : shown === null ? (
    <Text style={styles.go} maxFontSizeMultiplier={1}>
      {startsIn === null ? '…' : t.go}
    </Text>
  ) : (
    <Animated.Text
      key={shown}
      entering={reduceMotion ? undefined : ZoomIn.duration(220)}
      style={[styles.count, { fontSize: size.middle * 0.9, lineHeight: size.middle }]}
      maxFontSizeMultiplier={1}
      accessibilityLabel={a.countdownA11y(shown)}
      accessibilityLiveRegion="polite"
    >
      {shown}
    </Animated.Text>
  );

  return (
    <Animated.View
      entering={reduceMotion ? undefined : FadeIn.duration(200)}
      style={[styles.center, { gap: size.gap }]}
    >
      <View style={styles.head}>
        <Text style={arcadeText.label} maxFontSizeMultiplier={1.2}>
          {counting ? a.getReady : t.opponentFound}
        </Text>
        <View style={styles.modeRow}>
          <Text style={styles.mode} maxFontSizeMultiplier={1.1}>
            {a.modeName}
          </Text>
          <View style={styles.duration}>
            <Timer color={arcade.gold} size={14} />
            <Text style={styles.durationText} maxFontSizeMultiplier={1.2}>
              {a.durationChip(seconds)}
            </Text>
          </View>
        </View>
      </View>
      {opponent ? (
        <View style={styles.versusStack}>
          <PlayerBanner
            player={me}
            name={t.you}
            override={myLook}
            compact={size.compact}
            height={size.banner}
          />
          <View style={[styles.middle, { height: size.middle }]}>{middle}</View>
          <PlayerBanner
            player={opponent}
            name={opponent.username ?? '…'}
            override={rivalLook}
            seed={state.battleId}
            compact={size.compact}
            height={size.banner}
          />
        </View>
      ) : (
        <View style={[styles.middle, { height: size.middle }]}>{middle}</View>
      )}
      {/* En la cuenta regresiva ya no hay nada que confirmar: se oculta, pero conserva su lugar. */}
      <View
        style={[styles.foot, counting && styles.hidden]}
        pointerEvents={counting ? 'none' : 'auto'}
        accessibilityElementsHidden={counting}
        importantForAccessibility={counting ? 'no-hide-descendants' : 'auto'}
      >
        {note ? (
          <Text style={styles.note} maxFontSizeMultiplier={1.2}>
            {note}
          </Text>
        ) : null}
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: counting || state.iAmReady }}
          disabled={counting || state.iAmReady}
          onPress={onReady}
          style={({ pressed }) => [
            styles.ready,
            state.iAmReady && styles.readyDone,
            pressed && styles.pressed,
          ]}
        >
          <Text
            style={[styles.readyText, state.iAmReady && styles.readyTextDone]}
            maxFontSizeMultiplier={1.2}
          >
            {state.iAmReady ? t.waitingOpponent : t.ready}
          </Text>
        </Pressable>
        <Text style={styles.caption} numberOfLines={1} maxFontSizeMultiplier={1.2}>
          {left === null ? ' ' : t.confirmIn(Math.ceil(left / 1000))}
        </Text>
      </View>
    </Animated.View>
  );
}

/** Medidas según el alto del teléfono, para que todo entre también en los chicos. */
function lobbySize(height: number) {
  const tight = height < 700;
  const banner = Math.round(Math.min(168, Math.max(112, (height - 510) / 2)));
  return { banner, compact: banner < 140, middle: tight ? 80 : 104, gap: tight ? 12 : 18 };
}

/** El «VS» entre las dos tarjetas. */
export function VersusDivider({ big = false }: { big?: boolean }) {
  // Grande (espera del desafío directo): el VS dorado late y brilla.
  const reduceMotion = useReducedMotion();
  const beat = useSharedValue(1);
  useEffect(() => {
    if (!big || reduceMotion) return;
    beat.value = withRepeat(withTiming(1.08, { duration: 700 }), -1, true);
  }, [beat, big, reduceMotion]);
  const beating = useAnimatedStyle(() => ({ transform: [{ scale: beat.value }] }));
  return (
    <View style={styles.vsRow} accessibilityElementsHidden importantForAccessibility="no">
      <View style={[styles.vsLine, big && styles.vsLineBig]} />
      <Animated.View style={[styles.vsBadge, big && styles.vsBadgeBig, big && beating]}>
        <Text style={[styles.vsText, big && styles.vsTextBig]}>VS</Text>
      </Animated.View>
      <View style={[styles.vsLine, big && styles.vsLineBig]} />
    </View>
  );
}

/** Borde dorado que respira alrededor de una tarjeta (el amigo invitado, que todavía no aceptó). */
export function PendingGlow({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const glow = useSharedValue(1);
  useEffect(() => {
    if (reduceMotion) return;
    glow.value = withRepeat(withTiming(0.25, { duration: 1100 }), -1, true);
  }, [glow, reduceMotion]);
  const glowing = useAnimatedStyle(() => ({ opacity: glow.value }));
  return (
    <View>
      {children}
      <Animated.View pointerEvents="none" style={[styles.pendingGlow, glowing]} />
    </View>
  );
}

/**
 * El lugar del rival mientras no hay rival: la misma tarjeta, vacía (borde punteado, silueta que late)
 * y el texto de espera.
 */
export function WaitingBanner({
  label,
  compact = false,
  height,
}: {
  label: string;
  compact?: boolean;
  height?: number;
}) {
  const reduceMotion = useReducedMotion();
  const pulse = useSharedValue(1);
  useEffect(() => {
    if (reduceMotion) return;
    pulse.value = withRepeat(withTiming(0.45, { duration: 900 }), -1, true);
  }, [pulse, reduceMotion]);
  const pulsing = useAnimatedStyle(() => ({ opacity: pulse.value }));
  const size = compact ? 64 : 90;
  return (
    <View
      style={[
        styles.banner,
        styles.waitingBanner,
        compact && styles.bannerCompact,
        height ? { height } : null,
      ]}
      accessible
      accessibilityLabel={label}
      accessibilityLiveRegion="polite"
    >
      <View style={styles.bannerContent}>
        <Animated.View
          style={[
            styles.ghostAvatar,
            { width: size, height: size, borderRadius: size / 2 },
            pulsing,
          ]}
        >
          <UserRound color={arcade.muted} size={size * 0.5} />
        </Animated.View>
        <View style={styles.bannerText}>
          <Text style={[styles.bannerName, styles.waitingName]} numberOfLines={1}>
            {label}
          </Text>
          <ActivityIndicator color={arcade.violetGlow} style={styles.waitingSpinner} />
        </View>
      </View>
    </View>
  );
}

/**
 * Tarjeta de jugador a todo el ancho: su fondo de perfil completo, avatar con marco, nombre, ELO y
 * rango con su color. Mismo formato para vos y para el rival. `compact`: más baja (espera con código).
 */
export function PlayerBanner({
  player,
  name,
  override,
  seed,
  compact = false,
  pending,
  height,
}: {
  player: PublicPlayer | undefined;
  name: string;
  override?: MyLook;
  /** Id de la partida: con servidores que no mandan el país, el del bot varía por partida. */
  seed?: string | null;
  compact?: boolean;
  /** Todavía no está (invitación enviada): una píldora con el indicador y este texto. */
  pending?: string;
  /** Alto de la tarjeta (por defecto 168, o 112 compacta). */
  height?: number;
}) {
  const t = useStrings(battleScreenStrings);
  const ranks = useRankLabels();
  const xpT = useStrings(xpStrings);
  const look = resolveLook(player, override);
  const e = useStrings(editProfileStrings);
  // País: el que manda el servidor; si no lo manda (servidor viejo) y es un bot, uno por partida.
  const countryCode =
    player?.country ??
    (player?.isBot && seed ? botCountryFor(`${seed}:${player.username}`) : null) ??
    null;
  const flag = flagEmoji(countryCode);
  const countryLabel = countryCode
    ? e.countryName(countryCode, COUNTRIES.find((c) => c.code === countryCode)?.name ?? countryCode)
    : null;
  const placed = Boolean(player?.isBot) || (player?.gamesPlayed ?? 0) > 0;
  const rating = player?.rating;
  const rank = rating !== undefined ? getRank(rating) : null;
  const level = override?.level ?? playerLevel(player, seed);
  const a11y = [
    t.playerA11y(name, placed ? String(rating ?? '') : null),
    countryLabel,
    level ? xpT.level(level) : null,
  ]
    .filter(Boolean)
    .join(', ');
  return (
    <ProfileBackdrop
      backgroundId={look.backgroundId}
      style={[styles.banner, compact && styles.bannerCompact, height ? { height } : null]}
    >
      <View style={styles.bannerContent} accessible accessibilityLabel={a11y}>
        <View>
          <FramedAvatar
            avatarId={look.avatarId}
            photoUrl={avatarPhotoUrl(player?.avatarPath)}
            size={compact ? (look.frameId ? 60 : 64) : look.frameId ? 84 : 90}
            frameId={look.frameId}
            rating={rating}
          />
          {/* Nivel global: el rombo apoyado en el borde de abajo del avatar. */}
          {level ? (
            <View style={styles.level} pointerEvents="none">
              <LevelBadge level={level} size={compact ? 28 : 38} />
            </View>
          ) : null}
        </View>
        <View style={styles.bannerText}>
          {/* Nombre, país y rango siempre enteros: si son largos, se achica la letra. */}
          <FitText style={styles.bannerName} {...FIT}>
            {name}
          </FitText>
          {flag && countryLabel ? (
            <View style={styles.country}>
              <Text style={styles.countryFlag}>{flag}</Text>
              <FitText style={styles.countryName} {...FIT}>
                {countryLabel}
              </FitText>
            </View>
          ) : null}
          {rating !== undefined ? (
            <FitText style={styles.bannerRating} {...FIT}>
              {placed ? `${rating} ELO` : ranks.unplaced}
              {placed && rank ? (
                <Text style={{ color: TIER_COLORS[rank.tier.id].light }}>
                  {`  ·  ${ranks.label(rank)}`}
                </Text>
              ) : null}
            </FitText>
          ) : null}
          {pending ? (
            <View style={styles.pending} accessibilityLiveRegion="polite">
              <ActivityIndicator color={arcade.gold} size="small" />
              <Text style={styles.pendingText} numberOfLines={1}>
                {pending}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    </ProfileBackdrop>
  );
}

/**
 * Nivel que se ve sobre el avatar: el que manda el servidor; el de un bot sale de su ELO y de la partida
 * (acorde a su rango, distinto cada vez), y quien todavía no juntó XP está en el 1. Sin dato (servidor
 * viejo), nada.
 */
function playerLevel(player: PublicPlayer | undefined, seed?: string | null): number | null {
  if (!player) return null;
  if (player.level) return player.level;
  if (player.isBot) return seed ? botLevelFor(`${seed}:${player.username}`, player.rating) : null;
  return player.level === null ? 1 : null;
}

/** Avatar, marco y fondo con que se dibuja: el del perfil propio (`override`) o el del jugador. */
function resolveLook(player: PublicPlayer | undefined, override?: MyLook) {
  const base = playerLook(player);
  return {
    avatarId: override?.avatarId ?? base.avatarId,
    frameId: override?.frameId ?? base.frameId,
    backgroundId: override?.backgroundId ?? base.backgroundId,
  };
}

/** Lo que el jugador tiene puesto en su perfil (la foto del servidor no trae el fondo). */
export interface MyLook {
  avatarId?: string | null;
  frameId?: string | null;
  backgroundId?: string | null;
  /** Nivel global de XP. */
  level?: number | null;
}

/** Una línea que nunca se corta con «…». */
const FIT = {
  numberOfLines: 1,
  adjustsFontSizeToFit: true,
  minimumFontScale: 0.5,
  maxFontSizeMultiplier: 1.2,
} as const;

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'stretch' },
  head: { alignItems: 'center', gap: 2 },
  middle: { justifyContent: 'center' },
  foot: { gap: 12 },
  hidden: { opacity: 0 },
  // Rival encontrado: tarjetas a todo el ancho, una arriba de la otra, con un VS en el medio.
  versusStack: { alignSelf: 'stretch', gap: 10 },
  // Tarjetas altas: el fondo de perfil se ve más y la pantalla no queda vacía.
  // Altura FIJA e igual para todas las tarjetas (rival encontrado y «Prepárate»): el fondo se recorta
  // siempre igual, tenga o no la línea del país.
  banner: { alignSelf: 'stretch', height: 168, justifyContent: 'center', paddingVertical: 0 },
  bannerCompact: { height: 112 },
  waitingBanner: {
    borderRadius: arcadeRadii.card,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: arcade.border,
    backgroundColor: arcade.card,
    paddingHorizontal: 16,
  },
  ghostAvatar: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: arcade.cardRaised,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: arcade.muted,
  },
  waitingName: { color: arcade.muted, fontSize: 20 },
  pending: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: arcadeRadii.pill,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  pendingText: { color: arcade.gold, fontSize: 14, fontWeight: '900' },
  pendingGlow: {
    ...StyleSheet.absoluteFill,
    borderRadius: arcadeRadii.card,
    borderWidth: 2.5,
    borderColor: arcade.gold,
    shadowColor: arcade.gold,
    shadowOpacity: 0.9,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 0 },
  },
  waitingSpinner: { alignSelf: 'flex-start' },
  level: { position: 'absolute', bottom: -12, left: 0, right: 0, alignItems: 'center' },
  bannerText: { flex: 1, gap: 4 },
  bannerContent: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 4 },
  bannerName: { color: arcade.text, fontSize: 26, lineHeight: 32, fontWeight: '900' },
  bannerRating: { color: arcade.muted, fontSize: 16, lineHeight: 21, fontWeight: '800' },
  country: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    maxWidth: '100%',
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: arcadeRadii.pill,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  countryFlag: { fontSize: 16 },
  countryName: {
    flexShrink: 1,
    color: arcade.text,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '800',
  },
  vsRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  vsLine: { flex: 1, height: 1, backgroundColor: arcade.border },
  vsLineBig: { height: 2, backgroundColor: arcade.violetGlow, opacity: 0.6 },
  vsBadgeBig: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2.5,
    borderColor: arcade.gold,
    shadowColor: arcade.gold,
    shadowOpacity: 0.8,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
  },
  vsTextBig: { fontSize: 26 },
  vsBadge: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: arcade.cardRaised,
    borderWidth: 1.5,
    borderColor: arcade.violetGlow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vsText: { color: arcade.gold, fontSize: 17, fontWeight: '900', fontStyle: 'italic' },
  modeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  mode: {
    color: arcade.text,
    fontSize: 34,
    fontWeight: '900',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  duration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: arcadeRadii.pill,
    borderWidth: 1,
    borderColor: arcade.goldDeep,
  },
  durationText: { color: arcade.gold, fontSize: 14, fontWeight: '900' },
  note: { color: arcade.text, fontSize: 15, fontWeight: '800', textAlign: 'center' },
  ready: {
    minHeight: ARCADE_TOUCH + 4,
    borderRadius: arcadeRadii.card,
    backgroundColor: arcade.gold,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  readyDone: { backgroundColor: arcade.cardRaised },
  pressed: { opacity: 0.85 },
  readyText: { color: arcade.bgDeep, fontSize: 18, fontWeight: '900' },
  readyTextDone: { color: arcade.muted },
  // Alto fijo: vacía (sin plazo) ocupa lo mismo que con texto.
  caption: {
    minHeight: 22,
    color: arcade.muted,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  count: { color: arcade.gold, fontWeight: '900', textAlign: 'center' },
  go: {
    color: arcade.success,
    fontSize: 64,
    lineHeight: 76,
    fontWeight: '900',
    textAlign: 'center',
  },
});
