import type { JaUnitDef } from '../../ja-course';
import { JA_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés B1 U9 «Cuidar el planeta» (docs/JA_B1.md §3): la finalidad con ため に (forma de
 * diccionario o sustantivo + の: リサイクル する ため に, ちきゅう の ため に) frente a よう に («para
 * que», con verbos que no se controlan, el potencial u otro sujeto: みんな が わかる よう に), el negativo
 * ない よう に (わすれない よう に) y «cuanto más…, más…» con 〜ば 〜ほど (リサイクル すれば する ほど).
 * Tema: separar la basura por días, reciclar, ahorrar energía, bolsas en la tienda.
 * Diferencia con el español: «para» se dice de dos maneras según quién actúa y si se controla;
 * ふえます / へります (aumentar, disminuir: sin objeto) frente a へらします (reducir algo, con を).
 * Escritura: ため に, よう に y ほど van como palabras sueltas.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const GOMI = reading(
  'ja.stim.b1-u9-gomi',
  'notice',
  'Un aviso de la ciudad explica cómo sacar la basura.',
  [
    'もえる ゴミ は げつようび と もくようび です。',
    'リサイクル の ゴミ は すいようび です。',
    'ゴミ は あさ 8時 まで に だして ください。',
    'ゴミ は まち の ふくろ で だして ください。',
    'ちきゅう の ため に、 ゴミ を わけましょう。',
  ],
  { title: 'ゴミ の ルール' },
);

const DENKI = dialogue(
  'ja.stim.b1-u9-denki',
  'Yui y su padre hablan en casa sobre la luz y la energía (estilo llano, en familia).',
  [
    ['おとうさん', 'ゆい、 へや の でんき、 けして ね。'],
    ['ゆい', 'ごめん、 わすれた。'],
    ['おとうさん', 'エネルギー を せつやく する ため に、 つかわない でんき は けそう。'],
    ['ゆい', 'うん。 これから は わすれない よう に する よ。'],
    ['おとうさん', 'それに、 でんき を へらせば、 ちきゅう の ため に も なる よ。'],
    ['ゆい', 'じゃあ、 シャワー も みじかく する ね。'],
    ['おとうさん', 'いい ね。 かんきょう の もんだい は みんな の もんだい だ から ね。'],
  ],
  JA_B1_RATE,
);

const MACHI = reading(
  'ja.stim.b1-u9-machi',
  'post',
  'Sofía, que vive en un pueblo de Japón, cuenta en su blog cómo reciclan allí.',
  [
    'わたし の まち で は、 みんな が ゴミ を わけて、 リサイクル して います。',
    'はじめ は たいへん でした。',
    'でも、 リサイクル すれば する ほど、 すてる ゴミ が へりました。',
    'いま は、 まち の ゴミ も だんだん へって います。',
    'でも、 なつ は かんこう の ひと が ふえる ので、 ゴミ も ふえます。',
    'ひと が ふえれば ふえる ほど、 ゴミ も ふえます。',
    'もんだい は まだ あります が、 みんな で がんばって います。',
  ],
  { from: 'ソフィア' },
);

const FUKURO = dialogue(
  'ja.stim.b1-u9-fukuro',
  'Carlos paga en una tienda de conveniencia y conversa con la empleada, Takahashi.',
  [
    ['高橋', 'いらっしゃいませ。 ふくろ は ひつよう です か？'],
    ['カルロス', 'いいえ、 だいじょうぶ です。 自分 の ふくろ が あります。'],
    ['高橋', 'ありがとう ございます。 ふくろ を つかわない おきゃくさん が ふえました。'],
    ['カルロス', 'ゴミ を へらす ため に、 いつも 自分 の ふくろ を つかって います。'],
    ['高橋', 'ふくろ は 5円 です から、 せつやく に も なります ね。'],
    ['カルロス', 'そう です ね。 ちきゅう に も さいふ に も いい です。'],
  ],
  JA_B1_RATE,
);

export const JA_B1_U09: JaUnitDef = {
  names: ['ゆい', 'ソフィア', '高橋', 'カルロス'],
  support: ['もえる', 'シャワー', 'これから', 'みんな', 'それに', 'ごめん'],
  readings: {
    高橋: 'Takahashi',
    '8時': 'hachiji',
    '5円': 'goen',
  },
  unit: {
    position: 9,
    title: 'Cuidar el planeta',
    titleEn: 'ちきゅうの ために',
    description:
      'Decir para qué haces algo con ため に y «para que» con よう に (también ない よう に), y «cuanto más…, más…» con 〜ば 〜ほど: separar la basura, reciclar, ahorrar energía y usar tu propia bolsa.',
    emoji: '🌏',
    objective:
      'Puedes decir para qué haces algo (ため に) y para que pase o no pase algo (よう に, ない よう に), decir «cuanto más…, más…» con 〜ば 〜ほど y hablar de la basura, el reciclaje y el ahorro de energía.',
    grammar: {
      title: 'ため に · よう に / ない よう に · 〜ば 〜ほど',
      explanation:
        'ため に dice la finalidad de algo que haces tú a propósito: forma de diccionario + ため に (リサイクル する ため に、 ゴミ を わけます) o sustantivo + の ため に (ちきゅう の ため に, «por la Tierra»). よう に es «para que»: se usa con verbos que no se controlan, con el potencial o cuando el sujeto es otro (みんな が わかる よう に、 ゆっくり はなします); en negativo, ない よう に (わすれない よう に、 ノート に かきます). «Cuanto más…, más…»: forma ば + la misma palabra en forma de diccionario + ほど (リサイクル すれば する ほど、 ゴミ が へります; ふえれば ふえる ほど). ふえます y へります no llevan objeto (ゴミ が へります); へらします sí (ゴミ を へらします).',
      examples: [
        { target: 'リサイクル する ため に、 ゴミ を わけます。', base: 'Separo la basura para reciclar.' },
        { target: 'ゴミ が ふえない よう に、 自分 の ふくろ を つかいます。', base: 'Para que no aumente la basura, uso mi propia bolsa.' },
        { target: 'リサイクル すれば する ほど、 ゴミ が へります。', base: 'Cuanto más reciclas, más disminuye la basura.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U9). Sin revisión nativa: revisar la regla simplificada ため に (finalidad, verbo voluntario, mismo sujeto) frente a よう に (no voluntario, potencial u otro sujeto), «しぜん を 見る ため に、 やま へ 行きました», «わすれない よう に、 ノート に かきます», «ゴミ は まち の ふくろ で だして ください» (¿mejor «まち の ふくろ に いれて»?) y «もえる ゴミ» (もえる en el apoyo), «つかわない でんき は けそう» y «ちきゅう の ため に も なる よ» en estilo llano, «シャワー も みじかく する ね», «ふくろ を つかわない おきゃくさん が ふえました», «せつやく に も なります ね», «ちきゅう に も さいふ に も いい です», «やさい は あたらしければ あたらしい ほど おいしい» y la traducción de せつやく como «ahorro (de recursos)».',
    },
    words: [
      w(
        'ja-kankyou',
        'かんきょう',
        'kankyō',
        'medio ambiente',
        'かんきょう の ため に、 でんしゃ で 行きます。',
        'Por el medio ambiente, voy en tren.',
        [],
        { acceptedTranslations: ['ambiente', 'entorno'] },
      ),
      w(
        'ja-gomi',
        'ゴミ',
        'gomi',
        'basura',
        'ここ に ゴミ を すてない で ください。',
        'No tires basura aquí.',
        [],
        { emoji: '🗑️', acceptedTranslations: ['residuos'] },
      ),
      w(
        'ja-risaikuru',
        'リサイクル',
        'risaikuru',
        'reciclaje',
        'この ふくろ は リサイクル できます。',
        'Esta bolsa se puede reciclar.',
        [],
        { emoji: '♻️', acceptedTranslations: ['reciclar'] },
      ),
      w(
        'ja-shizen',
        'しぜん',
        'shizen',
        'naturaleza',
        'いなか は しぜん が きれい です。',
        'En el campo la naturaleza es hermosa.',
        [],
        { emoji: '🌲' },
      ),
      w(
        'ja-herashimasu',
        'へらします',
        'herashimasu',
        'reducir',
        'ゴミ を へらす ため に、 自分 の ふくろ を つかいます。',
        'Para reducir la basura, uso mi propia bolsa.',
        ['verb-godan'],
        { acceptedTranslations: ['disminuir algo'] },
      ),
      w(
        'ja-fuemasu',
        'ふえます',
        'fuemasu',
        'aumentar',
        'なつ は かんこう の ひと が ふえます。',
        'En verano aumentan los turistas.',
        ['verb-ichidan'],
        { acceptedTranslations: ['crecer', 'subir'] },
      ),
      w(
        'ja-herimasu',
        'へります',
        'herimasu',
        'disminuir',
        'リサイクル で ゴミ が へりました。',
        'Con el reciclaje, disminuyó la basura.',
        ['verb-godan'],
        { acceptedTranslations: ['bajar'] },
      ),
      w(
        'ja-enerugii',
        'エネルギー',
        'enerugī',
        'energía',
        'エネルギー を せつやく しましょう。',
        'Ahorremos energía.',
        [],
        { emoji: '⚡' },
      ),
      w(
        'ja-chikyuu',
        'ちきゅう',
        'chikyū',
        'la Tierra (planeta)',
        'ちきゅう の ため に、 なに が できます か？',
        '¿Qué puedes hacer por la Tierra?',
        [],
        { emoji: '🌏', acceptedTranslations: ['la Tierra', 'el planeta'] },
      ),
      w(
        'ja-mondai',
        'もんだい',
        'mondai',
        'problema',
        'ゴミ は 大きい もんだい です。',
        'La basura es un gran problema.',
        [],
        { acceptedTranslations: ['cuestión'] },
      ),
      w(
        'ja-setsuyaku',
        'せつやく',
        'setsuyaku',
        'ahorro (de recursos)',
        'でんき を せつやく して います。',
        'Ahorro electricidad.',
        [],
        { acceptedTranslations: ['ahorro', 'ahorrar'] },
      ),
      w(
        'ja-fukuro',
        'ふくろ',
        'fukuro',
        'bolsa',
        'ふくろ は ひつよう です か？',
        '¿Necesita bolsa?',
        [],
        { emoji: '🛍️' },
      ),
      w(
        'ja-sutemasu',
        'すてます',
        'sutemasu',
        'tirar (a la basura)',
        'ゴミ は あさ すてて ください。',
        'Tira la basura por la mañana.',
        ['verb-ichidan'],
        { acceptedTranslations: ['tirar', 'desechar'] },
      ),
      w(
        'ja-wakemasu',
        'わけます',
        'wakemasu',
        'separar',
        'ゴミ を わけて すてます。',
        'Tiro la basura separada.',
        ['verb-ichidan'],
        { acceptedTranslations: ['dividir', 'clasificar'] },
      ),
      w(
        'ja-tame',
        'ため',
        'tame',
        'para (〜ために)',
        'けんこう の ため に、 まいにち うんどう します。',
        'Por la salud, hago ejercicio todos los días.',
        [],
        { acceptedTranslations: ['para', 'por el bien de'] },
      ),
      w(
        'ja-p-hodo',
        'ほど',
        'hodo',
        'cuanto más (〜ば〜ほど)',
        'れんしゅう すれば する ほど、 じょうずに なります。',
        'Cuanto más practicas, mejor te sale.',
        ['particle'],
        { acceptedTranslations: ['cuanto más'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'ちきゅう の ため に',
        objective: 'Decir para qué haces algo con ため に.',
        intro: {
          explanation:
            'ため に dice la finalidad: «para…», «por (el bien de)…». Con un verbo, la forma de diccionario + ため に: しぜん を 見る ため に、 やま へ 行きました. Con un sustantivo, の ため に: ちきゅう の ため に, けんこう の ため に. Se usa para cosas que haces tú a propósito.',
          examples: [
            { target: 'ちきゅう の ため に、 なに が できます か？', base: '¿Qué puedes hacer por la Tierra?' },
            { target: 'しぜん を 見る ため に、 やま へ 行きました。', base: 'Fui a la montaña para ver la naturaleza.' },
          ],
        },
        takeaways: [
          'Puedes decir para qué haces algo con la forma de diccionario + ため に.',
          'Puedes decir por quién o por qué lo haces con の ため に.',
        ],
        exercises: [
          ex.imageChoice('🌏', 'ちきゅう', ['うみ', 'やま', 'まち'], ['ja-chikyuu'], { id: 'ja.ex.kxg81kayw6p4tk' }),
          ex.listenChoice(
            'かんきょう の ため に、 くるま を つかいません。',
            [
              'かんきょう の ため に、 くるま を つかいます。',
              'けんこう の ため に、 くるま を つかいません。',
              'かんきょう の ため に、 でんしゃ を つかいません。',
            ],
            ['ja-kankyou', 'ja-tame'],
            { id: 'ja.ex.xo9s99hno4kyg3' },
          ),
          ex.fillBlank(
            'しぜん を 見る ___ に、 やま へ 行きました。',
            'Fui a la montaña para ver la naturaleza.',
            'ため',
            ['よう', 'とき', 'まえ'],
            ['ja-tame', 'ja-shizen'],
            {
              id: 'ja.ex.7zf4hzo74ztayv',
              explanation: 'Para la finalidad de algo que haces a propósito: forma de diccionario + ため に (見る ため に).',
            },
          ),
          ex.fillBlank(
            'けんこう ___ ため に、 まいにち うんどう します。',
            'Por la salud, hago ejercicio todos los días.',
            'の',
            ['が', 'を', 'で'],
            ['ja-tame'],
            {
              id: 'ja.ex.2hyey6x2ema8sc',
              explanation: 'Con un sustantivo, ため に lleva の: けんこう の ため に.',
            },
          ),
          ex.translationChoice(
            'しぜん',
            'naturaleza',
            ['medio ambiente', 'la Tierra (planeta)', 'energía'],
            ['ja-shizen'],
            { id: 'ja.ex.scod2x670l64v4' },
          ),
          ex.matchPairs(
            [
              ['ちきゅう', 'la Tierra (planeta)'],
              ['かんきょう', 'medio ambiente'],
              ['しぜん', 'naturaleza'],
              ['ため', 'para (〜ために)'],
            ],
            ['ja-chikyuu', 'ja-kankyou', 'ja-shizen', 'ja-tame'],
            { id: 'ja.ex.0gjpgempdq5v4d' },
          ),
          ex.orderWords(
            'かんきょう の ため に でんしゃ で 行きます',
            'Por el medio ambiente, voy en tren.',
            ['ja-kankyou', 'ja-tame'],
            { id: 'ja.ex.ruc9qq5t2wu5hv' },
          ),
          ex.translateWrite(
            'Por la Tierra, no uso el auto.',
            'ちきゅう の ため に、 くるま を つかいません。',
            ['ja-chikyuu', 'ja-tame'],
            {
              id: 'ja.ex.87epj6kh9ti2un',
              acceptedAnswers: ['ちきゅう の ため に くるま を つかいません。'],
            },
          ),
          ex.shortAnswer(
            'なん の ため に 日本語 を べんきょう して います か？',
            '¿Para qué estudias japonés? (Responde: para ir a Japón.)',
            '日本 へ 行く ため です。',
            ['日本 へ 行く ため に べんきょう して います。', '日本 に 行く ため です。'],
            ['ja-tame'],
            { id: 'ja.ex.775mc28xsunrpj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'ゴミ を わけます',
        objective: 'Hablar de la basura y el reciclaje y entender las reglas para sacarla.',
        intro: {
          explanation:
            'En Japón la basura se separa (わけます) por tipo y se saca en días fijos: もえる ゴミ (la que se quema) y la de リサイクル (reciclaje) van en días distintos. すてます es tirar; ふくろ, bolsa. Con ため に: リサイクル する ため に、 ゴミ を わけます. Para prohibir: ここ に ゴミ を すてて は いけません.',
          examples: [
            { target: 'リサイクル する ため に、 ゴミ を わけます。', base: 'Separo la basura para reciclar.' },
            { target: 'ここ に ゴミ を すてて は いけません。', base: 'Aquí no se puede tirar basura.' },
          ],
        },
        takeaways: [
          'Puedes hablar de separar, tirar y reciclar la basura.',
          'Puedes entender un aviso con las reglas de la basura.',
        ],
        exercises: [
          ex.translationChoice('ゴミ', 'basura', ['bolsa', 'reciclaje', 'problema'], ['ja-gomi'], {
            id: 'ja.ex.wlgiocoksuxll4',
          }),
          ex.imageChoice('♻️', 'リサイクル', ['ゴミ', 'ふくろ', 'しぜん'], ['ja-risaikuru'], { id: 'ja.ex.mx6rclsk70t09t' }),
          ex.listenChoice(
            'リサイクル する ため に、 ゴミ を わけます。',
            [
              'リサイクル する ため に、 ゴミ を すてます。',
              'リサイクル の ため に、 ふくろ を わけます。',
              'リサイクル しない ので、 ゴミ を わけません。',
            ],
            ['ja-wakemasu', 'ja-risaikuru'],
            { id: 'ja.ex.ebs1hb1u5z4p2y' },
          ),
          ex.fillBlank(
            'ここ に ゴミ を ___ は いけません。',
            'Aquí no se puede tirar basura.',
            'すてて',
            ['すてる', 'すてた', 'すてます'],
            ['ja-sutemasu', 'ja-gomi'],
            {
              id: 'ja.ex.lom2g0x8xgtlrz',
              explanation: 'Prohibición: forma て + は いけません (すてて は いけません).',
            },
          ),
          ex.matchPairs(
            [
              ['ゴミ', 'basura'],
              ['すてます', 'tirar (a la basura)'],
              ['わけます', 'separar'],
              ['ふくろ', 'bolsa'],
            ],
            ['ja-gomi', 'ja-sutemasu', 'ja-wakemasu', 'ja-fukuro'],
            { id: 'ja.ex.2vizz7ttl1mw6o' },
          ),
          ex.fillBlank(
            'ゴミ は まち の ___ で だして ください。',
            'Saca la basura en las bolsas de la ciudad.',
            'ふくろ',
            ['ゴミ', 'しぜん', 'ちきゅう'],
            ['ja-fukuro'],
            { id: 'ja.ex.10dyvvnr0lbp9r', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.e5uhuwi0mnjec1',
            GOMI,
            '¿Qué día se saca la basura para reciclar?',
            'El miércoles.',
            ['El lunes.', 'El jueves.', 'El sábado.'],
            ['ja-risaikuru', 'ja-gomi'],
            'El aviso dice «リサイクル の ゴミ は すいようび です»; el lunes y el jueves son para la basura que se quema.',
          ),
          question(
            'ja.ex.4uq512hj4v02uc',
            GOMI,
            '¿Hasta qué hora hay que sacar la basura?',
            'Hasta las ocho de la mañana.',
            ['Hasta las ocho de la noche.', 'Hasta el mediodía.', 'A cualquier hora.'],
            ['ja-gomi'],
            'El aviso dice «ゴミ は あさ 8時 まで に だして ください».',
          ),
          ex.translateWrite(
            'Separo la basura para reciclar.',
            'リサイクル する ため に、 ゴミ を わけます。',
            ['ja-wakemasu', 'ja-risaikuru'],
            {
              id: 'ja.ex.f4ra7amdzsrhda',
              acceptedAnswers: ['リサイクル の ため に、 ゴミ を わけます。', 'リサイクル する ため に ゴミ を わけます。'],
            },
          ),
          ex.shortAnswer(
            'ゴミ を わけて います か？',
            '¿Separas la basura? (Responde: sí, siempre la separo.)',
            'はい、 いつも わけて います。',
            ['はい、 いつも わけます。', 'はい、 いつも ゴミ を わけて います。'],
            ['ja-wakemasu'],
            { id: 'ja.ex.ljflmmc8o4wi06' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'よう に — para que',
        objective: 'Decir «para que» con よう に y «para no» con ない よう に.',
        intro: {
          explanation:
            'ため に es para algo que haces tú a propósito. よう に es «para que»: se usa con verbos que no se controlan (わかります), con el potencial o cuando el sujeto es otro: みんな が わかる よう に、 ゆっくり はなします. En negativo, ない よう に = «para no»: わすれない よう に、 ノート に かきます. Vocabulario: エネルギー, せつやく (ahorro: せつやく します), へらします (reducir algo, con を) y もんだい (problema).',
          examples: [
            { target: 'みんな が わかる よう に、 ゆっくり はなします。', base: 'Hablo despacio para que todos entiendan.' },
            { target: 'わすれない よう に、 ノート に かきます。', base: 'Lo anoto en el cuaderno para no olvidarlo.' },
          ],
        },
        takeaways: [
          'Puedes decir «para que» con よう に y «para no» con ない よう に.',
          'Puedes hablar de ahorrar energía y reducir la basura.',
        ],
        exercises: [
          ex.translationChoice(
            'エネルギー',
            'energía',
            ['electricidad', 'basura', 'ahorro (de recursos)'],
            ['ja-enerugii'],
            { id: 'ja.ex.opp9nuaw38kppj' },
          ),
          ex.listenChoice(
            'エネルギー を せつやく する ため に、 でんき を けします。',
            [
              'エネルギー を せつやく する ため に、 でんき を つけます。',
              'おかね を せつやく する ため に、 でんき を けします。',
              'エネルギー を せつやく する ため に、 ドア を しめます。',
            ],
            ['ja-enerugii', 'ja-setsuyaku'],
            { id: 'ja.ex.c0c7i1hsl5hiwr' },
          ),
          ex.fillBlank(
            'みんな が わかる ___ に、 ゆっくり はなします。',
            'Hablo despacio para que todos entiendan.',
            'よう',
            ['ため', 'とき', 'まえ'],
            ['ja-tame'],
            {
              id: 'ja.ex.tdl8l7b9wed6oe',
              explanation:
                'わかります no es algo que se hace a propósito y el sujeto es otro (みんな): «para que» es よう に, no ため に.',
            },
          ),
          ex.fillBlank(
            '___ よう に、 ノート に かきます。',
            'Lo anoto en el cuaderno para no olvidarlo.',
            'わすれない',
            ['わすれる', 'わすれた', 'わすれて'],
            ['ja-tame'],
            {
              id: 'ja.ex.ubtvkhb2bnhqtt',
              explanation: '«Para no…» = forma ない + よう に: わすれない よう に.',
            },
          ),
          ex.fillBlank(
            'ゴミ を ___ ため に、 自分 の ふくろ を つかいます。',
            'Para reducir la basura, uso mi propia bolsa.',
            'へらす',
            ['へらします', 'へらして', 'へらした'],
            ['ja-herashimasu', 'ja-fukuro'],
            {
              id: 'ja.ex.836xcfx0c5c2hc',
              explanation: 'Antes de ため に va la forma de diccionario: へらす ため に.',
            },
          ),
          ex.matchPairs(
            [
              ['エネルギー', 'energía'],
              ['せつやく', 'ahorro (de recursos)'],
              ['へらします', 'reducir'],
              ['もんだい', 'problema'],
            ],
            ['ja-enerugii', 'ja-setsuyaku', 'ja-herashimasu', 'ja-mondai'],
            { id: 'ja.ex.p7nfgmtia3x0c3' },
          ),
          question(
            'ja.ex.beueezom4fw0sx',
            DENKI,
            '¿Qué le pide el padre a Yui?',
            'Que apague la luz de su cuarto.',
            ['Que separe la basura.', 'Que se bañe más rápido.', 'Que cierre la puerta.'],
            ['ja-setsuyaku'],
            'El padre dice «へや の でんき、 けして ね» y explica que hay que ahorrar energía (エネルギー を せつやく する ため に).',
          ),
          question(
            'ja.ex.akaapuplhtgh0u',
            DENKI,
            '¿Qué va a hacer Yui, además?',
            'Ducharse más corto.',
            ['Usar menos el celular.', 'Ir caminando a la escuela.', 'Comprar bolsas nuevas.'],
            ['ja-enerugii', 'ja-mondai'],
            'Yui promete no olvidarse (わすれない よう に する) y agrega «シャワー も みじかく する ね».',
          ),
          ex.translateWrite(
            'Apago la luz para ahorrar energía.',
            'エネルギー を せつやく する ため に、 でんき を けします。',
            ['ja-enerugii', 'ja-setsuyaku'],
            {
              id: 'ja.ex.ty8sl4hadqwl3v',
              acceptedAnswers: [
                'エネルギー を せつやく する ため に でんき を けします。',
                'でんき を けして、 エネルギー を せつやく します。',
              ],
            },
          ),
          ex.shortAnswer(
            'ゴミ を へらす ため に、 なに を して います か？',
            '¿Qué haces para reducir la basura? (Responde: uso mi propia bolsa.)',
            '自分 の ふくろ を つかって います。',
            ['自分 の ふくろ を つかいます。'],
            ['ja-herashimasu', 'ja-fukuro'],
            { id: 'ja.ex.eufsp8tpf7daph' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'すれば する ほど',
        objective: 'Decir «cuanto más…, más…» con 〜ば 〜ほど y hablar de lo que aumenta o disminuye.',
        intro: {
          explanation:
            '«Cuanto más…, más…»: forma ば + la misma palabra en forma de diccionario + ほど: リサイクル すれば する ほど、 ゴミ が へります. Con adjetivos -i: あたらしければ あたらしい ほど. ふえます (aumentar) y へります (disminuir) no llevan objeto: ゴミ が へります. En cambio, へらします (reducir algo) lleva を: ゴミ を へらします.',
          examples: [
            { target: 'リサイクル すれば する ほど、 ゴミ が へります。', base: 'Cuanto más reciclas, más disminuye la basura.' },
            { target: 'ひと が ふえれば ふえる ほど、 ゴミ も ふえます。', base: 'Cuanta más gente hay, más basura hay.' },
          ],
        },
        takeaways: [
          'Puedes decir «cuanto más…, más…» con 〜ば 〜ほど.',
          'Puedes distinguir ゴミ が へります (disminuye) de ゴミ を へらします (la reduzco).',
        ],
        exercises: [
          ex.translationChoice(
            'ふえます',
            'aumentar',
            ['disminuir', 'reducir', 'separar'],
            ['ja-fuemasu'],
            { id: 'ja.ex.mz51xggiw2zy9w' },
          ),
          ex.listenChoice(
            'リサイクル すれば する ほど、 ゴミ が へります。',
            [
              'リサイクル すれば する ほど、 ゴミ が ふえます。',
              'リサイクル しなければ、 ゴミ が ふえます。',
              'リサイクル すれば、 ゴミ が へります。',
            ],
            ['ja-p-hodo', 'ja-herimasu'],
            { id: 'ja.ex.rp0xdyezqn9qo7' },
          ),
          ex.fillBlank(
            'ひと が ふえれば ふえる ___、 ゴミ も ふえます。',
            'Cuanta más gente hay, más basura hay.',
            'ほど',
            ['から', 'まで', 'より'],
            ['ja-p-hodo', 'ja-fuemasu'],
            {
              id: 'ja.ex.qw2d7n61dcl0e1',
              explanation: '«Cuanto más…»: forma ば + forma de diccionario + ほど (ふえれば ふえる ほど).',
            },
          ),
          ex.fillBlank(
            'リサイクル で ゴミ ___ へりました。',
            'Con el reciclaje, disminuyó la basura.',
            'が',
            ['を', 'で', 'に'],
            ['ja-herimasu'],
            {
              id: 'ja.ex.alye3pkafh2g3j',
              explanation: 'へります (disminuir) no lleva objeto: ゴミ が へります. Con を va へらします: ゴミ を へらします.',
            },
          ),
          ex.fillBlank(
            'やさい は あたらしければ ___ ほど おいしい です。',
            'Las verduras, cuanto más frescas, más ricas.',
            'あたらしい',
            ['あたらしく', 'あたらしかった', 'あたらしければ'],
            ['ja-p-hodo'],
            {
              id: 'ja.ex.s3p7883djojcrx',
              explanation: 'Con adjetivos -i: forma ければ + el adjetivo + ほど (あたらしければ あたらしい ほど).',
            },
          ),
          ex.matchPairs(
            [
              ['ふえます', 'aumentar'],
              ['へります', 'disminuir'],
              ['へらします', 'reducir'],
              ['ほど', 'cuanto más (〜ば〜ほど)'],
            ],
            ['ja-fuemasu', 'ja-herimasu', 'ja-herashimasu', 'ja-p-hodo'],
            { id: 'ja.ex.qkgrgevynuyinh' },
          ),
          question(
            'ja.ex.ebjtaoelndnz1o',
            MACHI,
            '¿Qué pasó en el pueblo de Sofía cuanto más reciclaron?',
            'Disminuyó la basura que se tira.',
            ['Aumentó la basura.', 'Llegaron más turistas.', 'Cerraron el centro de reciclaje.'],
            ['ja-p-hodo', 'ja-herimasu'],
            'Sofía escribe «リサイクル すれば する ほど、 すてる ゴミ が へりました».',
          ),
          question(
            'ja.ex.hmqznqtv2kmtvj',
            MACHI,
            '¿Por qué aumenta la basura en verano?',
            'Porque llegan más turistas.',
            ['Porque hace calor.', 'Porque nadie recicla.', 'Porque hay festivales todos los días.'],
            ['ja-fuemasu'],
            'En verano «かんこう の ひと が ふえる ので、 ゴミ も ふえます»: cuanta más gente, más basura.',
          ),
          ex.translateWrite(
            'Cuanto más reciclas, más disminuye la basura.',
            'リサイクル すれば する ほど、 ゴミ が へります。',
            ['ja-p-hodo', 'ja-herimasu'],
            {
              id: 'ja.ex.x117y0mqakl0m4',
              acceptedAnswers: ['リサイクル すれば する ほど ゴミ が へります。'],
            },
          ),
          ex.shortAnswer(
            'まち の ゴミ は ふえて います か、 へって います か？',
            '¿La basura de tu ciudad está aumentando o disminuyendo? (Responde: está disminuyendo.)',
            'へって います。',
            ['ゴミ は へって います。', 'すこしずつ へって います。'],
            ['ja-herimasu'],
            { id: 'ja.ex.60yrvibf2jivec' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'ゴミ が ふえない よう に',
        objective: 'Contar lo que haces por el planeta con ため に, よう に y ない よう に.',
        intro: {
          explanation:
            'Repaso: ため に para lo que haces a propósito (ゴミ を へらす ため に); よう に para que algo pase o no pase (ゴミ が ふえない よう に). Con ない よう に también das consejos: しぜん を こわさない よう に、 やま に ゴミ を すてない で ください.',
          examples: [
            { target: 'ゴミ が ふえない よう に、 ふくろ を もらいません。', base: 'Para que no aumente la basura, no acepto bolsas.' },
            { target: 'しぜん を こわさない よう に、 やま に ゴミ を すてない で ください。', base: 'Para no dañar la naturaleza, no tires basura en la montaña.' },
          ],
        },
        takeaways: [
          'Puedes contar qué haces por el planeta y para qué.',
          'Puedes entender una conversación sobre bolsas y ahorro en una tienda.',
        ],
        exercises: [
          question(
            'ja.ex.ejith64dampj9h',
            FUKURO,
            '¿Por qué Carlos no necesita bolsa?',
            'Porque tiene su propia bolsa.',
            ['Porque compró muy poco.', 'Porque las bolsas son caras.', 'Porque la tienda no tiene bolsas.'],
            ['ja-fukuro'],
            'Carlos responde «自分 の ふくろ が あります».',
          ),
          question(
            'ja.ex.ludfqznf0n3yeb',
            FUKURO,
            '¿Para qué usa siempre su propia bolsa?',
            'Para reducir la basura.',
            ['Para ahorrar tiempo.', 'Porque se lo pidió la tienda.', 'Para llevar más cosas.'],
            ['ja-herashimasu', 'ja-tame'],
            'Carlos dice «ゴミ を へらす ため に、 いつも 自分 の ふくろ を つかって います».',
          ),
          question(
            'ja.ex.9q6o288px6f9y2',
            FUKURO,
            '¿Qué dice Takahashi del precio de las bolsas?',
            'Que cuestan 5 yenes, así que también se ahorra.',
            ['Que son gratis.', 'Que cuestan 50 yenes.', 'Que van a subir de precio.'],
            ['ja-setsuyaku'],
            'Takahashi dice «ふくろ は 5円 です から、 せつやく に も なります ね».',
          ),
          question(
            'ja.ex.06j5ty134lvdkw',
            GOMI,
            'Según el aviso, ¿en qué hay que sacar la basura?',
            'En las bolsas de la ciudad.',
            ['En cajas de cartón.', 'En cualquier bolsa.', 'Sin bolsa.'],
            ['ja-fukuro'],
            'El aviso dice «ゴミ は まち の ふくろ で だして ください».',
          ),
          ex.listenChoice(
            'ゴミ が ふえない よう に、 ふくろ を もらいません。',
            [
              'ゴミ が ふえる ので、 ふくろ を もらいません。',
              'ゴミ が へらない よう に、 ふくろ を もらいません。',
              'ゴミ が ふえない よう に、 ふくろ を もらいます。',
            ],
            ['ja-fuemasu', 'ja-fukuro'],
            { id: 'ja.ex.bnnyui93sz9eo9' },
          ),
          ex.fillBlank(
            'しぜん を ___ よう に、 やま に ゴミ を すてない で ください。',
            'Para no dañar la naturaleza, no tires basura en la montaña.',
            'こわさない',
            ['こわす', 'こわした', 'こわして'],
            ['ja-shizen', 'ja-sutemasu'],
            {
              id: 'ja.ex.h128lvqrmriteu',
              explanation: '«Para no…» = forma ない + よう に: こわさない よう に.',
            },
          ),
          ex.fillBlank(
            'ちきゅう を まもる ___ に、 なに が できます か？',
            '¿Qué podemos hacer para proteger la Tierra?',
            'ため',
            ['よう', 'ほど', 'まで'],
            ['ja-tame', 'ja-chikyuu'],
            {
              id: 'ja.ex.ith3euqykwcsz5',
              explanation: 'まもります es algo que haces a propósito: まもる ため に (para proteger).',
            },
          ),
          ex.translateWrite(
            'Para que no aumente la basura, uso mi propia bolsa.',
            'ゴミ が ふえない よう に、 自分 の ふくろ を つかいます。',
            ['ja-fuemasu', 'ja-fukuro'],
            {
              id: 'ja.ex.j0zwlvcvb3vyuf',
              acceptedAnswers: ['ゴミ が ふえない よう に 自分 の ふくろ を つかいます。'],
            },
          ),
          ex.shortAnswer(
            'ちきゅう の ため に、 なに を して います か？',
            '¿Qué haces por la Tierra? (Responde: separo la basura.)',
            'ゴミ を わけて います。',
            ['ゴミ を わけます。', 'ちきゅう の ため に、 ゴミ を わけて います。'],
            ['ja-chikyuu', 'ja-wakemasu'],
            { id: 'ja.ex.i96kb0a1zfh8xw' },
          ),
        ],
      },
    ],
  },
};
