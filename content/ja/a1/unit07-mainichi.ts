import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U7 «Rutina y la hora» (docs/JA_A1_A2.md): decir y preguntar la hora con 時 y 分, decir a
 * qué hora haces algo con に (o más o menos, con ごろ) y contar tu día: levantarte, trabajar, estudiar
 * y acostarte.
 * Puntos propios del japonés: el número cambia de lectura con el contador (4時 «yoji», 7時 «shichiji»,
 * 9時 «kuji»; 10分 «juppun», 20分 «nijuppun»); «y media» es はん; la hora exacta lleva に, pero
 * まいにち, あさ y よる van sin partícula; べんきょう + します = estudiar.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SATOU = dialogue(
  'ja.stim.a1-u7-satou',
  'Carlos le pregunta a su compañera Satō por su rutina.',
  [
    ['カルロス', '佐藤 さん は まいにち はたらきます か？'],
    ['佐藤', 'はい。9時 から はたらきます。'],
    ['カルロス', 'なんじ に おきます か？'],
    ['佐藤', '6時 はん に おきます。カルロス さん は？'],
    ['カルロス', 'わたし は 学生 です。8時 ごろ おきます。よる 日本語 の べんきょう を します。'],
  ],
  JA_A1_RATE,
);

const SAKURA = reading(
  'ja.stim.a1-u7-sakura',
  'description',
  'Sakura cuenta cómo es un día normal para ella.',
  [
    'わたし は まいにち 6時 に おきます。',
    'あさ おちゃ を 飲みます。',
    '9時 から はたらきます。',
    'ひる 12時 に さかな を 食べます。',
    'よる スペイン語 の べんきょう を します。',
    '11時 ごろ ねます。',
  ],
  { title: 'さくら の まいにち' },
);

