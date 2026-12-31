/**
 * Simula el runtime aislado de expo-widgets: el plugin de Babel convierte cada componente 'widget'
 * en un string; acá lo evaluamos con componentes y modificadores stub (como globales, igual que el
 * runtime real) y "tocamos" botones como lo hace __expoWidgetHandlePress. No reemplaza probarlo en
 * un dispositivo, pero valida que el layout no dependa del módulo y que la ronda avance bien.
 */
import type { QuizProps, WordCardProps } from '@/features/widgets/content';
import { STREAK_FIGURES, type StreakWidgetProps } from '@/features/widgets/streak';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { DRAWABLES } = require('../../../plugins/withAndroidWidgetArt') as { DRAWABLES: string[] };

interface Node {
  type: string;
  props: Record<string, unknown> & { children?: unknown };
}

const registered: Record<string, { layout: string; initialProps: unknown }> = {};

jest.mock('expo-widgets', () => ({
  createWidget: (name: string, layout: string, initialProps: unknown) => {
    registered[name] = { layout, initialProps };
    return { updateSnapshot: jest.fn(), updateTimeline: jest.fn(), reload: jest.fn() };
  },
}));

const COMPONENTS = [
  'Box',
  'Button',
  'Column',
  'HStack',
  'Image',
  'Row',
  'Spacer',
  'Text',
  'AccessoryWidgetBackground',
  'VStack',
  'ZStack',
];
const MODIFIERS = [
  'aspectRatio',
  'clipped',
  'cornerRadius',
  'frame',
  'opacity',
  'padding',
  'resizable',
  'shadow',
  'size',
  'background',
  'buttonStyle',
  'containerBackground',
  'controlSize',
  'fillMaxSize',
  'fillMaxWidth',
  'font',
  'foregroundStyle',
  'height',
  'lineLimit',
  'minimumScaleFactor',
  'paddingAll',
  'tint',
  'widgetURL',
  'width',
];

type Layout = (props: object, environment?: object) => Node;

function compile(layout: string): Layout {
  const jsx = (type: string, props: Node['props']) => ({ type, props });
  const modifier =
    (name: string) =>
    (...args: unknown[]) => ({ $modifier: name, args });
  // Si el layout usara algo de su módulo (constantes, helpers), acá fallaría con ReferenceError.
  const factory = new Function(
    '_jsx',
    '_jsxs',
    ...COMPONENTS,
    ...MODIFIERS,
    `"use strict"; return (${layout});`,
  ) as (...args: unknown[]) => Layout;
  return factory(jsx, jsx, ...COMPONENTS, ...MODIFIERS.map(modifier));
}

function flatten(node: unknown): Node[] {
  if (Array.isArray(node)) return node.flatMap(flatten);
  if (!node || typeof node !== 'object' || !('type' in node)) return [];
  const n = node as Node;
  return [n, ...flatten(n.props.children)];
}

const texts = (tree: Node) =>
  flatten(tree)
    .filter((n) => n.type === 'Text')
    .map((n) => [n.props.children].flat().join(''));

const buttons = (tree: Node) => flatten(tree).filter((n) => n.type === 'Button');

/** Lo que hace el runtime al tocar: llama al callback y lo devuelto pasa a ser las props. */
function press(button: Node): QuizProps {
  const handler = (button.props.onPress ?? button.props.onClick) as () => QuizProps;
  return handler();
}

const QUIZ: QuizProps = {
  questions: [
    {
      prompt: 'hello',
      direction: 'en_es',
      options: ['adiós', 'hola', 'gracias', 'sí'],
      correct: 1,
    },
    { prompt: 'agua', direction: 'es_en', options: ['water', 'yes', 'please', 'bye'], correct: 0 },
  ],
  index: 0,
  chosen: -1,
  correctCount: 0,
  url: 'polygo://review',
};

