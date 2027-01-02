import { useMutation } from '@tanstack/react-query';
import * as Linking from 'expo-linking';
import { router, type Href } from 'expo-router';
import { Check, ChevronRight } from 'lucide-react-native';
import { Fragment, useState, type ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, Switch, View } from 'react-native';

import { countryNameIn, type CountryLanguage } from '@shared/countries';
import { flagEmoji } from '@shared/profile';

import {
  ErrorState,
  LoadingState,
  Screen,
  ScreenHeader,
  Text,
  colors,
  radii,
  spacing,
  useTheme,
} from '@/design-system';
import { AdsPrivacyOptionsButton } from '@/features/ads/AdsSettings';
import { useIsSuperadminAccount } from '@/features/admin/api';
import { signOut } from '@/features/auth/api';
import { FormMessage } from '@/features/auth/FormMessage';
import { BlockedUsersSection } from '@/features/blocks/BlockedUsersSection';
import { useChangeInterfaceLanguage } from '@/features/courses/hooks';
import { CoachDevPanel } from '@/features/coach/plan/CoachDevPanel';
import { ExperimentsPanel } from '@/features/experiments/ExperimentsPanel';
import { hasStore } from '@/features/storeReview/activities';
import { openStoreReview } from '@/features/storeReview/openStore';
import { storeReviewStrings } from '@/features/storeReview/strings';
import { feedbackStrings } from '@/features/feedback/strings';
import { ReleaseDevPanel } from '@/features/devPanel/ReleaseDevPanel';
import { forceAllowed } from '@/features/experiments/force';
import { useEnablePush, usePushPermission } from '@/features/friends/components/PushPromptCard';
import { useReplayTour } from '@/features/onboarding/tour';
import { plusHref } from '@/features/plus/plusLink';
import { useSetSoundEffects, useSoundEffectsPref } from '@/features/preferences/soundEffects';
import { useMyProfile, useUpdateSettings } from '@/features/profile/hooks';
import { ClaimCodeCard } from '@/features/referrals/ClaimCodeCard';
import { ReminderSettings } from '@/features/reminders/ReminderSettings';
import {
  INTERFACE_LANGUAGE_FLAGS,
  INTERFACE_LANGUAGE_LABELS,
  INTERFACE_LANGUAGES,
  useInterfaceLanguage,
  useStrings,
  type InterfaceLanguage,
} from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';
import { settingsStrings } from '@/i18n/screens/settings';
import { analyticsAvailable, analyticsEnabled, setAnalyticsEnabled } from '@/lib/analytics';
import { setMetaEnabled } from '@/lib/metaEvents';
import { env } from '@/lib/env';
import { toUserMessage } from '@/lib/errors';

/**
 * Ajustes, compactos: recordatorio, idioma de la app (con bandera), sonido, privacidad, bloqueados y
 * cuenta. Cada opción es una fila con emoji; sólo hay texto de ayuda cuando hace falta hacer algo
 * (notificaciones apagadas, país sin elegir). La app es sólo modo oscuro: no hay «Apariencia».
 */
