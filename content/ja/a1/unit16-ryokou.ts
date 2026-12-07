import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U16 «Lo que hice: un viaje» (docs/JA_A1_A2.md): contar un viaje en pasado: verbos en
 * ました (いきました, とりました, かいました, あいました), adjetivos en かった (たのしかった) y です en
 * でした (どう でした か？). で marca el lugar de la acción (うみ で およぎました) y あいます va con に
 * (ともだち に あいました). つかれました = «estoy cansado» (el japonés lo ve como algo que ya pasó).
 * Cultura: おみやげ (traer recuerdos, a menudo comida, a la familia y a los compañeros de trabajo) y el
 * おんせん (aguas termales: uno se baña sin ropa, después de lavarse).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const KAIWA = dialogue(
  'ja.stim.a1-u16-kaiwa',
  'El lunes, en la oficina, el señor Yamada le pregunta a Ana por su viaje.',
  [
    ['山田', 'アナ さん、 りょこう は どう でした か？'],
    ['アナ', 'とても たのしかった です。 沖縄 へ 行きました。'],
    ['山田', 'いい です ね！ なに を しました か？'],
    ['アナ', 'うみ で およぎました。 しゃしん も たくさん とりました。'],
    ['山田', 'てんき は どう でした か？'],
    ['アナ', 'まいにち はれ でした。 でも、 ちょっと あつかった です。'],
  ],
  JA_A1_RATE,
);

const HAGAKI = reading(
  'ja.stim.a1-u16-hagaki',
  'postcard',
  'Hiroshi le escribe una postal a Sakura desde un pueblo de aguas termales.',
  [
    'さくら さん、 こんにちは。',
    'いま 箱根 に います。',
    'きのう は やま へ 行きました。',
    'たくさん あるいて、 とても つかれました。',
    'でも、 ホテル の おんせん は とても よかった です。',
    'おみやげ も かいました よ。',
  ],
  { from: 'ひろし', to: 'さくら' },
);

