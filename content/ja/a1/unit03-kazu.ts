import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U3 «Números y edad» (docs/JA_A1_A2.md): del 0 al 10 en kanji, las decenas como
 * «dos-diez» (二十), cien y mil con sus cambios de sonido (三百 さんびゃく, 六百 ろっぴゃく, 八百 はっぴゃく),
 * y la edad con 〜さい (cifra + さい: 8さい, 10さい) y sus lecturas (いっさい, はっさい, じゅっさい).
 * Preguntar la edad: なんさい です か y, con cortesía, おいくつ です か. Cultura: 四 se dice よん y 九,
 * きゅう (し y く se evitan porque suenan como «muerte» y «sufrimiento»); los 20 años son はたち, la
 * mayoría de edad.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const KOUEN = dialogue(
  'ja.stim.a1-u3-kouen',
  'En el parque, el señor Yamada conversa con un niño.',
  [
    ['山田', 'こんにちは。おなまえ は？'],
    ['けんた', 'けんた です。'],
    ['山田', 'けんた さん は なんさい です か。'],
    ['けんた', '8さい です。'],
    ['山田', 'そう です か。'],
  ],
  JA_A1_RATE,
);

const SOFIA = reading(
  'ja.stim.a1-u3-sofia',
  'post',
  'Sofía se presenta en el grupo de su clase de japonés.',
  [
    'はじめまして。',
    'わたし は ソフィア です。',
    'コロンビア から です。',
    '22さい です。',
    '学生 です。',
    '先生 は 鈴木 さん です。',
    '鈴木 さん は 日本人 です。',
  ],
  { from: 'ソフィア' },
);

