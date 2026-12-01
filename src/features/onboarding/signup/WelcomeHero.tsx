import { StyleSheet, Text as RNText, View, useWindowDimensions } from 'react-native';
import Animated from 'react-native-reanimated';

import { Mascot, Text, calmEnter, colors, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import { signupStrings } from './strings';

/** Banderas quietas alrededor del zorro (posición en % del recuadro). */
const ORBIT = [
  { flag: '🇺🇸', top: '4%', left: '6%', size: 38 },
  { flag: '🇮🇹', top: '0%', left: '74%', size: 34 },
  { flag: '🇧🇷', top: '40%', left: '84%', size: 40 },
  { flag: '🇨🇳', top: '70%', left: '2%', size: 34 },
  { flag: '🇫🇷', top: '36%', left: '-2%', size: 30 },
  { flag: '🇪🇸', top: '76%', left: '80%', size: 32 },
] as const;

/** Por debajo de este alto (iPhone SE, mini) el zorro se achica para que nada haga scroll. */
const SHORT_SCREEN = 740;

function Flag({ flag, size }: { flag: string; size: number }) {
  return <RNText style={{ fontSize: size, lineHeight: size * 1.2 }}>{flag}</RNText>;
}

/**
 * Primer paso del registro: el zorro saluda rodeado de banderas, «¡Hola!» y una línea. Nada más: se
 * entiende de un vistazo y entra en la pantalla sin scroll (el idioma de la app va debajo).
 */
export function WelcomeHero() {
  const styles = useStyles();
  const t = useStrings(signupStrings);
  const short = useWindowDimensions().height < SHORT_SCREEN;
  const scale = short ? 0.78 : 1;

  return (
    <View style={styles.wrap}>
      <View style={[styles.stage, { height: 290 * scale }]}>
        <View
          style={[
            styles.halo,
            { width: 230 * scale, height: 230 * scale, borderRadius: 115 * scale },
          ]}
        />
        <Animated.View entering={calmEnter()}>
          <Mascot pose="wave" height={250 * scale} />
        </Animated.View>
        {ORBIT.map((o, i) => (
          <Animated.View
            key={o.flag}
            entering={calmEnter(60 + i * 15)}
            style={[styles.flag, { top: o.top, left: o.left }]}
            pointerEvents="none"
            accessible={false}
          >
            <Flag flag={o.flag} size={Math.round(o.size * scale)} />
          </Animated.View>
        ))}
      </View>

      <Animated.View entering={calmEnter(80)} style={styles.texts}>
        <Text variant="display" align="center" color="textStrong">
          {t.hello}
        </Text>
        <Text variant="bodyStrong" align="center" color="text">
          {t.tagline}
        </Text>
      </Animated.View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: { alignItems: 'center', gap: spacing.md },
    stage: {
      width: 320,
      maxWidth: '100%',
      alignItems: 'center',
      justifyContent: 'center',
    },
    halo: {
      position: 'absolute',
      backgroundColor: colors.primary,
      opacity: 0.22,
      shadowColor: '#8B5CF6',
      shadowOpacity: 0.9,
      shadowRadius: 50,
      shadowOffset: { width: 0, height: 0 },
    },
    flag: { position: 'absolute' },
    texts: { gap: spacing.xs, alignItems: 'center' },
  }),
);
