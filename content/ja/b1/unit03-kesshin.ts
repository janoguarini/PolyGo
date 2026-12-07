import type { JaUnitDef } from '../../ja-course';
import { JA_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés B1 U3 «Propósitos y decisiones» (docs/JA_B1.md §3): la forma volitiva (行こう, 食べよう,
 * しよう, 来よう) para proponer entre amigos («vamos a…») y para hablar de intenciones con
 * 〜(よ)う と おもって います; 〜こと に しました para una decisión tomada, y 〜よう に して います para
 * lo que uno procura hacer como hábito. Vocabulario de propósitos: はやおき, ねぼう, けんこう, うんどう,
 * ダイエット, ちょきん, けいかく, もくひょう.
 * Escritura: こと y よう van separados de に: ひっこす こと に しました, 食べる よう に して います.
 * Diferencia con el español: la volitiva es una sola forma para «vamos a…» (いっしょに 行こう) y para
 * «voy a…» de una decisión del momento (そろそろ かえろう).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const JIMU = dialogue(
  'ja.stim.b1-u3-jimu',
  'Sakura y Haruto, compañeros y amigos, salen de la oficina.',
  [
    ['さくら', 'はると、 もう 7時 だ よ。 そろそろ かえろう。'],
    ['はると', 'うん。 でも、 きょう は これ から ジム に 行く。'],
    ['さくら', 'ジム？ はると が？'],
    ['はると', 'うん。 しごと が いそがしくて、 ぜんぜん うんどう して いない から。'],
    ['さくら', 'いい ね。 わたし も 行きたい。 いっしょに 行こう！'],
    ['はると', 'じゃあ、 えき の まえ の ジム に 行こう。'],
    ['さくら', 'うん。 がんばろう！'],
  ],
  JA_B1_RATE,
);

const HAYAOKI = dialogue(
  'ja.stim.b1-u3-hayaoki',
  'Ayaka y Daisuke, dos amigos de la universidad, se encuentran en clase.',
  [
    ['あやか', 'だいすけ、 きょう も ちこく？'],
    ['だいすけ', 'うん…。 また ねぼう した。'],
    ['あやか', 'まいあさ なんじ に おきて いる の？'],
    ['だいすけ', '8時 ごろ。 よる、 ゲーム を して、 おそく ねる から。'],
    ['あやか', 'それ は だめ だ よ。 はやく ねて、 はやおき しよう よ。'],
    ['だいすけ', 'そう だ ね。 あした から 6時 に おきよう と おもう。'],
    ['あやか', 'ほんとう？ じゃあ、 いっしょに あさ はしろう。 ダイエット に も なる よ。'],
  ],
  JA_B1_RATE,
);

const HIKKOSHI = dialogue(
  'ja.stim.b1-u3-hikkoshi',
  'Yamada y María, compañeras de trabajo, conversan en la oficina.',
  [
    ['山田', 'マリア さん、 ひっこす と ききました。 ほんとう です か？'],
    ['マリア', 'はい。 らいねん の はる、 京都 に ひっこす こと に しました。'],
    ['山田', '京都 です か。 いい です ね。 どうして です か？'],
    ['マリア', '京都 の だいがく で べんきょう しよう と おもって います。'],
    ['山田', 'そう です か。 おかね は だいじょうぶ です か？'],
    ['マリア', 'はい。 ずっと ちょきん して いました から。'],
    ['山田', 'いつ ひっこす か、 もう きめました か？'],
    ['マリア', 'いいえ、 まだ きめて いません。'],
  ],
  JA_B1_RATE,
);

const KENKOU = reading(
  'ja.stim.b1-u3-kenkou',
  'post',
  'Nakamura cuenta en su blog cómo cambió sus hábitos.',
  [
    'わたし は しごと が いそがしくて、 よく ねぼう して いました。',
    'からだ に も わるい ので、 いい しゅうかん を つくる こと に しました。',
    'いま は まいあさ 6時 に おきて、 こうえん を はしる よう に して います。',
    'よる は 11時 まで に ねる よう に して います。',
    'それ から、 あまい おかし を 食べない よう に して います。',
    'はやおき は むずかしかった です が、 いま は まえ より げんき です。',
    'けんこう が いちばん です ね。',
  ],
  { title: 'あたらしい しゅうかん', from: '中村' },
);

const KEIKAKU = dialogue(
  'ja.stim.b1-u3-keikaku',
  'Yui y Haruto, dos amigos, hablan a fin de año de sus metas.',
  [
    ['ゆい', 'はると、 らいねん の もくひょう、 もう きめた？'],
    ['はると', 'うん。 らいねん は 日本語 の しけん を うけよう と おもって いる。'],
    ['ゆい', 'いい ね。 けいかく も たてた？'],
    ['はると', 'うん。 まいにち 1じかん べんきょう する こと に した。'],
    ['ゆい', 'わたし は ちょきん を がんばる。 なつ に ひっこしたい から。'],
    ['はると', 'そう。 どこ に ひっこす の？'],
    ['ゆい', 'まだ きめて いない。 でも、 うみ の ちかく が いい。'],
  ],
  JA_B1_RATE,
);

export const JA_B1_U03: JaUnitDef = {
  names: ['さくら', 'はると', 'あやか', 'だいすけ', '山田', 'マリア', '中村', 'ゆい'],
  support: ['いつ'],
  readings: {},
  unit: {
    position: 3,
    title: 'Propósitos y decisiones',
    titleEn: 'あしたから はやおきしよう',
    description:
      'Proponer planes con la forma volitiva (行こう, しよう), contar tus intenciones, decir lo que decidiste y lo que procuras hacer para cuidar tu salud.',
    emoji: '🎯',
    objective:
      'Puedes proponer planes a un amigo, contar tus intenciones y decisiones, y hablar de tus hábitos y metas.',
    grammar: {
      title: 'Volitiva · 〜(よ)う と おもって います · 〜こと に しました · 〜よう に して います',
      explanation:
        'La volitiva es la forma llana de ましょう. Grupo 1: -u → -ō (行く → 行こう, 飲む → 飲もう, がんばる → がんばろう). Grupo 2: る → よう (食べる → 食べよう, おきる → おきよう). Irregulares: する → しよう, 来る → 来よう. Entre amigos sirve para proponer (いっしょに 行こう) o anunciar lo que vas a hacer (そろそろ かえろう). Volitiva + と おもって います = una intención que tienes desde hace un tiempo. Diccionario + こと に しました = una decisión ya tomada. Diccionario o ない + よう に して います = lo que procuras hacer como hábito.',
      examples: [
        {
          target: 'あした から はやおき しよう と おもって います。',
          base: 'Pienso madrugar a partir de mañana.',
        },
        { target: 'らいねん、 京都 に ひっこす こと に しました。', base: 'Decidí mudarme a Kioto el año que viene.' },
        {
          target: 'あまい おかし を 食べない よう に して います。',
          base: 'Procuro no comer dulces.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U3). Sin revisión nativa: revisar la escritura «こと に しました» y «よう に して います» con に suelta; «はやおき しよう» y «ダイエット に も なる よ» (¿mejor ダイエット にも なる?); «あした から 6時 に おきよう と おもう» frente a おもって いる en estilo llano; «ひっこす と ききました» (¿ひっこす そう です ね? se enseña en U8); «いつ» como única forma de apoyo (no se enseñó en A1/A2); la diferencia que se explica entre volitiva + と おもいます (decisión del momento) y と おもって います (intención sostenida); «そろそろ かえろう» como anuncio y propuesta a la vez.',
    },
    words: [
      w(
        'ja-hikkoshimasu',
        'ひっこします',
        'hikkoshimasu',
        'mudarse',
        'らいしゅう、 あたらしい いえ に ひっこします。',
        'La semana que viene me mudo a una casa nueva.',
        ['verb-godan'],
        { emoji: '📦', acceptedTranslations: ['mudarse de casa'] },
      ),
      w(
        'ja-chokin',
        'ちょきん',
        'chokin',
        'ahorro (de dinero)',
        'くるま を かいたい ので、 ちょきん して います。',
        'Estoy ahorrando porque quiero comprar un auto.',
        [],
        { emoji: '🐷', acceptedTranslations: ['ahorro', 'ahorrar'] },
      ),
      w(
        'ja-kenkou',
        'けんこう',
        'kenkō',
        'salud',
        'やさい は けんこう に いい です。',
        'Las verduras son buenas para la salud.',
        [],
        { acceptedTranslations: ['la salud'] },
      ),
      w(
        'ja-undou',
        'うんどう',
        'undō',
        'ejercicio físico',
        'まいにち ちょっと うんどう した ほう が いい です よ。',
        'Es mejor hacer un poco de ejercicio todos los días.',
        [],
        { emoji: '🏃', acceptedTranslations: ['ejercicio', 'deporte'] },
      ),
      w(
        'ja-daietto',
        'ダイエット',
        'daietto',
        'dieta (para adelgazar)',
        'あした から ダイエット を します。',
        'A partir de mañana me pongo a dieta.',
        [],
        { emoji: '🥗', acceptedTranslations: ['dieta', 'régimen'] },
      ),
      w(
        'ja-kimemasu',
        'きめます',
        'kimemasu',
        'decidir',
        'りょこう で どこ に 行く か きめました。',
        'Decidí adónde ir en el viaje.',
        ['verb-ichidan'],
        { acceptedTranslations: ['decidir', 'elegir'] },
      ),
      w(
        'ja-hayaoki',
        'はやおき',
        'hayaoki',
        'madrugar',
        'はやおき は けんこう に いい です。',
        'Madrugar es bueno para la salud.',
        [],
        { emoji: '🌅', acceptedTranslations: ['levantarse temprano'] },
      ),
      w(
        'ja-nebou',
        'ねぼう',
        'nebō',
        'quedarse dormido',
        'きょう は ねぼう して、 ちこく しました。',
        'Hoy me quedé dormido y llegué tarde.',
        [],
        { emoji: '😴', acceptedTranslations: ['dormirse', 'no despertarse a tiempo'] },
      ),
      w(
        'ja-shuukan',
        'しゅうかん',
        'shūkan',
        'hábito, costumbre',
        'まいあさ はしる の は いい しゅうかん です。',
        'Correr todas las mañanas es un buen hábito.',
        [],
        { acceptedTranslations: ['hábito', 'costumbre'] },
      ),
      w(
        'ja-maiasa',
        'まいあさ',
        'maiasa',
        'todas las mañanas',
        'まいあさ コーヒー を 飲みます。',
        'Tomo café todas las mañanas.',
        [],
        { acceptedTranslations: ['cada mañana'] },
      ),
      w(
        'ja-jimu',
        'ジム',
        'jimu',
        'gimnasio',
        'しごと の あと で ジム に 行きます。',
        'Después del trabajo voy al gimnasio.',
        [],
        { emoji: '🏋️', acceptedTranslations: ['gym', 'gimnasio'] },
      ),
      w(
        'ja-keikaku',
        'けいかく',
        'keikaku',
        'plan',
        'なつやすみ の けいかく を たてましょう。',
        'Hagamos el plan para las vacaciones de verano.',
        [],
        { emoji: '🗓️', acceptedTranslations: ['proyecto', 'planificación'] },
      ),
      w(
        'ja-mokuhyou',
        'もくひょう',
        'mokuhyō',
        'meta, objetivo',
        'らいねん の もくひょう は 日本 に 行く こと です。',
        'Mi meta para el año que viene es ir a Japón.',
        [],
        { emoji: '🎯', acceptedTranslations: ['meta', 'objetivo'] },
      ),
      w(
        'ja-ganbarimasu',
        'がんばります',
        'ganbarimasu',
        'esforzarse',
        'しけん、 がんばって ください。',
        'Mucha suerte en el examen. (¡Esfuérzate!)',
        ['verb-godan'],
        { emoji: '💪', acceptedTranslations: ['echarle ganas', 'hacer lo mejor posible'] },
      ),
      w(
        'ja-sorosoro',
        'そろそろ',
        'sorosoro',
        'ya va siendo hora',
        'そろそろ かえりましょう か。',
        '¿Ya nos vamos a casa?',
        [],
        { acceptedTranslations: ['ya es hora', 'pronto'] },
      ),
      w(
        'ja-tatemasu',
        'たてます',
        'tatemasu',
        'hacer (un plan)',
        'りょこう の けいかく を たてました。',
        'Hice el plan del viaje.',
        ['verb-ichidan'],
        { acceptedTranslations: ['trazar (un plan)', 'armar (un plan)'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'いっしょに 行こう！',
        objective: 'Proponer algo a un amigo con la forma volitiva.',
        intro: {
          explanation:
            'La volitiva es la forma llana de ましょう: 行きましょう → 行こう, 食べましょう → 食べよう. Grupo 1: -u → -ō (行く → 行こう, がんばる → がんばろう, 飲む → 飲もう). Grupo 2: る → よう (食べる → 食べよう). する → しよう, 来る → 来よう. Entre amigos sirve para proponer (いっしょに 行こう) o anunciar lo que vas a hacer. そろそろ es «ya va siendo hora»: そろそろ かえろう.',
          examples: [
            { target: 'そろそろ かえろう。', base: 'Ya va siendo hora de volver.' },
            { target: 'いっしょに ジム に 行こう よ。', base: 'Vamos juntos al gimnasio.' },
          ],
        },
        takeaways: [
          'Puedes proponer algo a un amigo con la volitiva (行こう, しよう).',
          'Puedes decir que ya es hora con そろそろ.',
        ],
        exercises: [
          ex.translationChoice(
            'そろそろ',
            'ya va siendo hora',
            ['todavía no', 'otra vez', 'despacio'],
            ['ja-sorosoro'],
            { id: 'ja.ex.ayx6dhh9n29um9' },
          ),
          ex.translationChoice(
            'うんどう',
            'ejercicio físico',
            ['gimnasio', 'salud', 'dieta (para adelgazar)'],
            ['ja-undou'],
            { id: 'ja.ex.zdw3ioxpvehzjt' },
          ),
          ex.matchPairs(
            [
              ['行こう', 'vamos (a ir)'],
              ['食べよう', 'comamos'],
              ['しよう', 'hagamos'],
              ['がんばろう', 'esforcémonos'],
            ],
            ['ja-ikimasu', 'ja-tabemasu', 'ja-shimasu', 'ja-ganbarimasu'],
            { id: 'ja.ex.7ed1vhucdgh6c0' },
          ),
          ex.listenChoice(
            'そろそろ ジム に 行こう。',
            ['そろそろ ジム に 行った。', 'そろそろ いえ に かえろう。', 'あした ジム に 行こう。'],
            ['ja-sorosoro', 'ja-jimu'],
            { id: 'ja.ex.ki5h8a7l0l0rvd' },
          ),
          ex.fillBlank(
            'あした から いっしょに うんどう ___ よ。',
            'Hagamos ejercicio juntos a partir de mañana.',
            'しよう',
            ['した', 'しない', 'して'],
            ['ja-undou', 'ja-shimasu'],
            {
              id: 'ja.ex.tgax6hhwvewgxd',
              explanation: 'La volitiva de する es しよう: うんどう しよう = «hagamos ejercicio».',
            },
          ),
          ex.fillBlank(
            'しけん は あした です。 いっしょに ___！',
            'El examen es mañana. ¡Esforcémonos juntos!',
            'がんばろう',
            ['がんばった', 'がんばらない', 'がんばれば'],
            ['ja-ganbarimasu'],
            {
              id: 'ja.ex.snp2o25nc8ppqs',
              explanation: 'がんばる es del grupo 1: る → ろう. がんばろう = «esforcémonos, ¡ánimo!».',
            },
          ),
          question(
            'ja.ex.drl06mgt0vmk7y',
            JIMU,
            '¿Adónde va Haruto después del trabajo?',
            'Al gimnasio que está frente a la estación.',
            ['A su casa.', 'A cenar con Sakura.', 'A correr en el parque.'],
            ['ja-jimu', 'ja-sorosoro'],
            'Sakura propone «そろそろ かえろう», pero Haruto dice «きょう は これ から ジム に 行く». Al final van a «えき の まえ の ジム».',
          ),
          question(
            'ja.ex.32munttyggy1e6',
            JIMU,
            '¿Por qué Haruto quiere ir al gimnasio?',
            'Porque con tanto trabajo no hace nada de ejercicio.',
            [
              'Porque quiere ponerse a dieta.',
              'Porque Sakura se lo pidió.',
              'Porque su médico se lo dijo.',
            ],
            ['ja-undou'],
            'Haruto explica «しごと が いそがしくて、 ぜんぜん うんどう して いない から».',
          ),
          ex.translateWrite('Ya va siendo hora de volver. (a un amigo)', 'そろそろ かえろう。', ['ja-sorosoro'], {
            id: 'ja.ex.9ek2088py9l3xh',
            acceptedAnswers: ['そろそろ いえ に かえろう。'],
          }),
          ex.shortAnswer(
            'あした、 ジム に 行く？',
            '¿Vas mañana al gimnasio? (Responde a tu amigo: sí, ¡vamos juntos!)',
            'うん、 いっしょに 行こう！',
            ['うん、 行こう。', 'いっしょに 行こう。', 'うん、 いっしょに 行こう よ。'],
            ['ja-jimu', 'ja-ikimasu'],
            { id: 'ja.ex.6euc74o55o51a6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'はやおき しよう と おもって います',
        objective: 'Contar tus intenciones con 〜(よ)う と おもって います.',
        intro: {
          explanation:
            'Volitiva + と おもって います = «pienso…, tengo la intención de…», algo que vienes pensando desde hace un tiempo: あした から はやおき しよう と おもって います. Con と おもいます es una decisión que tomas en ese momento. はやおき (します) es «madrugar» y ねぼう (します), «quedarse dormido». まいあさ es «todas las mañanas» y ダイエット, la dieta para adelgazar.',
          examples: [
            {
              target: 'あした から はやおき しよう と おもって います。',
              base: 'Pienso madrugar a partir de mañana.',
            },
            {
              target: 'きのう は ねぼう して、 しごと に ちこく しました。',
              base: 'Ayer me quedé dormido y llegué tarde al trabajo.',
            },
          ],
        },
        takeaways: [
          'Puedes contar lo que piensas hacer con 〜(よ)う と おもって います.',
          'Puedes hablar de madrugar, quedarte dormido y hacer dieta.',
        ],
        exercises: [
          ex.translationChoice(
            'はやおき',
            'madrugar',
            ['quedarse dormido', 'acostarse tarde', 'desayunar'],
            ['ja-hayaoki'],
            { id: 'ja.ex.hzxm03y3ohdsjx' },
          ),
          ex.translationChoice(
            'ねぼう',
            'quedarse dormido',
            ['madrugar', 'llegar temprano', 'soñar'],
            ['ja-nebou'],
            { id: 'ja.ex.8zvbo5qd5nbzti' },
          ),
          ex.listenChoice(
            'まいあさ 6時 に おきよう と おもって います。',
            [
              'まいあさ 7時 に おきよう と おもって います。',
              'まいにち 6時 に おきよう と おもって います。',
              'まいあさ 6時 に おきて います。',
            ],
            ['ja-maiasa', 'ja-okimasu'],
            { id: 'ja.ex.ao29dqeeb1rwx1' },
          ),
          ex.fillBlank(
            'あした から ダイエット を ___ と おもって います。',
            'Pienso ponerme a dieta a partir de mañana.',
            'しよう',
            ['して', 'すれば', 'しながら'],
            ['ja-daietto'],
            {
              id: 'ja.ex.ei9a1yqywz96mv',
              explanation: 'Una intención: volitiva + と おもって います. La volitiva de する es しよう.',
            },
          ),
          ex.fillBlank(
            'きのう は ___ して、 がっこう に ちこく しました。',
            'Ayer me quedé dormido y llegué tarde a la escuela.',
            'ねぼう',
            ['はやおき', 'ダイエット', 'うんどう'],
            ['ja-nebou'],
            { id: 'ja.ex.cigmcf75tbvgiy', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            '___ こうえん を はしって います。',
            'Corro en el parque todas las mañanas.',
            'まいあさ',
            ['むかし', 'そろそろ', 'きのう'],
            ['ja-maiasa'],
            { id: 'ja.ex.gkrzf4c4135ta3', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.vu17lfn8u3vcuw',
            HAYAOKI,
            '¿Por qué Daisuke llega tarde a clase?',
            'Se queda dormido: juega videojuegos de noche y se acuesta tarde.',
            [
              'Vive muy lejos de la universidad.',
              'Trabaja todas las mañanas.',
              'Su tren siempre llega tarde.',
            ],
            ['ja-nebou'],
            'Daisuke dice «また ねぼう した» y explica «よる、 ゲーム を して、 おそく ねる から».',
          ),
          question(
            'ja.ex.4v7iq3xzc3bjzm',
            HAYAOKI,
            '¿Qué piensa hacer Daisuke a partir de mañana?',
            'Levantarse a las 6.',
            ['Dejar los videojuegos.', 'Ponerse a dieta.', 'Ir a la universidad en autobús.'],
            ['ja-hayaoki', 'ja-maiasa'],
            'Ayaka le dice «はやおき しよう よ» y él responde «あした から 6時 に おきよう と おもう».',
          ),
          ex.translateWrite(
            'Pienso madrugar a partir de mañana.',
            'あした から はやおき しよう と おもって います。',
            ['ja-hayaoki'],
            { id: 'ja.ex.yr9pogahe0nnds', acceptedAnswers: ['あした から はやおき しよう と おもいます。'] },
          ),
          ex.shortAnswer(
            'なつやすみ に なに を しよう と おもって います か？',
            '¿Qué piensas hacer en las vacaciones de verano? (Responde: pienso ir a Kioto.)',
            '京都 に 行こう と おもって います。',
            ['京都 へ 行こう と おもって います。', '京都 に 行こう と おもいます。'],
            ['ja-ikimasu'],
            { id: 'ja.ex.s27cn2z2fl232r' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'ひっこす こと に しました',
        objective: 'Contar una decisión con 〜こと に しました y きめます.',
        intro: {
          explanation:
            'Diccionario + こと に しました = «decidí…»: una decisión propia que ya está tomada. らいねん、 東京 に ひっこす こと に しました. En negativo: たばこ を すわない こと に しました. きめます es «decidir» algo concreto: よてい を きめました, どこ に 行く か きめました. ひっこします es «mudarse» y ちょきん (します), «ahorrar».',
          examples: [
            { target: 'らいねん、 東京 に ひっこす こと に しました。', base: 'Decidí mudarme a Tokio el año que viene.' },
            { target: 'くるま を かう ので、 ちょきん して います。', base: 'Como voy a comprar un auto, estoy ahorrando.' },
          ],
        },
        takeaways: [
          'Puedes contar lo que decidiste con こと に しました.',
          'Puedes hablar de mudarte y de ahorrar.',
        ],
        exercises: [
          ex.translationChoice(
            'ひっこします',
            'mudarse',
            ['viajar', 'criarse, crecer', 'volver'],
            ['ja-hikkoshimasu'],
            { id: 'ja.ex.dpmoeam766uvew' },
          ),
          ex.translationChoice(
            'ちょきん',
            'ahorro (de dinero)',
            ['préstamo', 'sueldo', 'compra'],
            ['ja-chokin'],
            { id: 'ja.ex.vuzfit0t03g2yg' },
          ),
          ex.listenChoice(
            'らいねん、 沖縄 に ひっこす こと に しました。',
            [
              'らいねん、 沖縄 に ひっこそう と おもって います。',
              'らいしゅう、 沖縄 に ひっこす こと に しました。',
              'らいねん、 沖縄 に りょこう する こと に しました。',
            ],
            ['ja-hikkoshimasu'],
            { id: 'ja.ex.lxtbauqbfkgw8a' },
          ),
          ex.fillBlank(
            'たばこ を やめる ___ に しました。',
            'Decidí dejar de fumar.',
            'こと',
            ['よう', 'とき', 'ころ'],
            ['ja-yamemasu'],
            {
              id: 'ja.ex.qujtwyib9ewnwd',
              explanation:
                'Una decisión: diccionario + こと に しました. よう に して います es otra cosa: «procuro».',
            },
          ),
          ex.fillBlank(
            'いえ を かいたい ので、 ___ して います。',
            'Como quiero comprar una casa, estoy ahorrando.',
            'ちょきん',
            ['ねぼう', 'うんどう', 'はやおき'],
            ['ja-chokin'],
            { id: 'ja.ex.ufkvqgozks8h9i', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'どこ に ひっこす か、 もう ___ か？',
            '¿Ya decidiste adónde te mudas?',
            'きめました',
            ['きめよう', 'きめて', 'きめる'],
            ['ja-kimemasu', 'ja-hikkoshimasu'],
            {
              id: 'ja.ex.wqfwvy4msw1plx',
              explanation: 'Pregunta cortés en pasado: もう きめました か？ (¿ya decidiste?).',
            },
          ),
          question(
            'ja.ex.dn04q1tcssyn47',
            HIKKOSHI,
            '¿Qué decidió María?',
            'Mudarse a Kioto la próxima primavera.',
            [
              'Comprar una casa en Kioto.',
              'Dejar la universidad.',
              'Mudarse a Tokio el próximo verano.',
            ],
            ['ja-hikkoshimasu'],
            'María dice «らいねん の はる、 京都 に ひっこす こと に しました».',
          ),
          question(
            'ja.ex.ec7ksaote88ueu',
            HIKKOSHI,
            '¿Ya sabe María cuándo se muda?',
            'No, todavía no lo decidió.',
            ['Sí, en marzo.', 'Sí, la semana que viene.', 'No, porque no tiene dinero.'],
            ['ja-kimemasu'],
            'Yamada pregunta «いつ ひっこす か、 もう きめました か？» y María responde «いいえ、 まだ きめて いません».',
          ),
          ex.translateWrite(
            'Decidí mudarme a Tokio.',
            '東京 に ひっこす こと に しました。',
            ['ja-hikkoshimasu'],
            {
              id: 'ja.ex.1nz32vrospl48t',
              acceptedAnswers: ['東京 へ ひっこす こと に しました。', 'わたし は 東京 に ひっこす こと に しました。'],
            },
          ),
          ex.shortAnswer(
            'どうして ちょきん して います か？',
            '¿Por qué estás ahorrando? (Responde: porque quiero ir a Japón.)',
            '日本 に 行きたい から です。',
            ['日本 へ 行きたい から です。', '日本 に 行きたい から。', '日本 に 行きたい ので。'],
            ['ja-chokin'],
            { id: 'ja.ex.8ldj4gilczbz0p' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'よう に して います',
        objective: 'Contar lo que procuras hacer por tu salud con 〜よう に して います.',
        intro: {
          explanation:
            'Diccionario + よう に して います = «procuro…, trato de… (como costumbre)»: まいにち やさい を 食べる よう に して います. Con ない, lo que procuras no hacer: よる は コーヒー を 飲まない よう に して います. けんこう es «salud» (けんこう に いい = bueno para la salud) y しゅうかん, «hábito, costumbre».',
          examples: [
            { target: 'まいにち やさい を 食べる よう に して います。', base: 'Procuro comer verduras todos los días.' },
            {
              target: 'よる は コーヒー を 飲まない よう に して います。',
              base: 'De noche procuro no tomar café.',
            },
          ],
        },
        takeaways: [
          'Puedes contar lo que procuras hacer o no hacer con よう に して います.',
          'Puedes hablar de salud y de buenos hábitos.',
        ],
        exercises: [
          ex.translationChoice(
            'けんこう',
            'salud',
            ['enfermedad', 'medicina', 'ejercicio físico'],
            ['ja-kenkou'],
            { id: 'ja.ex.unmlgthj4vtz29' },
          ),
          ex.translationChoice(
            'しゅうかん',
            'hábito, costumbre',
            ['plan', 'semana', 'meta, objetivo'],
            ['ja-shuukan'],
            { id: 'ja.ex.dbcl5xj87709nk' },
          ),
          ex.listenChoice(
            'よる は コーヒー を 飲まない よう に して います。',
            [
              'よる は コーヒー を 飲む よう に して います。',
              'あさ は コーヒー を 飲まない よう に して います。',
              'よる は おちゃ を 飲まない よう に して います。',
            ],
            ['ja-nomimasu'],
            { id: 'ja.ex.r18uifvoqu7itb' },
          ),
          ex.fillBlank(
            'まいにち はしる ___ に して います。',
            'Procuro correr todos los días.',
            'よう',
            ['ころ', 'とき', 'まえ'],
            ['ja-you', 'ja-shuukan'],
            {
              id: 'ja.ex.ffei6dajrown7f',
              explanation: 'Lo que procuras hacer como hábito: diccionario + よう に して います.',
            },
          ),
          ex.fillBlank(
            'やさい は ___ に いい です。',
            'Las verduras son buenas para la salud.',
            'けんこう',
            ['しゅうかん', 'ちょきん', 'ねぼう'],
            ['ja-kenkou'],
            { id: 'ja.ex.ghd951cm07yid7', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'まいあさ はしる の は いい ___ です ね。',
            'Correr todas las mañanas es un buen hábito.',
            'しゅうかん',
            ['けんこう', 'ゆめ', 'ジム'],
            ['ja-shuukan'],
            { id: 'ja.ex.18d467737rn16o', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.kqjc2by1zuvk3t',
            KENKOU,
            '¿Qué hace Nakamura todas las mañanas ahora?',
            'Se levanta a las 6 y corre en el parque.',
            ['Va al gimnasio antes del trabajo.', 'Duerme hasta tarde.', 'Desayuna verduras.'],
            ['ja-maiasa', 'ja-shuukan'],
            'Escribe «いま は まいあさ 6時 に おきて、 こうえん を はしる よう に して います».',
          ),
          question(
            'ja.ex.hh2u0netpi7ykf',
            KENKOU,
            '¿Qué procura no hacer Nakamura?',
            'Comer dulces.',
            ['Tomar café de noche.', 'Acostarse después de las 11.', 'Trabajar los fines de semana.'],
            ['ja-kenkou'],
            'Escribe «あまい おかし を 食べない よう に して います». Lo de las 11 es al revés: procura acostarse antes de esa hora.',
          ),
          ex.translateWrite(
            'Procuro no comer dulces.',
            'おかし を 食べない よう に して います。',
            ['ja-you'],
            {
              id: 'ja.ex.d41zc8x0eaygvr',
              acceptedAnswers: [
                'あまい おかし を 食べない よう に して います。',
                'わたし は おかし を 食べない よう に して います。',
              ],
            },
          ),
          ex.shortAnswer(
            'まいにち うんどう して います か？',
            '¿Haces ejercicio todos los días? (Responde: sí, procuro correr todos los días.)',
            'はい、 まいにち はしる よう に して います。',
            ['まいにち はしる よう に して います。', 'はい、 はしる よう に して います。'],
            ['ja-undou'],
            { id: 'ja.ex.kako8vupm68ylz' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'らいねん の もくひょう',
        objective: 'Hablar de tus metas y planes para el futuro.',
        intro: {
          explanation:
            'もくひょう es «meta, objetivo»: らいねん の もくひょう は 日本 に 行く こと です. けいかく es «plan», y para «hacer un plan» se usa たてます: けいかく を たてました. Para hablar de tus metas puedes combinar todo: la intención (しよう と おもって います), la decisión (する こと に しました) y el hábito (する よう に して います).',
          examples: [
            {
              target: 'らいねん の もくひょう は 日本 に 行く こと です。',
              base: 'Mi meta para el año que viene es ir a Japón.',
            },
            { target: 'なつやすみ の けいかく を たてました。', base: 'Hice el plan para las vacaciones de verano.' },
          ],
        },
        takeaways: [
          'Puedes contar tus metas con もくひょう y hacer planes con けいかく を たてます.',
          'Puedes combinar intenciones, decisiones y hábitos al hablar del futuro.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['けいかく', 'plan'],
              ['もくひょう', 'meta, objetivo'],
              ['しゅうかん', 'hábito, costumbre'],
              ['けんこう', 'salud'],
            ],
            ['ja-keikaku', 'ja-mokuhyou', 'ja-shuukan', 'ja-kenkou'],
            { id: 'ja.ex.ngzgvr6dn44vnu' },
          ),
          ex.listenChoice(
            'らいねん の もくひょう は 日本 に ひっこす こと です。',
            [
              'らいねん の けいかく は 日本 に ひっこす こと です。',
              'らいねん の もくひょう は 日本 に 行く こと です。',
              'らいしゅう の もくひょう は 日本 に ひっこす こと です。',
            ],
            ['ja-mokuhyou'],
            { id: 'ja.ex.zjbdob6kq5oiw9' },
          ),
          ex.fillBlank(
            'りょこう の けいかく を ___。',
            'Hice el plan del viaje.',
            'たてました',
            ['なりました', 'うけました', 'とりました'],
            ['ja-tatemasu', 'ja-keikaku'],
            {
              id: 'ja.ex.3odd1y9ndr4sqy',
              explanation: '«Hacer un plan» se dice けいかく を たてます.',
            },
          ),
          question(
            'ja.ex.81jaeprj7n3x7t',
            KEIKAKU,
            '¿Cuál es la meta de Haruto para el año que viene?',
            'Presentar el examen de japonés.',
            ['Mudarse cerca del mar.', 'Ahorrar dinero.', 'Ir a Japón de vacaciones.'],
            ['ja-mokuhyou'],
            'Haruto dice «らいねん は 日本語 の しけん を うけよう と おもって いる».',
          ),
          question(
            'ja.ex.ct65wat4g5cmr4',
            KEIKAKU,
            '¿Qué plan hizo Haruto?',
            'Estudiar una hora todos los días.',
            ['Ir a clases los fines de semana.', 'Estudiar con Yui.', 'Todavía no tiene plan.'],
            ['ja-keikaku', 'ja-tatemasu'],
            'A «けいかく も たてた？» responde «まいにち 1じかん べんきょう する こと に した».',
          ),
          question(
            'ja.ex.x45xp6zgpprw5a',
            KEIKAKU,
            '¿Por qué va a ahorrar Yui?',
            'Porque quiere mudarse en verano.',
            ['Porque quiere viajar al mar.', 'Porque va a presentar un examen.', 'Porque quiere comprar un auto.'],
            ['ja-chokin', 'ja-ganbarimasu'],
            'Yui dice «わたし は ちょきん を がんばる。 なつ に ひっこしたい から». Todavía no decidió adónde.',
          ),
          question(
            'ja.ex.o213gi2npj0211',
            HAYAOKI,
            '¿Qué le propone Ayaka a Daisuke?',
            'Correr juntos por la mañana.',
            ['Jugar videojuegos juntos.', 'Ponerse a dieta los dos.', 'Ir juntos al gimnasio de noche.'],
            ['ja-daietto'],
            'Ayaka dice «じゃあ、 いっしょに あさ はしろう» y agrega que también le sirve de dieta (ダイエット に も なる よ).',
          ),
          question(
            'ja.ex.g2wc5pgy43bg8s',
            KENKOU,
            '¿Cómo se siente Nakamura ahora?',
            'Con más energía que antes.',
            ['Muy cansado.', 'Igual que antes.', 'Con ganas de dejar todo.'],
            ['ja-kenkou'],
            'Madrugar le costó (はやおき は むずかしかった です), pero «いま は まえ より げんき です».',
          ),
          ex.translateWrite(
            'Mi meta para el año que viene es ir a Japón.',
            'らいねん の もくひょう は 日本 に 行く こと です。',
            ['ja-mokuhyou'],
            {
              id: 'ja.ex.asxjdjdmtvaca4',
              acceptedAnswers: [
                'らいねん の もくひょう は 日本 へ 行く こと です。',
                'わたし の らいねん の もくひょう は 日本 に 行く こと です。',
              ],
            },
          ),
          ex.shortAnswer(
            'なつやすみ の けいかく は もう たてました か？',
            '¿Ya hiciste el plan de las vacaciones de verano? (Responde que sí: decidiste ir a Okinawa.)',
            'はい、 沖縄 に 行く こと に しました。',
            ['沖縄 に 行く こと に しました。', 'はい、 沖縄 へ 行く こと に しました。'],
            ['ja-tatemasu', 'ja-keikaku'],
            { id: 'ja.ex.avzd7qjg4nailz' },
          ),
        ],
      },
    ],
  },
};
