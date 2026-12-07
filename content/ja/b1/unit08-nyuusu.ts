import type { JaUnitDef } from '../../ja-course';
import { JA_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés B1 U8 «Noticias e internet» (docs/JA_B1.md §3): contar lo que se oyó o se leyó con la forma
 * llana + そう です (ゆき が ふる そう です, しずか だ そう です), citar la fuente con X に よると, decir
 * «por lo visto» con らしい y «parece» (deducción propia) con よう です (こうこく の よう です). Contraste
 * con la そう de aspecto de la U1–U3 (ふりそう です «parece que va a llover» frente a ふる そう です
 * «dicen que va a llover»). Tema: noticias, celular, aplicaciones, videos, publicidad y no creer todo.
 * Escritura: に よると va en dos palabras (よると es palabra de la unidad); la そう del «dicen que» va
 * suelta, seguida de です.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const YUKI = dialogue(
  'ja.stim.b1-u8-yuki',
  'Yui y Haruto, dos amigos, comentan una noticia (estilo llano).',
  [
    ['ゆい', 'ねえ、 ニュース 見た？ あした は ゆき が ふる そう だ よ。'],
    ['はると', 'ほんとう？ どこ で 見た の？'],
    ['ゆい', 'スマホ の ニュース で 見た。 がっこう も やすみ に なる そう だ よ。'],
    ['はると', 'じゃあ、 あした は いえ で ゲーム が できる ね！'],
    ['ゆい', 'でも、 しゅくだい は ある と おもう よ。'],
    ['はると', 'そう だ ね。 じゃあ、 しゅくだい の あと で ゲーム を しよう。'],
  ],
  JA_B1_RATE,
);

const MATSURI = reading(
  'ja.stim.b1-u8-matsuri',
  'post',
  'Una aplicación de noticias resume lo que pasará este fin de semana en Kioto.',
  [
    'ニュース に よると、 こんど の しゅうまつ は 京都 で おまつり が ある そう です。',
    'きじ に よると、 おまつり は よる 9時 まで だ そう です。',
    'てんき の じょうほう に よると、 しゅうまつ は いい てんき だ そう です。',
    'でも、 にちようび の よる は さむく なる そう です。',
    'ばんぐみ に よると、 えき から バス も たくさん でる そう です。',
  ],
  { title: 'きょう の ニュース' },
);

const APURI = dialogue(
  'ja.stim.b1-u8-apuri',
  'Suzuki le cuenta a su compañero Carlos de una aplicación nueva.',
  [
    ['鈴木', 'カルロス さん、 この アプリ を つかった こと が あります か？'],
    ['カルロス', 'いいえ、 ありません。 どんな アプリ です か？'],
    ['鈴木', 'どうが を 見ながら 日本語 を べんきょう できる アプリ です。'],
    ['鈴木', 'いま、 とても はやって いる らしい です よ。'],
    ['カルロス', 'そう です か。 たかい です か？'],
    ['鈴木', 'いいえ、 あまり たかく ない らしい です。'],
    ['カルロス', 'じゃあ、 わたし も つかいたい です。'],
  ],
  JA_B1_RATE,
);

const KIJI = reading(
  'ja.stim.b1-u8-kiji',
  'post',
  'El profesor Yamamoto escribe a sus estudiantes sobre la información de internet.',
  [
    'インターネット に は いろいろな じょうほう が あります。',
    'でも、 ぜんぶ が ほんとう じゃ ありません。',
    'きのう、 スマホ で ある きじ を 見ました。',
    '「この おちゃ を 飲めば、 風邪 を ひきません」 と かいて ありました。',
    'でも、 がめん の した に おちゃ の こうこく が ありました。',
    'この きじ は こうこく の よう でした。',
    'すぐ しんじない で、 けんさく して、 しらべましょう。',
  ],
  { from: '山本' },
);

export const JA_B1_U08: JaUnitDef = {
  names: ['ゆい', 'はると', '鈴木', 'カルロス', '山本'],
  support: ['ねえ', 'いろいろな', 'わあ'],
  readings: {
    鈴木: 'Suzuki',
    山本: 'Yamamoto',
    京都: 'Kyōto',
    '9時': 'kuji',
  },
  unit: {
    position: 8,
    title: 'Noticias e internet',
    titleEn: 'ニュースに よると',
    description:
      'Contar lo que dicen las noticias con そう です y に よると, decir «por lo visto» con らしい y «parece» con よう です, y no confundir ふりそう con ふる そう: celular, aplicaciones, videos y publicidad.',
    emoji: '📱',
    objective:
      'Puedes contar lo que oíste o leíste con そう です y に よると, decir lo que parece con らしい y よう です, y hablar de noticias, aplicaciones e información de internet.',
    grammar: {
      title: 'forma llana + そう です · X に よると · らしい · よう です',
      explanation:
        'Para contar lo que oíste o leíste: forma llana + そう です (ゆき が ふる そう です; さむい そう です; しずか だ そう です; あめ だ そう です). La fuente va con に よると: ニュース に よると、 … そう です. らしい también es «por lo visto, parece que», con menos seguridad o como rumor; va después de la forma llana y, con sustantivos y adjetivos -na, sin だ (やすみ らしい です). よう です es lo que deduces tú por lo que ves: forma llana + よう です; adjetivo -na + な; sustantivo + の (こうこく の よう です). Cuidado con dos «そう»: ふりそう です (pegado a la raíz) = «parece que va a llover» por lo que ves; ふる そう です = «dicen que va a llover».',
      examples: [
        { target: 'ニュース に よると、 あした は ゆき が ふる そう です。', base: 'Según las noticias, mañana va a nevar.' },
        { target: 'この アプリ は いま はやって いる らしい です。', base: 'Por lo visto, esta aplicación está de moda ahora.' },
        { target: 'この きじ は こうこく の よう です。', base: 'Este artículo parece una publicidad.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U8). Sin revisión nativa: revisar la diferencia que se enseña entre そう です (lo oí), らしい (por lo visto, rumor) y よう です (lo deduzco yo); «田中 さん は きょう やすみ らしい です» (やすみ como sustantivo); «そう だ よ» en estilo llano entre amigos; «がっこう も やすみ に なる そう だ よ»; «えき から バス も たくさん でる そう です» en una noticia; «「…」 と かいて ありました»; «どうが を 見ながら 日本語 を べんきょう できる アプリ»; «この きじ は こうこく の よう でした» (¿みたい sería más natural en la charla?); «だれ も いない よう です»; «その ニュース は しんじられません»; la traducción «celular» para スマホ; los rellenos ねえ y わあ (en el apoyo); y si ばんぐみ に よると suena natural para un programa de TV como fuente.',
    },
    words: [
      w(
        'ja-nyuusu',
        'ニュース',
        'nyūsu',
        'noticias',
        'まいあさ スマホ で ニュース を 見ます。',
        'Todas las mañanas miro las noticias en el celular.',
        [],
        { emoji: '📰', acceptedTranslations: ['noticia', 'las noticias'] },
      ),
      w(
        'ja-intaanetto',
        'インターネット',
        'intānetto',
        'internet',
        'インターネット で ホテル を よやく しました。',
        'Reservé el hotel por internet.',
        [],
        { emoji: '🌐' },
      ),
      w(
        'ja-sumaho',
        'スマホ',
        'sumaho',
        'celular (smartphone)',
        'あたらしい スマホ を かいました。',
        'Me compré un celular nuevo.',
        [],
        { emoji: '📱', acceptedTranslations: ['celular', 'smartphone', 'teléfono inteligente'] },
      ),
      w(
        'ja-apuri',
        'アプリ',
        'apuri',
        'aplicación',
        'この アプリ で 日本語 を べんきょう して います。',
        'Estudio japonés con esta aplicación.',
        [],
        { acceptedTranslations: ['app'] },
      ),
      w(
        'ja-bangumi',
        'ばんぐみ',
        'bangumi',
        'programa (de TV)',
        'すきな ばんぐみ は なん です か？',
        '¿Cuál es tu programa favorito?',
        [],
        { emoji: '📺', acceptedTranslations: ['programa'] },
      ),
      w(
        'ja-jouhou',
        'じょうほう',
        'jōhō',
        'información',
        'インターネット で りょこう の じょうほう を しらべます。',
        'Busco información del viaje en internet.',
        [],
        { acceptedTranslations: ['datos'] },
      ),
      w(
        'ja-kensaku',
        'けんさく',
        'kensaku',
        'búsqueda (en internet)',
        'わからない ことば を けんさく しました。',
        'Busqué en internet una palabra que no sabía.',
        [],
        { emoji: '🔍', acceptedTranslations: ['búsqueda', 'buscar en internet'] },
      ),
      w(
        'ja-gamen',
        'がめん',
        'gamen',
        'pantalla',
        'スマホ の がめん が 小さい です。',
        'La pantalla del celular es pequeña.',
        [],
      ),
      w(
        'ja-koukoku',
        'こうこく',
        'kōkoku',
        'publicidad',
        'どうが の まえ に こうこく が あります。',
        'Antes del video hay publicidad.',
        [],
        { acceptedTranslations: ['anuncio', 'propaganda'] },
      ),
      w(
        'ja-hayarimasu',
        'はやります',
        'hayarimasu',
        'ponerse de moda',
        'いま、 この うた が はやって います。',
        'Ahora esta canción está de moda.',
        ['verb-godan'],
        { acceptedTranslations: ['estar de moda'] },
      ),
      w(
        'ja-rashii',
        'らしい',
        'rashii',
        'parece que, dicen que',
        'あの レストラン は おいしい らしい です。',
        'Por lo visto, ese restaurante es rico.',
        [],
        { acceptedTranslations: ['por lo visto', 'al parecer'] },
      ),
      w(
        'ja-yoruto',
        'よると',
        'yoruto',
        'según (に よると)',
        'ニュース に よると、 あした は あめ が ふる そう です。',
        'Según las noticias, mañana va a llover.',
        ['expression'],
        { acceptedTranslations: ['según'] },
      ),
      w(
        'ja-douga',
        'どうが',
        'dōga',
        'video',
        'ねこ の どうが を 見る の が すき です。',
        'Me gusta mirar videos de gatos.',
        [],
        { emoji: '🎬', acceptedTranslations: ['vídeo'] },
      ),
      w(
        'ja-kiji',
        'きじ',
        'kiji',
        'artículo (de diario)',
        'しんぶん で おもしろい きじ を よみました。',
        'Leí un artículo interesante en el diario.',
        [],
        { acceptedTranslations: ['artículo', 'nota'] },
      ),
      w(
        'ja-shirabemasu',
        'しらべます',
        'shirabemasu',
        'investigar, averiguar',
        'ちず で えき を しらべました。',
        'Busqué la estación en el mapa.',
        ['verb-ichidan'],
        { acceptedTranslations: ['investigar', 'averiguar', 'buscar'] },
      ),
      w(
        'ja-shinjimasu',
        'しんじます',
        'shinjimasu',
        'creer',
        'わたし は ともだち の ことば を しんじます。',
        'Yo creo en las palabras de mi amigo.',
        ['verb-ichidan'],
        { acceptedTranslations: ['confiar'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'ふる そう です — dicen que',
        objective: 'Contar lo que oíste o leíste con la forma llana + そう です.',
        intro: {
          explanation:
            'Para contar algo que oíste o leíste (en las noticias, en internet), pon la forma llana y después そう です: «dicen que…». Verbos: ふる そう です, ふった そう です. Adjetivos -i: さむい そう です. Adjetivos -na y sustantivos llevan だ: しずか だ そう です, あめ だ そう です. そう です no cambia: el pasado va en el verbo. Entre amigos: そう だ よ.',
          examples: [
            { target: 'あした は ゆき が ふる そう です。', base: 'Dicen que mañana va a nevar.' },
            { target: 'その みせ は とても たかい そう です。', base: 'Dicen que esa tienda es muy cara.' },
          ],
        },
        takeaways: [
          'Puedes contar lo que oíste con la forma llana + そう です.',
          'Puedes hablar de las noticias que ves en el celular.',
        ],
        exercises: [
          ex.imageChoice('📱', 'スマホ', ['インターネット', 'ニュース', 'しんぶん'], ['ja-sumaho'], {
            id: 'ja.ex.gi0zpjbo930csv',
          }),
          ex.listenChoice(
            'ニュース で 見ました。 あした は ゆき が ふる そう です。',
            [
              'ニュース で 見ました。 あした は あめ が ふる そう です。',
              'ニュース で 見ました。 あした は ゆき が ふりそう です。',
              'ニュース で 見ました。 きのう は ゆき が ふった そう です。',
            ],
            ['ja-nyuusu'],
            { id: 'ja.ex.t4rvlhxodouswk' },
          ),
          ex.fillBlank(
            'あした は さむい ___ です。',
            'Dicen que mañana va a hacer frío.',
            'そう',
            ['を', 'で', 'に'],
            ['ja-nyuusu'],
            {
              id: 'ja.ex.03we31d172h4d1',
              explanation: 'Forma llana + そう です = «dicen que»: さむい そう です.',
            },
          ),
          ex.fillBlank(
            'その こうえん は とても しずか ___ そう です。',
            'Dicen que ese parque es muy tranquilo.',
            'だ',
            ['を', 'です', 'に'],
            ['ja-nyuusu'],
            {
              id: 'ja.ex.4ja0rbvvkxaixa',
              explanation: 'Con adjetivos -na y sustantivos, antes de そう です va だ: しずか だ そう です.',
            },
          ),
          ex.fillBlank(
            'きのう、 京都 で ゆき が ___ そう です。',
            'Dicen que ayer nevó en Kioto.',
            'ふった',
            ['ふる', 'ふります', 'ふりました'],
            ['ja-nyuusu'],
            {
              id: 'ja.ex.0kn96mwmkmdw87',
              explanation: 'そう です no cambia; el pasado va en el verbo, en forma llana: ふった そう です.',
            },
          ),
          ex.matchPairs(
            [
              ['ニュース', 'noticias'],
              ['スマホ', 'celular (smartphone)'],
              ['インターネット', 'internet'],
              ['そう です', 'dicen que…'],
            ],
            ['ja-nyuusu', 'ja-sumaho', 'ja-intaanetto'],
            { id: 'ja.ex.xysr8liejgx7rv' },
          ),
          question(
            'ja.ex.3vw425optocegs',
            YUKI,
            '¿Qué dicen las noticias que vio Yui?',
            'Que mañana va a nevar y no habrá clases.',
            ['Que mañana va a hacer calor.', 'Que mañana hay examen.', 'Que la escuela va a cerrar por obras.'],
            ['ja-nyuusu'],
            'Yui dice «あした は ゆき が ふる そう だ よ» y «がっこう も やすみ に なる そう だ よ».',
          ),
          question(
            'ja.ex.dtilqdkwglycpt',
            YUKI,
            '¿Dónde vio Yui la noticia?',
            'En las noticias del celular.',
            ['En la televisión.', 'En el diario.', 'Se lo contó un profesor.'],
            ['ja-sumaho'],
            'Haruto pregunta dónde la vio y Yui responde «スマホ の ニュース で 見た».',
          ),
          ex.translateWrite('Dicen que mañana va a llover.', 'あした は あめ が ふる そう です。', ['ja-nyuusu'], {
            id: 'ja.ex.8nvigbl8dh86ii',
            acceptedAnswers: ['あした は あめ だ そう です。', 'あした、 あめ が ふる そう です。'],
          }),
          ex.shortAnswer(
            'ニュース は なに で 見ます か？',
            '¿Con qué miras las noticias? (Responde: con el celular.)',
            'スマホ で 見ます。',
            ['ニュース は スマホ で 見ます。', 'スマホ です。'],
            ['ja-sumaho', 'ja-nyuusu'],
            { id: 'ja.ex.9f0ujciluin1kk' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'ニュース に よると',
        objective: 'Citar la fuente con に よると y contar lo que dice.',
        intro: {
          explanation:
            'X に よると es «según X»: dice de dónde sale la información. Casi siempre termina con そう です: ニュース に よると、 あした は あめ が ふる そう です. Fuentes: ニュース, きじ (artículo), ばんぐみ (programa de TV), じょうほう (información): てんき の じょうほう に よると…',
          examples: [
            { target: 'ニュース に よると、 あした は あめ が ふる そう です。', base: 'Según las noticias, mañana va a llover.' },
            { target: 'この きじ に よると、 京都 は いま とても あつい そう です。', base: 'Según este artículo, ahora en Kioto hace mucho calor.' },
          ],
        },
        takeaways: [
          'Puedes citar la fuente con に よると.',
          'Puedes contar lo que dice un artículo, un programa o las noticias.',
        ],
        exercises: [
          ex.translationChoice(
            'きじ',
            'artículo (de diario)',
            ['noticias', 'programa (de TV)', 'publicidad'],
            ['ja-kiji'],
            { id: 'ja.ex.xzqk9pe6nxb71e' },
          ),
          ex.listenChoice(
            'ニュース に よると、 あした は あめ が ふる そう です。',
            [
              'ニュース に よると、 あした は ゆき が ふる そう です。',
              'ばんぐみ に よると、 あした は あめ が ふる そう です。',
              'ニュース に よると、 きょう は あめ が ふる そう です。',
            ],
            ['ja-yoruto', 'ja-bangumi'],
            { id: 'ja.ex.7nxyv6p2d72v5z' },
          ),
          ex.fillBlank(
            'この きじ ___ よると、 京都 は いま とても あつい そう です。',
            'Según este artículo, ahora en Kioto hace mucho calor.',
            'に',
            ['で', 'を', 'が'],
            ['ja-yoruto', 'ja-kiji'],
            {
              id: 'ja.ex.glqw41imw2tnyr',
              explanation: '«Según» es siempre に よると: きじ に よると, ニュース に よると.',
            },
          ),
          ex.fillBlank(
            'ニュース に よると、 あした は さむく なる ___。',
            'Según las noticias, mañana va a hacer frío.',
            'そう です',
            ['そう でした', 'から です', 'ので'],
            ['ja-yoruto'],
            {
              id: 'ja.ex.qampoma468kilx',
              explanation:
                'に よると se cierra con そう です. Esta そう です no va en pasado (no そう でした): el tiempo va en el verbo.',
            },
          ),
          ex.matchPairs(
            [
              ['よると', 'según (に よると)'],
              ['きじ', 'artículo (de diario)'],
              ['じょうほう', 'información'],
              ['ばんぐみ', 'programa (de TV)'],
            ],
            ['ja-yoruto', 'ja-kiji', 'ja-jouhou', 'ja-bangumi'],
            { id: 'ja.ex.pba2tsqyka3usu' },
          ),
          ex.fillBlank(
            'インターネット で りょこう の ___ を 見ます。',
            'Miro información del viaje en internet.',
            'じょうほう',
            ['ばんぐみ', 'やくそく', 'ルール'],
            ['ja-jouhou'],
            { id: 'ja.ex.b5xpyic4tmbzja', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.n96n1zzfm3pkep',
            MATSURI,
            '¿Qué hay este fin de semana en Kioto?',
            'Un festival, hasta las nueve de la noche.',
            ['Un concierto en la estación.', 'Un examen de japonés.', 'Nada: va a llover.'],
            ['ja-yoruto', 'ja-kiji'],
            'Según las noticias, «京都 で おまつり が ある そう です», y según el artículo, «よる 9時 まで だ そう です».',
          ),
          question(
            'ja.ex.zdof76o7bcoml6',
            MATSURI,
            '¿Cómo va a estar el domingo a la noche?',
            'Va a hacer frío.',
            ['Va a llover.', 'Va a hacer mucho calor.', 'Va a nevar.'],
            ['ja-jouhou'],
            'El fin de semana va a hacer buen tiempo, pero «にちようび の よる は さむく なる そう です».',
          ),
          ex.translateWrite(
            'Según el artículo, ese restaurante es muy rico.',
            'きじ に よると、 その レストラン は とても おいしい そう です。',
            ['ja-yoruto', 'ja-kiji'],
            {
              id: 'ja.ex.jbvbkgrmeipij3',
              acceptedAnswers: ['きじ に よると、 その レストラン は おいしい そう です。'],
            },
          ),
          ex.shortAnswer(
            'ニュース に よると、 あした の てんき は どう です か？',
            'Según las noticias, ¿cómo va a estar el tiempo mañana? (Responde: dicen que va a hacer calor.)',
            'あつい そう です。',
            ['あした は あつい そう です。', 'ニュース に よると、 あつい そう です。'],
            ['ja-yoruto'],
            { id: 'ja.ex.tr2lzktnk7656p' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'はやって いる らしい',
        objective: 'Decir «por lo visto» con らしい y hablar de lo que está de moda.',
        intro: {
          explanation:
            'らしい también cuenta algo que oíste o que deduces, pero como un rumor o con menos seguridad: «por lo visto, parece que». Va después de la forma llana: はやって いる らしい です. Con sustantivos y adjetivos -na, sin だ: やすみ らしい です. はやります es «ponerse de moda»: はやって います = está de moda. どうが es un video y アプリ, una aplicación.',
          examples: [
            { target: 'この アプリ は いま はやって いる らしい です。', base: 'Por lo visto, esta aplicación está de moda ahora.' },
            { target: '田中 さん は きょう やすみ らしい です。', base: 'Parece que Tanaka hoy tiene el día libre.' },
          ],
        },
        takeaways: [
          'Puedes contar un rumor o algo poco seguro con らしい.',
          'Puedes decir qué está de moda con はやって います.',
        ],
        exercises: [
          ex.translationChoice('どうが', 'video', ['foto', 'canción', 'película'], ['ja-douga'], {
            id: 'ja.ex.3dgcxi087vad67',
          }),
          ex.translationChoice(
            'はやります',
            'ponerse de moda',
            ['investigar, averiguar', 'creer', 'mirar'],
            ['ja-hayarimasu'],
            { id: 'ja.ex.165k650v26chb4' },
          ),
          ex.listenChoice(
            'この アプリ は いま はやって いる らしい です。',
            [
              'この アプリ は いま はやって いる そう です。',
              'この どうが は いま はやって いる らしい です。',
              'この アプリ は まえ はやって いた らしい です。',
            ],
            ['ja-apuri', 'ja-hayarimasu', 'ja-rashii'],
            { id: 'ja.ex.tew1yn1vjh7a81' },
          ),
          ex.fillBlank(
            '田中 さん は きょう やすみ ___ です。',
            'Parece que Tanaka hoy tiene el día libre.',
            'らしい',
            ['そう', 'を', 'と'],
            ['ja-rashii'],
            {
              id: 'ja.ex.hqlmazthbsxgty',
              explanation: 'Con sustantivos, らしい va directo, sin だ: やすみ らしい です. («やすみ そう です» no existe; sería «やすみ だ そう です».)',
            },
          ),
          ex.fillBlank(
            'いま、 この どうが が とても ___ います。',
            'Ahora este video está muy de moda.',
            'はやって',
            ['はやる', 'はやった', 'はやらない'],
            ['ja-hayarimasu', 'ja-douga'],
            {
              id: 'ja.ex.rk4ujkeqkj23rk',
              explanation: 'Para «estar de moda» se usa la forma て + います: はやって います.',
            },
          ),
          ex.matchPairs(
            [
              ['らしい', 'parece que, dicen que'],
              ['はやります', 'ponerse de moda'],
              ['どうが', 'video'],
              ['アプリ', 'aplicación'],
            ],
            ['ja-rashii', 'ja-hayarimasu', 'ja-douga', 'ja-apuri'],
            { id: 'ja.ex.481dre2xuj1i9u' },
          ),
          question(
            'ja.ex.fwbfgzc3wh319n',
            APURI,
            '¿Para qué sirve la aplicación de la que habla Suzuki?',
            'Para estudiar japonés mirando videos.',
            ['Para ver las noticias.', 'Para reservar hoteles.', 'Para jugar videojuegos.'],
            ['ja-apuri', 'ja-douga'],
            'Suzuki dice «どうが を 見ながら 日本語 を べんきょう できる アプリ です».',
          ),
          question(
            'ja.ex.vusx0u1fipvg9e',
            APURI,
            '¿Qué sabe Suzuki de la aplicación?',
            'Que, por lo visto, está muy de moda y no es cara.',
            ['Que es muy cara.', 'Que la usa todos los días desde hace años.', 'Que es solo para profesores.'],
            ['ja-rashii', 'ja-hayarimasu'],
            'Suzuki habla con らしい (lo sabe de oídas): «とても はやって いる らしい» y «あまり たかく ない らしい».',
          ),
          ex.translateWrite(
            'Por lo visto, ese video está de moda.',
            'その どうが は はやって いる らしい です。',
            ['ja-douga', 'ja-rashii'],
            {
              id: 'ja.ex.k5ghzsjkheqs7b',
              acceptedAnswers: ['その どうが は いま はやって いる らしい です。', 'その どうが は はやって いる そう です。'],
            },
          ),
          ex.shortAnswer(
            'どんな アプリ を つかって います か？',
            '¿Qué aplicación usas? (Responde: una aplicación de japonés.)',
            '日本語 の アプリ です。',
            ['日本語 の アプリ を つかって います。'],
            ['ja-apuri'],
            { id: 'ja.ex.37nkyy49dvv9az' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'こうこく の よう です',
        objective: 'Decir lo que parece, por lo que ves, con よう です, y buscar información.',
        intro: {
          explanation:
            'よう です es lo que deduces tú, por lo que ves o notas: «parece que…». Va después de la forma llana (だれ も いない よう です); los adjetivos -na llevan な (しずかな よう です) y los sustantivos, の (こうこく の よう です). Compara: そう です = me lo dijeron; よう です = lo deduzco yo. Para buscar: けんさく します (buscar en internet) y しらべます (investigar, averiguar). がめん es la pantalla.',
          examples: [
            { target: 'この きじ は こうこく の よう です。', base: 'Este artículo parece una publicidad.' },
            { target: 'わからない こと は インターネット で しらべます。', base: 'Lo que no sé, lo averiguo en internet.' },
          ],
        },
        takeaways: [
          'Puedes decir lo que parece con よう です (の con sustantivos, な con adjetivos -na).',
          'Puedes contar cómo buscas información: けんさく します, しらべます.',
        ],
        exercises: [
          ex.translationChoice(
            'こうこく',
            'publicidad',
            ['noticias', 'artículo (de diario)', 'pantalla'],
            ['ja-koukoku'],
            { id: 'ja.ex.vfouhwqxwcc69j' },
          ),
          ex.translationChoice('がめん', 'pantalla', ['aplicación', 'video', 'información'], ['ja-gamen'], {
            id: 'ja.ex.qk5srtejtvengt',
          }),
          ex.listenChoice(
            'この きじ は こうこく の よう です。',
            [
              'この きじ は こうこく だ そう です。',
              'この どうが は こうこく の よう です。',
              'この きじ は ニュース の よう です。',
            ],
            ['ja-koukoku'],
            { id: 'ja.ex.2ikefmz48krfrc' },
          ),
          ex.fillBlank(
            'この きじ は こうこく ___ よう です。',
            'Este artículo parece una publicidad.',
            'の',
            ['が', 'だ', 'を'],
            ['ja-koukoku'],
            {
              id: 'ja.ex.5hm6qh4wb8htwf',
              explanation: 'Con un sustantivo, よう です lleva の: こうこく の よう です. Con adjetivos -na, な: しずかな よう です.',
            },
          ),
          ex.fillBlank(
            'へや に は だれ も いない ___ です。',
            'Parece que no hay nadie en la habitación.',
            'よう',
            ['こと', 'ほう', 'とき'],
            ['ja-gamen'],
            {
              id: 'ja.ex.i74d7mvzf1ojek',
              explanation: 'Forma llana + よう です: lo que deduces por lo que ves (だれ も いない よう です).',
            },
          ),
          ex.fillBlank(
            'わからない ことば は スマホ で ___。',
            'Las palabras que no sé, las averiguo con el celular.',
            'しらべます',
            ['ならいます', 'つくります', 'わすれます'],
            ['ja-shirabemasu'],
            { id: 'ja.ex.angk3419jt67ph', skill: 'vocabulary' },
          ),
          ex.matchPairs(
            [
              ['がめん', 'pantalla'],
              ['こうこく', 'publicidad'],
              ['けんさく', 'búsqueda (en internet)'],
              ['しらべます', 'investigar, averiguar'],
            ],
            ['ja-gamen', 'ja-koukoku', 'ja-kensaku', 'ja-shirabemasu'],
            { id: 'ja.ex.xa1j3wg8uwgkq8' },
          ),
          ex.orderWords(
            'インターネット で けんさく しました',
            'Lo busqué en internet.',
            ['ja-kensaku'],
            { id: 'ja.ex.wq450garp5jwex' },
          ),
          ex.translateWrite('Este artículo parece una publicidad.', 'この きじ は こうこく の よう です。', ['ja-koukoku'], {
            id: 'ja.ex.j08kv2ncxajfn6',
            acceptedAnswers: ['この きじ は こうこく らしい です。'],
          }),
          ex.shortAnswer(
            'わからない ことば は どう します か？',
            '¿Qué haces con las palabras que no sabes? (Responde: las averiguo en internet.)',
            'インターネット で しらべます。',
            ['インターネット で けんさく します。', 'スマホ で しらべます。'],
            ['ja-shirabemasu'],
            { id: 'ja.ex.s4iv9mcjjxuo3h' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'ふりそう？ ふる そう？',
        objective: 'Distinguir las dos «そう» y no creer toda la información de internet.',
        intro: {
          explanation:
            'Cuidado con las dos «そう». Pegada a la raíz (ふりそう です, おいしそう です) es «parece, tiene pinta», por lo que ves. Después de la forma llana (ふる そう です, おいしい そう です) es «dicen que», por lo que oíste. しんじます es creer: ニュース を しんじます. No lo creas enseguida: すぐ しんじない で、 しらべましょう.',
          examples: [
            { target: 'あめ が ふりそう です。', base: 'Parece que va a llover.' },
            { target: 'ニュース に よると、 あめ が ふる そう です。', base: 'Según las noticias, va a llover.' },
          ],
        },
        takeaways: [
          'Puedes distinguir ふりそう です (parece) de ふる そう です (dicen que).',
          'Puedes decir si crees o no una información con しんじます.',
        ],
        exercises: [
          question(
            'ja.ex.epuaqighb79wje',
            KIJI,
            '¿Qué decía el artículo que leyó el profesor Yamamoto?',
            'Que si tomas ese té no te resfrías.',
            ['Que el té es malo para la salud.', 'Que internet es peligroso.', 'Que va a nevar mañana.'],
            ['ja-kiji'],
            'El artículo decía «「この おちゃ を 飲めば、 風邪 を ひきません」».',
          ),
          question(
            'ja.ex.9szu07xq8z60ly',
            KIJI,
            '¿Por qué le pareció que era una publicidad?',
            'Porque abajo, en la pantalla, había un anuncio de ese té.',
            ['Porque se lo dijo un estudiante.', 'Porque el artículo era muy largo.', 'Porque lo vio en un programa de TV.'],
            ['ja-gamen', 'ja-koukoku'],
            'Escribe «がめん の した に おちゃ の こうこく が ありました» y por eso «こうこく の よう でした».',
          ),
          question(
            'ja.ex.mw9xyrziox7bap',
            KIJI,
            '¿Qué les recomienda a sus estudiantes?',
            'No creer enseguida y buscar para comprobar.',
            ['No usar internet.', 'Tomar mucho té.', 'Leer solo el diario.'],
            ['ja-shinjimasu', 'ja-shirabemasu'],
            'El profesor termina con «すぐ しんじない で、 けんさく して、 しらべましょう».',
          ),
          ex.translationChoice(
            'しんじます',
            'creer',
            ['investigar, averiguar', 'ponerse de moda', 'olvidar'],
            ['ja-shinjimasu'],
            { id: 'ja.ex.luixxbmm9cdk32' },
          ),
          ex.listenChoice(
            'その ニュース は しんじられません。',
            [
              'その ニュース は しんじません。',
              'その きじ は しんじられません。',
              'その ニュース は しんじられます。',
            ],
            ['ja-shinjimasu', 'ja-nyuusu'],
            { id: 'ja.ex.hpxau1df05gu0h' },
          ),
          ex.fillBlank(
            'ニュース に よると、 あした は あめ が ___ そう です。',
            'Según las noticias, mañana va a llover.',
            'ふる',
            ['ふり', 'ふって', 'ふります'],
            ['ja-yoruto'],
            {
              id: 'ja.ex.p9inhm9bfbjcqz',
              explanation:
                'Para «dicen que», la forma llana completa: ふる そう です. ふりそう です (raíz + そう) sería «parece que va a llover».',
            },
          ),
          ex.fillBlank(
            'わあ、 この ケーキ は ___ です ね。',
            '¡Uy, esta torta se ve rica!',
            'おいしそう',
            ['おいしい そう', 'おいしく', 'おいしさ'],
            ['ja-rashii'],
            {
              id: 'ja.ex.p9a9vm6lwr062y',
              explanation:
                'Por lo que ves: raíz + そう, pegado (おいしそう です). おいしい そう です sería «dicen que es rica».',
            },
          ),
          ex.matchPairs(
            [
              ['ふりそう です', 'parece que va a llover'],
              ['ふる そう です', 'dicen que va a llover'],
              ['しんじます', 'creer'],
              ['じょうほう', 'información'],
            ],
            ['ja-shinjimasu', 'ja-jouhou'],
            { id: 'ja.ex.fqu0ipuq0f98z0' },
          ),
          ex.translateWrite('No creo esa noticia.', 'その ニュース を しんじません。', ['ja-shinjimasu'], {
            id: 'ja.ex.bh1pb67srvsr5a',
            acceptedAnswers: ['その ニュース は しんじません。', 'わたし は その ニュース を しんじません。'],
          }),
          ex.shortAnswer(
            'その きじ を しんじます か？',
            '¿Crees ese artículo? (Responde: no, parece una publicidad.)',
            'いいえ、 こうこく の よう です。',
            ['いいえ、 しんじません。 こうこく の よう です。', 'いいえ、 しんじません。'],
            ['ja-shinjimasu', 'ja-koukoku'],
            { id: 'ja.ex.ipmy0amdmyxdae' },
          ),
        ],
      },
    ],
  },
};
