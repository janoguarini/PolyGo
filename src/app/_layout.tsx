import { QueryClientProvider } from '@tanstack/react-query';
import { Stack, type ErrorBoundaryProps } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ErrorState, LoadingState, ThemeProvider, colors, useTheme } from '@/design-system';
import { adsEnabled } from '@/features/ads';
import { AdsBootstrap } from '@/features/ads/AdsBootstrap';
import { AnalyticsBootstrap } from '@/features/analytics/AnalyticsBootstrap';
import { PurchasesBootstrap } from '@/features/plus/PurchasesBootstrap';
import { AuthProvider, useAuth } from '@/features/auth/AuthProvider';
import { ConfigMissing } from '@/features/auth/ConfigMissing';
import { useApplyProfileInterfaceLanguage } from '@/features/courses/hooks';
import { useClientCompatibility } from '@/features/compat/hooks';
import { MaintenanceGate } from '@/features/maintenance/MaintenanceGate';
import { mustUpdate } from '@/features/compat/status';
import { UpdateRequired } from '@/features/compat/UpdateRequired';
import { RewardToast } from '@/features/cosmetics/RewardToast';
import { PolysToast } from '@/features/polys/PolysToast';
import { useApplySoundEffectsPref } from '@/features/preferences/soundEffects';
import { useQueryDiskCache } from '@/features/learning/useQueryDiskCache';
import { useMyProfile } from '@/features/profile/hooks';
import { PushToast } from '@/features/push/PushToast';
import { usePushRegistration } from '@/features/push/registration';
import { ReferralBootstrap } from '@/features/referrals/ReferralBootstrap';
import { captureInstallReferrerOnce } from '@/features/referrals/smartLinks';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';
import { prefetchImages } from '@/features/perf/prefetchImages';
import { envProblems } from '@/lib/env';
import { configureNotifications } from '@/features/reminders/notifications';
import { useStreakAlertWatcher } from '@/features/widgets/useStreakAlertSync';
import { XpCelebration } from '@/features/xp/XpCelebration';
import {
  getStrings,
  hydrateInterfaceLanguage,
  useInterfaceLanguageHydrated,
  useStrings,
} from '@/i18n';
import { rootStrings } from '@/i18n/screens/root';
import { queryClient } from '@/lib/queryClient';
import { installSessionGuard } from '@/lib/sessionGuard';
import { configureAudio, preloadSounds } from '@/lib/sounds';

export default function RootLayout() {
  useEffect(() => {
    void configureAudio();
    preloadSounds();
    configureNotifications();
    // Sesión cerrada en otro lado o revocada: se detecta y se vuelve al inicio de sesión (no queda trabada).
    installSessionGuard();
    void hydrateInterfaceLanguage();
    // Android instalado desde un enlace compartido: recupera el código de invitación (una vez).
    void captureInstallReferrerOnce();
  }, []);
  return (
    <ThemeProvider>
      <ThemedRoot />
    </ThemeProvider>
  );
}

/** Todo lo que depende del tema va debajo de ThemeProvider. */
function ThemedRoot() {
  const { scheme } = useTheme();
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <View style={{ flex: 1, backgroundColor: colors.background }}>
            <StatusBar style={scheme === 'light' ? 'dark' : 'light'} />
            {envProblems.length > 0 ? <ConfigMissing missing={envProblems} /> : <RootNavigator />}
            {/* Mantenimiento (polygoidiomas.com/status.json): tapa todo sin desmontar la app. */}
            <MaintenanceGate />
          </View>
        </AuthProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

/**
 * Red de seguridad: si una pantalla lanza un error al renderizar, se muestra esto en vez de una
 * pantalla en blanco. El detalle técnico sólo se registra en desarrollo.
 */
export function ErrorBoundary(props: ErrorBoundaryProps) {
  // Reemplaza al layout cuando hay un error: necesita su propio ThemeProvider.
  return (
    <ThemeProvider>
      <ErrorScreen {...props} />
    </ThemeProvider>
  );
}

function ErrorScreen({ error, retry }: ErrorBoundaryProps) {
  const { scheme } = useTheme();
  const t = getStrings(rootStrings);
  if (__DEV__) console.error(error);
  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <StatusBar style={scheme === 'light' ? 'dark' : 'light'} />
        <ErrorState title={t.crashTitle} message={t.crashMessage} onRetry={() => void retry()} />
      </View>
    </SafeAreaProvider>
  );
}

