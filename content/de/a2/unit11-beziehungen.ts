import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U11 «Rutina y relaciones» (docs/DE_A1_A2.md): verbos reflexivos (sich freuen, sich
 * ärgern, sich treffen, sich ausruhen, sich verlieben, sich streiten) con mich / dich / sich / uns,
 * sich freuen auf (lo que viene) frente a sich freuen über (lo que ya pasó o ya tienes), sich
 * verlieben in (en español «de»), der Freund (amigo o novio) y las preposiciones de lugar auf,
 * unter, neben, zwischen, hinter + dativo a la pregunta wo? (dem Tisch, der Tür).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const TREFFEN = dialogue(
  'de.stim.a2-u11-treffen',
  'Lena llama a su amigo Jonas para el fin de semana.',
  [
    ['Lena', 'Hallo, Jonas! Hast du am Samstag Zeit?'],
    ['Jonas', 'Ja. Am Samstag muss ich nicht arbeiten.'],
    ['Lena', 'Schön! Wir treffen uns mit Mia und Tom vor dem Kino.'],
    ['Jonas', 'Um wie viel Uhr?'],
    ['Lena', 'Um sieben. Und am Sonntag? Hast du dann auch Zeit?'],
    ['Jonas', 'Nein, am Sonntag ruhe ich mich aus. Ich bin sehr müde.'],
  ],
);

const NACHBARN = reading(
  'de.stim.a2-u11-nachbarn',
  'post',
  'Sara escribe en una red social sobre sus vecinos y su novio.',
  [
    'Ich wohne seit drei Jahren in Berlin.',
    'Meine Nachbarn heißen Paul und Emma. Sie sind seit zehn Jahren verheiratet.',
    'Sie streiten sich nie und sie kochen oft zusammen. Das ist schön!',
    'Mein Freund Tom und ich streiten uns oft. Aber zusammen sind wir sehr glücklich!',
  ],
  { from: 'Sara' },
);

const SCHLUESSEL = dialogue(
  'de.stim.a2-u11-schluessel',
  'Tom tiene que salir y no encuentra la llave. Mia lo ayuda.',
  [
    ['Tom', 'Mia, wo ist mein Schlüssel? Ich muss jetzt gehen!'],
    ['Mia', 'Ist er auf dem Tisch?'],
    ['Tom', 'Nein, auf dem Tisch ist er nicht.'],
    ['Mia', 'Und unter dem Bett? Oder hinter der Tür?'],
    ['Tom', 'Nein! Ich ärgere mich so!'],
    ['Mia', 'Ärgere dich nicht. Hier ist er, zwischen dem Handy und der Tasche!'],
    ['Tom', 'Danke, Mia!'],
  ],
);

