import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Info, Pencil } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';

import { languageConfig } from '@shared/languages';
import { flagEmoji } from '@shared/profile';
import { getRank, isPlaced } from '@shared/ranking';
import { BADGES } from '@shared/referrals';

import {
  BrandCard,
  ProgressBar,
  RankEmblem,
  TIER_COLORS,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { useProfileFlair } from '@/features/cosmetics/api';
import { BADGE_IMAGES } from '@/features/cosmetics/assets';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { PROFILE_ART_HEIGHT, ProfileBackdrop } from '@/features/cosmetics/ProfileBackdrop';
import { PlusSubscriberBadge } from '@/features/plus/components/PlusSubscriberBadge';
import { useRankLabels } from '@/features/ranked/rankNames';
import { useStrings } from '@/i18n';
import { useLanguageName } from '@/i18n/languages';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';
import type { ProfileRow } from '@/lib/database.types';

import { headerStrings } from '../strings';
import { AppImage } from '@/design-system/components/AppImage';

/** Lo que el encabezado necesita: sirve el perfil propio y el público de otro jugador. */
export type HeaderProfile = Pick<ProfileRow, 'username' | 'display_name' | 'avatar_id'> & {
  /** Para las insignias (Plus, invitaciones). */
  id?: string;
  avatar_path?: string | null;
  frame_id?: string | null;
  background_id?: string | null;
  region?: string | null;
};

/** Rating y victorias (posicionado = ganó alguna ranked). */
export interface HeaderRating {
  rating: number;
  wins: number;
}

/**
 * Tarjeta del jugador: arriba el fondo elegido, despejado, con el avatar y el nombre abajo a la
 * izquierda; debajo, fuera del dibujo, la franja de `footer` (el nivel y la barra de XP). En la línea
 * del título van, sólo como íconos, Plus, las insignias y la bandera: el nombre tiene todo el ancho.
 * Es la misma en el perfil propio, el de otro jugador (`readonly`), Editar perfil y la Tienda.
 * Con `preview` es una vista previa: sin toques y con la foto que se está eligiendo (`photoUrl`).
 * Los fondos son siempre oscuros: el texto usa colores claros fijos en ambos temas.
 */
export function ProfileHeader({
  profile,
  rating,
  preview,
  photoUrl,
  readonly,
  showRank = true,
  footer,
  subtitle,
}: {
  profile: HeaderProfile;
  rating: HeaderRating | null;
  preview?: boolean;
  photoUrl?: string | null;
  /** Perfil de otro jugador: el avatar no lleva a Editar perfil. */
  readonly?: boolean;
  /** Tarjeta de rango debajo (la vista previa de Personalizar la omite). */
  showRank?: boolean;
  /** Franja de la tarjeta debajo del dibujo. */
  footer?: ReactNode;
  /**
   * Línea debajo del nombre en lugar de «@usuario» (el perfil propio pone el título por nivel). Sin
   * definir, se muestra el @usuario como siempre; `null` no muestra nada. El username sigue siendo el
   * mismo dato: sólo deja de repetirse en la tarjeta.
   */
  subtitle?: ReactNode;
}) {
  const styles = useStyles();
  const t = useStrings(headerStrings);
  const flag = flagEmoji(profile.region);
  const showHandle =
    Boolean(profile.display_name?.trim()) &&
    profile.display_name!.trim().toLowerCase() !== (profile.username ?? '').toLowerCase();
  const flair = useProfileFlair(profile.id);
  const badges = flair.data?.badges ?? [];
  // Aura dorada: recompensa máxima de invitaciones (10 amigos válidos).
  const aura = badges.includes('elite_inviter');
  const editable = !preview && !readonly;
  const rankRating = rating?.wins ? rating.rating : null;
  // El avatar mide siempre lo mismo y queda en el mismo lugar con cualquier marco (FramedAvatar
  // stable): cambiar de marco o sacarlo no mueve el avatar ni el nombre.
  const narrow = useWindowDimensions().width < 360;
  const avatarSize = narrow ? 76 : 92;
  const avatar = (
    <View>
      {aura ? <View style={styles.aura} pointerEvents="none" /> : null}
      <FramedAvatar
        avatarId={profile.avatar_id}
        photoUrl={photoUrl !== undefined ? photoUrl : avatarPhotoUrl(profile.avatar_path)}
        size={avatarSize}
        frameId={profile.frame_id}
        rating={rankRating}
        fallbackRing={colors.primary}
        instant={preview}
        animated
        stable
      />
    </View>
  );
  const plus = flair.data?.plus === true;
  // Los nombres van de 2 a 20 letras: los largos, en letra más chica para que entren enteros.
  const name = profile.display_name ?? profile.username ?? '';
  return (
    <View style={styles.stack}>
      <View style={styles.playerCard}>
        <ProfileBackdrop backgroundId={profile.background_id} flush style={styles.art}>
          {/* Sólo se oscurece abajo, donde va el nombre: el resto del dibujo queda limpio. */}
          <LinearGradient
            colors={['rgba(8,6,24,0)', 'rgba(8,6,24,0.85)']}
            style={styles.shade}
            pointerEvents="none"
          />
          <View style={styles.identityRow}>
            {editable ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t.customizeA11y}
                onPress={() => router.push('/edit-profile')}
              >
                {avatar}
              </Pressable>
            ) : (
              avatar
            )}
            <View style={styles.identity}>
              <Text
                variant="title"
                numberOfLines={1}
                style={[
                  styles.name,
                  styles.onDark,
                  name.length > 15 ? styles.nameLong : name.length > 11 ? styles.nameMid : null,
                ]}
              >
                {name}
              </Text>
              <View style={styles.metaRow}>
                {subtitle !== undefined ? subtitle : null}
                {/* El @usuario sólo si agrega algo: con un nombre visible distinto (si no, repetiría el nombre). */}
                {subtitle === undefined && showHandle ? (
                  <Text style={styles.handleText} numberOfLines={1}>
                    @{profile.username}
                  </Text>
                ) : null}
                {plus ? <PlusSubscriberBadge label={t.plusSubscriber} iconOnly /> : null}
                {badges.map((b) => (
                  // Insignia ilustrada (assets/profile/badges); el nombre lo dice el lector de pantalla.
                  <View
                    key={b}
                    accessible
                    accessibilityLabel={t.badgeA11y(t.badgeName(b, BADGES[b].name))}
                  >
                    <AppImage
                      source={BADGE_IMAGES[b]}
                      style={styles.badgeImage}
                      resizeMode="contain"
                    />
                  </View>
                ))}
                {flag ? (
                  <Text
                    style={styles.flag}
                    accessibilityLabel={t.countryA11y(profile.region ?? '')}
                  >
                    {flag}
                  </Text>
                ) : null}
              </View>
            </View>
          </View>
          {editable ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t.editProfile}
              hitSlop={8}
              onPress={() => router.push('/edit-profile')}
              style={({ pressed }) => [styles.pencil, pressed && styles.pressed]}
            >
              <Pencil color="#FFFFFF" size={16} strokeWidth={2.5} />
            </Pressable>
          ) : null}
        </ProfileBackdrop>
        {footer ? <View style={styles.footer}>{footer}</View> : null}
      </View>
      {rating && showRank ? <RankSummaryCard rating={rating} interactive={!preview} /> : null}
    </View>
  );
}

