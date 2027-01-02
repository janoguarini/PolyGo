import { router } from 'expo-router';
import * as StoreReview from 'expo-store-review';
import { useState } from 'react';
import { Modal, StyleSheet } from 'react-native';

import { TIERS } from '@shared/ranking';

import { Button, Card, Text, spacing } from '@/design-system';
import { rewardedEnergyAd } from '@/features/ads';
import { setSimulatedAdFailure, type AdFailure } from '@/features/ads/simulateFailure';
import { forceAllowed } from '@/features/experiments/force';
import { useMyProfile } from '@/features/profile/hooks';
import { RankUpView, StreakLostView } from '@/features/push/components/PushAskSheet';
import { SignupPushScreen } from '@/features/push/components/SignupPushScreen';
import { sendTestNotice } from '@/features/reminders/notifications';
import { PushOfferView } from '@/features/reminders/PushOfferPrompt';
import type { StoryAchievement } from '@/features/share/story/content';
import { StoryShareView } from '@/features/share/story/StoryShareView';
import { AfterWinStrip } from '@/features/referrals/AfterWinStrip';
import { resetReviewHistory } from '@/features/storeReview/history';
import { ReviewCardView } from '@/features/storeReview/ReviewCard';
import { useInterfaceLanguage } from '@/i18n';

import { FRIENDS_CASES, FriendsPreview, type FriendsCase } from './FriendsPreview';
import { INVITE_CASES, InvitePreview, type InviteCase } from './InvitePreview';
import { POLYS_CASES, PolysStorePreview, type PolysCase } from './PolysStorePreview';
import { testNotices, type TestNotice } from './notices';

type Ask = 'signup' | 'streak_lost' | 'rank_up' | 'prompt';
const ASKS: [Ask, string][] = [
  ['signup', 'Al terminar el registro'],
  ['streak_lost', 'Perdió la racha'],
  ['rank_up', 'Subió de rango'],
  ['prompt', 'La ventana de siempre'],
];
const FAILURES: [AdFailure | null, string][] = [
  ['error', 'El video falla (error de Google)'],
  ['silence', 'El video nunca llega (10 segundos)'],
  [null, 'El video vuelve a andar'],
];
const DAYS = [
  3, 7, 14, 30, 50, 100, 150, 200, 250, 300, 350, 365, 400, 450, 500, 550, 600, 650, 700, 730, 750,
  1000, 1095,
];
const SECONDS = 10;