export default function SettingsScreen() {
  useTheme();
  const t = useStrings(settingsStrings);
  const invite = useStrings(inviteFriendsStrings);
  const feedback = useStrings(feedbackStrings);
  const review = useStrings(storeReviewStrings);
  const { data, isPending, isError, refetch } = useMyProfile();
  const updateSettings = useUpdateSettings();
  const logout = useMutation({ mutationFn: signOut });
  const soundPref = useSoundEffectsPref();
  const setSound = useSetSoundEffects();
  const isAdmin = useIsSuperadminAccount();
  // Analítica (PostHog): el interruptor sólo aparece en builds que la tienen.
  const [usageData, setUsageData] = useState(analyticsEnabled);
  const replayTour = useReplayTour(data?.profile.id);
  const interfaceLanguage = useInterfaceLanguage();
  const changeLanguage = useChangeInterfaceLanguage();

  if (isPending) return <LoadingState />;
  if (isError || !data) return <ErrorState onRetry={() => void refetch()} />;
  const { settings, profile } = data;
  const links = [
    env?.privacyPolicyUrl ? { label: t.privacyPolicy, url: env.privacyPolicyUrl } : null,
    env?.termsUrl ? { label: t.terms, url: env.termsUrl } : null,
    env?.supportUrl ? { label: t.support, url: env.supportUrl } : null,
  ].filter((l): l is { label: string; url: string } => l !== null);

  return (
    <Screen edges={['top', 'bottom']} contentStyle={styles.content}>
      <ScreenHeader title={t.title} onBack={() => router.back()} />

      {/* Sólo la cuenta administradora (janitogap); los datos los autoriza la base. */}
      {isAdmin ? (
        <Section title="Administración">
          <Group>
            <LinkRow
              emoji="📊"
              label="Panel de administración"
              onPress={() => router.push('/admin' as Href)}
            />
          </Group>
        </Section>
      ) : null}

      {/* Cuentas de hasta 7 días sin invitación; después, o con el código ya usado, no aparece. */}
      <ClaimCodeCard
        collapsed={(open) => (
          <Group>
            <LinkRow emoji="🎁" label={invite.invitedBySomeone} onPress={open} />
          </Group>
        )}
      />

      {/* Los recordatorios son notificaciones del teléfono: no existen en la web. */}
      {Platform.OS === 'web' ? null : (
        <Section title={t.reminder}>
          <ReminderSettings />
        </Section>
      )}

      <Section title={t.interfaceLanguage}>
        <Group>
          {INTERFACE_LANGUAGES.map((id, i) => {
            const selected = interfaceLanguage === id;
            return (
              <Fragment key={id}>
                {i > 0 ? <Divider /> : null}
                <Pressable
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  accessibilityLabel={INTERFACE_LANGUAGE_LABELS[id]}
                  onPress={() => changeLanguage.mutate(id)}
                  style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                >
                  <Text style={styles.emoji}>{INTERFACE_LANGUAGE_FLAGS[id]}</Text>
                  <Text
                    variant="bodyStrong"
                    color={selected ? 'textStrong' : 'text'}
                    style={styles.flex}
                  >
                    {INTERFACE_LANGUAGE_LABELS[id]}
                  </Text>
                  {selected ? (
                    <View style={styles.check}>
                      <Check color="#FFFFFF" size={14} strokeWidth={3.5} />
                    </View>
                  ) : null}
                </Pressable>
              </Fragment>
            );
          })}
        </Group>
      </Section>

      <Section title={t.sound}>
        <Group>
          <SwitchRow
            emoji="🔊"
            label={t.soundEffects}
            value={soundPref.data ?? true}
            disabled={soundPref.data === undefined || setSound.isPending}
            onChange={(enabled) => setSound.mutate(enabled)}
          />
        </Group>
      </Section>

      <Section title={t.privacy}>
        <Group>
          <SwitchRow
            emoji="🌎"
            label={t.showCountry}
            a11y={t.showCountryA11y}
            hint={detectedCountryLabel(profile.region, interfaceLanguage) ?? t.showCountryNone}
            value={settings?.show_region ?? true}
            disabled={updateSettings.isPending || !profile.region}
            onChange={(show) => updateSettings.mutate({ show_region: show })}
          />
          <Divider />
          <SwitchRow
            emoji="🟢"
            label={t.showOnline}
            a11y={t.showOnlineA11y}
            value={settings?.show_online ?? true}
            disabled={updateSettings.isPending}
            onChange={(show) => updateSettings.mutate({ show_online: show })}
          />
          <Divider />
          <ChallengePushSetting
            enabled={settings?.notify_challenges ?? true}
            disabled={updateSettings.isPending}
            onChange={(on) => updateSettings.mutate({ notify_challenges: on })}
          />
          {analyticsAvailable() ? (
            <>
              <Divider />
              <SwitchRow
                emoji="📊"
                label={t.usageData}
                a11y={`${t.usageData}. ${t.usageDataHint}`}
                value={usageData}
                onChange={(enabled) => {
                  setAnalyticsEnabled(enabled);
                  setMetaEnabled(enabled);
                  setUsageData(enabled);
                }}
              />
            </>
          ) : null}
        </Group>
        {updateSettings.isError ? (
          <FormMessage tone="error" message={toUserMessage(updateSettings.error)} />
        ) : null}
        <AdsPrivacyOptionsButton />
      </Section>

      {/* Forzar A o B en las pruebas: sólo en builds de desarrollo y preview. */}
      {forceAllowed() ? (
        <Section title="Pruebas A/B">
          <ExperimentsPanel />
        </Section>
      ) : null}
      {forceAllowed() ? (
        <Section title="Coach (interno)">
          <CoachDevPanel />
        </Section>
      ) : null}
      {forceAllowed() ? (
        <Section title="Avisos, energía e historias (interno)">
          <ReleaseDevPanel />
        </Section>
      ) : null}

      <Section title={t.blocked}>
        <BlockedUsersSection />
      </Section>

      <Section title={feedback.section}>
        <Group>
          {hasStore ? (
            <>
              <LinkRow
                emoji="⭐"
                label={review.row}
                a11yHint={review.opens}
                onPress={() => void openStoreReview('settings')}
              />
              <Divider />
            </>
          ) : null}
          <LinkRow
            emoji="💬"
            label={feedback.row}
            onPress={() => router.push('/feedback' as Href)}
          />
        </Group>
      </Section>

      <Section title={t.account}>
        <Group>
          <LinkRow
            emoji="🪪"
            label={`${t.displayName} · ${profile.display_name ?? profile.username ?? ''}`}
            onPress={() => router.push({ pathname: '/edit-profile', params: { tab: 'identity' } })}
          />
          <Divider />
          <LinkRow emoji="✏️" label={t.editProfile} onPress={() => router.push('/edit-profile')} />
          <Divider />
          {/* Para todos: con Plus activo, acá se administra la suscripción (el perfil ya no la muestra). */}
          <LinkRow
            emoji="👑"
            label="PolyGo Plus"
            onPress={() => router.push(plusHref('settings'))}
          />
          {/* Para revisar cómo quedó: por cuenta y no por nombre, que se puede cambiar. */}
          {isAdmin ? (
            <>
              <Divider />
              <LinkRow
                emoji="🎓"
                label={t.replayTutorial}
                onPress={() => {
                  replayTour();
                  router.navigate('/');
                }}
              />
            </>
          ) : null}
          <Divider />
          <LinkRow
            emoji="🚪"
            label={t.signOut}
            tone="danger"
            disabled={logout.isPending}
            onPress={() => logout.mutate()}
          />
          <Divider />
          <LinkRow
            emoji="🗑️"
            label={t.deleteAccount}
            a11yHint={t.deleteAccountHint}
            tone="muted"
            onPress={() => router.push('/delete-account')}
          />
        </Group>
        {logout.isError ? <FormMessage tone="error" message={toUserMessage(logout.error)} /> : null}
      </Section>

      {links.length > 0 ? (
        <View style={styles.links}>
          {links.map((l, i) => (
            <Fragment key={l.url}>
              {i > 0 ? (
                <Text variant="caption" color="textMuted">
                  ·
                </Text>
              ) : null}
              <Pressable
                accessibilityRole="link"
                hitSlop={8}
                onPress={() => void Linking.openURL(l.url)}
              >
                <Text variant="caption" color="primarySoft">
                  {l.label}
                </Text>
              </Pressable>
            </Fragment>
          ))}
        </View>
      ) : null}
    </Screen>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="overline" color="textMuted" style={styles.sectionTitle}>
        {title}
      </Text>
      {children}
    </View>
  );
}

