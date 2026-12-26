import { router, useLocalSearchParams } from 'expo-router';
import { X } from 'lucide-react-native';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Alert,
  BackHandler,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { gameLink } from '@shared/gameLink';
import { isPartyDifficulty, type PartySettings } from '@shared/protocol';

import { ArcadeStage } from '@/features/battle/arcade/ArcadeStage';
import { arcade, arcadeText } from '@/features/battle/arcade/theme';
import { battleErrorMessage, battleServerConfigured } from '@/features/battle/client';
import {
  PartyCountdown,
  PartyLobbyView,
  PartyMessage,
  PartyResults,
} from '@/features/battle/party/PartyViews';
import { isInBattle, remainingMs } from '@/features/battle/state';
import { useBattleStore } from '@/features/battle/store';
import { useBattleSession, useNow } from '@/features/battle/useBattleSession';
import { useSpeechLanguage } from '@/features/learning/speech';
import { plusHref } from '@/features/plus/plusLink';
import { useMyProfile } from '@/features/profile/hooks';
import { trackSmartLinkCreated } from '@/features/referrals/smartLinks';
import { getStrings, useStrings } from '@/i18n';
import { partyStrings } from '@/i18n/screens/party';
import { plusStrings } from '@/i18n/screens/plus';
import { track } from '@/lib/analytics';

/**
 * Sala tipo Kahoot. `?host=1&language=xx`: crea la sala (requiere PolyGo Plus) y la abre; `?code=XXXXXX`:
 * entra a la sala de otro (gratis). Todos juegan la misma partida de Ranked (60 s, sin ELO) y al final
 * ven el podio y su puesto; después vuelven a la sala para jugar otra.
 */
export default function PartyScreen() {
  const params = useLocalSearchParams<{
    host?: string;
    language?: string;
    difficulty?: string;
    code?: string;
  }>();
  const t = useStrings(partyStrings);
  const session = useBattleSession();
  const state = useBattleStore();
  const now = useNow();
  const [starting, setStarting] = useState(false);
  const isHost = params.host === '1';

  useEffect(() => {
    if (!battleServerConfigured) return;
    if (isHost) {
      track('party_created', { language: params.language ?? null });
      session.startParty({
        role: 'host',
        language: params.language,
        difficulty: isPartyDifficulty(params.difficulty) ? params.difficulty : undefined,
      });
    } else if (params.code) {
      track('party_joined', {});
      session.startParty({ role: 'guest', code: params.code });
    }
    // Sólo al montar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // La sala puede ser en otro idioma: mientras dura, la voz habla ese idioma.
  const myProfile = useMyProfile().data?.profile;
  const profileLanguage = myProfile?.target_language;
  // Código de invitación de quien comparte: el enlace lo lleva para atribuir a quien se instale.
  const myRef = myProfile?.public_code ?? null;
  const roomLanguage = state.languageCode;
  // Siempre el de la sala (aunque sea el del perfil): otra pantalla pudo dejar la voz en otro idioma.
  useSpeechLanguage(roomLanguage ?? profileLanguage);

  // Una partida cancelada antes de empezar (se fueron todos): de vuelta a la sala.
  const { partyBack } = session;
  useEffect(() => {
    if (state.phase === 'cancelled' && state.party) partyBack();
  }, [state.phase, state.party, partyBack]);

  const finished = state.phase === 'finished' ? state.result : null;
  useEffect(() => {
    if (!finished?.party) return;
    track('party_finished', { rank: finished.party.rank, total: finished.party.total });
  }, [finished]);

  const exit = useCallback(() => {
    const current = useBattleStore.getState();
    const s = getStrings(partyStrings);
    const playing = current.phase === 'playing';
    const hosting = current.party?.isHost === true;
    const go = () => {
      session.leave();
      if (router.canGoBack()) router.back();
      else router.replace('/ranked');
    };
    if (playing || (hosting && current.party && current.party.members.length > 1)) {
      Alert.alert(s.leaveTitle, hosting ? s.leaveHostBody : s.leaveGameBody, [
        { text: s.stay, style: 'cancel' },
        { text: s.confirmLeave, style: 'destructive', onPress: go },
      ]);
      return;
    }
    go();
  }, [session]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      exit();
      return true;
    });
    return () => sub.remove();
  }, [exit]);

  const start = useCallback(async () => {
    setStarting(true);
    const error = await session.startPartyGame();
    setStarting(false);
    if (error) Alert.alert(battleErrorMessage(error));
  }, [session]);

  const changeSettings = useCallback(
    async (settings: PartySettings) => {
      const error = await session.partySettings(settings);
      if (error) Alert.alert(battleErrorMessage(error));
      return error === null;
    },
    [session],
  );

  const code = state.party?.code;
  const share = useCallback(() => {
    if (!code) return;
    void Share.share({
      message: getStrings(partyStrings).shareMessage(code, gameLink(code, myRef)),
    }).catch(() => {});
    trackSmartLinkCreated('party', Boolean(myRef));
  }, [code, myRef]);

  const plusCta = useStrings(plusStrings).cta;

  let body: ReactNode;
  if (!battleServerConfigured) {
    body = (
      <PartyMessage title={battleErrorMessage('connection')} action={t.back} onAction={exit} />
    );
  } else if (state.phase === 'error' && state.errorCode) {
    const plus = state.errorCode === 'plus_required';
    body = (
      <PartyMessage
        title={battleErrorMessage(state.errorCode)}
        action={plus ? plusCta : t.back}
        onAction={plus ? () => router.replace(plusHref('party')) : exit}
      />
    );
  } else if (finished?.party) {
    body = (
      <PartyResults
        result={finished.party}
        roomOpen={state.party !== null}
        onBackToRoom={partyBack}
        onExit={exit}
      />
    );
  } else if (state.phase === 'playing' && state.arcade && session.arcadeAnswer) {
    body = <ArcadeStage state={state} now={now} onAnswer={session.arcadeAnswer} />;
  } else if (isInBattle(state)) {
    const left = remainingMs(state.startsAt, state.clockOffset, now);
    body = <PartyCountdown seconds={left === null ? null : Math.ceil(left / 1000)} />;
  } else if (state.partyClosed) {
    body = (
      <PartyMessage
        title={state.partyClosed === 'expired' ? t.closedExpired : t.closedHostLeft}
        action={t.back}
        onAction={exit}
      />
    );
  } else if (state.party) {
    body = (
      <PartyLobbyView
        lobby={state.party}
        starting={starting}
        onStart={start}
        onShare={share}
        onSettings={changeSettings}
      />
    );
  } else {
    body = (
      <View style={styles.loading}>
        <ActivityIndicator color={arcade.violetGlow} />
        <Text style={arcadeText.label}>{isHost ? t.creating : t.connecting}</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <SafeAreaView edges={['top', 'bottom']} style={styles.safe}>
        <View style={styles.topBar}>
          <Text style={arcadeText.label}>{t.label}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.leave}
            onPress={exit}
            hitSlop={12}
            style={styles.exit}
          >
            <X color={arcade.muted} size={20} />
          </Pressable>
        </View>
        {body}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: arcade.bg },
  safe: { flex: 1, paddingHorizontal: 16, gap: 12 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
  },
  exit: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: arcade.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});