function RootNavigator() {
  useTheme();
  const { session, initializing, recoveringPassword } = useAuth();
  const t = useStrings(rootStrings);
  const languageReady = useInterfaceLanguageHydrated();
  // Antes que cualquier consulta: perfil, camino y banco de palabras desde el disco. Con eso la app abre
  // al instante con lo último conocido (sin «Preparando PolyGo…») y lo refresca en segundo plano.
  useQueryDiskCache();
  const profile = useMyProfile();
  useApplySoundEffectsPref();
  // Avisos del servidor: registra este teléfono al entrar, al volver y si cambia el permiso.
  usePushRegistration();
  // iPhone: el token para cerrar «Salva tu racha» cuando la arranca el servidor.
  useStreakAlertWatcher();
  // El idioma de la interfaz guardado en el perfil (si lo eligió) manda sobre el del dispositivo.
  useApplyProfileInterfaceLanguage();
  // Fase C.5: versión mínima del servidor. No espera la respuesta: sólo bloquea un rechazo explícito.
  const compat = useClientCompatibility();
  // La foto propia se baja apenas se conoce, así el perfil ya la tiene en caché al abrirlo.
  const photoUrl = avatarPhotoUrl(profile.data?.profile.avatar_path);
  useEffect(() => {
    if (photoUrl) prefetchImages([photoUrl]);
  }, [photoUrl]);

  if (compat.data && mustUpdate(compat.data))
    return <UpdateRequired compat={compat.data} onRetry={() => void compat.refetch()} />;
  if (!languageReady || initializing || (session && profile.isPending))
    return <LoadingState label={t.loading} />;
  if (session && profile.isError) {
    return <ErrorState message={t.profileError} onRetry={() => void profile.refetch()} />;
  }

  const signedIn = Boolean(session) && !recoveringPassword;
  const onboarded = Boolean(profile.data?.profile.onboarding_completed_at);
  // A dónde va una pantalla protegida que no corresponde: explícito (sin esto expo-router elige otra
  // pantalla libre, p. ej. /jugar, y con el registro sin terminar se armaba un bucle de redirecciones).
  const home = onboarded ? '/(tabs)' : '/onboarding';

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'fade_from_bottom',
        }}
      >
        <Stack.Protected guard={!session} redirectTo={signedIn ? home : undefined}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
        <Stack.Protected guard={signedIn && !onboarded} redirectTo={signedIn ? home : undefined}>
          <Stack.Screen name="onboarding" />
        </Stack.Protected>
        {/* Con sesión y el registro sin terminar, todo lo de la app manda al registro. Sin esto expo-router
            elegía otra pantalla libre (/jugar, que manda a «Desafiar», protegida → /jugar…: bucle y
            pantalla en blanco «Maximum update depth exceeded» al crear una cuenta, 2026-12-06). */}
        <Stack.Protected
          guard={signedIn && onboarded}
          redirectTo={signedIn && !onboarded ? '/onboarding' : undefined}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="lesson/[id]"
            options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
          />
          <Stack.Screen
            name="review"
            options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
          />
          <Stack.Screen
            name="battle"
            options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
          />
          <Stack.Screen name="challenge/[code]" options={{ animation: 'none' }} />
          <Stack.Screen name="matches" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="leaderboard" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="achievements" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="levels" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="missions" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="shop" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="buy-polys" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="plus" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="review-topics" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="lesson-intro/[id]" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="player/[id]" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen
            name="player-achievements/[id]"
            options={{ animation: 'slide_from_right' }}
          />
          <Stack.Screen name="edit-profile" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="settings" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="feedback" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="courses" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="course-start/[code]" options={{ animation: 'slide_from_right' }} />
          {/* Sin gesto de salida: abandonar el test se confirma con la X (no se guarda nada). */}
          <Stack.Screen
            name="placement/[code]"
            options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
          />
          {/* Prueba para saltar de nivel: igual, salir a mitad se confirma con la X. */}
          <Stack.Screen
            name="skip-level/[level]"
            options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
          />
          <Stack.Screen name="add-friends" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="challenge-friend" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="delete-account" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="invite-friends" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="welcome-rewards" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="coach" options={{ animation: 'slide_from_right' }} />
          {/* Sesión de patrones del Coach: ya contada en el servidor; salir se confirma con la X. */}
          <Stack.Screen
            name="coach-session"
            options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
          />
          {/* El día del plan: igual, salir se confirma con la X. */}
          <Stack.Screen
            name="coach-day"
            options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
          />
          {/* El cofre de una semana terminada que quedó sin abrir, y su informe. */}
          <Stack.Screen name="coach-week" options={{ animation: 'slide_from_bottom' }} />
          {/* Arreglar un error al terminar una Ranked. */}
          <Stack.Screen
            name="coach-fix"
            options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
          />
          {/* Finales de ejemplo (panel interno): sólo development y preview. */}
          <Stack.Screen name="coach-preview" options={{ animation: 'fade' }} />
          <Stack.Screen name="coach-topic" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="coach-errors" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen
            name="ranked-analysis/[battleId]"
            options={{ animation: 'slide_from_right' }}
          />
          {/* Entrenamiento de errores de Ranked: salir de la lección se confirma con la X. */}
          <Stack.Screen
            name="ranked-training"
            options={{ animation: 'slide_from_right', gestureEnabled: false }}
          />
          {/* Panel de administración: sólo janitogap con MFA (lo valida la base). */}
          <Stack.Screen name="admin" options={{ animation: 'slide_from_right' }} />
        </Stack.Protected>
        <Stack.Protected guard={Boolean(session) && recoveringPassword}>
          <Stack.Screen name="reset-password" />
        </Stack.Protected>
        {/* Destino de los enlaces de email: siempre accesible. */}
        <Stack.Screen name="auth-callback" />
        {/* Enlace de invitación: se abre con o sin cuenta; guarda el código y vuelve al inicio. */}
        <Stack.Screen name="invite/[code]" options={{ animation: 'none' }} />
      </Stack>
      {signedIn && onboarded ? <PolysToast /> : null}
      {signedIn && onboarded ? <RewardToast /> : null}
      {signedIn && onboarded ? <PushToast /> : null}
      {signedIn && onboarded ? <XpCelebration /> : null}
      {signedIn && onboarded ? <ReferralBootstrap /> : null}
      {/* AdMob Fase 1: sólo builds de desarrollo (anuncios de prueba). Siempre montado mientras
          esté habilitado, así una salida de sesión o el paso a Plus apagan los anuncios. */}
      {adsEnabled ? <AdsBootstrap /> : null}
      {/* PolyGo Plus: asocia la tienda (RevenueCat) a la cuenta. Sin claves no hace nada. */}
      <PurchasesBootstrap />
      {/* Analítica (PostHog): pantallas vistas y cuenta. Sin EXPO_PUBLIC_POSTHOG_KEY no hace nada. */}
      <AnalyticsBootstrap />
    </>
  );
}
