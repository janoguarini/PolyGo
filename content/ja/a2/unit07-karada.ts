import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A2 U7 «Salud» (docs/JA_A1_A2.md): las partes del cuerpo y decir qué duele con 〜が いたい
 * (あたま が いたい: lo que duele es el sujeto, sin «me»), estar enfermo (風邪 を ひきました, ねつ が
 * あります, せき が あります), la consulta (どう しました か, おだいじに), el consejo con た ほう が いい
 * です (やすんだ ほう が いい) y ない ほう が いい, y pedir que no se haga algo con ないで ください
 * (むり を しないで ください). Cultura: al médico se le dice 先生; los remedios «se beben» (くすり を
 * 飲みます), también las pastillas; avisar a la escuela o al trabajo cuando uno falta.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SHINSATSU = dialogue(
  'ja.stim.a2-u7-shinsatsu',
  'María va al consultorio del doctor Yamada en Tokio.',
  [
    ['山田 先生', 'どう しました か？'],
    ['マリア', 'きのう から のど が いたい です。 せき も あります。'],
    ['山田 先生', 'ねつ は あります か？'],
    ['マリア', 'はい、 38ど あります。'],
    ['山田 先生', '風邪 です ね。 この くすり を あさ と よる に 飲んで ください。'],
    ['マリア', 'あした、 しごと に 行って も いい です か？'],
    [
      '山田 先生',
      'はい、 だいじょうぶ です。 でも、 きょう は はやく ねて ください。 おだいじに。',
    ],
  ],
);

const YASUMI = reading(
  'ja.stim.a2-u7-yasumi',
  'message',
  'Kenta le escribe a su profesora, la señora Tanaka, temprano en la mañana.',
  [
    '田中 先生、 おはよう ございます。',
    'すみません、 風邪 を ひきました。',
    'ねつ が 38ど あって、 あたま も いたい です。',
    'きょう は がっこう を やすみます。',
    'いしゃ に 行った ほう が いい です か？',
    'けんた',
  ],
  { from: 'けんた', to: '田中 先生' },
);

const ONAKA = dialogue(
  'ja.stim.a2-u7-onaka',
  'Yui ve a su amiga Sakura en la escuela y la nota cansada.',
  [
    ['ゆい', 'さくら さん、 げんき が ない です ね。 だいじょうぶ です か？'],
    ['さくら', 'おなか が いたい です。 きのう の よる、 ラーメン を 食べました。'],
    [
      'ゆい',
      'きょう は コーヒー を 飲まない ほう が いい です よ。 あたたかい おちゃ を 飲んで ください。',
    ],
    ['さくら', 'そう します。 ありがとう。'],
    ['ゆい', 'むり を しないで ください ね。 おだいじに。'],
  ],
);

