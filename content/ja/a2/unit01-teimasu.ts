import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A2 U1 «¿Qué estás haciendo?» (docs/JA_A1_A2.md): la forma て de los tres grupos de verbos
 * y sus dos primeros usos: て ください para pedir algo (まど を あけて ください) y て います para la
 * acción en curso (いま しんぶん を よんで います). Grupo 2 (ichidan): ます → て (あけて, 食べて).
 * Grupo 1 (godan), según la sílaba antes de ます: い / ち / り → って, み / び / に → んで, き → いて,
 * ぎ → いで, し → して; excepción 行きます → 行って. Irregulares: します → して, 来ます → 来て.
 * Para pedir que repitan o hablen más despacio: もう いちど, ゆっくり.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const DENWA = dialogue(
  'ja.stim.a2-u1-denwa',
  'Sakura llama por teléfono a su amigo Kenta.',
  [
    ['さくら', 'もしもし、 けんた さん。 いま なに を して います か？'],
    ['けんた', 'いま へや で しんぶん を よんで います。'],
    ['さくら', 'マリア さん は？'],
    ['けんた', 'マリア さん は ともだち に メール を かいて います。'],
    ['さくら', 'そう です か。 じゃあ また。'],
  ],
);

const KYOUSHITSU = dialogue(
  'ja.stim.a2-u1-kyoushitsu',
  'En la clase de japonés, el profesor Tanaka le habla a María.',
  [
    ['田中 先生', 'マリア さん、 まど を あけて ください。'],
    ['マリア', 'すみません、 もう いちど ゆっくり はなして ください。'],
    ['田中 先生', 'まど を あけて ください。'],
    ['マリア', 'はい、 わかりました。 ドア も あけます か？'],
    ['田中 先生', 'いいえ、 ドア は しめて ください。'],
  ],
);

const SHUKUDAI = reading(
  'ja.stim.a2-u1-shukudai',
  'message',
  'Carlos le escribe un mensaje a su compañero Suzuki.',
  [
    '鈴木 さん、 こんにちは。',
    'いま いえ で 日本語 の しゅくだい を して います。',
    'でも とても むずかしい です。',
    'あした ちょっと てつだって ください。',
    'よろしく おねがいします。',
  ],
  { from: 'カルロス', to: '鈴木' },
);

