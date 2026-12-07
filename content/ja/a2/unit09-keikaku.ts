import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A2 U9 «Planes y deseos» (docs/JA_A1_A2.md): querer hacer algo con 〜たい です (行きたい,
 * ならいたい), querer una cosa con 〜が ほしい です, la intención con la forma de diccionario + つもり
 * です (やめる つもり, 行かない つもり), lo programado con 〜の よてい / forma de diccionario + よてい
 * です, y opinar con 〜と おもいます. Palabras de tiempo hacia adelante: らいしゅう, らいねん, こんど,
 * いつか, なつやすみ. Cultura: つもり es una decisión personal; よてい, algo ya fijado o agendado.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const NATSUYASUMI = dialogue(
  'ja.stim.a2-u9-natsuyasumi',
  'Sakura y su compañero Luis hablan en la universidad antes del verano.',
  [
    ['さくら', 'ルイス さん、 なつやすみ の よてい は？'],
    ['ルイス', 'メキシコ に かえる よてい です。 かぞく に あいます。'],
    ['さくら', 'いい です ね。'],
    ['ルイス', 'さくら さん は？'],
    ['さくら', 'わたし は らいねん、 メキシコ に りゅうがく する つもり です。'],
    ['さくら', 'その まえ に、 なつやすみ に スペイン語 の しけん を うけます。'],
    ['ルイス', 'そう です か！ がんばって ください！'],
  ],
);

const GITAA = dialogue('ja.stim.a2-u9-gitaa', 'María y Kenta conversan en un café.', [
  ['マリア', 'けんた さん、 いま いちばん ほしい の は なん です か？'],
  ['けんた', 'あたらしい ギター が ほしい です。 いま の ギター は とても ふるい です。'],
  ['マリア', 'ギター を ならって います か？'],
  ['けんた', 'いいえ。 でも、 らいしゅう から ならう つもり です。'],
  ['マリア', 'いい と おもいます！ こんど、 ひいて ください ね。'],
]);

const SOFIA = reading(
  'ja.stim.a2-u9-sofia',
  'post',
  'Sofía, una chica argentina, escribe sus planes en un foro para estudiantes de japonés.',
  [
    'わたし は いま 日本語 を ならって います。',
    'らいねん、 日本語 の しけん を うける つもり です。',
    'それから、 いつか 日本 に りゅうがく したい です。',
    'でも、 おかね が あまり ありません。',
    'こんど の なつやすみ は アルゼンチン に かえらない つもり です。',
    'まいにち はたらきます！',
  ],
  { title: 'らいねん の よてい', from: 'ソフィア' },
);