export const JA_A2_U07: JaUnitDef = {
  names: ['山田', '田中', '先生', 'マリア', 'けんた', 'さくら', 'ゆい'],
  support: ['38ど', 'おふろ', 'いちにち'],
  readings: {
    山田: 'Yamada',
    田中: 'Tanaka',
    '38ど': 'sanjūhachido',
    '3かい': 'sankai',
  },
  unit: {
    position: 7,
    title: 'Salud',
    titleEn: 'どうしましたか',
    description:
      'Las partes del cuerpo y qué te duele (あたま が いたい), el resfrío, la fiebre y la tos, la consulta con el médico, los consejos con た ほう が いい です y ないで ください.',
    emoji: '🤒',
    objective:
      'Puedes decir qué te duele y qué tienes, entender al médico, dar y recibir consejos de salud (やすんだ ほう が いい です) y pedir que alguien no haga algo (むり を しないで ください).',
    grammar: {
      title: '〜が いたい · た ほう が いい です · ないで ください',
      explanation:
        'Para decir qué te duele se usa la parte del cuerpo con が y el adjetivo いたい: あたま が いたい です (me duele la cabeza). No hace falta decir «me»: se entiende que es quien habla. Para dar un consejo se usa la forma た del verbo + ほう が いい です: やすんだ ほう が いい です (es mejor que descanses); para aconsejar no hacer algo, la forma ない: 飲まない ほう が いい です. Para pedir que alguien no haga algo, la forma ない + で ください, todo junto en la forma ないで: 飲まないで ください. El médico pregunta どう しました か (¿qué le pasó?) y al despedirse se dice おだいじに (que te mejores).',
      examples: [
        { target: 'あたま が いたい です。', base: 'Me duele la cabeza.' },
        {
          target: 'くすり を 飲んだ ほう が いい です よ。',
          base: 'Es mejor que tomes el remedio.',
        },
        { target: 'むり を しないで ください。', base: 'No te exijas demasiado.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U7). Revisar: 「せき が あります」 (en la consulta también se dice 「せき が でます」, pero でます es de U12), 「げんき が ない です ね」 para «te veo sin energía», 「38ど あります」 para la fiebre, 「いしゃ に 行きます」 (también 「びょういん に 行きます」), el saludo por mensaje de un alumno a su profesora y 「おなか」 traducido como «estómago» (también «panza»). 風邪 を ひきます usa el mismo verbo ひきます de U3 (tocar un instrumento). Sin revisión nativa.',
    },
    words: [
      w(
        'ja-byouki',
        'びょうき',
        'byōki',
        'enfermedad',
        'ちち は びょうき です。',
        'Mi papá está enfermo.',
        ['health'],
        { acceptedTranslations: ['enfermo', 'enferma'] },
      ),
      w(
        'ja-kaze-resfrio',
        '風邪',
        'kaze',
        'resfrío',
        '風邪 を ひきました。',
        'Me resfrié.',
        ['health'],
        { acceptedTexts: ['かぜ'], acceptedTranslations: ['resfriado', 'catarro'], emoji: '🤧' },
      ),
      w(
        'ja-kusuri',
        'くすり',
        'kusuri',
        'remedio',
        'この くすり を 飲んで ください。',
        'Toma este remedio.',
        ['health'],
        { acceptedTranslations: ['medicamento', 'medicina'], emoji: '💊' },
      ),
      w('ja-netsu', 'ねつ', 'netsu', 'fiebre', 'ねつ が あります。', 'Tengo fiebre.', ['health'], {
        emoji: '🤒',
      }),
      w(
        'ja-itai',
        'いたい',
        'itai',
        'que duele',
        'あたま が いたい です。',
        'Me duele la cabeza.',
        ['health', 'i-adjective'],
        { acceptedTranslations: ['doloroso', 'duele', 'me duele'] },
      ),
      w(
        'ja-onaka',
        'おなか',
        'onaka',
        'estómago',
        'おなか が いたい です。',
        'Me duele el estómago.',
        ['body'],
        { acceptedTranslations: ['panza', 'barriga', 'vientre'] },
      ),
      w('ja-nodo', 'のど', 'nodo', 'garganta', 'のど が いたい です。', 'Me duele la garganta.', [
        'body',
      ]),
      w('ja-ha', '歯', 'ha', 'diente', '歯 が いたい です。', 'Me duele un diente.', ['body'], {
        acceptedTexts: ['は'],
        acceptedTranslations: ['dientes', 'muela'],
        emoji: '🦷',
      }),
      w(
        'ja-karada',
        'からだ',
        'karada',
        'cuerpo',
        'やさい は からだ に いい です。',
        'Las verduras son buenas para el cuerpo.',
        ['body'],
      ),
      w(
        'ja-genki',
        'げんき',
        'genki',
        'sano, con energía',
        'おかあさん は げんき です か？',
        '¿Tu mamá está bien?',
        ['health', 'na-adjective'],
        { acceptedTranslations: ['con energía', 'sano', 'bien de salud'] },
      ),
      w(
        'ja-daijoubu',
        'だいじょうぶ',
        'daijōbu',
        'bien, sin problema',
        'だいじょうぶ です か？',
        '¿Estás bien?',
        ['health', 'na-adjective'],
        { acceptedTranslations: ['está bien', 'no pasa nada', 'sin problema'] },
      ),
      w(
        'ja-isha',
        'いしゃ',
        'isha',
        'médico',
        'あね は いしゃ です。',
        'Mi hermana mayor es médica.',
        ['health', 'jobs'],
        {
          acceptedTranslations: ['médica', 'doctor', 'doctora'],
          emoji: '🧑‍⚕️',
        },
      ),
      w(
        'ja-yasumimasu',
        'やすみます',
        'yasumimasu',
        'descansar; faltar',
        'きょう は しごと を やすみます。',
        'Hoy falto al trabajo.',
        ['health', 'verb-godan'],
        { acceptedTranslations: ['descansar', 'faltar'] },
      ),
      w(
        'ja-odaijini',
        'おだいじに',
        'odaijini',
        'que te mejores',
        '風邪 です か？ おだいじに。',
        '¿Tienes un resfrío? Que te mejores.',
        ['health', 'expression'],
        { acceptedTranslations: ['cuídate', 'que se mejore', 'mejórate'] },
      ),
      w('ja-seki', 'せき', 'seki', 'tos', 'せき も あります。', 'También tengo tos.', ['health']),
      w(
        'ja-muri',
        'むり',
        'muri',
        'imposible, demasiado',
        'むり を しないで ください。',
        'No te exijas demasiado.',
        ['health', 'na-adjective'],
        { acceptedTranslations: ['imposible', 'exigirse demasiado'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'あたま が いたい',
        objective: 'Nombrar partes del cuerpo y decir qué te duele con 〜が いたい です.',
        intro: {
          explanation:
            'Para decir qué te duele, la parte del cuerpo va con が y después el adjetivo いたい (que duele): おなか が いたい です (me duele el estómago). En japonés no se dice «me»: se entiende que habla quien siente el dolor. Para preguntar: どこ が いたい です か (¿dónde te duele?). Ya conoces あたま, て y あし; ahora suman おなか (estómago), のど (garganta), 歯 (diente) y からだ (cuerpo). いたい es un adjetivo -i: se niega como たかい, いたくない です.',
          examples: [
            { target: 'のど が いたい です。', base: 'Me duele la garganta.' },
            { target: 'どこ が いたい です か？', base: '¿Dónde te duele?' },
          ],
        },
        takeaways: [
          'Puedes decir qué te duele: あたま が いたい です, おなか が いたい です.',
          'Puedes preguntar どこ が いたい です か y nombrar のど, 歯, おなか y からだ.',
        ],
        exercises: [
          ex.translationChoice(
            'いたい',
            'que duele',
            ['cansado', 'pesado', 'caliente'],
            ['ja-itai'],
            {
              id: 'ja.ex.7adp9j32tzetrq',
            },
          ),
          ex.matchPairs(
            [
              ['おなか', 'estómago'],
              ['のど', 'garganta'],
              ['歯', 'diente'],
              ['からだ', 'cuerpo'],
            ],
            ['ja-onaka', 'ja-nodo', 'ja-ha', 'ja-karada'],
            { id: 'ja.ex.65f9vrc9w7vf9b' },
          ),
          ex.imageChoice('🦷', '歯', ['のど', 'おなか', 'あたま'], ['ja-ha'], { id: 'ja.ex.eulcnwmejnij8a' }),
          ex.listenChoice(
            'おなか が いたい です。',
            ['のど が いたい です。', 'あたま が いたい です。', '歯 が いたい です。'],
            ['ja-onaka', 'ja-itai'],
            { id: 'ja.ex.enc3gave7n1gzh' },
          ),
          ex.fillBlank(
            'のど ___ いたい です。',
            'Me duele la garganta.',
            'が',
            ['を', 'で', 'へ'],
            ['ja-nodo', 'ja-itai'],
            {
              id: 'ja.ex.aw0jz2lgovl4qp',
              explanation:
                'Lo que duele es el sujeto y va con が: のど が いたい です. No se dice «me»: se entiende.',
            },
          ),
          ex.orderWords(
            '歯 が とても いたい です',
            'Me duele mucho un diente.',
            ['ja-ha', 'ja-itai'],
            {
              id: 'ja.ex.3trxp618nrbzad',
            },
          ),
          ex.fillBlank(
            'スポーツ は ___ に いい です。',
            'El deporte es bueno para el cuerpo.',
            'からだ',
            ['歯', 'め', 'かみ'],
            ['ja-karada'],
            {
              id: 'ja.ex.rtl6uwht6kawkl',
              explanation: 'からだ に いい = bueno para el cuerpo (para la salud).',
            },
          ),
          ex.listenChoice(
            'どこ が いたい です か？',
            ['どこ が いい です か？', 'だれ が いたい です か？', 'どこ に います か？'],
            ['ja-itai'],
            { id: 'ja.ex.arm7v3q2130amg' },
          ),
          ex.translateWrite(
            'Me duele el estómago.',
            'おなか が いたい です。',
            ['ja-onaka', 'ja-itai'],
            {
              id: 'ja.ex.vnxuregm0lz28j',
              acceptedAnswers: ['おなか が いたい。'],
            },
          ),
          ex.shortAnswer(
            'どこ が いたい です か？',
            '¿Dónde te duele? (Responde: la garganta.)',
            'のど が いたい です。',
            ['のど が いたい。', 'のど です。'],
            ['ja-nodo', 'ja-itai'],
            { id: 'ja.ex.edqieqnb4gb9k3' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '風邪 を ひきました',
        objective: 'Decir que estás enfermo, resfriado, con fiebre o con tos.',
        intro: {
          explanation:
            '風邪 (かぜ) es el resfrío; se escribe con kanji para no confundirlo con かぜ (viento). «Me resfrié» se dice 風邪 を ひきました, con el mismo verbo ひきます de ギター を ひきます. La fiebre y la tos «hay», como una cosa: ねつ が あります, せき が あります. びょうき es la enfermedad (ちち は びょうき です: mi papá está enfermo) y げんき, estar sano y con energía: げんき です か (¿cómo estás?, ¿estás bien?).',
          examples: [
            { target: '風邪 を ひきました。', base: 'Me resfrié.' },
            { target: 'ねつ と せき が あります。', base: 'Tengo fiebre y tos.' },
          ],
        },
        takeaways: [
          'Puedes decir 風邪 を ひきました, ねつ が あります y せき が あります.',
          'Puedes preguntar げんき です か y decir que alguien está びょうき.',
        ],
        exercises: [
          ex.translationChoice(
            '風邪',
            'resfrío',
            ['viento', 'fiebre', 'tos'],
            ['ja-kaze-resfrio'],
            {
              id: 'ja.ex.u1jl5n4gul5zp0',
              explanation:
                '風邪 (かぜ) es el resfrío; かぜ sin kanji, de la unidad del clima, es el viento.',
            },
          ),
          ex.translationChoice('ねつ', 'fiebre', ['tos', 'resfrío', 'enfermedad'], ['ja-netsu'], {
            id: 'ja.ex.zc49cn252l4hlu',
          }),
          ex.matchPairs(
            [
              ['せき', 'tos'],
              ['びょうき', 'enfermedad'],
              ['げんき', 'con energía'],
              ['ねつ', 'fiebre'],
            ],
            ['ja-seki', 'ja-byouki', 'ja-genki', 'ja-netsu'],
            { id: 'ja.ex.m71r4jyxxfu51d' },
          ),
          ex.imageChoice('🤧', '風邪', ['歯', 'からだ', 'のど'], ['ja-kaze-resfrio'], {
            id: 'ja.ex.at9gn3p92p3gwi',
          }),
          ex.listenChoice(
            '風邪 を ひきました。',
            ['ギター を ひきました。', '風邪 です か？', 'ねつ が あります。'],
            ['ja-kaze-resfrio'],
            { id: 'ja.ex.ix5hsxvtbypzhe' },
          ),
          ex.fillBlank(
            'ねつ が ___。',
            'Tengo fiebre.',
            'あります',
            ['います', 'します', 'です'],
            ['ja-netsu'],
            {
              id: 'ja.ex.ihf2doyzmjs8o2',
              explanation:
                'La fiebre «hay», como una cosa: ねつ が あります (con あります, no います).',
            },
          ),
          ex.listenChoice(
            'せき も あります。',
            ['ねつ も あります。', 'せき は ありません。', '歯 も いたい です。'],
            ['ja-seki'],
            { id: 'ja.ex.pkodqv6ubkai26' },
          ),
          ex.orderWords('ちち は びょうき です', 'Mi papá está enfermo.', ['ja-byouki'], {
            id: 'ja.ex.0h17199emqhqoc',
          }),
          ex.translateWrite(
            'Tengo fiebre y tos.',
            'ねつ と せき が あります。',
            ['ja-netsu', 'ja-seki'],
            {
              id: 'ja.ex.8355c571l8g6m0',
              acceptedAnswers: ['せき と ねつ が あります。'],
            },
          ),
          ex.shortAnswer(
            'げんき です か？',
            '¿Estás bien? (Responde: sí, estoy bien.)',
            'はい、 げんき です。',
            ['はい、 げんき です よ。', 'げんき です。'],
            ['ja-genki'],
            { id: 'ja.ex.1l0395srfiga4v' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'どう しました か',
        objective: 'Entender al médico, hablar de remedios y despedirse con おだいじに.',
        intro: {
          explanation:
            'En la consulta, el médico (いしゃ) pregunta どう しました か (¿qué le pasó?). Al médico se le dice 先生, como a los profesores: 山田 先生. Los remedios (くすり) «se beben» en japonés, también las pastillas: くすり を 飲みます. だいじょうぶ significa «bien, sin problema»: だいじょうぶ です か (¿estás bien?). Al despedirte de alguien enfermo se dice おだいじに (que te mejores).',
          examples: [
            { target: 'どう しました か？', base: '¿Qué le pasó?' },
            { target: 'この くすり を 飲んで ください。', base: 'Tome este remedio.' },
          ],
        },
        takeaways: [
          'Puedes entender どう しました か y explicarle al médico qué tienes.',
          'Puedes decir くすり を 飲みます, preguntar だいじょうぶ です か y despedirte con おだいじに.',
        ],
        exercises: [
          ex.translationChoice(
            'いしゃ',
            'médico',
            ['remedio', 'enfermedad', 'hospital'],
            ['ja-isha'],
            {
              id: 'ja.ex.t7nriv9a6o33lh',
            },
          ),
          ex.imageChoice('💊', 'くすり', ['いしゃ', 'ねつ', 'せき'], ['ja-kusuri'], {
            id: 'ja.ex.wiur47nbklp11u',
          }),
          ex.matchPairs(
            [
              ['だいじょうぶ', 'sin problema'],
              ['おだいじに', 'que te mejores'],
              ['いしゃ', 'médico'],
              ['くすり', 'remedio'],
            ],
            ['ja-daijoubu', 'ja-odaijini', 'ja-isha', 'ja-kusuri'],
            { id: 'ja.ex.eeth8um9ck11q7' },
          ),
          ex.listenChoice(
            'だいじょうぶ です か？',
            ['どう しました か？', 'げんき です か？', 'びょうき です か？'],
            ['ja-daijoubu'],
            { id: 'ja.ex.wbd7g9abk6o1gx' },
          ),
          ex.fillBlank(
            'この くすり を あさ と よる に ___ ください。',
            'Tome este remedio en la mañana y en la noche.',
            '飲んで',
            ['食べて', '見て', 'して'],
            ['ja-kusuri'],
            {
              id: 'ja.ex.71dz34ttljbiw3',
              explanation:
                'Los remedios se «beben» en japonés: くすり を 飲みます, también las pastillas.',
            },
          ),
          question(
            'ja.ex.r31m5pbxjnfk5u',
            SHINSATSU,
            '¿Qué le duele a María?',
            'La garganta.',
            ['La cabeza.', 'El estómago.', 'Un diente.'],
            ['ja-nodo', 'ja-itai', 'ja-isha'],
            'María dice 「のど が いたい です」 (me duele la garganta) y que también tiene tos.',
          ),
          question(
            'ja.ex.5cmumubag0qqhh',
            SHINSATSU,
            '¿Puede ir a trabajar mañana?',
            'Sí, pero hoy tiene que acostarse temprano.',
            [
              'No, tiene que descansar toda la semana.',
              'Sí, pero no puede tomar el remedio.',
              'No, tiene que volver al consultorio.',
            ],
            ['ja-daijoubu', 'ja-kusuri', 'ja-odaijini'],
            'El médico dice 「はい、 だいじょうぶ です」 y 「きょう は はやく ねて ください」 (hoy acuéstese temprano).',
          ),
          ex.orderWords('きのう いしゃ に 行きました', 'Ayer fui al médico.', ['ja-isha'], {
            id: 'ja.ex.gan7vr5e4kaxow',
          }),
          ex.translateWrite(
            '¿Estás bien? Que te mejores.',
            'だいじょうぶ です か？ おだいじに。',
            ['ja-daijoubu', 'ja-odaijini'],
            { id: 'ja.ex.ue7o4bk4a24btr', acceptedAnswers: ['だいじょうぶ？ おだいじに。'] },
          ),
          ex.shortAnswer(
            'くすり を 飲みました か？',
            '¿Tomaste el remedio? (Responde: sí, lo tomé.)',
            'はい、 飲みました。',
            ['はい、 くすり を 飲みました。'],
            ['ja-kusuri'],
            { id: 'ja.ex.ccb9gonalhztls' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'やすんだ ほう が いい です',
        objective: 'Dar consejos con la forma た + ほう が いい です y avisar que faltas.',
        intro: {
          explanation:
            'Para aconsejar se usa la forma た del verbo (la del pasado plano) + ほう が いい です: やすんだ ほう が いい です (es mejor que descanses), いしゃ に 行った ほう が いい です (es mejor que vayas al médico). Aunque la forma parece pasada, el consejo es para ahora. Con よ al final suena más amable y convencido. やすみます es descansar y también faltar: がっこう を やすみます (falto a la escuela), con を.',
          examples: [
            { target: 'やすんだ ほう が いい です よ。', base: 'Es mejor que descanses.' },
            { target: 'きょう は しごと を やすみます。', base: 'Hoy falto al trabajo.' },
          ],
        },
        takeaways: [
          'Puedes aconsejar con la forma た + ほう が いい です: 飲んだ ほう が いい です.',
          'Puedes avisar que faltas: がっこう を やすみます.',
        ],
        exercises: [
          ex.translationChoice(
            'やすみます',
            'descansar; faltar',
            ['trabajar', 'dormir', 'volver'],
            ['ja-yasumimasu'],
            { id: 'ja.ex.kme5a69yvgvs5p' },
          ),
          ex.listenChoice(
            'しごと を やすんだ ほう が いい です よ。',
            [
              'しごと を やすみました。',
              'しごと に 行った ほう が いい です よ。',
              'しごと を やすみません。',
            ],
            ['ja-yasumimasu', 'ja-hou'],
            { id: 'ja.ex.k8petdrs73swjr' },
          ),
          ex.fillBlank(
            'くすり を ___ ほう が いい です よ。',
            'Es mejor que tomes el remedio.',
            '飲んだ',
            ['飲みます', '飲んで', '飲みました'],
            ['ja-kusuri', 'ja-hou'],
            {
              id: 'ja.ex.igr65un29gtvo9',
              explanation: 'El consejo se arma con la forma た: 飲んだ ほう が いい です.',
            },
          ),
          question(
            'ja.ex.9zt4jgdbr48386',
            YASUMI,
            '¿Por qué Kenta no va a la escuela hoy?',
            'Porque se resfrió y tiene fiebre.',
            [
              'Porque le duele un diente.',
              'Porque tiene que ir al hospital con su mamá.',
              'Porque se levantó tarde.',
            ],
            ['ja-kaze-resfrio', 'ja-netsu', 'ja-yasumimasu'],
            'Kenta escribe 「風邪 を ひきました」 y 「ねつ が 38ど あって」: se resfrió y tiene 38 de fiebre.',
          ),
          question(
            'ja.ex.7btq7p8rhkrhcl',
            YASUMI,
            '¿Qué le pregunta Kenta a la profesora?',
            'Si es mejor ir al médico.',
            [
              'Si puede ir a la escuela mañana.',
              'Dónde hay un hospital.',
              'Qué remedio tiene que tomar.',
            ],
            ['ja-isha', 'ja-hou'],
            'Kenta pregunta 「いしゃ に 行った ほう が いい です か？」 (¿es mejor que vaya al médico?).',
          ),
          ex.fillBlank(
            'きょう は ゆっくり ___ ほう が いい です。',
            'Hoy es mejor que descanses tranquilo.',
            'やすんだ',
            ['やすんで', 'やすみます', 'やすみません'],
            ['ja-yasumimasu', 'ja-hou'],
            {
              id: 'ja.ex.pgcph3kupolui8',
              explanation:
                'やすみます → やすんだ (forma た) + ほう が いい です = es mejor que descanses.',
            },
          ),
          ex.orderWords(
            'はやく ねた ほう が いい です よ',
            'Es mejor que te acuestes temprano.',
            ['ja-nemasu', 'ja-hou'],
            {
              id: 'ja.ex.wlmjcfpvmdfxj3',
            },
          ),
          ex.listenChoice(
            '風邪 です か？ 水 を よく 飲んだ ほう が いい です よ。',
            [
              '風邪 です か？ 水 を よく 飲みました よ。',
              '風邪 です か？ おちゃ を よく 飲んだ ほう が いい です よ。',
              'ねつ です か？ 水 を よく 飲んだ ほう が いい です よ。',
            ],
            ['ja-kaze-resfrio', 'ja-hou'],
            { id: 'ja.ex.3n5hpmkyd06udb' },
          ),
          ex.translateWrite(
            'Es mejor que descanses.',
            'やすんだ ほう が いい です。',
            ['ja-yasumimasu', 'ja-hou'],
            {
              id: 'ja.ex.bn992mj3uvktdp',
              acceptedAnswers: ['やすんだ ほう が いい です よ。'],
            },
          ),
          ex.translateWrite(
            'Es mejor que vayas al médico.',
            'いしゃ に 行った ほう が いい です。',
            ['ja-isha', 'ja-hou'],
            {
              id: 'ja.ex.a2zuszssfukyg9',
              acceptedAnswers: [
                'いしゃ に 行った ほう が いい です よ。',
                'いしゃ へ 行った ほう が いい です。',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'むり を しないで ください',
        objective:
          'Pedir que no se haga algo con ないで ください y aconsejar con ない ほう が いい.',
        intro: {
          explanation:
            'Para pedir que alguien no haga algo se usa la forma ない + で ください, que se escribe junta: 飲まないで ください (no tomes), すわないで ください (no fumes). Para aconsejar no hacer algo, la forma ない + ほう が いい です: コーヒー を 飲まない ほう が いい です (es mejor que no tomes café). むり es «demasiado, imposible»: むり を しないで ください es «no te exijas demasiado», algo que se le dice a alguien enfermo o cansado.',
          examples: [
            { target: 'むり を しないで ください。', base: 'No te exijas demasiado.' },
            {
              target: 'おふろ に はいらない ほう が いい です。',
              base: 'Es mejor que no te bañes.',
            },
          ],
        },
        takeaways: [
          'Puedes pedir que no se haga algo: たばこ を すわないで ください.',
          'Puedes aconsejar no hacer algo con ない ほう が いい です y decir むり を しないで ください.',
        ],
        exercises: [
          ex.translationChoice(
            'むり',
            'imposible, demasiado',
            ['enfermo', 'despacio', 'tranquilo'],
            ['ja-muri'],
            {
              id: 'ja.ex.ajvd0f8kj1yd1r',
            },
          ),
          ex.listenChoice(
            'むり を しないで ください。',
            ['むり を して ください。', 'むり です。', 'しごと を しないで ください。'],
            ['ja-muri'],
            { id: 'ja.ex.p4browq2jaj0iw' },
          ),
          ex.fillBlank(
            'たばこ を ___ ください。',
            'No fumes, por favor.',
            'すわないで',
            ['すって', 'すいます', 'すわない'],
            ['ja-suimasu'],
            {
              id: 'ja.ex.0dh5q6zakaeiw4',
              explanation:
                'Para pedir que no se haga algo: forma ない + で ください → すわないで ください.',
            },
          ),
          ex.fillBlank(
            'コーヒー は 飲まない ___ が いい です よ。',
            'Es mejor que no tomes café.',
            'ほう',
            ['より', 'まで', 'から'],
            ['ja-hou'],
            {
              id: 'ja.ex.uoz0sw948hrpub',
              explanation:
                'Consejo negativo: forma ない + ほう が いい です (飲まない ほう が いい).',
            },
          ),
          question(
            'ja.ex.ojf2m4v2inswz8',
            ONAKA,
            '¿Qué le pasa a Sakura?',
            'Le duele el estómago.',
            ['Le duele la cabeza.', 'Tiene fiebre.', 'Tiene tos.'],
            ['ja-onaka', 'ja-itai', 'ja-genki'],
            'Sakura dice 「おなか が いたい です」: le duele el estómago y anoche comió ramen.',
          ),
          question(
            'ja.ex.zoz5gqjt4kokw8',
            ONAKA,
            '¿Qué le aconseja Yui?',
            'No tomar café y tomar té caliente.',
            ['Ir al médico hoy.', 'Comer ramen otra vez.', 'Faltar a la escuela.'],
            ['ja-muri', 'ja-odaijini', 'ja-hou'],
            'Yui dice 「コーヒー を 飲まない ほう が いい です よ」 y 「あたたかい おちゃ を 飲んで ください」.',
          ),
          ex.orderWords(
            'きょう は おふろ に はいらない ほう が いい です',
            'Hoy es mejor que no te bañes.',
            ['ja-hou', 'ja-hairimasu'],
            { id: 'ja.ex.hw79txxtagzoa6' },
          ),
          ex.listenChoice(
            'くすり は いちにち 3かい 飲んで ください。',
            [
              'くすり は いちにち 3かい 飲まないで ください。',
              'くすり は あさ 飲んで ください。',
              'くすり を 飲んだ ほう が いい です。',
            ],
            ['ja-kusuri'],
            { id: 'ja.ex.nihzbh54acffb4' },
          ),
          ex.translateWrite(
            'No te exijas demasiado. Que te mejores.',
            'むり を しないで ください。 おだいじに。',
            ['ja-muri', 'ja-odaijini'],
            { id: 'ja.ex.xocbxodh0vwe5j', acceptedAnswers: ['むり を しないで ください ね。 おだいじに。'] },
          ),
          ex.shortAnswer(
            'どう しました か？',
            '¿Qué te pasó? (Responde: me duele la cabeza.)',
            'あたま が いたい です。',
            ['あたま が いたい。'],
            ['ja-itai'],
            { id: 'ja.ex.0u4gcn2e4lsau8' },
          ),
        ],
      },
    ],
  },
};
