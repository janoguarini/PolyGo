import type { WordProgressEntry, WordRow } from '@/features/learning/api';

import {
  EMPTY_WORD_CARD,
  WIDGET_LINKS,
  buildQuiz,
  WORD_TIMELINE_DAYS,
  buildWordTimeline,
  withSchedule,
  nextHour,
  rankWidgetWords,
  toWordCard,
  pinyinLine,
  withExamplePinyin,
} from '../content';

const word = (
  id: string,
  text: string,
  translation: string,
  extra: Partial<WordRow> = {},
): WordRow =>
  ({
    id,
    text,
    translation_es: translation,
    ipa: `/${text}/`,
    emoji: null,
    example_en: null,
    is_published: true,
    ...extra,
  }) as WordRow;

const POOL = [
  word('hello', 'hello', 'hola'),
  word('bye', 'goodbye', 'adiós'),
  word('thanks', 'thank you', 'gracias'),
  word('please', 'please', 'por favor'),
  word('yes', 'yes', 'sí'),
  word('water', 'water', 'agua'),
  word('draft', 'draft', 'borrador', { is_published: false }),
];

const entry = (w: WordRow, over: Partial<WordProgressEntry> = {}): WordProgressEntry => ({
  word: w,
  stage: 1,
  seenCount: 1,
  incorrectCount: 0,
  nextReviewAt: null,
  ...over,
});

const NOW = new Date('2026-10-29T10:20:00').getTime();

describe('rankWidgetWords', () => {
  it('palabra del día, luego vencidas y difíciles, luego nuevas publicadas, sin repetir', () => {
    const mine = [
      entry(POOL[1]!, { incorrectCount: 3, nextReviewAt: '2026-11-05T00:00:00Z' }),
      entry(POOL[2]!, { incorrectCount: 0, nextReviewAt: '2026-10-28T00:00:00Z' }),
      entry(POOL[0]!, { incorrectCount: 1 }),
    ];
    const ranked = rankWidgetWords(mine, POOL, POOL[0]!, NOW);
    expect(ranked.map((r) => [r.word.id, r.kind])).toEqual([
      ['hello', 'daily'],
      ['thanks', 'review'],
      ['bye', 'review'],
      ['please', 'new'],
      ['yes', 'new'],
      ['water', 'new'],
    ]);
  });

  it('ignora palabras sin publicar y entradas nunca vistas', () => {
    const ranked = rankWidgetWords([entry(POOL[3]!, { seenCount: 0 })], POOL, null, NOW);
    expect(ranked.map((r) => r.word.id)).not.toContain('draft');
    expect(ranked.find((r) => r.word.id === 'please')).toBeUndefined();
  });

  it('contenido elegido (Plus): ya estudiadas, nuevas o para repasar; si está vacío, variado', () => {
    const mine = [
      entry(POOL[1]!, { incorrectCount: 1, stage: 1 }),
      entry(POOL[2]!, { incorrectCount: 4, stage: 2 }),
      entry(POOL[3]!, { stage: 5 }),
    ];
    const ids = (content: Parameters<typeof rankWidgetWords>[4]) =>
      rankWidgetWords(mine, POOL, POOL[0]!, NOW, content).map((r) => `${r.word.id}:${r.kind}`);
    // Ya estudiadas: todas las tuyas, las que mejor sabes primero.
    expect(ids('studied')).toEqual([
      `${POOL[3]!.id}:studied`,
      `${POOL[2]!.id}:studied`,
      `${POOL[1]!.id}:studied`,
    ]);
    // Para repasar: sólo las vencidas o con errores (la de stage 5 sin errores no entra).
    expect(ids('review')).toEqual(
      expect.arrayContaining([`${POOL[1]!.id}:mistake`, `${POOL[2]!.id}:mistake`]),
    );
    expect(ids('review')).toHaveLength(2);
    expect(ids('new')).toEqual(['hello:new', 'yes:new', 'water:new']);
    // Sin nada para repasar: variado (empieza por la palabra del día).
    const nothingDue = rankWidgetWords([entry(POOL[3]!)], POOL, POOL[0]!, NOW, 'review');
    expect(nothingDue[0]).toMatchObject({ kind: 'daily' });
  });
});

