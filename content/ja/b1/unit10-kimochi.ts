import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, JA_B1_RATE, question, reading, w } from '../helpers';

/**
 * Japonés B1 U10 «Sentimientos» (docs/JA_B1.md): adjetivos de emoción (かなしい, さびしい, くやしい,
 * はずかしい; para lo que siente otro, raíz + そう: かなしそう), 〜て しまいました (algo que se completó
 * sin querer, con lamento; coloquial 〜ちゃった), のに (queja o sorpresa: «y eso que…»), かもしれません
 * (quizás; llano かもしれない / かも) y las relaciones: こいびと, けんか, なかなおり, わかれます, あやまります.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const TEGAMI = reading(
  'ja.stim.b1-u10-tegami',
  'email',
  'María volvió a México y le escribe a su amiga Sakura.',
  [
    'さくら さん、 げんき です か？',
    'わたし は メキシコ に かえって、 かぞく に あえて うれしい です。',
    'でも、 日本 の ともだち に あえない ので、 ときどき さびしい です。',
    'くうこう で は、 たくさん なきました。',
    'さくら さん の やさしい こころ を ずっと わすれません。',
    'また 日本 で あいましょう！',
  ],
  { from: 'マリア', to: 'さくら' },
);

const WASUREMONO = dialogue(
  'ja.stim.b1-u10-wasuremono',
  'En la oficina: Sato tiene un problema antes de una reunión.',
  [
    ['田中', '佐藤 さん、 げんき が ない です ね。 どう しました か？'],
    ['佐藤', 'あの、 会議 の しりょう を いえ に わすれて しまいました。'],
    ['田中', '会議 は 10時 から です よ。 いま から かえったら、 まにあいません ね。'],
    ['佐藤', 'はい。 ほんとうに こまりました。'],
    ['田中', 'きのう の メール に しりょう が ありました よ。 それ を つかいましょう。'],
    ['佐藤', 'そう でした ね！ よかった。'],
    ['田中', 'つぎ から ちゅうい して ください ね。'],
    ['佐藤', 'はい。 すみません でした。'],
  ],
  JA_B1_RATE,
);

const KENKA = dialogue(
  'ja.stim.b1-u10-kenka',
  'Dos amigas, Yui y Sakura, hablan en estilo llano.',
  [
    ['ゆい', 'さくら、 げんき ない ね。 どう した の？'],
    ['さくら', 'きのう、 はると と けんか しちゃった。'],
    ['ゆい', 'どうして？'],
    ['さくら', 'わたし の たんじょうび だった のに、 はると が やくそく を わすれちゃった の。'],
    ['ゆい', 'それ は かなしい ね。 はると は あやまった？'],
    ['さくら', 'うん、 すぐ あやまって くれた。 でも、 まだ ちょっと くやしい。'],
    ['ゆい', 'はやく なかなおり した ほう が いい よ。'],
    ['さくら', 'そう だ ね。 きょう の よる、 でんわ する。'],
  ],
  JA_B1_RATE,
);

const NIKKI = reading(
  'ja.stim.b1-u10-nikki',
  'post',
  'Ayaka cuenta en una red social un día complicado.',
  [
    'きょう は ほんとうに こまりました。',
    'あさ、 でんしゃ の なか で スマホ を なくして しまいました。',
    'えき で きいても、 ありませんでした。',
    'もう ない かもしれない と おもって、 なみだ が でそう でした。',
    'でも、 よる けいさつ から でんわ が ありました。',
    'スマホ は つぎ の えき に あった そう です。',
    'ほんとうに ほっと しました。',
  ],
  { from: 'あやか' },
);

export const JA_B1_U10: JaUnitDef = {
  names: ['田中', '佐藤', 'さくら', 'ゆい', 'はると', 'けんた', 'あやか', 'マリア'],
  support: ['しちゃった', 'わすれちゃった', '食べちゃった', 'かもしれない', 'かも'],
  readings: { 田中: 'Tanaka', 佐藤: 'Satō', 食べちゃった: 'tabechatta' },
  unit: {
    position: 10,
    title: 'Sentimientos',
    titleEn: 'わすれて しまいました',
    description:
      'Hablar de lo que sientes (かなしい, さびしい, くやしい, はずかしい), lamentar lo que pasó sin querer con て しまいました, quejarte con のに, decir «quizás» con かもしれません y contar peleas y reconciliaciones.',
    emoji: '💔',
    objective:
      'Puedes expresar tus sentimientos, lamentar algo que hiciste sin querer, quejarte de lo que no salió como esperabas y hablar de peleas y reconciliaciones.',
    grammar: {
      title: '〜て しまいました · のに · かもしれません',
      explanation:
        'Forma て + しまいました dice que algo se completó y suma lamento o «sin querer»: わすれて しまいました (me olvidé, ¡qué lástima!). Entre amigos se acorta: わすれちゃった. のに une dos ideas cuando el resultado no es el esperado y suena a queja o sorpresa: やくそく した のに、 来ませんでした (y eso que lo prometió, no vino). No es un «aunque» neutro. かもしれません (llano: かもしれない, muy coloquial: かも) va después de la forma llana y dice «quizás, puede que»: あめ が ふる かもしれません. Los adjetivos de emoción (かなしい, さびしい) se usan para lo que sientes tú; para otra persona, raíz + そう: かなしそう です.',
      examples: [
        { target: 'でんしゃ に かさ を わすれて しまいました。', base: 'Me olvidé el paraguas en el tren (¡qué lástima!).' },
        { target: 'やくそく した のに、 けんた さん は 来ませんでした。', base: 'Kenta no vino, y eso que lo prometió.' },
        { target: 'あした は あめ が ふる かもしれません。', base: 'Puede que mañana llueva.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U10). Sin revisión nativa: revisar la naturalidad de «かなしそう です ね» dicho directamente a la persona (frente a «げんき ない ね»), la traducción de くやしい como «frustrado, qué rabia», «こころ が やさしい» (frente a やさしい ひと), «くうこう で は、 たくさん なきました» en un correo a una amiga, «たんじょうび だった のに、 … わすれちゃった の» en habla femenina casual, la secuencia «なみだ が でそう でした», la elección de ちゃった sólo en los diálogos casuales y «ほっと しました» con まにあって.',
    },
    words: [
      w(
        'ja-kimochi',
        'きもち',
        'kimochi',
        'sentimiento',
        'その きもち、 よく わかります。',
        'Entiendo muy bien ese sentimiento.',
        [],
        { emoji: '💗', acceptedTranslations: ['sensación', 'lo que uno siente'] },
      ),
      w(
        'ja-kanashii',
        'かなしい',
        'kanashii',
        'triste',
        'ともだち が ひっこして、 かなしい です。',
        'Mi amigo se mudó y estoy triste.',
        ['i-adjective'],
        { emoji: '😢' },
      ),
      w(
        'ja-sabishii',
        'さびしい',
        'sabishii',
        'solo, con soledad',
        'かぞく が とおく に いる ので、 さびしい です。',
        'Como mi familia está lejos, me siento solo.',
        ['i-adjective'],
        { acceptedTranslations: ['solitario', 'me siento solo'] },
      ),
      w(
        'ja-kuyashii',
        'くやしい',
        'kuyashii',
        'frustrado, qué rabia',
        'がんばった のに、 できなくて くやしい です。',
        'Me esforcé y no pude: qué rabia.',
        ['i-adjective'],
        { acceptedTranslations: ['frustrante', 'da rabia'] },
      ),
      w(
        'ja-hazukashii',
        'はずかしい',
        'hazukashii',
        'que da vergüenza',
        'たくさん の ひと の まえ で うたって、 はずかしかった です。',
        'Canté delante de mucha gente y me dio vergüenza.',
        ['i-adjective'],
        { emoji: '😳', acceptedTranslations: ['avergonzado', 'me da vergüenza'] },
      ),
      w(
        'ja-koibito',
        'こいびと',
        'koibito',
        'pareja (novio o novia)',
        'あね の こいびと は やさしい ひと です。',
        'La pareja de mi hermana es una persona amable.',
        [],
        { emoji: '💑', acceptedTranslations: ['novio', 'novia', 'pareja'] },
      ),
      w(
        'ja-kenka',
        'けんか',
        'kenka',
        'pelea, discusión',
        'きのう おとうと と けんか しました。',
        'Ayer me peleé con mi hermano menor.',
        [],
        { acceptedTranslations: ['pelea', 'discusión'] },
      ),
      w(
        'ja-nakanaori',
        'なかなおり',
        'nakanaori',
        'reconciliación',
        'けんか の あと で、 すぐ なかなおり しました。',
        'Después de la pelea, hicimos las paces enseguida.',
        [],
        { emoji: '🤝', acceptedTranslations: ['hacer las paces'] },
      ),
      w(
        'ja-wakaremasu',
        'わかれます',
        'wakaremasu',
        'separarse, terminar (una relación)',
        'さくら さん は こいびと と わかれました。',
        'Sakura terminó con su pareja.',
        ['verb-ichidan'],
        { acceptedTranslations: ['separarse', 'despedirse'] },
      ),
      w(
        'ja-ayamarimasu',
        'あやまります',
        'ayamarimasu',
        'pedir perdón',
        'わたし が わるかった ので、 あやまりました。',
        'Como la culpa fue mía, pedí perdón.',
        ['verb-godan'],
        { acceptedTranslations: ['disculparse'] },
      ),
      w(
        'ja-shimaimasu',
        'しまいます',
        'shimaimasu',
        'acabar (〜て しまいます)',
        'でんしゃ に かさ を わすれて しまいました。',
        'Me olvidé el paraguas en el tren (sin querer).',
        ['verb-godan'],
        { acceptedTranslations: ['terminar'] },
      ),
      w(
        'ja-p-noni',
        'のに',
        'noni',
        'aunque, y eso que',
        'やくそく した のに、 けんた さん は 来ませんでした。',
        'Kenta no vino, y eso que lo prometió.',
        ['particle'],
        { acceptedTranslations: ['a pesar de que'] },
      ),
      w(
        'ja-kamoshiremasen',
        'かもしれません',
        'kamoshiremasen',
        'quizás, puede que',
        'あした は あめ が ふる かもしれません。',
        'Puede que mañana llueva.',
        ['expression'],
        { acceptedTranslations: ['puede ser', 'tal vez'] },
      ),
      w(
        'ja-hotto',
        'ほっと',
        'hotto',
        'con alivio',
        'しけん が おわって、 ほっと しました。',
        'Terminó el examen y me sentí aliviado.',
        [],
        { emoji: '😮‍💨', acceptedTranslations: ['aliviado', 'alivio'] },
      ),
      w(
        'ja-namida',
        'なみだ',
        'namida',
        'lágrima',
        'えいが を 見て、 なみだ が でました。',
        'Vi la película y se me salieron las lágrimas.',
        [],
        { emoji: '💧', acceptedTranslations: ['lágrimas'] },
      ),
      w(
        'ja-kokoro',
        'こころ',
        'kokoro',
        'corazón (sentimientos)',
        'あの ひと は こころ が やさしい です。',
        'Esa persona tiene buen corazón.',
        [],
        { emoji: '❤️', acceptedTranslations: ['corazón', 'alma'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'かなしい・さびしい',
        objective: 'Decir cómo te sientes y entender cómo se siente otra persona.',
        intro: {
          explanation:
            'Los adjetivos de emoción (かなしい triste, さびしい solo, うれしい contento) se usan para lo que sientes tú: さびしい です (me siento solo). Para lo que siente otra persona, el japonés no afirma lo que hay en su cabeza: usa raíz + そう (かなしそう, «se ve triste»). きもち es «sentimiento» y こころ, «corazón» en el sentido de los sentimientos; なみだ es «lágrima»: なみだ が でました (se me salieron las lágrimas).',
          examples: [
            { target: 'かぞく が とおく に いる ので、 さびしい です。', base: 'Como mi familia está lejos, me siento solo.' },
            { target: 'けんた さん は きょう かなしそう です ね。', base: 'Kenta hoy se ve triste, ¿no?' },
          ],
        },
        takeaways: [
          'Puedes decir que estás triste o que te sientes solo.',
          'Puedes decir cómo se ve otra persona con raíz + そう.',
        ],
        exercises: [
          ex.translationChoice(
            'かなしい',
            'triste',
            ['contento', 'cansado', 'ocupado'],
            ['ja-kanashii'],
            { id: 'ja.ex.lc2k4jwnqrxs3z' },
          ),
          ex.translationChoice(
            'さびしい',
            'solo, con soledad',
            ['tranquilo', 'divertido', 'difícil'],
            ['ja-sabishii'],
            { id: 'ja.ex.estt9p9b1sdydr' },
          ),
          ex.matchPairs(
            [
              ['きもち', 'sentimiento'],
              ['こころ', 'corazón (sentimientos)'],
              ['なみだ', 'lágrima'],
              ['かなしい', 'triste'],
            ],
            ['ja-kimochi', 'ja-kokoro', 'ja-namida'],
            { id: 'ja.ex.0hxj4xm3ey0c23' },
          ),
          ex.listenChoice(
            'ともだち が ひっこして、 さびしい です。',
            [
              'ともだち が ひっこして、 かなしい です。',
              'かぞく が ひっこして、 さびしい です。',
              'ともだち が 来て、 うれしい です。',
            ],
            ['ja-sabishii', 'ja-kanashii'],
            { id: 'ja.ex.s79vuvxxil7md4' },
          ),
          ex.fillBlank(
            'えいが を 見て、 ___ が でました。',
            'Vi la película y se me salieron las lágrimas.',
            'なみだ',
            ['こころ', 'きもち', 'ゆめ'],
            ['ja-namida'],
            { id: 'ja.ex.7lfn48tgoquc5e', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'けんた さん、 きょう は ___ です ね。 どう しました か？',
            'Kenta, hoy se te ve triste. ¿Qué te pasó?',
            'かなしそう',
            ['かなしい', 'かなしく', 'かなしかった'],
            ['ja-kanashii'],
            {
              id: 'ja.ex.937pyglc4znl63',
              explanation:
                'Para lo que siente otra persona se usa raíz + そう: かなしそう です (se te ve triste). かなしい です suena a que sabes lo que siente por dentro.',
            },
          ),
          question(
            'ja.ex.ayo1czfzo87ly6',
            TEGAMI,
            '¿Por qué María se siente sola a veces?',
            'Porque no puede ver a sus amigos de Japón.',
            [
              'Porque su familia está lejos.',
              'Porque no tiene trabajo en México.',
              'Porque Sakura no le escribe.',
            ],
            ['ja-sabishii'],
            'María escribe «日本 の ともだち に あえない ので、 ときどき さびしい です»: como no puede ver a sus amigos de Japón, a veces se siente sola.',
          ),
          question(
            'ja.ex.vac8hv1rt4pj38',
            TEGAMI,
            '¿Qué cuenta María del aeropuerto?',
            'Que lloró mucho.',
            ['Que perdió el avión.', 'Que vio a Sakura.', 'Que estaba contenta.'],
            ['ja-kokoro'],
            'Dice «くうこう で は、 たくさん なきました»: en el aeropuerto lloró mucho.',
          ),
          ex.translateWrite('Me siento solo.', 'さびしい です。', ['ja-sabishii'], {
            id: 'ja.ex.w49p0nch4hmut1',
            acceptedAnswers: ['わたし は さびしい です。', 'さびしい。'],
          }),
          ex.shortAnswer(
            'その えいが を 見て、 どんな きもち でした か？',
            'Al ver esa película, ¿cómo te sentiste? (Responde: estaba triste.)',
            'かなしかった です。',
            ['とても かなしかった です。', 'かなしかった。'],
            ['ja-kanashii', 'ja-kimochi'],
            { id: 'ja.ex.hcievov2r3kmuy' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'わすれて しまいました',
        objective: 'Lamentar algo que pasó o que hiciste sin querer con て しまいました.',
        intro: {
          explanation:
            'Forma て + しまいました dice que algo se completó y casi siempre suma lamento o «sin querer»: さいふ を なくして しまいました (perdí la billetera, ¡qué mal!). Entre amigos se acorta: て しまった → ちゃった (わすれちゃった, 食べちゃった). くやしい es la rabia o la frustración cuando algo no sale y sentías que podías lograrlo.',
          examples: [
            { target: 'さいふ を なくして しまいました。', base: 'Perdí la billetera (¡qué mal!).' },
            { target: 'ケーキ を ぜんぶ 食べちゃった。', base: 'Me comí todo el pastel (sin querer).' },
          ],
        },
        takeaways: [
          'Puedes contar algo que hiciste sin querer con て しまいました.',
          'Puedes reconocer ちゃった en una conversación entre amigos.',
        ],
        exercises: [
          ex.translationChoice(
            'しまいます',
            'acabar (〜て しまいます)',
            ['empezar', 'esperar', 'prometer'],
            ['ja-shimaimasu'],
            { id: 'ja.ex.umpnefi34urrtu' },
          ),
          ex.fillBlank(
            'でんしゃ に かさ を わすれて ___。',
            'Me olvidé el paraguas en el tren (sin querer).',
            'しまいました',
            ['いました', 'ください', 'あげました'],
            ['ja-shimaimasu'],
            {
              id: 'ja.ex.pq46rpo3ygyqhs',
              explanation:
                'て しまいました suma «sin querer» o lamento a lo que pasó: わすれて しまいました.',
            },
          ),
          ex.listenChoice(
            'さいふ を なくして しまいました。',
            [
              'さいふ を わすれて しまいました。',
              'けいたい を なくして しまいました。',
              'さいふ を なくして いました。',
            ],
            ['ja-shimaimasu'],
            { id: 'ja.ex.ppuuhkzi1weswo' },
          ),
          ex.fillBlank(
            'ともだち の かさ を ___ しまいました。',
            'Rompí (sin querer) el paraguas de mi amigo.',
            'こわして',
            ['こわした', 'こわす', 'こわします'],
            ['ja-shimaimasu'],
            {
              id: 'ja.ex.6vkc1m7viwda7p',
              explanation: 'しまいます va después de la forma て: こわして しまいました.',
            },
          ),
          ex.fillBlank(
            'ケーキ を ぜんぶ ___。',
            '(Entre amigos) Me comí todo el pastel (sin querer).',
            '食べちゃった',
            ['食べたかった', '食べられた', '食べさせた'],
            ['ja-shimaimasu'],
            {
              id: 'ja.ex.q4l6bcbfs4748c',
              explanation:
                'ちゃった es la forma coloquial de て しまった: 食べて しまった → 食べちゃった.',
            },
          ),
          ex.translationChoice(
            'くやしい',
            'frustrado, qué rabia',
            ['aliviado', 'aburrido', 'tranquilo'],
            ['ja-kuyashii'],
            { id: 'ja.ex.x26cse1qa0g9tu' },
          ),
          question(
            'ja.ex.86n7ippszk8uiv',
            WASUREMONO,
            '¿Qué le pasó a Sato?',
            'Olvidó en su casa los documentos de la reunión.',
            [
              'Llegó tarde a la reunión.',
              'Borró el correo de ayer.',
              'Se olvidó de que tenía una reunión.',
            ],
            ['ja-shimaimasu'],
            'Sato dice «会議 の しりょう を いえ に わすれて しまいました»: dejó en casa los documentos de la reunión, sin querer.',
          ),
          question(
            'ja.ex.do0vfrk1i4kgjq',
            WASUREMONO,
            '¿Cómo resuelven el problema?',
            'Usan los documentos que estaban en el correo de ayer.',
            [
              'Sato vuelve a su casa a buscarlos.',
              'Pasan la reunión a otro día.',
              'Tanaka hace los documentos otra vez.',
            ],
            ['ja-shimaimasu'],
            'Tanaka dice «きのう の メール に しりょう が ありました よ。 それ を つかいましょう»: los documentos estaban en el correo de ayer.',
          ),
          ex.translateWrite(
            'Me olvidé la billetera (sin querer).',
            'さいふ を わすれて しまいました。',
            ['ja-shimaimasu'],
            { id: 'ja.ex.aukuwe7w3ehv6c', acceptedAnswers: ['さいふ を わすれちゃった。'] },
          ),
          ex.shortAnswer(
            'でんしゃ に まにあいませんでした。 どんな きもち です か？',
            'No llegaste a tiempo al tren. ¿Cómo te sientes? (Responde: me da rabia.)',
            'くやしい です。',
            ['とても くやしい です。', 'くやしい。'],
            ['ja-kuyashii'],
            { id: 'ja.ex.92xnwcfnuh9w53' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'のに',
        objective: 'Quejarte o mostrar sorpresa cuando algo no sale como esperabas con のに.',
        intro: {
          explanation:
            'のに une dos ideas cuando el resultado no es el esperado, y casi siempre suena a queja, sorpresa o pena: «y eso que…». Va después de la forma llana: やくそく した のに. Con adjetivos -na, な: ゆうめいな のに. No es un «aunque» neutro: para una simple oposición se usa でも o けど. はずかしい es «que da vergüenza»: lo que sientes cuando te equivocas delante de otros.',
          examples: [
            { target: 'やくそく した のに、 けんた さん は 来ませんでした。', base: 'Kenta no vino, y eso que lo prometió.' },
            { target: 'あの レストラン は ゆうめいな のに、 おいしくない です。', base: 'Ese restaurante es famoso y, sin embargo, no es rico.' },
          ],
        },
        takeaways: [
          'Puedes quejarte de algo que no salió como esperabas con のに.',
          'Puedes decir que algo te da vergüenza o rabia.',
        ],
        exercises: [
          ex.translationChoice(
            'のに',
            'aunque, y eso que',
            ['porque', 'por eso', 'cuando'],
            ['ja-p-noni'],
            { id: 'ja.ex.7pt8mzvfuyk6j1' },
          ),
          ex.fillBlank(
            'やくそく した ___、 けんた さん は 来ませんでした。',
            'Kenta no vino, y eso que lo prometió.',
            'のに',
            ['ので', 'から', 'だから'],
            ['ja-p-noni'],
            {
              id: 'ja.ex.83kvd8jmiwzlzk',
              explanation:
                'のに une una idea con un resultado que no se esperaba (y molesta). ので y から dan una razón: aquí no tendría sentido.',
            },
          ),
          ex.listenChoice(
            'たくさん べんきょう した のに、 しけん が できなかった。',
            [
              'たくさん べんきょう した ので、 しけん が できた。',
              'たくさん れんしゅう した のに、 しけん が できなかった。',
              'たくさん べんきょう した のに、 しけん が なかった。',
            ],
            ['ja-p-noni', 'ja-kuyashii'],
            { id: 'ja.ex.v9hfm92jfjvicn' },
          ),
          ex.translationChoice(
            'はずかしい',
            'que da vergüenza',
            ['aburrido', 'peligroso', 'cansado'],
            ['ja-hazukashii'],
            { id: 'ja.ex.y7rk006n8ld6x9' },
          ),
          ex.fillBlank(
            'ひと の まえ で うたう の は ___ です。',
            'Me da vergüenza cantar delante de la gente.',
            'はずかしい',
            ['かなしい', 'さびしい', 'くやしい'],
            ['ja-hazukashii'],
            { id: 'ja.ex.qylhpaq48yzurb', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'あの レストラン は ___ のに、 おいしくない です。',
            'Ese restaurante es famoso y, sin embargo, no es rico.',
            'ゆうめいな',
            ['ゆうめい', 'ゆうめいに', 'ゆうめいで'],
            ['ja-p-noni'],
            {
              id: 'ja.ex.yqhgy3mio80a7t',
              explanation: 'Con adjetivos -na, のに lleva な: ゆうめいな のに.',
            },
          ),
          ex.matchPairs(
            [
              ['のに', 'y eso que'],
              ['はずかしい', 'que da vergüenza'],
              ['くやしい', 'qué rabia'],
              ['さびしい', 'solo, con soledad'],
            ],
            ['ja-p-noni', 'ja-hazukashii', 'ja-kuyashii'],
            { id: 'ja.ex.10jc9w03bkaged' },
          ),
          ex.orderWords(
            'やくそく した のに けんた さん は 来ませんでした',
            'Kenta no vino, y eso que lo prometió.',
            ['ja-p-noni'],
            { id: 'ja.ex.g4i3yc0uhhwbi2' },
          ),
          ex.translateWrite('Me dio vergüenza.', 'はずかしかった です。', ['ja-hazukashii'], {
            id: 'ja.ex.37kflahubt9v71',
            acceptedAnswers: ['とても はずかしかった です。', 'はずかしかった。'],
          }),
          ex.translateWrite(
            'Me esforcé y no pude (¡qué rabia!).',
            'がんばった のに、 できませんでした。',
            ['ja-p-noni'],
            {
              id: 'ja.ex.9h7pgw7339tdn2',
              acceptedAnswers: ['がんばった のに、 できなかった。', 'がんばった のに、 できなかった です。'],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'けんか と なかなおり',
        objective: 'Hablar de peleas, disculpas, reconciliaciones y separaciones.',
        intro: {
          explanation:
            'こいびと es la pareja (novio o novia). Con と se dice con quién: こいびと と けんか しました (me peleé con mi pareja), ともだち と なかなおり しました (hice las paces con mi amigo), こいびと と わかれました (terminé con mi pareja). あやまります es «pedir perdón»: ともだち に あやまりました. Entre amigos, en estilo llano: けんか しちゃった, あやまった？',
          examples: [
            { target: 'きのう こいびと と けんか しました。', base: 'Ayer me peleé con mi pareja.' },
            { target: 'けんか の あと で、 すぐ なかなおり しました。', base: 'Después de la pelea, hicimos las paces enseguida.' },
          ],
        },
        takeaways: [
          'Puedes contar una pelea y una reconciliación.',
          'Puedes decir que pediste perdón o que alguien terminó una relación.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['こいびと', 'pareja (novio o novia)'],
              ['けんか', 'pelea, discusión'],
              ['なかなおり', 'reconciliación'],
              ['わかれます', 'separarse'],
            ],
            ['ja-koibito', 'ja-kenka', 'ja-nakanaori', 'ja-wakaremasu'],
            { id: 'ja.ex.g0yxt2xyn2jjr5' },
          ),
          ex.translationChoice(
            'あやまります',
            'pedir perdón',
            ['agradecer', 'prometer', 'perdonar'],
            ['ja-ayamarimasu'],
            { id: 'ja.ex.ku08mvp5qcq0bj' },
          ),
          ex.listenChoice(
            'あに は こいびと と わかれて しまいました。',
            [
              'あに は こいびと と けんか して しまいました。',
              'あね は こいびと と わかれて しまいました。',
              'あに は こいびと と けっこん しました。',
            ],
            ['ja-koibito', 'ja-wakaremasu'],
            { id: 'ja.ex.chobqri9pcn4pa' },
          ),
          ex.fillBlank(
            'わたし が わるかった ので、 すぐ ___。',
            'Como la culpa fue mía, pedí perdón enseguida.',
            'あやまりました',
            ['ゆるしました', 'おこりました', 'わかれました'],
            ['ja-ayamarimasu'],
            { id: 'ja.ex.83m7d1jwkrdkbp', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'けんか の あと で、 ふたり は すぐ ___ しました。',
            'Después de la pelea, los dos hicieron las paces enseguida.',
            'なかなおり',
            ['こいびと', 'なみだ', 'きもち'],
            ['ja-nakanaori', 'ja-kenka'],
            { id: 'ja.ex.amropzg0w8inkd', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.0pur8j9a8jthe6',
            KENKA,
            '¿Por qué se pelearon Sakura y Haruto?',
            'Porque Haruto olvidó lo que había prometido para el cumpleaños de Sakura.',
            [
              'Porque Sakura olvidó el cumpleaños de Haruto.',
              'Porque Haruto llegó tarde a una cita.',
              'Porque Sakura no contestó el teléfono.',
            ],
            ['ja-kenka', 'ja-p-noni'],
            'Sakura dice «わたし の たんじょうび だった のに、 はると が やくそく を わすれちゃった の»: era su cumpleaños y Haruto se olvidó de lo prometido.',
          ),
          question(
            'ja.ex.pduqfzprotei5j',
            KENKA,
            '¿Haruto pidió perdón?',
            'Sí, enseguida, pero Sakura todavía siente un poco de rabia.',
            [
              'No, y Sakura está muy enojada.',
              'Sí, y Sakura ya no siente nada.',
              'No, porque Sakura no quiere hablar con él.',
            ],
            ['ja-ayamarimasu', 'ja-kuyashii'],
            'Sakura cuenta «すぐ あやまって くれた。 でも、 まだ ちょっと くやしい»: pidió perdón enseguida, pero a ella todavía le da un poco de rabia.',
          ),
          ex.orderWords(
            'きのう こいびと と けんか しました',
            'Ayer me peleé con mi pareja.',
            ['ja-koibito', 'ja-kenka'],
            { id: 'ja.ex.ec84ds8ex3pcvm' },
          ),
          ex.translateWrite(
            'Hice las paces con mi pareja.',
            'こいびと と なかなおり しました。',
            ['ja-koibito', 'ja-nakanaori'],
            { id: 'ja.ex.h5fh4c7wnpxnn5' },
          ),
          ex.shortAnswer(
            'ともだち と けんか したら、 どう します か？',
            'Si te peleas con un amigo, ¿qué haces? (Responde: pido perdón enseguida.)',
            'すぐ あやまります。',
            ['あやまります。', 'すぐ ともだち に あやまります。'],
            ['ja-ayamarimasu', 'ja-kenka'],
            { id: 'ja.ex.wc4lphc0nmg8ne' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'かもしれません',
        objective: 'Decir que algo quizás pase con かもしれません y contar un alivio con ほっと.',
        intro: {
          explanation:
            'かもしれません va después de la forma llana y dice «quizás, puede que»: 来ない かもしれません (puede que no venga). Es menos seguro que でしょう. En estilo llano es かもしれない, y entre amigos, solo かも. ほっと します es sentir alivio cuando pasa una preocupación: しけん が おわって、 ほっと しました.',
          examples: [
            { target: 'けんた さん は きょう 来ない かもしれません。', base: 'Puede que Kenta no venga hoy.' },
            { target: 'でんしゃ に まにあって、 ほっと しました。', base: 'Llegué a tiempo al tren y respiré aliviado.' },
          ],
        },
        takeaways: [
          'Puedes decir que algo quizás pase con かもしれません.',
          'Puedes contar que sentiste alivio con ほっと しました.',
        ],
        exercises: [
          ex.translationChoice(
            'かもしれません',
            'quizás, puede que',
            ['seguro, sin duda', 'por eso', 'todavía no'],
            ['ja-kamoshiremasen'],
            { id: 'ja.ex.6qet3xw0e7ubzn' },
          ),
          ex.fillBlank(
            'あした は あめ が ふる ___。',
            'Puede que mañana llueva.',
            'かもしれません',
            ['つもり です', 'ください', 'まえ に'],
            ['ja-kamoshiremasen'],
            {
              id: 'ja.ex.ad3lxk569j58zd',
              explanation: 'かもしれません va después de la forma llana (ふる) y dice «puede que».',
            },
          ),
          ex.listenChoice(
            'けんた さん は きょう 来ない かもしれません。',
            [
              'けんた さん は きょう 来る かもしれません。',
              'けんた さん は あした 来ない かもしれません。',
              'けんた さん は きょう 来ない と おもいます。',
            ],
            ['ja-kamoshiremasen'],
            { id: 'ja.ex.xi9q2pya7gsv82' },
          ),
          ex.fillBlank(
            'でんしゃ に まにあって、 ___ しました。',
            'Llegué a tiempo al tren y respiré aliviado.',
            'ほっと',
            ['なみだ', 'けんか', 'なかなおり'],
            ['ja-hotto'],
            { id: 'ja.ex.acrugcflxg4o69', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'いそがしい から、 あした の パーティー は 行けない ___。',
            '(Entre amigos) Como estoy ocupado, quizás no pueda ir a la fiesta de mañana.',
            'かも',
            ['のに', 'まで', 'より'],
            ['ja-kamoshiremasen'],
            {
              id: 'ja.ex.js26lyqfmt0pm3',
              explanation: 'Entre amigos, かもしれない se acorta a かも: 行けない かも (quizás no pueda ir).',
            },
          ),
          question(
            'ja.ex.r8r8g53bjrd6nh',
            KENKA,
            '¿Qué le aconseja Yui a Sakura?',
            'Que hagan las paces pronto.',
            ['Que termine con Haruto.', 'Que no le hable por un tiempo.', 'Que le compre un regalo.'],
            ['ja-nakanaori'],
            'Yui dice «はやく なかなおり した ほう が いい よ»: mejor hacer las paces pronto.',
          ),
          question(
            'ja.ex.15pabgtgghk2vb',
            NIKKI,
            '¿Qué le pasó a Ayaka por la mañana?',
            'Perdió el celular en el tren.',
            [
              'Se olvidó el celular en casa.',
              'Llegó tarde a la estación.',
              'Se peleó con un amigo en el tren.',
            ],
            ['ja-shimaimasu'],
            'Ayaka escribe «でんしゃ の なか で スマホ を なくして しまいました»: perdió el celular en el tren.',
          ),
          question(
            'ja.ex.nilgv4jahuyu0l',
            NIKKI,
            '¿Cómo terminó el día de Ayaka?',
            'Aliviada: el celular estaba en la estación siguiente.',
            [
              'Triste: el celular no apareció.',
              'Enojada con la policía.',
              'Aliviada: lo encontró en su casa.',
            ],
            ['ja-hotto', 'ja-kamoshiremasen'],
            'La policía la llamó: «スマホ は つぎ の えき に あった そう です», y ella dice «ほんとうに ほっと しました».',
          ),
          ex.translateWrite(
            'Puede que mañana llueva.',
            'あした は あめ が ふる かもしれません。',
            ['ja-kamoshiremasen'],
            { id: 'ja.ex.xy7s4e8lljqydw', acceptedAnswers: ['あした あめ が ふる かもしれません。'] },
          ),
          ex.shortAnswer(
            'しけん が おわりました ね。 どんな きもち です か？',
            'Terminó el examen. ¿Cómo te sientes? (Responde: me sentí aliviado.)',
            'ほっと しました。',
            ['とても ほっと しました。', 'ほっと して います。'],
            ['ja-hotto'],
            { id: 'ja.ex.59q82kunjrfa3p' },
          ),
        ],
      },
    ],
  },
};