export const JA_A2_U01: JaUnitDef = {
  names: ['田中', '鈴木', 'けんた', 'さくら', 'マリア', 'カルロス', '田中 先生'],
  support: ['もしもし', 'わかりました', 'しゅくだい'],
  readings: { 田中: 'Tanaka', 鈴木: 'Suzuki' },
  unit: {
    position: 1,
    title: '¿Qué estás haciendo?',
    titleEn: 'いま なにを していますか',
    description:
      'La forma て de los tres grupos de verbos: て ください para pedir algo y て います para decir qué estás haciendo. もう いちど y ゆっくり para pedir que repitan.',
    emoji: '📞',
    objective:
      'Puedes pedirle a alguien que haga algo (abrir la ventana, esperar, ayudarte), decir qué estás haciendo ahora y pedir que te repitan o te hablen más despacio.',
    grammar: {
      title: 'La forma て: て ください y て います',
      explanation:
        'La forma て une el verbo con otras palabras. Se forma desde la forma ます. Grupo 2 (ichidan): se quita ます y se agrega て (あけます → あけて, 食べます → 食べて, 見ます → 見て). Grupo 1 (godan): depende de la sílaba antes de ます: い, ち, り → って (つかいます → つかって, まちます → まって, かえります → かえって); み, び, に → んで (よみます → よんで, 飲みます → 飲んで, あそびます → あそんで); き → いて (かきます → かいて); ぎ → いで (およぎます → およいで); し → して (はなします → はなして). Excepción: 行きます → 行って. Grupo 3 (irregulares): します → して, 来ます → 来て. Con て ください pides algo con cortesía (まど を あけて ください = abre la ventana, por favor). Con て います dices lo que estás haciendo ahora (いま しんぶん を よんで います = estoy leyendo el periódico).',
      examples: [
        { target: 'いま なに を して います か？', base: '¿Qué estás haciendo ahora?' },
        { target: 'まど を あけて ください。', base: 'Abre la ventana, por favor.' },
        { target: 'ちょっと まって ください。', base: 'Espera un momento, por favor.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U1). Revisar la naturalidad de «でんわ を して います» (hablar por teléfono), «日本語 の しゅくだい を して います» y el mensaje de Carlos (¿«てつだって ください» es demasiado directo con un compañero?). «もう いちど おねがいします» como pedido de repetición. Traducciones de て ください con «por favor» y de おしえます («enseñar; decir»). Apoyo: なに, もしもし, わかりました, しゅくだい. Sin revisión nativa.',
    },
    words: [
      w(
        'ja-yomimasu',
        'よみます',
        'yomimasu',
        'leer',
        'まいにち 本 を よみます。',
        'Leo libros todos los días.',
        ['verb-godan'],
        { emoji: '📖' },
      ),
      w(
        'ja-kakimasu',
        'かきます',
        'kakimasu',
        'escribir',
        'ともだち に てがみ を かきます。',
        'Le escribo una carta a un amigo.',
        ['verb-godan'],
        { emoji: '✍️' },
      ),
      w(
        'ja-hanashimasu',
        'はなします',
        'hanashimasu',
        'hablar',
        'カルロス さん は 日本語 を はなします。',
        'Carlos habla japonés.',
        ['verb-godan'],
        { emoji: '🗣️' },
      ),
      w(
        'ja-machimasu',
        'まちます',
        'machimasu',
        'esperar',
        'えき で ともだち を まって います。',
        'Estoy esperando a un amigo en la estación.',
        ['verb-godan'],
        { emoji: '⏳' },
      ),
      w(
        'ja-tsukaimasu',
        'つかいます',
        'tsukaimasu',
        'usar',
        'いま でんわ を つかって います。',
        'Ahora estoy usando el teléfono.',
        ['verb-godan'],
      ),
      w(
        'ja-akemasu',
        'あけます',
        'akemasu',
        'abrir',
        'まど を あけて ください。',
        'Abre la ventana, por favor.',
        ['verb-ichidan'],
      ),
      w(
        'ja-shimemasu',
        'しめます',
        'shimemasu',
        'cerrar',
        'ドア を しめて ください。',
        'Cierra la puerta, por favor.',
        ['verb-ichidan'],
      ),
      w(
        'ja-oshiemasu',
        'おしえます',
        'oshiemasu',
        'enseñar; decir (información)',
        '先生 は スペイン語 を おしえて います。',
        'El profesor está enseñando español.',
        ['verb-ichidan'],
        { acceptedTranslations: ['enseñar'] },
      ),
      w(
        'ja-tetsudaimasu',
        'てつだいます',
        'tetsudaimasu',
        'ayudar',
        'ちょっと てつだって ください。',
        'Ayúdame un poco, por favor.',
        ['verb-godan'],
        { emoji: '🤝' },
      ),
      w(
        'ja-denwa',
        'でんわ',
        'denwa',
        'teléfono, llamada',
        'けんた さん は いま でんわ を して います。',
        'Kenta está hablando por teléfono ahora.',
        [],
        { emoji: '📞', acceptedTranslations: ['teléfono', 'llamada'] },
      ),
      w(
        'ja-meeru',
        'メール',
        'mēru',
        'correo electrónico',
        'マリア さん は メール を よんで います。',
        'María está leyendo un correo.',
        [],
        { emoji: '📧', acceptedTranslations: ['correo', 'mail', 'email', 'mensaje'] },
      ),
      w(
        'ja-shinbun',
        'しんぶん',
        'shinbun',
        'periódico',
        'ちち は まいにち しんぶん を よみます。',
        'Mi papá lee el periódico todos los días.',
        [],
        { emoji: '📰', acceptedTranslations: ['diario'] },
      ),
      w(
        'ja-tegami',
        'てがみ',
        'tegami',
        'carta',
        'いま てがみ を かいて います。',
        'Ahora estoy escribiendo una carta.',
        [],
        { emoji: '✉️' },
      ),
      w(
        'ja-mado',
        'まど',
        'mado',
        'ventana',
        'まど を しめて ください。',
        'Cierra la ventana, por favor.',
        [],
        { emoji: '🪟' },
      ),
      w(
        'ja-doa',
        'ドア',
        'doa',
        'puerta',
        'ドア を あけて ください。',
        'Abre la puerta, por favor.',
        [],
        { emoji: '🚪' },
      ),
      w(
        'ja-mou-ichido',
        'もう いちど',
        'mō ichido',
        'otra vez',
        'もう いちど おねがいします。',
        'Otra vez, por favor.',
        ['expression'],
        { emoji: '🔁', acceptedTranslations: ['una vez más', 'de nuevo'] },
      ),
      w(
        'ja-yukkuri',
        'ゆっくり',
        'yukkuri',
        'despacio',
        'ゆっくり はなして ください。',
        'Habla despacio, por favor.',
        [],
        { emoji: '🐢', acceptedTranslations: ['lento', 'lentamente'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'まど を あけて ください',
        objective: 'Pedir algo con て ください usando verbos del grupo 2.',
        intro: {
          explanation:
            'Para pedir algo con cortesía, el verbo va en forma て + ください. En los verbos del grupo 2 (ichidan) es fácil: se quita ます y se agrega て. あけます (abrir) → あけて, しめます (cerrar) → しめて, おしえます (enseñar) → おしえて. Lo que pides va antes, con を: まど を あけて ください = abre la ventana, por favor.',
          examples: [
            { target: 'まど を あけて ください。', base: 'Abre la ventana, por favor.' },
            { target: 'ドア を しめて ください。', base: 'Cierra la puerta, por favor.' },
          ],
        },
        takeaways: [
          'Puedes pedir algo con la forma て + ください: まど を あけて ください.',
          'Puedes formar la て del grupo 2 quitando ます y agregando て: あけます → あけて.',
        ],
        exercises: [
          ex.translationChoice(
            'あけます',
            'abrir',
            ['cerrar', 'esperar', 'leer'],
            ['ja-akemasu'],
            { id: 'ja.ex.gk8i3aebwtnxtl' },
          ),
          ex.translationChoice(
            'まど',
            'ventana',
            ['puerta', 'carta', 'periódico'],
            ['ja-mado'],
            { id: 'ja.ex.477vkpj2t1snzr' },
          ),
          ex.matchPairs(
            [
              ['あけます', 'abrir'],
              ['しめます', 'cerrar'],
              ['まど', 'ventana'],
              ['ドア', 'puerta'],
            ],
            ['ja-akemasu', 'ja-shimemasu', 'ja-mado', 'ja-doa'],
            { id: 'ja.ex.16sopkk9rzwv2u' },
          ),
          ex.fillBlank(
            'まど を ___ ください。',
            'Abre la ventana, por favor.',
            'あけて',
            ['あけます', 'あけた', 'あけない'],
            ['ja-akemasu', 'ja-mado'],
            {
              id: 'ja.ex.7fsv8605rothuv',
              explanation:
                'Antes de ください va la forma て. あけます es del grupo 2: se quita ます y se agrega て → あけて.',
            },
          ),
          ex.listenChoice(
            'ドア を しめて ください。',
            ['ドア を あけて ください。', 'まど を しめて ください。', 'ドア を しめます。'],
            ['ja-shimemasu', 'ja-doa'],
            { id: 'ja.ex.nlegz2rqbbbn79' },
          ),
          ex.fillBlank(
            '日本語 を ___ ください。',
            'Enséñame japonés, por favor.',
            'おしえて',
            ['おしえます', 'おしえた', 'おしえない'],
            ['ja-oshiemasu'],
            {
              id: 'ja.ex.k3kvo9ctlcxzaa',
              explanation: 'おしえます (enseñar) es del grupo 2: おしえます → おしえて ください.',
            },
          ),
          ex.orderWords(
            'まど を しめて ください',
            'Cierra la ventana, por favor.',
            ['ja-shimemasu', 'ja-mado'],
            { id: 'ja.ex.45k9pgj41zw2rv' },
          ),
          ex.listenChoice(
            'すみません、 日本語 を おしえて ください。',
            [
              'すみません、 スペイン語 を おしえて ください。',
              'すみません、 日本語 を おしえます。',
              'すみません、 日本語 を おしえて います。',
            ],
            ['ja-oshiemasu'],
            { id: 'ja.ex.qper412z62151l' },
          ),
          ex.translateWrite(
            'Abre la puerta, por favor.',
            'ドア を あけて ください。',
            ['ja-akemasu', 'ja-doa'],
            { id: 'ja.ex.ujurraewnqw4jw' },
          ),
          ex.shortAnswer(
            'まど を あけます か？',
            '¿Abro la ventana? (Responde: «Sí, ábrela, por favor».)',
            'はい、 あけて ください。',
            ['はい、 まど を あけて ください。', 'あけて ください。'],
            ['ja-akemasu', 'ja-mado'],
            { id: 'ja.ex.xiw80jzerpiy33' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'まって ください',
        objective: 'Formar la て del grupo 1 con って y んで para pedir que esperen, usen o lean algo.',
        intro: {
          explanation:
            'En el grupo 1 (godan) la forma て depende de la sílaba que va antes de ます. Si es い, ち o り, termina en って: つかいます → つかって, まちます → まって, てつだいます → てつだって. Si es み, び o に, termina en んで: よみます → よんで, 飲みます → 飲んで. Fíjate: まちます no hace まちて, sino まって.',
          examples: [
            { target: 'ちょっと まって ください。', base: 'Espera un momento, por favor.' },
            { target: 'この 本 を よんで ください。', base: 'Lee este libro, por favor.' },
          ],
        },
        takeaways: [
          'Puedes formar la て de い, ち, り con って: まちます → まって.',
          'Puedes formar la て de み, び, に con んで: よみます → よんで.',
        ],
        exercises: [
          ex.translationChoice(
            'まちます',
            'esperar',
            ['usar', 'ayudar', 'leer'],
            ['ja-machimasu'],
            { id: 'ja.ex.rctjzsl8beye4h' },
          ),
          ex.translationChoice(
            'てつだいます',
            'ayudar',
            ['enseñar', 'esperar', 'abrir'],
            ['ja-tetsudaimasu'],
            { id: 'ja.ex.ltim4t06ibkrqk' },
          ),
          ex.matchPairs(
            [
              ['まちます', 'esperar'],
              ['つかいます', 'usar'],
              ['てつだいます', 'ayudar'],
              ['よみます', 'leer'],
            ],
            ['ja-machimasu', 'ja-tsukaimasu', 'ja-tetsudaimasu', 'ja-yomimasu'],
            { id: 'ja.ex.py9ka0nyvwh413' },
          ),
          ex.fillBlank(
            'ちょっと ___ ください。',
            'Espera un momento, por favor.',
            'まって',
            ['まちます', 'まった', 'またない'],
            ['ja-machimasu'],
            {
              id: 'ja.ex.d0e1yzf2kn1b1w',
              explanation: 'まちます es del grupo 1 con ち antes de ます: la て es まって.',
            },
          ),
          ex.fillBlank(
            'この 本 を ___ ください。',
            'Lee este libro, por favor.',
            'よんで',
            ['よみます', 'よんだ', 'よまない'],
            ['ja-yomimasu'],
            {
              id: 'ja.ex.1rg8ypuks7h0gn',
              explanation: 'よみます tiene み antes de ます: la て termina en んで → よんで.',
            },
          ),
          ex.listenChoice(
            'ペン を つかって ください。',
            ['ペン を つかいます。', 'ノート を つかって ください。', 'かさ を つかって ください。'],
            ['ja-tsukaimasu'],
            { id: 'ja.ex.pm0v8q4d0snp6b' },
          ),
          ex.orderWords(
            'ちょっと てつだって ください',
            'Ayúdame un poco, por favor.',
            ['ja-tetsudaimasu'],
            { id: 'ja.ex.3vwto3zr9e1f6w' },
          ),
          ex.listenChoice(
            'ここ で まって ください。',
            ['そこ で まって ください。', 'ここ で まちます。', 'ここ で よんで ください。'],
            ['ja-machimasu'],
            { id: 'ja.ex.1uc3w3l40sde9e' },
          ),
          ex.translateWrite(
            'Usa este bolígrafo, por favor.',
            'この ペン を つかって ください。',
            ['ja-tsukaimasu'],
            { id: 'ja.ex.5keneui167z20y', acceptedAnswers: ['この ペン を つかって ください'] },
          ),
          ex.shortAnswer(
            'すみません、 ちょっと てつだって ください。',
            'Disculpa, ayúdame un poco, por favor. (Responde: «Sí, espera un momento, por favor».)',
            'はい、 ちょっと まって ください。',
            ['ちょっと まって ください。', 'はい、 まって ください。'],
            ['ja-machimasu', 'ja-tetsudaimasu'],
            { id: 'ja.ex.6kv9mm84d29h2i' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'ゆっくり はなして ください',
        objective: 'Formar la て de かきます y はなします y pedir que repitan o hablen más despacio.',
        intro: {
          explanation:
            'Más reglas del grupo 1: き antes de ます da いて (かきます → かいて), ぎ da いで (およぎます → およいで) y し da して (はなします → はなして). La excepción es 行きます → 行って. Los irregulares: します → して, 来ます → 来て. Si no entiendes, pide もう いちど (otra vez) o ゆっくり (despacio).',
          examples: [
            { target: 'ゆっくり はなして ください。', base: 'Habla despacio, por favor.' },
            { target: 'もう いちど おねがいします。', base: 'Otra vez, por favor.' },
          ],
        },
        takeaways: [
          'Puedes formar かいて y はなして: き → いて, し → して.',
          'Puedes pedir que te repitan con もう いちど y que hablen despacio con ゆっくり.',
        ],
        exercises: [
          ex.translationChoice(
            'ゆっくり',
            'despacio',
            ['otra vez', 'un poco', 'todos los días'],
            ['ja-yukkuri'],
            { id: 'ja.ex.fva8eac1b8nhvx' },
          ),
          ex.translationChoice(
            'てがみ',
            'carta',
            ['ventana', 'puerta', 'libro'],
            ['ja-tegami'],
            { id: 'ja.ex.dpuysiw7r02k26' },
          ),
          ex.matchPairs(
            [
              ['かきます', 'escribir'],
              ['はなします', 'hablar'],
              ['てがみ', 'carta'],
              ['もう いちど', 'otra vez'],
            ],
            ['ja-kakimasu', 'ja-hanashimasu', 'ja-tegami', 'ja-mou-ichido'],
            { id: 'ja.ex.mrr8e2mma9dlsl' },
          ),
          ex.fillBlank(
            'ゆっくり ___ ください。',
            'Habla despacio, por favor.',
            'はなして',
            ['はなします', 'はなした', 'はなさない'],
            ['ja-hanashimasu', 'ja-yukkuri'],
            {
              id: 'ja.ex.ard01l2l62xytr',
              explanation: 'はなします tiene し antes de ます: la て es はなして.',
            },
          ),
          ex.fillBlank(
            'ここ に なまえ を ___ ください。',
            'Escribe tu nombre aquí, por favor.',
            'かいて',
            ['かって', 'かきます', 'かかない'],
            ['ja-kakimasu'],
            {
              id: 'ja.ex.sycf9p07frds5k',
              explanation:
                'かきます (escribir) tiene き antes de ます: la て es かいて. かって es la て de かいます (comprar).',
            },
          ),
          ex.listenChoice(
            'もう いちど おねがいします。',
            [
              'もう いちど かいて ください。',
              'ゆっくり おねがいします。',
              'ちょっと おねがいします。',
            ],
            ['ja-mou-ichido'],
            { id: 'ja.ex.kll0jqiludk4d7' },
          ),
          question(
            'ja.ex.8wp81rhbcc3cpe',
            KYOUSHITSU,
            '¿Qué le pide María al profesor?',
            'Que lo repita más despacio.',
            ['Que abra la ventana.', 'Que cierre la puerta.', 'Que escriba su nombre.'],
            ['ja-mou-ichido', 'ja-yukkuri', 'ja-hanashimasu'],
            'María dice «もう いちど ゆっくり はなして ください»: otra vez y despacio, por favor.',
          ),
          question(
            'ja.ex.c5rzqtv65ojrxr',
            KYOUSHITSU,
            '¿Qué tiene que hacer María con la puerta?',
            'Cerrarla.',
            ['Abrirla también.', 'Esperar en la puerta.', 'Escribir en la puerta.'],
            ['ja-doa', 'ja-shimemasu'],
            'El profesor responde «いいえ、 ドア は しめて ください»: la puerta, ciérrala.',
          ),
          ex.translateWrite(
            'Escribe una carta, por favor.',
            'てがみ を かいて ください。',
            ['ja-tegami', 'ja-kakimasu'],
            { id: 'ja.ex.ovcx7r5gz0kkeu' },
          ),
          ex.shortAnswer(
            'ここ に なに を かきます か？',
            '¿Qué escribo aquí? (Responde: «Escribe tu nombre, por favor».)',
            'なまえ を かいて ください。',
            ['ここ に なまえ を かいて ください。'],
            ['ja-kakimasu'],
            { id: 'ja.ex.ilfsy0us7duk06' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'いま なに を して います か',
        objective: 'Decir qué estás haciendo ahora con て います.',
        intro: {
          explanation:
            'La forma て + います dice lo que alguien está haciendo en este momento: いま しんぶん を よんで います = ahora estoy leyendo el periódico. Para preguntar, usa します → して: いま なに を して います か？ (なに = qué). En negativo, います pasa a いません: でんわ を して いません. でんわ を します es hablar por teléfono.',
          examples: [
            { target: 'いま しんぶん を よんで います。', base: 'Ahora estoy leyendo el periódico.' },
            { target: 'マリア さん は メール を かいて います。', base: 'María está escribiendo un correo.' },
          ],
        },
        takeaways: [
          'Puedes decir qué estás haciendo con て います: よんで います.',
          'Puedes preguntar «¿qué estás haciendo?»: いま なに を して います か？',
        ],
        exercises: [
          ex.translationChoice(
            'しんぶん',
            'periódico',
            ['carta', 'correo electrónico', 'teléfono, llamada'],
            ['ja-shinbun'],
            { id: 'ja.ex.2cpyhi6xu45a05' },
          ),
          ex.imageChoice('📞', 'でんわ', ['メール', 'しんぶん', 'てがみ'], ['ja-denwa'], {
            id: 'ja.ex.mz8pb52vjh32fw',
          }),
          ex.matchPairs(
            [
              ['でんわ', 'teléfono, llamada'],
              ['メール', 'correo electrónico'],
              ['しんぶん', 'periódico'],
              ['てがみ', 'carta'],
            ],
            ['ja-denwa', 'ja-meeru', 'ja-shinbun', 'ja-tegami'],
            { id: 'ja.ex.9z8xcmhv7gkmk2' },
          ),
          ex.fillBlank(
            'いま なに を ___ います か？',
            '¿Qué estás haciendo ahora?',
            'して',
            ['します', 'した', 'しない'],
            ['ja-shinbun'],
            {
              id: 'ja.ex.9di65sm5pkbapi',
              explanation: 'します es irregular: su forma て es して. Con います: して います.',
            },
          ),
          ex.listenChoice(
            'けんた さん は いま でんわ を して います。',
            [
              'けんた さん は いま メール を かいて います。',
              'けんた さん は いま でんわ を して いません。',
              'さくら さん は いま でんわ を して います。',
            ],
            ['ja-denwa'],
            { id: 'ja.ex.i3uzesg3rg3wyk' },
          ),
          question(
            'ja.ex.412oksloehxanw',
            DENWA,
            '¿Qué está haciendo Kenta?',
            'Está leyendo el periódico en su cuarto.',
            [
              'Está escribiendo un correo.',
              'Está hablando con María.',
              'Está esperando en la estación.',
            ],
            ['ja-yomimasu', 'ja-shinbun'],
            'Kenta dice «いま へや で しんぶん を よんで います».',
          ),
          question(
            'ja.ex.rxh5sxnhtjthi8',
            DENWA,
            '¿Qué está haciendo María?',
            'Está escribiendo un correo.',
            ['Está leyendo el periódico.', 'Está hablando por teléfono.', 'Está ayudando a Kenta.'],
            ['ja-meeru', 'ja-kakimasu'],
            'Kenta cuenta: «マリア さん は ともだち に メール を かいて います».',
          ),
          ex.orderWords(
            'わたし は いま メール を よんで います',
            'Ahora estoy leyendo un correo.',
            ['ja-meeru', 'ja-yomimasu'],
            { id: 'ja.ex.ht2psjci7lfxtw' },
          ),
          ex.translateWrite(
            'Mi papá está leyendo el periódico.',
            'ちち は しんぶん を よんで います。',
            ['ja-shinbun', 'ja-yomimasu'],
            { id: 'ja.ex.u3uyeqz2ipxllt', acceptedAnswers: ['ちち は いま しんぶん を よんで います。'] },
          ),
          ex.shortAnswer(
            'いま なに を して います か？',
            '¿Qué estás haciendo ahora? (Responde que estás escribiendo un correo.)',
            'メール を かいて います。',
            [
              'いま メール を かいて います。',
              'わたし は メール を かいて います。',
              'わたし は いま メール を かいて います。',
            ],
            ['ja-meeru', 'ja-kakimasu'],
            { id: 'ja.ex.k17yobbl2kk3jq' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'てつだって ください',
        objective: 'Combinar て ください y て います para pedir ayuda y contar qué está pasando.',
        intro: {
          explanation:
            'Con la misma forma て haces dos cosas distintas: て ください pide algo (まって ください = espera, por favor) y て います cuenta lo que pasa ahora (まって います = estoy esperando). Repaso de los grupos: あけて, おしえて (grupo 2); まって, つかって, てつだって, よんで, かいて, はなして (grupo 1); して, 来て (irregulares).',
          examples: [
            { target: 'えき で ともだち を まって います。', base: 'Estoy esperando a un amigo en la estación.' },
            { target: 'あした ちょっと てつだって ください。', base: 'Mañana ayúdame un poco, por favor.' },
          ],
        },
        takeaways: [
          'Puedes pedir ayuda con てつだって ください.',
          'Puedes distinguir まって ください (pedido) de まって います (lo que pasa ahora).',
        ],
        exercises: [
          ex.translationChoice(
            'おしえます',
            'enseñar; decir (información)',
            ['ayudar', 'esperar', 'hablar'],
            ['ja-oshiemasu'],
            { id: 'ja.ex.o1haycmr8yqc2m' },
          ),
          ex.matchPairs(
            [
              ['まって ください', 'espera, por favor'],
              ['よんで ください', 'lee, por favor'],
              ['かいて ください', 'escribe, por favor'],
              ['はなして ください', 'habla, por favor'],
            ],
            ['ja-machimasu', 'ja-yomimasu', 'ja-kakimasu', 'ja-hanashimasu'],
            { id: 'ja.ex.noiefzgz78gt9v' },
          ),
          ex.fillBlank(
            'カルロス さん は えき で ともだち を ___ います。',
            'Carlos está esperando a un amigo en la estación.',
            'まって',
            ['まちます', 'まった', 'またない'],
            ['ja-machimasu'],
            {
              id: 'ja.ex.gkmmnf0ml4ngj3',
              explanation: 'La acción en curso es て + います: まちます → まって います.',
            },
          ),
          ex.listenChoice(
            'ちょっと まって ください。',
            [
              'ちょっと てつだって ください。',
              'ちょっと まって います。',
              'もう いちど まって ください。',
            ],
            ['ja-machimasu'],
            { id: 'ja.ex.3l429kr4ji0low' },
          ),
          question(
            'ja.ex.3aq8s7zmphqe32',
            SHUKUDAI,
            '¿Qué está haciendo Carlos?',
            'La tarea de japonés en su casa.',
            [
              'Lee el periódico en la estación.',
              'Escribe una carta en la escuela.',
              'Ayuda a Suzuki con la tarea.',
            ],
            ['ja-tetsudaimasu'],
            'Carlos escribe «いま いえ で 日本語 の しゅくだい を して います».',
          ),
          question(
            'ja.ex.i0lwxymec3zoo6',
            SHUKUDAI,
            '¿Qué le pide Carlos a Suzuki?',
            'Que lo ayude mañana.',
            ['Que le escriba hoy.', 'Que lo espere en la estación.', 'Que hable despacio.'],
            ['ja-tetsudaimasu'],
            'Carlos le pide «あした ちょっと てつだって ください»: mañana ayúdame un poco.',
          ),
          ex.orderWords(
            'あした しゅくだい を てつだって ください',
            'Ayúdame mañana con la tarea, por favor.',
            ['ja-tetsudaimasu'],
            { id: 'ja.ex.bkqk64cp9i88o8' },
          ),
          ex.translateWrite(
            'Estoy usando el teléfono.',
            'でんわ を つかって います。',
            ['ja-denwa', 'ja-tsukaimasu'],
            {
              id: 'ja.ex.yqny0j6y7a2yqq',
              acceptedAnswers: ['いま でんわ を つかって います。', 'わたし は でんわ を つかって います。'],
            },
          ),
          ex.shortAnswer(
            'マリア さん は いま なに を して います か？',
            '¿Qué está haciendo María ahora? (Responde que está leyendo el periódico.)',
            'しんぶん を よんで います。',
            [
              'マリア さん は しんぶん を よんで います。',
              'マリア さん は いま しんぶん を よんで います。',
              'いま しんぶん を よんで います。',
            ],
            ['ja-shinbun', 'ja-yomimasu'],
            { id: 'ja.ex.1snybb4u5xlefk' },
          ),
        ],
      },
    ],
  },
};