/**
 * Rango competitivo actual: emblema del tier, liga y ELO real, con el progreso al siguiente escalón.
 * Toca para abrir la clasificación.
 */
export function RankSummaryCard({
  rating,
  interactive,
  language,
}: {
  rating: HeaderRating;
  interactive: boolean;
  /** Idioma de este rango: su bandera va al lado. Sin saberlo, no va (nunca se adivina). */
  language?: string;
}) {
  const styles = useStyles();
  const t = useStrings(headerStrings);
  const ranks = useRankLabels();
  const languageName = useLanguageName();
  const placement = !isPlaced(rating);
  const rank = getRank(rating.rating);
  const tier = TIER_COLORS[rank.tier.id];
  // Próximo escalón (división o tier) y cuánto ELO falta: el objetivo competitivo inmediato.
  const next = rank.nextStepMin !== null ? getRank(rank.nextStepMin) : null;
  const toNext = rank.nextStepMin !== null ? Math.max(0, rank.nextStepMin - rating.rating) : 0;
  const narrow = useWindowDimensions().width < 360;
  return (
    <BrandCard
      onPress={interactive ? () => router.push('/leaderboard') : undefined}
      accessibilityLabel={`${language ? `${languageName(language)}. ` : ''}${
        placement
          ? t.unplacedA11y
          : t.rankA11y(ranks.label(rank), rating.rating, next ? ranks.label(next) : null, toNext)
      }`}
      contentStyle={styles.rankCard}
    >
      <RankEmblem
        tier={rank.tier.id}
        division={rank.division}
        size={narrow ? 52 : 60}
        dimmed={placement}
      />
      <View style={styles.rankInfo}>
        <View style={styles.rankTop}>
          <Text
            variant="heading"
            numberOfLines={1}
            style={[styles.rankName, { color: placement ? colors.text : tier.light }]}
          >
            {language ? `${languageConfig(language).flag} ` : ''}
            {placement ? t.unplaced : ranks.label(rank)}
          </Text>
          <View style={styles.eloRow}>
            <Text variant="title" color="textStrong" style={styles.tabular}>
              {placement ? '–' : rating.rating}
            </Text>
            <Text variant="caption" color="primarySoft" style={styles.eloUnit}>
              ELO
            </Text>
          </View>
        </View>
        <Text variant="caption" color="text" numberOfLines={2} style={styles.rankHint}>
          {placement ? t.winARanked : next ? t.toNext(toNext, ranks.label(next)) : t.maxRank}
        </Text>
        <ProgressBar
          value={placement ? 0 : rank.progress}
          colors={placement ? undefined : [tier.light, tier.dark]}
          accessibilityLabel={t.rankProgress}
        />
      </View>
      {interactive ? <Info color={colors.textMuted} size={16} style={styles.info} /> : null}
    </BrandCard>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    stack: { gap: spacing.md },
    playerCard: {
      borderRadius: radii.xl,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: 'rgba(196, 181, 253, 0.45)',
      // Oscura fija, como los fondos: el nivel usa colores claros en ambos temas.
      backgroundColor: '#120E26',
    },
    // minHeight: con letra muy grande la tarjeta crece en vez de cortar el nombre.
    art: { minHeight: PROFILE_ART_HEIGHT, justifyContent: 'flex-end', padding: spacing.md },
    shade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 100 },
    identityRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md },
    footer: { paddingVertical: spacing.md, paddingHorizontal: spacing.lg },
    // Texto sobre el fondo del perfil (siempre oscuro), igual en ambos temas.
    onDark: { color: '#FFFFFF' },
    handleText: { flexShrink: 1, color: '#EDE9FE', fontWeight: '600' },
    identity: { flex: 1, minWidth: 0, gap: spacing.xxs, paddingBottom: spacing.xs },
    metaRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      columnGap: spacing.sm,
      rowGap: spacing.xxs,
    },
    pressed: { opacity: 0.75 },
    pencil: {
      position: 'absolute',
      top: spacing.md,
      right: spacing.md,
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(12, 8, 32, 0.6)',
    },
    tabular: { fontVariant: ['tabular-nums'] },
    rankCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    rankInfo: { flex: 1, minWidth: 0, gap: spacing.xxs },
    rankTop: {
      flexDirection: 'row',
      alignItems: 'baseline',
      gap: spacing.sm,
      paddingRight: spacing.lg,
    },
    rankName: { flex: 1, fontSize: 19, lineHeight: 25 },
    rankHint: { lineHeight: 17 },
    eloUnit: { fontWeight: '800' },
    info: { position: 'absolute', top: spacing.sm, right: spacing.sm },
    badgeImage: { width: 22, height: 22 },
    aura: {
      position: 'absolute',
      left: '10%',
      right: '10%',
      top: '6%',
      bottom: '14%',
      borderRadius: 999,
      backgroundColor: 'rgba(250,204,21,0.22)',
      shadowColor: '#FACC15',
      shadowOpacity: 0.95,
      shadowRadius: 22,
      shadowOffset: { width: 0, height: 0 },
      elevation: 12,
    },
    // Sombra suave: se lee aunque el dibujo tenga una zona clara detrás.
    name: {
      textShadowColor: 'rgba(0,0,0,0.55)',
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 6,
    },
    nameMid: { fontSize: 20, lineHeight: 26 },
    nameLong: { fontSize: 16, lineHeight: 22 },
    flag: { fontSize: 18, lineHeight: 24 },
    eloRow: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.xs },
  }),
);