export const JA_A2_U09: JaUnitDef = {
  names: ['さくら', 'ルイス', 'マリア', 'けんた', 'ソフィア'],
  support: ['がんばって', 'おかね'],
  readings: {},
  unit: {
    position: 9,
    title: 'Planes y deseos',
    titleEn: 'なつやすみに なにを しますか',
    description:
      'Lo que quieres hacer (〜たい です) y tener (〜が ほしい です), lo que piensas hacer (〜つもり です), lo que está programado (〜よてい です) y lo que crees (〜と おもいます). La semana y el año que viene, la próxima vez y algún día.',
    emoji: '🗓️',
    objective:
      'Puedes contar tus planes para las vacaciones y el año que viene, decir qué quieres hacer y qué quieres tener, distinguir una intención (つもり) de algo programado (よてい) y dar una opinión simple con と おもいます.',
    grammar: {
      title: '〜たい · 〜が ほしい · つもり · よてい · と おもいます',
      explanation:
        'Para decir que quieres hacer algo, el verbo pierde ます y toma たい です: 行きます → 行きたい です. Para querer una cosa se usa が ほしい です: くるま が ほしい です. La intención se dice con la forma de diccionario + つもり です (うける つもり です: pienso rendirlo), y con la forma ない si no piensas hacerlo (かえらない つもり です). Lo que ya está programado o agendado va con よてい です: しけん の よてい です, かえる よてい です. つもり es tu decisión; よてい, algo fijado. Para dar tu opinión: forma de diccionario (o adjetivo) + と おもいます: いい と おもいます (creo que está bien).',
      examples: [
        {
          target: 'なつやすみ に 日本 へ 行きたい です。',
          base: 'En las vacaciones de verano quiero ir a Japón.',
        },
        {
          target: 'らいねん 日本語 の しけん を うける つもり です。',
          base: 'El año que viene pienso rendir el examen de japonés.',
        },
        { target: 'あした は しけん の よてい です。', base: 'Mañana tengo programado un examen.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U9). Revisar: la diferencia つもり / よてい en los ejemplos y en la explicación (つもり = intención personal, よてい = programado), 「なつやすみ の よてい は？」 como pregunta, 「その まえ に」, 「いま いちばん ほしい の は なん です か」, 「いい と おもいます」 como opinión cortés, 「りゅうがく したい と おもいます」 traducido «me gustaría estudiar» y ならいます (aprender con alguien) frente a べんきょう します. なに se evita (es apoyo de otras unidades). Sin revisión nativa.',
    },
    words: [
      w(
        'ja-tsumori',
        'つもり',
        'tsumori',
        'intención, plan',
        'らいねん 日本 に 行く つもり です。',
        'El año que viene pienso ir a Japón.',
        ['plans'],
        { acceptedTranslations: ['intención', 'pensar hacer'] },
      ),
      w(
        'ja-yotei',
        'よてい',
        'yotei',
        'plan, agenda',
        'しゅうまつ の よてい は？',
        '¿Qué planes tienes para el fin de semana?',
        ['plans'],
        { acceptedTranslations: ['agenda', 'programa', 'lo programado'] },
      ),
      w(
        'ja-natsuyasumi',
        'なつやすみ',
        'natsuyasumi',
        'vacaciones de verano',
        'なつやすみ に うみ へ 行きたい です。',
        'En las vacaciones de verano quiero ir al mar.',
        ['time', 'plans'],
        { acceptedTranslations: ['las vacaciones de verano', 'vacaciones'], emoji: '🏖️' },
      ),
      w(
        'ja-rainen',
        'らいねん',
        'rainen',
        'el año que viene',
        'らいねん けっこん します。',
        'Me caso el año que viene.',
        ['time'],
        { acceptedTranslations: ['el próximo año', 'año que viene'] },
      ),
      w(
        'ja-raishuu',
        'らいしゅう',
        'raishū',
        'la semana que viene',
        'らいしゅう の どようび に しけん が あります。',
        'El sábado de la semana que viene tengo un examen.',
        ['time'],
        { acceptedTranslations: ['la próxima semana', 'semana que viene'] },
      ),
      w(
        'ja-kondo',
        'こんど',
        'kondo',
        'la próxima vez',
        'こんど いっしょに 行きましょう。',
        'La próxima vez vamos juntos.',
        ['time'],
        { acceptedTranslations: ['próxima vez', 'esta vez'] },
      ),
      w(
        'ja-hoshii',
        'ほしい',
        'hoshii',
        'querer (algo)',
        'あたらしい けいたい が ほしい です。',
        'Quiero un celular nuevo.',
        ['plans', 'i-adjective'],
        { acceptedTranslations: ['querer', 'desear'] },
      ),
      w(
        'ja-omoimasu',
        'おもいます',
        'omoimasu',
        'pensar, creer',
        'あした は あめ が ふる と おもいます。',
        'Creo que mañana va a llover.',
        ['opinion', 'verb-godan'],
        { acceptedTranslations: ['pensar', 'creer'] },
      ),
      w(
        'ja-ryuugaku',
        'りゅうがく',
        'ryūgaku',
        'estudiar en el extranjero',
        '日本 に りゅうがく したい です。',
        'Quiero estudiar en Japón.',
        ['study', 'plans'],
        { acceptedTranslations: ['estudios en el extranjero', 'intercambio'] },
      ),
      w(
        'ja-shiken',
        'しけん',
        'shiken',
        'examen',
        'あした は 日本語 の しけん です。',
        'Mañana es el examen de japonés.',
        ['study'],
        { acceptedTranslations: ['el examen', 'prueba'], emoji: '📝' },
      ),
      w(
        'ja-ukemasu',
        'うけます',
        'ukemasu',
        'rendir (un examen)',
        'らいしゅう しけん を うけます。',
        'La semana que viene rindo un examen.',
        ['study', 'verb-ichidan'],
        { acceptedTranslations: ['rendir', 'presentar (un examen)', 'dar (un examen)'] },
      ),
      w(
        'ja-naraimasu',
        'ならいます',
        'naraimasu',
        'aprender (con alguien)',
        'いもうと は ピアノ を ならって います。',
        'Mi hermana menor aprende piano.',
        ['study', 'verb-godan'],
        { acceptedTranslations: ['aprender', 'tomar clases'] },
      ),
      w(
        'ja-kekkon',
        'けっこん',
        'kekkon',
        'casamiento',
        'あね は らいねん けっこん します。',
        'Mi hermana mayor se casa el año que viene.',
        ['plans', 'family'],
        { acceptedTranslations: ['boda', 'matrimonio', 'casarse'], emoji: '💍' },
      ),
      w(
        'ja-hajimemasu',
        'はじめます',
        'hajimemasu',
        'empezar (algo)',
        '日本語 の べんきょう を はじめました。',
        'Empecé a estudiar japonés.',
        ['plans', 'verb-ichidan'],
        { acceptedTranslations: ['empezar', 'comenzar'] },
      ),
      w(
        'ja-yamemasu',
        'やめます',
        'yamemasu',
        'dejar (de hacer)',
        'ちち は たばこ を やめました。',
        'Mi papá dejó el cigarrillo.',
        ['plans', 'verb-ichidan'],
        { acceptedTranslations: ['dejar', 'renunciar'] },
      ),
      w(
        'ja-itsuka',
        'いつか',
        'itsuka',
        'algún día',
        'いつか 富士山 に のぼりたい です。',
        'Algún día quiero subir el monte Fuji.',
        ['time'],
        { acceptedTranslations: ['alguna vez', 'un día'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '日本 へ 行きたい です',
        objective:
          'Decir lo que quieres hacer con 〜たい です, en las vacaciones, el año que viene o algún día.',
        intro: {
          explanation:
            'Para decir que quieres hacer algo, el verbo pierde ます y toma たい です: 行きます → 行きたい です, ならいます → ならいたい です. たい funciona como un adjetivo -i: 行きたくない です (no quiero ir). Las palabras de tiempo van al principio: なつやすみ に (en las vacaciones de verano), らいねん (el año que viene), いつか (algún día). ならいます es aprender con un profesor o en clases: ピアノ を ならいます.',
          examples: [
            {
              target: 'なつやすみ に うみ へ 行きたい です。',
              base: 'En las vacaciones de verano quiero ir al mar.',
            },
            {
              target: 'いつか ピアノ を ならいたい です。',
              base: 'Algún día quiero aprender piano.',
            },
          ],
        },
        takeaways: [
          'Puedes decir lo que quieres hacer: 行きたい です, ならいたい です.',
          'Puedes ubicar tus deseos en el tiempo con なつやすみ, らいねん e いつか.',
        ],
        exercises: [
          ex.translationChoice(
            'なつやすみ',
            'vacaciones de verano',
            ['fin de semana', 'el año que viene', 'cumpleaños'],
            ['ja-natsuyasumi'],
            { id: 'ja.ex.bjdyex5zmqsu45' },
          ),
          ex.matchPairs(
            [
              ['らいねん', 'el año que viene'],
              ['いつか', 'algún día'],
              ['なつやすみ', 'vacaciones de verano'],
              ['ならいます', 'aprender (con alguien)'],
            ],
            ['ja-rainen', 'ja-itsuka', 'ja-natsuyasumi', 'ja-naraimasu'],
            { id: 'ja.ex.1w4suamv1oglxn' },
          ),
          ex.listenChoice(
            'なつやすみ に うみ へ 行きたい です。',
            [
              'なつやすみ に うみ へ 行きました。',
              'なつやすみ に やま へ 行きたい です。',
              'しゅうまつ に うみ へ 行きたい です。',
            ],
            ['ja-natsuyasumi'],
            { id: 'ja.ex.6z7i0cy1jn6ukh' },
          ),
          ex.fillBlank(
            'いつか 富士山 に ___ です。',
            'Algún día quiero subir el monte Fuji.',
            'のぼりたい',
            ['のぼります', 'のぼって', 'のぼりました'],
            ['ja-itsuka', 'ja-noborimasu'],
            {
              id: 'ja.ex.tas6efnjagjwlb',
              explanation: 'Querer hacer algo: el verbo sin ます + たい です → のぼりたい です.',
            },
          ),
          ex.translationChoice(
            'ならいます',
            'aprender (con alguien)',
            ['enseñar', 'olvidar', 'escribir'],
            ['ja-naraimasu'],
            { id: 'ja.ex.n4i47l9e9e69q2' },
          ),
          ex.fillBlank(
            'らいねん ピアノ を ___ です。',
            'El año que viene quiero aprender piano.',
            'ならいたい',
            ['ならいます', 'ならって', 'ならった'],
            ['ja-rainen', 'ja-naraimasu'],
            {
              id: 'ja.ex.hxtuf9pi0i5zom',
              explanation: 'ならいます → ならい + たい です = quiero aprender.',
            },
          ),
          ex.orderWords(
            'いつか 日本 で はたらきたい です',
            'Algún día quiero trabajar en Japón.',
            ['ja-itsuka'],
            {
              id: 'ja.ex.c7juhgqdq22i02',
            },
          ),
          ex.listenChoice(
            'らいねん 日本語 を ならいたい です。',
            [
              'らいねん 日本語 を ならいました。',
              'らいねん スペイン語 を ならいたい です。',
              'いつか 日本語 を ならいたい です。',
            ],
            ['ja-rainen', 'ja-naraimasu'],
            { id: 'ja.ex.xu6w05cebzslh5' },
          ),
          ex.translateWrite(
            'En las vacaciones de verano quiero ir a Japón.',
            'なつやすみ に 日本 へ 行きたい です。',
            ['ja-natsuyasumi'],
            {
              id: 'ja.ex.kkvnq7oy6kf9kt',
              acceptedAnswers: [
                'なつやすみ に 日本 に 行きたい です。',
                'なつやすみ は 日本 へ 行きたい です。',
                'なつやすみ は 日本 に 行きたい です。',
              ],
            },
          ),
          ex.shortAnswer(
            'いつか どこ へ 行きたい です か？',
            '¿Adónde quieres ir algún día? (Responde: a Japón.)',
            '日本 へ 行きたい です。',
            ['日本 に 行きたい です。', '日本 です。', 'いつか 日本 へ 行きたい です。'],
            ['ja-itsuka'],
            { id: 'ja.ex.nbzabzjh8sxabe' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'やめる つもり です',
        objective:
          'Decir lo que piensas hacer (o no hacer) con la forma de diccionario + つもり です.',
        intro: {
          explanation:
            'つもり es la intención: lo que tú decidiste hacer. Va después de la forma de diccionario: やめます → やめる つもり です (pienso dejarlo), はじめます → はじめる つもり です. Para lo que no piensas hacer se usa la forma ない: 行かない つもり です. らいしゅう es la semana que viene y こんど, la próxima vez: こんど いっしょに 行きましょう.',
          examples: [
            { target: 'たばこ を やめる つもり です。', base: 'Pienso dejar el cigarrillo.' },
            {
              target: 'らいしゅう から ギター を はじめる つもり です。',
              base: 'Pienso empezar guitarra la semana que viene.',
            },
          ],
        },
        takeaways: [
          'Puedes decir lo que piensas hacer: はじめる つもり です, やめる つもり です.',
          'Puedes hablar de la semana que viene (らいしゅう) y de la próxima vez (こんど).',
        ],
        exercises: [
          ex.translationChoice(
            'つもり',
            'intención, plan',
            ['examen', 'algún día', 'casamiento'],
            ['ja-tsumori'],
            {
              id: 'ja.ex.0im6nofwmeuhdw',
            },
          ),
          ex.matchPairs(
            [
              ['らいしゅう', 'la semana que viene'],
              ['こんど', 'la próxima vez'],
              ['やめます', 'dejar (de hacer)'],
              ['はじめます', 'empezar (algo)'],
            ],
            ['ja-raishuu', 'ja-kondo', 'ja-yamemasu', 'ja-hajimemasu'],
            { id: 'ja.ex.intfe6plirfi3b' },
          ),
          ex.listenChoice(
            'たばこ を やめる つもり です。',
            [
              'たばこ を やめました。',
              'たばこ を すう つもり です。',
              'たばこ を やめない つもり です。',
            ],
            ['ja-yamemasu', 'ja-tsumori'],
            { id: 'ja.ex.zfs7j9svvzx5h0' },
          ),
          ex.fillBlank(
            'らいしゅう から ギター を ___ つもり です。',
            'Pienso empezar guitarra la semana que viene.',
            'はじめる',
            ['はじめます', 'はじめて', 'はじめた'],
            ['ja-hajimemasu', 'ja-tsumori', 'ja-raishuu'],
            {
              id: 'ja.ex.wqqmxe8k5de00s',
              explanation:
                'つもり va después de la forma de diccionario: はじめます → はじめる つもり です.',
            },
          ),
          ex.fillBlank(
            '___ いっしょに 行きましょう。',
            'La próxima vez vamos juntos.',
            'こんど',
            ['きのう', 'せんしゅう', 'いつも'],
            ['ja-kondo'],
            {
              id: 'ja.ex.9mpuffks8zq1jz',
              explanation:
                'こんど mira hacia adelante: la próxima vez. きのう y せんしゅう son pasado.',
            },
          ),
          ex.listenChoice(
            'こんど の しゅうまつ に あいましょう。',
            [
              'せんしゅう の しゅうまつ に あいました。',
              'こんど の しゅうまつ は いそがしい です。',
              'らいしゅう の しゅうまつ に あいましょう。',
            ],
            ['ja-kondo'],
            { id: 'ja.ex.7zj51hudvpcxzd' },
          ),
          ex.orderWords(
            'らいしゅう しごと を やめる つもり です',
            'Pienso dejar el trabajo la semana que viene.',
            ['ja-raishuu', 'ja-yamemasu', 'ja-tsumori'],
            { id: 'ja.ex.c5ylotwn6yknau' },
          ),
          ex.translateWrite(
            'Pienso dejar el cigarrillo.',
            'たばこ を やめる つもり です。',
            ['ja-yamemasu', 'ja-tsumori'],
            {
              id: 'ja.ex.1ein06b5vte46q',
            },
          ),
          ex.shortAnswer(
            'らいしゅう も ピアノ を ならいます か？',
            '¿La semana que viene también vas a clases de piano? (Responde: no, pienso dejarlo.)',
            'いいえ、 やめる つもり です。',
            [
              'いいえ、 やめます。',
              'いいえ、 ならわない つもり です。',
              'いいえ、 ピアノ は やめる つもり です。',
            ],
            ['ja-yamemasu', 'ja-tsumori', 'ja-raishuu'],
            { id: 'ja.ex.h4u18pddl93okv' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'しけん の よてい',
        objective: 'Hablar de lo programado con よてい y distinguirlo de つもり.',
        intro: {
          explanation:
            'よてい es lo que está programado o en la agenda: しけん の よてい です (tengo programado un examen), かえる よてい です (está previsto que vuelva). Va después de un sustantivo con の o de la forma de diccionario. つもり es tu decisión personal; よてい suena a algo ya fijado (una fecha, un pasaje, un turno). Para un examen se dice しけん を うけます (rendir). りゅうがく します es ir a estudiar al extranjero y けっこん します, casarse.',
          examples: [
            {
              target: 'あした は しけん の よてい です。',
              base: 'Mañana tengo programado un examen.',
            },
            {
              target: 'らいねん 日本 に りゅうがく する よてい です。',
              base: 'El año que viene está previsto que estudie en Japón.',
            },
          ],
        },
        takeaways: [
          'Puedes hablar de lo programado: しけん の よてい です, かえる よてい です.',
          'Puedes decir しけん を うけます, りゅうがく します y けっこん します.',
        ],
        exercises: [
          ex.translationChoice(
            'しけん',
            'examen',
            ['estudio', 'casamiento', 'viaje'],
            ['ja-shiken'],
            { id: 'ja.ex.zx7q0lvlqcb6m8' },
          ),
          ex.matchPairs(
            [
              ['よてい', 'plan, agenda'],
              ['りゅうがく', 'estudiar en el extranjero'],
              ['けっこん', 'casamiento'],
              ['しけん', 'examen'],
            ],
            ['ja-yotei', 'ja-ryuugaku', 'ja-kekkon', 'ja-shiken'],
            { id: 'ja.ex.81tuipnn03ybaf' },
          ),
          ex.listenChoice(
            'らいしゅう しけん を うけます。',
            [
              'らいしゅう しけん が あります か？',
              'せんしゅう しけん を うけました。',
              'らいねん しけん を うけます。',
            ],
            ['ja-ukemasu', 'ja-shiken'],
            { id: 'ja.ex.fy8b5visl1jfwk' },
          ),
          ex.fillBlank(
            'あね は らいねん けっこん する ___ です。',
            'Está previsto que mi hermana mayor se case el año que viene.',
            'よてい',
            ['しけん', 'いつか', 'こんど'],
            ['ja-yotei', 'ja-kekkon'],
            {
              id: 'ja.ex.0go8eyu27vnjcg',
              explanation:
                'Algo ya fijado (una boda con fecha) va con よてい: けっこん する よてい です.',
            },
          ),
          question(
            'ja.ex.hq6lj4s7523acx',
            NATSUYASUMI,
            '¿Qué va a hacer Luis en las vacaciones de verano?',
            'Volver a México y ver a su familia.',
            ['Rendir un examen de español.', 'Estudiar en Japón.', 'Quedarse a trabajar en Japón.'],
            ['ja-natsuyasumi', 'ja-yotei'],
            'Luis dice 「メキシコ に かえる よてい です。 かぞく に あいます」.',
          ),
          question(
            'ja.ex.v7upq056tyxrls',
            NATSUYASUMI,
            '¿Qué piensa hacer Sakura el año que viene?',
            'Estudiar en México.',
            ['Casarse en México.', 'Volver a Japón.', 'Empezar a trabajar.'],
            ['ja-ryuugaku', 'ja-tsumori', 'ja-rainen', 'ja-shiken', 'ja-ukemasu'],
            'Sakura dice 「らいねん、 メキシコ に りゅうがく する つもり です」; antes, en el verano, rinde un examen de español.',
          ),
          ex.fillBlank(
            '日本語 の しけん ___ うけます。',
            'Rindo el examen de japonés.',
            'を',
            ['が', 'に', 'で'],
            ['ja-ukemasu', 'ja-shiken'],
            {
              id: 'ja.ex.kucooe04n7gqyy',
              explanation: 'El examen es el objeto de うけます: しけん を うけます.',
            },
          ),
          ex.orderWords(
            'らいねん 日本 に りゅうがく する よてい です',
            'El año que viene está previsto que estudie en Japón.',
            ['ja-ryuugaku', 'ja-yotei', 'ja-rainen'],
            { id: 'ja.ex.h6txl8vz6oscd6' },
          ),
          ex.translateWrite(
            'Mañana tengo un examen.',
            'あした しけん が あります。',
            ['ja-shiken'],
            {
              id: 'ja.ex.6q5lw8klx40okp',
              acceptedAnswers: [
                'あした は しけん が あります。',
                'あした は しけん です。',
                'あした は しけん の よてい です。',
              ],
            },
          ),
          ex.shortAnswer(
            'しゅうまつ の よてい は？',
            '¿Qué planes tienes para el fin de semana? (Responde: rindo un examen.)',
            'しけん を うけます。',
            ['しけん を うける よてい です。', 'しけん です。', 'しけん が あります。'],
            ['ja-yotei', 'ja-shiken', 'ja-ukemasu'],
            { id: 'ja.ex.sobs6pe17zoyqt' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'あたらしい ギター が ほしい',
        objective: 'Decir qué cosa quieres con 〜が ほしい です y opinar con 〜と おもいます.',
        intro: {
          explanation:
            'Para querer una cosa se usa ほしい con が: あたらしい ギター が ほしい です (quiero una guitarra nueva). Para querer hacer algo, en cambio, se usa たい: ギター を ならいたい です. ほしい es un adjetivo -i: ほしくない です (no lo quiero). Para dar tu opinión, pon la forma de diccionario o el adjetivo + と おもいます: いい と おもいます (creo que está bien), あめ が ふる と おもいます (creo que va a llover).',
          examples: [
            { target: 'あたらしい くるま が ほしい です。', base: 'Quiero un auto nuevo.' },
            {
              target: 'この えいが は おもしろい と おもいます。',
              base: 'Creo que esta película es interesante.',
            },
          ],
        },
        takeaways: [
          'Puedes decir qué cosa quieres con が ほしい です, y qué quieres hacer con たい です.',
          'Puedes dar una opinión simple con と おもいます.',
        ],
        exercises: [
          ex.translationChoice(
            'ほしい',
            'querer (algo)',
            ['gustar', 'pensar, creer', 'necesitar'],
            ['ja-hoshii'],
            {
              id: 'ja.ex.fomav7suy849yl',
            },
          ),
          ex.listenChoice(
            'あたらしい くるま が ほしい です。',
            [
              'あたらしい くるま を かいました。',
              'あたらしい くるま が すき です。',
              'ふるい くるま が ほしい です。',
            ],
            ['ja-hoshii'],
            { id: 'ja.ex.5rm1bvgo5nrcmz' },
          ),
          ex.fillBlank(
            'あたらしい けいたい ___ ほしい です。',
            'Quiero un celular nuevo.',
            'が',
            ['を', 'に', 'で'],
            ['ja-hoshii'],
            {
              id: 'ja.ex.e1pkdtcn301sgi',
              explanation: 'Con ほしい, la cosa que quieres va con が: けいたい が ほしい です.',
            },
          ),
          ex.fillBlank(
            '日本語 を ___ です。',
            'Quiero aprender japonés.',
            'ならいたい',
            ['ほしい', 'ならう', 'ならって'],
            ['ja-hoshii', 'ja-naraimasu'],
            {
              id: 'ja.ex.5m0kgmtjq7ibl7',
              explanation: 'Para una acción se usa たい (ならいたい); ほしい es para cosas.',
            },
          ),
          question(
            'ja.ex.jrjvh4mr2mn3uh',
            GITAA,
            '¿Qué quiere tener Kenta?',
            'Una guitarra nueva.',
            ['Un piano nuevo.', 'Un celular nuevo.', 'Clases de canto.'],
            ['ja-hoshii'],
            'Kenta dice 「あたらしい ギター が ほしい です」 porque la suya es muy vieja.',
          ),
          question(
            'ja.ex.qomp17iykr7mpt',
            GITAA,
            '¿Qué piensa hacer Kenta la semana que viene?',
            'Empezar clases de guitarra.',
            ['Comprar una guitarra.', 'Tocar la guitarra para María.', 'Dejar la guitarra.'],
            ['ja-naraimasu', 'ja-tsumori', 'ja-raishuu', 'ja-omoimasu', 'ja-kondo'],
            'Kenta dice 「らいしゅう から ならう つもり です」 (desde la semana que viene pienso tomar clases).',
          ),
          ex.orderWords(
            'この えいが は おもしろい と おもいます',
            'Creo que esta película es interesante.',
            ['ja-omoimasu'],
            {
              id: 'ja.ex.83sx4l13b6pxbk',
            },
          ),
          ex.listenChoice(
            'あした は あめ が ふる と おもいます。',
            [
              'あした は あめ が ふりました。',
              'あした は ゆき が ふる と おもいます。',
              'きょう は あめ が ふる と おもいます。',
            ],
            ['ja-omoimasu'],
            { id: 'ja.ex.w10sverzvn3iej' },
          ),
          ex.translateWrite(
            'Quiero una bicicleta nueva.',
            'あたらしい じてんしゃ が ほしい です。',
            ['ja-hoshii'],
            {
              id: 'ja.ex.9ze0gmmq0djyhr',
            },
          ),
          ex.shortAnswer(
            'あした は さむい と おもいます か？',
            '¿Crees que mañana hará frío? (Responde: sí, creo que hará frío.)',
            'はい、 さむい と おもいます。',
            ['さむい と おもいます。', 'はい、 あした は さむい と おもいます。'],
            ['ja-omoimasu'],
            { id: 'ja.ex.4o0pnfxsul0d0o' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'らいねん の よてい',
        objective: 'Contar tus planes y deseos para el futuro con todo lo de la unidad.',
        intro: {
          explanation:
            'Para contar tus planes puedes combinar todo: lo que quieres (りゅうがく したい です), lo que piensas hacer (うける つもり です), lo que está programado (かえる よてい です) y tu opinión (たのしい と おもいます). りゅうがく したい と おもいます es una forma suave de decir «me gustaría estudiar en el extranjero».',
          examples: [
            {
              target: 'らいねん けっこん する つもり です。',
              base: 'El año que viene pienso casarme.',
            },
            {
              target: 'いつか 日本 に りゅうがく したい と おもいます。',
              base: 'Algún día me gustaría estudiar en Japón.',
            },
          ],
        },
        takeaways: [
          'Puedes contar tus planes con つもり, よてい, たい y と おもいます.',
          'Puedes entender los planes de otra persona en un texto corto.',
        ],
        exercises: [
          question(
            'ja.ex.gu66a0z59orhac',
            SOFIA,
            '¿Qué piensa hacer Sofía el año que viene?',
            'Rendir el examen de japonés.',
            ['Casarse.', 'Ir a estudiar a Japón.', 'Volver a Argentina.'],
            ['ja-shiken', 'ja-ukemasu', 'ja-tsumori', 'ja-rainen'],
            'Sofía escribe 「らいねん、 日本語 の しけん を うける つもり です」; estudiar en Japón es para いつか (algún día).',
          ),
          question(
            'ja.ex.bnvyjkoh6sbkk9',
            SOFIA,
            '¿Qué no va a hacer en las próximas vacaciones de verano?',
            'Volver a Argentina.',
            ['Trabajar.', 'Estudiar japonés.', 'Ahorrar dinero.'],
            ['ja-natsuyasumi', 'ja-kondo', 'ja-itsuka', 'ja-ryuugaku'],
            'Sofía escribe 「こんど の なつやすみ は アルゼンチン に かえらない つもり です」: va a trabajar todos los días.',
          ),
          ex.matchPairs(
            [
              ['つもり', 'intención'],
              ['よてい', 'agenda'],
              ['ほしい', 'querer (algo)'],
              ['いつか', 'algún día'],
            ],
            ['ja-tsumori', 'ja-yotei', 'ja-hoshii', 'ja-itsuka'],
            { id: 'ja.ex.kh1cun3l3ty7kh' },
          ),
          ex.listenChoice(
            'らいねん けっこん する つもり です。',
            [
              'らいねん けっこん しました。',
              'らいねん けっこん したい です。',
              'らいしゅう けっこん する つもり です。',
            ],
            ['ja-kekkon', 'ja-tsumori'],
            { id: 'ja.ex.tahuvxeaqydzxd' },
          ),
          ex.fillBlank(
            'しごと を ___ つもり です。',
            'Pienso dejar el trabajo.',
            'やめる',
            ['やめます', 'やめて', 'やめた'],
            ['ja-yamemasu', 'ja-tsumori'],
            {
              id: 'ja.ex.a27g26n37rclon',
              explanation: 'つもり va después de la forma de diccionario: やめます → やめる.',
            },
          ),
          ex.fillBlank(
            '日本 に りゅうがく したい と ___。',
            'Me gustaría estudiar en Japón.',
            'おもいます',
            ['ならいます', 'はじめます', 'うけます'],
            ['ja-omoimasu', 'ja-ryuugaku'],
            {
              id: 'ja.ex.n8lmzimplkolzl',
              explanation:
                '〜たい と おもいます es una forma suave de decir lo que te gustaría hacer.',
            },
          ),
          ex.orderWords(
            'なつやすみ に ギター を はじめたい です',
            'En las vacaciones de verano quiero empezar guitarra.',
            ['ja-hajimemasu', 'ja-natsuyasumi'],
            { id: 'ja.ex.g2c01o33etc7vd' },
          ),
          ex.translateWrite(
            'Algún día quiero estudiar en Japón.',
            'いつか 日本 に りゅうがく したい です。',
            ['ja-itsuka', 'ja-ryuugaku'],
            {
              id: 'ja.ex.nrqpfrxbrs0zgx',
              acceptedAnswers: [
                'いつか 日本 へ りゅうがく したい です。',
                'いつか 日本 に りゅうがく したい と おもいます。',
              ],
            },
          ),
          ex.shortAnswer(
            'らいねん しけん を うけます か？',
            '¿Vas a rendir un examen el año que viene? (Responde: sí, pienso rendirlo.)',
            'はい、 うける つもり です。',
            ['はい、 うけます。', 'はい、 しけん を うける つもり です。'],
            ['ja-ukemasu', 'ja-tsumori'],
            { id: 'ja.ex.wq7tmbwy9jx50f' },
          ),
        ],
      },
    ],
  },
};
