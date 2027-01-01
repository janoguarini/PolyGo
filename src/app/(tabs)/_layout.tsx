import { Tabs } from 'expo-router';
import { BookOpen, Dumbbell, Sparkles, Swords, User, Users } from 'lucide-react-native';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';

import { colors, useTheme } from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { useCoachEnabled } from '@/features/coach/plan/api';
import { useCoachDot } from '@/features/coach/plan/learnCard';
import { useFriends } from '@/features/friends/api';
import { BattleInviteBanner } from '@/features/friends/components/BattleInviteBanner';
import { useCheersDot } from '@/features/friends/feed/cheers';
import { friendFeedStrings } from '@/features/friends/feed/strings';
import { useBattleInvitePush } from '@/features/friends/push';
import { usePresence, type PresenceInvites } from '@/features/friends/social';
import { useSalesAlertChannel } from '@/features/admin/useSalesAlertChannel';
import { useBackgroundWarmup } from '@/features/perf/useBackgroundWarmup';
import { useWarmNextSteps } from '@/features/learning/reviewWarmup';
import { LessonOutboxReplay } from '@/features/learning/LessonOutboxReplay';
import { useSpeechLanguage } from '@/features/learning/speech';
import { Tutorial } from '@/features/onboarding/Tutorial';
import { useTourPending } from '@/features/onboarding/tour';
import { useMyProfile } from '@/features/profile/hooks';
import { useDetectedCountry } from '@/features/profile/useDetectedCountry';
import { useStarChests } from '@/features/starChests/api';
import { starChestStrings } from '@/features/starChests/strings';
import { usePushOpen, useReminderSync } from '@/features/reminders/hooks';
import { PushOfferPrompt } from '@/features/reminders/PushOfferPrompt';
import { useStoreReviewPrompt } from '@/features/storeReview/useStoreReviewPrompt';
import { useTrialNotice } from '@/features/plus/useTrial';
import { useWelcomeAutoOpen } from '@/features/welcomeRewards/useWelcomeAutoOpen';
import { useStreakAlertSync } from '@/features/widgets/useStreakAlertSync';
import { useStreakWidgetSync } from '@/features/widgets/useStreakWidgetSync';
import { useWidgetSync } from '@/features/widgets/useWidgetSync';
import { useSyncTitleChoice } from '@/features/xp/titleSync';
import { useStrings } from '@/i18n';
import { tabsStrings } from '@/i18n/screens/tabs';