export const DE_A2_U11: DeUnitDef = {
  names: ['Lena', 'Jonas', 'Mia', 'Tom', 'Sara', 'Paul', 'Emma', 'Berlin'],
  support: ['über', 'ruhe', 'trifft', 'gestritten', 'liegen'],
  unit: {
    position: 11,
    title: 'Rutina y relaciones',
    titleEn: 'Wir treffen uns!',
    description:
      'Verbos reflexivos (sich freuen, sich treffen, sich ärgern), amigos, vecinos y pareja, y dónde están las cosas: auf, unter, neben, zwischen, hinter.',
    emoji: '💞',
    objective:
      'Puedes contar cómo te sientes y con quién te encuentras, hablar de tus amigos, vecinos y pareja, y decir dónde está algo.',
    grammar: {
      title: 'Verbos reflexivos · preposiciones de lugar + dativo',
      explanation:
        'Los verbos reflexivos llevan un pronombre, como en español: ich freue mich (me alegro), du freust dich, er / sie freut sich, wir freuen uns. Ojo con las preposiciones: sich freuen auf es esperar con ganas algo que viene; sich freuen über, alegrarse por algo que ya pasó o ya tienes; sich verlieben in es enamorarse «de». Para decir dónde está algo (wo?), auf, unter, neben, zwischen y hinter van con dativo: der / das → dem (auf dem Tisch), die → der (neben der Tür).',
      examples: [
        {
          target: 'Ich freue mich auf das Wochenende.',
          base: 'Tengo ganas de que llegue el fin de semana.',
        },
        { target: 'Wir treffen uns vor dem Kino.', base: 'Nos encontramos delante del cine.' },
        { target: 'Das Handy liegt auf dem Tisch.', base: 'El celular está sobre la mesa.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U11). Sin revisión nativa: revisar «sich freuen auf / über» (explicado como ganas de lo que viene / alegría por lo que ya pasó), «mein Freund» = novio, el uso de «liegen» frente a «sein» para objetos y si «Wir treffen uns hinter dem Bahnhof» suena natural como punto de encuentro.',
    },
    words: [
      w(
        'de-sich-freuen',
        'sich freuen',
        'alegrarse',
        'Ich freue mich auf das Wochenende.',
        'Tengo ganas de que llegue el fin de semana.',
        ['reflexive', 'feelings'],
        { emoji: '😊', acceptedTranslations: ['estar contento', 'tener ganas'] },
      ),
      w(
        'de-sich-treffen',
        'sich treffen',
        'encontrarse',
        'Wir treffen uns um sieben Uhr.',
        'Nos encontramos a las siete.',
        ['reflexive', 'relationships'],
        { acceptedTranslations: ['verse', 'quedar'] },
      ),
      w(
        'de-sich-verlieben',
        'sich verlieben',
        'enamorarse',
        'Ich habe mich in meinen Nachbarn verliebt.',
        'Me enamoré de mi vecino.',
        ['reflexive', 'relationships'],
        { emoji: '😍' },
      ),
      w(
        'de-sich-argern',
        'sich ärgern',
        'enojarse',
        'Er ärgert sich über den Regen.',
        'Se enoja por la lluvia.',
        ['reflexive', 'feelings'],
        {
          emoji: '😠',
          acceptedTranslations: ['enfadarse', 'molestarse'],
          acceptedTexts: ['sich aergern'],
        },
      ),
      w(
        'de-sich-ausruhen',
        'sich ausruhen',
        'descansar',
        'Am Sonntag ruhe ich mich aus.',
        'El domingo descanso.',
        ['reflexive', 'routine'],
      ),
      w(
        'de-uns',
        'uns',
        'nos',
        'Wir freuen uns auf die Party.',
        'Tenemos ganas de que llegue la fiesta.',
        ['pronouns'],
        { acceptedTranslations: ['a nosotros'] },
      ),
      w(
        'de-freund',
        'der Freund',
        'el amigo',
        'Heute treffe ich mich mit einem Freund.',
        'Hoy me encuentro con un amigo.',
        ['relationships'],
        { acceptedTranslations: ['el novio'] },
      ),
      w(
        'de-nachbar',
        'der Nachbar',
        'el vecino',
        'Mein Nachbar ist sehr nett.',
        'Mi vecino es muy amable.',
        ['relationships'],
      ),
      w(
        'de-beziehung',
        'die Beziehung',
        'la relación',
        'Wir sind seit zwei Jahren in einer Beziehung.',
        'Estamos en una relación desde hace dos años.',
        ['relationships'],
      ),
      w(
        'de-heiraten',
        'heiraten',
        'casarse',
        'Wir möchten bald heiraten.',
        'Queremos casarnos pronto.',
        ['relationships'],
        { emoji: '💍' },
      ),
      w(
        'de-auf',
        'auf',
        'sobre',
        'Das Handy liegt auf dem Tisch.',
        'El celular está sobre la mesa.',
        ['places'],
        { acceptedTranslations: ['encima de'] },
      ),
      w(
        'de-unter',
        'unter',
        'debajo de',
        'Die Katze ist unter dem Bett.',
        'El gato está debajo de la cama.',
        ['places'],
        { acceptedTranslations: ['bajo'] },
      ),
      w(
        'de-neben',
        'neben',
        'al lado de',
        'Der Stuhl ist neben der Tür.',
        'La silla está al lado de la puerta.',
        ['places'],
        { acceptedTranslations: ['junto a'] },
      ),
      w(
        'de-zwischen',
        'zwischen',
        'entre',
        'Die Apotheke ist zwischen der Post und der Bank.',
        'La farmacia está entre el correo y el banco.',
        ['places'],
      ),
      w(
        'de-hinter',
        'hinter',
        'detrás de',
        'Der Garten ist hinter dem Haus.',
        'El jardín está detrás de la casa.',
        ['places'],
      ),
      w(
        'de-sich-streiten',
        'sich streiten',
        'pelearse',
        'Sie streiten sich nie.',
        'Nunca se pelean.',
        ['reflexive', 'relationships'],
        { acceptedTranslations: ['discutir'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ich freue mich!',
        objective: 'Decir qué te alegra y qué te enoja con verbos reflexivos.',
        intro: {
          explanation:
            'Sich freuen (alegrarse) y sich ärgern (enojarse) llevan pronombre, como en español: ich freue mich, du freust dich, er / sie freut sich, wir freuen uns. Con auf hablas de algo que viene y esperas con ganas (ich freue mich auf das Wochenende); con über, de algo que ya pasó o ya tienes (ich freue mich über das Geschenk). Sich ärgern über es enojarse por algo.',
          examples: [
            {
              target: 'Wir freuen uns auf die Party.',
              base: 'Tenemos ganas de que llegue la fiesta.',
            },
            { target: 'Er ärgert sich über den Regen.', base: 'Se enoja por la lluvia.' },
          ],
        },
        takeaways: [
          'Usas mich, dich, sich y uns con los verbos reflexivos.',
          'Distingues sich freuen auf (lo que viene) de sich freuen über (lo que ya pasó).',
        ],
        exercises: [
          ex.translationChoice(
            'sich freuen',
            'alegrarse',
            ['enojarse', 'descansar', 'encontrarse'],
            ['de-sich-freuen'],
            { id: 'de.ex.p4gt5h1xe0iy4i' },
          ),
          ex.translationChoice(
            'sich ärgern',
            'enojarse',
            ['alegrarse', 'casarse', 'enamorarse'],
            ['de-sich-argern'],
            { id: 'de.ex.t2ko8jgozjwnu2' },
          ),
          ex.matchPairs(
            [
              ['ich freue mich', 'me alegro'],
              ['du freust dich', 'te alegras'],
              ['wir freuen uns', 'nos alegramos'],
              ['er ärgert sich', 'se enoja'],
            ],
            ['de-sich-freuen', 'de-uns', 'de-sich-argern'],
            { id: 'de.ex.4hx0gbu4wk5pz2' },
          ),
          ex.listenChoice(
            'Ich freue mich auf das Wochenende.',
            [
              'Ich freue mich über das Geschenk.',
              'Wir freuen uns auf das Wochenende.',
              'Ich ärgere mich über das Wochenende.',
            ],
            ['de-sich-freuen'],
            { id: 'de.ex.t2gmu8n849vzr7' },
          ),
          ex.fillBlank(
            'Wir freuen ___ auf die Party.',
            'Tenemos ganas de que llegue la fiesta.',
            'uns',
            ['mich', 'dich', 'sich'],
            ['de-uns', 'de-sich-freuen'],
            { id: 'de.ex.0a6fhadfozo2mj', explanation: 'Con wir, el pronombre reflexivo es uns.' },
          ),
          ex.fillBlank(
            'Ich freue mich ___ das Geschenk. Danke!',
            'Me alegra mucho el regalo. ¡Gracias!',
            'über',
            ['auf', 'mit', 'in'],
            ['de-sich-freuen'],
            {
              id: 'de.ex.4cq3qocvmy2q44',
              explanation:
                'El regalo ya está aquí: sich freuen über. Con auf se habla de algo que todavía viene.',
            },
          ),
          ex.fillBlank(
            'Freust du ___ auf den Urlaub?',
            '¿Tienes ganas de que lleguen las vacaciones?',
            'dich',
            ['mich', 'uns', 'sich'],
            ['de-sich-freuen'],
            { id: 'de.ex.u7c7qwm7vkyrtc', explanation: 'Con du, el pronombre reflexivo es dich.' },
          ),
          ex.orderWords(
            'Er ärgert sich über den Regen.',
            'Se enoja por la lluvia.',
            ['de-sich-argern'],
            {
              id: 'de.ex.gt3kadh9zgdq0w',
            },
          ),
          ex.translateWrite(
            'Tengo ganas de que llegue el fin de semana.',
            'Ich freue mich auf das Wochenende.',
            ['de-sich-freuen'],
            { id: 'de.ex.odq764s1hmd8b0', acceptedAnswers: ['Ich freue mich aufs Wochenende.'] },
          ),
          ex.shortAnswer(
            'Ärgerst du dich oft?',
            '¿Te enojas a menudo? (Responde que no, que nunca te enojas.)',
            'Nein, ich ärgere mich nie.',
            ['Nein, ich ärgere mich nie!', 'Nein, nie.', 'Nein. Ich ärgere mich nie.'],
            ['de-sich-argern'],
            { id: 'de.ex.u4016vg2ivpvna' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Wir treffen uns',
        objective: 'Quedar con alguien y decir cuándo descansas.',
        intro: {
          explanation:
            'Sich treffen es encontrarse con alguien: wir treffen uns um sieben (nos encontramos a las siete), ich treffe mich mit Lena. Con er / sie cambia la vocal: er trifft sich. Sich ausruhen (descansar) es separable: ich ruhe mich aus, con aus al final. Ojo: mein Freund suele ser «mi novio»; para «un amigo» se dice ein Freund (von mir).',
          examples: [
            { target: 'Wir treffen uns vor dem Kino.', base: 'Nos encontramos delante del cine.' },
            { target: 'Am Sonntag ruhe ich mich aus.', base: 'El domingo descanso.' },
          ],
        },
        takeaways: [
          'Quedas con alguien con sich treffen (mit + persona).',
          'Dices que descansas con ich ruhe mich aus, con aus al final.',
        ],
        exercises: [
          ex.translationChoice(
            'sich treffen',
            'encontrarse',
            ['descansar', 'alegrarse', 'enojarse'],
            ['de-sich-treffen'],
            { id: 'de.ex.lb1qx03q6tm4c3' },
          ),
          ex.translationChoice(
            'sich ausruhen',
            'descansar',
            ['enamorarse', 'encontrarse', 'casarse'],
            ['de-sich-ausruhen'],
            { id: 'de.ex.nx4t0hg6a5lv8j' },
          ),
          ex.translationChoice(
            'der Freund',
            'el amigo',
            ['el vecino', 'el hermano', 'el jefe'],
            ['de-freund'],
            {
              id: 'de.ex.li5psj01xcrp7n',
              explanation:
                'Der Freund es el amigo, pero mein Freund suele entenderse como «mi novio». Un amigo: ein Freund von mir.',
            },
          ),
          ex.listenChoice(
            'Wir treffen uns um halb acht.',
            [
              'Wir treffen uns um elf Uhr.',
              'Wir treffen uns am Montag.',
              'Ich treffe mich um halb acht.',
            ],
            ['de-sich-treffen', 'de-uns'],
            { id: 'de.ex.cxhfyn3sy8ldtb' },
          ),
          ex.fillBlank(
            'Am Sonntag ruhe ich mich ___.',
            'El domingo descanso.',
            'aus',
            ['auf', 'in', 'mit'],
            ['de-sich-ausruhen'],
            {
              id: 'de.ex.pqv12peml51ii0',
              explanation: 'Sich ausruhen es separable: ruhe va en segundo lugar y aus, al final.',
            },
          ),
          ex.fillBlank(
            'Sie ___ sich oft mit ihrer Schwester.',
            'Ella se encuentra a menudo con su hermana.',
            'trifft',
            ['treffe', 'treffen', 'trefft'],
            ['de-sich-treffen'],
            {
              id: 'de.ex.29cq8n5zynhc2c',
              explanation: 'Con er / sie, treffen cambia la vocal: sie trifft.',
            },
          ),
          question(
            'de.ex.phzwsnka64i8zt',
            TREFFEN,
            '¿Dónde se encuentran el sábado?',
            'Delante del cine.',
            ['En el parque.', 'En casa de Lena.', 'En la estación.'],
            ['de-sich-treffen'],
            'Lena dice «Wir treffen uns mit Mia und Tom vor dem Kino».',
          ),
          question(
            'de.ex.lt6h3gu12h5drx',
            TREFFEN,
            '¿Qué hace Jonas el domingo?',
            'Descansa, porque está muy cansado.',
            ['Trabaja.', 'Se encuentra con Mia y Tom.', 'Va al cine con Lena.'],
            ['de-sich-ausruhen'],
            'Jonas responde «Am Sonntag ruhe ich mich aus. Ich bin sehr müde».',
          ),
          ex.translateWrite(
            'Hoy me encuentro con un amigo.',
            'Heute treffe ich mich mit einem Freund.',
            ['de-sich-treffen', 'de-freund'],
            {
              id: 'de.ex.31cfz93l70n7bi',
              acceptedAnswers: [
                'Ich treffe mich heute mit einem Freund.',
                'Heute treffe ich einen Freund.',
                'Ich treffe heute einen Freund.',
              ],
            },
          ),
          ex.shortAnswer(
            'Hast du am Sonntag Zeit?',
            '¿Tienes tiempo el domingo? (Responde que no, que el domingo descansas.)',
            'Nein, am Sonntag ruhe ich mich aus.',
            [
              'Nein, am Sonntag ruhe ich mich aus!',
              'Nein. Am Sonntag ruhe ich mich aus.',
              'Nein, ich ruhe mich am Sonntag aus.',
            ],
            ['de-sich-ausruhen'],
            { id: 'de.ex.8x2we9tj0kuvi8' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Freunde, Nachbarn, Liebe',
        objective: 'Hablar de vecinos y de la pareja: enamorarse, pelearse, casarse.',
        intro: {
          explanation:
            'Der Nachbar es el vecino; la vecina, die Nachbarin. Para la pareja: die Beziehung (la relación), sich verlieben in (enamorarse de: en alemán se dice in, no von), sich streiten (pelearse) y heiraten (casarse), que no es reflexivo: wir möchten heiraten. En pasado: wir haben uns gestritten.',
          examples: [
            { target: 'Mein Nachbar ist sehr nett.', base: 'Mi vecino es muy amable.' },
            {
              target: 'Ich habe mich in meinen Nachbarn verliebt.',
              base: 'Me enamoré de mi vecino.',
            },
          ],
        },
        takeaways: [
          'Hablas de tu pareja con Beziehung, sich verlieben in y heiraten.',
          'Cuentas una pelea con sich streiten: wir haben uns gestritten.',
        ],
        exercises: [
          ex.translationChoice(
            'der Nachbar',
            'el vecino',
            ['el amigo', 'el jefe', 'el hermano'],
            ['de-nachbar'],
            { id: 'de.ex.f3op4gvvb9td2h' },
          ),
          ex.matchPairs(
            [
              ['die Beziehung', 'la relación'],
              ['sich verlieben', 'enamorarse'],
              ['sich streiten', 'pelearse'],
              ['heiraten', 'casarse'],
            ],
            ['de-beziehung', 'de-sich-verlieben', 'de-sich-streiten', 'de-heiraten'],
            { id: 'de.ex.e86c2bqll9pgt4' },
          ),
          ex.listenChoice(
            'Meine Nachbarin ist sehr nett.',
            [
              'Mein Nachbar ist sehr nett.',
              'Meine Freundin ist sehr nett.',
              'Meine Nachbarin ist sehr müde.',
            ],
            ['de-nachbar'],
            { id: 'de.ex.rkyn449cnzjziy' },
          ),
          ex.fillBlank(
            'Ich habe mich ___ meinen Kollegen verliebt.',
            'Me enamoré de mi compañero de trabajo.',
            'in',
            ['auf', 'mit', 'von'],
            ['de-sich-verlieben'],
            {
              id: 'de.ex.q8k6wlyj44ysa7',
              explanation:
                'Sich verlieben in + acusativo: donde el español dice «de», el alemán dice in.',
            },
          ),
          ex.fillBlank(
            'Paul und Emma streiten ___ nie.',
            'Paul y Emma nunca se pelean.',
            'sich',
            ['uns', 'mich', 'dich'],
            ['de-sich-streiten'],
            {
              id: 'de.ex.blucmu8avuxhpz',
              explanation: 'Con sie (ellos), el pronombre reflexivo es sich.',
            },
          ),
          ex.orderWords(
            'Wir haben uns gestern gestritten.',
            'Ayer nos peleamos.',
            ['de-sich-streiten', 'de-uns'],
            {
              id: 'de.ex.mhxljtyimoha2x',
            },
          ),
          question(
            'de.ex.kvg1q6r7mufp15',
            NACHBARN,
            '¿Cómo es la relación de Paul y Emma?',
            'Muy buena: nunca se pelean y cocinan juntos.',
            ['Se pelean a menudo.', 'Se casan este año.', 'No se conocen bien.'],
            ['de-nachbar', 'de-sich-streiten'],
            'Sara escribe «Sie streiten sich nie und sie kochen oft zusammen».',
          ),
          question(
            'de.ex.algsabxolzz5om',
            NACHBARN,
            '¿Qué cuenta Sara de ella y su novio Tom?',
            'Se pelean a menudo, pero juntos son muy felices.',
            ['Nunca se pelean.', 'Están casados desde hace diez años.', 'Viven en otra ciudad.'],
            ['de-freund', 'de-sich-streiten'],
            'Escribe «Mein Freund Tom und ich streiten uns oft. Aber zusammen sind wir sehr glücklich!».',
          ),
          ex.translateWrite(
            'Estamos en una relación desde hace dos años.',
            'Wir sind seit zwei Jahren in einer Beziehung.',
            ['de-beziehung'],
            {
              id: 'de.ex.tpa6bag64e7niw',
              acceptedAnswers: ['Seit zwei Jahren sind wir in einer Beziehung.'],
            },
          ),
          ex.shortAnswer(
            'Seid ihr verheiratet?',
            '¿Están casados? (Responde que no, pero que quieren casarse pronto.)',
            'Nein, aber wir möchten bald heiraten.',
            [
              'Nein, aber wir wollen bald heiraten.',
              'Nein, aber wir möchten bald heiraten!',
              'Nein. Aber wir möchten bald heiraten.',
            ],
            ['de-heiraten'],
            { id: 'de.ex.u15n7q54b6e7fj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Auf, unter, neben',
        objective: 'Decir dónde está algo con auf, unter y neben + dativo.',
        intro: {
          explanation:
            'A la pregunta wo? (¿dónde?), auf (sobre), unter (debajo de) y neben (al lado de) van con dativo: der Tisch → auf dem Tisch, das Bett → unter dem Bett, die Tür → neben der Tür. Para objetos acostados se usa mucho liegen: das Handy liegt auf dem Tisch. Donde el español dice «en la mesa», el alemán precisa: auf dem Tisch.',
          examples: [
            { target: 'Das Handy liegt auf dem Tisch.', base: 'El celular está sobre la mesa.' },
            { target: 'Der Stuhl ist neben der Tür.', base: 'La silla está al lado de la puerta.' },
          ],
        },
        takeaways: [
          'Dices dónde está algo con auf, unter y neben.',
          'Después de estas preposiciones, der y das pasan a dem, y die a der.',
        ],
        exercises: [
          ex.translationChoice(
            'unter',
            'debajo de',
            ['sobre', 'al lado de', 'detrás de'],
            ['de-unter'],
            { id: 'de.ex.beyowh95lnzs6u' },
          ),
          ex.translationChoice(
            'neben',
            'al lado de',
            ['debajo de', 'entre', 'sobre'],
            ['de-neben'],
            { id: 'de.ex.qj9otosxd5p1as' },
          ),
          ex.matchPairs(
            [
              ['auf dem Tisch', 'sobre la mesa'],
              ['unter dem Bett', 'debajo de la cama'],
              ['neben der Tür', 'al lado de la puerta'],
              ['auf der Straße', 'en la calle'],
            ],
            ['de-auf', 'de-unter', 'de-neben'],
            { id: 'de.ex.tue3j7k0qlk4ve' },
          ),
          ex.listenChoice(
            'Das Handy liegt auf dem Tisch.',
            [
              'Das Handy liegt unter dem Tisch.',
              'Das Handy liegt neben dem Tisch.',
              'Das Buch liegt auf dem Tisch.',
            ],
            ['de-auf'],
            { id: 'de.ex.pse2opzasmikwk' },
          ),
          ex.fillBlank(
            'Die Katze schläft ___ dem Bett.',
            'El gato duerme debajo de la cama.',
            'unter',
            ['neben', 'auf', 'in'],
            ['de-unter'],
            { id: 'de.ex.p4ws79rkab74li', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Der Stuhl ist neben ___ Tür.',
            'La silla está al lado de la puerta.',
            'der',
            ['dem', 'die', 'das'],
            ['de-neben'],
            {
              id: 'de.ex.5i0tq68x2ig6el',
              explanation: 'Die Tür es femenino: en dativo, die pasa a der (neben der Tür).',
            },
          ),
          ex.fillBlank(
            'Das Buch liegt auf ___ Stuhl.',
            'El libro está sobre la silla.',
            'dem',
            ['der', 'den', 'die'],
            ['de-auf'],
            {
              id: 'de.ex.3xeyvmnmthauqz',
              explanation: 'Der Stuhl es masculino: en dativo, der pasa a dem (auf dem Stuhl).',
            },
          ),
          ex.orderWords(
            'Die Bäckerei ist neben der Bank.',
            'La panadería está al lado del banco.',
            ['de-neben'],
            {
              id: 'de.ex.llgwgi2cp2sv41',
            },
          ),
          ex.translateWrite(
            'El celular está sobre la mesa.',
            'Das Handy ist auf dem Tisch.',
            ['de-auf'],
            {
              id: 'de.ex.wgqr1ikpp14q0c',
              acceptedAnswers: ['Das Handy liegt auf dem Tisch.'],
            },
          ),
          ex.shortAnswer(
            'Wo ist die Katze?',
            '¿Dónde está el gato? (Responde que está debajo de la cama.)',
            'Die Katze ist unter dem Bett.',
            [
              'Sie ist unter dem Bett.',
              'Unter dem Bett.',
              'Sie liegt unter dem Bett.',
              'Die Katze liegt unter dem Bett.',
            ],
            ['de-unter'],
            { id: 'de.ex.p5fvwxq0tf7x67' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Zwischen und hinter',
        objective: 'Ubicar cosas y lugares con zwischen y hinter, y repasar la unidad.',
        intro: {
          explanation:
            'Zwischen es entre: zwischen der Post und der Bank. Hinter es detrás de: hinter dem Haus. Lo contrario de hinter es vor (delante de): vor dem Kino. Como auf, unter y neben, a la pregunta wo? van con dativo.',
          examples: [
            {
              target: 'Der Garten ist hinter dem Haus.',
              base: 'El jardín está detrás de la casa.',
            },
            {
              target: 'Die Apotheke ist zwischen der Post und der Bank.',
              base: 'La farmacia está entre el correo y el banco.',
            },
          ],
        },
        takeaways: [
          'Ubicas algo entre dos cosas con zwischen y detrás con hinter.',
          'Combinas los verbos reflexivos y las preposiciones de lugar en una conversación.',
        ],
        exercises: [
          question(
            'de.ex.bzxb2jpfjy7mix',
            SCHLUESSEL,
            '¿Dónde estaba la llave?',
            'Entre el celular y el bolso.',
            ['Sobre la mesa.', 'Debajo de la cama.', 'Detrás de la puerta.'],
            ['de-zwischen'],
            'Mia dice «Hier ist er, zwischen dem Handy und der Tasche!».',
          ),
          question(
            'de.ex.z6jjen2dvrasah',
            SCHLUESSEL,
            '¿Cómo se siente Tom mientras busca la llave?',
            'Enojado, porque tiene que irse ya.',
            [
              'Contento, porque se va de vacaciones.',
              'Cansado, porque quiere descansar.',
              'Tranquilo: no tiene prisa.',
            ],
            ['de-sich-argern'],
            'Tom dice «Ich muss jetzt gehen!» y «Ich ärgere mich so!».',
          ),
          ex.translationChoice(
            'zwischen',
            'entre',
            ['detrás de', 'debajo de', 'al lado de'],
            ['de-zwischen'],
            { id: 'de.ex.7wtvpuy3xl8m8m' },
          ),
          ex.translationChoice(
            'hinter',
            'detrás de',
            ['entre', 'sobre', 'delante de'],
            ['de-hinter'],
            {
              id: 'de.ex.kovazg00b09icu',
              explanation: 'Hinter es detrás de; delante de se dice vor.',
            },
          ),
          ex.listenChoice(
            'Der Garten ist hinter dem Haus.',
            [
              'Der Garten ist neben dem Haus.',
              'Der Park ist hinter dem Haus.',
              'Der Garten ist vor dem Haus.',
            ],
            ['de-hinter'],
            { id: 'de.ex.d97uk20cl1cido' },
          ),
          ex.fillBlank(
            'Die Apotheke ist ___ der Post und der Bank.',
            'La farmacia está entre el correo y el banco.',
            'zwischen',
            ['hinter', 'unter', 'auf'],
            ['de-zwischen'],
            { id: 'de.ex.hbz14ehbubc2mh', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Hinter ___ Bahnhof gibt es einen Park.',
            'Detrás de la estación hay un parque.',
            'dem',
            ['der', 'den', 'das'],
            ['de-hinter'],
            {
              id: 'de.ex.fkhhvgko2eckrr',
              explanation: 'Der Bahnhof es masculino: en dativo, hinter dem Bahnhof.',
            },
          ),
          ex.orderWords(
            'Wir treffen uns hinter dem Kino.',
            'Nos encontramos detrás del cine.',
            ['de-hinter', 'de-sich-treffen'],
            { id: 'de.ex.q6hxkaaksf0h14' },
          ),
          ex.translateWrite(
            'La cama está entre la ventana y la puerta.',
            'Das Bett ist zwischen dem Fenster und der Tür.',
            ['de-zwischen'],
            {
              id: 'de.ex.4m7ch11l8ah5b6',
              acceptedAnswers: ['Das Bett steht zwischen dem Fenster und der Tür.'],
            },
          ),
          ex.translateWrite(
            'Nos encontramos detrás de la estación.',
            'Wir treffen uns hinter dem Bahnhof.',
            ['de-hinter', 'de-sich-treffen', 'de-uns'],
            { id: 'de.ex.do4nvz3oszojx1' },
          ),
        ],
      },
    ],
  },
};