function Group({ children }: { children: ReactNode }) {
  useTheme();
  return (
    <View style={[styles.group, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {children}
    </View>
  );
}

function Divider() {
  useTheme();
  return <View style={[styles.divider, { backgroundColor: colors.border }]} />;
}

function SwitchRow({
  emoji,
  label,
  a11y,
  hint,
  value,
  disabled,
  onChange,
}: {
  emoji: string;
  label: string;
  a11y?: string;
  /** Sólo cuando hace falta hacer algo (p. ej. elegir tu país). */
  hint?: string;
  value: boolean;
  disabled?: boolean;
  onChange: (value: boolean) => void;
}) {
  useTheme();
  return (
    <View style={styles.row}>
      <Text style={styles.emoji}>{emoji}</Text>
      <View style={styles.flex}>
        <Text variant="bodyStrong" color="textStrong">
          {label}
        </Text>
        {hint ? (
          <Text variant="caption" color="textMuted">
            {hint}
          </Text>
        ) : null}
      </View>
      <Switch
        accessibilityLabel={a11y ?? label}
        value={value}
        disabled={disabled}
        onValueChange={onChange}
        trackColor={{ false: colors.surfaceHighlight, true: colors.primary }}
        thumbColor={colors.textStrong}
      />
    </View>
  );
}

function LinkRow({
  emoji,
  label,
  onPress,
  tone,
  disabled,
  a11yHint,
}: {
  emoji: string;
  label: string;
  onPress: () => void;
  tone?: 'danger' | 'muted';
  disabled?: boolean;
  a11yHint?: string;
}) {
  useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={a11yHint}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.row, (pressed || disabled) && styles.pressed]}
    >
      <Text style={styles.emoji}>{emoji}</Text>
      <Text
        variant="bodyStrong"
        color={tone === 'danger' ? 'danger' : tone === 'muted' ? 'textMuted' : 'textStrong'}
        style={styles.flex}
      >
        {label}
      </Text>
      {tone ? null : <ChevronRight color={colors.textMuted} size={18} />}
    </Pressable>
  );
}

