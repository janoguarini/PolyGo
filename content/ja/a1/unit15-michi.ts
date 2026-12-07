import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U15 «Direcciones en la ciudad» (docs/JA_A1_A2.md): pedir y dar indicaciones con la forma
 * て + ください (まっすぐ 行って ください, みぎ に まがって ください), みぎ / ひだり / まっすぐ, まえ /
 * うしろ, かど y しんごう (el lugar donde se dobla lleva を), lugares de la ciudad, ちかく / とおい y
 * どうやって (cómo llegar). Cultura: se pide ayuda empezando con すみません; las distancias se dicen
 * en minutos a pie (あるいて 5分).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const MICHI = dialogue(
  'ja.stim.a1-u15-michi',
  'Carlos, de turista en Japón, le pregunta a la señora Suzuki cómo llegar al banco.',
  [
    ['カルロス', 'すみません、 ぎんこう は どこ です か？'],
    ['鈴木', 'ぎんこう です か。 まっすぐ 行って ください。'],
    ['鈴木', 'つぎ の しんごう を みぎ に まがって ください。'],
    ['鈴木', 'ぎんこう は ゆうびんきょく の となり に あります よ。'],
    ['カルロス', 'とおい です か？'],
    ['鈴木', 'いいえ、 あるいて 5分 です。'],
    ['カルロス', 'ありがとう ございます。'],
  ],
  JA_A1_RATE,
);

const MESSAGE = reading(
  'ja.stim.a1-u15-message',
  'directions',
  'Sakura le explica a un amigo cómo llegar al restaurante de la fiesta.',
  [
    'あした の パーティー は えき の ちかく の レストラン です。',
    'えき から まっすぐ 来て ください。',
    'かど に ぎんこう が あります。',
    'ぎんこう を ひだり に まがって ください。',
    'レストラン は こうえん の まえ です。',
    'あるいて 10分 です よ。',
  ],
  { from: 'さくら' },
);

