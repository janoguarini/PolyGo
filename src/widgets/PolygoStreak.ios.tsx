import { HStack, Image, Spacer, Text, VStack, ZStack } from '@expo/ui/swift-ui';
import {
  aspectRatio,
  clipped,
  containerBackground,
  font,
  foregroundStyle,
  frame,
  lineLimit,
  minimumScaleFactor,
  padding,
  resizable,
  shadow,
  widgetURL,
} from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { StreakWidgetProps } from '@/features/widgets/streak';

/**
 * Widget «Racha» (iOS). Fondo ilustrado a sangre (contentMarginsDisabled en app.json), con el zorro
 * abajo y el número arriba a la izquierda, donde la ilustración deja cielo libre. La llama y el número
 * van naranjas con el día hecho y grises con el día pendiente. Corre aislado: sin hooks, imports en
 * ejecución ni constantes de módulo. Datos: src/features/widgets/streak.ts.
 */
const PolygoStreak = (props: StreakWidgetProps, environment: WidgetEnvironment) => {
  'widget';
  const large = environment.widgetFamily === 'systemLarge';
  const done = props.state === 'done';
  const flameSize = large ? 46 : 30;
  // Día hecho: llama y número naranjas (encendidos). Pendiente: los dos en gris (apagados).
  const color = done ? '#FF9600' : '#D9D5E4';
  const glow = shadow({ radius: 6, x: 0, y: 1, color: '#2A1170' });

  return (
    <ZStack
      alignment="topLeading"
      modifiers={[
        containerBackground(done ? '#7C4DFF' : '#6A4BD8', 'widget'),
        widgetURL(props.url),
      ]}
    >
      {props.image ? (
        <Image
          uiImage={props.image}
          modifiers={[
            resizable(),
            aspectRatio({ contentMode: 'fill' }),
            frame({ maxWidth: Infinity, maxHeight: Infinity }),
            clipped(),
          ]}
        />
      ) : null}
      <VStack
        alignment="leading"
        spacing={0}
        modifiers={[
          padding({ top: large ? 20 : 14, leading: large ? 20 : 14, trailing: 14 }),
          frame({ maxWidth: Infinity, maxHeight: Infinity, alignment: 'topLeading' }),
        ]}
      >
        <HStack spacing={large ? 6 : 4}>
          {props.flame ? (
            <Image
              uiImage={props.flame}
              modifiers={[resizable(), frame({ width: flameSize, height: flameSize })]}
            />
          ) : null}
          <Text
            modifiers={[
              font({ size: large ? 56 : 36, weight: 'heavy', design: 'rounded' }),
              foregroundStyle(color),
              lineLimit(1),
              minimumScaleFactor(0.5),
              glow,
            ]}
          >
            {String(props.days)}
          </Text>
        </HStack>
        <Text
          modifiers={[
            font({ size: large ? 17 : 13, weight: 'bold', design: 'rounded' }),
            foregroundStyle(color),
            lineLimit(1),
            minimumScaleFactor(0.7),
            glow,
          ]}
        >
          {props.label}
        </Text>
        <Spacer />
      </VStack>
    </ZStack>
  );
};

export default createWidget('PolygoStreak', PolygoStreak, {
  state: 'pending',
  days: 0,
  label: 'Abre PolyGo',
  image: '',
  flame: '',
  url: 'polygo://',
});
