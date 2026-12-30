import { StyleSheet, type StyleProp, type TextStyle } from 'react-native';

import type { WrongText as Wrong } from '@shared/coachPlan';

import { Text, colors, themedStyles } from '@/design-system';

/** Lo que puso mal, tachado. De una palabra, también cuál le preguntaban. Nunca la correcta. */
export function WrongText({ wrong, style }: { wrong: Wrong; style?: StyleProp<TextStyle> }) {
  const styles = useStyles();
  return (
    <Text style={style}>
      {wrong.word ? <Text style={[style, styles.word]}>{wrong.word}: </Text> : null}
      <Text style={[style, styles.wrong]}>{wrong.text}</Text>
    </Text>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrong: { color: colors.danger, fontWeight: '600', textDecorationLine: 'line-through' },
    word: { color: colors.textStrong, fontWeight: '800' },
  }),
);
