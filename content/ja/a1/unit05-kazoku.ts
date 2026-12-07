import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U5 «La familia» (docs/JA_A1_A2.md): hablar de la propia familia y de la de otros,
 * decir quién hay con X が います y contar personas (ひとり, ふたり, 3にん, 4にん).
 * Puntos propios del japonés: dos juegos de palabras para la familia (la propia, humilde: ちち, はは,
 * あに, あね; la de otros, con respeto: おとうさん, おかあさん, おにいさん, おねえさん); います sólo para
 * personas y animales; el contador de personas cambia el número (ひとり, ふたり, よにん).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const KAZOKU = dialogue(
  'ja.stim.a1-u5-kazoku',
  'Kenta y María hablan de sus familias en la universidad.',
  [
    ['けんた', 'マリア さん の かぞく は なんにん です か？'],
    ['マリア', '5にん です。ちち と はは と あに と いもうと と わたし です。'],
    ['けんた', 'そう です か。'],
    ['マリア', 'けんた さん は？ きょうだい が います か？'],
    ['けんた', 'いいえ、きょうだい は いません。ちち と はは と わたし の 3にん です。'],
  ],
  JA_A1_RATE,
);

const SHOUKAI = reading(
  'ja.stim.a1-u5-shoukai',
  'description',
  'Sakura presenta a su familia en la clase de español.',
  [
    'わたし の かぞく は 4にん です。',
    'ちち と はは と あに と わたし です。',
    'ちち は 先生 です。はは は かいしゃいん です。',
    'あに は 学生 です。22さい です。',
    'メキシコ の ともだち も います。なまえ は カルロス さん です。',
  ],
  { title: 'わたし の かぞく' },
);

