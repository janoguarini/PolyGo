import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U4 «La familia» (docs/DE_A1_A2.md): los miembros de la familia con su artículo
 * (der / die / das), mein / dein y meine / deine, haben con er / sie (er hat) y wir haben, y los
 * plurales de familia (Brüder, Schwestern, Kinder, Söhne, Töchter).
 * Contrastes: die Eltern = los padres (mamá y papá), die Geschwister = hermanos y hermanas, das Kind
 * es neutro. Cultura: Oma y Opa son las palabras cariñosas de todos los días; en la conversación se
 * dice más mein Mann / meine Frau que Ehemann / Ehefrau.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const FAMILIE = reading(
  'de.stim.a1-u4-familie',
  'post',
  'Max presenta a su familia en una red social.',
  [
    'Ich bin Max und ich bin dreißig Jahre alt.',
    'Ich bin verheiratet. Meine Ehefrau heißt Sophie.',
    'Wir haben zwei Kinder: Paul und Lena.',
    'Paul ist sieben und Lena ist vier.',
    'Meine Eltern wohnen in Hamburg.',
  ],
  { from: 'Max' },
);

const GROSSELTERN = dialogue(
  'de.stim.a1-u4-grosseltern',
  'Lukas le pregunta a Ana por su familia.',
  [
    ['Lukas', 'Ana, wo wohnt deine Familie?'],
    ['Ana', 'Meine Eltern wohnen in Madrid.'],
    ['Lukas', 'Und deine Oma und dein Opa?'],
    ['Ana', 'Sie wohnen in Buenos Aires. Mein Opa ist neunzig!'],
    ['Lukas', 'Und deine Oma?'],
    ['Ana', 'Sie ist achtzig.'],
  ],
  DE_A1_RATE,
);

