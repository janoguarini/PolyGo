import { Box, Column, Image, Row, Spacer, Text } from '@expo/ui/jetpack-compose';
import { fillMaxSize, padding, size, width } from '@expo/ui/jetpack-compose/modifiers';
import { createWidget } from 'expo-widgets';

import type { StreakWidgetProps } from '@/features/widgets/streak';

/**
 * Widget «Racha» (Android, Glance). Android no avisa el tamaño del widget y recorta las imágenes al
 * centro, así que una ilustración a pantalla completa deja el número sobre la cara del zorro en cuanto
 * se lo ensancha. Por eso va apilado: número y llama arriba, y el zorro ENTERO en el alto que sobre;
 * sirve en cualquier proporción (teléfono, plegable, tablet). Las imágenes son recursos nativos
 * (plugins/withAndroidWidgetArt.js): `figure` dice cuál toca hoy y, si falta (props de una versión
 * anterior), sale el zorro de siempre. `image` y `flame` de las props son sólo para iOS.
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
    <Box contentAlignment="topCenter" modifiers={[fillMaxSize()]}>
      <Image
        source={{ uri: done ? 'polygo_widget_streak_done' : 'polygo_widget_streak_pending' }}
        contentScale="fillBounds"
        contentDescription={null}
        modifiers={[fillMaxSize()]}
      />
      <Column horizontalAlignment="center" modifiers={[fillMaxSize(), padding(8, 10, 8, 4)]}>
        <Row verticalAlignment="center">
          <Image
            source={{ uri: done ? 'polygo_widget_flame' : 'polygo_widget_flame_off' }}
            contentScale="fit"
            contentDescription={null}
            modifiers={[size(32, 32)]}
          />
          <Spacer modifiers={[width(4)]} />
          <Text color={color} maxLines={1} style={{ fontSize: 34, fontWeight: '800' }}>
            {String(props.days)}
          </Text>
        </Row>
        <Text color={color} maxLines={1} style={{ fontSize: 14, fontWeight: 'bold' }}>
          {props.label}
        </Text>
        <Image
          source={{
            uri: props.figure || (done ? 'polygo_widget_fox_happy' : 'polygo_widget_fox_sad'),
          }}
          contentScale="fit"
          contentDescription={null}
          modifiers={[fillMaxSize()]}
        />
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