export const JA_A1_U07: JaUnitDef = {
  names: ['カルロス', '佐藤', 'さくら'],
  support: [],
  readings: {
    佐藤: 'Satō',
    '1時': 'ichiji',
    '2時': 'niji',
    '3時': 'sanji',
    '4時': 'yoji',
    '6時': 'rokuji',
    '7時': 'shichiji',
    '8時': 'hachiji',
    '9時': 'kuji',
    '10時': 'jūji',
    '11時': 'jūichiji',
    '12時': 'jūniji',
    '5分': 'gofun',
    '10分': 'juppun',
    '15分': 'jūgofun',
    '20分': 'nijuppun',
  },
  unit: {
    position: 7,
    title: 'Rutina y la hora',
    titleEn: 'まいにち',
    description:
      'La hora con 時, 分 y はん, a qué hora haces algo (に, ごろ) y tu rutina: おきます, はたらきます, べんきょう します, ねます.',
    emoji: '⏰',
    objective:
      'Puedes preguntar y decir la hora, decir a qué hora te levantas, trabajas, estudias y te acuestas, y contar tu día.',
    grammar: {
      title: 'Hora + に + verbo · 時, 分, はん, ごろ',
      explanation:
        'La hora se dice con número + 時 (じ) y los minutos con número + 分 (ふん o ぷん). Algunas lecturas cambian: 4時 es «yoji», 7時 «shichiji» y 9時 «kuji»; 10分 es «juppun» y 20分 «nijuppun». «Y media» es はん: 3時 はん. Para decir a qué hora haces algo, la hora va con に: 7時 に おきます. Si es aproximada, se usa ごろ (alrededor de): 11時 ごろ ねます. まいにち, あさ, ひる y よる van sin partícula. べんきょう (estudio) + します (hacer) = estudiar.',
      examples: [
        { target: 'いま なんじ です か？ — 4時 です。', base: '¿Qué hora es? — Son las cuatro.' },
        { target: 'まいにち 7時 に おきます。', base: 'Me levanto todos los días a las siete.' },
        {
          target: 'よる 11時 ごろ ねます。',
          base: 'Me acuesto alrededor de las once de la noche.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U7). Revisar las lecturas de las horas y los minutos en readings (4時 yoji, 7時 shichiji, 9時 kuji, 10分 juppun, 20分 nijuppun), «9時 から はたらきます» sin まで, «12時 ごろ» sin に, y si «ひる» suena natural solo (sin ごはん). Sin revisión nativa.',
    },
    words: [
      w(
        'ja-okimasu',
        'おきます',
        'okimasu',
        'levantarse',
        'まいにち 6時 に おきます。',
        'Me levanto todos los días a las seis.',
        ['verb-ichidan'],
        { emoji: '⏰', acceptedTranslations: ['despertarse'] },
      ),
      w(
        'ja-nemasu',
        'ねます',
        'nemasu',
        'dormir, acostarse',
        'よる 11時 に ねます。',
        'Me acuesto a las once de la noche.',
        ['verb-ichidan'],
        { emoji: '😴' },
      ),
      w(
        'ja-hatarakimasu',
        'はたらきます',
        'hatarakimasu',
        'trabajar',
        'ちち は まいにち はたらきます。',
        'Mi padre trabaja todos los días.',
        ['verb-godan'],
        { emoji: '💼' },
      ),
      w(
        'ja-shimasu',
        'します',
        'shimasu',
        'hacer',
        'よる べんきょう を します。',
        'Por la noche estudio.',
        ['verb-irregular'],
      ),
      w(
        'ja-benkyou',
        'べんきょう',
        'benkyō',
        'estudio',
        'まいにち 日本語 を べんきょう します。',
        'Estudio japonés todos los días.',
        [],
        { emoji: '📚' },
      ),
      w('ja-ji', '時', 'ji', 'hora (en punto)', 'いま 3時 です。', 'Son las tres.', ['counter'], {
        acceptedTexts: ['じ'],
        emoji: '🕒',
      }),
      w(
        'ja-fun',
        '分',
        'fun',
        'minuto',
        'いま 3時 10分 です。',
        'Son las tres y diez.',
        ['counter'],
        {
          acceptedTexts: ['ふん'],
          acceptedTranslations: ['minutos'],
        },
      ),
      w('ja-ima', 'いま', 'ima', 'ahora', 'いま なんじ です か？', '¿Qué hora es ahora?', []),
      w(
        'ja-nanji',
        'なんじ',
        'nanji',
        '¿qué hora?',
        'なんじ に おきます か？',
        '¿A qué hora te levantas?',
        [],
        { acceptedTranslations: ['¿a qué hora?'] },
      ),
      w(
        'ja-asa',
        'あさ',
        'asa',
        'mañana (parte del día)',
        'あさ コーヒー を 飲みます。',
        'Por la mañana tomo café.',
        [],
        { emoji: '🌅' },
      ),
      w(
        'ja-hiru',
        'ひる',
        'hiru',
        'mediodía',
        'ひる ラーメン を 食べます。',
        'Al mediodía como ramen.',
        [],
        {
          emoji: '☀️',
        },
      ),
      w(
        'ja-yoru',
        'よる',
        'yoru',
        'noche',
        'よる 10時 に ねます。',
        'Me acuesto a las diez de la noche.',
        [],
        {
          emoji: '🌙',
        },
      ),
      w(
        'ja-mainichi',
        'まいにち',
        'mainichi',
        'todos los días',
        'まいにち おちゃ を 飲みます。',
        'Tomo té todos los días.',
        [],
        { emoji: '📅', acceptedTranslations: ['cada día'] },
      ),
      w(
        'ja-p-ni',
        'に',
        'ni',
        'a, en (hora, lugar, destino)',
        '7時 に おきます。',
        'Me levanto a las siete.',
        ['particle'],
      ),
      w(
        'ja-goro',
        'ごろ',
        'goro',
        'alrededor de (hora)',
        '11時 ごろ ねます。',
        'Me acuesto alrededor de las once.',
        [],
        { acceptedTranslations: ['más o menos a las'] },
      ),
      w(
        'ja-han',
        'はん',
        'han',
        'y media',
        '7時 はん に おきます。',
        'Me levanto a las siete y media.',
        [],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'いま なんじ です か',
        objective: 'Preguntar y decir la hora en punto y la media.',
        intro: {
          explanation:
            'La hora se dice con número + 時 (じ): 3時 (sanji). Ojo con tres horas que cambian: 4時 (yoji), 7時 (shichiji) y 9時 (kuji). «Y media» es はん: 3時 はん. Para preguntar la hora: いま なんじ です か？ (いま = ahora).',
          examples: [
            {
              target: 'いま なんじ です か？ — 4時 です。',
              base: '¿Qué hora es? — Son las cuatro.',
            },
            { target: '9時 はん です。', base: 'Son las nueve y media.' },
          ],
        },
        takeaways: [
          'Puedes preguntar la hora con いま なんじ です か？',
          'Puedes decir la hora en punto con 時 y la media con はん.',
        ],
        exercises: [
          ex.translationChoice(
            'なんじ',
            '¿qué hora?',
            ['¿cuántas personas?', '¿cuántos años?', 'ahora'],
            ['ja-nanji'],
            { id: 'ja.ex.6mqu1ixt22n1nr' },
          ),
          ex.translationChoice(
            'いま',
            'ahora',
            ['mañana (parte del día)', 'noche', 'todos los días'],
            ['ja-ima'],
            { id: 'ja.ex.z2e46rqb6p38e5' },
          ),
          ex.matchPairs(
            [
              ['4時', 'las cuatro'],
              ['7時', 'las siete'],
              ['9時', 'las nueve'],
              ['3時 はん', 'las tres y media'],
            ],
            ['ja-ji', 'ja-han'],
            { id: 'ja.ex.2b1r6pubd9pnfl' },
          ),
          ex.listenChoice(
            'いま 4時 です。',
            ['いま 7時 です。', 'いま 9時 です。', 'いま 1時 です。'],
            ['ja-ji', 'ja-ima'],
            { id: 'ja.ex.7zcbxxe5y0bhl6' },
          ),
          ex.fillBlank(
            'いま ___ です か？',
            '¿Qué hora es ahora?',
            'なんじ',
            ['なんにん', 'なんさい', 'だれ'],
            ['ja-nanji'],
            { id: 'ja.ex.lv40ksmd8ypy49', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'いま 2時 ___ です。',
            'Son las dos y media.',
            'はん',
            ['時', 'さい', 'にん'],
            ['ja-han'],
            {
              id: 'ja.ex.1rfz8jd8qyfjot',
              skill: 'vocabulary',
              explanation: '«Y media» es はん, después de la hora.',
            },
          ),
          ex.listenChoice(
            '9時 はん です。',
            ['7時 はん です。', '9時 です。', '4時 はん です。'],
            ['ja-han', 'ja-ji'],
            { id: 'ja.ex.wjt1s4ig9qdabj' },
          ),
          ex.orderWords('いま なんじ です か', '¿Qué hora es ahora?', ['ja-ima', 'ja-nanji'], {
            id: 'ja.ex.7t59yxgzt8t64u',
          }),
          ex.translateWrite('Son las cuatro.', '4時 です。', ['ja-ji'], {
            id: 'ja.ex.vlhyaa3q5amjx3',
            acceptedAnswers: ['いま 4時 です。'],
          }),
          ex.shortAnswer(
            'いま なんじ です か？',
            '¿Qué hora es? (Responde que son las nueve y media.)',
            '9時 はん です。',
            ['いま 9時 はん です。'],
            ['ja-han', 'ja-ji'],
            { id: 'ja.ex.b1og9i4ujzfpkp' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '3時 10分',
        objective: 'Decir la hora con minutos.',
        intro: {
          explanation:
            'Los minutos se dicen con número + 分. Según el número, 分 se lee «fun» o «pun»: 5分 (gofun), 15分 (jūgofun), pero 10分 (juppun) y 20分 (nijuppun). Primero va la hora y después los minutos: 8時 10分 (las ocho y diez).',
          examples: [
            { target: 'いま 8時 10分 です。', base: 'Son las ocho y diez.' },
            { target: '1時 15分 です。', base: 'Es la una y quince.' },
          ],
        },
        takeaways: [
          'Puedes decir la hora con minutos: 時 + 分.',
          'Sabes que 10分 se lee «juppun» y 20分, «nijuppun».',
        ],
        exercises: [
          ex.translationChoice(
            '分',
            'minuto',
            ['hora (en punto)', 'y media', 'alrededor de (hora)'],
            ['ja-fun'],
            { id: 'ja.ex.hh6s3m64s4b2sq' },
          ),
          ex.matchPairs(
            [
              ['5分', 'cinco minutos'],
              ['10分', 'diez minutos'],
              ['15分', 'quince minutos'],
              ['20分', 'veinte minutos'],
            ],
            ['ja-fun'],
            { id: 'ja.ex.yjvpk3l27qfrdt' },
          ),
          ex.listenChoice(
            '8時 10分 です。',
            ['8時 20分 です。', '4時 10分 です。', '8時 はん です。'],
            ['ja-fun', 'ja-ji'],
            { id: 'ja.ex.90a3wre0cg677s' },
          ),
          ex.fillBlank(
            'いま 6時 ___ です。',
            'Son las seis y quince.',
            '15分',
            ['5分', '20分', 'はん'],
            ['ja-fun'],
            { id: 'ja.ex.lz6h5y2xgt9oor', skill: 'vocabulary' },
          ),
          ex.listenChoice(
            '1時 5分 です。',
            ['1時 15分 です。', '7時 5分 です。', '1時 はん です。'],
            ['ja-fun', 'ja-ji'],
            { id: 'ja.ex.6chicyjyc637sc' },
          ),
          ex.translationChoice(
            'いま 3時 20分 です。',
            'Son las tres y veinte.',
            ['Son las tres y media.', 'Son las dos y veinte.', 'Son las tres y diez.'],
            ['ja-fun', 'ja-ji'],
            { id: 'ja.ex.j5mulxeclu5hl3' },
          ),
          ex.orderWords('いま 7時 10分 です', 'Son las siete y diez.', ['ja-fun', 'ja-ima'], {
            id: 'ja.ex.6r1z000d0fc5au',
          }),
          ex.translateWrite('Son las ocho y veinte.', '8時 20分 です。', ['ja-fun', 'ja-ji'], {
            id: 'ja.ex.pl3500rehamnik',
            acceptedAnswers: ['いま 8時 20分 です。'],
          }),
          ex.shortAnswer(
            'いま なんじ です か？',
            '¿Qué hora es? (Responde que son las once y diez.)',
            '11時 10分 です。',
            ['いま 11時 10分 です。'],
            ['ja-fun', 'ja-ji'],
            { id: 'ja.ex.nyd8vfr1cj0iti' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'おきます、ねます',
        objective: 'Decir a qué hora te levantas y te acuestas.',
        intro: {
          explanation:
            'Para decir a qué hora haces algo, la hora va con に y el verbo al final: 7時 に おきます (me levanto a las siete). まいにち (todos los días), あさ (por la mañana) y よる (por la noche) van sin partícula. Para preguntar: なんじ に おきます か？',
          examples: [
            { target: 'まいにち 6時 に おきます。', base: 'Me levanto todos los días a las seis.' },
            { target: 'よる 11時 に ねます。', base: 'Me acuesto a las once de la noche.' },
          ],
        },
        takeaways: [
          'Puedes decir a qué hora te levantas y te acuestas con hora + に.',
          'Puedes preguntar a qué hora con なんじ に.',
        ],
        exercises: [
          ex.translationChoice(
            'おきます',
            'levantarse',
            ['dormir, acostarse', 'trabajar', 'hacer'],
            ['ja-okimasu'],
            { id: 'ja.ex.ybgaq7ppjxwn13' },
          ),
          ex.translationChoice(
            'まいにち',
            'todos los días',
            ['ahora', 'noche', 'mañana (parte del día)'],
            ['ja-mainichi'],
            { id: 'ja.ex.6gmvmha2tavmf7' },
          ),
          ex.matchPairs(
            [
              ['おきます', 'levantarse'],
              ['ねます', 'dormir, acostarse'],
              ['あさ', 'mañana (parte del día)'],
              ['よる', 'noche'],
            ],
            ['ja-okimasu', 'ja-nemasu', 'ja-asa', 'ja-yoru'],
            { id: 'ja.ex.gc12yfnvgvdyek' },
          ),
          ex.fillBlank(
            '7時 ___ おきます。',
            'Me levanto a las siete.',
            'に',
            ['を', 'が', 'と'],
            ['ja-p-ni', 'ja-okimasu'],
            { id: 'ja.ex.1g6othiahyrbkl', explanation: 'La hora exacta lleva に.' },
          ),
          ex.listenChoice(
            'まいにち 6時 に おきます。',
            ['まいにち 7時 に おきます。', 'まいにち 6時 に ねます。', 'あさ 6時 に おきます。'],
            ['ja-mainichi', 'ja-okimasu'],
            { id: 'ja.ex.t8rgm25s696vr6' },
          ),
          ex.fillBlank(
            'よる 11時 に ___。',
            'Me acuesto a las once de la noche.',
            'ねます',
            ['おきます', '食べます', 'います'],
            ['ja-nemasu', 'ja-yoru'],
            { id: 'ja.ex.6cz1v6hohenuzu', skill: 'vocabulary' },
          ),
          ex.listenChoice(
            'あさ コーヒー を 飲みます。',
            [
              'よる コーヒー を 飲みます。',
              'あさ おちゃ を 飲みます。',
              'あさ コーヒー を 飲みません。',
            ],
            ['ja-asa'],
            { id: 'ja.ex.2kf6l52wnijn52' },
          ),
          ex.orderWords(
            'わたし は 7時 に おきます',
            'Me levanto a las siete.',
            ['ja-p-ni', 'ja-okimasu'],
            {
              id: 'ja.ex.2g3o753i2y00lf',
            },
          ),
          ex.translateWrite(
            'Me acuesto a las diez.',
            '10時 に ねます。',
            ['ja-nemasu', 'ja-p-ni'],
            {
              id: 'ja.ex.unfdojoj8kmlek',
              acceptedAnswers: ['わたし は 10時 に ねます。'],
            },
          ),
          ex.shortAnswer(
            'なんじ に おきます か？',
            '¿A qué hora te levantas? (Responde que a las seis.)',
            '6時 に おきます。',
            ['わたし は 6時 に おきます。', 'まいにち 6時 に おきます。'],
            ['ja-okimasu', 'ja-p-ni'],
            { id: 'ja.ex.eofkj6qqf9bg0e' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'はたらきます、べんきょう します',
        objective: 'Hablar de trabajar y estudiar, y de horas aproximadas.',
        intro: {
          explanation:
            'します es «hacer». Con べんきょう (estudio) forma «estudiar»: 日本語 を べんきょう します o 日本語 の べんきょう を します. はたらきます es trabajar. ごろ significa «alrededor de» y va después de la hora: 8時 ごろ おきます. ひる es el mediodía.',
          examples: [
            {
              target: 'まいにち 日本語 を べんきょう します。',
              base: 'Estudio japonés todos los días.',
            },
            {
              target: '12時 ごろ ラーメン を 食べます。',
              base: 'Como ramen alrededor de las doce.',
            },
          ],
        },
        takeaways: [
          'Puedes decir que trabajas y estudias con はたらきます y べんきょう します.',
          'Puedes dar una hora aproximada con ごろ.',
        ],
        exercises: [
          ex.translationChoice(
            'はたらきます',
            'trabajar',
            ['estudio', 'hacer', 'levantarse'],
            ['ja-hatarakimasu'],
            { id: 'ja.ex.edxgm77li127rv' },
          ),
          ex.translationChoice(
            'ごろ',
            'alrededor de (hora)',
            ['y media', 'minuto', 'mediodía'],
            ['ja-goro'],
            { id: 'ja.ex.nmbrotbcl32kpa' },
          ),
          ex.fillBlank(
            '日本語 を べんきょう ___。',
            'Estudio japonés.',
            'します',
            ['です', 'います', '食べます'],
            ['ja-shimasu', 'ja-benkyou'],
            { id: 'ja.ex.9p41l4z3mkll77', explanation: 'べんきょう + します = estudiar.' },
          ),
          ex.listenChoice(
            '8時 ごろ おきます。',
            ['8時 はん に おきます。', '8時 ごろ ねます。', '8時 に おきます。'],
            ['ja-goro'],
            { id: 'ja.ex.ubtwguz92slqet' },
          ),
          question(
            'ja.ex.a79p13rxnbulae',
            SATOU,
            '¿A qué hora se levanta Satō?',
            'A las seis y media.',
            ['A las seis.', 'A las ocho.', 'A las nueve y media.'],
            ['ja-okimasu', 'ja-han'],
            'Satō dice «6時 はん に おきます».',
          ),
          question(
            'ja.ex.c1edu04877m6rg',
            SATOU,
            '¿Qué hace Carlos por la noche?',
            'Estudia japonés.',
            ['Trabaja.', 'Se levanta.', 'Toma café.'],
            ['ja-benkyou', 'ja-yoru'],
            'Carlos dice «よる 日本語 の べんきょう を します».',
          ),
          ex.matchPairs(
            [
              ['はたらきます', 'trabajar'],
              ['します', 'hacer'],
              ['べんきょう', 'estudio'],
              ['ひる', 'mediodía'],
            ],
            ['ja-hatarakimasu', 'ja-shimasu', 'ja-benkyou', 'ja-hiru'],
            { id: 'ja.ex.f640ih79z1jy5p' },
          ),
          ex.translateWrite(
            'Estudio japonés todos los días.',
            'まいにち 日本語 を べんきょう します。',
            ['ja-mainichi', 'ja-benkyou', 'ja-shimasu'],
            {
              id: 'ja.ex.xp0c7qf9n5bwdk',
              acceptedAnswers: [
                'まいにち 日本語 の べんきょう を します。',
                'わたし は まいにち 日本語 を べんきょう します。',
              ],
            },
          ),
          ex.shortAnswer(
            'ひる なに を 食べます か？',
            '¿Qué comes al mediodía? (Responde que comes ramen alrededor de las doce.)',
            '12時 ごろ ラーメン を 食べます。',
            ['ラーメン を 食べます。', 'ひる 12時 ごろ ラーメン を 食べます。'],
            ['ja-hiru', 'ja-goro'],
            { id: 'ja.ex.e0qlujvg13knbq' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'わたし の まいにち',
        objective: 'Contar tu rutina de la mañana a la noche.',
        intro: {
          explanation:
            'Para contar tu día, ordena las acciones con la hora: あさ (mañana), ひる (mediodía), よる (noche). La hora exacta va con に y la aproximada con ごろ. Con から puedes decir desde qué hora: 9時 から はたらきます.',
          examples: [
            { target: 'あさ 7時 に おきます。', base: 'Me levanto a las siete de la mañana.' },
            { target: '9時 から はたらきます。', base: 'Trabajo desde las nueve.' },
          ],
        },
        takeaways: [
          'Puedes contar tu rutina diaria con horas.',
          'Puedes entender un texto corto sobre el día de otra persona.',
        ],
        exercises: [
          question(
            'ja.ex.g9la6ta7wdpzxy',
            SAKURA,
            '¿A qué hora empieza a trabajar Sakura?',
            'A las nueve.',
            ['A las seis.', 'A las doce.', 'A las once.'],
            ['ja-hatarakimasu', 'ja-ji'],
            'El texto dice «9時 から はたらきます».',
          ),
          question(
            'ja.ex.2ir417363pfski',
            SAKURA,
            '¿Qué hace Sakura por la noche?',
            'Estudia español y se acuesta alrededor de las once.',
            [
              'Trabaja hasta las once.',
              'Toma té y se levanta a las seis.',
              'Estudia japonés y se acuesta a las doce.',
            ],
            ['ja-benkyou', 'ja-goro', 'ja-nemasu'],
            'Escribe «よる スペイン語 の べんきょう を します» y «11時 ごろ ねます».',
          ),
          ex.listenChoice(
            'よる 11時 ごろ ねます。',
            ['よる 11時 に ねます。', 'よる 7時 ごろ ねます。', 'あさ 11時 ごろ おきます。'],
            ['ja-yoru', 'ja-goro', 'ja-nemasu'],
            { id: 'ja.ex.jn6m6d4m9yvcvf' },
          ),
          ex.fillBlank(
            '___ 12時 に さかな を 食べます。',
            'Al mediodía, a las doce, como pescado.',
            'ひる',
            ['よる', 'あさ', 'いま'],
            ['ja-hiru'],
            { id: 'ja.ex.03sceu823hhb2y', skill: 'vocabulary' },
          ),
          ex.translationChoice(
            'よる',
            'noche',
            ['mediodía', 'mañana (parte del día)', 'ahora'],
            ['ja-yoru'],
            { id: 'ja.ex.1uoakoh0xfholy' },
          ),
          ex.orderWords(
            'ちち は まいにち はたらきます',
            'Mi padre trabaja todos los días.',
            ['ja-hatarakimasu', 'ja-mainichi'],
            { id: 'ja.ex.z7m5l3hmn4upai' },
          ),
          ex.fillBlank(
            'あさ 7時 ___ おきます。',
            'Me levanto alrededor de las siete de la mañana.',
            'ごろ',
            ['が', '分', 'を'],
            ['ja-goro'],
            { id: 'ja.ex.smlppw32a54z47', explanation: 'ごろ va después de la hora: «alrededor de».' },
          ),
          ex.translateWrite(
            'Me levanto a las siete y media.',
            '7時 はん に おきます。',
            ['ja-han', 'ja-okimasu'],
            { id: 'ja.ex.0wuuj1j41f3tox', acceptedAnswers: ['わたし は 7時 はん に おきます。'] },
          ),
          ex.translateWrite(
            'Por la noche estudio japonés.',
            'よる 日本語 を べんきょう します。',
            ['ja-yoru', 'ja-benkyou'],
            {
              id: 'ja.ex.d0ax763de6c34j',
              acceptedAnswers: [
                'よる 日本語 の べんきょう を します。',
                'よる は 日本語 を べんきょう します。',
              ],
            },
          ),
        ],
      },
    ],
  },
};