export const JA_A1_U03: JaUnitDef = {
  names: [],
  support: [
    '十一',
    '十五',
    '二十',
    '三十',
    '四十',
    '五十',
    '九十',
    '三百',
    '六百',
    '八百',
    'はたち',
  ],
  readings: {
    十一: 'jūichi',
    十五: 'jūgo',
    二十: 'nijū',
    三十: 'sanjū',
    四十: 'yonjū',
    五十: 'gojū',
    九十: 'kyūjū',
    三百: 'sanbyaku',
    六百: 'roppyaku',
    八百: 'happyaku',
    '1さい': 'issai',
    '2さい': 'nisai',
    '3さい': 'sansai',
    '4さい': 'yonsai',
    '7さい': 'nanasai',
    '8さい': 'hassai',
    '10さい': 'jussai',
    '11さい': 'jūissai',
    '18さい': 'jūhassai',
    '22さい': 'nijūnisai',
    '25さい': 'nijūgosai',
    '30さい': 'sanjussai',
    '33さい': 'sanjūsansai',
    '50さい': 'gojussai',
  },
  unit: {
    position: 3,
    title: 'Números y edad',
    titleEn: 'なんさい？',
    description:
      'Del 0 al 1000: 一, 十, 二十, 百, 千 y los cambios de sonido. La edad con 〜さい: いっさい, はっさい, じゅっさい.',
    emoji: '🔢',
    objective:
      'Puedes contar del 0 al 10, decir decenas, cientos y mil, y decir y preguntar la edad.',
    grammar: {
      title: 'Números · 〜さい · なんさい / おいくつ',
      explanation:
        'Los números japoneses se arman como una suma: 十一 (jūichi) es «diez-uno» = 11; 二十 (nijū), «dos-diez» = 20; 三百 (sanbyaku), «tres-cien» = 300. Algunos cambian de sonido: 三百 sanbyaku, 六百 roppyaku, 八百 happyaku. Para la edad se escribe la cifra + さい: 8さい. Ojo con las lecturas: 1さい issai, 8さい hassai, 10さい jussai. Se pregunta なんさい です か o, con más respeto, おいくつ です か. Los 20 años tienen un nombre propio: はたち.',
      examples: [
        { target: 'なんさい です か。— 8さい です。', base: '¿Cuántos años tienes? —Tengo 8.' },
        { target: '田中 さん は 50さい です。', base: 'El señor Tanaka tiene 50 años.' },
        { target: 'おいくつ です か。', base: '¿Qué edad tiene usted?' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U3). Sin revisión nativa: revisar «けんた さん» (con un niño se usaría くん o ちゃん, que todavía no se enseñan), las lecturas de las edades en readings (じゅっさい / じっさい, はっさい) y si conviene mostrar las edades en cifras (8さい) y los números sueltos en kanji (二十, 三百).',
    },
    words: [
      w('ja-num-ichi', '一', 'ichi', 'uno', '一、二、三。', 'Uno, dos, tres.', ['number'], {
        emoji: '1️⃣',
        acceptedTexts: ['いち'],
      }),
      w('ja-num-ni', '二', 'ni', 'dos', '二、四、六、八。', 'Dos, cuatro, seis, ocho.', ['number'], {
        emoji: '2️⃣',
        acceptedTexts: ['に'],
      }),
      w('ja-num-san', '三', 'san', 'tres', '三、二、一、ゼロ！', '¡Tres, dos, uno, cero!', ['number'], {
        emoji: '3️⃣',
        acceptedTexts: ['さん'],
      }),
      w('ja-num-yon', '四', 'yon', 'cuatro', '三、四、五。', 'Tres, cuatro, cinco.', ['number'], {
        emoji: '4️⃣',
        acceptedTexts: ['よん'],
      }),
      w('ja-num-go', '五', 'go', 'cinco', '五、十、十五。', 'Cinco, diez, quince.', ['number'], {
        emoji: '5️⃣',
        acceptedTexts: ['ご'],
      }),
      w('ja-num-roku', '六', 'roku', 'seis', '五、六、七。', 'Cinco, seis, siete.', ['number'], {
        emoji: '6️⃣',
        acceptedTexts: ['ろく'],
      }),
      w('ja-num-nana', '七', 'nana', 'siete', '六、七、八。', 'Seis, siete, ocho.', ['number'], {
        emoji: '7️⃣',
        acceptedTexts: ['なな'],
      }),
      w('ja-num-hachi', '八', 'hachi', 'ocho', '八、九、十。', 'Ocho, nueve, diez.', ['number'], {
        emoji: '8️⃣',
        acceptedTexts: ['はち'],
      }),
      w('ja-num-kyuu', '九', 'kyū', 'nueve', '七、八、九。', 'Siete, ocho, nueve.', ['number'], {
        emoji: '9️⃣',
        acceptedTexts: ['きゅう'],
      }),
      w('ja-num-juu', '十', 'jū', 'diez', '十、二十、三十。', 'Diez, veinte, treinta.', ['number'], {
        emoji: '🔟',
        acceptedTexts: ['じゅう'],
      }),
      w('ja-num-hyaku', '百', 'hyaku', 'cien', '百、三百、六百。', 'Cien, trescientos, seiscientos.', ['number'], {
        emoji: '💯',
        acceptedTexts: ['ひゃく'],
      }),
      w('ja-num-sen', '千', 'sen', 'mil', '十、百、千。', 'Diez, cien, mil.', ['number'], {
        acceptedTexts: ['せん'],
      }),
      w('ja-num-zero', 'ゼロ', 'zero', 'cero', 'ゼロ、一、二。', 'Cero, uno, dos.', ['number'], {
        emoji: '0️⃣',
      }),
      w(
        'ja-nansai',
        'なんさい',
        'nansai',
        '¿cuántos años?',
        'ゆい さん は なんさい です か。',
        '¿Cuántos años tiene Yui?',
        [],
      ),
      w('ja-sai', 'さい', 'sai', 'años (de edad)', 'わたし は 25さい です。', 'Tengo 25 años.', ['counter']),
      w(
        'ja-oikutsu',
        'おいくつ',
        'oikutsu',
        '¿qué edad? (cortés)',
        '田中 さん は おいくつ です か。',
        '¿Qué edad tiene el señor Tanaka?',
        [],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'ゼロ, 一, 二, 三: del 0 al 5',
        objective: 'Contar del 0 al 5.',
        intro: {
          explanation:
            'Los números del 1 al 5: 一 (ichi), 二 (ni), 三 (san), 四 (yon), 五 (go). El cero es ゼロ (zero), en katakana porque viene del inglés. Los números se escriben en kanji, unos caracteres chinos muy simples: 一 es una raya, 二 dos rayas, 三 tres. El 4 también se puede leer し (shi), pero suena como «muerte» y en la vida diaria se prefiere よん.',
          examples: [
            { target: '一、二、三。', base: 'Uno, dos, tres.' },
            { target: '三、二、一、ゼロ！', base: '¡Tres, dos, uno, cero!' },
          ],
        },
        takeaways: [
          'Puedes contar del 0 al 5 en japonés.',
          'Puedes reconocer los kanji 一, 二, 三, 四 y 五.',
        ],
        exercises: [
          ex.translationChoice('一', 'uno', ['dos', 'tres', 'cinco'], ['ja-num-ichi'], {
            id: 'ja.ex.okwbtr7jhxvyvg',
          }),
          ex.translationChoice('四', 'cuatro', ['cinco', 'tres', 'dos'], ['ja-num-yon'], {
            id: 'ja.ex.mnyrgbzapgfl5q',
            explanation: '四 se lee よん; し también existe, pero se evita porque suena como «muerte».',
          }),
          ex.matchPairs(
            [
              ['一', 'uno'],
              ['二', 'dos'],
              ['三', 'tres'],
              ['五', 'cinco'],
            ],
            ['ja-num-ichi', 'ja-num-ni', 'ja-num-san', 'ja-num-go'],
            { id: 'ja.ex.nlrkryhi902bfm' },
          ),
          ex.listenChoice(
            'ゼロ、一、二、三。',
            ['ゼロ、一、二、四。', '一、二、三、五。'],
            ['ja-num-zero', 'ja-num-ichi', 'ja-num-ni', 'ja-num-san'],
            { id: 'ja.ex.w0wi5nxlbwqvr7' },
          ),
          ex.fillBlank(
            '一、二、___、四、五。',
            'Uno, dos, tres, cuatro, cinco.',
            '三',
            ['五', 'ゼロ'],
            ['ja-num-san'],
            { id: 'ja.ex.ovuo895ddlcg38', skill: 'vocabulary' },
          ),
          ex.imageChoice('5️⃣', '五', ['三', '四'], ['ja-num-go'], { id: 'ja.ex.ijcyd1ejnyk4tb' }),
          ex.translationChoice('ゼロ', 'cero', ['uno', 'cinco', 'dos'], ['ja-num-zero'], {
            id: 'ja.ex.1yqv0sgoco9pis',
          }),
          ex.translateWrite('dos', '二', ['ja-num-ni'], { id: 'ja.ex.uuaq4aeg2a4lv6' }),
          ex.translateWrite('cuatro', '四', ['ja-num-yon'], {
            id: 'ja.ex.7eir9kzcr948vn',
            acceptedAnswers: ['し'],
          }),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '六, 七, 八, 九, 十: del 6 al 10',
        objective: 'Contar del 6 al 10.',
        intro: {
          explanation:
            'Del 6 al 10: 六 (roku), 七 (nana), 八 (hachi), 九 (kyū), 十 (jū). El 7 también se lee しち (shichi), pero nana se entiende mejor. El 9 también puede ser く (ku), que suena como «sufrimiento», así que se dice きゅう. Las rayitas de kyū y jū marcan una vocal larga: «kyuu», «juu».',
          examples: [
            { target: '六、七、八、九、十。', base: 'Seis, siete, ocho, nueve, diez.' },
            { target: '十、九、八。', base: 'Diez, nueve, ocho.' },
          ],
        },
        takeaways: [
          'Puedes contar del 6 al 10.',
          'Sabes que 七 se dice nana y 九, kyū.',
        ],
        exercises: [
          ex.translationChoice('六', 'seis', ['siete', 'ocho', 'nueve'], ['ja-num-roku'], {
            id: 'ja.ex.4np6vt0z830zcb',
          }),
          ex.translationChoice('九', 'nueve', ['diez', 'seis', 'siete'], ['ja-num-kyuu'], {
            id: 'ja.ex.norphqa5xkaohw',
            explanation: '九 se lee きゅう; く también existe, pero se evita.',
          }),
          ex.matchPairs(
            [
              ['六', 'seis'],
              ['七', 'siete'],
              ['八', 'ocho'],
              ['十', 'diez'],
            ],
            ['ja-num-roku', 'ja-num-nana', 'ja-num-hachi', 'ja-num-juu'],
            { id: 'ja.ex.9hi6hkx85p4smv' },
          ),
          ex.listenChoice(
            '六、七、八、九、十。',
            ['六、七、八、九、五。', '十、九、八、七、六。'],
            ['ja-num-roku', 'ja-num-nana', 'ja-num-hachi', 'ja-num-kyuu', 'ja-num-juu'],
            { id: 'ja.ex.yarviaw8tgn35q' },
          ),
          ex.fillBlank(
            '七、八、___、十。',
            'Siete, ocho, nueve, diez.',
            '九',
            ['六', '四'],
            ['ja-num-kyuu'],
            { id: 'ja.ex.w0m58btcbujkfe', skill: 'vocabulary' },
          ),
          ex.imageChoice('🔟', '十', ['九', '七'], ['ja-num-juu'], { id: 'ja.ex.5d4u7hgugi73nf' }),
          ex.listenChoice('八、七、六。', ['八、九、六。', '七、八、六。'], ['ja-num-hachi', 'ja-num-nana'], {
            id: 'ja.ex.1rr1mexxhbejii',
          }),
          ex.translateWrite('ocho', '八', ['ja-num-hachi'], { id: 'ja.ex.f0opo4v8wiiiec' }),
          ex.translateWrite('siete', '七', ['ja-num-nana'], {
            id: 'ja.ex.q29viq21r7embn',
            acceptedAnswers: ['しち'],
          }),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '二十, 百, 千: números grandes',
        objective: 'Decir decenas, cientos y mil.',
        intro: {
          explanation:
            'Los números grandes se arman como una suma de bloques. 十一 = diez + uno = 11; 十五 = 15. 二十 = dos-diez = 20; 五十 = 50. 百 (hyaku) es cien: 三百 = 300. 千 (sen) es mil. Atención a los cambios de sonido: 三百 sanbyaku, 六百 roppyaku, 八百 happyaku. No se dice «un cien» ni «un mil»: 百 y 千 solos.',
          examples: [
            { target: '十、二十、三十。', base: 'Diez, veinte, treinta.' },
            { target: '百、三百、六百。', base: 'Cien, trescientos, seiscientos.' },
          ],
        },
        takeaways: [
          'Puedes armar números con decenas y cientos.',
          'Sabes que 三百, 六百 y 八百 cambian de sonido.',
        ],
        exercises: [
          ex.translationChoice('百', 'cien', ['mil', 'diez', 'ocho'], ['ja-num-hyaku'], {
            id: 'ja.ex.vmpss5515sjzhe',
          }),
          ex.translationChoice('千', 'mil', ['cien', 'diez', 'siete'], ['ja-num-sen'], {
            id: 'ja.ex.0wrt759d3h9ucy',
          }),
          ex.matchPairs(
            [
              ['十一', 'once'],
              ['二十', 'veinte'],
              ['五十', 'cincuenta'],
              ['百', 'cien'],
            ],
            ['ja-num-juu', 'ja-num-hyaku'],
            { id: 'ja.ex.683sjoy0gxyx06' },
          ),
          ex.listenChoice('三百。', ['三十。', '八百。'], ['ja-num-hyaku', 'ja-num-san'], {
            id: 'ja.ex.l4mkwa3x45vq2v',
          }),
          ex.fillBlank(
            '十、二十、___、四十、五十。',
            'Diez, veinte, treinta, cuarenta, cincuenta.',
            '三十',
            ['九十', '六百'],
            ['ja-num-juu', 'ja-num-san'],
            { id: 'ja.ex.0qap6p42i4r3u7', skill: 'vocabulary' },
          ),
          ex.translationChoice(
            '六百',
            'seiscientos',
            ['sesenta', 'seis mil', 'dieciséis'],
            ['ja-num-hyaku', 'ja-num-roku'],
            {
              id: 'ja.ex.yih51n60xj4111',
              explanation: 'ろっぴゃく: ろく + ひゃく cambia de sonido, como さんびゃく (300) y はっぴゃく (800).',
            },
          ),
          ex.translationChoice(
            '九十',
            'noventa',
            ['diecinueve', 'novecientos', 'nueve'],
            ['ja-num-kyuu', 'ja-num-juu'],
            { id: 'ja.ex.i2gu7ggltwhc37', explanation: '九十 = nueve-diez = 90. Diecinueve sería 十九.' },
          ),
          ex.translateWrite('quince', '十五', ['ja-num-juu', 'ja-num-go'], { id: 'ja.ex.2hat2q2zu2wilh' }),
          ex.translateWrite('mil', '千', ['ja-num-sen'], { id: 'ja.ex.pxnfn4naslyn5i' }),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'なんさい です か',
        objective: 'Decir y preguntar la edad.',
        intro: {
          explanation:
            'La edad se dice con la cifra + さい: 8さい です («tengo 8 años»). Algunas cambian de sonido: 1さい issai, 8さい hassai, 10さい jussai. Para preguntar: なんさい です か («¿cuántos años tienes?»). Con un adulto o alguien mayor es más amable おいくつ です か («¿qué edad tiene?»). Los 20 años tienen un nombre propio: はたち.',
          examples: [
            { target: 'なんさい です か。— 10さい です。', base: '¿Cuántos años tienes? —Tengo 10.' },
            { target: 'おいくつ です か。— 25さい です。', base: '¿Qué edad tiene? —Tengo 25.' },
          ],
        },
        takeaways: [
          'Puedes decir tu edad con la cifra + さい.',
          'Puedes preguntar la edad con なんさい o おいくつ.',
        ],
        exercises: [
          ex.translationChoice(
            'なんさい',
            '¿cuántos años?',
            ['¿de dónde?', 'mil', 'cien'],
            ['ja-nansai'],
            { id: 'ja.ex.efeh6meiq94b2y' },
          ),
          ex.translationChoice('おいくつ', '¿qué edad? (cortés)', ['¿dónde?', '¿qué?', 'mil'], ['ja-oikutsu'], {
            id: 'ja.ex.dlruc9x56rkl9d',
            explanation: 'おいくつ es la forma amable de preguntar la edad a un adulto.',
          }),
          ex.listenChoice(
            'けんた さん は 8さい です。',
            ['けんた さん は 4さい です。', 'けんた さん は 18さい です。'],
            ['ja-sai', 'ja-num-hachi'],
            { id: 'ja.ex.9a8e8zbcvd6shr' },
          ),
          ex.fillBlank(
            'ゆい さん は ___ です か。',
            '¿Cuántos años tiene Yui?',
            'なんさい',
            ['なん', 'どこ'],
            ['ja-nansai'],
            { id: 'ja.ex.unzwpu0f7dba3j', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'わたし は ___ です。',
            'Tengo diez años.',
            '10さい',
            ['1さい', '3さい'],
            ['ja-sai'],
            {
              id: 'ja.ex.1tkupilans66mn',
              skill: 'vocabulary',
              explanation: '10さい se lee じゅっさい; 1さい, いっさい; 8さい, はっさい.',
            },
          ),
          question(
            'ja.ex.af30sf8lxlpgzp',
            KOUEN,
            '¿Cuántos años tiene Kenta?',
            'Ocho.',
            ['Cuatro.', 'Dieciocho.', 'Diez.'],
            ['ja-sai', 'ja-num-hachi'],
            'Kenta responde «8さい です» (はっさい).',
          ),
          question(
            'ja.ex.4gwgmi0ky5yrtb',
            KOUEN,
            '¿Qué le pregunta primero el señor Yamada?',
            'Su nombre.',
            ['Su edad.', 'De dónde es.', 'Si es estudiante.'],
            ['ja-nansai'],
            'Primero pregunta «おなまえ は？» y después «なんさい です か».',
          ),
          ex.orderWords('さくら さん は 7さい です', 'Sakura tiene 7 años.', ['ja-sai'], {
            id: 'ja.ex.nzv8ha23wlj2mn',
          }),
          ex.translateWrite('Tengo 30 años.', '30さい です。', ['ja-sai'], {
            id: 'ja.ex.6v8m02msk6ceh6',
            acceptedAnswers: ['わたし は 30さい です。'],
          }),
          ex.shortAnswer(
            'おいくつ です か。',
            '¿Qué edad tiene usted? (Responde que tienes 25 años.)',
            '25さい です。',
            ['わたし は 25さい です。'],
            ['ja-oikutsu', 'ja-sai'],
            { id: 'ja.ex.48s78i6fmsedn8' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Números y edades',
        objective: 'Entender edades y números en una presentación.',
        intro: {
          explanation:
            'En una presentación se puede agregar la edad después del nombre y del país: 22さい です. Fíjate en la diferencia entre 8さい (hassai) y 18さい (jūhassai): el 10 de adelante se dice jū. Los 20 años son はたち, una edad especial en Japón: es la mayoría de edad y se celebra en enero.',
          examples: [
            { target: 'ソフィア さん は 18さい です。', base: 'Sofía tiene 18 años.' },
            { target: 'カルロス さん は はたち です。', base: 'Carlos tiene 20 años.' },
          ],
        },
        takeaways: [
          'Puedes entender la edad de alguien en una presentación.',
          'Puedes decir que alguien tiene 20 años con はたち.',
        ],
        exercises: [
          question(
            'ja.ex.jas5h78twr2wn6',
            SOFIA,
            '¿Cuántos años tiene Sofía?',
            'Veintidós.',
            ['Doce.', 'Veinte.', 'Dos.'],
            ['ja-sai'],
            'Escribe «22さい です» (にじゅうにさい).',
          ),
          question(
            'ja.ex.uj9pzj1dmi4f0n',
            SOFIA,
            '¿Quién es la señora Suzuki?',
            'La profesora de la clase.',
            ['Una estudiante de Colombia.', 'Una amiga de 22 años.', 'No lo dice.'],
            ['ja-sai'],
            'Sofía escribe «先生 は 鈴木 さん です».',
          ),
          ex.listenChoice('おいくつ です か。', ['なんさい です か。', 'どこ から です か。'], ['ja-oikutsu'], {
            id: 'ja.ex.tzwnvydefxn45m',
          }),
          ex.matchPairs(
            [
              ['なんさい', '¿cuántos años?'],
              ['おいくつ', '¿qué edad? (cortés)'],
              ['さい', 'años (de edad)'],
              ['ゼロ', 'cero'],
            ],
            ['ja-nansai', 'ja-oikutsu', 'ja-sai', 'ja-num-zero'],
            { id: 'ja.ex.cbg46p6wmo9pvc' },
          ),
          ex.fillBlank(
            'カルロス さん は ___ です。',
            'Carlos tiene 20 años.',
            'はたち',
            ['二十', '2さい'],
            ['ja-sai'],
            {
              id: 'ja.ex.eo3g96x3siq0uw',
              skill: 'vocabulary',
              explanation: 'Para la edad de 20 años se dice はたち. 二十 solo es el número.',
            },
          ),
          ex.listenChoice(
            'ソフィア さん は 18さい です。',
            ['ソフィア さん は 8さい です。', 'ソフィア さん は 11さい です。'],
            ['ja-sai', 'ja-num-hachi'],
            { id: 'ja.ex.gxd87iwfyzgdib' },
          ),
          ex.orderWords('マリア さん は 33さい です', 'María tiene 33 años.', ['ja-sai', 'ja-num-san'], {
            id: 'ja.ex.ux1eyk3zkiu216',
          }),
          ex.translateWrite('El señor Tanaka tiene 50 años.', '田中 さん は 50さい です。', ['ja-sai'], {
            id: 'ja.ex.h7vvf6wdz0hs3y',
          }),
          ex.shortAnswer(
            'なんさい です か。',
            '¿Cuántos años tienes? (Responde que tienes 18.)',
            '18さい です。',
            ['わたし は 18さい です。'],
            ['ja-nansai', 'ja-sai'],
            { id: 'ja.ex.nqpnssw3xyj1b9' },
          ),
        ],
      },
    ],
  },
};