export const JA_A1_U15: JaUnitDef = {
  names: ['カルロス', '鈴木', 'さくら'],
  support: ['つぎ'],
  readings: { 鈴木: 'Suzuki', '5分': 'gofun', '10分': 'juppun' },
  unit: {
    position: 15,
    title: 'Direcciones en la ciudad',
    titleEn: 'えきは どこですか',
    description:
      'Pedir y dar indicaciones: まっすぐ 行って ください, みぎ に まがって ください, まえ y うしろ, かど y しんごう, lugares de la ciudad, ちかく, とおい y どうやって.',
    emoji: '🗺️',
    objective:
      'Puedes preguntar dónde está un lugar, entender y dar indicaciones simples (seguir derecho, doblar en una esquina), decir si algo queda cerca o lejos y preguntar cómo llegar.',
    grammar: {
      title: 'Forma て + ください · を まがります · どうやって',
      explanation:
        'Para pedir algo con amabilidad, el verbo va en forma て + ください: 行きます → 行って ください (vaya, ve), まがります → まがって ください (doble, dobla). ください va separado. El lugar donde doblas lleva を y la dirección, に: かど を みぎ に まがって ください. まえ (delante) y うしろ (detrás) van con の: えき の まえ. ちかく (cerca) también: えき の ちかく. Para preguntar cómo llegar: どうやって 行きます か？ Y las distancias se dicen en minutos a pie: あるいて 5分.',
      examples: [
        { target: 'まっすぐ 行って ください。', base: 'Sigue derecho, por favor.' },
        {
          target: 'かど を みぎ に まがって ください。',
          base: 'Dobla a la derecha en la esquina, por favor.',
        },
        { target: 'えき まで どうやって 行きます か？', base: '¿Cómo llego hasta la estación?' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U15). Revisar を con まがります (かど を みぎ に まがって ください), «ぎんこう を ひだり に まがって ください» (doblar en el banco), «えき から まっすぐ 来て ください» en el mensaje, y el registro de ください para indicaciones a un desconocido. つぎ va como apoyo. Sin revisión nativa.',
    },
    words: [
      w(
        'ja-migi',
        'みぎ',
        'migi',
        'derecha',
        'みぎ に まがって ください。',
        'Dobla a la derecha, por favor.',
        [],
        { emoji: '➡️' },
      ),
      w(
        'ja-hidari',
        'ひだり',
        'hidari',
        'izquierda',
        'ぎんこう は ひだり に あります。',
        'El banco está a la izquierda.',
        [],
        { emoji: '⬅️' },
      ),
      w(
        'ja-massugu',
        'まっすぐ',
        'massugu',
        'derecho, recto',
        'まっすぐ 行って ください。',
        'Sigue derecho, por favor.',
        [],
        { emoji: '⬆️', acceptedTranslations: ['todo recto', 'derecho'] },
      ),
      w(
        'ja-magarimasu',
        'まがります',
        'magarimasu',
        'doblar (una esquina)',
        'あの かど を まがって ください。',
        'Dobla en aquella esquina, por favor.',
        ['verb-godan'],
        { acceptedTranslations: ['girar', 'doblar'] },
      ),
      w(
        'ja-chikaku',
        'ちかく',
        'chikaku',
        'cerca',
        'えき の ちかく に こうえん が あります。',
        'Cerca de la estación hay un parque.',
        [],
        { acceptedTranslations: ['cerca de'] },
      ),
      w(
        'ja-toui',
        'とおい',
        'tōi',
        'lejos',
        'がっこう は ちょっと とおい です。',
        'La escuela queda un poco lejos.',
        ['i-adjective'],
        { acceptedTranslations: ['lejano'] },
      ),
      w(
        'ja-byouin',
        'びょういん',
        'byōin',
        'hospital',
        'びょういん は どこ です か？',
        '¿Dónde está el hospital?',
        [],
        { emoji: '🏥' },
      ),
      w(
        'ja-ginkou',
        'ぎんこう',
        'ginkō',
        'banco',
        'ぎんこう は ゆうびんきょく の となり です。',
        'El banco está al lado del correo.',
        [],
        { emoji: '🏦' },
      ),
      w(
        'ja-yuubinkyoku',
        'ゆうびんきょく',
        'yūbinkyoku',
        'correo (oficina)',
        'ゆうびんきょく は えき の まえ に あります。',
        'El correo está delante de la estación.',
        [],
        { emoji: '🏤', acceptedTranslations: ['oficina de correos'] },
      ),
      w(
        'ja-kouen',
        'こうえん',
        'kōen',
        'parque',
        'この こうえん は きれい です ね。',
        'Este parque es lindo, ¿no?',
        [],
        { emoji: '🌳' },
      ),
      w(
        'ja-resutoran',
        'レストラン',
        'resutoran',
        'restaurante',
        'あの レストラン は おいしい です よ。',
        'Ese restaurante es rico, te lo digo.',
        [],
        { emoji: '🍽️' },
      ),
      w(
        'ja-kado',
        'かど',
        'kado',
        'esquina',
        'つぎ の かど を みぎ に まがって ください。',
        'Dobla a la derecha en la próxima esquina.',
        [],
      ),
      w(
        'ja-shingou',
        'しんごう',
        'shingō',
        'semáforo',
        'しんごう を ひだり に まがって ください。',
        'En el semáforo dobla a la izquierda.',
        [],
        { emoji: '🚦' },
      ),
      w(
        'ja-douyatte',
        'どうやって',
        'dōyatte',
        '¿cómo? (de qué manera)',
        'えき まで どうやって 行きます か？',
        '¿Cómo llego hasta la estación?',
        [],
        { acceptedTranslations: ['¿de qué manera?'] },
      ),
      w(
        'ja-mae',
        'まえ',
        'mae',
        'delante',
        'えき の まえ に コンビニ が あります。',
        'Delante de la estación hay una tienda de conveniencia.',
        [],
        { acceptedTranslations: ['delante de', 'enfrente'] },
      ),
      w(
        'ja-ushiro',
        'うしろ',
        'ushiro',
        'detrás',
        'がっこう の うしろ に こうえん が あります。',
        'Detrás de la escuela hay un parque.',
        [],
        { acceptedTranslations: ['detrás de', 'atrás'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'みぎ、ひだり、まっすぐ',
        objective: 'Dar indicaciones simples con la forma て + ください.',
        intro: {
          explanation:
            'みぎ es derecha, ひだり izquierda y まっすぐ, derecho. Para pedir algo con amabilidad, el verbo va en forma て + ください: 行きます → 行って ください, まがります (doblar) → まがって ください. La dirección lleva に: みぎ に まがって ください. Para unir dos indicaciones, la primera queda en forma て: まっすぐ 行って、 みぎ に まがって ください.',
          examples: [
            { target: 'まっすぐ 行って ください。', base: 'Sigue derecho, por favor.' },
            { target: 'みぎ に まがって ください。', base: 'Dobla a la derecha, por favor.' },
          ],
        },
        takeaways: [
          'Puedes decir derecha, izquierda y derecho: みぎ, ひだり, まっすぐ.',
          'Puedes pedir algo con amabilidad con la forma て + ください.',
        ],
        exercises: [
          ex.translationChoice(
            'みぎ',
            'derecha',
            ['izquierda', 'detrás', 'cerca'],
            ['ja-migi'],
            { id: 'ja.ex.ugnnrudp1rblqq' },
          ),
          ex.translationChoice(
            'ひだり',
            'izquierda',
            ['derecha', 'delante', 'lejos'],
            ['ja-hidari'],
            { id: 'ja.ex.2s6f1sy7tsz0dj' },
          ),
          ex.matchPairs(
            [
              ['みぎ', 'derecha'],
              ['ひだり', 'izquierda'],
              ['まっすぐ', 'derecho, recto'],
              ['まがります', 'doblar (una esquina)'],
            ],
            ['ja-migi', 'ja-hidari', 'ja-massugu', 'ja-magarimasu'],
            { id: 'ja.ex.rcywzvn8bvv4s8' },
          ),
          ex.listenChoice(
            'みぎ に まがって ください。',
            ['ひだり に まがって ください。', 'まっすぐ 行って ください。', 'みぎ に 行って ください。'],
            ['ja-migi', 'ja-magarimasu'],
            { id: 'ja.ex.ilk5dwqutytx58' },
          ),
          ex.fillBlank(
            'まっすぐ ___ ください。',
            'Sigue derecho, por favor.',
            '行って',
            ['行きます', '行きました', '行く'],
            ['ja-massugu'],
            {
              id: 'ja.ex.glhssrsjadjea4',
              explanation: 'Delante de ください va la forma て: 行きます → 行って.',
            },
          ),
          ex.fillBlank(
            'ひだり に ___ ください。',
            'Dobla a la izquierda, por favor.',
            'まがって',
            ['まがります', 'まがった', 'まがる'],
            ['ja-magarimasu', 'ja-hidari'],
            {
              id: 'ja.ex.6oi9lbenfou2sh',
              explanation: 'まがります → まがって ください (り → って).',
            },
          ),
          ex.orderWords(
            'まっすぐ 行って みぎ に まがって ください',
            'Sigue derecho y dobla a la derecha, por favor.',
            ['ja-massugu', 'ja-migi', 'ja-magarimasu'],
            { id: 'ja.ex.oap883xxx2eej2' },
          ),
          ex.translateWrite(
            'Dobla a la derecha, por favor.',
            'みぎ に まがって ください。',
            ['ja-migi', 'ja-magarimasu'],
            { id: 'ja.ex.61avcj5kb8n98s', acceptedAnswers: ['みぎ へ まがって ください。'] },
          ),
          ex.shortAnswer(
            'すみません、 えき は どこ です か？',
            'Disculpe, ¿dónde está la estación? (Responde: «Sigue derecho, por favor».)',
            'まっすぐ 行って ください。',
            ['まっすぐ です。', 'えき は まっすぐ です。'],
            ['ja-massugu'],
            { id: 'ja.ex.n2wo509oyoknaq' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'かど、しんごう、まえ、うしろ',
        objective: 'Ubicar cosas delante o detrás y doblar en una esquina o un semáforo.',
        intro: {
          explanation:
            'まえ (delante) y うしろ (detrás) van con の, como うえ o となり: えき の まえ に コンビニ が あります. かど es la esquina y しんごう, el semáforo. El lugar donde doblas lleva を: かど を みぎ に まがって ください. Para la próxima esquina se dice つぎ の かど.',
          examples: [
            {
              target: 'えき の まえ に コンビニ が あります。',
              base: 'Delante de la estación hay una tienda de conveniencia.',
            },
            {
              target: 'つぎ の しんごう を ひだり に まがって ください。',
              base: 'Dobla a la izquierda en el próximo semáforo.',
            },
          ],
        },
        takeaways: [
          'Puedes ubicar algo delante (まえ) o detrás (うしろ) de otra cosa.',
          'Puedes indicar dónde doblar con かど を o しんごう を.',
        ],
        exercises: [
          ex.translationChoice(
            'まえ',
            'delante',
            ['detrás', 'esquina', 'izquierda'],
            ['ja-mae'],
            { id: 'ja.ex.hj3v9y8dndi30k' },
          ),
          ex.translationChoice(
            'しんごう',
            'semáforo',
            ['esquina', 'banco', 'parque'],
            ['ja-shingou'],
            { id: 'ja.ex.f7igi3ooy9h2fz' },
          ),
          ex.matchPairs(
            [
              ['まえ', 'delante'],
              ['うしろ', 'detrás'],
              ['かど', 'esquina'],
              ['しんごう', 'semáforo'],
            ],
            ['ja-mae', 'ja-ushiro', 'ja-kado', 'ja-shingou'],
            { id: 'ja.ex.sumtpj6dn0j884' },
          ),
          ex.listenChoice(
            'えき の まえ に コンビニ が あります。',
            [
              'えき の うしろ に コンビニ が あります。',
              'えき の となり に コンビニ が あります。',
              'がっこう の まえ に コンビニ が あります。',
            ],
            ['ja-mae'],
            { id: 'ja.ex.cbjl6lszkyfdpl' },
          ),
          ex.fillBlank(
            'つぎ の ___ を ひだり に まがって ください。',
            'Dobla a la izquierda en el próximo semáforo.',
            'しんごう',
            ['うしろ', 'まえ', 'なか'],
            ['ja-shingou'],
            { id: 'ja.ex.wty2pgugakkdg1', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'いえ の ___ に くるま が あります。',
            'Detrás de la casa hay un auto.',
            'うしろ',
            ['まえ', 'なか', 'うえ'],
            ['ja-ushiro'],
            { id: 'ja.ex.baap0aj0se7elv', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'あの かど を みぎ に まがって ください',
            'Dobla a la derecha en aquella esquina, por favor.',
            ['ja-kado', 'ja-migi'],
            { id: 'ja.ex.efjwo8bq9adwv5' },
          ),
          ex.translateWrite(
            'Dobla a la izquierda en la esquina, por favor.',
            'かど を ひだり に まがって ください。',
            ['ja-kado', 'ja-hidari'],
            { id: 'ja.ex.cit4n1hij3ckkz', acceptedAnswers: ['かど を ひだり へ まがって ください。'] },
          ),
          ex.shortAnswer(
            'コンビニ は どこ です か？',
            '¿Dónde está la tienda de conveniencia? (Responde que está delante de la estación.)',
            'えき の まえ です。',
            ['えき の まえ に あります。', 'コンビニ は えき の まえ です。', 'えき の まえ に あります よ。'],
            ['ja-mae'],
            { id: 'ja.ex.v9v2pvo9uqoxbk' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'ぎんこう、びょういん、こうえん',
        objective: 'Nombrar lugares de la ciudad y decir dónde están.',
        intro: {
          explanation:
            'Lugares de la ciudad: ぎんこう (banco), びょういん (hospital), ゆうびんきょく (correo), こうえん (parque) y レストラン (restaurante, en katakana porque viene del francés). Para ubicarlos: X は Y の となり です o X は Y の まえ に あります. Para preguntar: すみません、 X は どこ です か？',
          examples: [
            {
              target: 'ぎんこう は ゆうびんきょく の となり です。',
              base: 'El banco está al lado del correo.',
            },
            { target: 'すみません、 びょういん は どこ です か？', base: 'Disculpe, ¿dónde está el hospital?' },
          ],
        },
        takeaways: [
          'Puedes nombrar el banco, el hospital, el correo, el parque y el restaurante.',
          'Puedes decir dónde está un lugar con の となり, の まえ y の うしろ.',
        ],
        exercises: [
          ex.translationChoice(
            'びょういん',
            'hospital',
            ['banco', 'parque', 'correo (oficina)'],
            ['ja-byouin'],
            { id: 'ja.ex.e4nse8c4lpyffy' },
          ),
          ex.translationChoice(
            'ゆうびんきょく',
            'correo (oficina)',
            ['hospital', 'restaurante', 'semáforo'],
            ['ja-yuubinkyoku'],
            { id: 'ja.ex.downvfh9gofzkc' },
          ),
          ex.matchPairs(
            [
              ['ぎんこう', 'banco'],
              ['こうえん', 'parque'],
              ['レストラン', 'restaurante'],
              ['びょういん', 'hospital'],
            ],
            ['ja-ginkou', 'ja-kouen', 'ja-resutoran', 'ja-byouin'],
            { id: 'ja.ex.wn3uze4vi17yvv' },
          ),
          ex.listenChoice(
            'ぎんこう は ゆうびんきょく の となり です。',
            [
              'びょういん は ゆうびんきょく の となり です。',
              'ぎんこう は ゆうびんきょく の まえ です。',
              'ぎんこう は こうえん の となり です。',
            ],
            ['ja-ginkou', 'ja-yuubinkyoku'],
            { id: 'ja.ex.hatj9ybemxhvgb' },
          ),
          ex.fillBlank(
            'こうえん の まえ に ___ が あります。 すし が おいしい です よ。',
            'Delante del parque hay un restaurante. El sushi es rico, te lo digo.',
            'レストラン',
            ['びょういん', 'ぎんこう', 'ゆうびんきょく'],
            ['ja-resutoran', 'ja-kouen'],
            { id: 'ja.ex.ofxqjtlr2wmi3i', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'ぎんこう は びょういん ___ となり です。',
            'El banco está al lado del hospital.',
            'の',
            ['を', 'に', 'へ'],
            ['ja-ginkou', 'ja-byouin'],
            {
              id: 'ja.ex.xeb5sd1zwlewa6',
              explanation: 'Para ubicar: X の となり, X の まえ, X の うしろ.',
            },
          ),
          ex.orderWords(
            'ゆうびんきょく は ぎんこう の まえ に あります',
            'El correo está delante del banco.',
            ['ja-yuubinkyoku', 'ja-ginkou'],
            { id: 'ja.ex.v4kfb6odg2hm4t' },
          ),
          ex.translateWrite(
            'El hospital está al lado del parque.',
            'びょういん は こうえん の となり です。',
            ['ja-byouin', 'ja-kouen'],
            { id: 'ja.ex.d3qkx6qv9ayxb1', acceptedAnswers: ['びょういん は こうえん の となり に あります。'] },
          ),
          ex.shortAnswer(
            'すみません、 ゆうびんきょく は どこ です か？',
            'Disculpe, ¿dónde está el correo? (Responde que está detrás del hospital.)',
            'びょういん の うしろ です。',
            [
              'びょういん の うしろ に あります。',
              'ゆうびんきょく は びょういん の うしろ です。',
              'びょういん の うしろ に あります よ。',
            ],
            ['ja-yuubinkyoku', 'ja-byouin', 'ja-ushiro'],
            { id: 'ja.ex.2qw7rezjponh9b' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'ちかく、とおい、どうやって',
        objective: 'Decir si algo queda cerca o lejos y preguntar cómo llegar.',
        intro: {
          explanation:
            'ちかく (cerca) se usa como まえ: えき の ちかく に, この ちかく に (por aquí cerca). とおい (lejos) es un adjetivo -i: とおい です, とおくない です. Para preguntar cómo llegar: どうやって 行きます か？ Se responde con el medio de transporte + で (バス で) o con あるいて (a pie). En Japón la distancia se dice en minutos a pie: あるいて 10分.',
          examples: [
            {
              target: 'この ちかく に ぎんこう が あります か？',
              base: '¿Hay un banco por aquí cerca?',
            },
            { target: 'がっこう へ どうやって 行きます か？', base: '¿Cómo vas a la escuela?' },
          ],
        },
        takeaways: [
          'Puedes decir si un lugar queda cerca (ちかく) o lejos (とおい).',
          'Puedes preguntar cómo llegar con どうやって.',
        ],
        exercises: [
          ex.translationChoice(
            'とおい',
            'lejos',
            ['cerca', 'derecha', 'delante'],
            ['ja-toui'],
            { id: 'ja.ex.rclqsl59xq20bq' },
          ),
          ex.translationChoice(
            'どうやって',
            '¿cómo? (de qué manera)',
            ['¿dónde?', '¿cuánto cuesta?', '¿quién?'],
            ['ja-douyatte'],
            { id: 'ja.ex.s10aufi62k7av7' },
          ),
          ex.listenChoice(
            'この ちかく に ぎんこう が あります か？',
            [
              'この ちかく に びょういん が あります か？',
              'あの ちかく に ぎんこう が あります か？',
              'この ちかく に ぎんこう が あります よ。',
            ],
            ['ja-chikaku', 'ja-ginkou'],
            { id: 'ja.ex.of5o7gba7rw0wc' },
          ),
          ex.fillBlank(
            'えき は ___ です か？ いいえ、 あるいて 5分 です。',
            '¿Está lejos la estación? No, está a 5 minutos a pie.',
            'とおい',
            ['ちかく', 'まえ', 'うしろ'],
            ['ja-toui'],
            { id: 'ja.ex.bvwfy11o5uk3mj', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'がっこう へ ___ 行きます か？ バス で 行きます。',
            '¿Cómo vas a la escuela? Voy en autobús.',
            'どうやって',
            ['どこ', 'だれ', 'いくら'],
            ['ja-douyatte'],
            { id: 'ja.ex.gjdqx9tcevwsj5', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.2dl9lhdy6aq7av',
            MESSAGE,
            '¿Dónde está el restaurante?',
            'Delante del parque, cerca de la estación.',
            ['Detrás del banco.', 'Al lado del hospital.', 'Dentro de la estación.'],
            ['ja-resutoran', 'ja-kouen', 'ja-mae'],
            'Sakura escribe «えき の ちかく の レストラン» y «レストラン は こうえん の まえ です».',
          ),
          question(
            'ja.ex.fjgqgvhzf6je85',
            MESSAGE,
            '¿Dónde hay que doblar y hacia dónde?',
            'En el banco de la esquina, a la izquierda.',
            ['En el semáforo, a la derecha.', 'En el parque, a la izquierda.', 'No hay que doblar.'],
            ['ja-ginkou', 'ja-hidari', 'ja-kado'],
            'Dice «かど に ぎんこう が あります» y «ぎんこう を ひだり に まがって ください».',
          ),
          ex.orderWords(
            'えき の ちかく に こうえん が あります',
            'Cerca de la estación hay un parque.',
            ['ja-chikaku', 'ja-kouen'],
            { id: 'ja.ex.u5h16c63dpazdx' },
          ),
          ex.translateWrite(
            '¿Cómo vas a la estación?',
            'えき へ どうやって 行きます か？',
            ['ja-douyatte'],
            {
              id: 'ja.ex.fk72ucfa6ctyvf',
              acceptedAnswers: [
                'えき まで どうやって 行きます か？',
                'えき に どうやって 行きます か？',
                'どうやって えき へ 行きます か？',
              ],
            },
          ),
          ex.shortAnswer(
            'ぎんこう は とおい です か？',
            '¿Está lejos el banco? (Responde que no está lejos: está a diez minutos a pie.)',
            'いいえ、 とおくない です。 あるいて 10分 です。',
            ['いいえ、 あるいて 10分 です。', 'とおくない です。 あるいて 10分 です よ。'],
            ['ja-toui'],
            { id: 'ja.ex.7j7j37gflhj2l1' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'すみません、ぎんこう は どこ ですか',
        objective: 'Pedir y dar indicaciones completas en la calle.',
        intro: {
          explanation:
            'Para pedir ayuda en la calle, empieza con すみません (disculpe) y pregunta X は どこ です か？ Las indicaciones se encadenan con la forma て: まっすぐ 行って、 しんごう を みぎ に まがって ください. Al final, agradece con ありがとう ございます.',
          examples: [
            {
              target: 'すみません、 ぎんこう は どこ です か？',
              base: 'Disculpe, ¿dónde está el banco?',
            },
            {
              target: 'まっすぐ 行って、 しんごう を みぎ に まがって ください。',
              base: 'Sigue derecho y dobla a la derecha en el semáforo.',
            },
          ],
        },
        takeaways: [
          'Puedes pedir indicaciones con すみません y どこ です か.',
          'Puedes dar una indicación completa encadenando verbos en forma て.',
        ],
        exercises: [
          question(
            'ja.ex.dj16uqiryvbysq',
            MICHI,
            '¿Qué tiene que hacer Carlos en el próximo semáforo?',
            'Doblar a la derecha.',
            ['Doblar a la izquierda.', 'Seguir derecho.', 'Volver.'],
            ['ja-shingou', 'ja-migi', 'ja-magarimasu'],
            'La señora Suzuki dice «つぎ の しんごう を みぎ に まがって ください».',
          ),
          question(
            'ja.ex.91oj8h7zlskd9t',
            MICHI,
            '¿Dónde está el banco y qué tan lejos queda?',
            'Al lado del correo, a 5 minutos a pie.',
            [
              'Delante del hospital, a 10 minutos a pie.',
              'Al lado del correo, muy lejos.',
              'Detrás de la estación, en autobús.',
            ],
            ['ja-ginkou', 'ja-yuubinkyoku', 'ja-toui'],
            'Dice «ゆうびんきょく の となり に あります» y «あるいて 5分 です».',
          ),
          ex.listenChoice(
            'つぎ の かど を ひだり に まがって ください。',
            [
              'つぎ の かど を みぎ に まがって ください。',
              'つぎ の しんごう を ひだり に まがって ください。',
              'あの かど を ひだり に まがって ください。',
            ],
            ['ja-kado', 'ja-hidari'],
            { id: 'ja.ex.gmhdbuubjwso96' },
          ),
          ex.matchPairs(
            [
              ['ちかく', 'cerca'],
              ['とおい', 'lejos'],
              ['まえ', 'delante'],
              ['うしろ', 'detrás'],
            ],
            ['ja-chikaku', 'ja-toui', 'ja-mae', 'ja-ushiro'],
            { id: 'ja.ex.042kw0nfcaatri' },
          ),
          ex.fillBlank(
            'しんごう ___ みぎ に まがって ください。',
            'En el semáforo dobla a la derecha.',
            'を',
            ['が', 'の', 'も'],
            ['ja-shingou', 'ja-magarimasu'],
            {
              id: 'ja.ex.n7bxopwxxegi39',
              explanation: 'Con まがります, el lugar donde doblas lleva を: しんごう を.',
            },
          ),
          ex.translationChoice(
            'まっすぐ',
            'derecho, recto',
            ['derecha', 'izquierda', 'esquina'],
            ['ja-massugu'],
            { id: 'ja.ex.mymq8i9jr1cong' },
          ),
          ex.orderWords(
            'えき まで どうやって 行きます か',
            '¿Cómo llego hasta la estación?',
            ['ja-douyatte'],
            { id: 'ja.ex.kc10goadse06gu' },
          ),
          ex.translateWrite(
            'Sigue derecho y dobla a la izquierda en el semáforo, por favor.',
            'まっすぐ 行って、 しんごう を ひだり に まがって ください。',
            ['ja-massugu', 'ja-shingou', 'ja-hidari', 'ja-magarimasu'],
            {
              id: 'ja.ex.p2aocmr1fv1x1z',
              acceptedAnswers: ['まっすぐ 行って しんごう を ひだり に まがって ください。'],
            },
          ),
          ex.shortAnswer(
            'すみません、 レストラン は どこ です か？',
            'Disculpe, ¿dónde está el restaurante? (Responde: «Sigue derecho, por favor. Está delante del banco».)',
            'まっすぐ 行って ください。 ぎんこう の まえ です。',
            [
              'まっすぐ です。 ぎんこう の まえ です。',
              'まっすぐ 行って ください。 ぎんこう の まえ に あります。',
            ],
            ['ja-massugu', 'ja-mae', 'ja-resutoran'],
            { id: 'ja.ex.mt5mo4l3h5r97z' },
          ),
        ],
      },
    ],
  },
};
