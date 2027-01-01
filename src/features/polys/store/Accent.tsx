import type { TextProps } from 'react-native';

import { Text } from '@/design-system';

import { C } from './theme';

/** Un texto con una parte en dorado: la cantidad dentro de la frase, en cualquier idioma. */
export function Accent({ text, accent, ...rest }: TextProps & { text: string; accent: string }) {
  const at = text.indexOf(accent);
  if (!accent || at < 0) return <Text {...rest}>{text}</Text>;
  return (
    <Text {...rest}>
      {text.slice(0, at)}
      <Text style={[rest.style, { color: C.gold, fontWeight: '900' }]}>{accent}</Text>
      {text.slice(at + accent.length)}
    </Text>
  );
}
