import { View } from 'react-native';

import { Text } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { useStrings } from '@/i18n';

import { FeedButton, FeedLine, WAVE, useStyles } from './parts';
import { friendFeedStrings } from './strings';

const FOX = { width: 44, height: 44 } as const;

/** «Mis amigos» sin nadie todavía: una fila chica que lleva a Invitar amigos. */
export function EmptyFriends({ onInvite }: { onInvite: () => void }) {
  const styles = useStyles();
  const t = useStrings(friendFeedStrings);
  return (
    <View style={styles.box}>
      <View style={styles.row}>
        <View style={styles.who} accessible>
          <AppImage source={WAVE} style={FOX} resizeMode="contain" />
          <View style={styles.text}>
            <Text variant="bodyStrong" color="textStrong" numberOfLines={1} style={styles.name}>
              {t.emptyTitle}
            </Text>
            <FeedLine>{t.emptyLine}</FeedLine>
          </View>
        </View>
        <FeedButton label={t.emptyButton} onPress={onInvite} gold />
      </View>
    </View>
  );
}