export const JA_A1_U05: JaUnitDef = {
  names: ['けんた', 'マリア', 'さくら', 'カルロス', 'ゆい', '田中'],
  support: ['にん', 'おにいさん', 'おねえさん'],
  readings: {
    田中: 'Tanaka',
    '3にん': 'sannin',
    '4にん': 'yonin',
    '5にん': 'gonin',
    '10さい': 'jussai',
    '22さい': 'nijūnisai',
    '25さい': 'nijūgosai',
  },
  unit: {
    position: 5,
    title: 'La familia',
    titleEn: 'かぞく',
    description:
      'Mi familia y la de otros (ちち / おとうさん), X が います, と, y contar personas: ひとり, ふたり, 3にん.',
    emoji: '👨‍👩‍👧',
    objective:
      'Puedes presentar a tu familia, preguntar por la familia de otra persona, decir cuántos son y si tienes hermanos.',
    grammar: {
      title: 'X が います · mi familia y la de otros',
      explanation:
        'En japonés la familia se nombra de dos maneras: la propia, con palabras humildes (ちち «mi padre», はは «mi madre», あに, あね), y la de otra persona, con palabras respetuosas (おとうさん, おかあさん, おにいさん, おねえさん). Para decir que hay o que tienes a alguien se usa います (sólo para personas y animales) y quien está va con が: あに が います = tengo un hermano mayor. と une sustantivos («y»). Las personas se cuentan con ひとり (1), ふたり (2) y, desde 3, número + にん (3にん, 4にん se lee «yonin»); el número va antes de います.',
      examples: [
        { target: 'あに が ひとり います。', base: 'Tengo un hermano mayor.' },
        {
          target: '田中 さん の おかあさん は 先生 です。',
          base: 'La madre de Tanaka es profesora.',
        },
        {
          target: 'かぞく は 4にん です。ちち と はは と あね と わたし です。',
          base: 'Somos cuatro: mi padre, mi madre, mi hermana mayor y yo.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U5). Revisar la naturalidad de «かぞく は なんにん です か» y «ちち と はは と わたし の 3にん です», el uso de は en las negativas (きょうだい は いません), las lecturas 4にん «yonin», 10さい «jussai» y 22さい, y si las traducciones de ちち / おとうさん dejan clara la diferencia propia / ajena. Sin revisión nativa.',
    },
    words: [
      w(
        'ja-kazoku',
        'かぞく',
        'kazoku',
        'familia',
        'わたし の かぞく は 4にん です。',
        'Mi familia es de cuatro personas.',
        [],
        { emoji: '👨‍👩‍👧' },
      ),
      w(
        'ja-chichi',
        'ちち',
        'chichi',
        'mi padre',
        'ちち は 先生 です。',
        'Mi padre es profesor.',
        [],
        {
          emoji: '👨',
          acceptedTranslations: ['mi papá'],
        },
      ),
      w(
        'ja-haha',
        'はは',
        'haha',
        'mi madre',
        'はは は かいしゃいん です。',
        'Mi madre es empleada de una empresa.',
        [],
        { emoji: '👩', acceptedTranslations: ['mi mamá'] },
      ),
      w(
        'ja-otousan',
        'おとうさん',
        'otōsan',
        'padre (de otra persona)',
        '田中 さん の おとうさん は 先生 です か？',
        '¿El padre de Tanaka es profesor?',
        [],
        { acceptedTranslations: ['papá (de otra persona)'] },
      ),
      w(
        'ja-okaasan',
        'おかあさん',
        'okāsan',
        'madre (de otra persona)',
        'けんた さん の おかあさん は 日本人 です。',
        'La madre de Kenta es japonesa.',
        [],
        { acceptedTranslations: ['mamá (de otra persona)'] },
      ),
      w(
        'ja-ani',
        'あに',
        'ani',
        'mi hermano mayor',
        'あに は 学生 です。',
        'Mi hermano mayor es estudiante.',
        [],
      ),
      w(
        'ja-ane',
        'あね',
        'ane',
        'mi hermana mayor',
        'あね は 25さい です。',
        'Mi hermana mayor tiene 25 años.',
        [],
      ),
      w(
        'ja-otouto',
        'おとうと',
        'otōto',
        'hermano menor',
        'おとうと は 10さい です。',
        'Mi hermano menor tiene 10 años.',
        [],
      ),
      w(
        'ja-imouto',
        'いもうと',
        'imōto',
        'hermana menor',
        'いもうと が ひとり います。',
        'Tengo una hermana menor.',
        [],
      ),
      w(
        'ja-kyoudai',
        'きょうだい',
        'kyōdai',
        'hermanos',
        'きょうだい が います か？',
        '¿Tienes hermanos?',
        [],
      ),
      w(
        'ja-kodomo',
        'こども',
        'kodomo',
        'niño, hijo',
        '田中 さん は こども が ふたり います。',
        'Tanaka tiene dos hijos.',
        [],
        { emoji: '🧒', acceptedTranslations: ['niña', 'hija', 'niños', 'hijos'] },
      ),
      w(
        'ja-tomodachi',
        'ともだち',
        'tomodachi',
        'amigo, amiga',
        'マリア さん は わたし の ともだち です。',
        'María es mi amiga.',
        [],
        { acceptedTranslations: ['amigos'] },
      ),
      w(
        'ja-imasu',
        'います',
        'imasu',
        'hay, estar (personas y animales)',
        'あに が ふたり います。',
        'Tengo dos hermanos mayores.',
        ['verb-ichidan'],
        { acceptedTranslations: ['tener (familia, amigos)'] },
      ),
      w(
        'ja-nannin',
        'なんにん',
        'nannin',
        '¿cuántas personas?',
        'かぞく は なんにん です か？',
        '¿Cuántos son en tu familia?',
        [],
      ),
      w(
        'ja-hitori',
        'ひとり',
        'hitori',
        'una persona',
        'おとうと が ひとり います。',
        'Tengo un hermano menor.',
        [],
      ),
      w(
        'ja-futari',
        'ふたり',
        'futari',
        'dos personas',
        'あね が ふたり います。',
        'Tengo dos hermanas mayores.',
        [],
      ),
      w(
        'ja-p-to',
        'と',
        'to',
        'y (entre sustantivos), con',
        'ちち と はは です。',
        'Son mi padre y mi madre.',
        ['particle'],
      ),
      w(
        'ja-p-ga',
        'が',
        'ga',
        'partícula de sujeto',
        'ともだち が 3にん います。',
        'Tengo tres amigos.',
        ['particle'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'ちち と はは',
        objective: 'Nombrar a tu propia familia y unir personas con と.',
        intro: {
          explanation:
            'Para hablar de tu propia familia el japonés usa palabras humildes: ちち (mi padre), はは (mi madre), あに (mi hermano mayor) y あね (mi hermana mayor). No hace falta decir «mi»: ちち ya es «mi padre». と une dos sustantivos, como «y»: ちち と はは. かぞく es la familia.',
          examples: [
            { target: 'ちち と はは です。', base: 'Son mi padre y mi madre.' },
            { target: 'あに は 学生 です。', base: 'Mi hermano mayor es estudiante.' },
          ],
        },
        takeaways: [
          'Puedes nombrar a tu familia con ちち, はは, あに y あね.',
          'Puedes unir personas con と: ちち と はは.',
        ],
        exercises: [
          ex.translationChoice(
            'かぞく',
            'familia',
            ['amigo, amiga', 'hermanos', 'niño, hijo'],
            ['ja-kazoku'],
            { id: 'ja.ex.xon9yzwyjsbkxx' },
          ),
          ex.translationChoice(
            'ちち',
            'mi padre',
            ['mi madre', 'mi hermano mayor', 'mi hermana mayor'],
            ['ja-chichi'],
            { id: 'ja.ex.yblr49w0hd20yt' },
          ),
          ex.matchPairs(
            [
              ['ちち', 'mi padre'],
              ['はは', 'mi madre'],
              ['あに', 'mi hermano mayor'],
              ['あね', 'mi hermana mayor'],
            ],
            ['ja-chichi', 'ja-haha', 'ja-ani', 'ja-ane'],
            { id: 'ja.ex.460dktcfm48w87' },
          ),
          ex.listenChoice(
            'ちち と はは です。',
            ['はは と あね です。', 'ちち と あに です。', 'あに と あね です。'],
            ['ja-chichi', 'ja-haha', 'ja-p-to'],
            { id: 'ja.ex.nu51k7209v1414' },
          ),
          ex.fillBlank(
            'ちち ___ はは です。',
            'Son mi padre y mi madre.',
            'と',
            ['は', 'か', 'の'],
            ['ja-p-to'],
            { id: 'ja.ex.sadwicr5t0w1pa', explanation: 'と une dos sustantivos: «y».' },
          ),
          ex.fillBlank(
            '___ は 先生 です。',
            'Mi padre es profesor.',
            'ちち',
            ['はは', 'あね', 'わたし'],
            ['ja-chichi'],
            {
              id: 'ja.ex.6mtxiknll3cp5p',
              skill: 'vocabulary',
              explanation: 'ちち es «mi padre»; はは, «mi madre».',
            },
          ),
          ex.orderWords('わたし の かぞく です', 'Es mi familia.', ['ja-kazoku'], {
            id: 'ja.ex.ekjio5tvfrri9k',
          }),
          ex.listenChoice(
            'あね は 学生 です。',
            ['あに は 学生 です。', 'はは は 学生 です。', 'あね は 先生 です。'],
            ['ja-ane', 'ja-ani'],
            { id: 'ja.ex.7l52xsretlgi2t' },
          ),
          ex.translateWrite('Mi hermano mayor es estudiante.', 'あに は 学生 です。', ['ja-ani'], {
            id: 'ja.ex.ttd7o86cz3f2cf',
            acceptedAnswers: ['わたし の あに は 学生 です。'],
          }),
          ex.translateWrite(
            'Mi padre y mi madre son profesores.',
            'ちち と はは は 先生 です。',
            ['ja-chichi', 'ja-haha', 'ja-p-to'],
            { id: 'ja.ex.ymwb6vg47sjujb' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'おとうさん と おかあさん',
        objective: 'Hablar de la familia de otra persona y de los hermanos menores.',
        intro: {
          explanation:
            'Para la familia de otra persona se usan palabras respetuosas: おとうさん (su padre), おかあさん (su madre), おにいさん (su hermano mayor) y おねえさん (su hermana mayor). Para los hermanos menores, tuyos o de otros, se dice おとうと (hermano menor) e いもうと (hermana menor). きょうだい son los hermanos en general. Recuerda: さん nunca va con tu propio nombre ni con tu propia familia.',
          examples: [
            {
              target: 'けんた さん の おとうさん は 先生 です か？',
              base: '¿El padre de Kenta es profesor?',
            },
            { target: 'いもうと は 学生 です。', base: 'Mi hermana menor es estudiante.' },
          ],
        },
        takeaways: [
          'Puedes hablar de la familia de otra persona con おとうさん, おかあさん, おにいさん y おねえさん.',
          'Puedes nombrar a tus hermanos menores con おとうと e いもうと.',
        ],
        exercises: [
          ex.translationChoice(
            'おとうさん',
            'padre (de otra persona)',
            ['mi padre', 'madre (de otra persona)', 'hermano menor'],
            ['ja-otousan'],
            {
              id: 'ja.ex.qwyjgqyxu4t162',
              explanation: 'El padre de otra persona es おとうさん; el tuyo, ちち.',
            },
          ),
          ex.translationChoice(
            'いもうと',
            'hermana menor',
            ['hermano menor', 'mi hermana mayor', 'hermanos'],
            ['ja-imouto'],
            { id: 'ja.ex.p2lqv4tvwp1xx2' },
          ),
          ex.matchPairs(
            [
              ['おとうさん', 'padre (de otra persona)'],
              ['おかあさん', 'madre (de otra persona)'],
              ['おとうと', 'hermano menor'],
              ['きょうだい', 'hermanos'],
            ],
            ['ja-otousan', 'ja-okaasan', 'ja-otouto', 'ja-kyoudai'],
            { id: 'ja.ex.mlgvge1ysgbo5o' },
          ),
          ex.fillBlank(
            '田中 さん の ___ は 日本人 です。',
            'La madre de Tanaka es japonesa.',
            'おかあさん',
            ['はは', 'ちち', 'あね'],
            ['ja-okaasan', 'ja-haha'],
            {
              id: 'ja.ex.1tbvir5n4san6g',
              skill: 'vocabulary',
              explanation: 'La madre de otra persona es おかあさん; はは es sólo tu madre.',
            },
          ),
          ex.fillBlank(
            'わたし の ___ は 学生 です。',
            'Mi hermano menor es estudiante.',
            'おとうと',
            ['いもうと', 'おとうさん', 'おかあさん'],
            ['ja-otouto'],
            { id: 'ja.ex.lfcfq7uf74ipzy', skill: 'vocabulary' },
          ),
          ex.listenChoice(
            'けんた さん の おとうさん です か？',
            [
              'けんた さん の おかあさん です か？',
              'けんた さん の おとうと です か？',
              'けんた さん の おねえさん です か？',
            ],
            ['ja-otousan', 'ja-okaasan'],
            { id: 'ja.ex.ungxkb2ll46cqa' },
          ),
          ex.translationChoice(
            'きょうだい',
            'hermanos',
            ['hermana menor', 'familia', 'padre (de otra persona)'],
            ['ja-kyoudai'],
            { id: 'ja.ex.xdmqm60n7ki1mc' },
          ),
          ex.fillBlank(
            'さくら さん の ___ は 先生 です。',
            'El hermano mayor de Sakura es profesor.',
            'おにいさん',
            ['あに', 'あね', 'おかあさん'],
            ['ja-ani'],
            {
              id: 'ja.ex.dlu6lf2g751mn0',
              skill: 'vocabulary',
              explanation: 'Tu hermano mayor es あに; el de otra persona, おにいさん.',
            },
          ),
          ex.translateWrite(
            '¿La madre de Kenta es profesora?',
            'けんた さん の おかあさん は 先生 です か？',
            ['ja-okaasan'],
            { id: 'ja.ex.djyf70blb2prmj' },
          ),
          ex.translateWrite(
            'Mi hermana menor es estudiante.',
            'いもうと は 学生 です。',
            ['ja-imouto'],
            {
              id: 'ja.ex.ruuba5sl4br1s2',
              acceptedAnswers: ['わたし の いもうと は 学生 です。'],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'きょうだい が います',
        objective: 'Decir que tienes (o no) hermanos, hijos o amigos con が います.',
        intro: {
          explanation:
            'います significa «hay» o «estar», pero sólo para personas y animales (para las cosas hay otro verbo, en la unidad 8). Quien está va con が: あに が います = hay un hermano mayor, es decir, tengo un hermano mayor. El negativo es いません. En las respuestas negativas se suele usar は: きょうだい は いません (hermanos, no tengo).',
          examples: [
            { target: 'ともだち が います。', base: 'Tengo amigos.' },
            { target: 'こども は いません。', base: 'No tengo hijos.' },
          ],
        },
        takeaways: [
          'Puedes decir que tienes hermanos, hijos o amigos con が います.',
          'Puedes decir que no tienes con は いません.',
        ],
        exercises: [
          ex.translationChoice(
            'います',
            'hay, estar (personas y animales)',
            ['ser (es, soy)', 'hermanos', 'no es, no soy'],
            ['ja-imasu'],
            { id: 'ja.ex.xsnlv6ukhtbpk6' },
          ),
          ex.translationChoice(
            'こども',
            'niño, hijo',
            ['amigo, amiga', 'hermana menor', 'familia'],
            ['ja-kodomo'],
            { id: 'ja.ex.u9p5x3k59p2ed8' },
          ),
          ex.fillBlank(
            'あに ___ います。',
            'Tengo un hermano mayor.',
            'が',
            ['と', 'の', 'か'],
            ['ja-p-ga', 'ja-imasu'],
            { id: 'ja.ex.sv8tkdwm8bvrwm', explanation: 'Con います, quien está va con が.' },
          ),
          ex.listenChoice(
            'ともだち が います。',
            ['ともだち は いません。', 'こども が います。', 'ともだち です。'],
            ['ja-tomodachi', 'ja-imasu'],
            { id: 'ja.ex.7jpcianfo8jcan' },
          ),
          ex.fillBlank(
            'きょうだい が ___ か？',
            '¿Tienes hermanos?',
            'います',
            ['です', 'ありません', 'さん'],
            ['ja-imasu', 'ja-kyoudai'],
            { id: 'ja.ex.o4iobwbzm1jm8d' },
          ),
          ex.matchPairs(
            [
              ['います', 'hay, estar (personas y animales)'],
              ['こども', 'niño, hijo'],
              ['ともだち', 'amigo, amiga'],
              ['が', 'partícula de sujeto'],
            ],
            ['ja-imasu', 'ja-kodomo', 'ja-tomodachi', 'ja-p-ga'],
            { id: 'ja.ex.huovgtgp534ru6' },
          ),
          ex.orderWords(
            '田中 さん は こども が います',
            'Tanaka tiene hijos.',
            ['ja-kodomo', 'ja-p-ga'],
            {
              id: 'ja.ex.nr7bvlig2xi2t4',
            },
          ),
          ex.listenChoice(
            'こども は いません。',
            ['こども が います。', 'ともだち は いません。', 'こども です か？'],
            ['ja-kodomo', 'ja-imasu'],
            { id: 'ja.ex.g6y9zzwaujcupt' },
          ),
          ex.shortAnswer(
            'きょうだい が います か？',
            '¿Tienes hermanos? (Responde que sí, que tienes una hermana menor.)',
            'はい、いもうと が います。',
            ['いもうと が います。', 'はい。いもうと が います。'],
            ['ja-imasu', 'ja-imouto'],
            { id: 'ja.ex.uhhuobyfjd3f4l' },
          ),
          ex.translateWrite(
            'Tengo amigos japoneses.',
            '日本人 の ともだち が います。',
            ['ja-tomodachi', 'ja-p-ga', 'ja-imasu'],
            { id: 'ja.ex.b8z6d35ss4b44n', acceptedAnswers: ['わたし は 日本人 の ともだち が います。'] },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'なんにん？',
        objective: 'Contar personas y preguntar cuántos son.',
        intro: {
          explanation:
            'Las personas se cuentan con un contador: ひとり (una persona) y ふたり (dos personas) son especiales; desde tres, número + にん: 3にん (sannin), 4にん (yonin, no «yonnin»), 5にん (gonin). Para preguntar: なんにん. El número va antes del verbo: あね が ふたり います (tengo dos hermanas mayores).',
          examples: [
            {
              target: 'かぞく は なんにん です か？ — 4にん です。',
              base: '¿Cuántos son en tu familia? — Cuatro.',
            },
            { target: 'いもうと が ひとり います。', base: 'Tengo una hermana menor.' },
          ],
        },
        takeaways: [
          'Puedes contar personas con ひとり, ふたり y número + にん.',
          'Puedes preguntar cuántos son con なんにん.',
        ],
        exercises: [
          ex.translationChoice(
            'ひとり',
            'una persona',
            ['dos personas', '¿cuántas personas?', 'hermanos'],
            ['ja-hitori'],
            { id: 'ja.ex.ljs4bvvwj8o1n3' },
          ),
          ex.translationChoice(
            '〜にん',
            'personas (para contar desde tres)',
            ['años (de edad)', 'hermanos', 'familia'],
            ['ja-nannin'],
            {
              id: 'ja.ex.al37o13dofslxa',
              explanation:
                'Desde tres personas: número + にん (3にん, 4にん). なんにん pregunta cuántas.',
            },
          ),
          ex.matchPairs(
            [
              ['ひとり', 'una persona'],
              ['ふたり', 'dos personas'],
              ['なんにん', '¿cuántas personas?'],
              ['4にん', 'cuatro personas'],
            ],
            ['ja-hitori', 'ja-futari', 'ja-nannin'],
            { id: 'ja.ex.ucttrndfc0hpwo' },
          ),
          ex.listenChoice(
            'かぞく は 5にん です。',
            ['かぞく は 4にん です。', 'かぞく は 3にん です。', 'かぞく は ふたり です。'],
            ['ja-kazoku', 'ja-nannin'],
            { id: 'ja.ex.2u1g8fg1ph3o57' },
          ),
          ex.fillBlank(
            'かぞく は ___ です か？',
            '¿Cuántos son en tu familia?',
            'なんにん',
            ['なんさい', 'だれ', 'どこ'],
            ['ja-nannin'],
            { id: 'ja.ex.5bemkubve07v2t', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'あね が ___ います。',
            'Tengo dos hermanas mayores.',
            'ふたり',
            ['ひとり', '3にん', 'なんにん'],
            ['ja-futari', 'ja-ane'],
            { id: 'ja.ex.ehkwbejcyfihek', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.qdzlh1szlbfusp',
            KAZOKU,
            '¿Cuántas personas hay en la familia de María?',
            'Cinco.',
            ['Tres.', 'Cuatro.', 'Dos.'],
            ['ja-nannin', 'ja-kazoku'],
            'María responde «5にん です»: son cinco.',
          ),
          question(
            'ja.ex.w4y9dco2fdavcx',
            KAZOKU,
            '¿Tiene hermanos Kenta?',
            'No, no tiene hermanos.',
            ['Sí, un hermano mayor.', 'Sí, una hermana menor.', 'Sí, dos hermanos.'],
            ['ja-kyoudai', 'ja-imasu'],
            'Kenta dice «きょうだい は いません»: en su familia están su padre, su madre y él.',
          ),
          ex.translateWrite(
            'Somos cuatro en mi familia.',
            'かぞく は 4にん です。',
            ['ja-kazoku', 'ja-nannin'],
            {
              id: 'ja.ex.w8vwffe9z7d0p3',
              acceptedAnswers: ['わたし の かぞく は 4にん です。'],
            },
          ),
          ex.shortAnswer(
            'きょうだい が なんにん います か？',
            '¿Cuántos hermanos tienes? (Responde que tienes dos.)',
            'ふたり います。',
            ['きょうだい が ふたり います。', 'ふたり です。'],
            ['ja-futari', 'ja-imasu'],
            { id: 'ja.ex.ntd7qqtqtbwk29' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'わたし の かぞく',
        objective: 'Presentar a tu familia y preguntar por la de otros.',
        intro: {
          explanation:
            'Para presentar a tu familia primero dices cuántos son (わたし の かぞく は 4にん です) y después quién es quién con と. Usa ちち y はは para los tuyos, y おとうさん y おかあさん cuando hablas de la familia de otra persona.',
          examples: [
            { target: 'わたし の かぞく は 3にん です。', base: 'Somos tres en mi familia.' },
            {
              target: 'マリア さん の おとうさん は 先生 です。',
              base: 'El padre de María es profesor.',
            },
          ],
        },
        takeaways: [
          'Puedes presentar a tu familia: cuántos son y quién es quién.',
          'Puedes elegir entre ちち y おとうさん según de quién hablas.',
        ],
        exercises: [
          question(
            'ja.ex.ots9a5zcshqaih',
            SHOUKAI,
            '¿Cuántas personas hay en la familia de Sakura?',
            'Cuatro.',
            ['Tres.', 'Cinco.', 'Dos.'],
            ['ja-kazoku', 'ja-nannin'],
            'El texto dice «わたし の かぞく は 4にん です»: su padre, su madre, su hermano mayor y ella.',
          ),
          question(
            'ja.ex.w0apnd4ylaqdp8',
            SHOUKAI,
            '¿Quién es Carlos?',
            'Un amigo mexicano de Sakura.',
            ['El hermano mayor de Sakura.', 'El padre de Sakura.', 'Un profesor japonés.'],
            ['ja-tomodachi'],
            'Sakura escribe «メキシコ の ともだち も います» y su nombre es カルロス.',
          ),
          ex.listenChoice(
            '田中 さん は こども が ふたり います。',
            [
              '田中 さん は こども が ひとり います。',
              '田中 さん は ともだち が ふたり います。',
              '田中 さん は こども が いません。',
            ],
            ['ja-kodomo', 'ja-futari'],
            { id: 'ja.ex.oqqjdrme47e1bw' },
          ),
          ex.fillBlank(
            'ゆい さん の ___ は 先生 です か？',
            '¿El padre de Yui es profesor?',
            'おとうさん',
            ['ちち', 'はは', 'あに'],
            ['ja-otousan', 'ja-chichi'],
            {
              id: 'ja.ex.t5tdofwtcp4cq1',
              skill: 'vocabulary',
              explanation: 'Es el padre de otra persona: おとうさん.',
            },
          ),
          ex.translationChoice(
            'ともだち',
            'amigo, amiga',
            ['niño, hijo', 'hermanos', 'familia'],
            ['ja-tomodachi'],
            { id: 'ja.ex.ieqnb16802hcnr' },
          ),
          ex.orderWords(
            'わたし の かぞく は 3にん です',
            'Somos tres en mi familia.',
            ['ja-kazoku', 'ja-nannin'],
            {
              id: 'ja.ex.26xfk339ikckoj',
            },
          ),
          ex.translateWrite(
            'Tengo un hermano mayor y una hermana menor.',
            'あに と いもうと が います。',
            ['ja-ani', 'ja-imouto', 'ja-p-to', 'ja-imasu'],
            {
              id: 'ja.ex.s9iwgb3wk4vsvo',
              acceptedAnswers: [
                'わたし は あに と いもうと が います。',
                'いもうと と あに が います。',
              ],
            },
          ),
          ex.translateWrite(
            'El padre de Carlos es profesor.',
            'カルロス さん の おとうさん は 先生 です。',
            ['ja-otousan'],
            { id: 'ja.ex.x035xvaes28ofp' },
          ),
        ],
      },
    ],
  },
};
