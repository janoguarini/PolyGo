import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A2 U3 «Mis pasatiempos» (docs/JA_A1_A2.md): contar tus pasatiempos con la forma de
 * diccionario: しゅみ は + verbo + こと です (しゅみ は ギター を ひく こと です) y verbo + の が すき /
 * じょうず です (え を かく の が すき です). La forma ない para el negativo plano (見ない, うたわない) y
 * la conversación informal entre amigos (アニメ を 見る？ — ううん、 ぜんぜん 見ない). Frecuencia: いつも,
 * ときどき, ぜんぜん + negativo. Formación: grupo 2 ます → る / ない; grupo 1 fila i → fila u (ひきます →
 * ひく) y fila i → fila a + ない (ひかない; い → わ: うたわない); します → する / しない, 来ます → 来る /
 * 来ない. はしります es del grupo 1 aunque parezca del 2 (はしる, はしらない).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SHUMI = dialogue(
  'ja.stim.a2-u3-shumi',
  'Sofía y Haruto se conocen en una clase de idiomas y hablan de sus pasatiempos.',
  [
    ['ソフィア', 'はると さん の しゅみ は なん です か？'],
    ['はると', 'わたし の しゅみ は ギター を ひく こと です。 ソフィア さん は？'],
    ['ソフィア', 'わたし は え を かく の が すき です。 まんが も かきます。'],
    ['はると', 'いい です ね！'],
  ],
);

const NIKKI = reading(
  'ja.stim.a2-u3-nikki',
  'post',
  'Hiroshi cuenta sus pasatiempos en una red social.',
  [
    'わたし の しゅみ は はしる こと です。',
    'まいにち あさ こうえん を はしります。',
    'しゅうまつ は ときどき りょうり を つくります。',
    'でも うたう の は あまり すき じゃ ありません。',
  ],
  { from: 'ひろし' },
);

const TOMODACHI = dialogue(
  'ja.stim.a2-u3-tomodachi',
  'Yui y Diego son amigos y hablan de manera informal después de clase.',
  [
    ['ゆい', 'ディエゴ、 アニメ を 見る？'],
    ['ディエゴ', 'うん、 いつも 見る よ。 ゆい は？'],
    ['ゆい', 'わたし は ぜんぜん 見ない。 でも まんが は ときどき よむ よ。'],
    ['ディエゴ', 'じゃあ、 あした いっしょに ほんや に 行く？'],
    ['ゆい', 'うん、 行く！'],
  ],
);

