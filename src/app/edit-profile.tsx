import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { Crown, Lock, Paintbrush, PenLine, ScanFace, Smile } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { cosmeticById, isSkinId, type CosmeticKind, type CosmeticRarity } from '@shared/cosmetics';
import { compatibilityFor, isCosmeticCompatible } from '@shared/cosmeticCompatibility';
import { DEFAULT_AVATAR, USERNAME_MAX, cleanPlayerName, isValidPlayerName } from '@shared/profile';

import {
  Avatar,
  Button,
  ErrorState,
  LoadingState,
  PolyCoin,
  Screen,
  ScreenHeader,
  Text,
  TextField,
  colors,
  elevation,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { FormMessage } from '@/features/auth/FormMessage';
import {
  CosmeticAction,
  ItemTile,
  NoneTile,
  RankLadder,
  useCosmeticContext,
} from '@/features/cosmetics/CosmeticTiles';
import { useCoachEnabled } from '@/features/coach/plan/api';
import {
  buyCosmetic,
  equipCosmetic,
  useOwnedCosmetics,
  useVisibleCosmetics,
} from '@/features/cosmetics/api';
import { cosmeticStatus, isUnlocked } from '@/features/cosmetics/state';
import { cosmeticStrings } from '@/features/cosmetics/strings';
import { usePolys } from '@/features/polys/api';
import { ProfileHeader } from '@/features/profile/components/ProfileHeader';
import { useMyProfile, useUpdateProfile } from '@/features/profile/hooks';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';
import type { PlayerRatingRow, ProfileRow } from '@/lib/database.types';
import { useXp } from '@/features/xp/api';
import { PlayerTitle } from '@/features/xp/PlayerTitle';
import { qaReadOnly } from '@/features/xp/previewGate';
import { STARTING_XP, xpOrStart } from '@/features/xp/startingXp';
import {
  LEVEL_TITLES,
  isTitleUnlocked,
  levelTitle,
  setTitleChoice,
  useTitleChoice,
} from '@/features/xp/titles';
import { saveTitleChoiceRemote } from '@/features/xp/titleSync';
import { xpStrings } from '@/features/xp/strings';
import { useStrings } from '@/i18n';
import { editProfileStrings } from '@/i18n/screens/editProfile';
import { toUserMessage } from '@/lib/errors';
import { useUsernameCheck } from '@/features/profile/useUsernameCheck';
import { useKeyboardVisible } from '@/lib/useKeyboardVisible';

type Tab = 'avatar' | 'identity' | CosmeticKind;

const TABS: { id: Exclude<Tab, 'skin'>; Icon: typeof Smile }[] = [
  { id: 'avatar', Icon: Smile },
  { id: 'frame', Icon: ScanFace },
  { id: 'background', Icon: Paintbrush },
  // Nombre y título (Configuración abre directo esta pestaña).
  { id: 'identity', Icon: PenLine },
];

const isTab = (v: unknown): v is Tab =>
  v === 'avatar' || v === 'frame' || v === 'background' || v === 'identity';

export default function EditProfileScreen() {
  const me = useMyProfile();
  const owned = useOwnedCosmetics();
  const polys = usePolys();
  if (me.isPending || owned.isPending) return <LoadingState />;
  if (me.isError || owned.isError || !me.data) {
    return (
      <ErrorState
        onRetry={() => {
          void me.refetch();
          void owned.refetch();
        }}
      />
    );
  }
  return (
    <EditProfileForm
      profile={me.data.profile}
      rating={me.data.rating}
      owned={new Set(owned.data)}
      balance={polys.data?.balance ?? 0}
    />
  );
}

/**
 * Arriba, tu encabezado de perfil como vista previa: todo lo que tocás (avatar, marco, fondo, nombre,
 * país) se ve ahí al instante. Lo propio se aplica con "Guardar cambios"; lo que no es tuyo se puede
 * comprar desde acá mismo.
 */
function EditProfileForm({
  profile,
  rating,
  owned,
  balance,
}: {
  profile: ProfileRow;
  rating: PlayerRatingRow | null;
  owned: Set<string>;
  balance: number;
}) {
  const styles = useStyles();
  const t = useStrings(editProfileStrings);
  const ct = useStrings(cosmeticStrings);
  const xt = useStrings(xpStrings);
  const update = useUpdateProfile();
  const qc = useQueryClient();
  const { session } = useAuth();
  const ctx = useCosmeticContext(owned);
  const params = useLocalSearchParams<{ tab?: string }>();
  const [tab, setTab] = useState<Tab>(isTab(params.tab) ? params.tab : 'avatar');
  // Con el teclado abierto (escribiendo el nombre) la vista previa se esconde: si no, tapa el campo.
  const keyboardOpen = useKeyboardVisible();
  const [displayName, setDisplayName] = useState(profile.display_name ?? profile.username ?? '');
  const [avatarId, setAvatarIdRaw] = useState(profile.avatar_id);
  const [frameId, setFrameId] = useState(profile.frame_id);
  const [backgroundId, setBackgroundId] = useState(profile.background_id);
  // Sólo se guarda el marco/fondo que el jugador eligió a mano. Los ajustes automáticos de la vista
  // previa (al probar un avatar con el que no combina) no se guardan: si el avatar que se prueba no
  // es suyo, su marco y fondo reales tienen que quedar como estaban.
  const [frameTouched, setFrameTouched] = useState(false);
  const [backgroundTouched, setBackgroundTouched] = useState(false);
  const chooseFrame = (id: string | null) => {
    setFrameId(id);
    setFrameTouched(true);
  };
  const chooseBackground = (id: string | null) => {
    setBackgroundId(id);
    setBackgroundTouched(true);
  };
  // Probar otro avatar cambia SÓLO el avatar: el marco y el fondo quedan como estaban. Si alguno no
  // combina con el avatar que se guarda, se avisa antes de guardar (la base lo saca: trigger
  // profiles_guard_compat).
  const setAvatarId = (id: string) => setAvatarIdRaw(id);
  // Título: el nivel global decide cuáles están desbloqueados (nivel 0 si el servidor no tiene XP).
  const level = xpOrStart(useXp().data)?.level ?? 0;
  const userId = session?.user.id;
  const storedTitle = useTitleChoice(userId);
  const [titleChoice, setTitleChoiceDraft] = useState(storedTitle);
  // Lo guardado: se actualiza después de guardar sin salir (comprar no cierra la tienda).
  const [initial, setInitial] = useState(() => ({
    displayName: profile.display_name ?? profile.username ?? '',
    avatarId: profile.avatar_id,
    avatarPath: profile.avatar_path,
  }));
  // Foto propia subida antes (URL pública) o ninguna: ya no se suben fotos nuevas.
  const initialPhoto = avatarPhotoUrl(initial.avatarPath);
  const [photo, setPhoto] = useState<{ uri: string } | null>(
    initialPhoto ? { uri: initialPhoto } : null,
  );
  const photoChanged = (photo === null) !== (initial.avatarPath === null);

  // Lo bloqueado se puede probar en la vista previa, pero nunca se guarda: sólo lo que el jugador
  // puede usar (comprado, gratis, Plus activo o rango alcanzado). La base lo vuelve a validar.
  const usable = (id: string | null) => {
    if (id === null) return true;
    const item = cosmeticById(id);
    return item ? isUnlocked(item, ctx) : !isSkinId(id);
  };
  // Lo que se está probando sin tenerlo: lo que se vende por Polys se compra al guardar (el botón
  // dice cuánto sale); lo que no (Plus, rango, invitaciones) sólo se prueba.
  const trial = [avatarId, frameId, backgroundId]
    .filter((id): id is string => id !== null && !usable(id))
    .map((id) => cosmeticById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const toBuy = trial.filter((item) => cosmeticStatus(item, ctx, null).kind === 'buy');
  const buying = (id: string | null) => toBuy.some((item) => item.id === id);
  const price = toBuy.reduce((sum, item) => sum + (item.price ?? 0), 0);
  const missing = Math.max(0, price - balance);
  // Lo que no se vende: qué hay que hacer para conseguirlo (Diamante en tal idioma, invitar amigos…).
  const toEarn = trial.filter((item) => !toBuy.includes(item));
  // El avatar que queda guardado: el propio o el que se compra al guardar (una skin que no se vende,
  // como la de Plus, se prueba pero no se guarda).
  const savedAvatar = usable(avatarId) || buying(avatarId) ? avatarId : profile.avatar_id;
  // Marco y fondo se comparan con lo puesto ahora (comprar ya lo pone) y tienen que combinar con el
  // avatar que se guarda: la base rechaza una combinación incompatible.
  const savable = (id: string | null) => usable(id) && isCosmeticCompatible(savedAvatar, id);
  const frameChanged = frameTouched && frameId !== profile.frame_id && savable(frameId);
  const backgroundChanged =
    backgroundTouched && backgroundId !== profile.background_id && savable(backgroundId);
  const avatarChanged = avatarId !== profile.avatar_id && savedAvatar === avatarId;
  // Combinan con la skin que se está probando, pero no con el avatar que se guardaría.
  const blockedByAvatar = [frameTouched && frameId, backgroundTouched && backgroundId].some(
    (id) => typeof id === 'string' && usable(id) && !savable(id),
  );
  // Marco o fondo (propios o que se compran) que no combinan con el avatar que se guarda: la base los
  // saca al guardar. Se avisa antes, con nombre.
  const dropped = [frameId, backgroundId]
    .filter(
      (id): id is string =>
        typeof id === 'string' &&
        (usable(id) || buying(id)) &&
        !isCosmeticCompatible(savedAvatar, id),
    )
    .map((id) => {
      const item = cosmeticById(id);
      return item ? ct.name(item) : id;
    });
  const savedAvatarName = cosmeticById(savedAvatar) ? ct.name(cosmeticById(savedAvatar)!) : '';
  // Un avatar común para volver desde una skin a la foto o a los zorros de siempre.
  const [lastBasicAvatar] = useState(
    isSkinId(profile.avatar_id) ? DEFAULT_AVATAR : profile.avatar_id,
  );
  const skinOn = isSkinId(avatarId);

  // Ya no se suben fotos de la galería: quien tenía una puede volver a ella o quitarla.
  const choosePhoto = () => {
    if (photo && skinOn) setAvatarId(lastBasicAvatar);
  };

  const trimmed = cleanPlayerName(displayName);
  // Un solo nombre para todo: cambiarlo cambia cómo te ven los demás (lo sincroniza la base).
  const nameCheck = useUsernameCheck(trimmed === initial.displayName ? '' : displayName);
  const nameError =
    trimmed.length === 0
      ? t.nameEmpty
      : trimmed === initial.displayName
        ? undefined
        : !isValidPlayerName(trimmed)
          ? t.nameInvalid
          : nameCheck.status === 'taken' && nameCheck.name === trimmed
            ? t.nameTaken
            : undefined;
  const nameChecking = nameCheck.status === 'checking';
  const profileChanged =
    trimmed !== initial.displayName ||
    avatarChanged ||
    photoChanged ||
    frameChanged ||
    backgroundChanged;
  // El título se guarda en este teléfono, no en la base: cambiar sólo el título no escribe en Supabase.
  const titleChanged = titleChoice !== storedTitle;
  const changed = profileChanged || titleChanged || toBuy.length > 0;

  // Aviso de compra hecha: se borra apenas se prueba otra cosa.
  const [boughtCount, setBoughtCount] = useState(0);
  const save = useMutation({
    mutationFn: async () => {
      if (titleChanged && userId) {
        setTitleChoice(userId, titleChoice);
        // También en el servidor: los demás ven el título elegido en tu perfil.
        void saveTitleChoiceRemote(titleChoice).catch(() => undefined);
      }
      // Primero se compra lo que se está probando (la skin antes que marco y fondo: la base valida
      // que combinen con el avatar). Comprar ya lo deja puesto si combina.
      const bought = new Set<string>();
      for (const item of [...toBuy].sort(
        (a, b) => Number(isSkinId(b.id)) - Number(isSkinId(a.id)),
      )) {
        await buyCosmetic(item.id);
        bought.add(item.id);
      }
      if (bought.size > 0) {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        await Promise.all([
          qc.invalidateQueries({ queryKey: ['cosmetics'] }),
          qc.invalidateQueries({ queryKey: ['learning', 'polys'] }),
          qc.invalidateQueries({ queryKey: ['leaderboard'] }),
        ]);
      }
      // La skin recién comprada es la que queda (no la anterior).
      const finalAvatar = savedAvatar;
      if (!profileChanged && !bought.has(avatarId)) {
        if (bought.size > 0) await qc.invalidateQueries({ queryKey: ['profile'] });
        return { bought: bought.size, avatarPath: initial.avatarPath };
      }
      const avatarPath = photo ? initial.avatarPath : null;
      // Primero el avatar: la base valida marco y fondo contra el avatar que ya quedó guardado.
      await update.mutateAsync({
        display_name: trimmed,
        // Lo que se está probando sin tenerlo (y no se vende) no se guarda: queda el avatar actual.
        avatar_id: finalAvatar,
        avatar_path: avatarPath,
      });
      if (frameChanged) await equipCosmetic('frame', frameId);
      if (backgroundChanged) await equipCosmetic('background', backgroundId);
      if (frameChanged || backgroundChanged || bought.size > 0) {
        await Promise.all([
          qc.invalidateQueries({ queryKey: ['cosmetics'] }),
          qc.invalidateQueries({ queryKey: ['profile'] }),
        ]);
      }
      return { bought: bought.size, avatarPath };
    },
    // Si se compró algo, la tienda queda abierta para seguir mirando: lo guardado pasa a ser el punto
    // de partida (el botón vuelve a quedar apagado) y se avisa la compra. Sin compras, guardar vuelve.
    onSuccess: ({ bought, avatarPath }) => {
      if (bought === 0) {
        router.back();
        return;
      }
      setInitial({ displayName: trimmed, avatarId: savedAvatar, avatarPath });
      const url = avatarPhotoUrl(avatarPath);
      setPhoto(url ? { uri: url } : null);
      setFrameTouched(false);
      setBackgroundTouched(false);
      setBoughtCount(bought);
    },
  });
  const purchaseDone = boughtCount > 0 && !changed;

  const previewProfile: ProfileRow = {
    ...profile,
    display_name: trimmed || profile.username,
    avatar_id: avatarId,
    frame_id: frameId,
    background_id: backgroundId,
  };

  return (
    <Screen
      edges={['top', 'bottom']}
      header={
        // Fijo arriba: mientras scrolleás marcos, fondos y avatares, la vista previa sigue a la vista.
        <View style={styles.fixedHeader}>
          <View style={styles.header}>
            <View style={styles.flex}>
              <ScreenHeader title={t.title} onBack={() => router.back()} />
            </View>
            <View style={styles.balance} accessibilityLabel={t.balanceA11y(balance)}>
              <PolyCoin size={20} />
              <Text variant="bodyStrong" color="gold" style={styles.tabular}>
                {balance}
              </Text>
            </View>
          </View>

          {keyboardOpen ? null : (
            <View accessibilityLabel={t.previewA11y}>
              <ProfileHeader
                profile={previewProfile}
                rating={rating}
                preview
                showRank={false}
                subtitle={<PlayerTitle xp={{ ...STARTING_XP, level }} choice={titleChoice} />}
                photoUrl={photo?.uri ?? null}
                footer={
                  <Loadout avatarId={avatarId} frameId={frameId} backgroundId={backgroundId} />
                }
              />
            </View>
          )}

          <View style={styles.tabs} accessibilityRole="tablist">
            {TABS.map(({ id, Icon }) => {
              const active = id === tab;
              return (
                <Pressable
                  key={id}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active }}
                  onPress={() => setTab(id)}
                  style={[styles.tab, active && styles.tabActive]}
                >
                  <Icon color={active ? colors.onPrimary : colors.textMuted} size={16} />
                  <Text
                    variant="bodyStrong"
                    color={active ? 'onPrimary' : 'textMuted'}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    style={styles.shrink}
                  >
                    {t.tabs[id]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      }
      footer={
        <>
          {save.isError ? <FormMessage tone="error" message={toUserMessage(save.error)} /> : null}
          {purchaseDone ? <FormMessage tone="success" message={t.purchased(boughtCount)} /> : null}
          {toEarn.length > 0 ? (
            toEarn.map((item) => (
              <Text key={item.id} variant="bodyStrong" color="textStrong" align="center">
                {`${ct.name(item)}: ${ct.unlockHint(item)}`}
              </Text>
            ))
          ) : blockedByAvatar ? (
            <Text variant="caption" align="center">
              {t.blockedByAvatar}
            </Text>
          ) : null}
          {qaReadOnly ? (
            <Text variant="caption" align="center">
              {t.previewSave}
            </Text>
          ) : null}
          {dropped.length > 0 && !blockedByAvatar ? (
            <Text variant="caption" align="center" color="textMuted">
              {t.droppedOnSave(dropped, savedAvatarName)}
            </Text>
          ) : null}
          {toBuy.length > 0 ? (
            <Text variant="caption" align="center" color={missing > 0 ? 'danger' : 'textMuted'}>
              {missing > 0
                ? t.notEnough(missing)
                : t.buyingOnSave(toBuy.map((item) => ct.name(item)))}
            </Text>
          ) : null}
          <Button
            label={toBuy.length > 0 ? t.buyAndSave(price) : t.save}
            icon={toBuy.length > 0 ? <PolyCoin size={18} /> : undefined}
            size="lg"
            disabled={qaReadOnly || !changed || Boolean(nameError) || nameChecking || missing > 0}
            loading={save.isPending}
            onPress={() => save.mutate()}
          />
        </>
      }
    >
      {tab === 'avatar' ? (
        <>
          <CosmeticPicker
            kind="skin"
            title={t.collection}
            selectedId={skinOn ? avatarId : null}
            equippedId={profile.avatar_id}
            onSelect={(id) => id && setAvatarId(id)}
            ctx={ctx}
            balance={balance}
            avatarId={avatarId}
            photoUrl={null}
          />
          {/* Sólo las skins de arriba. Una foto subida antes se puede volver a elegir o quitar. */}
          {photo ? (
            <>
              <View style={styles.avatarGrid}>
                <Pressable
                  accessibilityRole="radio"
                  accessibilityLabel={t.photoA11y}
                  accessibilityState={{ selected: !skinOn }}
                  onPress={choosePhoto}
                  style={[styles.avatarCell, !skinOn && styles.avatarSelected]}
                >
                  <Avatar avatarId={lastBasicAvatar} photoUrl={photo.uri} size={64} />
                </Pressable>
              </View>
              {skinOn ? (
                <Text variant="caption" align="center">
                  {t.skinPhotoHint}
                </Text>
              ) : (
                <Button label={t.removePhoto} variant="ghost" onPress={() => setPhoto(null)} />
              )}
            </>
          ) : null}
        </>
      ) : tab !== 'identity' ? (
        <CosmeticPicker
          kind={tab}
          selectedId={tab === 'frame' ? frameId : backgroundId}
          equippedId={tab === 'frame' ? profile.frame_id : profile.background_id}
          onSelect={tab === 'frame' ? chooseFrame : chooseBackground}
          ctx={ctx}
          balance={balance}
          avatarId={avatarId}
          photoUrl={photo?.uri ?? null}
        />
      ) : null}

      {tab === 'identity' ? (
        <>
          {/* Nombre: tarjeta destacada, el nombre grande. */}
          <LinearGradient
            colors={['#3F2391', '#24145C', '#160F3A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.identityCard}
          >
            <View style={[styles.identityHead, styles.centered]}>
              <PenLine color={colors.gold} size={18} />
              <Text variant="overline" style={styles.goldText}>
                {t.displayName.toUpperCase()}
              </Text>
            </View>
            <TextField
              label=""
              value={displayName}
              onChangeText={setDisplayName}
              maxLength={USERNAME_MAX}
              autoCapitalize="words"
              error={nameError}
              style={styles.nameInput}
            />
            {nameError ? null : (
              <Text variant="caption" align="center">
                {t.displayNameHint}
              </Text>
            )}
          </LinearGradient>

          <View style={styles.identityHead}>
            <Crown color={colors.gold} fill={colors.gold} size={18} />
            <Text variant="overline" style={styles.goldText}>
              {t.titleCaps}
            </Text>
          </View>
          <Text variant="caption">{t.titleHint}</Text>
          <View
            style={styles.titleGrid}
            accessibilityRole="radiogroup"
            accessibilityLabel={t.titleA11y}
          >
            {[{ title: null, minLevel: 0 }, ...LEVEL_TITLES].map((option) => {
              const selected = titleChoice === option.title;
              const unlocked = option.title === null || isTitleUnlocked(option.title, level);
              return (
                <Pressable
                  key={option.title ?? 'auto'}
                  accessibilityRole="radio"
                  accessibilityLabel={
                    option.title === null
                      ? t.autoA11y(xt.title(levelTitle(level)))
                      : unlocked
                        ? xt.title(option.title)
                        : t.lockedTitleA11y(xt.title(option.title), option.minLevel)
                  }
                  accessibilityState={{ selected, disabled: !unlocked }}
                  disabled={!unlocked}
                  onPress={() => {
                    void Haptics.selectionAsync();
                    setTitleChoiceDraft(option.title);
                  }}
                  style={[
                    styles.titleCard,
                    selected && styles.titleCardSelected,
                    !unlocked && styles.titleLocked,
                  ]}
                >
                  {unlocked ? (
                    <Crown
                      color={colors.gold}
                      fill={selected ? colors.gold : 'transparent'}
                      size={20}
                    />
                  ) : (
                    <Lock color={colors.textMuted} size={18} />
                  )}
                  <View style={styles.shrink}>
                    <Text
                      variant="bodyStrong"
                      color={selected ? 'textStrong' : 'text'}
                      numberOfLines={1}
                    >
                      {option.title === null ? t.auto : xt.title(option.title)}
                    </Text>
                    {unlocked ? null : (
                      <Text variant="caption" numberOfLines={1}>
                        {t.levelShort(option.minLevel).replace(/^\s*·\s*/, '')}
                      </Text>
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </>
      ) : null}
    </Screen>
  );
}

/**
 * Grilla de skins, marcos o fondos: tocar uno lo prueba en la vista previa (también lo bloqueado);
 * abajo se ve qué hace falta para conseguirlo o el botón para desbloquearlo con Polys.
 * Los marcos se agrupan en cosméticos, exclusivos y competitivos (no se mezclan).
 */
function CosmeticPicker({
  kind,
  title,
  selectedId,
  equippedId,
  onSelect,
  ctx,
  balance,
  avatarId,
  photoUrl,
}: {
  kind: CosmeticKind;
  title?: string;
  selectedId: string | null;
  equippedId: string | null;
  onSelect: (id: string | null) => void;
  ctx: ReturnType<typeof useCosmeticContext>;
  balance: number;
  avatarId: string;
  photoUrl: string | null;
}) {
  const styles = useStyles();
  const t = useStrings(editProfileStrings);
  const ct = useStrings(cosmeticStrings);
  // Marcos y fondos: sólo los que combinan con el avatar elegido (también los bloqueados que
  // combinan, para que se vea qué se puede conseguir). Cambia al instante al cambiar de avatar.
  const catalog = useVisibleCosmetics(kind, ctx.owned, useCoachEnabled());
  const all = catalog.filter((c) => kind === 'skin' || isCosmeticCompatible(avatarId, c.id));
  // Cuántos quedan ocultos: así se entiende que no desaparecieron, sino que combinan con otro avatar.
  const hidden = catalog.length - all.length;
  const themedFor = kind === 'skin' ? null : compatibilityFor(avatarId);
  // El gratis que se ve igual que no tener nada (fondo Sólido) hace de «sin nada puesto»: no hay una
  // ficha «Ninguno» aparte. Si el avatar no lo admite (temático), queda «Ninguno» como respaldo.
  const defaultId = DEFAULT_ITEM[kind];
  const hasDefault = defaultId !== undefined && all.some((c) => c.id === defaultId);
  const eqId = equippedId ?? (hasDefault ? defaultId : null);
  const selId = selectedId ?? (hasDefault ? defaultId : null);
  const [rarity, setRarity] = useState<CosmeticRarity | 'all'>('all');
  // Filtros sólo con las rarezas que hay en este catálogo.
  const filters = RARITY_FILTERS.filter((f) => f === 'all' || all.some((c) => c.rarity === f));
  const items = rarity === 'all' ? all : all.filter((c) => c.rarity === rarity);
  const selected = all.find((c) => c.id === selId);
  const pick = (id: string | null) => {
    void Haptics.selectionAsync();
    // Elegir el gratis = no tener nada (null), salvo que ya lo tuviera puesto con su id.
    onSelect(hasDefault && id === defaultId && equippedId !== defaultId ? null : id);
  };
  const tile = (item: (typeof items)[number]) => (
    <ItemTile
      key={item.id}
      item={item}
      status={cosmeticStatus(item, ctx, eqId)}
      avatarId={avatarId}
      photoUrl={photoUrl}
      rating={ctx.rating}
      selected={item.id === selId}
      onPress={() => pick(item.id)}
    />
  );
  const groups =
    kind === 'frame' && rarity === 'all'
      ? [
          {
            label: t.groups.cosmetic,
            items: items.filter((c) => !isExclusive(c) && c.source !== 'rank'),
          },
          { label: t.groups.exclusive, items: items.filter(isExclusive) },
          { label: t.groups.competitive, items: items.filter((c) => c.source === 'rank') },
        ]
      : [{ label: title?.toUpperCase(), items }];
  return (
    <>
      {themedFor ? (
        <View style={styles.compatNote} accessible accessibilityRole="text">
          <Text variant="caption" color="text">
            {t.compatPrefix(kind === 'frame' ? 'frame' : 'background')}
            <Text variant="caption" color="textStrong" style={styles.bold}>
              {(() => {
                const skin = cosmeticById(avatarId);
                return skin ? ct.name(skin) : t.yourAvatar;
              })()}
            </Text>
            . {t.compatHidden(hidden)}
          </Text>
        </View>
      ) : null}
      {kind !== 'skin' && filters.length > 2 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
          accessibilityRole="tablist"
        >
          {filters.map((f) => {
            const active = f === rarity;
            return (
              <Pressable
                key={f}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                onPress={() => setRarity(f)}
                style={[styles.filter, active && styles.filterActive]}
              >
                <Text
                  variant="caption"
                  color={active ? 'onPrimary' : 'text'}
                  style={styles.filterText}
                >
                  {t.rarityFilters[f]}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      ) : null}
      {groups.map((g, i) => (
        <View key={g.label ?? i} style={styles.group}>
          {g.label ? <Text variant="overline">{g.label}</Text> : null}
          <View style={styles.grid}>
            {i === 0 && kind !== 'skin' && rarity === 'all' && !hasDefault ? (
              <NoneTile
                selected={selectedId === null}
                equipped={equippedId === null}
                onPress={() => pick(null)}
              />
            ) : null}
            {g.items.map(tile)}
          </View>
        </View>
      ))}
      {items.length === 0 ? (
        <Text variant="caption" align="center">
          {t.noRarity}
        </Text>
      ) : null}
      {kind === 'frame' && rarity === 'all' ? <RankLadder rating={ctx.rating} /> : null}
      {selected ? (
        <CosmeticAction
          key={selected.id}
          item={selected}
          status={cosmeticStatus(selected, ctx, eqId)}
          balance={balance}
        />
      ) : null}
    </>
  );
}

/**
 * Ítem gratis que equivale a no tener nada puesto (mismo dibujo que el valor null). Sólo el fondo:
 * el marco Básico dibuja un aro que «sin marco» no tiene (clasificación, listas).
 */
const DEFAULT_ITEM: Partial<Record<CosmeticKind, string>> = { background: 'bg_solid' };

const isExclusive = (c: { rarity: string }) => c.rarity === 'exclusive' || c.rarity === 'limited';

/** Lo que llevás puesto en la vista previa: avatar · marco · fondo. */
function Loadout({
  avatarId,
  frameId,
  backgroundId,
}: {
  avatarId: string;
  frameId: string | null;
  backgroundId: string | null;
}) {
  const styles = useStyles();
  const t = useStrings(editProfileStrings);
  const ct = useStrings(cosmeticStrings);
  const nameOf = (id: string) => {
    const item = cosmeticById(id);
    return item ? ct.name(item) : '–';
  };
  const parts = [
    { label: t.loadout.avatar, value: isSkinId(avatarId) ? nameOf(avatarId) : t.basic },
    { label: t.loadout.frame, value: frameId ? nameOf(frameId) : t.basic },
    { label: t.loadout.background, value: backgroundId ? nameOf(backgroundId) : t.solid },
  ];
  return (
    <View
      style={styles.loadout}
      accessible
      accessibilityLabel={parts.map((p) => `${p.label}: ${p.value}`).join(', ')}
    >
      {parts.map((p) => (
        <View key={p.label} style={styles.loadoutCell}>
          <Text variant="overline" style={styles.loadoutLabel} numberOfLines={1}>
            {p.label.toUpperCase()}
          </Text>
          <Text variant="caption" style={styles.loadoutValue} numberOfLines={1}>
            {p.value}
          </Text>
        </View>
      ))}
    </View>
  );
}

const RARITY_FILTERS: readonly (CosmeticRarity | 'all')[] = [
  'all',
  'common',
  'rare',
  'epic',
  'legendary',
  'mythic',
  'exclusive',
];

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    fixedHeader: {
      paddingHorizontal: spacing.xl,
      paddingTop: spacing.sm,
      paddingBottom: spacing.md,
      gap: spacing.md,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
    },
    header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    balance: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.md,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.border,
    },
    tabular: { fontVariant: ['tabular-nums'] },
    tabs: {
      flexDirection: 'row',
      padding: spacing.xs,
      gap: spacing.xs,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    tab: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      minHeight: 46,
      borderRadius: radii.md,
    },
    tabActive: { backgroundColor: colors.primary, ...elevation.glow },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    group: { gap: spacing.sm },
    filters: { gap: spacing.sm, paddingVertical: spacing.xxs },
    filter: {
      paddingHorizontal: spacing.md,
      minHeight: 34,
      justifyContent: 'center',
      borderRadius: radii.pill,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    filterActive: { backgroundColor: colors.primary, borderColor: colors.primaryBright },
    filterText: { fontWeight: '700' },
    avatarGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
      justifyContent: 'center',
    },
    avatarCell: {
      padding: spacing.sm,
      borderRadius: radii.lg,
      borderWidth: 2,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    avatarSelected: { borderColor: colors.primaryBright, backgroundColor: colors.surfaceRaised },
    bold: { fontWeight: '700' },
    compatNote: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radii.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    loadout: { flexDirection: 'row', gap: spacing.xs },
    loadoutCell: { flex: 1, minWidth: 0, alignItems: 'center' },
    // Sobre el fondo del perfil (siempre oscuro): colores claros fijos.
    loadoutLabel: { color: '#C4B5FD' },
    loadoutValue: { color: '#FFFFFF', fontWeight: '700' },
    titleChip: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    titleLocked: { opacity: 0.5 },
    shrink: { flexShrink: 1 },
    goldText: { color: colors.gold },
    identityHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    identityCard: {
      gap: spacing.sm,
      padding: spacing.lg,
      borderRadius: radii.xl,
      borderWidth: 1.5,
      borderColor: 'rgba(245,197,66,0.4)',
    },
    nameInput: { fontSize: 22, fontWeight: '800', textAlign: 'center' },
    centered: { justifyContent: 'center' },
    // Títulos: fichas grandes de dos en dos; el elegido, dorado.
    titleGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    titleCard: {
      flexBasis: '47%',
      flexGrow: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      minHeight: 56,
      paddingHorizontal: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1.5,
      borderColor: colors.borderStrong,
      backgroundColor: colors.surface,
    },
    titleCardSelected: {
      borderColor: colors.gold,
      backgroundColor: 'rgba(245,197,66,0.14)',
    },
  }),
);