const CARD: WordCardProps = {
  kind: 'daily',
  label: 'PALABRA DEL DÍA',
  text: 'hello',
  translation: 'hola',
  ipa: '/həˈloʊ/',
  emoji: '👋',
  example: 'Hello, my name is Ana.',
  url: 'polygo://practice',
};

describe.each(['ios', 'android'] as const)('widgets %s', (platform) => {
  let word: Layout;
  let quiz: Layout;

  beforeAll(() => {
    jest.isolateModules(() => {
      /* eslint-disable @typescript-eslint/no-require-imports */
      require(platform === 'ios' ? '../PolygoWord.ios' : '../PolygoWord.android');
      require(platform === 'ios' ? '../PolygoQuiz.ios' : '../PolygoQuiz.android');
      /* eslint-enable @typescript-eslint/no-require-imports */
    });
    expect(typeof registered.PolygoWord?.layout).toBe('string');
    word = compile(registered.PolygoWord!.layout);
    quiz = compile(registered.PolygoQuiz!.layout);
  });

  it('Palabra: muestra palabra, pronunciación, traducción y ejemplo', () => {
    const shown = texts(word(CARD, { widgetFamily: 'systemMedium' }));
    expect(shown).toEqual(
      expect.arrayContaining([
        'PALABRA DEL DÍA',
        '👋 hello',
        '/həˈloʊ/',
        'hola',
        '“Hello, my name is Ana.”',
      ]),
    );
  });

  if (platform === 'ios') {
    it('Palabra en la pantalla de bloqueo: rectangular (etiqueta, palabra, traducción) y en línea', () => {
      expect(texts(word(CARD, { widgetFamily: 'accessoryRectangular' }))).toEqual([
        'PALABRA DEL DÍA',
        '👋 hello',
        'hola',
      ]);
      expect(texts(word(CARD, { widgetFamily: 'accessoryInline' }))).toEqual(['hello · hola']);
    });
  }

  it('Palabra: las props iniciales invitan a abrir la app', () => {
    const shown = texts(word(registered.PolygoWord!.initialProps as WordCardProps, {}));
    expect(shown).toContain('Abre PolyGo');
  });

  it('Pregunta rápida: responder, ver la corrección, avanzar y terminar la ronda', () => {
    let props = QUIZ;
    let tree = quiz(props, {});
    expect(texts(tree)).toEqual(expect.arrayContaining(['PREGUNTA 1/2', 'hello']));
    let options = buttons(tree);
    expect(options).toHaveLength(4);

    // Elige la incorrecta: muestra la correcta y no suma.
    props = press(options[0]!);
    expect(props).toMatchObject({ chosen: 0, correctCount: 0, index: 0 });
    tree = quiz(props, {});
    expect(texts(tree)).toContain('Era: hola');
    props = press(buttons(tree)[0]!);
    expect(props).toMatchObject({ index: 1, chosen: -1 });

    // Segunda: correcta.
    tree = quiz(props, {});
    options = buttons(tree);
    props = press(options[0]!);
    expect(props.correctCount).toBe(1);
    tree = quiz(props, {});
    expect(texts(tree)).toContain('¡Correcto!');
    props = press(buttons(tree)[0]!);

    // Resultado y reinicio con las mismas preguntas.
    tree = quiz(props, {});
    expect(texts(tree)).toEqual(expect.arrayContaining(['RONDA TERMINADA', '1/2']));
    props = press(buttons(tree)[0]!);
    expect(props).toEqual({ ...QUIZ });
  });

  it('Pregunta rápida: sin preguntas pide abrir la app', () => {
    const tree = quiz(registered.PolygoQuiz!.initialProps as QuizProps, {});
    expect(texts(tree)).toContain('Abre PolyGo para cargar preguntas');
    expect(buttons(tree)).toHaveLength(0);
  });
});