export const JA_A2_U03: JaUnitDef = {
  names: ['はると', 'ソフィア', 'ゆい', 'ディエゴ', 'ひろし'],
  support: ['うん', 'ううん'],
  readings: {},
  unit: {
    position: 3,
    title: 'Mis pasatiempos',
    titleEn: 'しゅみは なんですか',
    description:
      'La forma de diccionario y la forma ない: しゅみ は 〜 こと です, 〜 の が すき です y el habla informal entre amigos. いつも, ときどき y ぜんぜん + negativo.',
    emoji: '🎸',
    objective:
      'Puedes contar cuáles son tus pasatiempos, decir qué te gusta hacer y con qué frecuencia, y entender una conversación informal entre amigos.',
    grammar: {
      title: 'Forma de diccionario y forma ない · こと · の が すき',
      explanation:
        'La forma de diccionario es la forma simple del verbo. Grupo 2 (ichidan): ます → る (見ます → 見る, 食べます → 食べる). Grupo 1 (godan): la sílaba antes de ます pasa de la fila i a la fila u (ひきます → ひく, よみます → よむ, うたいます → うたう, つくります → つくる). Grupo 3: します → する, 来ます → 来る. La forma ない es el negativo simple: grupo 2 ます → ない (見ない); grupo 1 fila i → fila a + ない (ひかない, よまない; ojo: い → わ, うたわない); します → しない, 来ます → 来ない. Con la forma de diccionario un verbo funciona como sustantivo: しゅみ は ギター を ひく こと です (mi pasatiempo es tocar la guitarra) y え を かく の が すき です (me gusta dibujar). Entre amigos se habla con estas formas: アニメ を 見る？ — ううん、 ぜんぜん 見ない. ぜんぜん (para nada) va siempre con negativo.',
      examples: [
        { target: 'しゅみ は ギター を ひく こと です。', base: 'Mi pasatiempo es tocar la guitarra.' },
        { target: 'わたし は え を かく の が すき です。', base: 'Me gusta dibujar.' },
        { target: 'アニメ は ぜんぜん 見ない。', base: 'No veo anime para nada.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U3). Revisar la conversación informal de Yui y Diego (tuteo sin さん, «行く？», «うん、 行く！»), «こうえん を はしります» (を de recorrido), «うたう の は あまり すき じゃ ありません», «え を かく» como «dibujar» y «まんが も かきます» (¿dibuja manga?). Traducciones de こと («cosa (abstracta), el hecho de») y ぜんぜん. Apoyo: うん, ううん. Sin revisión nativa.',
    },
    words: [
      w(
        'ja-shumi',
        'しゅみ',
        'shumi',
        'pasatiempo',
        'わたし の しゅみ は りょうり です。',
        'Mi pasatiempo es la cocina.',
        [],
        { acceptedTranslations: ['hobby', 'afición'] },
      ),
      w(
        'ja-koto',
        'こと',
        'koto',
        'cosa (abstracta), el hecho de',
        'しゅみ は 本 を よむ こと です。',
        'Mi pasatiempo es leer libros.',
        [],
      ),
      w(
        'ja-tsukurimasu',
        'つくります',
        'tsukurimasu',
        'hacer, preparar',
        'にちようび に りょうり を つくります。',
        'Los domingos preparo comida.',
        ['verb-godan'],
        { acceptedTranslations: ['preparar', 'hacer'] },
      ),
      w(
        'ja-utaimasu',
        'うたいます',
        'utaimasu',
        'cantar',
        'ともだち と うた を うたいます。',
        'Canto canciones con mis amigos.',
        ['verb-godan'],
        { emoji: '🎤' },
      ),
      w(
        'ja-odorimasu',
        'おどります',
        'odorimasu',
        'bailar',
        'パーティー で おどります。',
        'Bailo en las fiestas.',
        ['verb-godan'],
        { emoji: '💃' },
      ),
      w(
        'ja-hikimasu',
        'ひきます',
        'hikimasu',
        'tocar (un instrumento)',
        'まいにち ギター を ひきます。',
        'Toco la guitarra todos los días.',
        ['verb-godan'],
        { acceptedTranslations: ['tocar'] },
      ),
      w(
        'ja-gitaa',
        'ギター',
        'gitā',
        'guitarra',
        'あに は ギター が じょうず です。',
        'Mi hermano mayor toca muy bien la guitarra.',
        [],
        { emoji: '🎸' },
      ),
      w(
        'ja-piano',
        'ピアノ',
        'piano',
        'piano',
        'いもうと は ピアノ を ひく の が すき です。',
        'A mi hermana menor le gusta tocar el piano.',
        [],
        { emoji: '🎹' },
      ),
      w(
        'ja-e',
        'え',
        'e',
        'dibujo, pintura',
        'え を かく の が すき です。',
        'Me gusta dibujar.',
        [],
        { emoji: '🎨', acceptedTranslations: ['dibujo', 'pintura', 'cuadro'] },
      ),
      w(
        'ja-manga',
        'まんが',
        'manga',
        'manga, historieta',
        'でんしゃ で まんが を よみます。',
        'Leo manga en el tren.',
        [],
        { acceptedTranslations: ['manga', 'historieta', 'cómic'] },
      ),
      w(
        'ja-anime',
        'アニメ',
        'anime',
        'anime, dibujos animados',
        '日本 の アニメ を よく 見ます。',
        'Veo anime japonés a menudo.',
        [],
        { acceptedTranslations: ['anime', 'dibujos animados', 'caricaturas'] },
      ),
      w(
        'ja-hashirimasu',
        'はしります',
        'hashirimasu',
        'correr',
        'まいにち こうえん を はしります。',
        'Corro en el parque todos los días.',
        ['verb-godan'],
        { emoji: '🏃' },
      ),
      w(
        'ja-tokidoki',
        'ときどき',
        'tokidoki',
        'a veces',
        'ときどき えいが を 見ます。',
        'A veces veo películas.',
        [],
        { acceptedTranslations: ['de vez en cuando'] },
      ),
      w(
        'ja-itsumo',
        'いつも',
        'itsumo',
        'siempre',
        'あさ は いつも コーヒー を 飲みます。',
        'En la mañana siempre tomo café.',
        [],
      ),
      w(
        'ja-zenzen',
        'ぜんぜん',
        'zenzen',
        'nada, para nada (con negativo)',
        'わたし は ぜんぜん おどりません。',
        'No bailo para nada.',
        [],
        { acceptedTranslations: ['para nada', 'en absoluto'] },
      ),
      w(
        'ja-honya',
        'ほんや',
        "hon'ya",
        'librería',
        'ほんや で まんが を かいました。',
        'Compré un manga en la librería.',
        [],
        { emoji: '📚' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'しゅみ は なん です か',
        objective: 'Decir cuál es tu pasatiempo con la forma de diccionario + こと です.',
        intro: {
          explanation:
            'La forma de diccionario es la forma simple del verbo, la que aparece en el diccionario. En el grupo 1, la sílaba antes de ます pasa de la fila i a la fila u: ひきます → ひく, よみます → よむ. En el grupo 2, ます → る: 見ます → 見る. Para decir tu pasatiempo: しゅみ は + verbo en forma de diccionario + こと です. こと convierte la acción en «el hecho de»: ギター を ひく こと = tocar la guitarra.',
          examples: [
            { target: 'しゅみ は なん です か？', base: '¿Cuál es tu pasatiempo?' },
            {
              target: 'わたし の しゅみ は ギター を ひく こと です。',
              base: 'Mi pasatiempo es tocar la guitarra.',
            },
          ],
        },
        takeaways: [
          'Puedes formar la forma de diccionario: ひきます → ひく, 見ます → 見る.',
          'Puedes decir tu pasatiempo con しゅみ は 〜 こと です.',
        ],
        exercises: [
          ex.translationChoice(
            'しゅみ',
            'pasatiempo',
            ['canción', 'película', 'deporte'],
            ['ja-shumi'],
            { id: 'ja.ex.ar3bz0j1rfaxrx' },
          ),
          ex.matchPairs(
            [
              ['しゅみ', 'pasatiempo'],
              ['ギター', 'guitarra'],
              ['ピアノ', 'piano'],
              ['ひきます', 'tocar (un instrumento)'],
            ],
            ['ja-shumi', 'ja-gitaa', 'ja-piano', 'ja-hikimasu'],
            { id: 'ja.ex.p5m1fr6tzq8mxz' },
          ),
          ex.fillBlank(
            'わたし の しゅみ は ギター を ___ こと です。',
            'Mi pasatiempo es tocar la guitarra.',
            'ひく',
            ['ひきます', 'ひいて', 'ひかない'],
            ['ja-hikimasu', 'ja-gitaa', 'ja-koto'],
            {
              id: 'ja.ex.1bsn92eccqs3xi',
              explanation:
                'Antes de こと va la forma de diccionario. ひきます: き (fila i) pasa a く (fila u) → ひく.',
            },
          ),
          ex.fillBlank(
            'しゅみ は 本 を よむ ___ です。',
            'Mi pasatiempo es leer libros.',
            'こと',
            ['を', 'が', 'に'],
            ['ja-koto', 'ja-shumi'],
            {
              id: 'ja.ex.diqe39bhh06yrb',
              explanation: 'しゅみ は + verbo + こと です: こと convierte la acción en sustantivo.',
            },
          ),
          ex.fillBlank(
            'しゅみ は えいが を ___ こと です。',
            'Mi pasatiempo es ver películas.',
            '見る',
            ['見ます', '見て', '見ない'],
            ['ja-koto'],
            {
              id: 'ja.ex.p4r6wma61ch50m',
              explanation: '見ます es del grupo 2: ます → る → 見る.',
            },
          ),
          ex.listenChoice(
            'しゅみ は ピアノ を ひく こと です。',
            [
              'しゅみ は ギター を ひく こと です。',
              'しゅみ は ピアノ を ひきます。',
              'しゅみ は ピアノ です。',
            ],
            ['ja-piano', 'ja-hikimasu'],
            { id: 'ja.ex.lopxnrd3ht9l5a' },
          ),
          ex.orderWords(
            'わたし の しゅみ は ピアノ を ひく こと です',
            'Mi pasatiempo es tocar el piano.',
            ['ja-shumi', 'ja-piano', 'ja-koto'],
            { id: 'ja.ex.k2ohs0auwgwgmy' },
          ),
          ex.translateWrite(
            'Mi pasatiempo es tocar la guitarra.',
            'わたし の しゅみ は ギター を ひく こと です。',
            ['ja-shumi', 'ja-gitaa', 'ja-hikimasu'],
            { id: 'ja.ex.8t2w5xaj2mbn0q', acceptedAnswers: ['しゅみ は ギター を ひく こと です。'] },
          ),
          ex.shortAnswer(
            'しゅみ は なん です か？',
            '¿Cuál es tu pasatiempo? (Responde que es leer libros.)',
            '本 を よむ こと です。',
            ['しゅみ は 本 を よむ こと です。', 'わたし の しゅみ は 本 を よむ こと です。'],
            ['ja-shumi', 'ja-koto'],
            { id: 'ja.ex.h8h3gz1zoflzu8' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'うたう の が すき です',
        objective: 'Decir qué te gusta hacer y qué haces bien con の が すき / じょうず です.',
        intro: {
          explanation:
            'Para decir que te gusta hacer algo, pon el verbo en forma de diccionario + の が すき です: うたう の が すき です (me gusta cantar). Con じょうず: おどる の が じょうず です (baila bien). Más formas de diccionario: うたいます → うたう, おどります → おどる, つくります → つくる, かきます → かく. え を かく es dibujar.',
          examples: [
            { target: 'わたし は うたう の が すき です。', base: 'Me gusta cantar.' },
            { target: 'え を かく の が すき です。', base: 'Me gusta dibujar.' },
          ],
        },
        takeaways: [
          'Puedes decir qué te gusta hacer con 〜 の が すき です.',
          'Puedes decir que alguien hace algo bien con 〜 の が じょうず です.',
        ],
        exercises: [
          ex.translationChoice(
            'おどります',
            'bailar',
            ['cantar', 'correr', 'tocar (un instrumento)'],
            ['ja-odorimasu'],
            { id: 'ja.ex.9r7ao4ygyjnqak' },
          ),
          ex.matchPairs(
            [
              ['うたいます', 'cantar'],
              ['おどります', 'bailar'],
              ['え', 'dibujo, pintura'],
              ['つくります', 'hacer, preparar'],
            ],
            ['ja-utaimasu', 'ja-odorimasu', 'ja-e', 'ja-tsukurimasu'],
            { id: 'ja.ex.0nt7v9a8duatd2' },
          ),
          ex.fillBlank(
            'わたし は うたう ___ が すき です。',
            'Me gusta cantar.',
            'の',
            ['を', 'は', 'に'],
            ['ja-utaimasu'],
            {
              id: 'ja.ex.9ry5fyy4z9v4xv',
              explanation: 'Verbo en forma de diccionario + の が すき です = me gusta + verbo.',
            },
          ),
          ex.fillBlank(
            'いもうと は ___ の が じょうず です。',
            'Mi hermana menor baila bien.',
            'おどる',
            ['おどります', 'おどって', 'おどらない'],
            ['ja-odorimasu'],
            {
              id: 'ja.ex.817fqtna57nw2h',
              explanation: 'Antes de の va la forma de diccionario: おどります → おどる.',
            },
          ),
          ex.listenChoice(
            'え を かく の が すき です。',
            [
              'え を かく の が きらい です。',
              'え を 見る の が すき です。',
              'え を かく の が じょうず です。',
            ],
            ['ja-e'],
            { id: 'ja.ex.rby8b06qmviz6k' },
          ),
          question(
            'ja.ex.a1306uzuk1xqnw',
            SHUMI,
            '¿Cuál es el pasatiempo de Haruto?',
            'Tocar la guitarra.',
            ['Tocar el piano.', 'Dibujar.', 'Leer manga.'],
            ['ja-shumi', 'ja-gitaa', 'ja-hikimasu'],
            'Haruto dice «わたし の しゅみ は ギター を ひく こと です».',
          ),
          question(
            'ja.ex.dstz60t9tindzb',
            SHUMI,
            '¿Qué le gusta hacer a Sofía?',
            'Dibujar, también manga.',
            ['Cantar y bailar.', 'Tocar la guitarra.', 'Leer manga en el tren.'],
            ['ja-e', 'ja-manga'],
            'Sofía dice «え を かく の が すき です。 まんが も かきます».',
          ),
          ex.orderWords(
            'ちち は りょうり を つくる の が すき です',
            'A mi papá le gusta cocinar.',
            ['ja-tsukurimasu'],
            { id: 'ja.ex.unx90rxyg8btsf' },
          ),
          ex.translateWrite(
            'Me gusta cantar.',
            'うたう の が すき です。',
            ['ja-utaimasu'],
            { id: 'ja.ex.ne9yf5l1nyt1qt', acceptedAnswers: ['わたし は うたう の が すき です。'] },
          ),
          ex.shortAnswer(
            'なに を する の が すき です か？',
            '¿Qué te gusta hacer? (Responde que te gusta bailar.)',
            'おどる の が すき です。',
            ['わたし は おどる の が すき です。'],
            ['ja-odorimasu'],
            { id: 'ja.ex.nhaxkeb3jtwmmq' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'いつも、 ときどき',
        objective: 'Decir con qué frecuencia haces tus pasatiempos con いつも y ときどき.',
        intro: {
          explanation:
            'Para la frecuencia: いつも (siempre), よく (a menudo), ときどき (a veces). Van antes del verbo, normalmente cerca del principio: ときどき まんが を よみます. はしります (correr) parece del grupo 2, pero es del grupo 1: はしる, はしって. アニメ y まんが son palabras que el español tomó del japonés.',
          examples: [
            { target: 'ときどき アニメ を 見ます。', base: 'A veces veo anime.' },
            { target: 'まいにち あさ こうえん を はしります。', base: 'Corro en el parque todas las mañanas.' },
          ],
        },
        takeaways: [
          'Puedes decir con qué frecuencia haces algo: いつも, よく, ときどき.',
          'Puedes usar はしります, del grupo 1: はしる, はしって.',
        ],
        exercises: [
          ex.translationChoice(
            'いつも',
            'siempre',
            ['a veces', 'despacio', 'todos los días'],
            ['ja-itsumo'],
            { id: 'ja.ex.x0y15cxzb1hiv0' },
          ),
          ex.matchPairs(
            [
              ['ときどき', 'a veces'],
              ['いつも', 'siempre'],
              ['アニメ', 'anime, dibujos animados'],
              ['まんが', 'manga, historieta'],
            ],
            ['ja-tokidoki', 'ja-itsumo', 'ja-anime', 'ja-manga'],
            { id: 'ja.ex.veip7ubgl98noz' },
          ),
          ex.fillBlank(
            'しゅみ は ___ こと です。',
            'Mi pasatiempo es correr.',
            'はしる',
            ['はしります', 'はしって', 'はしらない'],
            ['ja-hashirimasu'],
            {
              id: 'ja.ex.fk7vvfl3nl1jn6',
              explanation: 'はしります es del grupo 1: り (fila i) pasa a る → はしる.',
            },
          ),
          ex.fillBlank(
            'でんしゃ で ___ まんが を よみます。',
            'En el tren siempre leo manga.',
            'いつも',
            ['ゆっくり', 'ちょっと', 'あまり'],
            ['ja-itsumo', 'ja-manga'],
            {
              id: 'ja.ex.e73p4dd2zkyzfh',
              skill: 'vocabulary',
              explanation: 'いつも = siempre. あまり va con negativo (あまり よみません).',
            },
          ),
          ex.listenChoice(
            'ときどき アニメ を 見ます。',
            [
              'いつも アニメ を 見ます。',
              'ときどき まんが を よみます。',
              'ときどき アニメ を 見ません。',
            ],
            ['ja-tokidoki', 'ja-anime'],
            { id: 'ja.ex.sxdg500f2eueu1' },
          ),
          question(
            'ja.ex.x2ade9wz7qwngz',
            NIKKI,
            '¿Qué hace Hiroshi todas las mañanas?',
            'Corre en el parque.',
            ['Cocina para su familia.', 'Canta en el parque.', 'Lee el periódico.'],
            ['ja-hashirimasu'],
            'Hiroshi escribe «まいにち あさ こうえん を はしります».',
          ),
          question(
            'ja.ex.wy1nog2hbs7667',
            NIKKI,
            '¿Qué no le gusta mucho a Hiroshi?',
            'Cantar.',
            ['Correr.', 'Cocinar.', 'Ir al parque.'],
            ['ja-utaimasu', 'ja-tokidoki'],
            'Dice «うたう の は あまり すき じゃ ありません»; cocinar lo hace ときどき (a veces).',
          ),
          ex.orderWords(
            'まいにち あさ こうえん を はしります',
            'Corro en el parque todas las mañanas.',
            ['ja-hashirimasu'],
            { id: 'ja.ex.jdp6odgeipx61n' },
          ),
          ex.translateWrite(
            'A veces leo manga.',
            'ときどき まんが を よみます。',
            ['ja-tokidoki', 'ja-manga'],
            { id: 'ja.ex.xkayw7twxnfx2z', acceptedAnswers: ['わたし は ときどき まんが を よみます。'] },
          ),
          ex.shortAnswer(
            'よく アニメ を 見ます か？',
            '¿Ves anime a menudo? (Responde que a veces.)',
            'ときどき 見ます。',
            ['はい、 ときどき 見ます。', 'ときどき アニメ を 見ます。'],
            ['ja-tokidoki', 'ja-anime'],
            { id: 'ja.ex.9pe3rhf3k2kej6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'ぜんぜん 見ない',
        objective: 'Formar la forma ない y hablar de manera informal con amigos.',
        intro: {
          explanation:
            'La forma ない es el negativo simple. Grupo 2: ます → ない (見ます → 見ない). Grupo 1: la sílaba de la fila i pasa a la fila a + ない (よみます → よまない, はしります → はしらない); si es い, pasa a わ: うたいます → うたわない. Irregulares: します → しない, 来ます → 来ない. Entre amigos se habla con la forma de diccionario y la ない: アニメ を 見る？ — うん (sí) / ううん (no). ぜんぜん (para nada) va siempre con un verbo negativo.',
          examples: [
            { target: 'アニメ を 見る？', base: '¿Ves anime?' },
            { target: 'ううん、 ぜんぜん 見ない。', base: 'No, no veo para nada.' },
          ],
        },
        takeaways: [
          'Puedes formar el negativo simple: 見ない, よまない, うたわない, しない.',
          'Puedes decir «para nada» con ぜんぜん + negativo.',
        ],
        exercises: [
          ex.translationChoice(
            'ぜんぜん',
            'nada, para nada (con negativo)',
            ['siempre', 'a veces', 'muy'],
            ['ja-zenzen'],
            { id: 'ja.ex.sef2teh5h54o3y' },
          ),
          ex.fillBlank(
            'ゆい は アニメ を ぜんぜん ___。',
            'Yui no ve anime para nada.',
            '見ない',
            ['見る', '見ます', '見て'],
            ['ja-zenzen', 'ja-anime'],
            {
              id: 'ja.ex.90xyqr8qkrh0m3',
              explanation: 'ぜんぜん va con negativo. 見ます es del grupo 2: ます → ない → 見ない.',
            },
          ),
          ex.fillBlank(
            'わたし は ぜんぜん ___。',
            'Yo no canto para nada.',
            'うたわない',
            ['うたう', 'うたって', 'うたいたい'],
            ['ja-zenzen', 'ja-utaimasu'],
            {
              id: 'ja.ex.b2yokx0favwywy',
              explanation: 'En el grupo 1, い pasa a わ antes de ない: うたいます → うたわない.',
            },
          ),
          ex.matchPairs(
            [
              ['見ない', 'no ver'],
              ['しない', 'no hacer'],
              ['かかない', 'no escribir'],
              ['うたわない', 'no cantar'],
            ],
            ['ja-mimasu', 'ja-shimasu', 'ja-kakimasu', 'ja-utaimasu'],
            { id: 'ja.ex.bodyd8ryncr45x' },
          ),
          ex.listenChoice(
            'うん、 いつも 見る よ。',
            ['ううん、 ぜんぜん 見ない。', 'うん、 ときどき 見る よ。', 'うん、 いつも 見ます よ。'],
            ['ja-itsumo'],
            { id: 'ja.ex.wb82tai5ot03iy' },
          ),
          question(
            'ja.ex.8pnqqlgfasw9xd',
            TOMODACHI,
            '¿Con qué frecuencia ve anime Yui?',
            'Nunca, no lo ve para nada.',
            ['Siempre.', 'A veces.', 'Todos los días con Diego.'],
            ['ja-zenzen', 'ja-anime'],
            'Yui dice «わたし は ぜんぜん 見ない»; Diego es el que lo ve siempre (いつも).',
          ),
          question(
            'ja.ex.lakfeik3ywfppd',
            TOMODACHI,
            '¿Qué van a hacer mañana?',
            'Ir juntos a una librería.',
            ['Ver anime en casa.', 'Leer manga en el tren.', 'Ir al parque a correr.'],
            ['ja-honya'],
            'Diego pregunta «あした いっしょに ほんや に 行く？» y Yui dice «うん、 行く！».',
          ),
          ex.orderWords(
            'わたし は まんが を ぜんぜん よまない',
            'No leo manga para nada.',
            ['ja-zenzen', 'ja-manga'],
            { id: 'ja.ex.yfwdr37soqfdt9' },
          ),
          ex.translateWrite(
            'No bailo para nada.',
            'ぜんぜん おどらない。',
            ['ja-zenzen', 'ja-odorimasu'],
            {
              id: 'ja.ex.rm61f8g2gfwb6s',
              acceptedAnswers: [
                'わたし は ぜんぜん おどらない。',
                'ぜんぜん おどりません。',
                'わたし は ぜんぜん おどりません。',
              ],
            },
          ),
          ex.shortAnswer(
            'アニメ を 見る？',
            '¿Ves anime? (Responde en forma informal que no lo ves para nada.)',
            'ううん、 ぜんぜん 見ない。',
            ['ぜんぜん 見ない。', 'ううん、 見ない。'],
            ['ja-zenzen', 'ja-anime'],
            { id: 'ja.ex.n735bewg0kmt49' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'ほんや で まんが を かう',
        objective: 'Combinar la forma de diccionario, こと, の が すき y la frecuencia para hablar de ti.',
        intro: {
          explanation:
            'Repaso: la forma de diccionario va antes de こと (しゅみ は はしる こと です) y antes de の (かう の が すき です). Con いつも, ときどき y ぜんぜん dices la frecuencia. かいます (comprar) tiene い antes de ます: かう, かわない. ほんや es la librería (la tienda de libros; la biblioteca es としょかん).',
          examples: [
            {
              target: 'ほんや で まんが を かう の が すき です。',
              base: 'Me gusta comprar manga en la librería.',
            },
            { target: 'しゅみ は はしる こと です。', base: 'Mi pasatiempo es correr.' },
          ],
        },
        takeaways: [
          'Puedes contar tus pasatiempos y gustos con こと y の が すき.',
          'Puedes distinguir ほんや (librería) de としょかん (biblioteca).',
        ],
        exercises: [
          ex.translationChoice(
            'ほんや',
            'librería',
            ['biblioteca', 'museo de arte', 'tienda de conveniencia'],
            ['ja-honya'],
            { id: 'ja.ex.zngspgwv9ju0g1' },
          ),
          ex.imageChoice('🎸', 'ギター', ['ピアノ', 'アニメ', 'まんが'], ['ja-gitaa'], {
            id: 'ja.ex.wipgvc81dfbn8n',
          }),
          ex.fillBlank(
            'ほんや で まんが を ___ の が すき です。',
            'Me gusta comprar manga en la librería.',
            'かう',
            ['かいます', 'かって', 'かわない'],
            ['ja-honya', 'ja-manga'],
            {
              id: 'ja.ex.xmem42wehd6syc',
              explanation: 'Antes de の va la forma de diccionario: かいます → かう.',
            },
          ),
          ex.fillBlank(
            'あね は いつも おいしい りょうり を ___。',
            'Mi hermana mayor siempre prepara comida rica.',
            'つくります',
            ['つくって', 'つくる こと', 'つくりたい'],
            ['ja-tsukurimasu', 'ja-itsumo'],
            {
              id: 'ja.ex.2sw83ykr7u7lme',
              explanation: 'Al final de una frase cortés va la forma ます: つくります.',
            },
          ),
          ex.listenChoice(
            'ピアノ を ひく の が じょうず です ね。',
            [
              'ピアノ を ひく の が すき です ね。',
              'ギター を ひく の が じょうず です ね。',
              'ピアノ を ひく こと です ね。',
            ],
            ['ja-piano', 'ja-hikimasu'],
            { id: 'ja.ex.jlx50n0ugmxej5' },
          ),
          ex.matchPairs(
            [
              ['はしる', 'correr'],
              ['おどる', 'bailar'],
              ['うたう', 'cantar'],
              ['つくる', 'hacer, preparar'],
            ],
            ['ja-hashirimasu', 'ja-odorimasu', 'ja-utaimasu', 'ja-tsukurimasu'],
            { id: 'ja.ex.d57pl8xl1d0jwj' },
          ),
          ex.orderWords(
            'わたし は ときどき ほんや で まんが を かいます',
            'A veces compro manga en la librería.',
            ['ja-honya', 'ja-tokidoki'],
            { id: 'ja.ex.ygqiqzkqt9p6bo' },
          ),
          ex.translateWrite(
            'Mi pasatiempo es dibujar.',
            'わたし の しゅみ は え を かく こと です。',
            ['ja-shumi', 'ja-e', 'ja-koto'],
            { id: 'ja.ex.f5rnk82zae89b0', acceptedAnswers: ['しゅみ は え を かく こと です。'] },
          ),
          ex.shortAnswer(
            'しゅうまつ は なに を する の が すき です か？',
            '¿Qué te gusta hacer los fines de semana? (Responde que te gusta correr en el parque.)',
            'こうえん を はしる の が すき です。',
            [
              'こうえん で はしる の が すき です。',
              'しゅうまつ は こうえん を はしる の が すき です。',
              'はしる の が すき です。',
            ],
            ['ja-hashirimasu'],
            { id: 'ja.ex.07oy48nqqm39pv' },
          ),
        ],
      },
    ],
  },
};