export const DE_A1_U04: DeUnitDef = {
  names: ['Buenos Aires'],
  support: ['eine', 'einen', 'achtzig', 'neunzig'],
  unit: {
    position: 4,
    title: 'La familia',
    titleEn: 'Meine Familie',
    description:
      'Padres, hermanos, hijos, pareja y abuelos con su artículo; mein / meine, dein / deine; er hat y wir haben; plurales de familia.',
    emoji: '👨‍👩‍👧',
    objective:
      'Puedes presentar a tu familia, decir cómo se llaman, cuántos años tienen y dónde viven, y preguntar por la familia de otra persona.',
    grammar: {
      title: 'Mein / meine · er hat · wir haben',
      explanation:
        'Cada sustantivo tiene su artículo: der (masculino), die (femenino), das (neutro); die es también el artículo del plural. Mein (mi) y dein (tu) llevan -e con femenino y plural: mein Vater, meine Mutter, meine Eltern. Haben es irregular con er / sie: er hat; con wir: wir haben. Los plurales de familia cambian: Brüder (con ü), Schwestern, Kinder, Söhne, Töchter. Ojo con el género: das Kind es neutro.',
      examples: [
        { target: 'Mein Vater heißt Paul.', base: 'Mi padre se llama Paul.' },
        { target: 'Meine Eltern wohnen in Hamburg.', base: 'Mis padres viven en Hamburgo.' },
        { target: 'Wir haben zwei Kinder.', base: 'Tenemos dos hijos.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U4). Sin revisión nativa: revisar si Ehemann / Ehefrau suenan demasiado formales (se explica que en la conversación se dice mein Mann / meine Frau y se aceptan en las respuestas), «eine / einen» adelantados como apoyo antes de U5, y la traducción de das Kind (niño / hijo).',
    },
    words: [
      w(
        'de-familie',
        'die Familie',
        'la familia',
        'Meine Familie wohnt in Berlin.',
        'Mi familia vive en Berlín.',
        ['family'],
      ),
      w(
        'de-mutter',
        'die Mutter',
        'la madre',
        'Meine Mutter heißt Anna.',
        'Mi madre se llama Anna.',
        ['family'],
        { acceptedTranslations: ['la mamá'] },
      ),
      w(
        'de-vater',
        'der Vater',
        'el padre',
        'Mein Vater kommt aus Spanien.',
        'Mi padre es de España.',
        ['family'],
        { acceptedTranslations: ['el papá'] },
      ),
      w(
        'de-eltern',
        'die Eltern',
        'los padres',
        'Meine Eltern wohnen in Hamburg.',
        'Mis padres viven en Hamburgo.',
        ['family'],
      ),
      w('de-bruder', 'der Bruder', 'el hermano', 'Ich habe zwei Brüder.', 'Tengo dos hermanos.', [
        'family',
      ]),
      w(
        'de-schwester',
        'die Schwester',
        'la hermana',
        'Meine Schwester ist zwölf Jahre alt.',
        'Mi hermana tiene doce años.',
        ['family'],
      ),
      w(
        'de-geschwister',
        'die Geschwister',
        'los hermanos (y hermanas)',
        'Hast du Geschwister?',
        '¿Tienes hermanos?',
        ['family'],
      ),
      w('de-sohn', 'der Sohn', 'el hijo', 'Mein Sohn heißt Max.', 'Mi hijo se llama Max.', [
        'family',
      ]),
      w(
        'de-tochter',
        'die Tochter',
        'la hija',
        'Meine Tochter spricht Deutsch.',
        'Mi hija habla alemán.',
        ['family'],
      ),
      w(
        'de-kind',
        'das Kind',
        'el niño',
        'Wir haben drei Kinder.',
        'Tenemos tres hijos.',
        ['family'],
        {
          acceptedTranslations: ['la niña', 'el hijo o la hija'],
        },
      ),
      w(
        'de-ehemann',
        'der Ehemann',
        'el esposo',
        'Mein Ehemann heißt Jonas.',
        'Mi esposo se llama Jonas.',
        ['family'],
        { acceptedTranslations: ['el marido'] },
      ),
      w(
        'de-ehefrau',
        'die Ehefrau',
        'la esposa',
        'Meine Ehefrau kommt aus Argentinien.',
        'Mi esposa es de Argentina.',
        ['family'],
        { acceptedTranslations: ['la mujer (esposa)'] },
      ),
      w(
        'de-oma',
        'die Oma',
        'la abuela',
        'Meine Oma wohnt in München.',
        'Mi abuela vive en Múnich.',
        ['family'],
        { emoji: '👵' },
      ),
      w(
        'de-opa',
        'der Opa',
        'el abuelo',
        'Mein Opa spricht Spanisch.',
        'Mi abuelo habla español.',
        ['family'],
        { emoji: '👴' },
      ),
      w(
        'de-mein',
        'mein',
        'mi',
        'Mein Vater heißt Paul.',
        'Mi padre se llama Paul.',
        ['possessives'],
        {
          acceptedTexts: ['meine'],
        },
      ),
      w(
        'de-dein',
        'dein',
        'tu',
        'Wie heißt deine Mutter?',
        '¿Cómo se llama tu madre?',
        ['possessives'],
        { acceptedTexts: ['deine'] },
      ),
      w(
        'de-verheiratet',
        'verheiratet',
        'casado',
        'Ich bin verheiratet.',
        'Estoy casado.',
        ['family'],
        { acceptedTranslations: ['casada'] },
      ),
      w(
        'de-er-hat',
        'er hat',
        'él tiene',
        'Er hat zwei Kinder.',
        'Él tiene dos hijos.',
        ['verbs'],
        {
          acceptedTranslations: ['ella tiene'],
        },
      ),
      w('de-wir-haben', 'wir haben', 'tenemos', 'Wir haben eine Tochter.', 'Tenemos una hija.', [
        'verbs',
      ]),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Meine Familie',
        objective: 'Nombrar a los padres y usar mein / dein.',
        intro: {
          explanation:
            'Los sustantivos se aprenden con su artículo: der Vater (masculino), die Mutter (femenino); die es también el plural: die Eltern. Mein (mi) y dein (tu) llevan -e con femenino y plural: mein Vater, meine Mutter, meine Eltern; dein Vater, deine Mutter. Ojo: die Eltern son los padres, mamá y papá juntos; der Vater es sólo el padre.',
          examples: [
            { target: 'Mein Vater heißt Paul.', base: 'Mi padre se llama Paul.' },
            { target: 'Wie heißt deine Mutter?', base: '¿Cómo se llama tu madre?' },
          ],
        },
        takeaways: [
          'Nombras a tu familia con su artículo: der Vater, die Mutter, die Eltern.',
          'Usas mein / dein con masculino y meine / deine con femenino y plural.',
        ],
        exercises: [
          ex.translationChoice(
            'die Mutter',
            'la madre',
            ['el padre', 'los padres', 'la familia'],
            ['de-mutter'],
            { id: 'de.ex.olqyibybq1hjek' },
          ),
          ex.translationChoice(
            'die Eltern',
            'los padres',
            ['el padre', 'la madre', 'la familia'],
            ['de-eltern'],
            {
              id: 'de.ex.72h9dnz8imwue6',
              explanation: 'Die Eltern son mamá y papá juntos. El padre solo es der Vater.',
            },
          ),
          ex.matchPairs(
            [
              ['die Familie', 'la familia'],
              ['die Mutter', 'la madre'],
              ['der Vater', 'el padre'],
              ['die Eltern', 'los padres'],
            ],
            ['de-familie', 'de-mutter', 'de-vater', 'de-eltern'],
            { id: 'de.ex.2a94qn4400maht' },
          ),
          ex.listenChoice(
            'Wie heißt dein Vater?',
            ['Wie heißt deine Mutter?', 'Wie heißt mein Vater?', 'Wo wohnt dein Vater?'],
            ['de-dein', 'de-vater'],
            { id: 'de.ex.ymrcwdr72h1dat' },
          ),
          ex.fillBlank(
            '___ Vater heißt Paul.',
            'Mi padre se llama Paul.',
            'Mein',
            ['Meine', 'Ich', 'Bin'],
            ['de-mein', 'de-vater'],
            {
              id: 'de.ex.jzpt2ofqzrwak5',
              explanation: 'Vater es masculino (der Vater): mein Vater, sin -e.',
            },
          ),
          ex.fillBlank(
            '___ Mutter kommt aus Spanien.',
            'Mi madre es de España.',
            'Meine',
            ['Mein', 'Ich', 'Wir'],
            ['de-mein', 'de-mutter'],
            {
              id: 'de.ex.d0lsppkirfkt78',
              explanation: 'Mutter es femenino (die Mutter): meine Mutter, con -e.',
            },
          ),
          ex.fillBlank(
            'Meine ___ wohnen in Berlin.',
            'Mis padres viven en Berlín.',
            'Eltern',
            ['Vater', 'Mutter', 'Familie'],
            ['de-eltern'],
            {
              id: 'de.ex.aarrndr06ap5lc',
              skill: 'vocabulary',
              explanation: 'Wohnen (plural) pide un plural: meine Eltern wohnen.',
            },
          ),
          ex.orderWords(
            'Meine Familie wohnt in Hamburg.',
            'Mi familia vive en Hamburgo.',
            ['de-familie', 'de-mein'],
            { id: 'de.ex.0gdbxc0yholcp7' },
          ),
          ex.translateWrite(
            'Mi madre se llama Lena.',
            'Meine Mutter heißt Lena.',
            ['de-mein', 'de-mutter'],
            { id: 'de.ex.lwxezl3iofv4n9', acceptedAnswers: ['Meine Mutter heisst Lena.'] },
          ),
          ex.shortAnswer(
            'Wie heißt deine Mutter?',
            '¿Cómo se llama tu madre? (Responde que se llama Ana.)',
            'Meine Mutter heißt Ana.',
            ['Meine Mutter heisst Ana.', 'Sie heißt Ana.', 'Sie heisst Ana.'],
            ['de-mein', 'de-mutter', 'de-dein'],
            { id: 'de.ex.fwzgrrsy0wx61p' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Hast du Geschwister?',
        objective: 'Hablar de hermanos y hermanas, con er hat.',
        intro: {
          explanation:
            'Die Geschwister son los hermanos en general, varones y mujeres; der Bruder es el hermano y die Schwester, la hermana. Los plurales cambian: zwei Brüder (con ü), zwei Schwestern. Con er / sie, haben es irregular: er hat, sie hat. Para «un / una» se dice einen Bruder y eine Schwester (lo verás en detalle en la unidad 5).',
          examples: [
            {
              target: 'Hast du Geschwister? — Ja, ich habe zwei Brüder.',
              base: '¿Tienes hermanos? — Sí, tengo dos hermanos.',
            },
            { target: 'Lena hat eine Schwester.', base: 'Lena tiene una hermana.' },
          ],
        },
        takeaways: [
          'Preguntas hast du Geschwister? y respondes con Brüder o Schwestern.',
          'Usas er / sie hat para la tercera persona.',
        ],
        exercises: [
          ex.translationChoice(
            'die Geschwister',
            'los hermanos (y hermanas)',
            ['las hermanas', 'los padres', 'los abuelos'],
            ['de-geschwister'],
            { id: 'de.ex.vqpmcnepqae61s' },
          ),
          ex.translationChoice(
            'die Schwester',
            'la hermana',
            ['el hermano', 'la madre', 'la familia'],
            ['de-schwester'],
            { id: 'de.ex.urdevudj838b1x' },
          ),
          ex.matchPairs(
            [
              ['der Bruder', 'el hermano'],
              ['die Schwester', 'la hermana'],
              ['die Geschwister', 'los hermanos (y hermanas)'],
              ['er hat', 'él tiene'],
            ],
            ['de-bruder', 'de-schwester', 'de-geschwister', 'de-er-hat'],
            { id: 'de.ex.d5oli9e4w5use1' },
          ),
          ex.listenChoice(
            'Ich habe zwei Brüder.',
            ['Ich habe zwei Schwestern.', 'Er hat zwei Brüder.', 'Ich habe drei Brüder.'],
            ['de-bruder', 'de-ich-habe'],
            { id: 'de.ex.xvkt6g1j0x9pti' },
          ),
          ex.fillBlank(
            'Hast du ___?',
            '¿Tienes hermanos?',
            'Geschwister',
            ['Bruder', 'Schwester', 'Eltern'],
            ['de-geschwister'],
            {
              id: 'de.ex.mo88axcevx6tty',
              skill: 'vocabulary',
              explanation: 'Para preguntar por hermanos y hermanas a la vez: Geschwister.',
            },
          ),
          ex.fillBlank(
            'Max ___ eine Schwester.',
            'Max tiene una hermana.',
            'hat',
            ['habe', 'hast', 'ist'],
            ['de-er-hat', 'de-schwester'],
            { id: 'de.ex.mr7npta74injd4', explanation: 'Con er / sie (o un nombre): hat.' },
          ),
          ex.fillBlank(
            'Ich habe zwei ___.',
            'Tengo dos hermanos (varones).',
            'Brüder',
            ['Schwester', 'Vater', 'Mutter'],
            ['de-bruder'],
            {
              id: 'de.ex.xvil40gsz6s3wu',
              explanation: 'Con zwei va el plural: der Bruder → zwei Brüder, con diéresis.',
            },
          ),
          ex.orderWords(
            'Sie hat einen Bruder.',
            'Ella tiene un hermano.',
            ['de-er-hat', 'de-bruder'],
            { id: 'de.ex.tj7g498wztetof' },
          ),
          ex.translateWrite(
            'Tengo un hermano y una hermana.',
            'Ich habe einen Bruder und eine Schwester.',
            ['de-bruder', 'de-schwester'],
            { id: 'de.ex.wniqu0qkzcve3t' },
          ),
          ex.shortAnswer(
            'Hast du Geschwister?',
            '¿Tienes hermanos? (Responde que sí, que tienes dos hermanas.)',
            'Ja, ich habe zwei Schwestern.',
            ['Ja. Ich habe zwei Schwestern.', 'Ja, zwei Schwestern.'],
            ['de-schwester', 'de-geschwister'],
            { id: 'de.ex.qte2vbhaxajk4f' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Söhne, Töchter, Kinder',
        objective: 'Hablar de hijos e hijas, con wir haben.',
        intro: {
          explanation:
            'Das Kind (el niño, también el hijo o la hija) es neutro, con das, y su plural es die Kinder: wir haben zwei Kinder (tenemos dos hijos). Der Sohn (el hijo) y die Tochter (la hija) cambian en plural: Söhne, Töchter. Wir haben es tenemos. Curiosidad: Kindergarten, «jardín de niños», es una palabra alemana.',
          examples: [
            { target: 'Wir haben zwei Kinder.', base: 'Tenemos dos hijos.' },
            { target: 'Mein Sohn ist zehn Jahre alt.', base: 'Mi hijo tiene diez años.' },
          ],
        },
        takeaways: [
          'Hablas de tus hijos con der Sohn, die Tochter y die Kinder.',
          'Dices lo que tienen tú y otros con wir haben.',
        ],
        exercises: [
          ex.translationChoice(
            'die Tochter',
            'la hija',
            ['el hijo', 'la hermana', 'la madre'],
            ['de-tochter'],
            { id: 'de.ex.wnsh04gofm4vg5' },
          ),
          ex.translationChoice(
            'das Kind',
            'el niño',
            ['el padre', 'la hija', 'el abuelo'],
            ['de-kind'],
            {
              id: 'de.ex.k0a1n2gmkhl0av',
              explanation: 'Das Kind es neutro: el niño o la niña, y también el hijo o la hija.',
            },
          ),
          ex.matchPairs(
            [
              ['der Sohn', 'el hijo'],
              ['die Tochter', 'la hija'],
              ['das Kind', 'el niño'],
              ['wir haben', 'tenemos'],
            ],
            ['de-sohn', 'de-tochter', 'de-kind', 'de-wir-haben'],
            { id: 'de.ex.4b2utjdfra5w1c' },
          ),
          ex.listenChoice(
            'Wir haben drei Kinder.',
            ['Wir haben zwei Kinder.', 'Er hat drei Kinder.', 'Wir haben drei Söhne.'],
            ['de-wir-haben', 'de-kind'],
            { id: 'de.ex.792pobgpepp1ny' },
          ),
          ex.fillBlank(
            'Wir ___ zwei Töchter.',
            'Tenemos dos hijas.',
            'haben',
            ['hat', 'habe', 'hast'],
            ['de-wir-haben', 'de-tochter'],
            { id: 'de.ex.6v1k8w6226t3el', explanation: 'Con wir: wir haben.' },
          ),
          ex.fillBlank(
            'Mein ___ ist zwölf Jahre alt.',
            'Mi hijo tiene doce años.',
            'Sohn',
            ['Tochter', 'Kinder', 'Mutter'],
            ['de-sohn', 'de-mein'],
            {
              id: 'de.ex.juxwakp9a4ltjd',
              explanation: 'Mein sin -e va con un masculino: der Sohn → mein Sohn.',
            },
          ),
          ex.fillBlank(
            'Frau Müller hat drei ___.',
            'La señora Müller tiene tres hijos.',
            'Kinder',
            ['Kind', 'Sohn', 'Tochter'],
            ['de-kind', 'de-er-hat'],
            { id: 'de.ex.jgr61dg2bhyk2q', explanation: 'Plural de das Kind: die Kinder.' },
          ),
          ex.orderWords('Mein Sohn heißt Max.', 'Mi hijo se llama Max.', ['de-sohn', 'de-mein'], {
            id: 'de.ex.94xvlm2b52hnil',
          }),
          ex.translateWrite(
            'Tenemos un hijo y una hija.',
            'Wir haben einen Sohn und eine Tochter.',
            ['de-wir-haben', 'de-sohn', 'de-tochter'],
            { id: 'de.ex.mqro9xjjyu7s2h' },
          ),
          ex.shortAnswer(
            'Hast du Kinder?',
            '¿Tienes hijos? (Responde que sí, que tienes un hijo.)',
            'Ja, ich habe einen Sohn.',
            ['Ja. Ich habe einen Sohn.', 'Ja, einen Sohn.'],
            ['de-sohn', 'de-kind'],
            { id: 'de.ex.u13fsd9x06jadb' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Ich bin verheiratet',
        objective: 'Hablar de la pareja y decir si estás casado.',
        intro: {
          explanation:
            'Verheiratet es casado o casada: no cambia (ich bin verheiratet). Der Ehemann es el esposo y die Ehefrau, la esposa; en la conversación diaria se dice más mein Mann y meine Frau (Frau es mujer, esposa y señora). Preguntar Bist du verheiratet? es algo personal: con alguien que recién conoces, mejor no.',
          examples: [
            { target: 'Ich bin verheiratet.', base: 'Estoy casado.' },
            { target: 'Mein Ehemann heißt Jonas.', base: 'Mi esposo se llama Jonas.' },
          ],
        },
        takeaways: [
          'Dices si estás casado con ich bin (nicht) verheiratet.',
          'Presentas a tu pareja con mein Ehemann / meine Ehefrau.',
        ],
        exercises: [
          ex.translationChoice(
            'verheiratet',
            'casado',
            ['hermano', 'padre', 'niño'],
            ['de-verheiratet'],
            { id: 'de.ex.0aoydsr3a1p2mr' },
          ),
          ex.translationChoice(
            'die Ehefrau',
            'la esposa',
            ['la hermana', 'la hija', 'la madre'],
            ['de-ehefrau'],
            { id: 'de.ex.wyjqqx3l0wc9i8' },
          ),
          ex.matchPairs(
            [
              ['der Ehemann', 'el esposo'],
              ['die Ehefrau', 'la esposa'],
              ['verheiratet', 'casado'],
              ['die Eltern', 'los padres'],
            ],
            ['de-ehemann', 'de-ehefrau', 'de-verheiratet', 'de-eltern'],
            { id: 'de.ex.gd6c7a4y8fewo7' },
          ),
          ex.listenChoice(
            'Ich bin nicht verheiratet.',
            ['Ich bin verheiratet.', 'Bist du verheiratet?', 'Er ist nicht verheiratet.'],
            ['de-verheiratet', 'de-nicht'],
            { id: 'de.ex.gligjjqbe9elhl' },
          ),
          ex.fillBlank(
            'Ich bin ___. Meine Ehefrau heißt Lena.',
            'Estoy casado. Mi esposa se llama Lena.',
            'verheiratet',
            ['Ehemann', 'Vater', 'Eltern'],
            ['de-verheiratet', 'de-ehefrau'],
            { id: 'de.ex.2hu3ef9ow2h7lx', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Mein ___ kommt aus Deutschland.',
            'Mi esposo es de Alemania.',
            'Ehemann',
            ['Ehefrau', 'Mutter', 'Schwester'],
            ['de-ehemann', 'de-mein'],
            {
              id: 'de.ex.f2hwmabdhi6bon',
              explanation: 'Mein sin -e va con masculino: der Ehemann → mein Ehemann.',
            },
          ),
          question(
            'de.ex.h25ecni1ml08ou',
            FAMILIE,
            '¿Cómo se llama la esposa de Max?',
            'Sophie.',
            ['Lena.', 'Anna.', 'No lo dice.'],
            ['de-ehefrau', 'de-verheiratet'],
            'Max escribe «Meine Ehefrau heißt Sophie». Lena es su hija.',
          ),
          question(
            'de.ex.imduzhxttrhxrx',
            FAMILIE,
            '¿Cuántos años tiene Lena?',
            '4.',
            ['7.', '30.', '14.'],
            ['de-kind', 'de-wir-haben'],
            'Max escribe «Paul ist sieben und Lena ist vier».',
          ),
          ex.translateWrite(
            'Estoy casada. Mi esposo se llama Paul.',
            'Ich bin verheiratet. Mein Ehemann heißt Paul.',
            ['de-verheiratet', 'de-ehemann'],
            {
              id: 'de.ex.p02wi3wy9bnm4r',
              acceptedAnswers: [
                'Ich bin verheiratet. Mein Ehemann heisst Paul.',
                'Ich bin verheiratet. Mein Mann heißt Paul.',
                'Ich bin verheiratet. Mein Mann heisst Paul.',
              ],
            },
          ),
          ex.shortAnswer(
            'Bist du verheiratet?',
            '¿Estás casado? (Responde que sí y que tu esposa se llama Anna.)',
            'Ja, ich bin verheiratet. Meine Ehefrau heißt Anna.',
            [
              'Ja, ich bin verheiratet. Meine Ehefrau heisst Anna.',
              'Ja. Meine Ehefrau heißt Anna.',
              'Ja, ich bin verheiratet. Meine Frau heißt Anna.',
              'Ja, meine Frau heißt Anna.',
            ],
            ['de-verheiratet', 'de-ehefrau'],
            { id: 'de.ex.6omd6b2k014eyr' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Oma und Opa',
        objective: 'Hablar de los abuelos y repasar la familia.',
        intro: {
          explanation:
            'Die Oma (la abuela) y der Opa (el abuelo) son las palabras de todos los días; Großmutter y Großvater suenan más formales. Repaso: mein / dein con masculino (mein Opa), meine / deine con femenino y plural (meine Oma, deine Eltern), y haben: ich habe, du hast, er / sie hat, wir haben.',
          examples: [
            { target: 'Meine Oma wohnt in München.', base: 'Mi abuela vive en Múnich.' },
            {
              target: 'Mein Opa spricht Deutsch und Spanisch.',
              base: 'Mi abuelo habla alemán y español.',
            },
          ],
        },
        takeaways: [
          'Hablas de tus abuelos con die Oma y der Opa.',
          'Presentas a toda tu familia con mein / meine y haben.',
        ],
        exercises: [
          ex.translationChoice(
            'die Oma',
            'la abuela',
            ['la madre', 'la hija', 'el abuelo'],
            ['de-oma'],
            {
              id: 'de.ex.i9h2qd2lg0tf4n',
            },
          ),
          ex.matchPairs(
            [
              ['die Oma', 'la abuela'],
              ['der Opa', 'el abuelo'],
              ['der Sohn', 'el hijo'],
              ['die Geschwister', 'los hermanos (y hermanas)'],
            ],
            ['de-oma', 'de-opa', 'de-sohn', 'de-geschwister'],
            { id: 'de.ex.17ev7avld2kl7l' },
          ),
          ex.listenChoice(
            'Mein Opa wohnt in Hamburg.',
            [
              'Meine Oma wohnt in Hamburg.',
              'Mein Opa kommt aus Hamburg.',
              'Dein Opa wohnt in Hamburg.',
            ],
            ['de-opa', 'de-mein'],
            { id: 'de.ex.i2pinpx2k4r1ti' },
          ),
          question(
            'de.ex.1rjs4ez3603xvw',
            GROSSELTERN,
            '¿Dónde viven los abuelos de Ana?',
            'En Buenos Aires.',
            ['En Madrid.', 'En Múnich.', 'No lo dice.'],
            ['de-oma', 'de-opa'],
            'Ana dice «Sie wohnen in Buenos Aires». En Madrid viven sus padres.',
          ),
          question(
            'de.ex.t44ju0g2p6sv6p',
            GROSSELTERN,
            '¿Cuántos años tiene el abuelo de Ana?',
            '90.',
            ['80.', '19.', '9.'],
            ['de-opa'],
            'Ana dice «Mein Opa ist neunzig»: neun + -zig, 90. Su abuela tiene achtzig (80).',
          ),
          ex.fillBlank(
            'Wie heißt ___ Oma?',
            '¿Cómo se llama tu abuela?',
            'deine',
            ['dein', 'mein', 'du'],
            ['de-dein', 'de-oma'],
            {
              id: 'de.ex.fmvoy7nhaslukb',
              explanation: 'Oma es femenino (die Oma): deine Oma, con -e.',
            },
          ),
          ex.fillBlank(
            'Mein Opa ___ drei Kinder.',
            'Mi abuelo tiene tres hijos.',
            'hat',
            ['habe', 'haben', 'ist'],
            ['de-er-hat', 'de-opa'],
            { id: 'de.ex.422irwox8r7jt3', explanation: 'Mein Opa es él (er): er hat.' },
          ),
          ex.orderWords(
            'Meine Oma spricht Deutsch.',
            'Mi abuela habla alemán.',
            ['de-oma', 'de-mein'],
            { id: 'de.ex.87s47q90m03iqx' },
          ),
          ex.translateWrite(
            'Mi abuelo se llama Paul y mi abuela se llama Anna.',
            'Mein Opa heißt Paul und meine Oma heißt Anna.',
            ['de-opa', 'de-oma', 'de-mein'],
            {
              id: 'de.ex.6op71r39ajcau4',
              acceptedAnswers: ['Mein Opa heisst Paul und meine Oma heisst Anna.'],
            },
          ),
          ex.shortAnswer(
            'Wo wohnt deine Oma?',
            '¿Dónde vive tu abuela? (Responde que vive en Berlín.)',
            'Meine Oma wohnt in Berlin.',
            ['Sie wohnt in Berlin.', 'In Berlin.', 'Meine Oma wohnt in Berlin!'],
            ['de-oma', 'de-mein', 'de-dein'],
            { id: 'de.ex.wpzi6ygmlg8nmm' },
          ),
        ],
      },
    ],
  },
};
