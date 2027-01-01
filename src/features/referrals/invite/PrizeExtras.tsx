import { StyleSheet, View } from 'react-native';

import { Text } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { C } from '@/features/polys/store/theme';

import type { InviteSizes } from './layout';
import type { PrizeExtra } from './PrizeArt';

/** Lo demás que trae el premio. Guarda su alto aunque no traiga nada más. */
export function PrizeExtras({ extras, sizes }: { extras: PrizeExtra[]; sizes: InviteSizes }) {
  return (
    <View style={[styles.row, { marginTop: sizes.extraTop, minHeight: sizes.extra }]}>
      {extras.map((e) => (
        <View
          key={e.label}
          style={[styles.chip, { minHeight: sizes.extra }, e.image ? styles.withImage : null]}
        >
          {e.image ? (
            <AppImage
              source={e.image}
              style={{ width: sizes.extraIcon, height: sizes.extraIcon }}
              resizeMode="contain"
              accessible={false}
            />
          ) : null}
          <Text
            style={[styles.text, { fontSize: sizes.extraText }]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            {e.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', alignSelf: 'stretch', gap: 6 },
  chip: {
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: 'rgba(164,125,255,0.45)',
    backgroundColor: 'rgba(29,17,70,0.9)',
  },
  withImage: { paddingLeft: 6 },
  text: { flexShrink: 1, lineHeight: 18, fontWeight: '700', color: C.white },
});
