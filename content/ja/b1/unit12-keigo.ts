import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, JA_B1_RATE, question, reading, w } from '../helpers';

/**
 * Japonés B1 U12 «Hablar con cortesía» (docs/JA_B1.md): keigo básico en tiendas, hoteles y oficinas.
 * Verbos honoríficos para lo que hace el otro (いらっしゃいます, めしあがります, ごらん に なります,
 * おっしゃいます), humildes para lo que hace uno (まいります, もうします, いたします, おります,
 * うかがいます), お〜ください (おまち ください) y las fórmulas fijas: しょうしょう, かしこまりました,
 * しつれい します. Frente a alguien de afuera, a los de tu empresa o tu familia no se los eleva
 * (田中 は いま 会議 を して おります).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const MISE = dialogue(
  'ja.stim.b1-u12-mise',
  'María llega con una amiga a un restaurante lleno.',
  [
    ['てんいん', 'いらっしゃいませ。 なんめいさま です か？'],
    ['マリア', 'ふたり です。'],
    ['てんいん', 'しょうしょう おまち ください。 10分 ほど です。'],
    ['マリア', 'はい、 まちます。'],
    ['てんいん', 'おきゃくさま、 おまたせ しました。 こちら へ どうぞ。'],
    ['マリア', 'ありがとう ございます。'],
  ],
  JA_B1_RATE,
);

const HOTERU = dialogue(
  'ja.stim.b1-u12-hoteru',
  'El señor López llega a un hotel de Kioto donde tiene una reserva.',
  [
    ['スタッフ', 'いらっしゃいませ。 ごよやく の おきゃくさま です か？'],
    ['ロペス', 'はい。 ロペス と もうします。'],
    ['スタッフ', 'ロペス さま です ね。 しょうしょう おまち ください。'],
    ['スタッフ', 'おまたせ いたしました。 おへや は 5かい で ございます。'],
    ['スタッフ', 'あさごはん は 1かい の レストラン で めしあがれます。'],
    ['ロペス', 'わかりました。 ありがとう ございます。'],
  ],
  JA_B1_RATE,
);

const KAISHA = dialogue(
  'ja.stim.b1-u12-kaisha',
  'El señor Yamamoto, de otra empresa, llega a la recepción de una oficina.',
  [
    ['山本', 'しつれい します。 わたくし、 山本 と もうします。'],
    ['山本', '3時 に 田中 さま に うかがう やくそく を して おります。'],
    ['うけつけ', '山本 さま で ございます ね。 しょうしょう おまち ください。'],
    ['うけつけ', 'もうしわけ ありません。 田中 は いま 会議 を して おります。'],
    ['うけつけ', '10分 ほど で まいります ので、 こちら で おまち ください。'],
    ['山本', 'はい、 ありがとう ございます。'],
  ],
  JA_B1_RATE,
);

const OSHIRASE = reading(
  'ja.stim.b1-u12-oshirase',
  'notice',
  'Un aviso para los huéspedes en el ascensor de un hotel.',
  [
    'いつも ありがとう ございます。',
    'あした は、 1かい の レストラン が やすみ に なります。',
    'ごめいわく を おかけ して、 もうしわけ ありません。',
    'あさごはん は 2かい の カフェ で めしあがって ください。',
    'わからない こと が あったら、 うけつけ で ていねいに ごあんない いたします。',
  ],
  { title: 'おきゃくさま へ' },
);

export const JA_B1_U12: JaUnitDef = {
  names: ['マリア', 'ロペス', '山本', '田中', 'カルロス'],
  support: [
    'おまち',
    'おまたせ',
    'こちら',
    'もうしわけ',
    'ごよやく',
    'さま',
    'おへや',
    'わたくし',
    'あさごはん',
    'ごめいわく',
    'おかけ',
    'カフェ',
    'ごあんない',
  ],
  readings: { 山本: 'Yamamoto', 田中: 'Tanaka', '5かい': 'gokai' },
  unit: {
    position: 12,
    title: 'Hablar con cortesía',
    titleEn: 'しょうしょう おまちください',
    description:
      'Keigo básico para tiendas, hoteles y oficinas: verbos honoríficos para lo que hace el otro, humildes para lo que haces tú, お〜ください y las fórmulas de atención al cliente.',
    emoji: '🙇',
    objective:
      'Puedes entender el keigo de tiendas, hoteles y oficinas, hablar con humildad de ti mismo y con respeto de la otra persona, y presentarte en una recepción.',
    grammar: {
      title: 'そんけいご (honorífico) · けんじょうご (humilde) · お〜ください',
      explanation:
        'El keigo cambia el verbo según a quién se eleva. Para lo que hace el otro (cliente, profesor, alguien de afuera), verbos honoríficos: いらっしゃいます (estar, ir, venir), めしあがります (comer, beber), ごらん に なります (ver), おっしゃいます (decir). Para lo que haces tú, humildes: まいります (ir, venir), もうします (llamarse, decir), いたします (hacer), おります (estar), うかがいます (visitar, preguntar). Frente a alguien de afuera, la gente de tu empresa o de tu familia va con humildes y sin さん: 田中 は いま 会議 を して おります. Para pedir algo con mucha cortesía: お + raíz + ください (おまち ください).',
      examples: [
        { target: '先生 は いま としょかん に いらっしゃいます。', base: 'El profesor está ahora en la biblioteca.' },
        { target: 'はじめまして。 マリア と もうします。', base: 'Mucho gusto. Me llamo María.' },
        { target: 'しょうしょう おまち ください。', base: 'Espere un momento, por favor.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U12). Sin revisión nativa: revisar «10分 ほど です» y «10分 ほど で まいります» (¿ほど o ぐらい?), «おまたせ しました» frente a «おまたせ いたしました», «あさごはん は … で めしあがれます» (potencial de めしあがります en un hotel), «あした は、 1かい の レストラン が やすみ に なります» en un aviso (quizás «おやすみ と させて いただきます» es lo habitual, fuera de nivel), «わからない こと が あったら、 うけつけ で ていねいに ごあんない いたします» (mezcla de registro), «3時 に 田中 さま に うかがう やくそく を して おります», «わたくし、 山本 と もうします», la traducción de しつれい como «descortesía; con permiso» y el uso de おります para la familia propia (ちち は いま いえ に おります).',
    },
    words: [
      w(
        'ja-irasshaimasu',
        'いらっしゃいます',
        'irasshaimasu',
        'estar, ir, venir (honorífico)',
        '先生 は いま としょかん に いらっしゃいます。',
        'El profesor está ahora en la biblioteca.',
        ['verb-godan'],
      ),
      w(
        'ja-meshiagarimasu',
        'めしあがります',
        'meshiagarimasu',
        'comer, beber (honorífico)',
        'おきゃくさま、 なに を めしあがります か？',
        '¿Qué va a tomar, señor?',
        ['verb-godan'],
      ),
      w(
        'ja-goran',
        'ごらん',
        'goran',
        'ver (honorífico, ごらん に なります)',
        'こちら を ごらん ください。',
        'Mire esto, por favor.',
        [],
        { emoji: '👀' },
      ),
      w(
        'ja-osshaimasu',
        'おっしゃいます',
        'osshaimasu',
        'decir (honorífico)',
        '先生 が そう おっしゃいました。',
        'El profesor lo dijo así.',
        ['verb-godan'],
      ),
      w(
        'ja-mairimasu',
        'まいります',
        'mairimasu',
        'ir, venir (humilde)',
        'あした 10時 に まいります。',
        'Mañana voy a las 10.',
        ['verb-godan'],
      ),
      w(
        'ja-moushimasu',
        'もうします',
        'mōshimasu',
        'llamarse, decir (humilde)',
        'はじめまして。 マリア と もうします。',
        'Mucho gusto. Me llamo María.',
        ['verb-godan'],
      ),
      w(
        'ja-itashimasu',
        'いたします',
        'itashimasu',
        'hacer (humilde)',
        'わたし が あんない いたします。',
        'Yo lo guío.',
        ['verb-godan'],
      ),
      w(
        'ja-orimasu',
        'おります',
        'orimasu',
        'estar (humilde)',
        'ちち は いま いえ に おります。',
        'Mi padre está ahora en casa.',
        ['verb-godan'],
      ),
      w(
        'ja-ukagaimasu',
        'うかがいます',
        'ukagaimasu',
        'visitar, preguntar (humilde)',
        'あした の 3時 に うかがいます。',
        'Lo visito mañana a las 3.',
        ['verb-godan'],
      ),
      w(
        'ja-shitsurei',
        'しつれい',
        'shitsurei',
        'descortesía; con permiso (しつれい します)',
        'すみません、 しつれい しました。',
        'Disculpe, fue una descortesía de mi parte.',
        [],
        { acceptedTranslations: ['con permiso', 'descortesía'] },
      ),
      w(
        'ja-keigo',
        'けいご',
        'keigo',
        'lenguaje honorífico',
        'しごと で は けいご を つかいます。',
        'En el trabajo se usa el lenguaje honorífico.',
        [],
        { acceptedTranslations: ['keigo'] },
      ),
      w(
        'ja-kashikomarimashita',
        'かしこまりました',
        'kashikomarimashita',
        'entendido (muy formal)',
        'はい、 かしこまりました。',
        'Sí, entendido.',
        ['expression'],
        { acceptedTranslations: ['como usted diga'] },
      ),
      w(
        'ja-shoushou',
        'しょうしょう',
        'shōshō',
        'un momento',
        'しょうしょう おまち ください。',
        'Espere un momento, por favor.',
        [],
        { acceptedTranslations: ['un poco'] },
      ),
      w(
        'ja-teinei',
        'ていねい',
        'teinei',
        'cortés, cuidadoso',
        'この みせ の てんいん は とても ていねい です。',
        'Los empleados de esta tienda son muy corteses.',
        ['na-adjective'],
        { acceptedTranslations: ['cortés', 'educado'] },
      ),
      w(
        'ja-uketsuke',
        'うけつけ',
        'uketsuke',
        'recepción',
        'うけつけ は 1かい に あります。',
        'La recepción está en el primer piso.',
        [],
        { emoji: '🛎️' },
      ),
      w(
        'ja-okyakusama',
        'おきゃくさま',
        'okyakusama',
        'cliente (muy formal)',
        'おきゃくさま、 こちら へ どうぞ。',
        'Por aquí, por favor (a un cliente).',
        [],
        { acceptedTranslations: ['huésped'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'しょうしょう おまち ください',
        objective: 'Entender el lenguaje cortés de una tienda o un restaurante.',
        intro: {
          explanation:
            'けいご es el lenguaje honorífico: con él se muestra respeto al cliente, a un profesor o a alguien de afuera. En las tiendas, el cliente es おきゃくさま (más respetuoso que おきゃくさん) y para pedir algo con mucha cortesía se usa お + raíz + ください: まちます → おまち ください. しょうしょう es «un momento» en registro formal (como ちょっと, pero cortés). ていねい es «cortés, cuidadoso».',
          examples: [
            { target: 'おきゃくさま、 しょうしょう おまち ください。', base: 'Señor, espere un momento, por favor.' },
            { target: 'この みせ の てんいん は とても ていねい です。', base: 'Los empleados de esta tienda son muy corteses.' },
          ],
        },
        takeaways: [
          'Puedes entender a un empleado que te pide esperar con しょうしょう おまち ください.',
          'Puedes decir que alguien habla con cortesía y qué es el keigo.',
        ],
        exercises: [
          ex.translationChoice(
            'けいご',
            'lenguaje honorífico',
            ['dialecto', 'palabra difícil', 'saludo'],
            ['ja-keigo'],
            { id: 'ja.ex.i1ulyx1enuj7mb' },
          ),
          ex.translationChoice(
            'しょうしょう',
            'un momento',
            ['muchas veces', 'enseguida', 'despacio'],
            ['ja-shoushou'],
            { id: 'ja.ex.0h5vn0h9n6a37z' },
          ),
          ex.fillBlank(
            'しょうしょう ___ ください。',
            'Espere un momento, por favor (muy cortés).',
            'おまち',
            ['まつ', 'まった', 'まちます'],
            ['ja-shoushou'],
            {
              id: 'ja.ex.88crlotvsko4zw',
              explanation: 'Pedido muy cortés: お + raíz + ください. まちます → おまち ください.',
            },
          ),
          ex.listenChoice(
            'おきゃくさま、 しょうしょう おまち ください。',
            [
              'おきゃくさん、 ちょっと まって ください。',
              'おきゃくさま、 こちら へ どうぞ。',
              'おきゃくさま、 ありがとう ございます。',
            ],
            ['ja-okyakusama', 'ja-shoushou'],
            { id: 'ja.ex.eo460jtqhyzjh1' },
          ),
          ex.translationChoice(
            'おきゃくさま',
            'cliente (muy formal)',
            ['empleado', 'jefe', 'compañero de trabajo'],
            ['ja-okyakusama'],
            { id: 'ja.ex.8rz2xxsybx31w5' },
          ),
          ex.fillBlank(
            'この みせ の てんいん は とても ___ です。',
            'Los empleados de esta tienda son muy corteses.',
            'ていねい',
            ['けいご', 'しょうしょう', 'おきゃくさま'],
            ['ja-teinei'],
            { id: 'ja.ex.jt4l7g9larwww0', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.eobexdga29wdlf',
            MISE,
            '¿Cuántas personas son en el grupo de María?',
            'Dos.',
            ['Una.', 'Tres.', 'Diez.'],
            ['ja-okyakusama'],
            'El empleado pregunta «なんめいさま です か？» y María responde «ふたり です».',
          ),
          question(
            'ja.ex.di7974bn0p228g',
            MISE,
            '¿Cuánto tienen que esperar?',
            'Unos 10 minutos.',
            ['Nada: pasan enseguida.', 'Una hora.', 'Unos 2 minutos.'],
            ['ja-shoushou'],
            'El empleado dice «しょうしょう おまち ください。 10分 ほど です».',
          ),
          ex.translateWrite(
            'Espere un momento, por favor (muy cortés).',
            'しょうしょう おまち ください。',
            ['ja-shoushou'],
            { id: 'ja.ex.l2t9yj2swrpdgp' },
          ),
          ex.shortAnswer(
            'みせ の ひと は おきゃくさま に どんな ことば を つかいます か？',
            '¿Qué lenguaje usan los empleados con los clientes? (Responde: usan keigo.)',
            'けいご を つかいます。',
            ['けいご です。', 'ていねいな ことば を つかいます。'],
            ['ja-keigo', 'ja-teinei'],
            { id: 'ja.ex.nfnc7cydpjl4wq' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'いらっしゃいます・めしあがります',
        objective: 'Hablar con respeto de lo que hace otra persona con verbos honoríficos.',
        intro: {
          explanation:
            'Los verbos honoríficos (そんけいご) elevan lo que hace el otro: います / 行きます / 来ます → いらっしゃいます; 食べます / 飲みます → めしあがります; 見ます → ごらん に なります; いいます → おっしゃいます. Nunca se usan para uno mismo. Para pedir: ごらん ください (mire, por favor), めしあがって ください (sírvase, por favor).',
          examples: [
            { target: '先生 は いま としょかん に いらっしゃいます。', base: 'El profesor está ahora en la biblioteca.' },
            { target: 'おきゃくさま、 なに を めしあがります か？', base: '¿Qué va a tomar, señor?' },
          ],
        },
        takeaways: [
          'Puedes hablar con respeto de lo que hace un cliente o un profesor.',
          'Puedes pedir a alguien que mire algo con ごらん ください.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['いらっしゃいます', 'estar, ir, venir (honorífico)'],
              ['めしあがります', 'comer, beber (honorífico)'],
              ['ごらん に なります', 'ver (honorífico)'],
              ['おっしゃいます', 'decir (honorífico)'],
            ],
            ['ja-irasshaimasu', 'ja-meshiagarimasu', 'ja-goran', 'ja-osshaimasu'],
            { id: 'ja.ex.w51bep5lxu0d7s' },
          ),
          ex.fillBlank(
            '先生 は いま どちら に ___ か？',
            '¿Dónde está ahora el profesor?',
            'いらっしゃいます',
            ['めしあがります', 'おっしゃいます', 'ごらん に なります'],
            ['ja-irasshaimasu'],
            {
              id: 'ja.ex.pekgty65lzzlll',
              explanation: 'Para el lugar donde está alguien a quien respetas: いらっしゃいます (honorífico de います).',
            },
          ),
          ex.listenChoice(
            'なに を めしあがります か？',
            ['なに を 食べます か？', 'なに を ごらん に なります か？', 'なに を おっしゃいました か？'],
            ['ja-meshiagarimasu'],
            { id: 'ja.ex.cwkoo903hpgjap' },
          ),
          ex.fillBlank(
            'おきゃくさま、 こちら を ___ ください。',
            'Señor, mire esto, por favor.',
            'ごらん',
            ['見ます', '見る', '見た'],
            ['ja-goran'],
            {
              id: 'ja.ex.w60nuidiyc8pog',
              explanation: 'ごらん ください es el pedido honorífico de 見ます: «mire, por favor».',
            },
          ),
          ex.translationChoice(
            'めしあがります',
            'comer, beber (honorífico)',
            ['decir (honorífico)', 'ver (honorífico)', 'estar, ir, venir (honorífico)'],
            ['ja-meshiagarimasu'],
            { id: 'ja.ex.wkdka8nqk1de7n' },
          ),
          ex.translationChoice(
            'おっしゃいます',
            'decir (honorífico)',
            ['comer, beber (honorífico)', 'ver (honorífico)', 'estar, ir, venir (honorífico)'],
            ['ja-osshaimasu'],
            { id: 'ja.ex.jqpznq324thi0i' },
          ),
          ex.fillBlank(
            '先生 が 「あした は やすみ です」 と ___。',
            'El profesor dijo: «Mañana no hay clases».',
            'おっしゃいました',
            ['めしあがりました', 'いらっしゃいました', 'ごらん に なりました'],
            ['ja-osshaimasu'],
            { id: 'ja.ex.zgcdmz9gy9hiqn', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'おきゃくさま は なに を めしあがります か',
            '¿Qué va a tomar el cliente?',
            ['ja-meshiagarimasu', 'ja-okyakusama'],
            { id: 'ja.ex.q73v0qwi1cqhc5' },
          ),
          ex.translateWrite(
            'Mire esto, por favor (muy cortés).',
            'こちら を ごらん ください。',
            ['ja-goran'],
            { id: 'ja.ex.jt3702z1zxvuz7', acceptedAnswers: ['これ を ごらん ください。'] },
          ),
          ex.shortAnswer(
            '先生 は いま どちら に いらっしゃいます か？',
            '¿Dónde está ahora el profesor? (Responde con respeto: está en la biblioteca.)',
            'としょかん に いらっしゃいます。',
            ['先生 は としょかん に いらっしゃいます。', 'いま としょかん に いらっしゃいます。'],
            ['ja-irasshaimasu'],
            { id: 'ja.ex.wu5srvb3nyewxm' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'まいります・もうします',
        objective: 'Hablar con humildad de lo que haces tú con verbos humildes.',
        intro: {
          explanation:
            'Los verbos humildes (けんじょうご) rebajan lo que haces tú y así elevan al otro: 行きます / 来ます → まいります; いいます → もうします (マリア と もうします, me llamo María); します → いたします; います → おります. Frente a alguien de afuera también se usan para tu familia o tu empresa: ちち は いま いえ に おります.',
          examples: [
            { target: 'はじめまして。 マリア と もうします。', base: 'Mucho gusto. Me llamo María.' },
            { target: 'わたし が あんない いたします。', base: 'Yo lo guío.' },
          ],
        },
        takeaways: [
          'Puedes presentarte con もうします.',
          'Puedes decir con humildad que vas, que haces algo o que estás.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['まいります', 'ir, venir (humilde)'],
              ['もうします', 'llamarse, decir (humilde)'],
              ['いたします', 'hacer (humilde)'],
              ['おります', 'estar (humilde)'],
            ],
            ['ja-mairimasu', 'ja-moushimasu', 'ja-itashimasu', 'ja-orimasu'],
            { id: 'ja.ex.8kg8iiliidfw0h' },
          ),
          ex.fillBlank(
            'はじめまして。 ロペス と ___。',
            'Mucho gusto. Me llamo López.',
            'もうします',
            ['おっしゃいます', 'いらっしゃいます', 'いたします'],
            ['ja-moushimasu'],
            {
              id: 'ja.ex.sqsfprvd9klo5w',
              explanation: 'Para tu propio nombre, humilde: X と もうします. おっしゃいます es para lo que dice otro.',
            },
          ),
          ex.listenChoice(
            'あした 10時 に まいります。',
            ['あした 10時 に いらっしゃいます。', 'あした 2時 に まいります。', 'きのう 10時 に まいりました。'],
            ['ja-mairimasu'],
            { id: 'ja.ex.kj7jsi87mp2edb' },
          ),
          ex.fillBlank(
            'ちち は いま いえ に ___。',
            '(A alguien de afuera) Mi padre está ahora en casa.',
            'おります',
            ['いらっしゃいます', 'まいります', 'めしあがります'],
            ['ja-orimasu'],
            {
              id: 'ja.ex.yq9jg9ddoo70gu',
              explanation:
                'Frente a alguien de afuera, a tu familia no se la eleva: おります (humilde de います), no いらっしゃいます.',
            },
          ),
          ex.fillBlank(
            'わたし が あんない ___。',
            'Yo lo guío (con humildad).',
            'いたします',
            ['いらっしゃいます', 'めしあがります', 'おっしゃいます'],
            ['ja-itashimasu'],
            {
              id: 'ja.ex.9m80ecyufxjitz',
              explanation: 'いたします es el humilde de します: あんない いたします.',
            },
          ),
          ex.translationChoice(
            'いたします',
            'hacer (humilde)',
            ['decir (honorífico)', 'ver (honorífico)', 'estar (humilde)'],
            ['ja-itashimasu'],
            { id: 'ja.ex.oh2kank6r1lyhr' },
          ),
          question(
            'ja.ex.utlhromcpd2629',
            HOTERU,
            '¿En qué piso está la habitación del señor López?',
            'En el quinto.',
            ['En el primero.', 'En el segundo.', 'En el décimo.'],
            ['ja-itashimasu'],
            'La empleada dice «おへや は 5かい で ございます».',
          ),
          question(
            'ja.ex.kwg6o0ddnh6823',
            HOTERU,
            '¿Dónde puede desayunar el señor López?',
            'En el restaurante del primer piso.',
            ['En su habitación.', 'En una cafetería fuera del hotel.', 'En el restaurante del quinto piso.'],
            ['ja-meshiagarimasu'],
            'La empleada dice «あさごはん は 1かい の レストラン で めしあがれます» (honorífico de 食べられます).',
          ),
          ex.translateWrite(
            'Mucho gusto. Me llamo María (con humildad).',
            'はじめまして。 マリア と もうします。',
            ['ja-moushimasu'],
            { id: 'ja.ex.ld1652y0ais0d6', acceptedAnswers: ['マリア と もうします。'] },
          ),
          ex.shortAnswer(
            'あした なんじ に いらっしゃいます か？',
            '¿A qué hora viene usted mañana? (Responde con humildad: voy a las 3.)',
            '3時 に まいります。',
            ['あした 3時 に まいります。', '3時 に うかがいます。'],
            ['ja-mairimasu'],
            { id: 'ja.ex.i7jauo46puv8hm' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'うけつけ で',
        objective: 'Presentarte en la recepción de una empresa y entender cómo te responden.',
        intro: {
          explanation:
            'うけつけ es la recepción. Al entrar o al irte se dice しつれい します (con permiso); si hiciste algo descortés, しつれい しました. うかがいます es el humilde de «visitar» y de «preguntar»: あした うかがいます (lo visito mañana). Ojo: la recepcionista habla de su compañero 田中 sin さん y con humildes (田中 は いま 会議 を して おります), porque es de su empresa y tú eres de afuera.',
          examples: [
            { target: 'しつれい します。 わたくし、 山本 と もうします。', base: 'Con permiso. Me llamo Yamamoto.' },
            { target: 'あした の 3時 に うかがいます。', base: 'Lo visito mañana a las 3.' },
          ],
        },
        takeaways: [
          'Puedes presentarte en una recepción y decir con quién tienes cita.',
          'Puedes entender por qué la recepcionista no usa さん con sus compañeros.',
        ],
        exercises: [
          ex.translationChoice(
            'うけつけ',
            'recepción',
            ['sala de reuniones', 'salida', 'oficina del jefe'],
            ['ja-uketsuke'],
            { id: 'ja.ex.xbvyl3dyuqko6s' },
          ),
          ex.fillBlank(
            'きょう は これ で ___ します。',
            'Por hoy me retiro, con permiso.',
            'しつれい',
            ['けいご', 'うけつけ', 'しょうしょう'],
            ['ja-shitsurei'],
            { id: 'ja.ex.fgw4v4a0rx1ti8', skill: 'vocabulary' },
          ),
          ex.listenChoice(
            'あした の 3時 に うかがいます。',
            [
              'あした の 4時 に うかがいます。',
              'きのう の 3時 に うかがいました。',
              'あした の 3時 に いらっしゃいます。',
            ],
            ['ja-ukagaimasu'],
            { id: 'ja.ex.1c01s5cn6dnlb5' },
          ),
          ex.translationChoice(
            'うかがいます',
            'visitar, preguntar (humilde)',
            ['comer, beber (honorífico)', 'estar (humilde)', 'decir (honorífico)'],
            ['ja-ukagaimasu'],
            { id: 'ja.ex.qg04bihm56ju5r' },
          ),
          ex.fillBlank(
            'もうしわけ ありません。 田中 は いま 会議 を して ___。',
            '(A un cliente) Lo siento, Tanaka está ahora en una reunión.',
            'おります',
            ['いらっしゃいます', 'まいります', 'めしあがります'],
            ['ja-orimasu', 'ja-uketsuke'],
            {
              id: 'ja.ex.m76sn2zr6wzj7p',
              explanation:
                'Frente a un cliente, a un compañero de tu empresa no se lo eleva: 田中 (sin さん) … して おります.',
            },
          ),
          question(
            'ja.ex.hhktlvpos5he37',
            KAISHA,
            '¿A qué viene el señor Yamamoto?',
            'Tiene una cita a las 3 con el señor Tanaka.',
            [
              'Viene a buscar trabajo.',
              'Viene a dejar unos documentos.',
              'Tiene una reunión a las 10.',
            ],
            ['ja-ukagaimasu'],
            'Yamamoto dice «3時 に 田中 さま に うかがう やくそく を して おります».',
          ),
          question(
            'ja.ex.v6kday7drkzetl',
            KAISHA,
            '¿Por qué tiene que esperar?',
            'Porque Tanaka está en una reunión y llega en unos 10 minutos.',
            [
              'Porque Tanaka no está en la empresa hoy.',
              'Porque llegó una hora antes.',
              'Porque la recepción está cerrada.',
            ],
            ['ja-uketsuke', 'ja-mairimasu'],
            'La recepcionista dice «田中 は いま 会議 を して おります» y «10分 ほど で まいります».',
          ),
          question(
            'ja.ex.xgv24wzc3fnchp',
            KAISHA,
            '¿Por qué la recepcionista dice «田中» sin «さん» y usa おります?',
            'Porque Tanaka es de su propia empresa y ella le habla a alguien de afuera.',
            [
              'Porque Tanaka es muy joven.',
              'Porque está enojada con Tanaka.',
              'Porque Yamamoto es su amigo.',
            ],
            ['ja-keigo', 'ja-orimasu'],
            'Frente a alguien de otra empresa, a los compañeros propios no se los eleva: 田中 は … して おります. A Yamamoto, en cambio, le dice 山本 さま.',
          ),
          ex.translateWrite('Con permiso.', 'しつれい します。', ['ja-shitsurei'], {
            id: 'ja.ex.mqi1844uo7vmt6',
            acceptedAnswers: ['しつれい いたします。'],
          }),
          ex.shortAnswer(
            'うけつけ は どこ です か？',
            '¿Dónde está la recepción? (Responde: está en el primer piso.)',
            'うけつけ は 1かい です。',
            ['1かい です。', '1かい に あります。', 'うけつけ は 1かい に あります。'],
            ['ja-uketsuke'],
            { id: 'ja.ex.jcfdmzp214aknm' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'かしこまりました',
        objective: 'Responder como un empleado y elegir entre honorífico y humilde.',
        intro: {
          explanation:
            'かしこまりました es «entendido, como usted diga»: lo dice el empleado al cliente y es más formal que わかりました. Para elegir el verbo, pregúntate quién hace la acción: si es el otro (cliente, profesor), honorífico: おきゃくさま が いらっしゃいました; si eres tú o alguien de tu grupo, humilde: メキシコ から まいりました.',
          examples: [
            { target: 'はい、 かしこまりました。', base: 'Sí, entendido.' },
            { target: 'おきゃくさま が いらっしゃいました。', base: 'Llegó el cliente.' },
          ],
        },
        takeaways: [
          'Puedes responder a un pedido con かしこまりました.',
          'Puedes elegir entre un verbo honorífico y uno humilde según quién hace la acción.',
        ],
        exercises: [
          ex.translationChoice(
            'かしこまりました',
            'entendido (muy formal)',
            ['bienvenido', 'con permiso', 'un momento'],
            ['ja-kashikomarimashita'],
            { id: 'ja.ex.gi6dxcoq2ib28a' },
          ),
          ex.fillBlank(
            'コーヒー を ふたつ おねがいします。 — はい、 ___。',
            'Dos cafés, por favor. — Sí, como usted diga.',
            'かしこまりました',
            ['いらっしゃいませ', 'しつれい しました', 'おまたせ しました'],
            ['ja-kashikomarimashita'],
            { id: 'ja.ex.2wvbc031oq04f7', skill: 'vocabulary' },
          ),
          ex.listenChoice(
            'かしこまりました。 しょうしょう おまち ください。',
            [
              'わかりました。 しょうしょう おまち ください。',
              'かしこまりました。 こちら へ どうぞ。',
              'かしこまりました。 すぐ まいります。',
            ],
            ['ja-kashikomarimashita'],
            { id: 'ja.ex.mmdwwqrnep4sca' },
          ),
          ex.fillBlank(
            'おきゃくさま が ___。',
            'Llegó el cliente.',
            'いらっしゃいました',
            ['まいりました', 'おりました', 'もうしました'],
            ['ja-irasshaimasu'],
            {
              id: 'ja.ex.yfh9tyijpyztdf',
              explanation: 'Quien llega es el cliente: honorífico, いらっしゃいました. まいりました es para uno mismo.',
            },
          ),
          ex.fillBlank(
            'わたし は メキシコ から ___。',
            'Vengo de México (con humildad).',
            'まいりました',
            ['いらっしゃいました', 'めしあがりました', 'おっしゃいました'],
            ['ja-mairimasu'],
            {
              id: 'ja.ex.bsx5ayip3ecohx',
              explanation: 'Lo haces tú: humilde, まいりました. いらっしゃいました es sólo para el otro.',
            },
          ),
          question(
            'ja.ex.yqotnhtdkoo3yi',
            OSHIRASE,
            '¿Qué pasa mañana en el hotel?',
            'El restaurante del primer piso está cerrado.',
            [
              'La recepción está cerrada.',
              'El desayuno es gratis.',
              'La cafetería del segundo piso está cerrada.',
            ],
            ['ja-okyakusama'],
            'El aviso dice «あした は、 1かい の レストラン が やすみ に なります».',
          ),
          question(
            'ja.ex.ko3gjbopr8c0qy',
            OSHIRASE,
            '¿Dónde pueden desayunar mañana los huéspedes?',
            'En la cafetería del segundo piso.',
            [
              'En el restaurante del primer piso.',
              'En la recepción.',
              'En su habitación.',
            ],
            ['ja-meshiagarimasu'],
            'El aviso dice «あさごはん は 2かい の カフェ で めしあがって ください».',
          ),
          ex.matchPairs(
            [
              ['かしこまりました', 'entendido (muy formal)'],
              ['しつれい します', 'con permiso'],
              ['しょうしょう', 'un momento'],
              ['おきゃくさま', 'cliente (muy formal)'],
            ],
            ['ja-kashikomarimashita', 'ja-shitsurei', 'ja-shoushou', 'ja-okyakusama'],
            { id: 'ja.ex.2necumba1y87gf' },
          ),
          ex.translateWrite(
            'Sí, entendido (muy formal).',
            'はい、 かしこまりました。',
            ['ja-kashikomarimashita'],
            { id: 'ja.ex.xhwdre6fc0ykqt', acceptedAnswers: ['かしこまりました。'] },
          ),
          ex.shortAnswer(
            'おなまえ は？',
            '¿Su nombre? (Responde con humildad: me llamo Carlos.)',
            'カルロス と もうします。',
            ['わたし は カルロス と もうします。', 'わたくし は カルロス と もうします。'],
            ['ja-moushimasu'],
            { id: 'ja.ex.1ltk3m2o4ix4hi' },
          ),
        ],
      },
    ],
  },
};