const STREAK: StreakWidgetProps = {
  state: 'pending',
  days: 5,
  label: 'días de racha',
  image: 'file:///widgets/streak-v1-sad-room-rain.jpg',
  flame: 'file:///widgets/streak-v1-flame.png',
  url: 'polygo://',
};

const images = (tree: Node) => flatten(tree).filter((n) => n.type === 'Image');
const imageUri = (n: Node) =>
  (n.props.uiImage as string | undefined) ?? (n.props.source as { uri: string } | undefined)?.uri;
/** Colores de los textos: `color` en Android, el modificador foregroundStyle en iOS. */
function textColors(tree: Node): string[] {
  return flatten(tree)
    .filter((n) => n.type === 'Text')
    .map((n) => {
      if (typeof n.props.color === 'string') return n.props.color;
      const mods = (n.props.modifiers ?? []) as { $modifier: string; args: unknown[] }[];
      return mods.find((m) => m.$modifier === 'foregroundStyle')?.args[0] as string;
    });
}

describe.each(['ios', 'android'] as const)('widget Racha %s', (platform) => {
  let streak: Layout;

  beforeAll(() => {
    jest.isolateModules(() => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require(platform === 'ios' ? '../PolygoStreak.ios' : '../PolygoStreak.android');
    });
    expect(typeof registered.PolygoStreak?.layout).toBe('string');
    streak = compile(registered.PolygoStreak!.layout);
  });

  it.each(['systemSmall', 'systemLarge'])('9. número, texto, fondo y llama en %s', (family) => {
    const tree = streak(STREAK, { widgetFamily: family });
    expect(texts(tree)).toEqual(expect.arrayContaining(['5', 'días de racha']));
    if (platform === 'android') return; // recursos nativos: ver «Android: dibujos nativos»
    const [background, flame] = images(tree);
    // El fondo va primero (abajo de todo en la pila) y el número después, encima.
    expect(imageUri(background!)).toBe(STREAK.image);
    expect(imageUri(flame!)).toBe(STREAK.flame);
  });

  it('pendiente: número y texto grises; hecho: naranjas (como la llama)', () => {
    const pending = textColors(streak(STREAK, { widgetFamily: 'systemSmall' }));
    const done = textColors(streak({ ...STREAK, state: 'done' }, { widgetFamily: 'systemSmall' }));
    expect(new Set(pending)).toEqual(new Set(['#D9D5E4']));
    expect(new Set(done)).toEqual(new Set(['#FF9600']));
  });

  it('sin archivos (o props iniciales): no dibuja imágenes vacías e invita a abrir la app', () => {
    const tree = streak(registered.PolygoStreak!.initialProps as StreakWidgetProps, {});
    expect(images(tree).map(imageUri)).not.toContain('');
    expect(texts(tree)).toEqual(expect.arrayContaining(['0', 'Abre PolyGo']));
  });
});