describe('buildWordTimeline', () => {
  it('empieza ahora y sigue al comienzo de cada hora, rotando las palabras', () => {
    const ranked = rankWidgetWords([], POOL.slice(0, 2), null, NOW);
    const timeline = buildWordTimeline(ranked, new Date(NOW), 'hourly', 4);
    expect(timeline.map((e) => e.date.getTime())).toEqual([
      NOW,
      new Date('2026-10-29T11:00:00').getTime(),
      new Date('2026-10-29T12:00:00').getTime(),
      new Date('2026-10-29T13:00:00').getTime(),
    ]);
    expect(timeline.map((e) => e.props.text)).toEqual(['Hello', 'Goodbye', 'Hello', 'Goodbye']);
  });

  it('gratis (diario): una palabra por día, cambiando a medianoche, una semana', () => {
    const ranked = rankWidgetWords([], POOL.slice(0, 3), POOL[0]!, NOW);
    const timeline = buildWordTimeline(ranked, new Date(NOW), 'daily');
    expect(timeline).toHaveLength(WORD_TIMELINE_DAYS);
    expect(timeline.map((e) => e.date.getTime()).slice(0, 3)).toEqual([
      NOW,
      new Date('2026-10-30T00:00:00').getTime(),
      new Date('2026-10-31T00:00:00').getTime(),
    ]);
    // Hoy, la palabra del día.
    expect(timeline[0]!.props).toMatchObject({ text: 'Hello', kind: 'daily' });
    expect(timeline[1]!.props.text).not.toBe('Hello');
  });

  it('agenda de Android: la primera tarjeta y todas con su horario', () => {
    const ranked = rankWidgetWords([], POOL.slice(0, 2), null, NOW);
    const props = withSchedule(buildWordTimeline(ranked, new Date(NOW), 'hourly', 3));
    expect(props.text).toBe('Hello');
    expect(props.schedule.map((e) => [e.at, e.card.text])).toEqual([
      [NOW, 'Hello'],
      [new Date('2026-10-29T11:00:00').getTime(), 'Goodbye'],
      [new Date('2026-10-29T12:00:00').getTime(), 'Hello'],
    ]);
  });

  it('sin palabras muestra una tarjeta que invita a abrir la app', () => {
    expect(buildWordTimeline([], new Date(NOW))).toEqual([
      { date: new Date(NOW), props: EMPTY_WORD_CARD },
    ]);
  });

  it('nextHour cruza el día', () => {
    expect(nextHour(new Date('2026-10-29T23:40:00')).getTime()).toBe(
      new Date('2026-10-30T00:00:00').getTime(),
    );
  });
});

describe('toWordCard', () => {
  it('props planas, sin nulls y con deep link', () => {
    const card = toWordCard(POOL[0]!, 'daily');
    expect(card).toEqual({
      kind: 'daily',
      label: 'PALABRA DEL DÍA',
      text: 'Hello',
      translation: 'Hola',
      ipa: '/hello/',
      emoji: '',
      example: '',
      url: WIDGET_LINKS.word,
    });
    expect(JSON.parse(JSON.stringify(card))).toEqual(card);
  });
});

describe('buildQuiz', () => {
  it('arma una ronda determinista de preguntas válidas', () => {
    const quiz = buildQuiz([], POOL, 'seed-1')!;
    expect(quiz.questions).toHaveLength(10);
    expect(quiz).toMatchObject({ index: 0, chosen: -1, correctCount: 0, url: WIDGET_LINKS.quiz });
    for (const q of quiz.questions) {
      expect(q.options).toHaveLength(4);
      expect(q.correct).toBeGreaterThanOrEqual(0);
      expect(q.options).not.toContain('borrador');
    }
    expect(buildQuiz([], POOL, 'seed-1')).toEqual(quiz);
    expect(buildQuiz([], POOL, 'seed-2')).not.toEqual(quiz);
  });

  it('con 8 o más palabras estudiadas sólo pregunta por ellas', () => {
    const extra = Array.from({ length: 8 }, (_, i) => word(`w${i}`, `word${i}`, `palabra${i}`));
    const quiz = buildQuiz(
      extra.map((w) => entry(w)),
      [...POOL, ...extra],
      's',
    )!;
    const studied = new Set(extra.flatMap((w) => [w.text, w.translation_es]));
    for (const q of quiz.questions) expect(studied.has(q.prompt)).toBe(true);
  });

  it('sin palabras suficientes devuelve null', () => {
    expect(buildQuiz([], POOL.slice(0, 2), 's')).toBeNull();
  });
});