/**
 * País detectado (cuenta de la tienda o región del teléfono; src/features/profile/useDetectedCountry.ts):
 * se muestra, no se elige. null si todavía no se detectó.
 */
function detectedCountryLabel(region: string | null, ui: InterfaceLanguage): string | null {
  const name = region ? countryNameIn(COUNTRY_LANG[ui], region) : undefined;
  return name ? `${flagEmoji(region)} ${name}` : null;
}

const COUNTRY_LANG: Record<InterfaceLanguage, CountryLanguage> = {
  es: 'es',
  en: 'en',
  'pt-BR': 'pt',
  it: 'it',
  fr: 'fr',
};

/** Avisos de desafíos: la preferencia vive en la cuenta; el permiso, en el teléfono. */
function ChallengePushSetting({
  enabled,
  disabled,
  onChange,
}: {
  enabled: boolean;
  disabled: boolean;
  onChange: (on: boolean) => void;
}) {
  useTheme();
  const t = useStrings(settingsStrings);
  const enable = useEnablePush('settings');
  const phone = usePushPermission();
  // Sólo se explica algo cuando el teléfono las tiene apagadas (y el usuario las quiere).
  const blocked = phone === 'blocked' && enabled;
  return (
    <View style={styles.row}>
      <Text style={styles.emoji}>⚔️</Text>
      <View style={styles.flex}>
        <Text variant="bodyStrong" color="textStrong">
          {t.challengePush}
        </Text>
        {blocked ? (
          <>
            <Text variant="caption" color="textMuted">
              {t.pushBlocked}
            </Text>
            <Pressable accessibilityRole="button" onPress={() => void Linking.openSettings()}>
              <Text variant="caption" color="primarySoft" style={styles.inlineAction}>
                {t.openPhoneSettings}
              </Text>
            </Pressable>
          </>
        ) : null}
      </View>
      <Switch
        accessibilityLabel={t.challengePushA11y}
        value={enabled}
        disabled={disabled || enable.isPending}
        onValueChange={(on) => {
          onChange(on);
          if (on && phone === 'undetermined') enable.mutate();
        }}
        trackColor={{ false: colors.surfaceHighlight, true: colors.primary }}
        thumbColor={colors.textStrong}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md, paddingBottom: spacing.xl },
  section: { gap: spacing.sm },
  sectionTitle: { paddingHorizontal: spacing.xxs },
  group: { borderRadius: radii.lg, borderWidth: 1, overflow: 'hidden' },
  divider: { height: StyleSheet.hairlineWidth, marginLeft: spacing.md + 32 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 54,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  emoji: { fontSize: 22, lineHeight: 28, width: 30, textAlign: 'center' },
  flex: { flex: 1, gap: 2 },
  pressed: { opacity: 0.6 },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#7C3AED',
  },
  inlineAction: { fontWeight: '800', marginTop: 2 },
  links: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingTop: spacing.sm,
  },
});