/** Herramienta interna (sin traducir): los pedidos de permiso, los avisos, el anuncio que falla y las historias. */
export function ReleaseDevPanel() {
  const ui = useInterfaceLanguage();
  const language = useMyProfile().data?.profile.target_language ?? 'en';
  const [ask, setAsk] = useState<Ask | null>(null);
  const [story, setStory] = useState<StoryAchievement | null>(null);
  const [polys, setPolys] = useState<PolysCase | null>(null);
  const [invite, setInvite] = useState<InviteCase | null>(null);
  const [friends, setFriends] = useState<FriendsCase | null>(null);
  const [strip, setStrip] = useState(false);
  const [reviewCard, setReviewCard] = useState(false);
  const [reviewNote, setReviewNote] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  if (!forceAllowed()) return null;

  const close = () => setAsk(null);
  const sheet = (which: Ask) => ({ visible: ask === which, onAccept: close, onLater: close });
  const send = async (notice: TestNotice) => {
    const permission = await sendTestNotice(notice, SECONDS).catch(() => 'error' as const);
    setNote(
      permission === 'granted'
        ? `«${notice.label}» llega en ${SECONDS} segundos. Sal de la app para verlo.`
        : 'El teléfono no tiene permiso para avisos: actívalo en sus ajustes.',
    );
  };
  const requestReview = async () => {
    const available = await StoreReview.isAvailableAsync().catch(() => false);
    setReviewNote(
      available
        ? 'Pedido. La tienda decide si se ve, y no avisa.'
        : 'Aquí no está disponible (en TestFlight es así siempre).',
    );
    if (available) await StoreReview.requestReview().catch(() => {});
  };
  const resetReviews = () =>
    resetReviewHistory().then(
      () => setReviewNote('Historial borrado. Vuelve a entrar al perfil para ver la tarjeta.'),
      () => setReviewNote('No se pudo borrar.'),
    );
  const simulate = (failure: AdFailure | null) => {
    setSimulatedAdFailure(failure);
    // El video que ya estaba cargado no sirve para la prueba.
    rewardedEnergyAd.discard();
    router.navigate('/');
  };
  const stories: [string, StoryAchievement][] = [
    ...DAYS.map((days): [string, StoryAchievement] => [
      `Racha de ${days}`,
      { kind: 'streak', days, language },
    ]),
    ['Primera victoria', { kind: 'win', language }],
    ...TIERS.slice(1).map((t): [string, StoryAchievement] => [
      `Rango ${t.id}`,
      { kind: 'rank', tier: t.id, language },
    ]),
  ];

  return (
    <Card style={styles.panel}>
      <Text variant="heading">Pedidos de permiso</Text>
      <Text variant="caption">Sólo para verlos: no gastan el permiso ni cuentan como pedidos.</Text>
      {ASKS.map(([id, label]) => (
        <Button key={id} label={label} variant="secondary" onPress={() => setAsk(id)} />
      ))}

      <Text variant="heading">Avisos</Text>
      <Text variant="caption">
        {note ?? `Toca uno y sal de la app: llega en ${SECONDS} segundos.`}
      </Text>
      {testNotices(ui).map((n) => (
        <Button key={n.label} label={n.label} variant="secondary" onPress={() => void send(n)} />
      ))}

      <Text variant="heading">Anuncio de energía</Text>
      <Text variant="caption">Elige uno, abre la energía y toca «Ver video».</Text>
      {FAILURES.map(([failure, label]) => (
        <Button key={label} label={label} variant="secondary" onPress={() => simulate(failure)} />
      ))}

      <Text variant="heading">Historias</Text>
      <Text variant="caption">Se pueden compartir de verdad. No pagan Polys ni se miden.</Text>
      {stories.map(([label, a]) => (
        <Button key={label} label={label} variant="secondary" onPress={() => setStory(a)} />
      ))}

      <Text variant="heading">Pantalla de Polys</Text>
      <Text variant="caption">
        Con 140 Polys de ejemplo y una compra simulada: no cobra, no suma ni gasta nada.
      </Text>
      {POLYS_CASES.map(([id, label]) => (
        <Button key={id} label={label} variant="secondary" onPress={() => setPolys(id)} />
      ))}

      <Text variant="heading">Invitar amigos</Text>
      <Text variant="caption">
        Con amigos de ejemplo: no llama al servidor, no entrega nada y no mide. El mensaje lleva un
        código que no existe.
      </Text>
      {INVITE_CASES.map(([id, label]) => (
        <Button key={id} label={label} variant="secondary" onPress={() => setInvite(id)} />
      ))}
      <Button
        label="La tira de después de ganar"
        variant="secondary"
        onPress={() => setStrip(!strip)}
      />
      {strip ? (
        <AfterWinStrip
          onOpen={() => {
            setStrip(false);
            setInvite('nobody');
          }}
          onClose={() => setStrip(false)}
        />
      ) : null}

      <Text variant="heading">Actividad de amigos</Text>
      <Text variant="caption">
        Con gente de ejemplo: no llama al servidor, no manda nada y no mide.
      </Text>
      {FRIENDS_CASES.map(([id, label]) => (
        <Button key={id} label={label} variant="secondary" onPress={() => setFriends(id)} />
      ))}

      <Text variant="heading">Reseñas</Text>
      <Text variant="caption">{reviewNote ?? 'No miden ni gastan los pedidos del año.'}</Text>
      <Button
        label="Ver la tarjeta"
        variant="secondary"
        onPress={() => setReviewCard(!reviewCard)}
      />
      {reviewCard ? (
        <ReviewCardView
          seen
          onPress={() => setReviewNote('Aquí abriría la tienda.')}
          onClose={() => setReviewCard(false)}
        />
      ) : null}
      <Button
        label="Pedir el cuadro ahora"
        variant="secondary"
        onPress={() => void requestReview()}
      />
      <Button
        label="Borrar el historial de reseñas"
        variant="secondary"
        onPress={() => void resetReviews()}
      />

      <Modal
        visible={friends !== null}
        animationType="slide"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={() => setFriends(null)}
      >
        {friends ? <FriendsPreview name={friends} onClose={() => setFriends(null)} /> : null}
      </Modal>
      <Modal
        visible={invite !== null}
        animationType="slide"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={() => setInvite(null)}
      >
        {invite ? <InvitePreview name={invite} onClose={() => setInvite(null)} /> : null}
      </Modal>
      <Modal
        visible={polys !== null}
        animationType="slide"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={() => setPolys(null)}
      >
        {polys ? <PolysStorePreview name={polys} onClose={() => setPolys(null)} /> : null}
      </Modal>
      <Modal visible={ask === 'signup'} animationType="fade" onRequestClose={close}>
        <SignupPushScreen preview onDone={close} />
      </Modal>
      <StreakLostView {...sheet('streak_lost')} days={12} />
      <RankUpView {...sheet('rank_up')} rating={410} />
      <PushOfferView {...sheet('prompt')} test />
      <Modal
        visible={story !== null}
        transparent
        animationType="none"
        statusBarTranslucent
        onRequestClose={() => setStory(null)}
      >
        {story ? (
          <StoryShareView preview achievement={story} onClose={() => setStory(null)} />
        ) : null}
      </Modal>
    </Card>
  );
}

const styles = StyleSheet.create({ panel: { gap: spacing.sm } });
