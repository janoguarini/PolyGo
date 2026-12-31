import { Box, Button, Column, Image, Row, Spacer, Text } from '@expo/ui/jetpack-compose';
import {
  cornerRadius,
  fillMaxSize,
  fillMaxWidth,
  height,
  paddingAll,
  width,
} from '@expo/ui/jetpack-compose/modifiers';
import { createWidget } from 'expo-widgets';

import type { QuizProps } from '@/features/widgets/content';

/**
 * Widget "Pregunta rápida" (Android). En Glance, lo que devuelve `onClick` pasa a ser las props
 * nuevas (el runtime asigna el target). Mismo contenido y reglas que la versión iOS.
 */
const PolygoQuiz = (props: QuizProps) => {
  'widget';
  const container = [fillMaxSize(), paddingAll(12)];
  // Fondo con esquinas redondeadas propias (plugins/withAndroidWidgetArt.js), debajo del contenido.
  const card = (
    <Image
      source={{ uri: 'polygo_widget_quiz' }}
      contentScale="fillBounds"
      contentDescription={null}
      modifiers={[fillMaxSize()]}
    />
  );
  const optionColors = { containerColor: '#2F2A58', contentColor: '#E7E5F7' };
  const primaryColors = { containerColor: '#7C3AED', contentColor: '#FFFFFF' };
  const total = props.questions.length;
  // Textos en el idioma de la interfaz (los manda la app); las props viejas no los traen.
  const ui = props.ui || {
    empty: 'Abre PolyGo para cargar preguntas',
    done: 'RONDA TERMINADA',
    again: 'Otra ronda',
    question: 'PREGUNTA',
    correct: '¡Correcto!',
    was: 'Era:',
    result: 'Ver resultado',
    next: 'Siguiente',
  };

  if (total === 0) {
    return (
      <Box modifiers={[fillMaxSize()]}>
        {card}
        <Column modifiers={container}>
          <Text color="#FFFFFF" style={{ fontSize: 15, fontWeight: '600' }}>
            {ui.empty}
          </Text>
        </Column>
      </Box>
    );
  }

  if (props.index >= total) {
    return (
      <Box modifiers={[fillMaxSize()]}>
        {card}
        <Column modifiers={container} horizontalAlignment="center" verticalArrangement="center">
          <Text color="#A78BFA" style={{ fontSize: 11, fontWeight: 'bold' }}>
            {ui.done}
          </Text>
          <Text color="#FFFFFF" style={{ fontSize: 28, fontWeight: '800' }}>
            {`${props.correctCount}/${total}`}
          </Text>
          <Button
            colors={primaryColors}
            onClick={() => ({ ...props, index: 0, chosen: -1, correctCount: 0 })}
          >
            <Text>{ui.again}</Text>
          </Button>
        </Column>
      </Box>
    );
  }

  const q = props.questions[props.index]!;
  const answered = props.chosen >= 0;
  const right = props.chosen === q.correct;
  // Chino / japonés: pinyin o romaji al lado de cada opción y debajo de la pregunta.
  const withReading = (i: number) => {
    const text = q.options[i] ?? '';
    const reading = q.optionReadings?.[i];
    return reading ? `${text} · ${reading}` : text;
  };
  const option = (i: number) => (
    <Button
      key={`opt-${i}`}
      colors={optionColors}
      modifiers={[fillMaxWidth(), height(36), cornerRadius(12)]}
      onClick={() => ({
        ...props,
        chosen: i,
        correctCount: props.correctCount + (i === q.correct ? 1 : 0),
      })}
    >
      {/* Con una caja adentro, Glance no usa el botón del sistema (48 dp de alto mínimo): así entran
          las cuatro opciones en los widgets más bajos. */}
      <Box>
        <Text color="#E7E5F7" maxLines={1} style={{ fontSize: 14, fontWeight: 'bold' }}>
          {withReading(i)}
        </Text>
      </Box>
    </Button>
  );

  return (
    <Box modifiers={[fillMaxSize()]}>
      {card}
      <Column modifiers={container}>
        <Row modifiers={[fillMaxWidth()]} horizontalArrangement="spaceBetween">
          <Text color="#A78BFA" style={{ fontSize: 11, fontWeight: 'bold' }}>
            {`${ui.question} ${props.index + 1}/${total}`}
          </Text>
          <Spacer modifiers={[width(8)]} />
          <Text color="#8D88B5" style={{ fontSize: 11, fontWeight: 'bold' }}>
            {`✓ ${props.correctCount}`}
          </Text>
        </Row>
        <Text color="#FFFFFF" maxLines={1} style={{ fontSize: 22, fontWeight: '800' }}>
          {q.prompt}
        </Text>
        {q.promptReading ? (
          <Text color="#8D88B5" maxLines={1} style={{ fontSize: 12 }}>
            {q.promptReading}
          </Text>
        ) : null}
        <Spacer modifiers={[height(4)]} />
        {answered ? (
          <Column modifiers={[fillMaxWidth()]}>
            <Text
              color={right ? '#34D399' : '#F87171'}
              maxLines={1}
              style={{ fontSize: 15, fontWeight: '600' }}
            >
              {right ? ui.correct : `${ui.was} ${withReading(q.correct)}`}
            </Text>
            <Button
              colors={primaryColors}
              onClick={() => ({ ...props, index: props.index + 1, chosen: -1 })}
            >
              <Text>{props.index + 1 >= total ? ui.result : ui.next}</Text>
            </Button>
          </Column>
        ) : (
          <Column modifiers={[fillMaxWidth()]}>
            {option(0)}
            <Spacer modifiers={[height(4)]} />
            {option(1)}
            <Spacer modifiers={[height(4)]} />
            {option(2)}
            <Spacer modifiers={[height(4)]} />
            {option(3)}
          </Column>
        )}
      </Column>
    </Box>
  );
};

export default createWidget('PolygoQuiz', PolygoQuiz, {
  questions: [],
  index: 0,
  chosen: -1,
  correctCount: 0,
  url: 'polygo://review',
});
