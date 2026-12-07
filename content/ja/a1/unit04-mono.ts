import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U4 «Objetos y demostrativos» (docs/JA_A1_A2.md): これ / それ / あれ solos y この / その /
 * あの delante de un sustantivo, según la distancia (cerca de quien habla, de quien escucha o lejos de
 * los dos); これ は なん です か; la posesión con の (わたし の けいたい) y だれ の (¿de quién?).
 * Lectura: ノート y ペン en katakana (palabras del inglés), la raya ー alarga la vocal (nōto).
 * Cultura: en Japón los objetos perdidos suelen volver a su dueño; un paraguas olvidado es un clásico.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const WASUREMONO = dialogue(
  'ja.stim.a1-u4-wasuremono',
  'Al final de la clase, el profesor Nakamura encuentra cosas olvidadas.',
  [
    ['中村', 'すみません。これ は だれ の かさ です か。'],
    ['カルロス', 'わたし の です。どうも ありがとう ございます。'],
    ['中村', 'この けいたい も カルロス さん の です か。'],
    ['カルロス', 'いいえ、それ は マリア さん の です。'],
  ],
  JA_A1_RATE,
);

const MESSEJI = reading(
  'ja.stim.a1-u4-messeji',
  'message',
  'María le escribe al señor Tanaka después de una reunión.',
  [
    '田中 さん、こんにちは。',
    'すみません。',
    'あの かさ は 田中 さん の です か。',
    'わたし の かさ じゃ ありません。',
    'マリア',
  ],
  { from: 'マリア', to: '田中' },
);