describe('chino en el widget', () => {
  const yibian = word('yibian', '一边', 'mientras (a la vez)', {
    ipa: null,
    romanization: 'yìbiān',
    example_en: '我一边吃饭一边看电视。',
  });
  const pool = [
    yibian,
    word('wo', '我', 'yo', { ipa: null, romanization: 'wǒ' }),
    word('chifan', '吃饭', 'comer', { ipa: null, romanization: 'chīfàn' }),
    word('kan', '看', 'mirar', { ipa: null, romanization: 'kàn' }),
    word('dianshi', '电视', 'televisión', { ipa: null, romanization: 'diànshì' }),
  ];

  it('el pinyin de la palabra va en la línea de la pronunciación', () => {
    expect(toWordCard(yibian, 'daily').ipa).toBe('yìbiān');
  });

  it('el ejemplo lleva su línea de pinyin', () => {
    expect(
      pinyinLine('我一边吃饭一边看电视。', new Map(pool.map((w) => [w.text, w.romanization!]))),
    ).toBe('wǒ yìbiān chīfàn yìbiān kàn diànshì.');
    const [first] = withExamplePinyin(
      [{ date: new Date(0), props: toWordCard(yibian, 'daily') }],
      pool,
    );
    expect(first!.props.examplePinyin).toBe('wǒ yìbiān chīfàn yìbiān kàn diànshì.');
  });

  it('en otros idiomas no cambia nada', () => {
    const timeline = [{ date: new Date(0), props: toWordCard(POOL[0]!, 'daily') }];
    expect(withExamplePinyin(timeline, POOL)).toBe(timeline);
    const quiz = buildQuiz([], POOL, 'seed-1')!;
    for (const q of quiz.questions) {
      expect(q.promptReading).toBeUndefined();
      expect(q.optionReadings).toBeUndefined();
    }
  });

  it('el widget de preguntas lleva pinyin en la pregunta y en las opciones en chino', () => {
    const quiz = buildQuiz([], pool, 'seed-1')!;
    expect(quiz.questions.length).toBeGreaterThan(0);
    for (const q of quiz.questions) {
      if (/[一-鿿]/.test(q.prompt)) expect(q.promptReading).toMatch(/[a-zāáǎàēéěèīíǐìōóǒòūúǔù]/);
      else expect(q.promptReading).toBeUndefined();
      q.options.forEach((o, i) => {
        if (/[一-鿿]/.test(o)) expect(q.optionReadings?.[i]).toBeTruthy();
      });
    }
  });
});

describe('japonés en el widget', () => {
  const jaPool = [
    word('gakusei', '学生', 'estudiante', { ipa: null, romanization: 'gakusei' }),
    word('watashi', 'わたし', 'yo', { ipa: null, romanization: 'watashi' }),
    word('desu', 'です', 'ser', { ipa: null, romanization: 'desu' }),
    word('neko', 'ねこ', 'gato', { ipa: null, romanization: 'neko' }),
    word('inu', 'いぬ', 'perro', { ipa: null, romanization: 'inu' }),
  ];

  it('el ejemplo va en romaji, nunca con el pinyin del chino', () => {
    const card = toWordCard({ ...jaPool[0]!, example_en: 'わたし は 学生 です。' }, 'daily');
    const [first] = withExamplePinyin([{ date: new Date(0), props: card }], jaPool);
    expect(first!.props.examplePinyin).toBe('watashi wa gakusei desu');
  });

  it('si una palabra no se puede leer, el ejemplo va sin romaji', () => {
    const card = toWordCard({ ...jaPool[0]!, example_en: '先生 は 学生 です。' }, 'daily');
    const [first] = withExamplePinyin([{ date: new Date(0), props: card }], jaPool);
    expect(first!.props.examplePinyin).toBeUndefined();
  });

  it('el widget de preguntas lleva romaji en japonés', () => {
    const quiz = buildQuiz([], jaPool, 'seed-1')!;
    const ja = quiz.questions.find((q) => /[぀-ヿ一-鿿]/.test(q.prompt));
    expect(ja?.promptReading).toBeTruthy();
  });
});
