import { Spacer, Text, VStack } from '@expo/ui/swift-ui';
import {
  containerBackground,
  font,
  foregroundStyle,
  lineLimit,
  minimumScaleFactor,
  widgetURL,
} from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { WordCardProps } from '@/features/widgets/content';

/**
 * Widget "Palabra" (iOS). Corre en el runtime aislado de expo-widgets: sin hooks, sin imports en
 * ejecución y sin constantes de módulo (los colores van acá adentro). Datos: src/features/widgets.
 */
const PolygoWord = (props: WordCardProps, environment: WidgetEnvironment) => {
  'widget';
  const violet = '#A78BFA';
  const strong = '#FFFFFF';
  const text = '#E7E5F7';
  const muted = '#8D88B5';
  const family = environment.widgetFamily;
  const small = family === 'systemSmall';
  const title = props.emoji ? `${props.emoji} ${props.text}` : props.text;

  // Pantalla de bloqueo, una línea sobre la hora: «hello · hola». iOS la pinta en el color del reloj.
  if (family === 'accessoryInline') {
    return <Text modifiers={[widgetURL(props.url)]}>{`${props.text} · ${props.translation}`}</Text>;
  }

  // Pantalla de bloqueo, rectangular: etiqueta, palabra y traducción. iOS la pinta monocroma (vibrante):
  // los colores de acá se ignoran, así que la jerarquía va por tamaño y peso.
  if (family === 'accessoryRectangular') {
    return (
      <VStack
        alignment="leading"
        spacing={0}
        modifiers={[containerBackground('#17142F', 'widget'), widgetURL(props.url)]}
      >
        <Text modifiers={[font({ size: 11, weight: 'semibold' }), lineLimit(1)]}>
          {props.label}
        </Text>
        <Text
          modifiers={[
            font({ size: 18, weight: 'heavy', design: 'rounded' }),
            lineLimit(1),
            minimumScaleFactor(0.6),
          ]}
        >
          {title}
        </Text>
        <Text modifiers={[font({ size: 14 }), lineLimit(1), minimumScaleFactor(0.7)]}>
          {props.translation}
        </Text>
      </VStack>
    );
  }

  return (
    <VStack
      alignment="leading"
      spacing={2}
      modifiers={[containerBackground('#17142F', 'widget'), widgetURL(props.url)]}
    >
      <Text modifiers={[font({ size: 11, weight: 'bold' }), foregroundStyle(violet)]}>
        {props.label}
      </Text>
      <Spacer />
      <Text
        modifiers={[
          font({ size: small ? 26 : 32, weight: 'heavy', design: 'rounded' }),
          foregroundStyle(strong),
          lineLimit(1),
          minimumScaleFactor(0.5),
        ]}
      >
        {title}
      </Text>
      {props.ipa ? (
        <Text modifiers={[font({ size: 12 }), foregroundStyle(muted), lineLimit(1)]}>
          {props.ipa}
        </Text>
      ) : null}
      <Text
        modifiers={[
          font({ size: small ? 15 : 17, weight: 'semibold' }),
          foregroundStyle(text),
          lineLimit(small ? 2 : 1),
          minimumScaleFactor(0.7),
        ]}
      >
        {props.translation}
      </Text>
      {!small && props.example ? (
        <Text modifiers={[font({ size: 12 }), foregroundStyle(muted), lineLimit(2)]}>
          {`“${props.example}”`}
        </Text>
      ) : null}
    </VStack>
  );
};

export default createWidget('PolygoWord', PolygoWord, {
  kind: 'new',
  label: 'POLYGO',
  text: 'Abre PolyGo',
  translation: 'para cargar tus palabras',
  ipa: '',
  emoji: '',
  example: '',
  url: 'polygo://practice',
});
