import { HStack, Image, Spacer, Text, VStack } from '@expo/ui/swift-ui';
import {
  font,
  frame,
  lineLimit,
  minimumScaleFactor,
  monospacedDigit,
  multilineTextAlignment,
  widgetURL,
} from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { StreakAlertProps } from '@/features/widgets/streakAlert';

/**
 * Widget de PANTALLA DE BLOQUEO «Salva tu racha» (iOS, accessoryRectangular y accessoryInline).
 * Independiente del widget «Racha» de inicio. iOS lo dibuja monocromo (modo vibrant): sólo texto y
 * símbolos; la versión a color con el zorro es la Live Activity (StreakAlertActivity.ios.tsx).
 * Discreto todo el día; en las últimas 2 h, si el día sigue pendiente, muestra el cronómetro nativo
 * hasta la medianoche real (lo avanza el sistema, sin recargas). Corre aislado: sin hooks ni
 * constantes de módulo. Datos y línea de tiempo: src/features/widgets/streakAlert.ts.
 */
const PolygoStreakAlert = (props: StreakAlertProps, environment: WidgetEnvironment) => {
  'widget';
  const alert = props.mode === 'alert';
  const timer = { lower: new Date(props.from), upper: new Date(props.deadline) };

  if (environment.widgetFamily === 'accessoryInline') {
    return alert ? (
      <HStack modifiers={[widgetURL(props.url)]}>
        <Image systemName="flame.fill" />
        <Text>{`${props.days} · `}</Text>
        <Text timerInterval={timer} countsDown modifiers={[monospacedDigit()]} />
      </HStack>
    ) : (
      <HStack modifiers={[widgetURL(props.url)]}>
        <Image systemName={props.done ? 'flame.fill' : 'flame'} />
        <Text>{props.label}</Text>
      </HStack>
    );
  }

  return (
    <VStack
      alignment="leading"
      spacing={2}
      modifiers={[frame({ maxWidth: Infinity, maxHeight: Infinity, alignment: 'leading' }), widgetURL(props.url)]}
    >
      <HStack spacing={4}>
        <Image systemName={alert || props.done ? 'flame.fill' : 'flame'} />
        <Text modifiers={[font({ size: 17, weight: 'heavy', design: 'rounded' }), lineLimit(1)]}>
          {String(props.days)}
        </Text>
        <Spacer />
        {alert ? (
          <Text
            timerInterval={timer}
            countsDown
            modifiers={[
              font({ size: 17, weight: 'bold', design: 'rounded' }),
              monospacedDigit(),
              // El cronómetro ocupa todo el ancho libre y escribe desde la izquierda: pegado a la
              // derecha, como los días a la izquierda.
              multilineTextAlignment('trailing'),
              lineLimit(1),
            ]}
          />
        ) : null}
      </HStack>
      <Text
        modifiers={[
          font({ size: 14, weight: alert ? 'bold' : 'medium', design: 'rounded' }),
          lineLimit(1),
          minimumScaleFactor(0.7),
        ]}
      >
        {alert ? props.message : props.calm}
      </Text>
      {alert ? null : (
        <Text modifiers={[font({ size: 12, design: 'rounded' }), lineLimit(1)]}>{props.label}</Text>
      )}
    </VStack>
  );
};

export default createWidget('PolygoStreakAlert', PolygoStreakAlert, {
  mode: 'calm',
  days: 0,
  done: false,
  from: 0,
  deadline: 0,
  message: '',
  calm: 'Abre PolyGo',
  label: '',
  url: 'polygo://',
});
