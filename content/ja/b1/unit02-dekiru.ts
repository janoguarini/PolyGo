import type { JaUnitDef } from '../../ja-course';
import { JA_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés B1 U2 «Lo que ya puedo hacer» (docs/JA_B1.md §3): la forma potencial (はなせる, よめる,
 * 食べられる, 来られる, できる), con el objeto marcado con が (日本語 が はなせます); 〜よう に
 * なりました para contar lo que uno llegó a poder hacer, y 〜よう に なりたい para lo que quiere llegar a
 * poder hacer. Vocabulario del progreso: れんしゅう, じょうたつ, つづけます, あきらめます, だんだん,
 * すこしずつ, ほとんど, ぜんぶ.
 * Escritura: よう es la palabra (modo) y に va suelta, como toda partícula: よめる よう に なりました.
 * Diferencia con el español: «poder» no es un verbo aparte sino una forma del verbo (よむ → よめる), y lo
 * que se puede hacer suele llevar が, no を.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const KANJI = dialogue(
  'ja.stim.b1-u2-kanji',
  'La profesora Suzuki habla con su alumno Luis después de clase.',
  [
    ['鈴木', 'ルイス さん、 日本語 が じょうたつ しました ね。'],
    ['ルイス', 'ありがとう ございます。 日本 に 来た とき は、 ひらがな も よめませんでした。'],
    ['鈴木', 'いま は かんじ も よめます か？'],
    ['ルイス', 'はい、 やさしい かんじ は よめる よう に なりました。 でも、 まだ あまり かけません。'],
    ['鈴木', 'だいじょうぶ です よ。 だんだん かける よう に なります。'],
    ['ルイス', 'はい。 まいにち べんきょう します。'],
  ],
  JA_B1_RATE,
);

const MENKYO = dialogue(
  'ja.stim.b1-u2-menkyo',
  'Yui y Kenta, dos amigos, hablan por teléfono.',
  [
    ['ゆい', 'けんた、 めんきょ、 とった？'],
    ['けんた', 'うん、 せんしゅう とった よ！'],
    ['ゆい', 'おめでとう！ うんてん、 むずかしかった？'],
    ['けんた', 'うん。 まえ は ぜんぜん できなかった。 でも、 まいにち れんしゅう した から。'],
    ['ゆい', 'じゃあ、 こんど の しゅうまつ、 うみ まで うんてん して！'],
    ['けんた', 'まだ とおく へ は 行けない よ。 もう ちょっと れんしゅう する。'],
    ['ゆい', 'わかった。 じゃあ、 らいしゅう ね。'],
  ],
  JA_B1_RATE,
);

const BLOG = reading(
  'ja.stim.b1-u2-blog',
  'post',
  'Sofía escribe en su blog sobre cómo aprende japonés.',
  [
    'わたし は だいがく で 日本語 を べんきょう して います。',
    'まえ は ひらがな も よめませんでした。',
    'でも、 まいにち すこしずつ べんきょう を つづけました。',
    'いま は ひらがな が ぜんぶ よめます。',
    'かんじ は まだ むずかしい です が、 やさしい かんじ は ほとんど わかります。',
    'なんかい も あきらめたく なりました。',
    'でも、 アニメ を 日本語 で 見られる よう に なりたい ので、 つづけます。',
  ],
  { title: 'わたし の 日本語', from: 'ソフィア' },
);

const PIANO = dialogue(
  'ja.stim.b1-u2-piano',
  'Yui habla con su mamá en casa sobre sus clases de piano.',
  [
    ['ゆい', 'おかあさん、 ピアノ、 もう やめたい。'],
    ['おかあさん', 'どうして？ 小さい ころ から ずっと つづけて いる でしょう。'],
    ['ゆい', 'れんしゅう しても、 ぜんぜん じょうたつ しない から。'],
    ['おかあさん', 'まえ は この うた、 ひけなかった よ ね？'],
    ['ゆい', 'うん…。 いま は ほとんど ひける。'],
    ['おかあさん', 'でしょう？ すこしずつ じょうたつ して いる よ。 あきらめないで。'],
    ['ゆい', 'わかった。 もう ちょっと つづける。'],
  ],
  JA_B1_RATE,
);

export const JA_B1_U02: JaUnitDef = {
  names: ['鈴木', 'ルイス', 'ゆい', 'けんた', 'ソフィア'],
  support: [],
  readings: {},
  unit: {
    position: 2,
    title: 'Lo que ya puedo hacer',
    titleEn: 'できるように なりました',
    description:
      'Decir lo que puedes y no puedes hacer con la forma potencial (はなせる, 食べられる, できる), contar lo que ya llegaste a poder hacer y lo que quieres lograr.',
    emoji: '💪',
    objective:
      'Puedes decir lo que sabes y puedes hacer, contar tus progresos con 〜よう に なりました y hablar de lo que quieres llegar a hacer.',
    grammar: {
      title: 'Forma potencial · 〜よう に なりました · 〜よう に なりたい',
      explanation:
        'La forma potencial dice que algo se puede hacer. Grupo 1: la última sílaba pasa a la fila -e + る (はなす → はなせる, よむ → よめる, 行く → 行ける). Grupo 2: る → られる (食べる → 食べられる, 見る → 見られる). Irregulares: する → できる, 来る → 来られる. Se conjugan como el grupo 2: はなせます, はなせません, はなせなかった. Lo que se puede hacer suele llevar が: 日本語 が はなせます. Potencial (o diccionario) + よう に なりました = «llegué a poder»: かんじ が よめる よう に なりました. Con なりたい, lo que quieres lograr: はなせる よう に なりたい です.',
      examples: [
        { target: 'わたし は 日本語 が ちょっと はなせます。', base: 'Puedo hablar un poco de japonés.' },
        { target: 'かんじ が よめる よう に なりました。', base: 'Ya puedo leer kanji (antes no podía).' },
        {
          target: 'くるま の うんてん が できる よう に なりたい です。',
          base: 'Quiero llegar a poder manejar.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U2). Sin revisión nativa: revisar la escritura «よう に» (よう como palabra y に suelta) frente a ように; «がいこくご が ふたつ はなせます» (contar idiomas con ふたつ); «くるま の うんてん が できる» frente a «うんてん が できる»; «日本語 が じょうたつ しました» (¿mejor 日本語 が じょうずに なりました en la charla?); la diferencia que se enseña entre だんだん (cambio gradual) y すこしずつ (a pasos pequeños); «なんかい も あきらめたく なりました» y «れんしゅう しても、 ぜんぜん じょうたつ しない から» en boca de una niña.',
    },
    words: [
      w(
        'ja-narimasu',
        'なります',
        'narimasu',
        'llegar a ser, volverse',
        'あに は 先生 に なりました。',
        'Mi hermano mayor se hizo profesor.',
        ['verb-godan'],
        { acceptedTranslations: ['volverse', 'hacerse'] },
      ),
      w(
        'ja-you',
        'よう',
        'yō',
        'modo (〜ように)',
        'かんじ が よめる よう に なりました。',
        'Ya puedo leer kanji.',
        [],
        { acceptedTranslations: ['manera', 'modo'] },
      ),
      w(
        'ja-unten',
        'うんてん',
        'unten',
        'el manejo (de un auto)',
        'ちち は くるま の うんてん が じょうず です。',
        'Mi padre maneja muy bien.',
        [],
        { emoji: '🚗', acceptedTranslations: ['manejo', 'conducción'] },
      ),
      w(
        'ja-menkyo',
        'めんきょ',
        'menkyo',
        'licencia',
        'あね は せんしゅう めんきょ を とりました。',
        'Mi hermana mayor sacó la licencia la semana pasada.',
        [],
        { emoji: '🪪', acceptedTranslations: ['licencia de manejo', 'permiso'] },
      ),
      w(
        'ja-renshuu',
        'れんしゅう',
        'renshū',
        'práctica',
        'まいにち ギター を れんしゅう して います。',
        'Practico guitarra todos los días.',
        [],
        { acceptedTranslations: ['entrenamiento', 'ensayo'] },
      ),
      w(
        'ja-kotoba',
        'ことば',
        'kotoba',
        'palabra, idioma',
        'この ことば は よく つかいます。',
        'Esta palabra se usa mucho.',
        [],
        { acceptedTranslations: ['palabra', 'lengua'] },
      ),
      w(
        'ja-gaikokugo',
        'がいこくご',
        'gaikokugo',
        'idioma extranjero',
        'がいこくご を ならう の は たのしい です。',
        'Aprender idiomas extranjeros es divertido.',
        [],
        { emoji: '🌐', acceptedTranslations: ['lengua extranjera'] },
      ),
      w(
        'ja-kanji',
        'かんじ',
        'kanji',
        'kanji',
        'この かんじ は よめます か？',
        '¿Puedes leer este kanji?',
        [],
        { acceptedTranslations: ['carácter chino', 'ideograma'] },
      ),
      w(
        'ja-jibun',
        '自分',
        'jibun',
        'uno mismo',
        '自分 で りょうり を つくります。',
        'Cocino yo mismo.',
        [],
        { acceptedTexts: ['じぶん'], acceptedTranslations: ['sí mismo', 'yo mismo'] },
      ),
      w(
        'ja-joutatsu',
        'じょうたつ',
        'jōtatsu',
        'progreso (en una habilidad)',
        'ルイス さん は 日本語 が じょうたつ しました。',
        'Luis progresó mucho en japonés.',
        [],
        { acceptedTranslations: ['progreso', 'mejora'] },
      ),
      w(
        'ja-tsuzukemasu',
        'つづけます',
        'tsuzukemasu',
        'continuar',
        'むずかしい です が、 べんきょう を つづけます。',
        'Es difícil, pero sigo estudiando.',
        ['verb-ichidan'],
        { acceptedTranslations: ['seguir'] },
      ),
      w(
        'ja-akiramemasu',
        'あきらめます',
        'akiramemasu',
        'rendirse, abandonar',
        'あきらめないで ください。',
        'No te rindas.',
        ['verb-ichidan'],
        { acceptedTranslations: ['darse por vencido', 'rendirse'] },
      ),
      w(
        'ja-dandan',
        'だんだん',
        'dandan',
        'gradualmente',
        'だんだん さむく なりました ね。',
        'Hace cada vez más frío, ¿verdad?',
        [],
        { acceptedTranslations: ['cada vez más', 'paulatinamente'] },
      ),
      w(
        'ja-sukoshizutsu',
        'すこしずつ',
        'sukoshizutsu',
        'poco a poco',
        'まいにち すこしずつ れんしゅう して います。',
        'Practico un poco cada día.',
        [],
        { acceptedTranslations: ['un poco cada vez'] },
      ),
      w(
        'ja-hotondo',
        'ほとんど',
        'hotondo',
        'casi (todo)',
        'この 本 の ことば は ほとんど わかります。',
        'Entiendo casi todas las palabras de este libro.',
        [],
        { acceptedTranslations: ['casi todo', 'casi'] },
      ),
      w(
        'ja-zenbu',
        'ぜんぶ',
        'zenbu',
        'todo',
        'ケーキ を ぜんぶ 食べました。',
        'Me comí todo el pastel.',
        [],
        { acceptedTranslations: ['todo', 'entero'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'よめる、 はなせる',
        objective: 'Decir lo que puedes hacer con la forma potencial.',
        intro: {
          explanation:
            'La forma potencial dice «poder, saber hacer». Grupo 1: よむ → よめる, はなす → はなせる, 行く → 行ける. Grupo 2: 食べる → 食べられる, 見る → 見られる. Irregulares: する → できる, 来る → 来られる. Todas se conjugan como el grupo 2: よめます, よめません, よめなかった. Lo que se puede hacer va con が: かんじ が よめます. ぜんぶ es «todo»: ぜんぶ よめます.',
          examples: [
            { target: 'わたし は かんじ が よめます。', base: 'Puedo leer kanji.' },
            { target: 'あした の パーティー に 来られます か？', base: '¿Puedes venir a la fiesta de mañana?' },
          ],
        },
        takeaways: [
          'Puedes decir lo que sabes y puedes hacer con la forma potencial.',
          'Puedes marcar con が lo que puedes hacer: 日本語 が はなせます.',
        ],
        exercises: [
          ex.translationChoice(
            'がいこくご',
            'idioma extranjero',
            ['palabra, idioma', 'país extranjero', 'diccionario'],
            ['ja-gaikokugo'],
            { id: 'ja.ex.lbocp3d3gn7xjn' },
          ),
          ex.translationChoice(
            'ことば',
            'palabra, idioma',
            ['kanji', 'opinión', 'canción'],
            ['ja-kotoba'],
            { id: 'ja.ex.keidkgcc45jumv' },
          ),
          ex.matchPairs(
            [
              ['はなせる', 'poder hablar'],
              ['食べられる', 'poder comer'],
              ['できる', 'poder hacer'],
              ['来られる', 'poder venir'],
            ],
            ['ja-hanashimasu', 'ja-tabemasu', 'ja-shimasu', 'ja-kimasu'],
            { id: 'ja.ex.131z1362qgeru4' },
          ),
          ex.fillBlank(
            'わたし は かんじ が ___。',
            'Puedo leer kanji.',
            'よめます',
            ['よまれます', 'よもう', 'よんで'],
            ['ja-kanji', 'ja-yomimasu'],
            {
              id: 'ja.ex.3c24kqv41lur13',
              explanation:
                'よむ es del grupo 1: la potencial cambia む por め + る: よめる, よめます. よまれます es la pasiva.',
            },
          ),
          ex.listenChoice(
            'マリア さん は かんじ が ぜんぶ よめます。',
            [
              'マリア さん は かんじ が ぜんぜん よめません。',
              'マリア さん は かんじ が ぜんぶ かけます。',
              'マリア さん は ひらがな が ぜんぶ よめます。',
            ],
            ['ja-zenbu', 'ja-kanji'],
            { id: 'ja.ex.up254ca2zfly80' },
          ),
          ex.fillBlank(
            'すし が ___ か？ — はい、 だいすき です。',
            '¿Puedes comer sushi? — Sí, me encanta.',
            '食べられます',
            ['食べさせます', '食べよう', '食べて'],
            ['ja-tabemasu'],
            {
              id: 'ja.ex.7i6b538qmfnd9n',
              explanation: '食べる es del grupo 2: る → られる. 食べられます = «puedo comer».',
            },
          ),
          ex.fillBlank(
            'あした の パーティー に ___ か？',
            '¿Puedes venir a la fiesta de mañana?',
            '来られます',
            ['来させます', '来よう', '来て'],
            ['ja-kimasu'],
            {
              id: 'ja.ex.kcoulpc443jw3c',
              explanation: '来る es irregular: su potencial es 来られる (こられる), 来られます.',
            },
          ),
          ex.orderWords(
            'あに は がいこくご が ふたつ はなせます',
            'Mi hermano mayor habla dos idiomas extranjeros.',
            ['ja-gaikokugo', 'ja-zenbu'],
            { id: 'ja.ex.b90cl28k3srtlt' },
          ),
          ex.translateWrite('Puedo leer kanji.', 'かんじ が よめます。', ['ja-kanji'], {
            id: 'ja.ex.eu4by7cfyrqta9',
            acceptedAnswers: ['わたし は かんじ が よめます。', 'かんじ を よめます。'],
          }),
          ex.shortAnswer(
            '日本語 が はなせます か？',
            '¿Puedes hablar japonés? (Responde que sí, un poco.)',
            'はい、 ちょっと はなせます。',
            ['ちょっと はなせます。', 'はい、 日本語 が ちょっと はなせます。'],
            ['ja-hanashimasu'],
            { id: 'ja.ex.ojzajiirdxsima' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'よめる よう に なりました',
        objective: 'Contar lo que llegaste a poder hacer con 〜よう に なりました.',
        intro: {
          explanation:
            'なります es «llegar a ser, volverse»: 先生 に なりました (se hizo profesor), さむく なりました (empezó a hacer frío). Con よう に (de modo que) cuenta un cambio de capacidad o de costumbre: potencial o diccionario + よう に なりました = «llegué a poder, ahora sí»: かんじ が よめる よう に なりました. だんだん es «gradualmente, cada vez más», y じょうたつ (します), «progresar» en una habilidad.',
          examples: [
            { target: 'かんじ が よめる よう に なりました。', base: 'Ya puedo leer kanji (antes no).' },
            {
              target: '日本語 が だんだん わかる よう に なりました。',
              base: 'Cada vez entiendo más japonés.',
            },
          ],
        },
        takeaways: [
          'Puedes contar un cambio con 〜よう に なりました.',
          'Puedes hablar de tu progreso con だんだん y じょうたつ.',
        ],
        exercises: [
          ex.translationChoice(
            'なります',
            'llegar a ser, volverse',
            ['quedarse', 'terminar', 'empezar'],
            ['ja-narimasu'],
            { id: 'ja.ex.8tbvvvdvbc14ch' },
          ),
          ex.translationChoice(
            'だんだん',
            'gradualmente',
            ['de repente', 'nunca', 'todo'],
            ['ja-dandan'],
            { id: 'ja.ex.571v71rwy10n4g' },
          ),
          ex.listenChoice(
            '日本語 が だんだん わかる よう に なりました。',
            [
              '日本語 が だんだん はなせる よう に なりました。',
              '日本語 が だんだん むずかしく なりました。',
              'かんじ が だんだん わかる よう に なりました。',
            ],
            ['ja-dandan', 'ja-you'],
            { id: 'ja.ex.9uery5a3fpfdzq' },
          ),
          ex.fillBlank(
            'いま は かんじ が よめる ___ に なりました。',
            'Ahora ya puedo leer kanji.',
            'よう',
            ['こと', 'とき', 'ころ'],
            ['ja-you', 'ja-narimasu'],
            {
              id: 'ja.ex.kmp351rivm8ktg',
              explanation:
                'よめる よう に なりました = «llegué a poder leer». こと に なりました significa otra cosa: «se decidió que…».',
            },
          ),
          ex.fillBlank(
            'あに は 先生 に ___。',
            'Mi hermano mayor se hizo profesor.',
            'なりました',
            ['しました', 'ありました', 'いました'],
            ['ja-narimasu'],
            {
              id: 'ja.ex.z4uajswhjoetgi',
              explanation: 'Sustantivo + に なりました = «se convirtió en, llegó a ser».',
            },
          ),
          ex.fillBlank(
            'まいにち べんきょう して、 日本語 が ___ しました。',
            'Estudiando todos los días, progresé en japonés.',
            'じょうたつ',
            ['けっこん', 'ちこく', 'りょこう'],
            ['ja-joutatsu'],
            { id: 'ja.ex.9az2w32z97qn98', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.cdh6ijgy23o8ml',
            KANJI,
            '¿Qué no podía hacer Luis cuando llegó a Japón?',
            'No podía leer ni siquiera hiragana.',
            ['No podía hablar con la profesora.', 'No podía escribir su nombre.', 'No entendía nada.'],
            ['ja-kanji', 'ja-joutatsu'],
            'Luis dice «日本 に 来た とき は、 ひらがな も よめませんでした» (ni siquiera podía leer hiragana).',
          ),
          question(
            'ja.ex.ok5c0xwtw0ufr8',
            KANJI,
            '¿Qué le cuesta todavía a Luis?',
            'Escribir kanji.',
            ['Leer kanji sencillos.', 'Leer hiragana.', 'Entender a la profesora.'],
            ['ja-you', 'ja-dandan'],
            'Luis ya lee kanji sencillos (やさしい かんじ は よめる よう に なりました), pero «まだ あまり かけません». La profesora le dice que poco a poco podrá: «だんだん かける よう に なります».',
          ),
          ex.translateWrite(
            'Ya puedo leer kanji.',
            'かんじ が よめる よう に なりました。',
            ['ja-you', 'ja-narimasu'],
            {
              id: 'ja.ex.7pb747a168b6jm',
              acceptedAnswers: [
                'わたし は かんじ が よめる よう に なりました。',
                'かんじ を よめる よう に なりました。',
              ],
            },
          ),
          ex.shortAnswer(
            '日本語 は どう です か？',
            '¿Qué tal tu japonés? (Responde: cada vez lo entiendo más.)',
            'だんだん わかる よう に なりました。',
            ['日本語 が だんだん わかる よう に なりました。', 'だんだん わかる よう に なりました よ。'],
            ['ja-dandan'],
            { id: 'ja.ex.llxafxw46jnrpo' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'できる よう に なりたい',
        objective: 'Hablar de lo que quieres llegar a hacer, como manejar.',
        intro: {
          explanation:
            '〜よう に なりたい です = «quiero llegar a poder…»: ピアノ が ひける よう に なりたい です. Para manejar: くるま の うんてん が できます, o うんてん します. めんきょ es la licencia: めんきょ を とりました (saqué la licencia). れんしゅう (します) es «practicar». 自分 es «uno mismo»: 自分 で = «por mi cuenta, yo solo».',
          examples: [
            {
              target: 'くるま の うんてん が できる よう に なりたい です。',
              base: 'Quiero llegar a poder manejar.',
            },
            { target: 'せんしゅう、 めんきょ を とりました。', base: 'La semana pasada saqué la licencia.' },
          ],
        },
        takeaways: [
          'Puedes decir lo que quieres llegar a hacer con 〜よう に なりたい.',
          'Puedes hablar de manejar, practicar y sacar una licencia.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['うんてん', 'el manejo (de un auto)'],
              ['めんきょ', 'licencia'],
              ['れんしゅう', 'práctica'],
              ['自分', 'uno mismo'],
            ],
            ['ja-unten', 'ja-menkyo', 'ja-renshuu', 'ja-jibun'],
            { id: 'ja.ex.hbwib2rnmd9h44' },
          ),
          ex.listenChoice(
            'あね は せんしゅう めんきょ を とりました。',
            [
              'あね は らいしゅう めんきょ を とります。',
              'あに は せんしゅう めんきょ を とりました。',
              'あね は せんしゅう くるま を かいました。',
            ],
            ['ja-menkyo'],
            { id: 'ja.ex.n4vz7egfr8j0ex' },
          ),
          ex.fillBlank(
            'まいにち うんてん の ___ を して います。',
            'Practico manejo todos los días.',
            'れんしゅう',
            ['めんきょ', 'じょうたつ', 'よう'],
            ['ja-renshuu', 'ja-unten'],
            { id: 'ja.ex.ogyopast06e2pv', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'ピアノ が ひける よう に ___ です。',
            'Quiero llegar a poder tocar el piano.',
            'なりたい',
            ['なった', 'なって', 'ならない'],
            ['ja-narimasu', 'ja-you'],
            {
              id: 'ja.ex.n3zu5ofphyep63',
              explanation: 'Lo que quieres lograr: よう に なりたい です (たい = querer).',
            },
          ),
          ex.fillBlank(
            '___ で りょうり が できる よう に なりました。',
            'Ya puedo cocinar yo solo.',
            '自分',
            ['ぜんぶ', 'だんだん', 'ことば'],
            ['ja-jibun'],
            { id: 'ja.ex.cyqnp6xv2bbnlr', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.yp3isusgdgyu7f',
            MENKYO,
            '¿Qué hizo Kenta la semana pasada?',
            'Sacó la licencia de manejo.',
            ['Compró un auto.', 'Fue al mar con Yui.', 'Empezó a practicar manejo.'],
            ['ja-menkyo'],
            'Yui pregunta «めんきょ、 とった？» y Kenta responde «うん、 せんしゅう とった よ！».',
          ),
          question(
            'ja.ex.2prot63ubu0z5n',
            MENKYO,
            '¿Por qué Kenta no lleva a Yui al mar este fin de semana?',
            'Todavía no puede manejar lejos y quiere practicar más.',
            [
              'Porque no tiene auto.',
              'Porque tiene que trabajar.',
              'Porque no le gusta el mar.',
            ],
            ['ja-unten', 'ja-renshuu'],
            'Kenta dice «まだ とおく へ は 行けない よ。 もう ちょっと れんしゅう する».',
          ),
          ex.orderWords(
            'くるま の うんてん が できる よう に なりたい です',
            'Quiero llegar a poder manejar.',
            ['ja-unten', 'ja-you'],
            { id: 'ja.ex.5yylk1ql40pe9g' },
          ),
          ex.translateWrite(
            'La semana pasada saqué la licencia.',
            'せんしゅう、 めんきょ を とりました。',
            ['ja-menkyo'],
            {
              id: 'ja.ex.myidss75y8y1cz',
              acceptedAnswers: ['せんしゅう めんきょ を とりました。', 'わたし は せんしゅう めんきょ を とりました。'],
            },
          ),
          ex.shortAnswer(
            'なに が できる よう に なりたい です か？',
            '¿Qué quieres llegar a poder hacer? (Responde: hablar japonés.)',
            '日本語 が はなせる よう に なりたい です。',
            ['日本語 を はなせる よう に なりたい です。', '日本語 が はなせる よう に なりたい。'],
            ['ja-you', 'ja-narimasu'],
            { id: 'ja.ex.g8qajd2p0fp4q4' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'あきらめないで！',
        objective: 'Hablar de seguir o abandonar algo y de cuánto puedes hacer.',
        intro: {
          explanation:
            'つづけます es «continuar» (べんきょう を つづけます) y あきらめます, «rendirse, abandonar»: あきらめないで ください = «no te rindas». すこしずつ es «poco a poco, a pasos pequeños»: lo que uno hace un poco cada vez. だんだん, en cambio, describe un cambio que avanza solo (だんだん さむく なります). ほとんど es «casi todo»; con verbo negativo, «casi nada»: ほとんど わかります / ほとんど わかりません.',
          examples: [
            {
              target: 'まいにち すこしずつ べんきょう を つづけて います。',
              base: 'Sigo estudiando un poco cada día.',
            },
            { target: 'むずかしい です が、 あきらめないで ください。', base: 'Es difícil, pero no te rindas.' },
          ],
        },
        takeaways: [
          'Puedes animar a alguien a seguir con つづけて y あきらめないで.',
          'Puedes decir cuánto puedes hacer con ほとんど y すこしずつ.',
        ],
        exercises: [
          ex.translationChoice(
            'つづけます',
            'continuar',
            ['empezar', 'terminar', 'rendirse'],
            ['ja-tsuzukemasu'],
            { id: 'ja.ex.4go8z8ak9jsua0' },
          ),
          ex.translationChoice(
            'あきらめます',
            'rendirse, abandonar',
            ['continuar', 'recordar', 'practicar'],
            ['ja-akiramemasu'],
            { id: 'ja.ex.falts44h58zsc4' },
          ),
          ex.listenChoice(
            'まいにち すこしずつ れんしゅう を つづけて います。',
            [
              'まいにち すこしずつ べんきょう を つづけて います。',
              'ときどき すこしずつ れんしゅう を つづけて います。',
              'まいにち すこしずつ れんしゅう を はじめて います。',
            ],
            ['ja-sukoshizutsu', 'ja-tsuzukemasu'],
            { id: 'ja.ex.zcxzm0ltv8a8t0' },
          ),
          ex.fillBlank(
            'むずかしい です が、 ___ ください。',
            'Es difícil, pero no te rindas.',
            'あきらめないで',
            ['あきらめた', 'あきらめる', 'あきらめよう'],
            ['ja-akiramemasu'],
            {
              id: 'ja.ex.ffo09wpvnjiw45',
              explanation: 'Para pedir que alguien no haga algo: forma ない + で ください: あきらめないで ください.',
            },
          ),
          ex.fillBlank(
            'この 本 の ことば は ___ わかります。',
            'Entiendo casi todas las palabras de este libro.',
            'ほとんど',
            ['ぜんぜん', 'すこしずつ', 'だんだん'],
            ['ja-hotondo'],
            {
              id: 'ja.ex.13etd98erhmp5v',
              explanation:
                'ほとんど わかります = «entiendo casi todo». ぜんぜん va con negativo: ぜんぜん わかりません.',
            },
          ),
          ex.fillBlank(
            'ちゅうがっこう から ずっと ピアノ を ___ います。',
            'Sigo con el piano desde la secundaria.',
            'つづけて',
            ['つづける', 'つづけた', 'つづけよう'],
            ['ja-tsuzukemasu'],
            {
              id: 'ja.ex.9gy18oalw0wl56',
              explanation: 'Algo que empezó antes y sigue: て います. つづけて います = «sigo, continúo».',
            },
          ),
          question(
            'ja.ex.hkk6tm4216oxl7',
            BLOG,
            '¿Qué puede leer Sofía ahora?',
            'Todo el hiragana y casi todos los kanji sencillos.',
            [
              'Solo un poco de hiragana.',
              'Todos los kanji, pero no el hiragana.',
              'Nada todavía: acaba de empezar.',
            ],
            ['ja-zenbu', 'ja-hotondo'],
            'Sofía escribe «いま は ひらがな が ぜんぶ よめます» y «やさしい かんじ は ほとんど わかります».',
          ),
          question(
            'ja.ex.z4fvxk875a47ho',
            BLOG,
            '¿Por qué Sofía sigue estudiando japonés?',
            'Porque quiere llegar a poder ver anime en japonés.',
            [
              'Porque tiene un examen en la universidad.',
              'Porque quiere trabajar en Japón.',
              'Porque su profesora no la deja abandonar.',
            ],
            ['ja-tsuzukemasu', 'ja-you'],
            'Al final escribe «アニメ を 日本語 で 見られる よう に なりたい ので、 つづけます».',
          ),
          ex.translateWrite('No te rindas.', 'あきらめないで ください。', ['ja-akiramemasu'], {
            id: 'ja.ex.yyypsge8o2732n',
            acceptedAnswers: ['あきらめないで。'],
          }),
          ex.shortAnswer(
            'かんじ が よめます か？',
            '¿Puedes leer kanji? (Responde que sí, que puedes leer casi todos.)',
            'はい、 ほとんど よめます。',
            ['ほとんど よめます。', 'はい、 かんじ は ほとんど よめます。'],
            ['ja-hotondo'],
            { id: 'ja.ex.pyzymy4jtu32xq' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'いま は できる！',
        objective: 'Contar tu progreso: lo que antes no podías y ahora sí.',
        intro: {
          explanation:
            'Para contar un progreso, compara antes y ahora: まえ は ひけませんでした。 いま は ひける よう に なりました. La potencial negativa dice lo que no puedes: あした は 行けません (no puedo ir), 来られません (no puedo venir). Entre amigos y en familia, en estilo llano: ひけなかった, ひける.',
          examples: [
            {
              target: 'まえ は ひけませんでした が、 いま は ひける よう に なりました。',
              base: 'Antes no podía tocarla, pero ahora ya puedo.',
            },
            { target: 'すみません、 あした は 行けません。', base: 'Disculpa, mañana no puedo ir.' },
          ],
        },
        takeaways: [
          'Puedes comparar lo que podías antes y lo que puedes ahora.',
          'Puedes decir que no puedes hacer algo con la potencial negativa.',
        ],
        exercises: [
          question(
            'ja.ex.39lz9zn8h3rmu4',
            PIANO,
            '¿Por qué quiere dejar el piano Yui?',
            'Porque siente que no progresa aunque practique.',
            [
              'Porque ya no le gusta la música.',
              'Porque no tiene tiempo para practicar.',
              'Porque su mamá quiere que juegue fútbol.',
            ],
            ['ja-joutatsu', 'ja-renshuu'],
            'Yui dice «れんしゅう しても、 ぜんぜん じょうたつ しない から» (aunque practique, no progreso nada).',
          ),
          question(
            'ja.ex.w8hptn9ty2oglc',
            PIANO,
            '¿Qué decide Yui al final?',
            'Seguir un poco más con el piano.',
            ['Dejar el piano ya.', 'Cambiar a la guitarra.', 'Buscar otra profesora.'],
            ['ja-tsuzukemasu', 'ja-akiramemasu'],
            'Su mamá le recuerda que antes no podía tocar esa canción y ahora casi sí (ほとんど ひける), y le dice «あきらめないで». Yui responde «もう ちょっと つづける».',
          ),
          question(
            'ja.ex.hzfxi4iiub8m2e',
            BLOG,
            '¿Sofía pensó alguna vez en abandonar el japonés?',
            'Sí, muchas veces.',
            ['No, nunca.', 'Sí, una vez, en la universidad.', 'No, porque es muy fácil.'],
            ['ja-akiramemasu'],
            'Sofía escribe «なんかい も あきらめたく なりました» (muchas veces me dieron ganas de rendirme).',
          ),
          ex.listenChoice(
            'いま は この うた が ほとんど ひけます。',
            [
              'いま は この うた が ぜんぶ ひけます。',
              'いま は この うた が ほとんど ひけません。',
              'まえ は この うた が ほとんど ひけました。',
            ],
            ['ja-hotondo', 'ja-zenbu'],
            { id: 'ja.ex.z1d2ch1mdknrmp' },
          ),
          ex.fillBlank(
            'ケーキ を ___ 食べました。',
            'Me comí todo el pastel.',
            'ぜんぶ',
            ['だんだん', '自分', 'ことば'],
            ['ja-zenbu'],
            { id: 'ja.ex.tll5g8xwiz8otl', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'あした は しごと が ある ので、 パーティー に ___。',
            'Mañana tengo trabajo, así que no puedo ir a la fiesta.',
            '行けません',
            ['行けます', '行こう', '行かせます'],
            ['ja-ikimasu'],
            {
              id: 'ja.ex.ug1yt680a6ej7p',
              explanation: '行く → 行ける (poder ir); en negativo cortés, 行けません.',
            },
          ),
          ex.matchPairs(
            [
              ['つづけます', 'continuar'],
              ['あきらめます', 'rendirse, abandonar'],
              ['ほとんど', 'casi (todo)'],
              ['すこしずつ', 'poco a poco'],
            ],
            ['ja-tsuzukemasu', 'ja-akiramemasu', 'ja-hotondo', 'ja-sukoshizutsu'],
            { id: 'ja.ex.7pmvz0arrsws0n' },
          ),
          ex.orderWords(
            'すこしずつ 日本語 が はなせる よう に なりました',
            'Poco a poco llegué a poder hablar japonés.',
            ['ja-sukoshizutsu', 'ja-you'],
            { id: 'ja.ex.omumnnz0r25u8k' },
          ),
          ex.translateWrite('Mañana no puedo venir.', 'あした は 来られません。', ['ja-kimasu'], {
            id: 'ja.ex.g3sdpkyrx1zfe9',
            acceptedAnswers: ['あした 来られません。', 'あした は 来られない。'],
          }),
          ex.shortAnswer(
            'いま、 なに が できる よう に なりました か？',
            '¿Qué ya puedes hacer ahora? (Responde: ya puedo manejar.)',
            'うんてん が できる よう に なりました。',
            [
              'くるま の うんてん が できる よう に なりました。',
              'うんてん できる よう に なりました。',
            ],
            ['ja-unten', 'ja-narimasu'],
            { id: 'ja.ex.r7uf0ssx096dbf' },
          ),
        ],
      },
    ],
  },
};
