import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Avatar, Text, palette } from '@/design-system';
import { useStrings } from '@/i18n';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';
import { playSound } from '@/lib/sounds';

import { Burst, Drop, PopIn } from './Celebrate';
import type { ReceivedCheers } from './cheers';
import { FeedButton, FeedLine, KindIcon, ThankedHeart, useStyles } from './parts';
import { friendFeedStrings } from './strings';

/**
 * «Nico y 2 más te felicitaron». Gracias las agradece todas juntas y el corazón queda mientras el componente
 * siga montado: el que lo usa lo monta de nuevo en cada visita.
 */
export function ReceivedCheersView({
  cheers,
  thank,
}: {
  cheers: ReceivedCheers | null;
  /** Falla si la base no pudo. */
  thank: (cheers: ReceivedCheers) => Promise<void>;
}) {
  const styles = useStyles();
  const t = useStrings(friendFeedStrings);
  const [thanked, setThanked] = useState<ReceivedCheers | null>(null);
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);

  const shown = thanked ?? cheers;
  const first = shown?.faces[0];
  if (!shown || !first) return null;
  const names = shown.people > 1 ? t.namesMore(first.username, shown.people - 1) : first.username;

  const press = async () => {
    if (busy.current) return;
    busy.current = true;
    setFailed(false);
    setThanked(shown);
    playSound('star3');
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      await thank(shown);
    } catch {
      busy.current = false;
      setThanked(null);
      setFailed(true);
    }
  };

  return (
    <Drop>
      <View style={[styles.box, !thanked && gold.box]} testID="received-cheers">
        {thanked ? null : (
          <LinearGradient
            colors={['#F5C54229', '#F5C5420A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={gold.fill}
            pointerEvents="none"
          />
        )}
        <View style={styles.row}>
          <View style={styles.who} accessible>
            <View style={gold.faces}>
              {shown.faces.slice(0, 2).map((f, i) => (
                <View key={f.user_id} style={[gold.face, i > 0 && gold.behind]}>
                  <Avatar
                    avatarId={f.avatar_id}
                    photoUrl={avatarPhotoUrl(f.avatar_path)}
                    size={38}
                  />
                </View>
              ))}
            </View>
            <View style={styles.text}>
              <Text variant="bodyStrong" color="textStrong" numberOfLines={1} style={styles.name}>
                {names}
              </Text>
              <FeedLine icon={<KindIcon kind={shown.kind} />}>
                {shown.people > 1 ? t.receivedMore : t.receivedOne}
              </FeedLine>
            </View>
          </View>
          <View>
            {thanked ? <Burst love /> : null}
            {thanked ? (
              <PopIn on>
                <ThankedHeart label={t.thankSent} />
              </PopIn>
            ) : (
              <FeedButton
                label={t.thank}
                accessibilityLabel={t.thankA11y(names)}
                onPress={() => void press()}
                gold
              />
            )}
          </View>
        </View>
        {failed ? (
          <Text
            variant="caption"
            color="danger"
            style={styles.error}
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
          >
            {t.error}
          </Text>
        ) : null}
      </View>
    </Drop>
  );
}

const gold = StyleSheet.create({
  box: { borderColor: '#F5C54299' },
  fill: { ...StyleSheet.absoluteFill, borderRadius: 21 },
  faces: { flexDirection: 'row' },
  face: {
    borderRadius: 21,
    borderWidth: 2,
    borderColor: '#241D2C',
    backgroundColor: palette.ink850,
    margin: -2,
  },
  behind: { marginLeft: -22 },
});
