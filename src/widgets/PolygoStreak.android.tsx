import { Box, Column, Image, Row, Spacer, Text } from '@expo/ui/jetpack-compose';
import {
  background,
  fillMaxSize,
  paddingAll,
  size,
  width,
} from '@expo/ui/jetpack-compose/modifiers';
import { createWidget } from 'expo-widgets';

import type { StreakWidgetProps } from '@/features/widgets/streak';

/**
 * Widget «Racha» (Android, Glance). Mismo diseño que iOS: fondo recortado a pantalla completa, número
 * y llama arriba al centro. Una Image sin archivo dibuja un error, así que sólo se pone si hay
 * URI.
 */
const PolygoStreak = (input: StreakWidgetProps) => {
  'widget';
  // Agenda: ahora y cada medianoche siguiente (pasa solo a gris al empezar el día). Android redibuja
  // cada ~30 min (plugins/withWidgetUpdatePeriod.js) y se muestra la última tarjeta vigente.
  // No es un componente de React: el runtime del widget lo ejecuta en cada redibujo y leer la hora
  // es justamente lo que hace avanzar la agenda.
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  let props = input;
  const schedule = input.schedule || [];
  for (let i = 0; i < schedule.length; i++) {
    if (schedule[i]!.at <= now) props = schedule[i]!.card;
  }
  const done = props.state === 'done';
  // Día hecho: llama y número naranjas (encendidos). Pendiente: los dos en gris (apagados).
  const color = done ? '#FF9600' : '#D9D5E4';
  return (
    <Box
      contentAlignment="topCenter"
      modifiers={[fillMaxSize(), background(done ? '#7C4DFF' : '#6A4BD8')]}
    >
      {props.image ? (
        <Image
          source={{ uri: props.image }}
          contentScale="crop"
          contentDescription={null}
          modifiers={[fillMaxSize()]}
        />
      ) : null}
      <Column horizontalAlignment="center" modifiers={[paddingAll(14)]}>
        <Row verticalAlignment="center">
          {props.flame ? (
            <Image
              source={{ uri: props.flame }}
              contentScale="fit"
              contentDescription={null}
              modifiers={[size(30, 30)]}
            />
          ) : null}
          <Spacer modifiers={[width(4)]} />
          <Text color={color} maxLines={1} style={{ fontSize: 34, fontWeight: '800' }}>
            {String(props.days)}
          </Text>
        </Row>
        <Text color={color} maxLines={1} style={{ fontSize: 13, fontWeight: 'bold' }}>
          {props.label}
        </Text>
      </Column>
    </Box>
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
