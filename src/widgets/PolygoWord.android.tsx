import { Box, Column, Image, Spacer, Text } from '@expo/ui/jetpack-compose';
import { fillMaxSize, height, paddingAll } from '@expo/ui/jetpack-compose/modifiers';
import { createWidget } from 'expo-widgets';

import type { WordCardProps } from '@/features/widgets/content';

/**
 * Widget "Palabra" (Android, Glance). Mismas reglas que la versión iOS; Android sólo admite un
 * subconjunto de componentes y modificadores (ver docs/WIDGETS.md) y no tiene timeline.
 */
const PolygoWord = (input: WordCardProps) => {
  'widget';
  // Sin timeline en Android: la app manda la agenda (schedule) y Android redibuja cada ~30 min
  // (plugins/withWidgetUpdatePeriod.js). Se muestra la última tarjeta cuyo horario ya llegó: la
  // palabra de hoy (gratis) o la de esta hora (PolyGo Plus).
  // No es un componente de React: el runtime del widget lo ejecuta en cada redibujo y leer la hora
  // es justamente lo que hace avanzar la agenda.
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  let props = input;
  const schedule = input.schedule || [];
  for (let i = 0; i < schedule.length; i++) {
    if (schedule[i]!.at <= now) props = schedule[i]!.card;
  }
  const title = props.emoji ? `${props.emoji} ${props.text}` : props.text;
  return (
    <Box modifiers={[fillMaxSize()]}>
      <Image
        source={{ uri: 'polygo_widget_word' }}
        contentScale="fillBounds"
        contentDescription={null}
        modifiers={[fillMaxSize()]}
      />
      <Column modifiers={[fillMaxSize(), paddingAll(14)]}>
        <Text color="#DDD6FE" style={{ fontSize: 11, fontWeight: 'bold' }}>
          {props.label}
        </Text>
        <Spacer modifiers={[height(6)]} />
        <Text color="#FFFFFF" maxLines={1} style={{ fontSize: 26, fontWeight: '800' }}>
          {title}
        </Text>
        {props.ipa ? (
          <Text color="#C4B5FD" maxLines={1} style={{ fontSize: 12 }}>
            {props.ipa}
          </Text>
        ) : null}
        <Text color="#F5F3FF" maxLines={2} style={{ fontSize: 16, fontWeight: '600' }}>
          {props.translation}
        </Text>
        {props.example ? (
          <Text color="#C4B5FD" maxLines={2} style={{ fontSize: 12 }}>
            {`“${props.example}”`}
          </Text>
        ) : null}
        {props.example && props.examplePinyin ? (
          <Text color="#DDD6FE" maxLines={2} style={{ fontSize: 11 }}>
            {props.examplePinyin}
          </Text>
        ) : null}
      </Column>
    </Box>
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
