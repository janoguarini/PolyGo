import { HStack, Image, Rectangle, Text, VStack, ZStack } from '@expo/ui/swift-ui';
import {
  activityBackgroundTint,
  aspectRatio,
  font,
  foregroundStyle,
  frame,
  lineLimit,
  minimumScaleFactor,
  monospacedDigit,
  opacity,
  padding,
  resizable,
  shadow,
} from '@expo/ui/swift-ui/modifiers';
import { createLiveActivity, type LiveActivityEnvironment } from 'expo-widgets';

import type { StreakAlertActivityProps } from '@/features/widgets/streakAlert';

/**
 * Live Activity «Salva tu racha» (iOS): el banner A COLOR de la pantalla de bloqueo (como el de
 * Duolingo) y la Dynamic Island. Banner = la ilustración del día (3:1, con una cápsula vacía en el
 * medio y el fuego a la derecha); encima, alineado en proporción a la imagen y sin medidas fijas:
 *   · a la izquierda, un bloque transparente del 35 % del ancho (el zorro);
 *   · en el centro (la cápsula), el mensaje y el cronómetro nativo hasta la medianoche real;
 *   · a la derecha, un bloque del 16,7 % (el fuego) con los días abajo.
 * Las proporciones salen de aspectRatio sobre la altura de la imagen (alto = ancho / 3), así que
 * encajan en cualquier iPhone sin containerRelativeFrame (iOS 17+). Corre aislado: sin hooks ni
 * constantes de módulo. Datos: liveActivityPlan en src/features/widgets/streakAlert.ts.
 */
const StreakAlertActivity = (props: StreakAlertActivityProps, environment: LiveActivityEnvironment) => {
  'widget';
  const timer = { lower: new Date(props.from), upper: new Date(props.deadline) };
  const stale = environment.isStale === true;
  const glow = shadow({ radius: 4, x: 0, y: 1, color: '#2A0A7A' });
  const timerText = (size: number) => (
    <Text
      timerInterval={timer}
      countsDown
      modifiers={[
        font({ size, weight: 'heavy', design: 'rounded' }),
        monospacedDigit(),
        foregroundStyle('#FFFFFF'),
        lineLimit(1),
        minimumScaleFactor(0.6),
        glow,
      ]}
    />
  );
  const daysText = (size: number) => (
    <Text
      modifiers={[
        font({ size, weight: 'heavy', design: 'rounded' }),
        foregroundStyle('#FFFFFF'),
        lineLimit(1),
        minimumScaleFactor(0.6),
        glow,
      ]}
    >
      {String(props.days)}
    </Text>
  );
  const block = (ratio: number) => (
    <Rectangle
      modifiers={[opacity(0), frame({ maxHeight: Infinity }), aspectRatio({ ratio, contentMode: 'fit' })]}
    />
  );

  return {
    banner: (
      <ZStack modifiers={[aspectRatio({ ratio: 3, contentMode: 'fit' }), activityBackgroundTint('#4A12C8')]}>
        {props.image ? (
          <Image uiImage={props.image} modifiers={[resizable(), aspectRatio({ ratio: 3, contentMode: 'fit' })]} />
        ) : null}
        <HStack spacing={0} modifiers={[frame({ maxWidth: Infinity, maxHeight: Infinity })]}>
          {block(1.05)}
          <VStack spacing={2} modifiers={[frame({ maxWidth: Infinity, maxHeight: Infinity })]}>
            <Text
              modifiers={[
                font({ size: 14, weight: 'bold', design: 'rounded' }),
                foregroundStyle('#FFE066'),
                lineLimit(1),
                minimumScaleFactor(0.6),
                glow,
              ]}
            >
              {stale ? props.expired : props.message}
            </Text>
            {stale ? null : timerText(30)}
          </VStack>
          <ZStack alignment="bottom">
            {block(0.5)}
            <VStack modifiers={[padding({ bottom: 4 })]}>{daysText(18)}</VStack>
          </ZStack>
        </HStack>
      </ZStack>
    ),
    compactLeading: (
      <HStack spacing={2}>
        <Image systemName="flame.fill" color="#FF9600" />
        {daysText(14)}
      </HStack>
    ),
    compactTrailing: stale ? (
      <Image systemName="moon.fill" color="#FFE066" />
    ) : (
      <VStack modifiers={[frame({ maxWidth: 56 })]}>{timerText(14)}</VStack>
    ),
    minimal: <Image systemName="flame.fill" color="#FF9600" />,
    expandedLeading: (
      <HStack spacing={4}>
        <Image systemName="flame.fill" color="#FF9600" />
        {daysText(22)}
      </HStack>
    ),
    expandedTrailing: stale ? null : timerText(22),
    expandedBottom: (
      <Text
        modifiers={[
          font({ size: 15, weight: 'bold', design: 'rounded' }),
          foregroundStyle('#FFE066'),
          lineLimit(1),
        ]}
      >
        {stale ? props.expired : props.message}
      </Text>
    ),
  };
};

export default createLiveActivity('StreakAlert', StreakAlertActivity);