describe('Android: dibujos nativos', () => {
  const layouts: Record<string, Layout> = {};

  beforeAll(() => {
    jest.isolateModules(() => {
      /* eslint-disable @typescript-eslint/no-require-imports */
      require('../PolygoStreak.android');
      require('../PolygoWord.android');
      require('../PolygoQuiz.android');
      /* eslint-enable @typescript-eslint/no-require-imports */
    });
    for (const name of ['PolygoStreak', 'PolygoWord', 'PolygoQuiz']) {
      layouts[name] = compile(registered[name]!.layout);
    }
  });

  it('Racha: tarjeta, llama y zorro según el estado, aunque la app no haya mandado imágenes', () => {
    const uris = (state: 'done' | 'pending') =>
      images(layouts.PolygoStreak!({ ...STREAK, state, image: '', flame: '' })).map(imageUri);
    expect(uris('done')).toEqual([
      'polygo_widget_streak_done',
      'polygo_widget_flame',
      'polygo_widget_fox_happy',
    ]);
    expect(uris('pending')).toEqual([
      'polygo_widget_streak_pending',
      'polygo_widget_flame_off',
      'polygo_widget_fox_sad',
    ]);
  });

  it('Racha: con la figura del día en las props (también en la agenda), sale esa', () => {
    const fox = (props: StreakWidgetProps) =>
      imageUri(images(layouts.PolygoStreak!(props)).at(-1)!);
    const today: StreakWidgetProps = { ...STREAK, figure: 'polygo_widget_fox_blanket' };
    expect(fox(today)).toBe('polygo_widget_fox_blanket');
    const card: StreakWidgetProps = { ...STREAK, figure: 'polygo_widget_fox_flower' };
    expect(fox({ ...today, schedule: [{ at: 0, card }] })).toBe('polygo_widget_fox_flower');
  });

  it('el zorro nunca se recorta: entra entero en el espacio que sobra', () => {
    const fox = images(layouts.PolygoStreak!(STREAK)).at(-1)!;
    expect(fox.props.contentScale).toBe('fit');
  });

  it('todos los dibujos que piden los widgets los crea el plugin', () => {
    const used = [
      layouts.PolygoStreak!(STREAK),
      layouts.PolygoStreak!({ ...STREAK, state: 'done' }),
      ...[...STREAK_FIGURES.pending, ...STREAK_FIGURES.done].map((figure) =>
        layouts.PolygoStreak!({ ...STREAK, figure }),
      ),
      layouts.PolygoWord!(CARD),
      layouts.PolygoQuiz!(QUIZ),
      layouts.PolygoQuiz!({ ...QUIZ, questions: [] }),
      layouts.PolygoQuiz!({ ...QUIZ, index: 2 }),
    ].flatMap((tree) => images(tree).map(imageUri));
    expect(new Set(used)).toEqual(new Set(DRAWABLES));
  });
});

describe('Android: el layout elige de la agenda con la hora del teléfono', () => {
  let word: Layout;
  let streak: Layout;

  beforeAll(() => {
    jest.isolateModules(() => {
      /* eslint-disable @typescript-eslint/no-require-imports */
      require('../PolygoWord.android');
      require('../PolygoStreak.android');
      /* eslint-enable @typescript-eslint/no-require-imports */
    });
    word = compile(registered.PolygoWord!.layout);
    streak = compile(registered.PolygoStreak!.layout);
  });

  afterEach(() => jest.restoreAllMocks());

  const T0 = new Date('2026-11-28T10:00:00').getTime();
  const at = (ms: number) => jest.spyOn(Date, 'now').mockReturnValue(ms);

  it('Palabra: muestra la última tarjeta cuyo horario ya llegó', () => {
    const second = { ...CARD, text: 'water', translation: 'agua', emoji: '' };
    const props: WordCardProps = {
      ...CARD,
      schedule: [
        { at: T0, card: CARD },
        { at: T0 + 3_600_000, card: second },
      ],
    };
    at(T0 + 10 * 60_000);
    expect(texts(word(props))).toContain('hola');
    at(T0 + 3_600_000 + 1);
    expect(texts(word(props))).toEqual(expect.arrayContaining(['water', 'agua']));
  });

  it('Racha: a medianoche pasa sola a gris', () => {
    const midnight = new Date('2026-11-29T00:00:00').getTime();
    const done: StreakWidgetProps = { ...STREAK, state: 'done', days: 6 };
    const props: StreakWidgetProps = {
      ...done,
      schedule: [
        { at: T0, card: done },
        { at: midnight, card: { ...STREAK, days: 6 } },
      ],
    };
    at(T0 + 1);
    expect(new Set(textColors(streak(props)))).toEqual(new Set(['#FF9600']));
    at(midnight + 1);
    expect(new Set(textColors(streak(props)))).toEqual(new Set(['#D9D5E4']));
  });

  it('sin agenda (props viejas): se ven las props tal cual', () => {
    expect(texts(word(CARD))).toContain('hola');
  });
});
