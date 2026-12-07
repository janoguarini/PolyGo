import type { JaUnitDef } from '../../ja-course';
import { JA_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés B1 U1 «Recuerdos de la infancia» (docs/JA_B1.md §3): hablar de la infancia y de la escuela
 * con こども の ころ / 〜の とき, contar costumbres del pasado con よく + た y con 〜て いました, y el
 * estilo llano (普通形) entre amigos y familia: 食べた？ — うん、 食べた。 / ううん、 食べなかった。 Los
 * diálogos entre amigos van en estilo llano; los textos escritos y la charla con un compañero de
 * trabajo, en です / ます.
 * Diferencia con el español: el registro no va por tú / usted sino por la forma del verbo (行きます /
 * 行く); la pregunta llana no lleva か, sólo la entonación (行く？).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const KINOU = dialogue(
  'ja.stim.b1-u1-kinou',
  'Haruto y Yui, dos amigos, hablan del partido de fútbol de ayer.',
  [
    ['はると', 'ゆい、 きのう の サッカー、 見た？'],
    ['ゆい', 'うん、 見た よ。 おもしろかった ね。'],
    ['はると', 'ぼく は 見なかった。 しごと が あった から。'],
    ['ゆい', 'そう。 あした も ある よ。 いっしょに 見ない？'],
    ['はると', 'うん、 見る！ どこ で 見る？'],
    ['ゆい', 'わたし の いえ は どう？ 7時 に 来て。'],
    ['はると', 'わかった。 ありがとう！'],
  ],
  JA_B1_RATE,
);

const ARUBAMU = dialogue(
  'ja.stim.b1-u1-arubamu',
  'Kenta visita a su amiga Sakura y encuentra un álbum de fotos.',
  [
    ['けんた', 'さくら、 これ なに？ アルバム？'],
    ['さくら', 'うん。 こども の ころ の しゃしん だ よ。'],
    ['けんた', 'この 小さい こども、 さくら？'],
    ['さくら', 'うん。 しょうがっこう の とき。 この ころ は よく ないて いた。'],
    ['けんた', 'ほんとう？ どうして？'],
    ['さくら', 'あに が いつも わたし の おかし を 食べた から。'],
    ['けんた', 'なつかしい 思い出 だ ね。'],
  ],
  JA_B1_RATE,
);

const GAKKOU = dialogue(
  'ja.stim.b1-u1-gakkou',
  'Ayaka y Haruto, compañeros de universidad, recuerdan cómo eran en la escuela.',
  [
    ['あやか', 'はると は こうこう の とき、 どんな せいと だった？'],
    ['はると', 'あまり いい せいと じゃ なかった。 よく ちこく して いた。'],
    ['あやか', 'ほんとう？ べんきょう は？'],
    ['はると', 'べんきょう は きらい だった。 でも、 おんがく は すき だった。 まいにち ギター を ひいて いた よ。'],
    ['あやか', 'わたし は ちゅうがっこう から ずっと サッカー を して いた。'],
    ['はると', 'いま も する？'],
    ['あやか', 'ううん。 だいがく に はいって から、 ぜんぜん して いない。'],
  ],
  JA_B1_RATE,
);

const INAKA = reading(
  'ja.stim.b1-u1-inaka',
  'post',
  'Hiroshi escribe en su blog sobre el pueblo donde se crió.',
  [
    'わたし は いなか で そだちました。',
    'いえ の まえ に 大きい やま が あって、 なつ は まいにち ともだち と あそんで いました。',
    'しょうがっこう は 小さくて、 せいと は 20にん だけ でした。',
    'こうこう を でて、 東京 の だいがく に 行きました。',
    '東京 は べんり です が、 ときどき いなか の けしき が なつかしい です。',
    'こんど の なつやすみ は、 こども と いっしょに いなか に かえる つもり です。',
  ],
  { title: 'わたし の いなか', from: 'ひろし' },
);

const YUME = dialogue(
  'ja.stim.b1-u1-yume',
  'Tanaka conversa en la oficina con Diego, un compañero nuevo de México.',
  [
    ['田中', 'ディエゴ さん は どこ で そだちました か？'],
    ['ディエゴ', 'メキシコ の いなか です。 こども の ころ の ゆめ は 日本 に 行く こと でした。'],
    ['田中', 'そう です か。 日本 は どう です か？'],
    ['ディエゴ', 'たのしい です。 でも、 ときどき はは の りょうり が なつかしい です。'],
    ['田中', 'わかります。 わたし も りゅうがく の とき、 日本 の ごはん が なつかしかった です。'],
    ['ディエゴ', '田中 さん も りゅうがく した こと が あります か？'],
    ['田中', 'はい。 だいがく の とき、 スペイン で べんきょう しました。'],
  ],
  JA_B1_RATE,
);

export const JA_B1_U01: JaUnitDef = {
  names: ['はると', 'ゆい', 'けんた', 'さくら', 'あやか', 'ひろし', '田中', 'ディエゴ'],
  support: ['ぼく'],
  readings: {},
  unit: {
    position: 1,
    title: 'Recuerdos de la infancia',
    titleEn: '子どもの ころの 思い出',
    description:
      'Contar cómo eras de niño, qué hacías en la escuela y dónde te criaste, y hablar con amigos en estilo llano (行った？ — うん、 行った).',
    emoji: '📷',
    objective:
      'Puedes contar recuerdos de tu infancia y de la escuela, decir qué hacías a menudo y conversar con amigos en estilo llano.',
    grammar: {
      title: 'Estilo llano entre amigos · 〜の ころ · よく 〜た / 〜て いました',
      explanation:
        'Con amigos y familia se habla en estilo llano: el verbo va en forma de diccionario, た o ない (行く, 行った, 行かない) en lugar de ます, です pasa a だ o desaparece, y la pregunta no lleva か: sube la entonación (見た？). «Sí» y «no» informales son うん y ううん. Para la época de tu vida, こども の ころ o しょうがっこう の とき. Lo que hacías a menudo se cuenta con よく + pasado (よく ないた) o con 〜て いました / 〜て いた (まいにち サッカー を して いました).',
      examples: [
        { target: 'きのう の えいが、 見た？ — うん、 見た。', base: '¿Viste la película de ayer? — Sí, la vi.' },
        { target: 'こども の ころ、 よく うみ で およぎました。', base: 'De niño nadaba mucho en el mar.' },
        {
          target: 'しょうがっこう の とき、 まいにち サッカー を して いました。',
          base: 'En la primaria jugaba fútbol todos los días.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U1). Sin revisión nativa: revisar la naturalidad del estilo llano en los diálogos (そう。 あした も ある よ / いっしょに 見ない？ / わかった), ぼく como única forma de apoyo para el hablante varón, «この 小さい こども、 さくら？» (quizás más natural «この 小さい 子»), «なつかしい» aplicado a la comida de la madre y al paisaje del pueblo (¿mejor こいしい para personas?), «ゆめ は 日本 に 行く こと でした», «こうこう を でて» por terminar la preparatoria (¿そつぎょう?), el uso de よく + た frente a よく 〜て いた para la costumbre, y «こうこう» traducido como «preparatoria».',
    },
    words: [
      w(
        'ja-omoide',
        '思い出',
        'omoide',
        'recuerdo',
        'この アルバム に は たのしい 思い出 が たくさん あります。',
        'En este álbum hay muchos recuerdos bonitos.',
        [],
        { acceptedTexts: ['おもいで'], emoji: '🧸' },
      ),
      w(
        'ja-koro',
        'ころ',
        'koro',
        'época (cuando era…)',
        'こども の ころ、 よく やま で あそびました。',
        'De niño jugaba mucho en la montaña.',
        [],
        { acceptedTranslations: ['época', 'cuando era'] },
      ),
      w(
        'ja-mukashi',
        'むかし',
        'mukashi',
        'antes, hace mucho',
        'むかし、 この まち は とても しずか でした。',
        'Hace mucho, esta ciudad era muy tranquila.',
        [],
        { acceptedTranslations: ['hace mucho tiempo', 'antiguamente'] },
      ),
      w(
        'ja-natsukashii',
        'なつかしい',
        'natsukashii',
        'que da nostalgia',
        'この うた は なつかしい です ね。',
        'Esta canción da nostalgia, ¿verdad?',
        ['i-adjective'],
        { acceptedTranslations: ['nostálgico', 'entrañable'] },
      ),
      w(
        'ja-sodachimasu',
        'そだちます',
        'sodachimasu',
        'criarse, crecer',
        'わたし は 札幌 で そだちました。',
        'Me crié en Sapporo.',
        ['verb-godan'],
        { acceptedTranslations: ['criarse', 'crecer'] },
      ),
      w(
        'ja-shougakkou',
        'しょうがっこう',
        'shōgakkō',
        'escuela primaria',
        'いもうと は しょうがっこう の 学生 です。',
        'Mi hermana menor va a la primaria.',
        [],
        { emoji: '🎒', acceptedTranslations: ['primaria'] },
      ),
      w(
        'ja-chuugakkou',
        'ちゅうがっこう',
        'chūgakkō',
        'escuela secundaria',
        'ちゅうがっこう の とき、 ピアノ を ならって いました。',
        'En la secundaria tomaba clases de piano.',
        [],
        { acceptedTranslations: ['secundaria'] },
      ),
      w(
        'ja-koukou',
        'こうこう',
        'kōkō',
        'preparatoria',
        'あに は こうこう で サッカー を して いました。',
        'Mi hermano mayor jugaba fútbol en la preparatoria.',
        [],
        { acceptedTranslations: ['bachillerato', 'escuela media superior'] },
      ),
      w(
        'ja-daigaku',
        'だいがく',
        'daigaku',
        'universidad',
        'あね は 東京 の だいがく で べんきょう して います。',
        'Mi hermana mayor estudia en una universidad de Tokio.',
        [],
        { emoji: '🎓' },
      ),
      w(
        'ja-seito',
        'せいと',
        'seito',
        'alumno (de escuela)',
        'この しょうがっこう の せいと は とても げんき です。',
        'Los alumnos de esta primaria son muy alegres.',
        [],
        { acceptedTranslations: ['alumno', 'estudiante de escuela'] },
      ),
      w(
        'ja-inaka',
        'いなか',
        'inaka',
        'el campo, el pueblo',
        'なつやすみ は いなか に かえります。',
        'En las vacaciones de verano vuelvo a mi pueblo.',
        [],
        { emoji: '🌾', acceptedTranslations: ['campo', 'pueblo'] },
      ),
      w(
        'ja-un',
        'うん',
        'un',
        'sí (informal)',
        'あした 行く？ — うん、 行く。',
        '¿Vas mañana? — Sí, voy.',
        [],
        { acceptedTranslations: ['sí', 'ajá'] },
      ),
      w(
        'ja-uun',
        'ううん',
        'uun',
        'no (informal)',
        'コーヒー 飲む？ — ううん、 いま は いい。',
        '¿Tomas café? — No, ahora no, gracias.',
        [],
        { acceptedTranslations: ['no'] },
      ),
      w(
        'ja-nakimasu',
        'なきます',
        'nakimasu',
        'llorar',
        'いもうと が へや で ないて います。',
        'Mi hermana menor está llorando en su cuarto.',
        ['verb-godan'],
        { emoji: '😢' },
      ),
      w(
        'ja-yume',
        'ゆめ',
        'yume',
        'sueño (al dormir o meta)',
        'わたし の ゆめ は 日本 で はたらく こと です。',
        'Mi sueño es trabajar en Japón.',
        [],
        { acceptedTranslations: ['sueño'] },
      ),
      w(
        'ja-arubamu',
        'アルバム',
        'arubamu',
        'álbum de fotos',
        'はは と いっしょに むかし の アルバム を 見ました。',
        'Vi con mi madre el álbum de fotos de antes.',
        [],
        { emoji: '📔', acceptedTranslations: ['álbum'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'こども の ころ',
        objective: 'Hablar de tu infancia con こども の ころ, むかし y なつかしい.',
        intro: {
          explanation:
            'こども の ころ es «cuando era niño, en mi infancia»: ころ marca una época de la vida y va después de の (こども の ころ, だいがく の ころ). むかし es «antes, hace mucho». Lo que hacías a menudo se dice con よく + pasado: よく うみ で およぎました. なつかしい es un adjetivo -i que no tiene traducción exacta: lo que da una nostalgia agradable, como una canción o una foto vieja. 思い出 es «recuerdo» y アルバム, el álbum de fotos.',
          examples: [
            { target: 'こども の ころ、 よく うみ で およぎました。', base: 'De niño nadaba mucho en el mar.' },
            { target: 'この アルバム は なつかしい です ね。', base: 'Este álbum da nostalgia, ¿verdad?' },
          ],
        },
        takeaways: [
          'Puedes contar qué hacías de niño con こども の ころ y よく.',
          'Puedes decir que algo te da nostalgia con なつかしい.',
        ],
        exercises: [
          ex.translationChoice(
            '思い出',
            'recuerdo',
            ['sueño', 'álbum de fotos', 'opinión'],
            ['ja-omoide'],
            { id: 'ja.ex.0lds6xlgv0kfxb' },
          ),
          ex.translationChoice(
            'なつかしい',
            'que da nostalgia',
            ['que da miedo', 'aburrido', 'difícil'],
            ['ja-natsukashii'],
            { id: 'ja.ex.mmqw87ztrzgkwo' },
          ),
          ex.matchPairs(
            [
              ['むかし', 'antes, hace mucho'],
              ['ころ', 'época (cuando era…)'],
              ['思い出', 'recuerdo'],
              ['アルバム', 'álbum de fotos'],
            ],
            ['ja-mukashi', 'ja-koro', 'ja-omoide', 'ja-arubamu'],
            { id: 'ja.ex.uw73zymycz9l9q' },
          ),
          ex.listenChoice(
            'こども の ころ、 よく うみ で およぎました。',
            [
              'こども の ころ、 よく やま で あそびました。',
              'こども の ころ、 ときどき うみ で およぎました。',
              'むかし、 よく うみ で およぎました。',
            ],
            ['ja-koro'],
            { id: 'ja.ex.y2p1pnlg3gde4u' },
          ),
          ex.fillBlank(
            'こども の ___、 よく ねこ と あそびました。',
            'De niño jugaba mucho con el gato.',
            'ころ',
            ['まえ', 'あと', 'うえ'],
            ['ja-koro'],
            {
              id: 'ja.ex.2qsum5jjqqunyv',
              explanation: 'こども の ころ = «cuando era niño». ころ marca una época de la vida y va después de の.',
            },
          ),
          ex.fillBlank(
            'むかし の しゃしん は ___ です ね。',
            'Las fotos de antes dan nostalgia, ¿verdad?',
            'なつかしい',
            ['なつかしく', 'なつかしくて', 'なつかしさ'],
            ['ja-natsukashii', 'ja-mukashi'],
            {
              id: 'ja.ex.sardvy1bqqa2vw',
              explanation: 'なつかしい es un adjetivo -i: antes de です va entero, なつかしい です.',
            },
          ),
          ex.translationChoice(
            'アルバム',
            'álbum de fotos',
            ['recuerdo', 'cámara de fotos', 'carta'],
            ['ja-arubamu'],
            { id: 'ja.ex.qqjspkjx06cum0' },
          ),
          ex.orderWords(
            'はは と むかし の アルバム を 見ました',
            'Vi con mi madre el álbum de fotos de antes.',
            ['ja-arubamu', 'ja-mukashi'],
            { id: 'ja.ex.uu98w2nocgrs8r' },
          ),
          ex.translateWrite(
            'De niño nadaba mucho en el mar.',
            'こども の ころ、 よく うみ で およぎました。',
            ['ja-koro'],
            {
              id: 'ja.ex.kboi2hfrxenqtl',
              acceptedAnswers: [
                'こども の とき、 よく うみ で およぎました。',
                'こども の ころ、 よく うみ で およいで いました。',
              ],
            },
          ),
          ex.shortAnswer(
            'この アルバム、 なつかしい です か？',
            '¿Este álbum te da nostalgia? (Responde que sí, que da mucha nostalgia.)',
            'はい、 とても なつかしい です。',
            ['はい、 なつかしい です。', 'とても なつかしい です。'],
            ['ja-natsukashii'],
            { id: 'ja.ex.4xeu0i7cow2q7e' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'うん、 見た！',
        objective: 'Hablar con amigos en estilo llano y responder con うん y ううん.',
        intro: {
          explanation:
            'Con amigos y familia no se usa ます: el verbo va en estilo llano. 行きます → 行く, 行きました → 行った, 行きません → 行かない, 行きませんでした → 行かなかった. La pregunta no lleva か: se sube la entonación (行く？). «Sí» es うん y «no», ううん. Con un profesor, un cliente o alguien que no conoces, sigue con です / ます.',
          examples: [
            { target: 'あした、 行く？ — うん、 行く。', base: '¿Vas mañana? — Sí, voy.' },
            { target: 'ごはん、 食べた？ — ううん、 まだ。', base: '¿Comiste? — No, todavía no.' },
          ],
        },
        takeaways: [
          'Puedes preguntar y responder en estilo llano entre amigos.',
          'Puedes decir sí y no de forma informal con うん y ううん.',
        ],
        exercises: [
          ex.translationChoice(
            'うん',
            'sí (informal)',
            ['no (informal)', 'bueno, entonces', '¿de verdad?'],
            ['ja-un'],
            { id: 'ja.ex.0z7qqszs6gufrb' },
          ),
          ex.listenChoice(
            'きのう の パーティー、 行った？',
            [
              'きのう の パーティー、 行く？',
              'あした の パーティー、 行った？',
              'きのう の パーティー、 行かなかった？',
            ],
            ['ja-un', 'ja-uun'],
            { id: 'ja.ex.fb2ql66boywjdq' },
          ),
          ex.fillBlank(
            'ごはん、 食べた？ — うん、 ___。',
            '¿Comiste? — Sí, comí.',
            '食べた',
            ['食べない', '食べる', '食べたい'],
            ['ja-un'],
            {
              id: 'ja.ex.whcd29gqu9kuf2',
              explanation:
                'Entre amigos se responde en el mismo estilo y el mismo tiempo de la pregunta: 食べた？ — うん、 食べた.',
            },
          ),
          ex.fillBlank(
            'コーヒー、 飲む？ — ___、 いま は いい。',
            '¿Tomas café? — No, ahora no, gracias.',
            'ううん',
            ['うん', 'はい', 'そう'],
            ['ja-uun'],
            {
              id: 'ja.ex.v4q2x87r4eect4',
              explanation:
                'ううん es el «no» informal. いま は いい rechaza con amabilidad: «ahora no hace falta».',
            },
          ),
          ex.translationChoice(
            'なきます',
            'llorar',
            ['reír', 'gritar', 'dormir'],
            ['ja-nakimasu'],
            { id: 'ja.ex.qdk8egwqoam85g' },
          ),
          ex.fillBlank(
            'いもうと が へや で ___ います。',
            'Mi hermana menor está llorando en su cuarto.',
            'ないて',
            ['ないた', 'なく', 'なきます'],
            ['ja-nakimasu'],
            {
              id: 'ja.ex.q53zma7188jq26',
              explanation:
                'なきます es del grupo de 書きます: la forma て es ないて. Con います, una acción en curso: ないて います.',
            },
          ),
          question(
            'ja.ex.ufq3rmdgq10dap',
            KINOU,
            '¿Vio Haruto el partido de ayer?',
            'No: tenía trabajo.',
            ['Sí, en casa de Yui.', 'Sí, pero no le gustó.', 'No: estaba enfermo.'],
            ['ja-un'],
            'Haruto dice «ぼく は 見なかった。 しごと が あった から» (no lo vi porque tenía trabajo).',
          ),
          question(
            'ja.ex.ucagmqymqo9oqi',
            KINOU,
            '¿Qué deciden hacer?',
            'Ver juntos el partido de mañana en casa de Yui.',
            [
              'Ir juntos al estadio mañana.',
              'Ver el partido cada uno en su casa.',
              'Jugar fútbol a las siete.',
            ],
            ['ja-un'],
            'Yui lo invita con «いっしょに 見ない？», Haruto responde «うん、 見る！» y ella propone su casa a las 7 (わたし の いえ は どう？ 7時 に 来て).',
          ),
          ex.translateWrite('¿Vas mañana? (a un amigo)', 'あした、 行く？', ['ja-un'], {
            id: 'ja.ex.e41xzz5r34d76t',
            acceptedAnswers: ['あした 行く？'],
          }),
          ex.shortAnswer(
            'きのう の サッカー、 見た？',
            '¿Viste el fútbol de ayer? (Responde a tu amigo que no, en estilo llano.)',
            'ううん、 見なかった。',
            ['ううん、 見なかった よ。', '見なかった。'],
            ['ja-uun'],
            { id: 'ja.ex.woybetnj7bjb1x' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'しょうがっこう の とき',
        objective: 'Hablar de la escuela y de lo que hacías a menudo con 〜て いました.',
        intro: {
          explanation:
            'En Japón, la しょうがっこう (primaria) dura 6 años, la ちゅうがっこう (secundaria) 3 y la こうこう (preparatoria) 3; después viene la だいがく. Un alumno de escuela es せいと (en la universidad se dice 学生). Para una costumbre del pasado, usa 〜て いました (〜て いた entre amigos): まいにち サッカー を して いました = «jugaba fútbol todos los días».',
          examples: [
            {
              target: 'しょうがっこう の とき、 まいにち サッカー を して いました。',
              base: 'En la primaria jugaba fútbol todos los días.',
            },
            { target: 'こうこう の とき は よく ちこく して いた。', base: 'En la prepa llegaba tarde muy seguido.' },
          ],
        },
        takeaways: [
          'Puedes nombrar las etapas de la escuela en Japón.',
          'Puedes contar lo que hacías a menudo con 〜て いました.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['しょうがっこう', 'escuela primaria'],
              ['ちゅうがっこう', 'escuela secundaria'],
              ['こうこう', 'preparatoria'],
              ['だいがく', 'universidad'],
            ],
            ['ja-shougakkou', 'ja-chuugakkou', 'ja-koukou', 'ja-daigaku'],
            { id: 'ja.ex.x1817tpo84g97h' },
          ),
          ex.translationChoice(
            'せいと',
            'alumno (de escuela)',
            ['profesor', 'compañero de trabajo', 'director'],
            ['ja-seito'],
            { id: 'ja.ex.cfzwjjf8htek1c' },
          ),
          ex.listenChoice(
            'ちゅうがっこう の とき、 まいにち ピアノ を ひいて いました。',
            [
              'しょうがっこう の とき、 まいにち ピアノ を ひいて いました。',
              'ちゅうがっこう の とき、 ときどき ピアノ を ひいて いました。',
              'ちゅうがっこう の とき、 まいにち ギター を ひいて いました。',
            ],
            ['ja-chuugakkou', 'ja-shougakkou'],
            { id: 'ja.ex.c92toeocwyb7ji' },
          ),
          ex.fillBlank(
            'こうこう の とき、 まいにち あさ はしって ___。',
            'En la prepa corría todas las mañanas.',
            'いました',
            ['います', 'いません', 'いる'],
            ['ja-koukou'],
            {
              id: 'ja.ex.zeh0h5ursu1w04',
              explanation:
                'Una costumbre del pasado se cuenta con て + いました: はしって いました (corría, solía correr).',
            },
          ),
          ex.fillBlank(
            'しょうがっこう の ___ は 先生 と いっしょに こうえん へ 行きました。',
            'Los alumnos de la primaria fueron al parque con el profesor.',
            'せいと',
            ['だいがく', 'しごと', 'こうこう'],
            ['ja-seito', 'ja-shougakkou'],
            { id: 'ja.ex.bogn4ljmegqd4s', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.ccs32unp2u2n18',
            ARUBAMU,
            '¿Qué hay en el álbum de Sakura?',
            'Fotos de Sakura de niña.',
            ['Fotos de un viaje con Kenta.', 'Fotos de la boda de su hermano.', 'Fotos de su universidad.'],
            ['ja-arubamu', 'ja-koro'],
            'Sakura dice «こども の ころ の しゃしん だ よ» y Kenta la reconoce en «この 小さい こども».',
          ),
          question(
            'ja.ex.nn8yxo9pn1gp4m',
            ARUBAMU,
            '¿Por qué lloraba tanto Sakura en la primaria?',
            'Porque su hermano mayor siempre se comía sus dulces.',
            [
              'Porque no le gustaba la escuela.',
              'Porque tenía miedo del profesor.',
              'Porque perdió su álbum de fotos.',
            ],
            ['ja-nakimasu', 'ja-shougakkou'],
            'Sakura cuenta «よく ないて いた» y explica: «あに が いつも わたし の おかし を 食べた から».',
          ),
          question(
            'ja.ex.emt56jfxc93mcg',
            GAKKOU,
            '¿Cómo era Haruto en la preparatoria?',
            'No muy buen alumno: llegaba tarde a menudo, pero tocaba la guitarra todos los días.',
            [
              'Muy buen alumno: le encantaba estudiar.',
              'Jugaba fútbol todos los días.',
              'Nunca llegaba tarde, pero no le gustaba la música.',
            ],
            ['ja-koukou', 'ja-seito'],
            'Haruto dice «あまり いい せいと じゃ なかった。 よく ちこく して いた» y «まいにち ギター を ひいて いた よ».',
          ),
          ex.translateWrite(
            'En la secundaria jugaba fútbol todos los días.',
            'ちゅうがっこう の とき、 まいにち サッカー を して いました。',
            ['ja-chuugakkou'],
            {
              id: 'ja.ex.fkjl6eti7dutao',
              acceptedAnswers: [
                'ちゅうがっこう の とき、 まいにち サッカー を しました。',
                'ちゅうがっこう の ころ、 まいにち サッカー を して いました。',
                'ちゅうがっこう の とき、 まいにち サッカー を して いた。',
              ],
            },
          ),
          ex.shortAnswer(
            'だいがく で なに を べんきょう しました か？',
            '¿Qué estudiaste en la universidad? (Responde: japonés.)',
            '日本語 を べんきょう しました。',
            ['日本語 です。', 'だいがく で 日本語 を べんきょう しました。'],
            ['ja-daigaku'],
            { id: 'ja.ex.nk7v2ixpodnp54' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'いなか で そだちました',
        objective: 'Decir dónde te criaste y hablar de tus sueños con そだちます y ゆめ.',
        intro: {
          explanation:
            'そだちます es «criarse, crecer» (en un lugar): いなか で そだちました (me crié en el campo). El lugar lleva で porque es donde pasa la acción. いなか es el campo o el pueblo, lo contrario de una gran ciudad; también es «mi pueblo natal». ゆめ es el sueño al dormir (ゆめ を 見ました) y también una meta: わたし の ゆめ は 〜 こと です.',
          examples: [
            { target: 'わたし は いなか で そだちました。', base: 'Me crié en el campo.' },
            { target: 'きのう、 こども の ころ の ゆめ を 見ました。', base: 'Ayer soñé con mi infancia.' },
          ],
        },
        takeaways: [
          'Puedes decir dónde te criaste con で そだちました.',
          'Puedes contar un sueño o una meta con ゆめ.',
        ],
        exercises: [
          ex.translationChoice(
            'そだちます',
            'criarse, crecer',
            ['nacer', 'mudarse', 'llorar'],
            ['ja-sodachimasu'],
            { id: 'ja.ex.bp7t5hontxexf3' },
          ),
          ex.translationChoice(
            'いなか',
            'el campo, el pueblo',
            ['la gran ciudad', 'la playa', 'el barrio'],
            ['ja-inaka'],
            { id: 'ja.ex.dfdzk5bjmzu28u' },
          ),
          ex.listenChoice(
            'わたし は いなか で そだちました。',
            [
              'わたし は いなか で あそびました。',
              'わたし は まち で そだちました。',
              'あね は いなか で そだちました。',
            ],
            ['ja-sodachimasu', 'ja-inaka'],
            { id: 'ja.ex.3b2tpsm681mqdp' },
          ),
          ex.fillBlank(
            'わたし の ___ は 日本 で はたらく こと です。',
            'Mi sueño es trabajar en Japón.',
            'ゆめ',
            ['思い出', 'アルバム', 'いなか'],
            ['ja-yume'],
            { id: 'ja.ex.6tbyybj0ctqfpp', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'どこ で ___ か？ — 札幌 です。',
            '¿Dónde te criaste? — En Sapporo.',
            'そだちました',
            ['そだって', 'そだつ', 'そだった'],
            ['ja-sodachimasu'],
            {
              id: 'ja.ex.tzfec46e83driz',
              explanation:
                'Es una pregunta cortés, así que va en ます y en pasado: そだちました か. そだった es la forma llana.',
            },
          ),
          question(
            'ja.ex.pqs83yebufgtnz',
            INAKA,
            '¿Cómo era la primaria de Hiroshi?',
            'Pequeña: tenía solo 20 alumnos.',
            ['Muy grande, en Tokio.', 'Estaba lejos, en la montaña.', 'No tenía profesores.'],
            ['ja-shougakkou', 'ja-seito'],
            'Hiroshi escribe «しょうがっこう は 小さくて、 せいと は 20にん だけ でした».',
          ),
          question(
            'ja.ex.bqydtaur713r98',
            INAKA,
            '¿Qué hacía Hiroshi en verano de niño?',
            'Jugaba todos los días con sus amigos.',
            ['Estudiaba en Tokio.', 'Trabajaba con su padre.', 'Nadaba en el mar.'],
            ['ja-inaka', 'ja-sodachimasu'],
            'Cuenta que frente a su casa había una montaña grande y que «なつ は まいにち ともだち と あそんで いました».',
          ),
          question(
            'ja.ex.wq5j8vers9v1w8',
            GAKKOU,
            '¿Ayaka sigue jugando fútbol?',
            'No: desde que entró a la universidad no juega nada.',
            [
              'Sí, todos los días.',
              'Sí, pero solo en la universidad.',
              'Nunca jugó fútbol.',
            ],
            ['ja-uun', 'ja-daigaku'],
            'Haruto pregunta «いま も する？» y Ayaka responde «ううん。 だいがく に はいって から、 ぜんぜん して いない».',
          ),
          ex.translateWrite(
            'Me crié en el campo.',
            'わたし は いなか で そだちました。',
            ['ja-sodachimasu', 'ja-inaka'],
            { id: 'ja.ex.hmt4tnrldczak9', acceptedAnswers: ['いなか で そだちました。'] },
          ),
          ex.shortAnswer(
            'こども の ころ の ゆめ は なん でした か？',
            '¿Cuál era tu sueño de niño? (Responde: ir a Japón.)',
            '日本 に 行く こと でした。',
            ['ゆめ は 日本 に 行く こと でした。', '日本 へ 行く こと でした。'],
            ['ja-yume'],
            { id: 'ja.ex.ytnrwwh8e7pvx5' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'です / ます o estilo llano',
        objective: 'Elegir entre estilo llano y です / ます según con quién hablas.',
        intro: {
          explanation:
            'El mismo recuerdo se cuenta distinto según con quién hablas. Con un compañero de trabajo o alguien mayor: こども の ころ、 よく ないて いました. Con un amigo: こども の ころ、 よく ないて いた. En estilo llano, です pasa a だ (しゃしん だ よ) o desaparece después de un adjetivo -i (なつかしい ね). Los textos escritos para otros, como un blog, suelen ir en です / ます.',
          examples: [
            { target: 'こども の ころ、 よく ないて いました。', base: 'De niño lloraba mucho. (cortés)' },
            { target: 'こども の ころ、 よく ないて いた。', base: 'De niño lloraba mucho. (entre amigos)' },
          ],
        },
        takeaways: [
          'Puedes contar un recuerdo en estilo cortés y en estilo llano.',
          'Puedes entender una charla sobre la infancia y los sueños.',
        ],
        exercises: [
          question(
            'ja.ex.svr2hbiwhryiio',
            YUME,
            '¿Cuál era el sueño de Diego cuando era niño?',
            'Ir a Japón.',
            ['Ser profesor en México.', 'Estudiar en España.', 'Trabajar con Tanaka.'],
            ['ja-yume', 'ja-koro'],
            'Diego dice «こども の ころ の ゆめ は 日本 に 行く こと でした».',
          ),
          question(
            'ja.ex.e7cf8t232e4ohl',
            YUME,
            '¿Qué extraña Diego de México?',
            'La comida de su madre.',
            ['El campo donde se crió.', 'A sus amigos de la escuela.', 'El fútbol.'],
            ['ja-natsukashii'],
            'Diego dice «ときどき はは の りょうり が なつかしい です». Tanaka lo entiende: a él le pasó lo mismo con la comida japonesa.',
          ),
          question(
            'ja.ex.ucwmujkzyt4grn',
            ARUBAMU,
            '¿Por qué Kenta y Sakura hablan sin です ni ます?',
            'Porque son amigos y usan el estilo llano.',
            [
              'Porque Sakura es mucho mayor que Kenta.',
              'Porque están en una reunión de trabajo.',
              'Porque están leyendo un texto escrito.',
            ],
            ['ja-un'],
            'Usan formas llanas (ないて いた, 食べた, だ よ) y うん: es la forma de hablar entre amigos y familia.',
          ),
          question(
            'ja.ex.2fwnwoalnixfxl',
            INAKA,
            '¿Qué piensa hacer Hiroshi en las próximas vacaciones de verano?',
            'Volver al pueblo con sus hijos.',
            ['Mudarse a Tokio.', 'Visitar su universidad.', 'Subir una montaña con amigos.'],
            ['ja-inaka'],
            'Hiroshi escribe «こんど の なつやすみ は、 こども と いっしょに いなか に かえる つもり です».',
          ),
          ex.listenChoice(
            'こども の ころ は よく ないて いた。',
            [
              'こども の ころ は よく ないて いました。',
              'こども の ころ は ぜんぜん なかなかった。',
              'こども の ころ は よく ねて いた。',
            ],
            ['ja-nakimasu', 'ja-koro'],
            { id: 'ja.ex.eka5yisiiy9lze' },
          ),
          ex.fillBlank(
            'しゅうまつ、 なに した？ — えいが を ___。',
            '¿Qué hiciste el fin de semana? — Vi una película.',
            '見た',
            ['見る', '見ない', '見たい'],
            ['ja-un'],
            {
              id: 'ja.ex.0iv973qj69n8mt',
              explanation: 'La pregunta es llana y en pasado (した？): se responde igual, 見た.',
            },
          ),
          ex.matchPairs(
            [
              ['なつかしい', 'que da nostalgia'],
              ['そだちます', 'criarse, crecer'],
              ['ゆめ', 'sueño (al dormir o meta)'],
              ['いなか', 'el campo, el pueblo'],
            ],
            ['ja-natsukashii', 'ja-sodachimasu', 'ja-yume', 'ja-inaka'],
            { id: 'ja.ex.tfh4sxume3kk93' },
          ),
          ex.orderWords(
            'むかし の 思い出 は なつかしい です',
            'Los recuerdos de antes dan nostalgia.',
            ['ja-omoide', 'ja-mukashi'],
            { id: 'ja.ex.iyagyh3icebigg' },
          ),
          ex.translateWrite(
            '¿Fuiste ayer a la escuela? (a un amigo)',
            'きのう、 がっこう に 行った？',
            ['ja-un'],
            {
              id: 'ja.ex.ony5poaexkwfmo',
              acceptedAnswers: ['きのう、 がっこう へ 行った？', 'きのう がっこう に 行った？'],
            },
          ),
          ex.shortAnswer(
            'こども の ころ、 よく ないた？',
            '¿De niño llorabas mucho? (Responde a tu amigo que sí, que llorabas mucho.)',
            'うん、 よく ないた。',
            ['うん、 よく ないて いた。', 'うん、 よく ないた よ。'],
            ['ja-un', 'ja-nakimasu'],
            { id: 'ja.ex.9ic8f37qjiqx4t' },
          ),
        ],
      },
    ],
  },
};