export const JA_A1_U16: JaUnitDef = {
  names: ['アナ', '山田', 'ひろし', 'さくら', '沖縄', '箱根', '東京'],
  support: ['たくさん'],
  readings: { 山田: 'Yamada', 沖縄: 'Okinawa', 箱根: 'Hakone', 東京: 'Tōkyō' },
  unit: {
    position: 16,
    title: 'Lo que hice: un viaje',
    titleEn: 'りょこうは どうでしたか',
    description:
      'Contar un viaje en pasado: どう でした か, たのしかった です, しゃしん を とりました, おみやげ を かいました, うみ で およぎました. で para el lugar de la acción y las おみやげ.',
    emoji: '🗻',
    objective:
      'Puedes contar un viaje: adónde fuiste, qué hiciste, qué compraste y qué tal estuvo, y preguntarle a otra persona por el suyo.',
    grammar: {
      title: 'ました · かった · でした · で (lugar de la acción)',
      explanation:
        'Para contar lo que hiciste, el verbo va en ました: 行きました, しゃしん を とりました, おみやげ を かいました; en negativo, ませんでした. Los adjetivos -i van en かった (たのしかった です) y los adjetivos -na y los sustantivos, en でした (きれい でした, はれ でした). Para preguntar qué tal estuvo algo: どう でした か？ El lugar donde haces algo lleva で: うみ で およぎました; el lugar adonde vas, へ o に. あいます (encontrarse con) va con に: ともだち に あいました. Y cuando estás cansado se dice つかれました, en pasado.',
      examples: [
        {
          target: 'りょこう は どう でした か？ — とても たのしかった です。',
          base: '¿Qué tal estuvo el viaje? — Muy divertido.',
        },
        { target: 'うみ で およぎました。', base: 'Nadé en el mar.' },
        { target: 'かぞく に おみやげ を かいました。', base: 'Le compré recuerdos a mi familia.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U16). Revisar «いま 箱根 に います» y «ホテル の おんせん は とても よかった です» en la postal, «つかれました» traducido como «estoy cansado», あそびます traducido como «divertirse, salir» (no es «jugar» un deporte), «ともだち に あいました» (también se acepta と), y la explicación cultural de おみやげ y おんせん. たくさん va como apoyo (なに ya es apoyo de A1 U6). Sin revisión nativa.',
    },
    words: [
      w(
        'ja-ryokou',
        'りょこう',
        'ryokō',
        'viaje',
        'りょこう は どう でした か？',
        '¿Qué tal estuvo el viaje?',
        [],
        { emoji: '🧳' },
      ),
      w(
        'ja-umi',
        'うみ',
        'umi',
        'mar',
        'なつ に うみ へ 行きました。',
        'En verano fui al mar.',
        [],
        { emoji: '🌊', acceptedTranslations: ['playa'] },
      ),
      w(
        'ja-yama',
        'やま',
        'yama',
        'montaña',
        'やま は とても きれい でした。',
        'La montaña estaba muy linda.',
        [],
        { emoji: '⛰️' },
      ),
      w(
        'ja-shashin',
        'しゃしん',
        'shashin',
        'foto',
        'ここ で しゃしん を とりましょう。',
        'Saquemos una foto aquí.',
        [],
        { emoji: '📷', acceptedTranslations: ['fotografía'] },
      ),
      w(
        'ja-torimasu',
        'とります',
        'torimasu',
        'sacar (una foto); tomar',
        'しゃしん を たくさん とりました。',
        'Saqué muchas fotos.',
        ['verb-godan'],
        { acceptedTranslations: ['sacar', 'tomar'] },
      ),
      w(
        'ja-kaimasu',
        'かいます',
        'kaimasu',
        'comprar',
        'えき で おみやげ を かいました。',
        'Compré recuerdos en la estación.',
        ['verb-godan'],
        { emoji: '🛍️' },
      ),
      w(
        'ja-aimasu',
        'あいます',
        'aimasu',
        'encontrarse con, ver a',
        'えき で ともだち に あいました。',
        'Me encontré con un amigo en la estación.',
        ['verb-godan'],
        { acceptedTranslations: ['encontrarse con', 'ver a alguien'] },
      ),
      w(
        'ja-tanoshii',
        'たのしい',
        'tanoshii',
        'divertido',
        'りょこう は とても たのしかった です。',
        'El viaje fue muy divertido.',
        ['i-adjective'],
        { acceptedTranslations: ['divertida', 'entretenido'] },
      ),
      w(
        'ja-dou',
        'どう',
        'dō',
        '¿cómo? (qué tal)',
        'てんき は どう でした か？',
        '¿Qué tal estuvo el tiempo?',
        [],
        { acceptedTranslations: ['¿qué tal?'] },
      ),
      w(
        'ja-omiyage',
        'おみやげ',
        'omiyage',
        'recuerdo, regalo de viaje',
        'かぞく に おみやげ を かいました。',
        'Le compré recuerdos a mi familia.',
        [],
        { emoji: '🎁', acceptedTranslations: ['recuerdo', 'souvenir'] },
      ),
      w(
        'ja-hoteru',
        'ホテル',
        'hoteru',
        'hotel',
        'ホテル は えき の ちかく でした。',
        'El hotel estaba cerca de la estación.',
        [],
        { emoji: '🏨' },
      ),
      w(
        'ja-onsen',
        'おんせん',
        'onsen',
        'aguas termales',
        'ホテル の おんせん は とても よかった です。',
        'Las aguas termales del hotel estuvieron muy buenas.',
        [],
        { emoji: '♨️', acceptedTranslations: ['termas'] },
      ),
      w(
        'ja-asobimasu',
        'あそびます',
        'asobimasu',
        'divertirse, salir',
        'ともだち と うみ で あそびました。',
        'Me divertí con mis amigos en el mar.',
        ['verb-godan'],
        { acceptedTranslations: ['divertirse', 'jugar', 'pasarla bien'] },
      ),
      w(
        'ja-oyogimasu',
        'およぎます',
        'oyogimasu',
        'nadar',
        'うみ で およぎました。',
        'Nadé en el mar.',
        ['verb-godan'],
        { emoji: '🏊' },
      ),
      w(
        'ja-tsukaremasu',
        'つかれます',
        'tsukaremasu',
        'cansarse',
        'きょう は とても つかれました。',
        'Hoy estoy muy cansado.',
        ['verb-ichidan'],
        { emoji: '😮‍💨', acceptedTranslations: ['estar cansado'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'りょこう は どう でしたか',
        objective: 'Preguntar y decir qué tal estuvo un viaje.',
        intro: {
          explanation:
            'Para preguntar qué tal estuvo algo: X は どう でした か？ (どう = ¿qué tal?, でした = pasado de です). Para responder con un adjetivo -i, い cambia por かった: たのしい → たのしかった です (fue divertido). Con un adjetivo -na, でした: きれい でした. りょこう es viaje; うみ, el mar; やま, la montaña.',
          examples: [
            { target: 'りょこう は どう でした か？', base: '¿Qué tal estuvo el viaje?' },
            { target: 'とても たのしかった です。', base: 'Fue muy divertido.' },
          ],
        },
        takeaways: [
          'Puedes preguntar qué tal estuvo algo con どう でした か.',
          'Puedes decir que fue divertido con たのしかった です.',
        ],
        exercises: [
          ex.translationChoice(
            'りょこう',
            'viaje',
            ['mar', 'montaña', 'foto'],
            ['ja-ryokou'],
            { id: 'ja.ex.adw1mmnez5dslf' },
          ),
          ex.translationChoice(
            'うみ',
            'mar',
            ['montaña', 'viaje', 'aguas termales'],
            ['ja-umi'],
            { id: 'ja.ex.yxmv8aajfmgiug' },
          ),
          ex.matchPairs(
            [
              ['りょこう', 'viaje'],
              ['うみ', 'mar'],
              ['やま', 'montaña'],
              ['たのしい', 'divertido'],
            ],
            ['ja-ryokou', 'ja-umi', 'ja-yama', 'ja-tanoshii'],
            { id: 'ja.ex.vw3ktdyqfs6pl3' },
          ),
          ex.listenChoice(
            'りょこう は どう でした か？',
            ['りょこう は どう です か？', 'しごと は どう でした か？', 'りょこう は どこ でした か？'],
            ['ja-ryokou', 'ja-dou'],
            { id: 'ja.ex.5tjxtrx3lu2tsh' },
          ),
          ex.fillBlank(
            'りょこう は とても ___ です。',
            'El viaje fue muy divertido.',
            'たのしかった',
            ['たのしい', 'たのしくない', 'たのしくて'],
            ['ja-tanoshii'],
            {
              id: 'ja.ex.9f3lgez0t1o5v9',
              explanation: 'Pasado de un adjetivo -i: たのしい → たのしかった です.',
            },
          ),
          ex.fillBlank(
            'やま は ___ でした か？',
            '¿Qué tal estuvo la montaña?',
            'どう',
            ['どこ', 'だれ', 'いくら'],
            ['ja-dou', 'ja-yama'],
            { id: 'ja.ex.p1eaoed4bkk1fi', skill: 'vocabulary' },
          ),
          ex.orderWords('うみ は とても きれい でした', 'El mar estaba muy lindo.', ['ja-umi'], {
            id: 'ja.ex.okwxwxzdqhsshq',
          }),
          ex.translateWrite(
            '¿Qué tal estuvo el viaje?',
            'りょこう は どう でした か？',
            ['ja-ryokou', 'ja-dou'],
            { id: 'ja.ex.aiim3ot3r8z6eh' },
          ),
          ex.shortAnswer(
            'りょこう は どう でした か？',
            '¿Qué tal estuvo el viaje? (Responde que fue muy divertido.)',
            'とても たのしかった です。',
            ['たのしかった です。', 'とても たのしかった です よ。', 'りょこう は とても たのしかった です。'],
            ['ja-tanoshii'],
            { id: 'ja.ex.z5a4ujiclgyca6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'しゃしん と おみやげ',
        objective: 'Contar que sacaste fotos y compraste recuerdos.',
        intro: {
          explanation:
            'Para contar lo que hiciste, el verbo va en ました: とります → とりました (saqué), かいます → かいました (compré). しゃしん を とります es sacar una foto. En Japón, al volver de un viaje se traen おみやげ, casi siempre algo de comer típico del lugar, para la familia y para los compañeros de trabajo: es casi una obligación.',
          examples: [
            { target: 'しゃしん を たくさん とりました。', base: 'Saqué muchas fotos.' },
            { target: 'かぞく に おみやげ を かいました。', base: 'Le compré recuerdos a mi familia.' },
          ],
        },
        takeaways: [
          'Puedes contar lo que hiciste con el verbo en ました.',
          'Puedes decir que sacaste fotos y compraste おみやげ.',
        ],
        exercises: [
          ex.translationChoice(
            'しゃしん',
            'foto',
            ['mar', 'recuerdo, regalo de viaje', 'hotel'],
            ['ja-shashin'],
            { id: 'ja.ex.sicbd3ubnnt9z2' },
          ),
          ex.translationChoice(
            'おみやげ',
            'recuerdo, regalo de viaje',
            ['foto', 'viaje', 'hotel'],
            ['ja-omiyage'],
            {
              id: 'ja.ex.81we79mb3ohhu3',
              explanation: 'おみやげ es lo que traes de un viaje para la familia o los compañeros.',
            },
          ),
          ex.matchPairs(
            [
              ['しゃしん', 'foto'],
              ['とります', 'sacar (una foto); tomar'],
              ['かいます', 'comprar'],
              ['おみやげ', 'recuerdo, regalo de viaje'],
            ],
            ['ja-shashin', 'ja-torimasu', 'ja-kaimasu', 'ja-omiyage'],
            { id: 'ja.ex.39do8vj8kyc7k8' },
          ),
          ex.listenChoice(
            'しゃしん を たくさん とりました。',
            [
              'しゃしん を たくさん かいました。',
              'しゃしん を ちょっと とりました。',
              'しゃしん を たくさん とります。',
            ],
            ['ja-shashin', 'ja-torimasu'],
            { id: 'ja.ex.cqtqxqc4u3ifnz' },
          ),
          ex.fillBlank(
            'きのう えき で おみやげ を ___。',
            'Ayer compré recuerdos en la estación.',
            'かいました',
            ['かいます', 'かいません', 'かいましょう'],
            ['ja-kaimasu', 'ja-omiyage'],
            {
              id: 'ja.ex.ecz5k26wriighf',
              explanation: 'Con きのう (ayer), el verbo va en pasado: かいました.',
            },
          ),
          ex.fillBlank(
            'ここ で しゃしん を ___ ください。',
            'Saca una foto aquí, por favor.',
            'とって',
            ['とります', 'とりました', 'とる'],
            ['ja-torimasu', 'ja-shashin'],
            {
              id: 'ja.ex.enbyrh03tth4oa',
              explanation: 'Delante de ください va la forma て: とります → とって.',
            },
          ),
          ex.orderWords(
            'ともだち に おみやげ を かいました',
            'Le compré un recuerdo a mi amigo.',
            ['ja-omiyage', 'ja-kaimasu'],
            { id: 'ja.ex.pf4btxi8r4c0my' },
          ),
          ex.translateWrite(
            'Saqué muchas fotos.',
            'しゃしん を たくさん とりました。',
            ['ja-shashin', 'ja-torimasu'],
            { id: 'ja.ex.fbb37jggjd2hkf', acceptedAnswers: ['たくさん しゃしん を とりました。'] },
          ),
          ex.shortAnswer(
            'おみやげ を かいました か？',
            '¿Compraste recuerdos? (Responde que sí, que le compraste recuerdos a tu familia.)',
            'はい、 かぞく に おみやげ を かいました。',
            ['はい、 かぞく に かいました。', 'はい、 かぞく に おみやげ を かいました よ。'],
            ['ja-omiyage', 'ja-kaimasu'],
            { id: 'ja.ex.3tgpqb9b7d8528' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'ホテル と おんせん',
        objective: 'Hablar del hotel, de las aguas termales y de estar cansado.',
        intro: {
          explanation:
            'El おんせん (aguas termales) es una de las grandes costumbres de Japón: muchos hoteles tienen uno. Uno se lava antes de entrar al agua y se baña sin ropa, separados hombres y mujeres. Para decir que estás cansado se usa el pasado: つかれました (literalmente «me cansé»), porque el cansancio ya llegó.',
          examples: [
            {
              target: 'ホテル の おんせん は とても よかった です。',
              base: 'Las aguas termales del hotel estuvieron muy buenas.',
            },
            { target: 'きょう は とても つかれました。', base: 'Hoy estoy muy cansado.' },
          ],
        },
        takeaways: [
          'Puedes hablar del hotel y de las aguas termales (おんせん).',
          'Puedes decir que estás cansado con つかれました.',
        ],
        exercises: [
          ex.translationChoice(
            'おんせん',
            'aguas termales',
            ['hotel', 'mar', 'montaña'],
            ['ja-onsen'],
            { id: 'ja.ex.om1746ge113jv3' },
          ),
          ex.translationChoice(
            'ホテル',
            'hotel',
            ['aguas termales', 'restaurante', 'viaje'],
            ['ja-hoteru'],
            { id: 'ja.ex.9q3d2fkcug0i0p' },
          ),
          ex.listenChoice(
            'とても つかれました。',
            ['とても たのしかった です。', 'ちょっと つかれました。', 'とても よかった です。'],
            ['ja-tsukaremasu'],
            { id: 'ja.ex.lo21lww68fhwvi' },
          ),
          ex.fillBlank(
            'ホテル の ___ は とても よかった です。',
            'Las aguas termales del hotel estuvieron muy buenas.',
            'おんせん',
            ['しゃしん', 'おみやげ', 'りょこう'],
            ['ja-onsen', 'ja-hoteru'],
            { id: 'ja.ex.10ngcp0yqrf10l', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'たくさん あるいて、 とても ___。',
            'Caminé mucho y me cansé mucho.',
            'つかれました',
            ['つかれます', 'つかれて', 'つかれない'],
            ['ja-tsukaremasu'],
            {
              id: 'ja.ex.0ed5cb9lkt7pg8',
              explanation: 'El cansancio ya llegó: se dice en pasado, つかれました.',
            },
          ),
          question(
            'ja.ex.1zu6cbz13nr2pw',
            HAGAKI,
            '¿Por qué está cansado Hiroshi?',
            'Porque ayer caminó mucho en la montaña.',
            ['Porque nadó en el mar.', 'Porque trabajó mucho.', 'Porque el hotel era malo.'],
            ['ja-tsukaremasu', 'ja-yama'],
            'Escribe «きのう は やま へ 行きました» y «たくさん あるいて、 とても つかれました».',
          ),
          question(
            'ja.ex.t7ejtuslxcya45',
            HAGAKI,
            '¿Qué le parecieron a Hiroshi las aguas termales del hotel?',
            'Muy buenas.',
            ['Malas.', 'Muy caras.', 'No fue a las aguas termales.'],
            ['ja-onsen', 'ja-hoteru'],
            'Dice «ホテル の おんせん は とても よかった です».',
          ),
          ex.orderWords(
            'やま の ホテル に おんせん が あります',
            'En el hotel de la montaña hay aguas termales.',
            ['ja-hoteru', 'ja-onsen'],
            { id: 'ja.ex.vppw7mvscyennr' },
          ),
          ex.translateWrite('Estoy cansado.', 'つかれました。', ['ja-tsukaremasu'], {
            id: 'ja.ex.p2pxaq2ho73qi1',
            acceptedAnswers: ['わたし は つかれました。'],
          }),
          ex.shortAnswer(
            'ホテル は どう でした か？',
            '¿Qué tal estuvo el hotel? (Responde que el hotel era viejo, pero las aguas termales estuvieron muy buenas.)',
            'ホテル は ふるかった です。 でも、 おんせん は とても よかった です。',
            [
              'ふるかった です。 でも、 おんせん は とても よかった です。',
              'ホテル は ふるかった です が、 おんせん は とても よかった です。',
            ],
            ['ja-hoteru', 'ja-onsen'],
            { id: 'ja.ex.d78ut5yofn6zaa' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'うみ で およぎました',
        objective: 'Contar qué hiciste y dónde, con で y に あいます.',
        intro: {
          explanation:
            'El lugar donde haces algo lleva で: うみ で およぎました (nadé en el mar), こうえん で あそびました. No lo confundas con に o へ, que marcan adónde vas. あいます (encontrarse con alguien) va con に: ともだち に あいました. あそびます es pasarla bien, salir o jugar con amigos.',
          examples: [
            { target: 'うみ で およぎました。', base: 'Nadé en el mar.' },
            {
              target: 'えき で ともだち に あいました。',
              base: 'Me encontré con un amigo en la estación.',
            },
          ],
        },
        takeaways: [
          'Puedes decir dónde hiciste algo con で.',
          'Puedes contar que te encontraste con alguien con に あいました.',
        ],
        exercises: [
          ex.translationChoice(
            'およぎます',
            'nadar',
            ['comprar', 'cansarse', 'encontrarse con, ver a'],
            ['ja-oyogimasu'],
            { id: 'ja.ex.ji9o2ymd2acubs' },
          ),
          ex.translationChoice(
            'あいます',
            'encontrarse con, ver a',
            ['nadar', 'comprar', 'divertirse, salir'],
            ['ja-aimasu'],
            { id: 'ja.ex.5b96twuapbq7oo' },
          ),
          ex.matchPairs(
            [
              ['あそびます', 'divertirse, salir'],
              ['およぎます', 'nadar'],
              ['あいます', 'encontrarse con, ver a'],
              ['つかれます', 'cansarse'],
            ],
            ['ja-asobimasu', 'ja-oyogimasu', 'ja-aimasu', 'ja-tsukaremasu'],
            { id: 'ja.ex.alox8th4rtutsx' },
          ),
          ex.listenChoice(
            'うみ で およぎました。',
            ['うみ で あそびました。', 'やま で およぎました。', 'うみ で およぎませんでした。'],
            ['ja-oyogimasu', 'ja-umi'],
            { id: 'ja.ex.t5f0n46alkrc0o' },
          ),
          ex.fillBlank(
            'こうえん ___ こども と あそびました。',
            'Me divertí con los niños en el parque.',
            'で',
            ['を', 'へ', 'が'],
            ['ja-asobimasu'],
            {
              id: 'ja.ex.bea1un7kgh0uls',
              explanation: 'で marca el lugar donde pasa la acción: こうえん で あそびました.',
            },
          ),
          ex.fillBlank(
            'えき で ともだち ___ あいました。',
            'Me encontré con un amigo en la estación.',
            'に',
            ['を', 'で', 'の'],
            ['ja-aimasu'],
            {
              id: 'ja.ex.ny2igll7hxcfwb',
              explanation: 'あいます va con に: ともだち に あいました.',
            },
          ),
          ex.orderWords(
            'しゅうまつ に ともだち と あそびました',
            'El fin de semana salí con mis amigos.',
            ['ja-asobimasu'],
            { id: 'ja.ex.m9dc7yfa9we7rs' },
          ),
          ex.translateWrite('Nadé en el mar.', 'うみ で およぎました。', ['ja-oyogimasu', 'ja-umi'], {
            id: 'ja.ex.o7t5iq6khb5vzn',
          }),
          ex.shortAnswer(
            'きのう なに を しました か？',
            '¿Qué hiciste ayer? (Responde que te encontraste con un amigo en Tokio.)',
            'きのう は 東京 で ともだち に あいました。',
            ['東京 で ともだち に あいました。', 'きのう 東京 で ともだち に あいました。'],
            ['ja-aimasu'],
            { id: 'ja.ex.n4qk1zl57zopj4' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Mi viaje',
        objective: 'Contar un viaje completo y preguntar por el viaje de otro.',
        intro: {
          explanation:
            'Para contar un viaje, combina todo: adónde fuiste (沖縄 へ 行きました), qué hiciste y dónde (うみ で およぎました), qué tal estuvo (たのしかった です, はれ でした) y qué trajiste (おみやげ を かいました). Para unir dos acciones, la primera va en forma て: うみ で およいで、 おみやげ を かいました.',
          examples: [
            {
              target: 'しゅうまつ に やま へ 行きました。',
              base: 'El fin de semana fui a la montaña.',
            },
            {
              target: 'うみ で およいで、 しゃしん を とりました。',
              base: 'Nadé en el mar y saqué fotos.',
            },
          ],
        },
        takeaways: [
          'Puedes contar un viaje: adónde fuiste, qué hiciste y qué tal estuvo.',
          'Puedes preguntar por el viaje de otro con どう でした か y なに を しました か.',
        ],
        exercises: [
          question(
            'ja.ex.9noain9701po6z',
            KAIWA,
            '¿Qué hizo Ana en Okinawa?',
            'Nadó en el mar y sacó muchas fotos.',
            ['Fue a la montaña y a las aguas termales.', 'Compró recuerdos.', 'Trabajó.'],
            ['ja-oyogimasu', 'ja-shashin', 'ja-umi'],
            'Ana dice «うみ で およぎました» y «しゃしん も たくさん とりました».',
          ),
          question(
            'ja.ex.n46ji00blf2x6a',
            KAIWA,
            '¿Qué tiempo hizo en Okinawa?',
            'Estuvo soleado todos los días, pero hizo un poco de calor.',
            ['Llovió todos los días.', 'Hizo frío.', 'Estuvo nublado.'],
            ['ja-dou', 'ja-ryokou'],
            'Ana dice «まいにち はれ でした。 でも、 ちょっと あつかった です».',
          ),
          ex.listenChoice(
            'やま で しゃしん を とりました。',
            [
              'うみ で しゃしん を とりました。',
              'やま で おみやげ を かいました。',
              'やま で しゃしん を とります。',
            ],
            ['ja-yama', 'ja-torimasu'],
            { id: 'ja.ex.945pw4pdo1kwx5' },
          ),
          ex.matchPairs(
            [
              ['うみ', 'mar'],
              ['やま', 'montaña'],
              ['ホテル', 'hotel'],
              ['おんせん', 'aguas termales'],
            ],
            ['ja-umi', 'ja-yama', 'ja-hoteru', 'ja-onsen'],
            { id: 'ja.ex.gdgapeok2pxuas' },
          ),
          ex.fillBlank(
            'りょこう は ___ でした か？ とても たのしかった です。',
            '¿Qué tal estuvo el viaje? Muy divertido.',
            'どう',
            ['どこ', 'なん', 'だれ'],
            ['ja-dou', 'ja-ryokou'],
            { id: 'ja.ex.toe9lp4zr1hg4l', skill: 'vocabulary' },
          ),
          ex.translationChoice(
            'たのしい',
            'divertido',
            ['difícil', 'barato', 'ocupado'],
            ['ja-tanoshii'],
            { id: 'ja.ex.0a15n0v5dxtxyv' },
          ),
          ex.orderWords('うみ で たくさん およぎました', 'Nadé mucho en el mar.', ['ja-oyogimasu'], {
            id: 'ja.ex.4k8o4yfu7o6bpe',
          }),
          ex.translateWrite(
            'El fin de semana fui a la montaña. Fue muy divertido.',
            'しゅうまつ に やま へ 行きました。 とても たのしかった です。',
            ['ja-yama', 'ja-tanoshii'],
            {
              id: 'ja.ex.bkwn64fiiw95jv',
              acceptedAnswers: [
                'しゅうまつ は やま へ 行きました。 とても たのしかった です。',
                'しゅうまつ に やま に 行きました。 とても たのしかった です。',
                'しゅうまつ やま へ 行きました。 とても たのしかった です。',
              ],
            },
          ),
          ex.shortAnswer(
            'りょこう は どう でした か？ なに を しました か？',
            '¿Qué tal estuvo el viaje? ¿Qué hiciste? (Responde que fue divertido: nadaste en el mar y compraste recuerdos.)',
            'たのしかった です。 うみ で およいで、 おみやげ を かいました。',
            [
              'たのしかった です。 うみ で およぎました。 おみやげ を かいました。',
              'とても たのしかった です。 うみ で およいで、 おみやげ を かいました。',
              'たのしかった です。 うみ で およいで、 おみやげ も かいました。',
            ],
            ['ja-tanoshii', 'ja-oyogimasu', 'ja-omiyage'],
            { id: 'ja.ex.n36lowz5o87xeb' },
          ),
        ],
      },
    ],
  },
};
