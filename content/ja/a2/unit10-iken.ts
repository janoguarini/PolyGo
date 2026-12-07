import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A2 U10 «Razones y opiniones» (docs/JA_A1_A2.md): preguntar por qué (どうして, なぜ), dar
 * la razón con から y con ので (más suave y cortés; con adjetivos -na, な ので), unir dos frases con
 * だから, dar una opinión con la forma plana + と おもいます (たぶん, きっと) y decir si estás a favor
 * o en contra (X に さんせい / はんたい です). Adjetivos -na para opinar: べんり, ふべん, あんぜん,
 * きけん, ひつよう.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const NIHONGO = dialogue('ja.stim.a2-u10-nihongo', 'Suzuki le pregunta a Carlos por sus estudios.', [
  ['鈴木', 'カルロス さん は どうして 日本語 を べんきょう して います か？'],
  ['カルロス', 'アニメ が すきな ので、 はじめました。'],
  ['鈴木', 'そう です か。 日本語 は むずかしい です か？'],
  ['カルロス', 'はい、 むずかしい です。 でも、 おもしろい と おもいます。'],
  ['鈴木', 'らいねん、 日本 へ 行きます か？'],
  ['カルロス', 'たぶん 行きます。 りゅうがく したい と おもって います。'],
]);

const KURUMA = reading(
  'ja.stim.a2-u10-kuruma',
  'post',
  'Yui cuenta en una red social qué opina del auto y de la bicicleta.',
  [
    'わたし の まち は えき から とおい です。',
    'バス も あまり 来ない ので、 くるま が ひつよう です。',
    'でも、 ともだち の けんた さん は くるま に はんたい です。',
    'けんた さん は じてんしゃ の ほう が いい と おもって います。',
    'でも、 ふゆ は さむい ので、 わたし は じてんしゃ に はんたい です。',
    'どう おもいます か？',
  ],
  { from: 'ゆい' },
);

const KEITAI = dialogue(
  'ja.stim.a2-u10-keitai',
  'Tanaka y María conversan sobre los celulares en la escuela.',
  [
    ['田中', 'マリア さん は がっこう で けいたい を つかう こと に さんせい です か？'],
    ['マリア', 'はい、 さんせい です。 じしょ を 見る こと が できる ので、 べんり です。'],
    ['田中', 'そう です か。 わたし は はんたい です。 ゲーム を する 学生 が いる から です。'],
    ['マリア', 'それ は ほんとう です ね。 でも、 じしょ は ひつよう です よ。'],
    ['田中', 'じゃあ、 あした 先生 に ききましょう。'],
  ],
);

