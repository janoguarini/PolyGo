import { StyleSheet, Text as RNText, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Mascot, Text, calmEnter, colors, radii, spacing, themedStyles } from '@/design-system';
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

/** Emoji de cada característica; el texto sale de signupStrings.features (mismo orden). */
const FEATURE_EMOJIS = ['⚔️', '⚡', '🔥'] as const;

function Flag({ flag, size }: { flag: string; size: number }) {
  return <RNText style={{ fontSize: size, lineHeight: size * 1.2 }}>{flag}</RNText>;
}

/** Primer paso del registro: el zorro saluda rodeado de banderas; tres chips dicen de qué se trata. */
export function WelcomeHero() {
  const styles = useStyles();
  const t = useStrings(signupStrings);

  return (
    <View style={styles.wrap}>
      <View style={styles.stage}>
        <View style={styles.halo} />
        <Animated.View entering={calmEnter()}>
          <Mascot pose="wave" height={250} />
        </Animated.View>
        {ORBIT.map((o, i) => (
          <Animated.View
            key={o.flag}
            entering={calmEnter(60 + i * 15)}
            style={[styles.flag, { top: o.top, left: o.left }]}
            pointerEvents="none"
            accessible={false}
          >
            <Flag flag={o.flag} size={o.size} />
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

      <View style={styles.chips}>
        {t.features.map((label, i) => (
          <Animated.View key={label} entering={calmEnter(100 + i * 20)} style={styles.chip}>
            <RNText style={styles.chipEmoji}>{FEATURE_EMOJIS[i]}</RNText>
            <Text variant="caption" color="textStrong" style={styles.chipLabel}>
              {label}
            </Text>
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: { alignItems: 'center', gap: spacing.lg, paddingTop: spacing.lg },
    stage: {
      width: 320,
      maxWidth: '100%',
      height: 290,
      alignItems: 'center',
      justifyContent: 'center',
    },
    halo: {
      position: 'absolute',
      width: 230,
      height: 230,
      borderRadius: 115,
      backgroundColor: colors.primary,
      opacity: 0.22,
      shadowColor: '#8B5CF6',
      shadowOpacity: 0.9,
      shadowRadius: 50,
      shadowOffset: { width: 0, height: 0 },
    },
    flag: { position: 'absolute' },
    texts: { gap: spacing.xs, alignItems: 'center' },
    chips: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: spacing.sm },
    chip: {
      flexBasis: '30%',
      flexGrow: 1,
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.sm,
      borderRadius: radii.lg,
      borderWidth: 1.5,
      borderColor: colors.brandBorder,
      backgroundColor: colors.surfaceRaised,
    },
    chipEmoji: { fontSize: 28, lineHeight: 34 },
    chipLabel: { textAlign: 'center' },
  }),
);
