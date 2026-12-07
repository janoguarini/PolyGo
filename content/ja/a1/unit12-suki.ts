import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U12 «Gustos y habilidades» (docs/JA_A1_A2.md): decir qué te gusta y qué no (X が すき /
 * きらい です), en qué eres bueno o malo (じょうず / へた), qué sabes hacer (X が できます), con qué
 * frecuencia ves o escuchas algo (よく 見ます, おんがく を ききます) y preguntar con どんな. Clave: すき,
 * じょうず y できます llevan が, no を. Cultura: no se dice じょうず de uno mismo; ante un elogio se
 * responde con modestia (いいえ、 へた です).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const MARIA = dialogue(
  'ja.stim.a1-u12-maria',
  'Kenta y María hablan de lo que les gusta.',
  [
    ['けんた', 'マリア さん は おんがく が すき です か？'],
    ['マリア', 'はい、 すき です。 まいにち おんがく を ききます。'],
    ['けんた', 'えいが も すき です か？'],
    ['マリア', 'はい。 よく えいが を 見ます。 でも、 スポーツ は きらい です。'],
  ],
  JA_A1_RATE,
);

const ANI = reading(
  'ja.stim.a1-u12-ani',
  'description',
  'Sakura describe a su hermano mayor en una tarea de la escuela.',
  [
    'あに は サッカー が だいすき です。',
    'サッカー が とても じょうず です。',
    'でも、 りょうり は へた です。',
    'わたし は りょうり が すき です。',
    'ゲーム は ちょっと できます。',
  ],
  { from: 'さくら' },
);

const TENISU = dialogue(
  'ja.stim.a1-u12-tenisu',
  'El señor Tanaka y Sofía conversan en un descanso del trabajo.',
  [
    ['田中', 'ソフィア さん、 どんな スポーツ が すき です か？'],
    ['ソフィア', 'テニス が すき です。 でも、 あまり じょうず じゃ ありません。'],
    ['田中', 'そう です か。 わたし は サッカー が すき です。'],
    ['ソフィア', '田中 さん は どんな おんがく を ききます か？'],
    ['田中', 'ロック を よく ききます。'],
  ],
  JA_A1_RATE,
);