export default function TabsLayout() {
  useTheme();
  const t = useStrings(tabsStrings);
  // Con sesión y onboarding completo: los widgets reflejan las palabras del usuario.
  useWidgetSync();
  // Racha: feliz si hoy ya estudió, triste si no (mismo resumen que la pantalla de inicio).
  useStreakWidgetSync();
  // Pantalla de bloqueo (iOS): alerta para salvar la racha en las últimas 2 h del día (widget + Live Activity).
  useStreakAlertSync();
  useReminderSync();
  // Latido de "en línea"; trae las invitaciones a amistosos y a salas que te mandaron.
  const invites = usePresence().data ?? NO_INVITES;
  // Push de desafíos: registra el token y abre la partida al tocar la notificación.
  useBattleInvitePush();
  // Tutorial (partida de prueba) para cuentas recién creadas.
  const userId = useAuth().session?.user.id;
  const coachOn = useCoachEnabled();
  // Cerró la tarjeta de Aprender y le falta el día: queda un punto en la pestaña.
  const coachDot = useCoachDot();
  // Cofres de estrellas para abrir: un punto en Perfil.
  const starsT = useStrings(starChestStrings);
  const chestDot = Boolean(useStarChests().data?.ready.length);
  // La voz sintetizada habla en el idioma que estudiás.
  const me = useMyProfile();
  useSpeechLanguage(me.data?.profile.target_language);
  // Lo que sigue, precargado en segundo plano: el repaso del día abre sin «Preparando repaso…».
  useWarmNextSteps();
  // Imágenes de perfil/tienda y precios de Plus, en segundo plano tras la primera pantalla.
  useBackgroundWarmup();
  // Sólo janitogap: canal de Android con el sonido de caja para los avisos de venta.
  useSalesAlertChannel();
  // Recompensa diaria: se abre sola tras la primera lección o Ranked del día (una vez por sesión).
  useWelcomeAutoOpen(Boolean(me.data), coachOn);
  // Dos días antes del primer cobro de Plus, su Antes y ahora con la fecha (una sola vez).
  useTrialNotice(Boolean(me.data));
  const tourPending = useTourPending(userId);
  // Tocar un aviso abre su pantalla (el permiso se ofrece abajo, en PushOfferPrompt).
  usePushOpen();
  // Valorar la app: tras 5 actividades entre lecciones y Ranked (o racha 7, Plata, 1 unidad), una sola vez; nunca sobre el tutorial.
  useStoreReviewPrompt(!tourPending);
  // El título elegido (antes sólo en el teléfono) se sube una vez: así lo ven los demás.
  useSyncTitleChoice(userId);
  // País detectado (cuenta de la tienda; si no, región del teléfono). Visible por defecto; sólo se oculta.
  useDetectedCountry();
  // Solicitudes de amistad sin responder + invitaciones: globito en la pestaña Amigos.
  const pendingRequests =
    (useFriends().data?.filter((f) => f.state === 'incoming').length ?? 0) +
    invites.battle.length +
    invites.party.length;
  // Te felicitaron y todavía no lo viste: un punto en Amigos. Si hay globito con número, manda el globito.
  const cheersT = useStrings(friendFeedStrings);
  const cheersDot = useCheersDot() && pendingRequests === 0;
  // En la computadora, las pestañas van en una barra lateral.
  const { width } = useWindowDimensions();
  const sidebar = Platform.OS === 'web' && width >= 900;
  return (
    <View style={styles.root}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primaryBright,
          tabBarInactiveTintColor: colors.textMuted,
          // En el teléfono la pestaña activa se marca sólo con el color violeta del ícono y la
          // etiqueta, sin fondo detrás. En la barra lateral de la computadora sí lleva fondo.
          tabBarActiveBackgroundColor: sidebar ? colors.surfaceHighlight : 'transparent',
          tabBarItemStyle: sidebar
            ? { borderRadius: 12, marginHorizontal: 12, marginVertical: 2 }
            : undefined,
          tabBarPosition: sidebar ? 'left' : 'bottom',
          tabBarLabelPosition: sidebar ? 'beside-icon' : undefined,
          tabBarStyle: sidebar
            ? {
                backgroundColor: colors.backgroundDeep,
                borderRightColor: colors.border,
                width: 220,
                paddingTop: 24,
              }
            : {
                backgroundColor: colors.backgroundDeep,
                borderTopColor: colors.border,
                // En el navegador no hay safe area abajo y la etiqueta quedaba cortada.
                ...(Platform.OS === 'web' ? { height: 64, paddingBottom: 8 } : null),
              },
          tabBarLabelStyle: sidebar
            ? { fontSize: 15, fontWeight: '600', marginLeft: 12 }
            : { fontSize: 11, fontWeight: '600' },
          sceneStyle: { backgroundColor: colors.background },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: t.learn,
            tabBarIcon: ({ color, size }) => <BookOpen color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="practice"
          options={{
            // Mismo lugar y misma ruta: con el Coach nuevo encendido sólo cambia el nombre.
            title: coachOn ? t.coach : t.review,
            tabBarAccessibilityLabel: coachDot ? t.coachPending : undefined,
            tabBarIcon: ({ color, size }) =>
              coachOn ? (
                <View>
                  <Sparkles color={color} size={size} />
                  {coachDot ? <View testID="coach-dot" style={styles.dot} /> : null}
                </View>
              ) : (
                <Dumbbell color={color} size={size} />
              ),
          }}
        />
        <Tabs.Screen
          name="ranked"
          options={{
            title: t.ranked,
            tabBarIcon: ({ color, size }) => <Swords color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="friends"
          options={{
            title: t.friends,
            tabBarAccessibilityLabel: cheersDot ? cheersT.tabA11y : undefined,
            tabBarIcon: ({ color, size }) => (
              <View>
                <Users color={color} size={size} />
                {cheersDot ? <View testID="cheers-dot" style={styles.dot} /> : null}
              </View>
            ),
            tabBarBadge: pendingRequests > 0 ? pendingRequests : undefined,
            tabBarBadgeStyle: { backgroundColor: colors.danger, fontSize: 11 },
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: t.profile,
            tabBarAccessibilityLabel: chestDot ? starsT.tab : undefined,
            tabBarIcon: ({ color, size }) => (
              <View>
                <User color={color} size={size} />
                {chestDot ? <View testID="chest-dot" style={styles.dot} /> : null}
              </View>
            ),
          }}
        />
      </Tabs>
      {/* Lecciones terminadas que no llegaron a guardarse: se reenvían solas. */}
      <LessonOutboxReplay />
      <BattleInviteBanner invites={invites} />
      {/* Avisos: se ofrecen después de la primera lección o partida, antes del permiso del sistema. */}
      <PushOfferPrompt enabled={Boolean(me.data) && !tourPending} />
      {tourPending ? <Tutorial userId={userId} /> : null}
    </View>
  );
}

const NO_INVITES: PresenceInvites = { battle: [], party: [] };

const styles = StyleSheet.create({
  root: { flex: 1 },
  dot: {
    position: 'absolute',
    top: -2,
    right: -4,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.gold,
  },
});