export const JA_A2_U10: JaUnitDef = {
  names: ['鈴木', '田中', 'カルロス', 'マリア', 'けんた', 'ゆい'],
  support: [],
  readings: { 鈴木: 'Suzuki', 田中: 'Tanaka' },
  unit: {
    position: 10,
    title: 'Razones y opiniones',
    titleEn: 'どうしてですか',
    description:
      'Preguntar por qué (どうして, なぜ), dar razones con から y ので, unir frases con だから y dar tu opinión con と おもいます: a favor, en contra, práctico o peligroso.',
    emoji: '💭',
    objective:
      'Puedes preguntar y explicar por qué, dar tu opinión con と おもいます y decir si estás a favor o en contra de algo.',
    grammar: {
      title: 'から y ので · forma plana + と おもいます · に さんせい / はんたい',
      explanation:
        'La razón va primero y el resultado después: いそがしい から、 行きません (no voy porque estoy ocupado). ので dice lo mismo, más suave y cortés: se usa mucho para disculparse o pedir algo. Las dos van después de la forma plana (来ない ので, ふって いる ので); con adjetivos -na, ので lleva な (べんりな ので) y から lleva だ (べんり だ から). だから (por eso) empieza una frase nueva. Para opinar: forma plana + と おもいます (creo que…): たかい と おもいます; con adjetivos -na y sustantivos, だ: べんり だ と おもいます. A favor o en contra de algo: X に さんせい / はんたい です.',
      examples: [
        { target: 'バス が 来ない から、 あるいて 行きます。', base: 'Como no viene el autobús, voy caminando.' },
        { target: 'でんしゃ は べんりな ので、 よく つかいます。', base: 'El tren es práctico, así que lo uso mucho.' },
        { target: '日本語 は おもしろい と おもいます。', base: 'Creo que el japonés es interesante.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U10). Sin revisión nativa: revisar la diferencia que se enseña entre から y ので (ので más suave y cortés; な ので con adjetivos -na), なぜ como «más formal o escrito» que どうして, «じしょ を 見る こと が できる» para usar el celular como diccionario, «X に さんせい / はんたい です» con personas (くるま に はんたい) y la respuesta «アニメ が すき だ から です».',
    },
    words: [
      w(
        'ja-p-node',
        'ので',
        'node',
        'porque, como',
        'あめ が ふって いる ので、 いえ に います。',
        'Como está lloviendo, me quedo en casa.',
        ['particle'],
        { acceptedTranslations: ['ya que'] },
      ),
      w(
        'ja-doushite',
        'どうして',
        'dōshite',
        '¿por qué?',
        'どうして 日本語 を べんきょう して います か？',
        '¿Por qué estudias japonés?',
        [],
        { emoji: '❓' },
      ),
      w(
        'ja-naze',
        'なぜ',
        'naze',
        'por qué razón',
        'なぜ きのう がっこう を やすみました か？',
        '¿Por qué faltaste ayer a la escuela?',
        [],
      ),
      w(
        'ja-tabun',
        'たぶん',
        'tabun',
        'quizás, probablemente',
        'あした は たぶん あめ でしょう。',
        'Mañana probablemente llueva.',
        [],
        { acceptedTranslations: ['tal vez', 'probablemente'] },
      ),
      w(
        'ja-kitto',
        'きっと',
        'kitto',
        'seguro, sin duda',
        'マリア さん は きっと 来ます よ。',
        'María seguro viene.',
        [],
        { acceptedTranslations: ['sin duda'] },
      ),
      w(
        'ja-hontou',
        'ほんとう',
        'hontō',
        'verdad',
        'それ は ほんとう です か？',
        '¿Eso es verdad?',
        [],
        { acceptedTranslations: ['cierto'] },
      ),
      w(
        'ja-iken',
        'いけん',
        'iken',
        'opinión',
        '田中 さん の いけん は どう です か？',
        '¿Cuál es la opinión de Tanaka?',
        [],
        { emoji: '💬' },
      ),
      w(
        'ja-sansei',
        'さんせい',
        'sansei',
        'a favor, de acuerdo',
        'わたし も その いけん に さんせい です。',
        'Yo también estoy de acuerdo con esa opinión.',
        [],
        { emoji: '👍' },
      ),
      w(
        'ja-hantai',
        'はんたい',
        'hantai',
        'en contra',
        'ちち は りゅうがく に はんたい です。',
        'Mi padre está en contra de que estudie en el extranjero.',
        [],
        { emoji: '👎' },
      ),
      w(
        'ja-dakara',
        'だから',
        'dakara',
        'por eso',
        'あした は しけん です。 だから、 きょう は べんきょう します。',
        'Mañana tengo examen. Por eso hoy estudio.',
        [],
        { acceptedTranslations: ['por lo tanto', 'así que'] },
      ),
      w(
        'ja-benri',
        'べんり',
        'benri',
        'práctico, cómodo',
        'コンビニ は とても べんり です',
        'Las tiendas de conveniencia son muy prácticas.',
        ['na-adjective'],
        { acceptedTranslations: ['práctico', 'útil'] },
      ),
      w(
        'ja-fuben',
        'ふべん',
        'fuben',
        'poco práctico, incómodo',
        'この まち は バス が ない ので、 ふべん です。',
        'Esta ciudad es poco práctica porque no hay autobuses.',
        ['na-adjective'],
        { acceptedTranslations: ['incómodo', 'poco práctico'] },
      ),
      w(
        'ja-anzen',
        'あんぜん',
        'anzen',
        'seguro (sin peligro)',
        'この こうえん は よる も あんぜん です。',
        'Este parque es seguro también de noche.',
        ['na-adjective'],
        { emoji: '🛡️' },
      ),
      w(
        'ja-kiken',
        'きけん',
        'kiken',
        'peligroso',
        'よる、 ひとり で うみ で およぐ の は きけん です。',
        'Nadar solo en el mar de noche es peligroso.',
        ['na-adjective'],
        { emoji: '⚠️', acceptedTranslations: ['peligro'] },
      ),
      w(
        'ja-hitsuyou',
        'ひつよう',
        'hitsuyō',
        'necesario',
        '日本 の りょこう に は げんきん が ひつよう です。',
        'Para viajar por Japón se necesita efectivo.',
        ['na-adjective'],
      ),
      w(
        'ja-wakarimasu',
        'わかります',
        'wakarimasu',
        'entender',
        'すみません、 よく わかりません。',
        'Disculpe, no entiendo bien.',
        ['verb-godan'],
        { acceptedTranslations: ['comprender', 'saber'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'どうして？ — から',
        objective: 'Preguntar por qué y responder con から y だから.',
        intro: {
          explanation:
            'どうして y なぜ significan «¿por qué?»; なぜ suena un poco más formal o escrito. Para responder, la razón va primero y から justo después: いそがしい から です (porque estoy ocupado). También puedes decir razón + から + resultado en una sola frase. だから (por eso) empieza una frase nueva: しけん が あります。 だから、 べんきょう します.',
          examples: [
            { target: 'どうして 行きません か？', base: '¿Por qué no vas?' },
            { target: 'いそがしい から、 行きません。', base: 'No voy porque estoy ocupado.' },
            {
              target: 'しけん が あります。 だから、 べんきょう します。',
              base: 'Tengo examen. Por eso estudio.',
            },
          ],
        },
        takeaways: [
          'Puedes preguntar por qué con どうして o なぜ.',
          'Puedes dar la razón con から y unir dos frases con だから.',
        ],
        exercises: [
          ex.translationChoice(
            'どうして',
            '¿por qué?',
            ['¿cómo?', '¿cuándo?', '¿dónde?'],
            ['ja-doushite'],
            { id: 'ja.ex.p5jgtvlu60fsov' },
          ),
          ex.translationChoice('だから', 'por eso', ['pero', 'también', 'hasta'], ['ja-dakara'], {
            id: 'ja.ex.2qxi827ehzu7xc',
          }),
          ex.listenChoice(
            'どうして きのう 来ませんでした か？',
            [
              'どうして きょう 来ません か？',
              'なぜ きのう 来ました か？',
              'きのう どこ へ 行きました か？',
            ],
            ['ja-doushite', 'ja-naze'],
            { id: 'ja.ex.30mb1sq204w2v1' },
          ),
          ex.fillBlank(
            'どうして 行きません か？ — いそがしい ___ です。',
            '¿Por qué no vas? — Porque estoy ocupado.',
            'から',
            ['まで', 'より', 'を'],
            ['ja-doushite'],
            {
              id: 'ja.ex.krz21dqf1f0c8j',
              explanation: 'から va justo después de la razón: いそがしい から です (porque estoy ocupado).',
            },
          ),
          ex.translationChoice(
            'なぜ',
            'por qué razón',
            ['por eso', 'quizás', 'sin duda'],
            ['ja-naze'],
            { id: 'ja.ex.9yry6pswbbmjn9' },
          ),
          ex.matchPairs(
            [
              ['どうして', '¿por qué?'],
              ['だから', 'por eso'],
              ['わかります', 'entender'],
              ['いそがしい', 'ocupado'],
            ],
            ['ja-doushite', 'ja-dakara', 'ja-wakarimasu'],
            { id: 'ja.ex.9pm5esadxvwufj' },
          ),
          ex.fillBlank(
            'すみません、 日本語 が よく ___。',
            'Disculpe, no entiendo bien japonés.',
            'わかりません',
            ['わかります', 'わかりました', 'わかりましょう'],
            ['ja-wakarimasu'],
            {
              id: 'ja.ex.b8gdemqz2gkgre',
              explanation:
                'わかります (entender) lleva が: 日本語 が わかります. En negativo, わかりません.',
            },
          ),
          ex.orderWords(
            'どうして 日本語 を べんきょう します か',
            '¿Por qué estudias japonés?',
            ['ja-doushite'],
            { id: 'ja.ex.lf2cmxsloxoy95' },
          ),
          ex.translateWrite('¿Por qué no comes?', 'どうして 食べません か？', ['ja-doushite'], {
            id: 'ja.ex.i9t7kk9qvqo6kn',
            acceptedAnswers: ['なぜ 食べません か？'],
          }),
          ex.shortAnswer(
            'どうして 日本語 を べんきょう します か',
            '¿Por qué estudias japonés? (Responde: porque me gusta el anime.)',
            'アニメ が すき だ から です。',
            ['アニメ が すき です から。', 'アニメ が すき だ から。', 'アニメ が すき だ から です。'],
            ['ja-doushite'],
            { id: 'ja.ex.mlzdyd51wb7t8z' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'ので',
        objective: 'Dar una razón de forma suave y cortés con ので.',
        intro: {
          explanation:
            'ので también da la razón («como…, porque…»), pero suena más suave y cortés que から: es la que se usa para disculparse o pedir algo. Va después de la forma plana: ふって いる ので, ねつ が ある ので. Con adjetivos -na se agrega な: あんぜんな ので. Con adjetivos -i, nada: さむい ので.',
          examples: [
            {
              target: 'あめ が ふって いる ので、 行きません。',
              base: 'Como está lloviendo, no voy.',
            },
            {
              target: 'この こうえん は あんぜんな ので、 こども が よく あそびます。',
              base: 'Este parque es seguro, así que los niños juegan mucho aquí.',
            },
          ],
        },
        takeaways: [
          'Puedes dar una razón cortés con ので.',
          'Puedes decir si algo es seguro, peligroso o necesario.',
        ],
        exercises: [
          ex.translationChoice(
            'ので',
            'porque, como',
            ['por eso', 'pero', 'hasta'],
            ['ja-p-node'],
            { id: 'ja.ex.aalwdj748118cs' },
          ),
          ex.translationChoice(
            'きけん',
            'peligroso',
            ['seguro (sin peligro)', 'necesario', 'barato'],
            ['ja-kiken'],
            { id: 'ja.ex.4e4aphdcqr71fd' },
          ),
          ex.imageChoice('⚠️', 'きけん', ['あんぜん', 'ひつよう', 'たかい'], ['ja-kiken'], {
            id: 'ja.ex.c3m49q2mxbeddh',
          }),
          ex.listenChoice(
            'よる の うみ は きけん です。',
            [
              'よる の うみ は あんぜん です。',
              'あさ の うみ は きけん です。',
              'よる の やま は きけん です。',
            ],
            ['ja-kiken', 'ja-anzen'],
            { id: 'ja.ex.crddctlvgochcg' },
          ),
          ex.fillBlank(
            'ねつ が ある ___、 がっこう を やすみます。',
            'Como tengo fiebre, falto a la escuela.',
            'ので',
            ['だから', 'より', 'まで'],
            ['ja-p-node'],
            {
              id: 'ja.ex.8898imixa6djmt',
              explanation:
                'ので va pegado después de la razón (ねつ が ある) y antes del resultado. だから, en cambio, empieza una frase nueva.',
            },
          ),
          ex.fillBlank(
            'この まち は ___ ので、 よる も あるいて かえります。',
            'Esta ciudad es segura, así que de noche también vuelvo caminando.',
            'あんぜんな',
            ['あんぜん', 'あんぜんに', 'あんぜんで'],
            ['ja-anzen', 'ja-p-node'],
            {
              id: 'ja.ex.ftol855e5jbimy',
              explanation: 'Con adjetivos -na, ので lleva な: あんぜんな ので.',
            },
          ),
          ex.matchPairs(
            [
              ['ので', 'porque, como'],
              ['ひつよう', 'necesario'],
              ['あんぜん', 'seguro (sin peligro)'],
              ['きけん', 'peligroso'],
            ],
            ['ja-p-node', 'ja-hitsuyou', 'ja-anzen', 'ja-kiken'],
            { id: 'ja.ex.xn08tfeiz46msf' },
          ),
          ex.orderWords(
            'りょこう に は げんきん が ひつよう です',
            'Para el viaje se necesita efectivo.',
            ['ja-hitsuyou'],
            { id: 'ja.ex.k1c5dleqn3e2ak' },
          ),
          ex.translateWrite('Como hace frío, me quedo en casa.', 'さむい ので、 いえ に います。', ['ja-p-node'], {
            id: 'ja.ex.319djx68wypzlu',
            acceptedAnswers: ['さむい から、 いえ に います。'],
          }),
          ex.shortAnswer(
            'りょこう に は げんきん が ひつよう です か？',
            'Para el viaje, ¿se necesita efectivo? (Responde que sí, que es necesario.)',
            'はい、 ひつよう です。',
            ['はい、 げんきん が ひつよう です。', 'ひつよう です。'],
            ['ja-hitsuyou'],
            { id: 'ja.ex.e3a0wzmvgzigjp' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'と おもいます',
        objective: 'Dar tu opinión con と おもいます, たぶん y きっと.',
        intro: {
          explanation:
            'Para decir «creo que…», pon la idea en forma plana y después と おもいます: あめ が ふる と おもいます. Los adjetivos -i van tal cual (たかい と おもいます); los adjetivos -na y los sustantivos llevan だ (しずか だ と おもいます). たぶん es «probablemente» y きっと, «seguro, sin duda». ほんとう es «verdad»: それ は ほんとう です か？',
          examples: [
            {
              target: 'あした は たぶん あめ が ふる と おもいます。',
              base: 'Creo que mañana probablemente llueva.',
            },
            { target: 'けんた さん は きっと 来る と おもいます。', base: 'Creo que Kenta seguro viene.' },
          ],
        },
        takeaways: [
          'Puedes dar tu opinión con la forma plana + と おもいます.',
          'Puedes decir qué tan seguro estás con たぶん y きっと.',
        ],
        exercises: [
          ex.translationChoice(
            'たぶん',
            'quizás, probablemente',
            ['seguro, sin duda', 'por eso', 'todavía'],
            ['ja-tabun'],
            { id: 'ja.ex.mnn6ty6xchnfiv' },
          ),
          ex.translationChoice(
            'きっと',
            'seguro, sin duda',
            ['quizás, probablemente', 'a veces', 'despacio'],
            ['ja-kitto'],
            { id: 'ja.ex.3cynxbavrf1wc3' },
          ),
          ex.listenChoice(
            'あした は たぶん ゆき が ふる と おもいます。',
            [
              'あした は きっと ゆき が ふる と おもいます。',
              'きょう は たぶん ゆき が ふる と おもいます。',
              'あした は たぶん あめ が ふる と おもいます。',
            ],
            ['ja-tabun', 'ja-kitto'],
            { id: 'ja.ex.kqyy4d7hz5lty4' },
          ),
          ex.fillBlank(
            'この みせ は たかい ___ おもいます。',
            'Creo que esta tienda es cara.',
            'と',
            ['を', 'が', 'で'],
            ['ja-omoimasu', 'ja-tabun'],
            {
              id: 'ja.ex.fl5nzltzmi6qns',
              explanation: 'Lo que crees va antes de と おもいます: たかい と おもいます.',
            },
          ),
          ex.fillBlank(
            'あの まち は しずか ___ と おもいます。',
            'Creo que esa ciudad es tranquila.',
            'だ',
            ['です', 'で', 'を'],
            ['ja-omoimasu', 'ja-kitto'],
            {
              id: 'ja.ex.qfeb9j3z27lacv',
              explanation:
                'Con adjetivos -na y sustantivos, antes de と おもいます va だ (la forma plana de です): しずか だ と おもいます.',
            },
          ),
          ex.translationChoice(
            'ほんとう',
            'verdad',
            ['opinión', 'mentira', 'pregunta'],
            ['ja-hontou'],
            { id: 'ja.ex.vc7fd4rbammtd1' },
          ),
          ex.matchPairs(
            [
              ['たぶん', 'probablemente'],
              ['きっと', 'sin duda'],
              ['ほんとう', 'verdad'],
              ['と おもいます', 'creo que…'],
            ],
            ['ja-tabun', 'ja-kitto', 'ja-hontou'],
            { id: 'ja.ex.70wipg6dzf3aor' },
          ),
          ex.orderWords('それ は ほんとう です か', '¿Eso es verdad?', ['ja-hontou'], {
            id: 'ja.ex.86z1c87ah50aab',
          }),
          ex.translateWrite(
            'Creo que mañana probablemente llueva.',
            'あした は たぶん あめ が ふる と おもいます。',
            ['ja-tabun'],
            {
              id: 'ja.ex.zazu5elvenqtrg',
              acceptedAnswers: [
                'たぶん あした は あめ が ふる と おもいます。',
                'あした は たぶん あめ だ と おもいます。',
              ],
            },
          ),
          ex.shortAnswer(
            'マリア さん は パーティー に 来ます か？',
            '¿María viene a la fiesta? (Responde: creo que seguro viene.)',
            'きっと 来る と おもいます。',
            ['はい、 きっと 来る と おもいます。', 'きっと 来ます。', 'はい、 きっと 来ます。'],
            ['ja-kitto'],
            { id: 'ja.ex.tsdl9f41vu4jz6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'さんせい？ はんたい？',
        objective: 'Decir si estás a favor o en contra y si algo es práctico.',
        intro: {
          explanation:
            'いけん es «opinión»: X さん の いけん は？ Para preguntar qué piensa alguien: どう おもいます か？ Para estar a favor o en contra, la cosa lleva に: その いけん に さんせい です (estoy de acuerdo con esa opinión), くるま に はんたい です (estoy en contra del auto). べんり (práctico, cómodo) y ふべん (poco práctico) son adjetivos -na.',
          examples: [
            { target: 'わたし は その いけん に さんせい です。', base: 'Estoy de acuerdo con esa opinión.' },
            { target: 'でんしゃ は べんり だ と おもいます。', base: 'Creo que el tren es práctico.' },
          ],
        },
        takeaways: [
          'Puedes decir que estás a favor o en contra con に さんせい / はんたい です.',
          'Puedes decir si algo es práctico (べんり) o poco práctico (ふべん).',
        ],
        exercises: [
          ex.translationChoice(
            'いけん',
            'opinión',
            ['verdad', 'pregunta', 'examen'],
            ['ja-iken'],
            { id: 'ja.ex.wh6n8gagzq5lr5' },
          ),
          ex.matchPairs(
            [
              ['さんせい', 'a favor, de acuerdo'],
              ['はんたい', 'en contra'],
              ['べんり', 'práctico, cómodo'],
              ['ふべん', 'poco práctico, incómodo'],
            ],
            ['ja-sansei', 'ja-hantai', 'ja-benri', 'ja-fuben'],
            { id: 'ja.ex.hu5d8oaej2m9ln' },
          ),
          ex.listenChoice(
            'わたし は その いけん に はんたい です。',
            [
              'わたし は その いけん に さんせい です。',
              'ちち は その いけん に はんたい です。',
              'わたし も その いけん に はんたい です。',
            ],
            ['ja-iken', 'ja-hantai'],
            { id: 'ja.ex.vgi8elyr5mvrvr' },
          ),
          ex.fillBlank(
            'わたし は 田中 さん の いけん ___ さんせい です。',
            'Estoy de acuerdo con la opinión de Tanaka.',
            'に',
            ['を', 'で', 'へ'],
            ['ja-sansei', 'ja-iken'],
            {
              id: 'ja.ex.yqalb8jefxr4xc',
              explanation: 'さんせい y はんたい llevan に: いけん に さんせい です.',
            },
          ),
          ex.fillBlank(
            'えき が とおい ので、 この いえ は ___ です。',
            'Como la estación está lejos, esta casa es poco práctica.',
            'ふべん',
            ['べんり', 'あんぜん', 'ひつよう'],
            ['ja-fuben'],
            { id: 'ja.ex.nm9u4xry8bzpqn', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.mpvwgorsenmqjw',
            KEITAI,
            '¿Qué opina María de usar el celular en la escuela?',
            'Está a favor: lo puede usar como diccionario.',
            [
              'Está en contra: los estudiantes juegan.',
              'Está en contra: es peligroso.',
              'No tiene opinión.',
            ],
            ['ja-sansei', 'ja-benri'],
            'María dice «はい、 さんせい です» y explica que con el celular puede mirar el diccionario (じしょ を 見る こと が できる ので、 べんり です).',
          ),
          question(
            'ja.ex.fpcgsyrhrirbrx',
            KEITAI,
            '¿Por qué está en contra Tanaka?',
            'Porque hay estudiantes que juegan videojuegos.',
            [
              'Porque los celulares son caros.',
              'Porque el profesor está en contra.',
              'Porque el diccionario no es necesario.',
            ],
            ['ja-hantai'],
            'Tanaka dice «はんたい です» y da la razón con から: ゲーム を する 学生 が いる から です.',
          ),
          ex.orderWords(
            'コンビニ は とても べんり です',
            'Las tiendas de conveniencia son muy prácticas.',
            ['ja-benri'],
            { id: 'ja.ex.iwd6bomnm18opx' },
          ),
          ex.translateWrite('Estoy en contra.', 'はんたい です。', ['ja-hantai'], {
            id: 'ja.ex.cdzvrx6m51hagu',
            acceptedAnswers: ['わたし は はんたい です。'],
          }),
          ex.shortAnswer(
            'でんしゃ は べんり だ と おもいます か？',
            '¿Crees que el tren es práctico? (Responde que sí, que crees que es muy práctico.)',
            'はい、 とても べんり だ と おもいます。',
            [
              'とても べんり だ と おもいます。',
              'はい、 べんり だ と おもいます。',
              'はい、 とても べんり です。',
            ],
            ['ja-benri'],
            { id: 'ja.ex.ffjt96jfrjnykj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'どう おもいます か？',
        objective: 'Entender y dar opiniones con sus razones.',
        intro: {
          explanation:
            'Una opinión completa tiene la idea y la razón: でんしゃ の ほう が いい と おもいます。 あんぜんな ので. Si no estás seguro, agrega たぶん; si estás muy seguro, きっと. Para preguntar la opinión de otro: どう おもいます か？',
          examples: [
            {
              target: 'バス が 来ない ので、 くるま が ひつよう です。',
              base: 'Como no pasa el autobús, el auto es necesario.',
            },
            { target: 'どう おもいます か？', base: '¿Qué opinas?' },
          ],
        },
        takeaways: [
          'Puedes entender una opinión y su razón.',
          'Puedes preguntar por qué y si alguien está a favor o en contra.',
        ],
        exercises: [
          question(
            'ja.ex.wmtfexmp4e89h5',
            NIHONGO,
            '¿Por qué empezó Carlos a estudiar japonés?',
            'Porque le gusta el anime.',
            ['Porque vive en Japón.', 'Porque es fácil.', 'Porque su madre es japonesa.'],
            ['ja-doushite', 'ja-p-node'],
            'Suzuki pregunta «どうして…？» y Carlos responde «アニメ が すきな ので、 はじめました».',
          ),
          question(
            'ja.ex.aaj3rxsj276dno',
            NIHONGO,
            '¿Va a ir Carlos a Japón el año que viene?',
            'Probablemente sí: quiere estudiar allá.',
            ['Seguro que no.', 'Ya vive en Japón.', 'No: el japonés es muy difícil.'],
            ['ja-tabun'],
            'Carlos dice «たぶん 行きます» (probablemente vaya) y que piensa estudiar en el extranjero (りゅうがく したい).',
          ),
          ex.listenChoice(
            'バス が 来ない ので、 くるま が ひつよう です。',
            [
              'バス が 来ない ので、 くるま は ふべん です。',
              'バス が 来る ので、 くるま は ひつよう じゃ ありません。',
              'でんしゃ が 来ない ので、 くるま が ひつよう です。',
            ],
            ['ja-p-node', 'ja-hitsuyou'],
            { id: 'ja.ex.55wcfhy308qrw2' },
          ),
          question(
            'ja.ex.qi9qsibjadx7cw',
            KURUMA,
            '¿Por qué Yui necesita un auto?',
            'Porque la estación está lejos y casi no pasan autobuses.',
            [
              'Porque los trenes son caros.',
              'Porque trabaja en otra ciudad.',
              'Porque no le gusta caminar.',
            ],
            ['ja-p-node', 'ja-hitsuyou'],
            'Yui escribe que la estación está lejos (えき から とおい) y «バス も あまり 来ない ので、 くるま が ひつよう です».',
          ),
          question(
            'ja.ex.7lzfq7yzz10kgp',
            KURUMA,
            '¿Qué piensa Kenta?',
            'Que la bicicleta es mejor que el auto.',
            ['Que el auto es necesario.', 'Que el autobús es práctico.', 'Que la bicicleta es peligrosa.'],
            ['ja-hantai'],
            'Kenta está en contra del auto (くるま に はんたい) y cree que la bicicleta es mejor (じてんしゃ の ほう が いい).',
          ),
          ex.fillBlank(
            'しけん が あります。 ___、 きょう は あそびません。',
            'Tengo examen. Por eso hoy no salgo.',
            'だから',
            ['ので', 'から', 'より'],
            ['ja-dakara'],
            {
              id: 'ja.ex.60kq40awn9iolm',
              explanation:
                'だから empieza una frase nueva: «por eso». ので y から van pegados después de la razón, no al principio.',
            },
          ),
          ex.translateWrite('¿Por qué estás en contra?', 'どうして はんたい です か？', ['ja-doushite', 'ja-hantai'], {
            id: 'ja.ex.lm8rrx6239o5zt',
            acceptedAnswers: ['なぜ はんたい です か？'],
          }),
          ex.shortAnswer(
            '日本 は あんぜん だ と おもいます か？',
            '¿Crees que Japón es seguro? (Responde que sí, que crees que es muy seguro.)',
            'はい、 とても あんぜん だ と おもいます。',
            [
              'とても あんぜん だ と おもいます。',
              'はい、 あんぜん だ と おもいます。',
              'はい、 とても あんぜん です。',
            ],
            ['ja-anzen'],
            { id: 'ja.ex.pm4brq8elhfjqr' },
          ),
        ],
      },
    ],
  },
};