export const JA_A1_U12: JaUnitDef = {
  names: ['田中', 'ソフィア', 'マリア', 'けんた', 'さくら'],
  support: ['だいすき', 'テニス', 'ロック'],
  readings: {},
  unit: {
    position: 12,
    title: 'Gustos y habilidades',
    titleEn: 'なにが すきですか',
    description:
      'Qué te gusta y qué sabes hacer: が すき / きらい, じょうず / へた, できます, 見ます, ききます, どんな, よく y ちょっと.',
    emoji: '⚽',
    objective:
      'Puedes decir qué te gusta y qué no, en qué eres bueno o malo y qué sabes hacer, contar qué ves o escuchas a menudo y preguntar qué tipo de música, deporte o película le gusta a alguien.',
    grammar: {
      title: 'X が すき / じょうず です · X が できます · どんな',
      explanation:
        'すき (gustar), きらい (no gustar), じょうず (ser bueno en) y へた (ser malo en) son adjetivos -na: lo que gusta o lo que se hace bien va con が, no con を: サッカー が すき です (me gusta el fútbol). La persona va con は: あに は サッカー が じょうず です. できます (saber hacer, poder) también lleva が: 日本語 が できます. Para preguntar el tipo de algo: どんな + sustantivo (どんな おんがく?). 見ます (ver) y ききます (escuchar) sí llevan を: えいが を 見ます. Ojo: じょうず no se dice de uno mismo; para ti usa ちょっと できます o へた です.',
      examples: [
        { target: 'わたし は サッカー が すき です。', base: 'Me gusta el fútbol.' },
        { target: 'はは は りょうり が じょうず です。', base: 'Mi madre cocina bien.' },
        { target: 'どんな おんがく を ききます か？', base: '¿Qué tipo de música escuchas?' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U12). Revisar: が con すき / きらい / じょうず / へた / できます, «日本語 が ちょっと できます», «うた が じょうず» traducido como «canta bien», «日本 の りょうり», よく como «a menudo», la descripción de Sakura y la respuesta modesta «いいえ、 へた です». Sin revisión nativa.',
    },
    words: [
      w(
        'ja-suki',
        'すき',
        'suki',
        'gustar (me gusta)',
        'わたし は ねこ が すき です。',
        'Me gustan los gatos.',
        ['na-adjective'],
        { acceptedTranslations: ['me gusta', 'gustar'] },
      ),
      w(
        'ja-kirai',
        'きらい',
        'kirai',
        'no gustar, odiar',
        'いもうと は やさい が きらい です。',
        'A mi hermana menor no le gustan las verduras.',
        ['na-adjective'],
        { acceptedTranslations: ['no me gusta', 'odiar', 'detestar'] },
      ),
      w(
        'ja-jouzu',
        'じょうず',
        'jōzu',
        'hábil, bueno en',
        'はは は りょうり が じょうず です。',
        'Mi madre cocina bien.',
        ['na-adjective'],
        { acceptedTranslations: ['hábil', 'bueno en algo'] },
      ),
      w(
        'ja-heta',
        'へた',
        'heta',
        'malo en, torpe',
        'わたし は うた が へた です。',
        'Canto mal.',
        ['na-adjective'],
        { acceptedTranslations: ['torpe', 'malo en algo'] },
      ),
      w(
        'ja-dekimasu',
        'できます',
        'dekimasu',
        'poder, saber hacer',
        'あに は 日本語 が できます。',
        'Mi hermano mayor sabe japonés.',
        ['verb-ichidan'],
        { acceptedTranslations: ['poder', 'saber hacer', 'saber'] },
      ),
      w(
        'ja-supoutsu',
        'スポーツ',
        'supōtsu',
        'deporte',
        'スポーツ が すき です か？',
        '¿Te gustan los deportes?',
        ['hobbies'],
        { emoji: '🏅', acceptedTranslations: ['deportes'] },
      ),
      w(
        'ja-ongaku',
        'おんがく',
        'ongaku',
        'música',
        'よる おんがく を ききます。',
        'Por la noche escucho música.',
        ['hobbies'],
        { emoji: '🎵' },
      ),
      w(
        'ja-eiga',
        'えいが',
        'eiga',
        'película',
        'きのう えいが を 見ました。',
        'Ayer vi una película.',
        ['hobbies'],
        { emoji: '🎬', acceptedTranslations: ['cine', 'películas'] },
      ),
      w(
        'ja-uta',
        'うた',
        'uta',
        'canción',
        'この うた が すき です。',
        'Me gusta esta canción.',
        ['hobbies'],
        { emoji: '🎤', acceptedTranslations: ['canciones', 'canto'] },
      ),
      w(
        'ja-sakkaa',
        'サッカー',
        'sakkā',
        'fútbol',
        'まいにち サッカー を します。',
        'Juego al fútbol todos los días.',
        ['hobbies', 'sports'],
        { emoji: '⚽' },
      ),
      w(
        'ja-donna',
        'どんな',
        'donna',
        '¿qué tipo de?',
        'どんな えいが が すき です か？',
        '¿Qué tipo de películas te gustan?',
        ['questions'],
        { acceptedTranslations: ['¿qué clase de?', 'qué tipo de'] },
      ),
      w(
        'ja-yoku',
        'よく',
        'yoku',
        'a menudo; bien',
        'よく コーヒー を 飲みます。',
        'Tomo café a menudo.',
        ['adverb'],
        { acceptedTranslations: ['a menudo', 'seguido', 'bien'] },
      ),
      w(
        'ja-chotto',
        'ちょっと',
        'chotto',
        'un poco',
        'スペイン語 が ちょっと できます。',
        'Sé un poco de español.',
        ['adverb'],
        { acceptedTranslations: ['un poquito'] },
      ),
      w(
        'ja-geemu',
        'ゲーム',
        'gēmu',
        'videojuego',
        'おとうと は よく ゲーム を します。',
        'Mi hermano menor juega videojuegos a menudo.',
        ['hobbies'],
        { emoji: '🎮', acceptedTranslations: ['videojuegos', 'juego'] },
      ),
      w(
        'ja-ryouri',
        'りょうり',
        'ryōri',
        'cocina, comida',
        'ちち の りょうり は おいしい です。',
        'La comida de mi padre es rica.',
        ['hobbies', 'food'],
        { emoji: '🍳', acceptedTranslations: ['cocina', 'comida', 'cocinar'] },
      ),
      w(
        'ja-mimasu',
        '見ます',
        'mimasu',
        'ver, mirar',
        'よる えいが を 見ます。',
        'Por la noche veo películas.',
        ['verb-ichidan'],
        { acceptedTexts: ['みます'], acceptedTranslations: ['ver', 'mirar'] },
      ),
      w(
        'ja-kikimasu',
        'ききます',
        'kikimasu',
        'escuchar; preguntar',
        'でんしゃ で おんがく を ききます。',
        'Escucho música en el tren.',
        ['verb-godan'],
        { acceptedTranslations: ['escuchar', 'oír', 'preguntar'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'すき, きらい',
        objective: 'Decir qué te gusta y qué no.',
        intro: {
          explanation:
            'すき es «gustar» y きらい, «no gustar» u «odiar». Las dos son adjetivos -na, y lo que gusta va con が (no con を): おんがく が すき です (me gusta la música). La persona a quien le gusta va con は: いもうと は ねこ が すき です. Para decir que no te gusta algo, más suave que きらい: すき じゃ ありません. Para preguntar: なに が すき です か？',
          examples: [
            { target: 'わたし は おんがく が すき です。', base: 'Me gusta la música.' },
            { target: 'いもうと は スポーツ が きらい です。', base: 'A mi hermana menor no le gustan los deportes.' },
          ],
        },
        takeaways: [
          'Puedes decir qué te gusta con X が すき です.',
          'Puedes decir qué no te gusta con きらい o すき じゃ ありません.',
        ],
        exercises: [
          ex.translationChoice(
            'すき',
            'gustar (me gusta)',
            ['no gustar, odiar', 'hábil, bueno en', 'malo en, torpe'],
            ['ja-suki'],
            { id: 'ja.ex.g230ml90xorgs0' },
          ),
          ex.translationChoice(
            'きらい',
            'no gustar, odiar',
            ['gustar (me gusta)', 'difícil', 'malo'],
            ['ja-kirai'],
            { id: 'ja.ex.s9fo9fbbmarnv2', explanation: 'きらい es fuerte; más suave: すき じゃ ありません.' },
          ),
          ex.imageChoice('🎵', 'おんがく', ['スポーツ', 'すし', '本'], ['ja-ongaku'], {
            id: 'ja.ex.d350uiwoqenjvc',
          }),
          ex.matchPairs(
            [
              ['すき', 'me gusta'],
              ['きらい', 'no me gusta'],
              ['スポーツ', 'deporte'],
              ['おんがく', 'música'],
            ],
            ['ja-suki', 'ja-kirai', 'ja-supoutsu', 'ja-ongaku'],
            { id: 'ja.ex.6fh4yapru47rtf' },
          ),
          ex.listenChoice(
            'わたし は おんがく が すき です。',
            [
              'わたし は おんがく が きらい です。',
              'わたし は スポーツ が すき です。',
              'わたし は すし が すき です。',
            ],
            ['ja-ongaku', 'ja-suki'],
            { id: 'ja.ex.pkbf89gxkt2v25' },
          ),
          ex.fillBlank(
            'わたし は スポーツ ___ すき です。',
            'Me gustan los deportes.',
            'が',
            ['を', 'へ', 'で'],
            ['ja-suki', 'ja-supoutsu'],
            {
              id: 'ja.ex.hubean5vh6ueqj',
              explanation: 'Con すき, lo que gusta va con が, no con を: スポーツ が すき です.',
            },
          ),
          ex.fillBlank(
            'にく は ___ じゃ ありません。',
            'No me gusta la carne.',
            'すき',
            ['すきな', 'おいしい', 'きらいな'],
            ['ja-suki'],
            {
              id: 'ja.ex.c5zgintlhn1vbo',
              explanation: 'すき es -na: con じゃ ありません va sin な. すき じゃ ありません = no me gusta.',
            },
          ),
          ex.orderWords(
            'いもうと は ねこ が すき です',
            'A mi hermana menor le gustan los gatos.',
            ['ja-suki'],
            { id: 'ja.ex.m1lei6anofplvd' },
          ),
          ex.translateWrite('Me gusta la música.', 'おんがく が すき です。', ['ja-ongaku', 'ja-suki'], {
            id: 'ja.ex.nxckmwh1xntjer',
            acceptedAnswers: ['わたし は おんがく が すき です。'],
          }),
          ex.shortAnswer(
            'なに が すき です か？',
            '¿Qué te gusta? (Responde que te gusta el sushi.)',
            'すし が すき です。',
            ['わたし は すし が すき です。', 'すし です。'],
            ['ja-suki'],
            { id: 'ja.ex.3wct29rmryhhmc' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '見ます, ききます',
        objective: 'Contar qué ves y qué escuchas, y con qué frecuencia.',
        intro: {
          explanation:
            '見ます (se lee «mimasu») es ver o mirar: えいが を 見ます (veo una película). ききます es escuchar (おんがく を ききます) y también preguntar. Estos verbos sí llevan を. よく delante del verbo es «a menudo»: よく えいが を 見ます (veo películas a menudo).',
          examples: [
            { target: 'よく えいが を 見ます。', base: 'Veo películas a menudo.' },
            { target: 'まいにち おんがく を ききます。', base: 'Escucho música todos los días.' },
          ],
        },
        takeaways: [
          'Puedes contar qué ves y qué escuchas con を 見ます y を ききます.',
          'Puedes decir que haces algo a menudo con よく.',
        ],
        exercises: [
          ex.translationChoice(
            '見ます',
            'ver, mirar',
            ['escuchar; preguntar', 'comer', 'ir'],
            ['ja-mimasu'],
            { id: 'ja.ex.24oydjtz3le5or' },
          ),
          ex.matchPairs(
            [
              ['見ます', 'ver'],
              ['ききます', 'escuchar'],
              ['えいが', 'película'],
              ['うた', 'canción'],
            ],
            ['ja-mimasu', 'ja-kikimasu', 'ja-eiga', 'ja-uta'],
            { id: 'ja.ex.3hg3c72ogrzb2x' },
          ),
          ex.imageChoice('🎬', 'えいが', ['うた', 'おんがく', 'スポーツ'], ['ja-eiga'], {
            id: 'ja.ex.aronvhrv552jl8',
          }),
          ex.listenChoice(
            'よく えいが を 見ます。',
            ['よく おんがく を ききます。', 'よく えいが を 見ません。', 'きのう えいが を 見ました。'],
            ['ja-yoku', 'ja-eiga', 'ja-mimasu'],
            { id: 'ja.ex.mdjkd9je0h5a2q' },
          ),
          ex.fillBlank(
            'まいにち おんがく を ___。',
            'Escucho música todos los días.',
            'ききます',
            ['見ます', '食べます', '行きます'],
            ['ja-kikimasu'],
            { id: 'ja.ex.oh21bpzhdlblax', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            '日本 の うた を ___ ききます。',
            'Escucho canciones japonesas a menudo.',
            'よく',
            ['あまり', 'とても', 'でも'],
            ['ja-yoku', 'ja-uta'],
            {
              id: 'ja.ex.nn2exqpai9jhha',
              explanation: 'A menudo es よく. あまり iría con negativo (ききません).',
            },
          ),
          question(
            'ja.ex.9heeshmtmnksqp',
            MARIA,
            '¿Qué hace María todos los días?',
            'Escucha música.',
            ['Ve una película.', 'Hace deporte.', 'Canta canciones.'],
            ['ja-ongaku', 'ja-kikimasu'],
            'María dice «まいにち おんがく を ききます».',
          ),
          question(
            'ja.ex.dcenn7f7hov1pg',
            MARIA,
            '¿Qué no le gusta a María?',
            'Los deportes.',
            ['Las películas.', 'La música.', 'No lo dice.'],
            ['ja-kirai', 'ja-supoutsu'],
            'María dice «でも、 スポーツ は きらい です».',
          ),
          ex.translateWrite(
            'Ayer vi una película.',
            'きのう えいが を 見ました。',
            ['ja-eiga', 'ja-mimasu'],
            { id: 'ja.ex.v90p798b6z09lv', acceptedAnswers: ['わたし は きのう えいが を 見ました。'] },
          ),
          ex.shortAnswer(
            'よく おんがく を ききます か？',
            '¿Escuchas música a menudo? (Responde que sí, que escuchas a menudo.)',
            'はい、 よく ききます。',
            ['はい、 よく おんがく を ききます。', 'はい、 ききます。'],
            ['ja-yoku', 'ja-kikimasu'],
            { id: 'ja.ex.0lmh0t8l4iinhk' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'じょうず, へた',
        objective: 'Decir en qué es bueno o malo alguien, con modestia cuando hablas de ti.',
        intro: {
          explanation:
            'じょうず es ser bueno en algo y へた, ser malo. Como すき, llevan が: あに は サッカー が じょうず です (mi hermano juega bien al fútbol). En Japón no se dice じょうず de uno mismo: suena a presumir. Si alguien te elogia («日本語 が じょうず です»), lo habitual es responder con modestia: いいえ、 へた です.',
          examples: [
            { target: 'はは は りょうり が じょうず です。', base: 'Mi madre cocina bien.' },
            { target: 'いいえ、 へた です。', base: 'No, lo hago mal.' },
          ],
        },
        takeaways: [
          'Puedes decir en qué es bueno o malo alguien con が じょうず / へた です.',
          'Puedes responder a un elogio con modestia: いいえ、 へた です.',
        ],
        exercises: [
          ex.translationChoice(
            'じょうず',
            'hábil, bueno en',
            ['malo en, torpe', 'gustar (me gusta)', 'famoso'],
            ['ja-jouzu'],
            { id: 'ja.ex.4ipsttzjrt5dby' },
          ),
          ex.translationChoice(
            'へた',
            'malo en, torpe',
            ['hábil, bueno en', 'no gustar, odiar', 'difícil'],
            ['ja-heta'],
            { id: 'ja.ex.9pds1kxxwapoh9' },
          ),
          ex.imageChoice('⚽', 'サッカー', ['スポーツ', 'おんがく', 'えいが'], ['ja-sakkaa'], {
            id: 'ja.ex.a22cj8lr1cn73c',
          }),
          ex.matchPairs(
            [
              ['じょうず', 'hábil'],
              ['へた', 'torpe'],
              ['サッカー', 'fútbol'],
              ['りょうり', 'cocina'],
            ],
            ['ja-jouzu', 'ja-heta', 'ja-sakkaa', 'ja-ryouri'],
            { id: 'ja.ex.gbdzdps6ygalfv' },
          ),
          ex.listenChoice(
            'ちち は りょうり が じょうず です。',
            [
              'ちち は りょうり が へた です。',
              'はは は りょうり が じょうず です。',
              'ちち は サッカー が じょうず です。',
            ],
            ['ja-ryouri', 'ja-jouzu'],
            { id: 'ja.ex.1z9oxxpi8p92h6' },
          ),
          ex.fillBlank(
            'あに は サッカー ___ じょうず です。',
            'Mi hermano mayor juega bien al fútbol.',
            'が',
            ['を', 'で', 'へ'],
            ['ja-jouzu', 'ja-sakkaa'],
            { id: 'ja.ex.eywh5pnb95o1hs', explanation: 'じょうず lleva が, como すき: サッカー が じょうず です.' },
          ),
          ex.fillBlank(
            'わたし は りょうり が ___ です。',
            'Cocino mal.',
            'へた',
            ['じょうず', 'すき', 'きらい'],
            ['ja-heta', 'ja-ryouri'],
            { id: 'ja.ex.mirzqx7e7td5su', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'マリア さん は うた が じょうず です',
            'María canta bien.',
            ['ja-uta', 'ja-jouzu'],
            { id: 'ja.ex.cijc3zcqijc6w6' },
          ),
          ex.translateWrite(
            'Mi madre cocina muy bien.',
            'はは は りょうり が とても じょうず です。',
            ['ja-ryouri', 'ja-jouzu'],
            { id: 'ja.ex.hjgbb0jz6s2di1', acceptedAnswers: ['はは は りょうり が じょうず です。'] },
          ),
          ex.shortAnswer(
            'サッカー が じょうず です か？',
            '¿Juegas bien al fútbol? (Responde con modestia: no, juegas mal.)',
            'いいえ、 へた です。',
            ['いいえ、 サッカー は へた です。', 'いいえ、 じょうず じゃ ありません。'],
            ['ja-heta', 'ja-sakkaa'],
            { id: 'ja.ex.pi84bxw9g7joqh' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'ちょっと できます',
        objective: 'Decir qué sabes hacer y cuánto.',
        intro: {
          explanation:
            'できます es poder o saber hacer algo, y también lleva が: 日本語 が できます (sé japonés). El negativo es できません. ちょっと es «un poco»: 日本語 が ちょっと できます (sé un poco de japonés). Es la forma modesta de hablar de lo que sabes hacer.',
          examples: [
            { target: '日本語 が ちょっと できます。', base: 'Sé un poco de japonés.' },
            { target: 'おとうと は サッカー が できません。', base: 'Mi hermano menor no sabe jugar al fútbol.' },
          ],
        },
        takeaways: [
          'Puedes decir qué sabes hacer con X が できます y lo que no, con できません.',
          'Puedes decir «un poco» con ちょっと.',
        ],
        exercises: [
          ex.translationChoice(
            'できます',
            'poder, saber hacer',
            ['ver, mirar', 'escuchar; preguntar', 'ir'],
            ['ja-dekimasu'],
            { id: 'ja.ex.ukdvt35z6nmq7k' },
          ),
          ex.translationChoice(
            'ちょっと',
            'un poco',
            ['muy', 'a menudo; bien', 'no muy (con negativo)'],
            ['ja-chotto'],
            { id: 'ja.ex.livbqouapav8ue' },
          ),
          ex.imageChoice('🎮', 'ゲーム', ['サッカー', 'えいが', 'うた'], ['ja-geemu'], {
            id: 'ja.ex.g4t47wmbs94j37',
          }),
          ex.listenChoice(
            '日本語 が ちょっと できます。',
            ['日本語 が よく できます。', '日本語 が できません。', 'スペイン語 が ちょっと できます。'],
            ['ja-chotto', 'ja-dekimasu'],
            { id: 'ja.ex.45ca748lx59m9n' },
          ),
          ex.fillBlank(
            'わたし は サッカー が ___。',
            'No sé jugar al fútbol.',
            'できません',
            ['できます', 'できました', 'できませんでした'],
            ['ja-dekimasu'],
            { id: 'ja.ex.v8477fizegd68w', explanation: 'No sé (ahora): できません, negativo presente.' },
          ),
          ex.fillBlank(
            'スペイン語 が ___ できます。',
            'Sé un poco de español.',
            'ちょっと',
            ['とても', 'あまり', 'でも'],
            ['ja-chotto', 'ja-dekimasu'],
            { id: 'ja.ex.5x574m2hq4zvq3', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.aj0qecobx7smil',
            ANI,
            '¿En qué es bueno el hermano de Sakura?',
            'En el fútbol.',
            ['En la cocina.', 'En los videojuegos.', 'En el canto.'],
            ['ja-sakkaa', 'ja-jouzu'],
            'Sakura escribe «サッカー が とても じょうず です».',
          ),
          question(
            'ja.ex.cgvo3tjyw4wqjv',
            ANI,
            '¿Qué hace mal el hermano de Sakura?',
            'Cocinar.',
            ['Jugar al fútbol.', 'Jugar videojuegos.', 'Nada.'],
            ['ja-ryouri', 'ja-heta'],
            'Sakura escribe «でも、 りょうり は へた です».',
          ),
          ex.translateWrite(
            'Sé un poco de japonés.',
            '日本語 が ちょっと できます。',
            ['ja-chotto', 'ja-dekimasu'],
            { id: 'ja.ex.jm0n2a6h34tq1f', acceptedAnswers: ['わたし は 日本語 が ちょっと できます。'] },
          ),
          ex.shortAnswer(
            'ゲーム が できます か？',
            '¿Sabes jugar videojuegos? (Responde que sí, un poco.)',
            'はい、 ちょっと できます。',
            ['はい、 ゲーム が ちょっと できます。', 'はい、 できます。'],
            ['ja-geemu', 'ja-chotto', 'ja-dekimasu'],
            { id: 'ja.ex.crrqg4bat0nins' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'どんな おんがく が すき です か',
        objective: 'Preguntar qué tipo de cosas le gustan a alguien y contar tus gustos.',
        intro: {
          explanation:
            'どんな va delante de un sustantivo y pregunta el tipo: どんな おんがく が すき です か？ (¿qué tipo de música te gusta?). Para responder, cambia どんな por lo que te gusta: ロック が すき です. だいすき es «me encanta»: ゲーム が だいすき です.',
          examples: [
            { target: 'どんな スポーツ が すき です か？', base: '¿Qué tipo de deporte te gusta?' },
            { target: 'テニス が だいすき です。', base: 'Me encanta el tenis.' },
          ],
        },
        takeaways: [
          'Puedes preguntar el tipo de algo con どんな + sustantivo.',
          'Puedes contar tus gustos con すき y だいすき.',
        ],
        exercises: [
          ex.translationChoice(
            'どんな',
            '¿qué tipo de?',
            ['¿cuánto? (precio)', '¿dónde?', '¿quién?'],
            ['ja-donna'],
            { id: 'ja.ex.2ft82dnz1urj62' },
          ),
          question(
            'ja.ex.kqs8sicdquyuu8',
            TENISU,
            '¿Qué deporte le gusta a Sofía?',
            'El tenis.',
            ['El fútbol.', 'Ninguno.', 'No lo dice.'],
            ['ja-donna', 'ja-supoutsu', 'ja-suki'],
            'Sofía responde «テニス が すき です».',
          ),
          question(
            'ja.ex.zbdv1zjbdcensc',
            TENISU,
            '¿Qué música escucha a menudo el señor Tanaka?',
            'Rock.',
            ['Música japonesa.', 'No escucha música.', 'Las canciones de Sofía.'],
            ['ja-ongaku', 'ja-yoku', 'ja-kikimasu'],
            'El señor Tanaka dice «ロック を よく ききます».',
          ),
          ex.listenChoice(
            'どんな えいが が すき です か？',
            ['どんな おんがく が すき です か？', 'どんな えいが を 見ました か？', 'なに が すき です か？'],
            ['ja-donna', 'ja-eiga'],
            { id: 'ja.ex.25a6347ezvzhr7' },
          ),
          ex.fillBlank(
            '___ スポーツ が すき です か？',
            '¿Qué tipo de deporte te gusta?',
            'どんな',
            ['どこ', 'だれ', 'いくら'],
            ['ja-donna'],
            { id: 'ja.ex.3q0taguo25x51f', skill: 'vocabulary' },
          ),
          ex.translationChoice(
            'よく',
            'a menudo; bien',
            ['un poco', 'muy', 'no muy (con negativo)'],
            ['ja-yoku'],
            { id: 'ja.ex.1tipv7ge1vsxxa' },
          ),
          ex.orderWords(
            'どんな おんがく を ききます か',
            '¿Qué tipo de música escuchas?',
            ['ja-donna', 'ja-kikimasu'],
            { id: 'ja.ex.ikx17y74hw2t3g' },
          ),
          ex.translateWrite(
            'Me encantan los videojuegos.',
            'ゲーム が だいすき です。',
            ['ja-geemu', 'ja-suki'],
            { id: 'ja.ex.5rqu2gh0nwn49a', acceptedAnswers: ['わたし は ゲーム が だいすき です。'] },
          ),
          ex.shortAnswer(
            'どんな りょうり が すき です か？',
            '¿Qué tipo de comida te gusta? (Responde que te gusta la comida japonesa.)',
            '日本 の りょうり が すき です。',
            ['日本 の りょうり が だいすき です。', 'わたし は 日本 の りょうり が すき です。'],
            ['ja-donna', 'ja-ryouri', 'ja-suki'],
            { id: 'ja.ex.vy71263j67moy5' },
          ),
        ],
      },
    ],
  },
};
