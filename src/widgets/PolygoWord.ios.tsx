import { AccessoryWidgetBackground, Spacer, Text, VStack, ZStack } from '@expo/ui/swift-ui';
import {
  containerBackground,
  font,
  frame,
  foregroundStyle,
  lineLimit,
  minimumScaleFactor,
  padding,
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
  // Fondo violeta de la marca (pantalla de inicio); textos claros encima.
  const brand = '#6D28D9';
  const label = '#DDD6FE';
  const strong = '#FFFFFF';
  const text = '#F5F3FF';
  const muted = '#C4B5FD';
  const family = environment.widgetFamily;
  const small = family === 'systemSmall';
  const title = props.emoji ? `${props.emoji} ${props.text}` : props.text;

  // Pantalla de bloqueo, una línea sobre la hora: «hello · hola». iOS la pinta en el color del reloj.
  if (family === 'accessoryInline') {
    return <Text modifiers={[widgetURL(props.url)]}>{`${props.text} · ${props.translation}`}</Text>;
  }

  // Pantalla de bloqueo, rectangular: etiqueta, palabra y traducción. iOS la pinta monocroma (vibrante)
  // y no deja poner colores de fondo: la tarjeta es la de sistema (AccessoryWidgetBackground, como los
  // widgets de Apple) y la jerarquía va por tamaño y peso.
  if (family === 'accessoryRectangular') {
    return (
      <ZStack modifiers={[widgetURL(props.url)]}>
        <AccessoryWidgetBackground />
        <VStack
          alignment="leading"
          spacing={0}
          modifiers={[
            padding({ horizontal: 10, vertical: 4 }),
            frame({ maxWidth: 10000, alignment: 'leading' }),
          ]}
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
      </ZStack>
    );
  }

  return (
    <VStack
      alignment="leading"
      spacing={2}
      modifiers={[containerBackground(brand, 'widget'), widgetURL(props.url)]}
    >
      <Text modifiers={[font({ size: 11, weight: 'bold' }), foregroundStyle(label)]}>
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
      {!small && props.example && props.examplePinyin ? (
        <Text modifiers={[font({ size: 11 }), foregroundStyle(label), lineLimit(2)]}>
          {props.examplePinyin}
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
