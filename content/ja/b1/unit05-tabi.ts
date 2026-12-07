import type { JaUnitDef } from '../../ja-course';
import { JA_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés B1 U5 «Viajar por Japón» (docs/JA_B1.md): el condicional 〜ば con verbos (行けば, 見れば,
 * すれば, 来れば), con adjetivos -i (やすければ, よければ) y en negativo (いそがなければ, なければ); なら
 * para «si se trata de… / si es así» (京都 なら, 行く なら, しずか なら) y 〜ば よかった para lamentar
 * lo que no se hizo. Vocabulario del viaje: きっぷ, よやく, しんかんせん, のりかえ, ちかてつ, ホーム,
 * りょかん, くうこう, パスポート, にもつ.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SHINKANSEN = dialogue(
  'ja.stim.b1-u5-shinkansen',
  'María le pregunta a Suzuki, un compañero de clase, cómo ir de Tokio a Kioto.',
  [
    ['マリア', '鈴木 さん、 東京 から 京都 まで、 どう 行けば いい です か？'],
    ['鈴木', 'しんかんせん で 行けば、 2じかん で つきます よ。'],
    ['マリア', 'はやい です ね。 バス は どう です か？'],
    ['鈴木', 'バス なら、 やすい です。 でも、 よる の バス です から、 とても つかれます よ。'],
    ['マリア', 'じゃあ、 しんかんせん に します。 きっぷ は よやく しなければ なりません か？'],
    ['鈴木', 'しゅうまつ なら、 よやく した ほう が いい です。 ひと が たくさん のります から。'],
    ['マリア', 'わかりました。 きょう よやく します。'],
  ],
  JA_B1_RATE,
);

const KUUKOU = dialogue(
  'ja.stim.b1-u5-kuukou',
  'Ayaka y Haruto, dos amigos, llegan corriendo al aeropuerto.',
  [
    ['あやか', 'はると、 はやく！ ひこうき は 10時 だ よ。'],
    ['はると', 'わかって いる よ。 でも、 にもつ が おもくて…'],
    ['あやか', 'パスポート は ある？'],
    ['はると', 'うん、 ここ に ある。 だいじょうぶ。'],
    ['あやか', 'きのう の よる、 にもつ を ようい すれば よかった ね。'],
    ['はると', 'うん。 あさ も、 はやく おきれば よかった。'],
    ['あやか', 'でも、 まだ 1じかん ある から、 だいじょうぶ だ よ。'],
    ['はると', 'じゃあ、 くうこう で コーヒー を 飲もう！'],
  ],
  JA_B1_RATE,
);

const RYOKAN = reading(
  'ja.stim.b1-u5-ryokan',
  'ad',
  'Anuncio de una posada japonesa en Hakone.',
  [
    'しずかな やま の なか の りょかん です。',
    'へや から 見る 富士山 は とても きれい です。',
    'おんせん は あさ 6時 から よる 11時 まで はいれます。',
    'りょうり は 7時 から です。 箱根 の やさい と さかな を どうぞ。',
    'えき から あるいて 30分 です。 にもつ が おもければ、 バス も あります。',
    'しゅうまつ に とまる なら、 はやく よやく して ください。',
  ],
  { title: '箱根 の りょかん' },
);

const NORIKAE = reading(
  'ja.stim.b1-u5-norikae',
  'directions',
  'Yui le explica a María cómo llegar a su casa desde el aeropuerto de Nagoya.',
  [
    'くうこう から でんしゃ で 名古屋 えき まで 来て ください。',
    '名古屋 えき で ちかてつ に のりかえます。',
    'ちかてつ の ホーム は ちょっと とおい です が、 ちず を 見れば すぐ わかります。',
    'ちかてつ で 10分 です。 えき から わたし の いえ まで は あるいて 5分 です。',
    'にもつ が おもければ、 でんわ して ください。 えき まで 行きます。',
    'わからなければ、 れんらく して ください。',
  ],
  { from: 'ゆい', to: 'マリア' },
);

export const JA_B1_U05: JaUnitDef = {
  names: ['マリア', '鈴木', 'ゆい', 'あやか', 'はると', '東京', '京都', '奈良', '箱根', '名古屋'],
  support: [],
  readings: {
    鈴木: 'Suzuki',
    東京: 'Tōkyō',
    京都: 'Kyōto',
    奈良: 'Nara',
    箱根: 'Hakone',
    名古屋: 'Nagoya',
    '1じかん': 'ichijikan',
    '2じかん': 'nijikan',
    '6時': 'rokuji',
    '7時': 'shichiji',
    '10時': 'jūji',
    '11時': 'jūichiji',
    '5分': 'gofun',
    '10分': 'juppun',
    '30分': 'sanjuppun',
  },
  unit: {
    position: 5,
    title: 'Viajar por Japón',
    titleEn: 'しんかんせんで 行けば はやいです',
    description:
      'Moverse por Japón: boletos y reservas, el tren bala, transbordos en el metro, posadas japonesas y el aeropuerto. Poner condiciones con 〜ば, hablar de un tema con なら y lamentar lo que no hiciste con 〜ば よかった.',
    emoji: '🚄',
    objective:
      'Puedes preguntar y explicar cómo llegar a un lugar, reservar transporte y alojamiento, poner condiciones con 〜ば y なら, y decir qué deberías haber hecho con 〜ば よかった.',
    grammar: {
      title: '〜ば · なら · 〜ば よかった',
      explanation:
        'Condicional ば: en los verbos godan, la u final pasa a e + ば (行く → 行けば, かう → かえば, のる → のれば); en los ichidan, る → れば (見る → 見れば, のりかえる → のりかえれば); する → すれば, 来る → 来れば. En los adjetivos -i, い → ければ (やすい → やすければ, いい → よければ). En negativo, ない → なければ (いそがなければ, si no te apuras). どう 〜ば いい です か？ pide un consejo (¿cómo debería…?). なら va después de un sustantivo, un adjetivo -na o la forma plana y significa «si se trata de…, si es así»: 京都 なら、 りょかん が いい です. 〜ば よかった lamenta lo que no hiciste: よやく すれば よかった (debería haber reservado).',
      examples: [
        { target: 'しんかんせん で 行けば、 はやい です。', base: 'Si vas en tren bala, es rápido.' },
        { target: '京都 なら、 りょかん に とまって ください。', base: 'Si es Kioto, alójate en un ryokan.' },
        { target: 'きっぷ を よやく すれば よかった。', base: 'Debería haber reservado el boleto.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U5). Sin revisión nativa: revisar «2じかん で つきます» (sin ぐらい, que todavía no se enseña), «ひと が たくさん のります から» como razón para reservar, «へや から 見る 富士山 は とても きれい です» en el anuncio (lo natural sería 見える, que no se enseña), «おんせん は … はいれます», la coma antes de «にもつ が おもくて…» al final de una línea, «にもつ を ようい すれば よかった» (¿mejor じゅんび?), «名古屋 えき» escrito separado, «ちかてつ の ホーム は ちょっと とおい です が、» y la explicación de なら como «si se trata de…» frente a ば.',
    },
    words: [
      w(
        'ja-yoyaku',
        'よやく',
        'yoyaku',
        'reserva',
        'りょかん の よやく を しました。',
        'Hice la reserva de la posada.',
        [],
        { acceptedTranslations: ['reservación', 'reservar'] },
      ),
      w(
        'ja-kippu',
        'きっぷ',
        'kippu',
        'boleto (de tren)',
        'えき で きっぷ を かいました。',
        'Compré el boleto en la estación.',
        [],
        { acceptedTranslations: ['boleto', 'billete', 'pasaje'], emoji: '🎫' },
      ),
      w(
        'ja-shinkansen',
        'しんかんせん',
        'shinkansen',
        'tren bala',
        'しんかんせん で 大阪 へ 行きます。',
        'Voy a Osaka en tren bala.',
        [],
        { acceptedTranslations: ['shinkansen'], emoji: '🚄' },
      ),
      w(
        'ja-norikaemasu',
        'のりかえます',
        'norikaemasu',
        'hacer transbordo',
        '東京 えき で ちかてつ に のりかえます。',
        'En la estación de Tokio hago transbordo al metro.',
        ['verb-ichidan'],
        { acceptedTranslations: ['cambiar de tren', 'transbordar'] },
      ),
      w(
        'ja-chizu',
        'ちず',
        'chizu',
        'mapa',
        'ちず を 見て ください。',
        'Mira el mapa.',
        [],
        { emoji: '🗺️' },
      ),
      w(
        'ja-kankou',
        'かんこう',
        'kankō',
        'turismo',
        '京都 で かんこう を しました。',
        'Hice turismo en Kioto.',
        [],
        { acceptedTranslations: ['paseo turístico'] },
      ),
      w(
        'ja-annai',
        'あんない',
        'annai',
        'guía, información',
        'ともだち が 京都 を あんない して くれました。',
        'Un amigo me guió por Kioto.',
        [],
        { acceptedTranslations: ['guía', 'información', 'guiar'] },
      ),
      w(
        'ja-ryokan',
        'りょかん',
        'ryokan',
        'posada japonesa',
        'りょかん に とまって、 おんせん に はいりました。',
        'Me alojé en una posada japonesa y me bañé en las aguas termales.',
        [],
        { acceptedTranslations: ['ryokan', 'hostal japonés'] },
      ),
      w(
        'ja-tomarimasu',
        'とまります',
        'tomarimasu',
        'alojarse',
        'きょう は 京都 の ホテル に とまります。',
        'Hoy me alojo en un hotel de Kioto.',
        ['verb-godan'],
        { acceptedTranslations: ['hospedarse', 'quedarse'] },
      ),
      w(
        'ja-chikatetsu',
        'ちかてつ',
        'chikatetsu',
        'metro',
        'ちかてつ は べんり です。',
        'El metro es práctico.',
        [],
        { acceptedTranslations: ['subte', 'subterráneo'], emoji: '🚇' },
      ),
      w(
        'ja-nimotsu',
        'にもつ',
        'nimotsu',
        'equipaje',
        'にもつ が おもい です。',
        'El equipaje pesa.',
        [],
        { acceptedTranslations: ['maleta', 'bulto'], emoji: '🧳' },
      ),
      w(
        'ja-pasupouto',
        'パスポート',
        'pasupōto',
        'pasaporte',
        'パスポート を わすれないで ください。',
        'No olvides el pasaporte.',
        [],
      ),
      w(
        'ja-kuukou',
        'くうこう',
        'kūkō',
        'aeropuerto',
        'くうこう まで バス で 1じかん です。',
        'Al aeropuerto hay una hora en autobús.',
        [],
        { emoji: '🛫' },
      ),
      w(
        'ja-p-nara',
        'なら',
        'nara',
        'si es así, en cuanto a',
        '京都 なら、 しんかんせん が はやい です よ。',
        'Si es a Kioto, el tren bala es rápido.',
        ['particle'],
        { acceptedTranslations: ['si se trata de', 'en cuanto a'] },
      ),
      w(
        'ja-basho',
        'ばしょ',
        'basho',
        'lugar',
        'ここ は しずかな ばしょ です ね。',
        'Este es un lugar tranquilo, ¿no?',
        [],
        { acceptedTranslations: ['sitio'], emoji: '📍' },
      ),
      w(
        'ja-houmu',
        'ホーム',
        'hōmu',
        'andén',
        'しんかんせん の ホーム は どこ です か？',
        '¿Dónde está el andén del tren bala?',
        [],
        { acceptedTranslations: ['plataforma'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'しんかんせん で 行けば',
        objective: 'Hablar de boletos, reservas y el tren bala, y poner condiciones con 〜ば.',
        intro: {
          explanation:
            'La forma ば dice «si…»: en los verbos godan, la u final pasa a e + ば (行く → 行けば, かう → かえば); en los ichidan, る → れば (見る → 見れば); する → すれば y 来る → 来れば. Para pedir un consejo: どう 行けば いい です か？ (¿cómo debería ir?), どこ で かえば いい です か？ (¿dónde debería comprarlo?).',
          examples: [
            { target: 'しんかんせん で 行けば、 はやい です。', base: 'Si vas en tren bala, es rápido.' },
            { target: 'きっぷ は どこ で かえば いい です か？', base: '¿Dónde debería comprar el boleto?' },
          ],
        },
        takeaways: [
          'Puedes poner una condición con la forma ば de los verbos.',
          'Puedes pedir consejo con 〜ば いい です か.',
        ],
        exercises: [
          ex.translationChoice(
            'しんかんせん',
            'tren bala',
            ['metro', 'avión', 'autobús'],
            ['ja-shinkansen'],
            { id: 'ja.ex.wvp56zbgx59ggz' },
          ),
          ex.imageChoice('🎫', 'きっぷ', ['かさ', 'とけい', 'ノート'], ['ja-kippu'], { id: 'ja.ex.6h3llq8aj679e4' }),
          ex.matchPairs(
            [
              ['よやく', 'reserva'],
              ['きっぷ', 'boleto (de tren)'],
              ['しんかんせん', 'tren bala'],
              ['ホーム', 'andén'],
            ],
            ['ja-yoyaku', 'ja-kippu', 'ja-shinkansen', 'ja-houmu'],
            { id: 'ja.ex.zvo17pp5d2ma22' },
          ),
          ex.fillBlank(
            'しんかんせん で ___、 2じかん で 京都 に つきます。',
            'Si vas en tren bala, llegas a Kioto en dos horas.',
            '行けば',
            ['行かなければ', '行きました', '行こう'],
            ['ja-shinkansen'],
            {
              id: 'ja.ex.acc7x0rg78eqwy',
              explanation: '行く es godan: la u pasa a e + ば → 行けば (si vas).',
            },
          ),
          ex.listenChoice(
            'きっぷ は えき で かえば いい です よ。',
            [
              'きっぷ は えき で かいました よ。',
              'きっぷ は えき で よやく すれば いい です よ。',
              'きっぷ は コンビニ で かえば いい です よ。',
            ],
            ['ja-kippu', 'ja-yoyaku'],
            { id: 'ja.ex.qq5f5iwyk86v39' },
          ),
          ex.fillBlank(
            'しんかんせん の ___ は どこ です か？',
            '¿Dónde está el andén del tren bala?',
            'ホーム',
            ['きっぷ', 'よやく', 'でんしゃ'],
            ['ja-houmu', 'ja-shinkansen'],
            { id: 'ja.ex.avuhe5bx34az0i', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'よやく ___、 すわれます よ。',
            'Si reservas, puedes ir sentado.',
            'すれば',
            ['しなければ', 'しても', 'しよう'],
            ['ja-yoyaku'],
            {
              id: 'ja.ex.mf9kz5audt8et4',
              explanation: 'する es irregular: su forma ば es すれば.',
            },
          ),
          ex.orderWords(
            'しんかんせん の きっぷ を よやく しました',
            'Reservé el boleto del tren bala.',
            ['ja-kippu', 'ja-yoyaku'],
            { id: 'ja.ex.g2chmkgx8z7bz0' },
          ),
          ex.translateWrite(
            'Si vas en tren bala, es rápido.',
            'しんかんせん で 行けば、 はやい です。',
            ['ja-shinkansen'],
            { id: 'ja.ex.g7wyku1ub5q8wd', acceptedAnswers: ['しんかんせん で 行けば はやい です よ。'] },
          ),
          ex.shortAnswer(
            '京都 まで どう 行けば いい です か？',
            '¿Cómo debería ir hasta Kioto? (Responde: si vas en tren bala, es rápido.)',
            'しんかんせん で 行けば、 はやい です よ。',
            ['しんかんせん で 行けば、 はやい です。', 'しんかんせん で 行けば いい です。'],
            ['ja-shinkansen'],
            { id: 'ja.ex.v4ewi8t50ggnbt' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'ちかてつ に のりかえます',
        objective: 'Explicar transbordos y usar 〜ば con adjetivos y en negativo.',
        intro: {
          explanation:
            'Los adjetivos -i también tienen forma ば: い → ければ (とおい → とおければ, si está lejos; いい → よければ). En negativo, la forma ない pasa a なければ: いそがない → いそがなければ (si no te apuras). のりかえます (hacer transbordo) lleva に para el transporte nuevo: ちかてつ に のりかえます.',
          examples: [
            {
              target: '名古屋 で ちかてつ に のりかえます。',
              base: 'En Nagoya hago transbordo al metro.',
            },
            { target: 'ちず を 見れば、 すぐ わかります よ。', base: 'Si miras el mapa, lo entiendes enseguida.' },
          ],
        },
        takeaways: [
          'Puedes explicar dónde hacer transbordo.',
          'Puedes poner condiciones con adjetivos (〜ければ) y en negativo (〜なければ).',
        ],
        exercises: [
          ex.translationChoice(
            'のりかえます',
            'hacer transbordo',
            ['subirse', 'alojarse', 'apurarse'],
            ['ja-norikaemasu'],
            { id: 'ja.ex.6uegwf73fpeodc' },
          ),
          ex.translationChoice('ちかてつ', 'metro', ['tren bala', 'autobús', 'avión'], ['ja-chikatetsu'], {
            id: 'ja.ex.z8q7n6li8lciou',
          }),
          ex.imageChoice('🗺️', 'ちず', ['きっぷ', 'しんぶん', 'てがみ'], ['ja-chizu'], { id: 'ja.ex.ovtt8e56f9yg73' }),
          ex.matchPairs(
            [
              ['のりかえます', 'hacer transbordo'],
              ['ちかてつ', 'metro'],
              ['ちず', 'mapa'],
              ['ばしょ', 'lugar'],
            ],
            ['ja-norikaemasu', 'ja-chikatetsu', 'ja-chizu', 'ja-basho'],
            { id: 'ja.ex.w2xegah38cu58f' },
          ),
          ex.fillBlank(
            'ちず を ___、 すぐ わかります よ。',
            'Si miras el mapa, lo entiendes enseguida.',
            '見れば',
            ['見なければ', '見ました', '見よう'],
            ['ja-chizu'],
            {
              id: 'ja.ex.92lyi4fpebprje',
              explanation: '見る es ichidan: る → れば → 見れば.',
            },
          ),
          ex.listenChoice(
            '名古屋 で ちかてつ に のりかえなければ なりません。',
            [
              '名古屋 で ちかてつ に のりかえなくても いい です。',
              '名古屋 で しんかんせん に のりかえなければ なりません。',
              '京都 で ちかてつ に のりかえなければ なりません。',
            ],
            ['ja-norikaemasu', 'ja-chikatetsu'],
            { id: 'ja.ex.djn7l1hbk8rg83' },
          ),
          ex.fillBlank(
            'その ばしょ が えき から ___、 バス で 行きましょう。',
            'Si ese lugar está lejos de la estación, vamos en autobús.',
            'とおければ',
            ['とおくて', 'とおい', 'とおかった'],
            ['ja-basho'],
            {
              id: 'ja.ex.1zv37venhqpob3',
              explanation: 'Adjetivo -i: い → ければ. とおい → とおければ (si está lejos).',
            },
          ),
          ex.fillBlank(
            'この ___ は しずか です から、 よく 本 を よみます。',
            'Este lugar es tranquilo, así que leo libros aquí a menudo.',
            'ばしょ',
            ['ちず', 'ちかてつ', 'きっぷ'],
            ['ja-basho'],
            { id: 'ja.ex.a9vkvqt9qiw7xj', skill: 'vocabulary' },
          ),
          ex.translateWrite(
            'Si haces transbordo al metro, llegas enseguida.',
            'ちかてつ に のりかえれば、 すぐ つきます。',
            ['ja-norikaemasu'],
            { id: 'ja.ex.t7t3y7xqfol86l', acceptedAnswers: ['ちかてつ に のりかえれば すぐ つきます よ。'] },
          ),
          ex.shortAnswer(
            'どこ で ちかてつ に のりかえます か？',
            '¿Dónde haces transbordo al metro? (Responde: en Nagoya.)',
            '名古屋 で のりかえます。',
            ['名古屋 です。', '名古屋 で ちかてつ に のりかえます。'],
            ['ja-norikaemasu', 'ja-chikatetsu'],
            { id: 'ja.ex.2ris4koek4msfr' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '京都 なら、 りょかん',
        objective: 'Recomendar lugares y alojamiento con なら.',
        intro: {
          explanation:
            'なら va después de un sustantivo, un adjetivo -na o la forma plana de un verbo y significa «si se trata de…, si es así»: sirve para recomendar algo sobre lo que dijo el otro. — 京都 へ 行きたい です。 — 京都 なら、 りょかん が いい です よ. Con un verbo: 京都 へ 行く なら、 よやく した ほう が いい です (si vas a ir a Kioto, mejor reserva). とまります es «alojarse» y lleva に: りょかん に とまります.',
          examples: [
            { target: '京都 なら、 りょかん が いい です よ。', base: 'Si es Kioto, una posada japonesa es buena opción.' },
            {
              target: 'りょかん に とまる なら、 はやく よやく して ください。',
              base: 'Si vas a alojarte en un ryokan, reserva pronto.',
            },
          ],
        },
        takeaways: [
          'Puedes recomendar algo con なら (si se trata de…).',
          'Puedes hablar de alojarte en una posada japonesa y de hacer turismo.',
        ],
        exercises: [
          ex.translationChoice(
            'りょかん',
            'posada japonesa',
            ['hotel', 'aeropuerto', 'templo'],
            ['ja-ryokan'],
            { id: 'ja.ex.l8dfyohf0vip80' },
          ),
          ex.translationChoice(
            'とまります',
            'alojarse',
            ['hacer transbordo', 'viajar', 'descansar'],
            ['ja-tomarimasu'],
            { id: 'ja.ex.f07jwto84srk6i' },
          ),
          ex.matchPairs(
            [
              ['りょかん', 'posada japonesa'],
              ['とまります', 'alojarse'],
              ['かんこう', 'turismo'],
              ['あんない', 'guía, información'],
            ],
            ['ja-ryokan', 'ja-tomarimasu', 'ja-kankou', 'ja-annai'],
            { id: 'ja.ex.p3q9nqeuzrtrkn' },
          ),
          ex.fillBlank(
            'おんせん ___、 箱根 が いい です よ。',
            'Si se trata de aguas termales, Hakone es buena opción.',
            'なら',
            ['から', 'まで', 'より'],
            ['ja-p-nara'],
            {
              id: 'ja.ex.veopq44xjf5fev',
              explanation: 'なら toma el tema que dijo el otro y da una recomendación: おんせん なら (si se trata de aguas termales).',
            },
          ),
          ex.listenChoice(
            '京都 へ 行く なら、 りょかん に とまって ください。',
            [
              '京都 へ 行く なら、 ホテル に とまって ください。',
              '奈良 へ 行く なら、 りょかん に とまって ください。',
              '京都 へ 行った とき、 りょかん に とまりました。',
            ],
            ['ja-p-nara', 'ja-ryokan', 'ja-tomarimasu'],
            { id: 'ja.ex.wr4pe54k8202gr' },
          ),
          question(
            'ja.ex.tbhqik5onbmzaa',
            SHINKANSEN,
            '¿Cuánto tarda el tren bala de Tokio a Kioto?',
            'Dos horas.',
            ['Siete horas.', 'Una hora.', 'Toda la noche.'],
            ['ja-shinkansen'],
            'Suzuki dice «しんかんせん で 行けば、 2じかん で つきます よ».',
          ),
          question(
            'ja.ex.h2ipxsj3vwrlp0',
            SHINKANSEN,
            '¿Qué le aconseja Suzuki sobre el boleto?',
            'Reservarlo si viaja el fin de semana, porque viaja mucha gente.',
            [
              'No hace falta reservar nunca.',
              'Comprarlo en el tren.',
              'Tomar el autobús de noche porque es barato.',
            ],
            ['ja-yoyaku', 'ja-p-nara'],
            'Suzuki responde «しゅうまつ なら、 よやく した ほう が いい です。 ひと が たくさん のります から».',
          ),
          ex.fillBlank(
            'ともだち が 京都 を ___ して くれました。',
            'Un amigo me guió por Kioto.',
            'あんない',
            ['かんこう', 'よやく', 'りょかん'],
            ['ja-annai'],
            { id: 'ja.ex.w5gnuq7p39fmdg', skill: 'vocabulary' },
          ),
          ex.translateWrite(
            'Si vas a Kioto, es mejor alojarte en una posada japonesa.',
            '京都 へ 行く なら、 りょかん に とまった ほう が いい です。',
            ['ja-p-nara', 'ja-ryokan', 'ja-tomarimasu'],
            {
              id: 'ja.ex.24l31n2v50sfny',
              acceptedAnswers: ['京都 に 行く なら、 りょかん に とまった ほう が いい です。'],
            },
          ),
          ex.shortAnswer(
            'かんこう なら、 どこ が いい です か？',
            'Para hacer turismo, ¿qué lugar es bueno? (Responde: si es para turismo, Nara es bueno.)',
            'かんこう なら、 奈良 が いい です。',
            ['奈良 が いい です。', 'かんこう なら、 奈良 が いい です よ。'],
            ['ja-kankou', 'ja-p-nara'],
            { id: 'ja.ex.zztms6l8780tbi' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'よやく すれば よかった',
        objective: 'Moverte por el aeropuerto y lamentar lo que no hiciste con 〜ば よかった.',
        intro: {
          explanation:
            '〜ば よかった dice «debería haber…»: lamentas algo que no hiciste. Forma ば + よかった: はやく おきれば よかった (debería haberme levantado temprano), よやく すれば よかった (debería haber reservado). Con です suena más cortés: 〜ば よかった です. Para el aeropuerto: くうこう, パスポート y にもつ (el equipaje).',
          examples: [
            { target: 'くうこう に はやく 来れば よかった。', base: 'Debería haber llegado temprano al aeropuerto.' },
            { target: 'パスポート を わすれないで ください。', base: 'No olvides el pasaporte.' },
          ],
        },
        takeaways: [
          'Puedes lamentar lo que no hiciste con 〜ば よかった.',
          'Puedes hablar del aeropuerto, el pasaporte y el equipaje.',
        ],
        exercises: [
          ex.translationChoice(
            'くうこう',
            'aeropuerto',
            ['estación', 'puerto', 'posada japonesa'],
            ['ja-kuukou'],
            { id: 'ja.ex.h9p16e257iqjx2' },
          ),
          ex.translationChoice(
            'パスポート',
            'pasaporte',
            ['billetera', 'boleto (de tren)', 'mapa'],
            ['ja-pasupouto'],
            { id: 'ja.ex.h5x4usgclmry1d' },
          ),
          ex.imageChoice('🧳', 'にもつ', ['きっぷ', 'ちず', 'かさ'], ['ja-nimotsu'], { id: 'ja.ex.cz9ck2u51ncago' }),
          ex.matchPairs(
            [
              ['くうこう', 'aeropuerto'],
              ['パスポート', 'pasaporte'],
              ['にもつ', 'equipaje'],
              ['よやく', 'reserva'],
            ],
            ['ja-kuukou', 'ja-pasupouto', 'ja-nimotsu', 'ja-yoyaku'],
            { id: 'ja.ex.glp2kd6ed74sl4' },
          ),
          ex.fillBlank(
            'パスポート を わすれました。 にもつ を よく ___ よかった。',
            'Olvidé el pasaporte. Debería haber revisado bien el equipaje.',
            '見れば',
            ['見なければ', '見て', '見よう'],
            ['ja-pasupouto', 'ja-nimotsu'],
            {
              id: 'ja.ex.njkqvhurgm0po0',
              explanation: 'Lamento: forma ば + よかった. 見る → 見れば よかった (debería haberlo revisado).',
            },
          ),
          ex.listenChoice(
            'くうこう に はやく 来れば よかった。',
            [
              'くうこう に はやく 来て よかった。',
              'えき に はやく 来れば よかった。',
              'くうこう に はやく 来なければ なりません。',
            ],
            ['ja-kuukou'],
            { id: 'ja.ex.qe6afl1r2i411q' },
          ),
          question(
            'ja.ex.b7m79zj1xuhbbx',
            KUUKOU,
            '¿Qué lamenta Haruto?',
            'No haberse levantado temprano.',
            ['Haber olvidado el pasaporte.', 'Haber perdido el avión.', 'No haber reservado el hotel.'],
            ['ja-nimotsu'],
            'Haruto dice «あさ も、 はやく おきれば よかった»: debería haberse levantado temprano. El pasaporte lo tiene (ここ に ある).',
          ),
          question(
            'ja.ex.hotn022kr6h6ih',
            KUUKOU,
            '¿Por qué dice Ayaka que no hay problema?',
            'Porque todavía falta una hora.',
            ['Porque el avión sale a las once.', 'Porque Haruto lleva poco equipaje.', 'Porque van en tren bala.'],
            ['ja-kuukou'],
            'Ayaka dice «まだ 1じかん ある から、 だいじょうぶ だ よ».',
          ),
          ex.translateWrite(
            'Debería haber reservado.',
            'よやく すれば よかった。',
            ['ja-yoyaku'],
            { id: 'ja.ex.47m7afrpryzv4b', acceptedAnswers: ['よやく すれば よかった です。'] },
          ),
          ex.shortAnswer(
            'パスポート は どこ です か？',
            '¿Dónde está el pasaporte? (Responde: está en el equipaje.)',
            'にもつ の なか に あります。',
            ['にもつ の なか です。', 'パスポート は にもつ の なか に あります。'],
            ['ja-pasupouto', 'ja-nimotsu'],
            { id: 'ja.ex.lw1kz988rnmjj6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'りょこう の けいかく',
        objective: 'Entender un anuncio y unas indicaciones de viaje, y combinar ば, なら y ば よかった.',
        intro: {
          explanation:
            'Para planear un viaje se combinan las tres formas: ば para las condiciones (にもつ が おもければ、 バス で 行きます), なら para recomendar sobre un tema (しゅうまつ に とまる なら、 よやく して ください) y 〜ば よかった para lamentar después (よやく すれば よかった). Lee los anuncios y las indicaciones buscando esas condiciones.',
          examples: [
            {
              target: 'にもつ が おもければ、 でんわ して ください。',
              base: 'Si el equipaje pesa, llama por teléfono.',
            },
            {
              target: 'パスポート が なければ、 ひこうき に のれません。',
              base: 'Si no tienes pasaporte, no puedes subir al avión.',
            },
          ],
        },
        takeaways: [
          'Puedes entender las condiciones de un anuncio y unas indicaciones.',
          'Puedes explicar un viaje con ば, なら y 〜ば よかった.',
        ],
        exercises: [
          question(
            'ja.ex.ym7r5ggqwsnucl',
            RYOKAN,
            '¿Hasta qué hora se pueden usar las aguas termales?',
            'Hasta las once de la noche.',
            ['Hasta las siete de la tarde.', 'Hasta las seis de la mañana.', 'Todo el día.'],
            ['ja-ryokan'],
            'El anuncio dice «おんせん は あさ 6時 から よる 11時 まで はいれます».',
          ),
          question(
            'ja.ex.ohguult8rs74yv',
            RYOKAN,
            '¿Qué recomienda el anuncio si quieres alojarte el fin de semana?',
            'Reservar pronto.',
            ['Llegar en autobús.', 'Llamar desde la estación.', 'Llevar poco equipaje.'],
            ['ja-tomarimasu', 'ja-p-nara'],
            'La última línea dice «しゅうまつ に とまる なら、 はやく よやく して ください».',
          ),
          question(
            'ja.ex.su5ctwvacuqb5a',
            NORIKAE,
            '¿Dónde tiene que hacer transbordo María?',
            'En la estación de Nagoya, al metro.',
            ['En el aeropuerto, al autobús.', 'En la estación de Tokio, al tren bala.', 'Cerca de la casa de Yui.'],
            ['ja-norikaemasu', 'ja-chikatetsu'],
            'Yui escribe «名古屋 えき で ちかてつ に のりかえます».',
          ),
          question(
            'ja.ex.zt6ymkrfdc457p',
            NORIKAE,
            '¿Qué tiene que hacer María si el equipaje le pesa?',
            'Llamar a Yui, que va a ir a buscarla a la estación.',
            ['Tomar un taxi.', 'Dejar el equipaje en el aeropuerto.', 'Mirar el mapa.'],
            ['ja-nimotsu'],
            'Yui escribe «にもつ が おもければ、 でんわ して ください。 えき まで 行きます».',
          ),
          ex.listenChoice(
            'にもつ が おもければ、 でんわ して ください。',
            [
              'にもつ が 大きければ、 でんわ して ください。',
              'にもつ が おもければ、 メール して ください。',
              'パスポート が なければ、 でんわ して ください。',
            ],
            ['ja-nimotsu'],
            { id: 'ja.ex.g0ng6u3fsyx1j2' },
          ),
          ex.fillBlank(
            'はやく よやく ___ よかった。 もう きっぷ が ありません。',
            'Debería haber reservado antes. Ya no quedan boletos.',
            'すれば',
            ['しなければ', 'して', 'しよう'],
            ['ja-yoyaku', 'ja-kippu'],
            {
              id: 'ja.ex.ll65yiztkv74d8',
              explanation: 'Lamento: forma ば + よかった. する → すれば よかった.',
            },
          ),
          ex.translationChoice(
            'なら',
            'si es así, en cuanto a',
            ['porque', 'hasta', 'por eso'],
            ['ja-p-nara'],
            { id: 'ja.ex.8e303wc5c2tqn2' },
          ),
          ex.orderWords(
            '東京 えき で しんかんせん に のりかえます',
            'En la estación de Tokio hago transbordo al tren bala.',
            ['ja-norikaemasu', 'ja-shinkansen'],
            { id: 'ja.ex.u8e7v70lwb6wbt' },
          ),
          ex.translateWrite(
            'Si no tienes pasaporte, no puedes subir al avión.',
            'パスポート が なければ、 ひこうき に のれません。',
            ['ja-pasupouto'],
            { id: 'ja.ex.zzcskk0pb69ebg', acceptedAnswers: ['パスポート が なければ ひこうき に のれません よ。'] },
          ),
          ex.shortAnswer(
            'こんど の りょこう、 どこ に とまります か？',
            '¿Dónde te alojas en el próximo viaje? (Responde: en una posada japonesa de Hakone.)',
            '箱根 の りょかん に とまります。',
            ['箱根 の りょかん です。', 'りょかん に とまります。'],
            ['ja-ryokan', 'ja-tomarimasu'],
            { id: 'ja.ex.b46xnil7dgc55t' },
          ),
        ],
      },
    ],
  },
};