export const JA_A1_U04: JaUnitDef = {
  names: [],
  support: [],
  readings: {},
  unit: {
    position: 4,
    title: 'Objetos y demostrativos',
    titleEn: 'これは なんですか',
    description:
      'これ / それ / あれ y この / その / あの; これ は なん です か; la posesión con の y だれ の.',
    emoji: '🎒',
    objective:
      'Puedes preguntar qué es algo, señalar objetos cerca o lejos, y decir y preguntar de quién son.',
    grammar: {
      title: 'これ / この · の · だれ の',
      explanation:
        'これ (esto) es lo que está cerca de quien habla; それ (eso), lo que está cerca de quien escucha; あれ (aquello), lo que está lejos de los dos. Van solos: これ は 本 です. Delante de un sustantivo se usan この, その, あの: この 本. Para la posesión, の une dos sustantivos y el dueño va primero: わたし の けいたい (mi celular), 田中 さん の かさ (el paraguas del señor Tanaka). ¿De quién? = だれ の. Si ya se sabe de qué se habla, el objeto se omite: わたし の です (es mío).',
      examples: [
        { target: 'これ は なん です か。— それ は 本 です。', base: '¿Qué es esto? —Eso es un libro.' },
        { target: 'この かさ は だれ の です か。', base: '¿De quién es este paraguas?' },
        { target: 'わたし の けいたい です。', base: 'Es mi celular.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U4). Sin revisión nativa: revisar la elección これ / それ en preguntas y respuestas (la respuesta a «これ は なん です か» usa それ), «わたし の です» como «es mío», «あの かさ は 田中 さん の です か» en un mensaje (lejos de los dos) y las traducciones «bolso, mochila» (かばん) y «celular» (けいたい).',
    },
    words: [
      w('ja-kore', 'これ', 'kore', 'esto', 'これ は 本 です。', 'Esto es un libro.', []),
      w('ja-sore', 'それ', 'sore', 'eso', 'それ は なん です か。', '¿Qué es eso?', []),
      w('ja-are', 'あれ', 'are', 'aquello', 'あれ は とけい です か。', '¿Aquello es un reloj?', []),
      w(
        'ja-kono',
        'この',
        'kono',
        'este, esta (+ sustantivo)',
        'この ペン は わたし の です。',
        'Este bolígrafo es mío.',
        [],
      ),
      w(
        'ja-sono',
        'その',
        'sono',
        'ese, esa (+ sustantivo)',
        'その かばん は だれ の です か。',
        '¿De quién es ese bolso?',
        [],
      ),
      w(
        'ja-ano',
        'あの',
        'ano',
        'aquel, aquella (+ sustantivo)',
        'あの かさ は 田中 さん の です。',
        'Aquel paraguas es del señor Tanaka.',
        [],
      ),
      w('ja-hon', '本', 'hon', 'libro', 'これ は 日本語 の 本 です。', 'Este es un libro de japonés.', [], {
        emoji: '📖',
        acceptedTexts: ['ほん'],
      }),
      w('ja-pen', 'ペン', 'pen', 'bolígrafo', 'それ は わたし の ペン です。', 'Ese es mi bolígrafo.', [], {
        emoji: '🖊️',
        acceptedTranslations: ['lapicera', 'pluma'],
      }),
      w(
        'ja-kaban',
        'かばん',
        'kaban',
        'bolso, mochila',
        'あの かばん は マリア さん の です。',
        'Aquel bolso es de María.',
        [],
        { emoji: '👜', acceptedTranslations: ['bolso', 'mochila', 'cartera'] },
      ),
      w('ja-kasa', 'かさ', 'kasa', 'paraguas', 'これ は だれ の かさ です か。', '¿De quién es este paraguas?', [], {
        emoji: '☂️',
      }),
      w('ja-tokei', 'とけい', 'tokei', 'reloj', 'あれ は 日本 の とけい です。', 'Aquel es un reloj japonés.', [], {
        emoji: '⌚',
      }),
      w(
        'ja-keitai',
        'けいたい',
        'keitai',
        'celular',
        'これ は わたし の けいたい です。',
        'Este es mi celular.',
        [],
        { emoji: '📱', acceptedTranslations: ['teléfono celular', 'móvil'] },
      ),
      w(
        'ja-dare',
        'だれ',
        'dare',
        'quién',
        'その めがね は だれ の です か。',
        '¿De quién son esos anteojos?',
        [],
      ),
      w('ja-p-no', 'の', 'no', 'de (posesión)', 'カルロス さん の ノート です。', 'Es el cuaderno de Carlos.', [
        'particle',
      ]),
      w(
        'ja-nouto',
        'ノート',
        'nōto',
        'cuaderno',
        'この ノート は けんた さん の です。',
        'Este cuaderno es de Kenta.',
        [],
        { emoji: '📓', acceptedTranslations: ['libreta'] },
      ),
      w(
        'ja-megane',
        'めがね',
        'megane',
        'anteojos',
        'それ は 先生 の めがね です。',
        'Esos son los anteojos del profesor.',
        [],
        { emoji: '👓', acceptedTranslations: ['lentes', 'gafas'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'これ, それ, あれ',
        objective: 'Señalar objetos cerca y lejos y preguntar qué son.',
        intro: {
          explanation:
            'これ es «esto», cerca de quien habla; それ, «eso», cerca de quien escucha; あれ, «aquello», lejos de los dos. Para preguntar qué es algo: これ は なん です か. Si alguien pregunta por algo que tiene en la mano (これ), tú respondes それ: está cerca de esa persona. En japonés no hay artículos: 本 es «libro», «un libro» o «el libro».',
          examples: [
            { target: 'これ は なん です か。— それ は 本 です。', base: '¿Qué es esto? —Eso es un libro.' },
            { target: 'あれ は かさ です か。', base: '¿Aquello es un paraguas?' },
          ],
        },
        takeaways: [
          'Puedes señalar cosas con これ, それ y あれ según la distancia.',
          'Puedes preguntar qué es algo con なん です か.',
        ],
        exercises: [
          ex.translationChoice('これ', 'esto', ['eso', 'aquello', 'quién'], ['ja-kore'], {
            id: 'ja.ex.w9aczxj4vhwqjw',
          }),
          ex.translationChoice('あれ', 'aquello', ['esto', 'eso', 'libro'], ['ja-are'], {
            id: 'ja.ex.73th502je11ipf',
            explanation: 'これ: cerca de quien habla; それ: cerca de quien escucha; あれ: lejos de los dos.',
          }),
          ex.imageChoice('📖', '本', ['ペン', 'かさ'], ['ja-hon'], { id: 'ja.ex.hlubuh1xant0tv' }),
          ex.imageChoice('☂️', 'かさ', ['本', 'ペン'], ['ja-kasa'], { id: 'ja.ex.6zgw627sozymum' }),
          ex.listenChoice(
            'それ は ペン です。',
            ['これ は ペン です。', 'あれ は ペン です。'],
            ['ja-sore', 'ja-pen'],
            { id: 'ja.ex.3pcrau4docmfva' },
          ),
          ex.fillBlank(
            '___ は なん です か。— それ は 本 です。',
            '¿Qué es esto? —Eso es un libro.',
            'これ',
            ['あれ', 'それ'],
            ['ja-kore', 'ja-hon'],
            {
              id: 'ja.ex.5n78hyl1lkcwz5',
              explanation:
                'La respuesta usa それ (cerca de quien escucha): la pregunta es sobre algo cerca de quien pregunta, これ.',
            },
          ),
          ex.orderWords('あれ は かさ です か', '¿Aquello es un paraguas?', ['ja-are', 'ja-kasa'], {
            id: 'ja.ex.s2sft1rayqgj3f',
          }),
          ex.translateWrite('Esto es un bolígrafo.', 'これ は ペン です。', ['ja-kore', 'ja-pen'], {
            id: 'ja.ex.i9swq29s7tyjd5',
          }),
          ex.shortAnswer(
            'それ は なん です か。',
            '¿Qué es eso? (Tienes un libro en la mano: responde «esto es un libro».)',
            'これ は 本 です。',
            ['本 です。'],
            ['ja-kore', 'ja-hon'],
            { id: 'ja.ex.fv6z8mdvbwuorl' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'この, その, あの',
        objective: 'Señalar un objeto con この, その y あの + sustantivo.',
        intro: {
          explanation:
            'Cuando el objeto se nombra, en lugar de これ / それ / あれ se usan この / その / あの + sustantivo: この かばん (este bolso), その とけい (ese reloj), あの ノート (aquel cuaderno). これ va solo; この, nunca solo. ノート se escribe en katakana porque viene del inglés «notebook»; la raya ー alarga la vocal: nōto.',
          examples: [
            { target: 'あの 先生 は 日本人 です。', base: 'Aquel profesor es japonés.' },
            { target: 'その とけい です か。', base: '¿Es ese reloj?' },
          ],
        },
        takeaways: [
          'Puedes usar この, その y あの delante de un sustantivo.',
          'Sabes cuándo va これ (solo) y cuándo この (con sustantivo).',
        ],
        exercises: [
          ex.translationChoice(
            'この',
            'este, esta (+ sustantivo)',
            ['ese, esa (+ sustantivo)', 'aquel, aquella (+ sustantivo)', 'esto'],
            ['ja-kono'],
            { id: 'ja.ex.ac8fs59hvhmp0l' },
          ),
          ex.imageChoice('👜', 'かばん', ['とけい', 'ノート'], ['ja-kaban'], { id: 'ja.ex.nxuf478nsvll9h' }),
          ex.imageChoice('⌚', 'とけい', ['かばん', 'ノート'], ['ja-tokei'], { id: 'ja.ex.qkdpc3xrb5xm7f' }),
          ex.matchPairs(
            [
              ['この', 'este, esta (+ sustantivo)'],
              ['その', 'ese, esa (+ sustantivo)'],
              ['あの', 'aquel, aquella (+ sustantivo)'],
              ['ノート', 'cuaderno'],
            ],
            ['ja-kono', 'ja-sono', 'ja-ano', 'ja-nouto'],
            { id: 'ja.ex.rn1ecd4sd6cdm0' },
          ),
          ex.listenChoice(
            'あの かばん です か。',
            ['この かばん です か。', 'その かばん です か。'],
            ['ja-ano', 'ja-kaban'],
            { id: 'ja.ex.oj3gbee78xbqvo' },
          ),
          ex.fillBlank(
            '___ 先生 は 日本人 です。',
            'Ese profesor es japonés.',
            'その',
            ['それ', 'これ'],
            ['ja-sono'],
            { id: 'ja.ex.yx028vh9xirm4a', explanation: 'Delante de un sustantivo va その, no それ.' },
          ),
          ex.fillBlank(
            '___ は ノート です。',
            'Esto es un cuaderno.',
            'これ',
            ['この', 'あの'],
            ['ja-nouto', 'ja-kono'],
            { id: 'ja.ex.2h0b2e2pibd08t', explanation: 'Solo, sin sustantivo detrás, va これ. この necesita un sustantivo.' },
          ),
          ex.orderWords('この 学生 は メキシコ人 です', 'Este estudiante es mexicano.', ['ja-kono'], {
            id: 'ja.ex.0vwnn3exvj8da2',
          }),
          ex.translateWrite(
            'Eso es un cuaderno. No es un libro.',
            'それ は ノート です。本 じゃ ありません。',
            ['ja-sore', 'ja-nouto'],
            { id: 'ja.ex.k8wllfwator8hi' },
          ),
          ex.shortAnswer(
            'その かばん です か。',
            '¿Es ese bolso? (Lo tienes en la mano: responde que sí, que es este bolso.)',
            'はい、この かばん です。',
            ['はい、そう です。'],
            ['ja-kono', 'ja-kaban'],
            { id: 'ja.ex.ghcczrn8phpxpf' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'わたし の けいたい',
        objective: 'Decir de quién es algo con の.',
        intro: {
          explanation:
            'の une dos sustantivos: el primero es el dueño o la característica y el segundo, la cosa. わたし の けいたい = «mi celular» (literalmente «el celular de mí»); 田中 さん の めがね = «los anteojos del señor Tanaka»; 日本語 の 本 = «un libro de japonés». El orden es al revés que en español: primero el dueño.',
          examples: [
            { target: 'わたし の けいたい です。', base: 'Es mi celular.' },
            { target: 'これ は 田中 さん の めがね です。', base: 'Estos son los anteojos del señor Tanaka.' },
          ],
        },
        takeaways: [
          'Puedes decir de quién es algo con の.',
          'Sabes que con の el dueño va primero.',
        ],
        exercises: [
          ex.translationChoice('けいたい', 'celular', ['reloj', 'anteojos', 'cuaderno'], ['ja-keitai'], {
            id: 'ja.ex.b2f4k9eux466f5',
          }),
          ex.imageChoice('👓', 'めがね', ['けいたい', 'とけい'], ['ja-megane'], { id: 'ja.ex.pyc74twyso6dz4' }),
          ex.translationChoice('の', 'de (posesión)', ['también', 'de, desde', 'quién'], ['ja-p-no'], {
            id: 'ja.ex.7ikap6mirmifk3',
            explanation: 'の une dos sustantivos: わたし の けいたい = mi celular. から es «desde».',
          }),
          ex.listenChoice(
            'わたし の けいたい です。',
            ['わたし の とけい です。', '田中 さん の けいたい です。'],
            ['ja-p-no', 'ja-keitai'],
            { id: 'ja.ex.ievwfu70z4rey3' },
          ),
          ex.fillBlank(
            'これ は 田中 さん ___ めがね です。',
            'Estos son los anteojos del señor Tanaka.',
            'の',
            ['も', 'から'],
            ['ja-p-no', 'ja-megane'],
            { id: 'ja.ex.m0mwn40ku6ft7w' },
          ),
          ex.fillBlank(
            'それ は 日本語 の ___ です。',
            'Ese es un libro de japonés.',
            '本',
            ['めがね', 'とけい'],
            ['ja-hon', 'ja-p-no'],
            { id: 'ja.ex.67rna9zggncumh', skill: 'vocabulary' },
          ),
          ex.orderWords('これ は わたし の めがね です', 'Estos son mis anteojos.', ['ja-p-no', 'ja-megane'], {
            id: 'ja.ex.qw8eb4t5jiy74p',
          }),
          ex.translateWrite('Es mi celular.', 'わたし の けいたい です。', ['ja-p-no', 'ja-keitai'], {
            id: 'ja.ex.zid81ns1i2qs98',
            acceptedAnswers: ['これ は わたし の けいたい です。', 'それ は わたし の けいたい です。'],
          }),
          ex.translateWrite(
            'Este es el cuaderno de Carlos.',
            'これ は カルロス さん の ノート です。',
            ['ja-p-no', 'ja-nouto'],
            { id: 'ja.ex.5om2ut1u2tgteg', acceptedAnswers: ['この ノート は カルロス さん の です。'] },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'だれ の です か',
        objective: 'Preguntar y decir de quién es algo.',
        intro: {
          explanation:
            'だれ es «quién»; だれ の, «de quién»: これ は だれ の かさ です か («¿de quién es este paraguas?»). Si ya se sabe de qué se habla, el objeto se omite: この かさ は だれ の です か — わたし の です («es mío»). En Japón es muy común encontrar paraguas olvidados: casi todos son iguales, transparentes.',
          examples: [
            { target: 'これ は だれ の かさ です か。', base: '¿De quién es este paraguas?' },
            { target: 'わたし の です。', base: 'Es mío.' },
          ],
        },
        takeaways: [
          'Puedes preguntar de quién es algo con だれ の.',
          'Puedes responder «es mío» o «es de…» sin repetir el objeto.',
        ],
        exercises: [
          ex.translationChoice('だれ', 'quién', ['qué', 'dónde', 'esto'], ['ja-dare'], {
            id: 'ja.ex.sr2ozlg70kzovv',
          }),
          ex.listenChoice(
            'これ は だれ の かさ です か。',
            ['これ は だれ の かばん です か。', 'それ は だれ の かさ です か。'],
            ['ja-dare', 'ja-p-no'],
            { id: 'ja.ex.xp9wzwfc66lalu' },
          ),
          ex.fillBlank(
            'それ は ___ の ペン です か。',
            '¿De quién es ese bolígrafo?',
            'だれ',
            ['なん', 'どこ'],
            ['ja-dare'],
            { id: 'ja.ex.p1u32h41hr8kxu', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'この めがね は だれ の です か。— 鈴木 さん ___ です。',
            '¿De quién son estos anteojos? —Son de la señora Suzuki.',
            'の',
            ['は', 'も'],
            ['ja-p-no'],
            {
              id: 'ja.ex.dq5kpw2bf0j6y1',
              explanation: 'Cuando ya se sabe de qué se habla, el objeto se omite: 鈴木 さん の (de la señora Suzuki).',
            },
          ),
          question(
            'ja.ex.9xp1vxcq8ndvwp',
            WASUREMONO,
            '¿De quién es el paraguas?',
            'De Carlos.',
            ['De María.', 'Del profesor Nakamura.', 'No lo dice.'],
            ['ja-kasa', 'ja-p-no'],
            'Carlos responde «わたし の です» y da las gracias.',
          ),
          question(
            'ja.ex.214gqd226p3r3p',
            WASUREMONO,
            '¿De quién es el celular?',
            'De María.',
            ['De Carlos.', 'Del profesor Nakamura.', 'De nadie.'],
            ['ja-keitai', 'ja-p-no'],
            'Carlos dice «いいえ、それ は マリア さん の です».',
          ),
          ex.orderWords('あの とけい は だれ の です か', '¿De quién es aquel reloj?', ['ja-dare', 'ja-ano'], {
            id: 'ja.ex.4lhc33vqqbkoql',
          }),
          ex.translateWrite(
            '¿De quién es este bolso?',
            'この かばん は だれ の です か。',
            ['ja-dare', 'ja-kono', 'ja-kaban'],
            { id: 'ja.ex.0q9eg2t4xdvykn', acceptedAnswers: ['これ は だれ の かばん です か。'] },
          ),
          ex.shortAnswer(
            'その ペン は だれ の です か。',
            '¿De quién es ese bolígrafo? (Responde que es tuyo.)',
            'わたし の です。',
            ['これ は わたし の ペン です。', 'この ペン は わたし の です。'],
            ['ja-p-no'],
            { id: 'ja.ex.13jghcvjuo7jo5' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Cosas de todos los días',
        objective: 'Hablar de objetos y de sus dueños.',
        intro: {
          explanation:
            'Repaso de la unidad: これ / それ / あれ solos, この / その / あの con un sustantivo, の para el dueño y だれ の para preguntar. Con じゃ ありません niegas que algo sea tuyo: わたし の じゃ ありません. Y si no sabes qué es algo, siempre puedes señalar y preguntar: これ は なん です か.',
          examples: [
            { target: 'わたし の かさ じゃ ありません。', base: 'No es mi paraguas.' },
            { target: 'あの 本 は 日本語 の 本 です。', base: 'Aquel libro es un libro de japonés.' },
          ],
        },
        takeaways: [
          'Puedes hablar de objetos cerca y lejos y de quién son.',
          'Puedes decir que algo no es tuyo con じゃ ありません.',
        ],
        exercises: [
          question(
            'ja.ex.hkx63e04obc3xq',
            MESSEJI,
            '¿Qué le pregunta María al señor Tanaka?',
            'Si aquel paraguas es de él.',
            ['Si ese celular es de él.', 'Qué es aquello.', 'Cuántos años tiene.'],
            ['ja-ano', 'ja-kasa'],
            'Escribe «あの かさ は 田中 さん の です か».',
          ),
          question(
            'ja.ex.cbwq94k9abtuxo',
            MESSEJI,
            '¿El paraguas es de María?',
            'No, no es suyo.',
            ['Sí, es de ella.', 'Es de Carlos.', 'Es del profesor.'],
            ['ja-p-no', 'ja-ja-arimasen'],
            'María escribe «わたし の かさ じゃ ありません».',
          ),
          ex.listenChoice(
            'あの めがね は だれ の です か。',
            ['この めがね は だれ の です か。', 'あの とけい は だれ の です か。'],
            ['ja-ano', 'ja-megane'],
            { id: 'ja.ex.zz00erhyngve4a' },
          ),
          ex.matchPairs(
            [
              ['本', 'libro'],
              ['ペン', 'bolígrafo'],
              ['かばん', 'bolso, mochila'],
              ['とけい', 'reloj'],
            ],
            ['ja-hon', 'ja-pen', 'ja-kaban', 'ja-tokei'],
            { id: 'ja.ex.pveiqwgiig8269' },
          ),
          ex.matchPairs(
            [
              ['かさ', 'paraguas'],
              ['けいたい', 'celular'],
              ['ノート', 'cuaderno'],
              ['めがね', 'anteojos'],
            ],
            ['ja-kasa', 'ja-keitai', 'ja-nouto', 'ja-megane'],
            { id: 'ja.ex.mq6aok8zb7ie91' },
          ),
          ex.fillBlank(
            '___ 本 は 日本語 の 本 です。',
            'Aquel libro es un libro de japonés.',
            'あの',
            ['あれ', 'だれ'],
            ['ja-ano', 'ja-hon'],
            { id: 'ja.ex.n68ks58jehpx4z', explanation: 'Delante de 本 va あの; あれ va solo.' },
          ),
          ex.translationChoice(
            'それ',
            'eso',
            ['esto', 'aquello', 'quién'],
            ['ja-sore'],
            { id: 'ja.ex.xhmjrznhvu0w2l' },
          ),
          ex.translateWrite('Aquello es un reloj.', 'あれ は とけい です。', ['ja-are', 'ja-tokei'], {
            id: 'ja.ex.7w3jyhalu7rzpl',
          }),
          ex.translateWrite(
            '¿Ese celular es de María?',
            'その けいたい は マリア さん の です か。',
            ['ja-sono', 'ja-keitai', 'ja-p-no'],
            { id: 'ja.ex.xa9ea3k5ec0wkr', acceptedAnswers: ['それ は マリア さん の けいたい です か。'] },
          ),
        ],
      },
    ],
  },
};
