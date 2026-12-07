import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U7 «Trabajo y estudios» (docs/DE_A1_A2.md): hablar de lo que estudias o de tu trabajo,
 * desde cuándo, qué tienes que hacer y qué está permitido; entender un aviso de empleo y una
 * entrevista.
 * Gramática: seit + presente (Ich arbeite seit zwei Jahren hier = hace dos años que trabajo aquí;
 * seit + dativo: seit einem Jahr, seit drei Monaten); müssen y dürfen con el infinitivo al final
 * (ich muss… lernen, man darf… nicht…). Contraste: nicht müssen = no hace falta (no «no debe»);
 * nicht dürfen = no está permitido. Cultura: la Ausbildung (formación profesional dual: empresa y
 * escuela), el Praktikum, la puntualidad en la entrevista, el trato de Sie con el Chef.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const AUSBILDUNG = reading(
  'de.stim.a2-u7-ausbildung',
  'post',
  'Lena cuenta en una red social cómo es su formación profesional.',
  [
    'Hallo! Ich heiße Lena.',
    'Seit einem Jahr mache ich eine Ausbildung zur Köchin.',
    'Drei Tage arbeite ich im Restaurant und zwei Tage lerne ich in der Schule.',
    'Ich verdiene noch nicht viel, aber die Arbeit macht Spaß.',
    'Nach der Ausbildung will ich in Spanien arbeiten.',
  ],
  { from: 'Lena' },
);

const PRUEFUNG = dialogue(
  'de.stim.a2-u7-pruefung',
  'Jonas invita a su amiga Anna, que estudia en la universidad.',
  [
    ['Jonas', 'Hast du heute Abend Zeit?'],
    ['Anna', 'Nein, leider nicht. Ich muss lernen. Morgen habe ich eine Prüfung.'],
    ['Jonas', 'Was studierst du?'],
    ['Anna', 'Ich studiere Deutsch und Spanisch. Die Prüfung ist um acht Uhr.'],
    ['Jonas', 'Darfst du dein Handy mitbringen?'],
    ['Anna', 'Nein, in der Prüfung darf man kein Handy haben.'],
  ],
);

const GESPRAECH = dialogue(
  'de.stim.a2-u7-gespraech',
  'Una entrevista de trabajo en un restaurante de Múnich.',
  [
    ['Frau Weber', 'Guten Tag, Herr Schmidt. Danke für Ihre Bewerbung.'],
    ['Herr Schmidt', 'Guten Tag, Frau Weber. Danke für die Einladung.'],
    ['Frau Weber', 'Haben Sie schon Erfahrung als Koch?'],
    ['Herr Schmidt', 'Ja. Ich arbeite seit drei Jahren in einem Restaurant in München.'],
    ['Frau Weber', 'Gut. Hier müssen Sie auch am Wochenende arbeiten.'],
    ['Herr Schmidt', 'Ja, natürlich. Das ist gut für mich.'],
  ],
);

const STELLE = reading('de.stim.a2-u7-stelle', 'ad', 'Un aviso en la puerta de una panadería.', [
  'Die Bäckerei Weber sucht einen Verkäufer oder eine Verkäuferin.',
  'Sie müssen keine Erfahrung haben.',
  'Sie müssen morgens um sechs Uhr in der Bäckerei sein.',
  'Das Gehalt: 2200 € im Monat.',
  'Bitte bringen Sie Ihre Bewerbung in die Bäckerei.',
]);

export const DE_A2_U07: DeUnitDef = {
  names: [
    'Anna',
    'Max',
    'Jonas',
    'Lena',
    'Paul',
    'Sophie',
    'Weber',
    'Schmidt',
    'München',
    'Berlin',
  ],
  support: ['restaurant', 'spaß', 'man', 'suchen', 'sein', 'an', 'dürfen'],
  unit: {
    position: 7,
    title: 'Trabajo y estudios',
    titleEn: 'Arbeit und Studium',
    description:
      'Hablar de estudios y trabajo: seit + presente, müssen y dürfen (nicht müssen = no hace falta), Ausbildung, Praktikum y Bewerbung.',
    emoji: '💼',
    objective:
      'Puedes contar qué estudias o en qué trabajas y desde cuándo, decir qué tienes que hacer y qué está permitido, y entender un aviso de empleo y una entrevista.',
    grammar: {
      title: 'Seit + presente · müssen y dürfen',
      explanation:
        'Para algo que empezó en el pasado y sigue hoy, el alemán usa seit con el verbo en presente: Ich arbeite seit zwei Jahren hier («hace dos años que trabajo aquí»; nunca con Perfekt). Después de seit viene el dativo: seit einem Jahr, seit drei Monaten (con -n). Müssen (tener que) y dürfen (poder, tener permiso) llevan el infinitivo al final: Ich muss heute lernen. Ojo con la negación: Du musst nicht kommen es «no hace falta que vengas», no «no debes venir»; la prohibición es nicht dürfen: Hier darf man nicht…, o con un sustantivo, kein: Man darf kein Handy haben.',
      examples: [
        {
          target: 'Ich arbeite seit zwei Jahren als Koch.',
          base: 'Hace dos años que trabajo como cocinero.',
        },
        {
          target: 'Morgen muss ich um sieben Uhr im Büro sein.',
          base: 'Mañana tengo que estar en la oficina a las siete.',
        },
        {
          target: 'Du musst nicht kommen, aber du darfst kommen.',
          base: 'No hace falta que vengas, pero puedes venir.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U7). Sin revisión nativa: revisar «Ausbildung zur Köchin», «die Arbeit macht Spaß», «Ihre Bewerbung in die Bäckerei bringen» (hoy se manda por correo, pero un aviso de panadería lo pide así) y el precio «2200 Euro» sin punto de miles. Universität, studieren, Praktikum y Chef vienen del programa aunque son casi cognados: revisar si conviene dejarlos como palabras practicadas.',
    },
    words: [
      w(
        'de-seit',
        'seit',
        'desde hace',
        'Ich wohne seit drei Jahren in Berlin.',
        'Hace tres años que vivo en Berlín.',
        ['time', 'connectors'],
        { acceptedTranslations: ['desde'] },
      ),
      w(
        'de-ich-muss',
        'ich muss',
        'tengo que',
        'Ich muss heute lernen.',
        'Hoy tengo que estudiar.',
        ['modals', 'verbs'],
        { acceptedTranslations: ['debo'] },
      ),
      w(
        'de-du-musst',
        'du musst',
        'tienes que',
        'Du musst um acht Uhr im Büro sein.',
        'Tienes que estar en la oficina a las ocho.',
        ['modals', 'verbs'],
        { acceptedTranslations: ['debes'] },
      ),
      w(
        'de-ich-darf',
        'ich darf',
        'puedo (tengo permiso)',
        'Darf ich am Freitag zu Hause arbeiten?',
        '¿Puedo trabajar desde casa el viernes?',
        ['modals', 'verbs'],
        { acceptedTranslations: ['tengo permiso'] },
      ),
      w(
        'de-bewerbung',
        'die Bewerbung',
        'la postulación',
        'Danke für Ihre Bewerbung.',
        'Gracias por su postulación.',
        ['work'],
        { acceptedTranslations: ['la solicitud de empleo', 'la candidatura'] },
      ),
      w(
        'de-vorstellungsgesprach',
        'das Vorstellungsgespräch',
        'la entrevista de trabajo',
        'Morgen habe ich ein Vorstellungsgespräch.',
        'Mañana tengo una entrevista de trabajo.',
        ['work'],
        { acceptedTranslations: ['la entrevista'] },
      ),
      w(
        'de-universitat',
        'die Universität',
        'la universidad',
        'Anna studiert an der Universität in Berlin.',
        'Anna estudia en la universidad de Berlín.',
        ['studies'],
        { emoji: '🎓' },
      ),
      w(
        'de-studieren',
        'studieren',
        'estudiar (una carrera)',
        'Ich studiere Deutsch und Spanisch.',
        'Estudio alemán y español.',
        ['studies', 'verbs'],
      ),
      w(
        'de-prufung',
        'die Prüfung',
        'el examen',
        'Morgen habe ich eine Prüfung.',
        'Mañana tengo un examen.',
        ['studies'],
        { emoji: '📝', acceptedTexts: ['die Pruefung'] },
      ),
      w(
        'de-ausbildung',
        'die Ausbildung',
        'la formación profesional',
        'Lena macht eine Ausbildung zur Köchin.',
        'Lena hace una formación profesional de cocinera.',
        ['studies', 'work'],
        { acceptedTranslations: ['la formación'] },
      ),
      w(
        'de-praktikum',
        'das Praktikum',
        'la pasantía',
        'Ich mache ein Praktikum in einer Firma.',
        'Hago una pasantía en una empresa.',
        ['studies', 'work'],
        { acceptedTranslations: ['las prácticas'] },
      ),
      w(
        'de-chef',
        'der Chef',
        'el jefe',
        'Mein Chef ist sehr nett.',
        'Mi jefe es muy amable.',
        ['work'],
        { acceptedTranslations: ['la jefa'] },
      ),
      w(
        'de-verdienen',
        'verdienen',
        'ganar (dinero)',
        'Ich verdiene noch nicht viel.',
        'Todavía no gano mucho.',
        ['work', 'verbs'],
      ),
      w(
        'de-gehalt',
        'das Gehalt',
        'el sueldo',
        'Das Gehalt ist gut.',
        'El sueldo es bueno.',
        ['work'],
        { emoji: '💶', acceptedTranslations: ['el salario'] },
      ),
      w(
        'de-erfahrung',
        'die Erfahrung',
        'la experiencia',
        'Haben Sie schon Erfahrung als Kellner?',
        '¿Ya tiene experiencia como mesero?',
        ['work'],
      ),
      w(
        'de-stelle',
        'die Stelle',
        'el puesto de trabajo',
        'Die Bäckerei hat eine Stelle frei.',
        'La panadería tiene un puesto libre.',
        ['work'],
        { acceptedTranslations: ['el puesto', 'el empleo'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ich muss, ich darf',
        objective: 'Decir qué tienes que hacer y qué te está permitido en el trabajo.',
        intro: {
          explanation:
            'Müssen es «tener que» y dürfen, «poder» en el sentido de tener permiso. Como todos los modales, mandan el infinitivo al final: Ich muss heute arbeiten. Darf ich zu Hause arbeiten? Con el jefe (der Chef) se habla de Sie. Ojo con nicht müssen: Du musst nicht kommen es «no hace falta que vengas»; si algo está prohibido se usa nicht dürfen.',
          examples: [
            { target: 'Ich muss heute arbeiten.', base: 'Hoy tengo que trabajar.' },
            {
              target: 'Darf ich am Freitag zu Hause arbeiten?',
              base: '¿Puedo trabajar desde casa el viernes?',
            },
          ],
        },
        takeaways: [
          'Dices lo que tienes que hacer con ich muss y du musst, y el infinitivo al final.',
          'Pides permiso con darf ich…? y sabes que nicht müssen es «no hace falta».',
        ],
        exercises: [
          ex.translationChoice(
            'ich muss',
            'tengo que',
            ['puedo (tengo permiso)', 'quiero', 'voy a (futuro)'],
            ['de-ich-muss'],
            { id: 'de.ex.q9vnzicrigqh6m' },
          ),
          ex.translationChoice(
            'der Chef',
            'el jefe',
            ['el colega', 'el cocinero', 'el médico'],
            ['de-chef'],
            { id: 'de.ex.esp09836dbtf5d' },
          ),
          ex.matchPairs(
            [
              ['ich muss', 'tengo que'],
              ['du musst', 'tienes que'],
              ['ich darf', 'puedo (tengo permiso)'],
              ['der Chef', 'el jefe'],
            ],
            ['de-ich-muss', 'de-du-musst', 'de-ich-darf', 'de-chef'],
            { id: 'de.ex.3k8ujv2y62ig5j' },
          ),
          ex.fillBlank(
            'Ich muss heute ___.',
            'Hoy tengo que trabajar.',
            'arbeiten',
            ['arbeite', 'arbeitest', 'gearbeitet'],
            ['de-ich-muss'],
            {
              id: 'de.ex.ztij2q5ltvpf5m',
              explanation: 'Después de müssen va el infinitivo al final: ich muss… arbeiten.',
            },
          ),
          ex.fillBlank(
            'Du ___ nicht kommen. Ich habe Zeit.',
            'No hace falta que vengas. Tengo tiempo.',
            'musst',
            ['muss', 'darf', 'willst'],
            ['de-du-musst'],
            {
              id: 'de.ex.xza0s34mx1inx5',
              explanation: 'Nicht müssen es «no hace falta»: du musst nicht kommen.',
            },
          ),
          ex.listenChoice(
            'Darf ich am Freitag zu Hause arbeiten?',
            [
              'Muss ich am Freitag zu Hause arbeiten?',
              'Darf ich am Montag zu Hause arbeiten?',
              'Darf ich am Freitag im Büro arbeiten?',
            ],
            ['de-ich-darf'],
            { id: 'de.ex.qj0gcqy5jy0qce' },
          ),
          ex.orderWords(
            'Du musst um acht Uhr im Büro sein',
            'Tienes que estar en la oficina a las ocho.',
            ['de-du-musst'],
            { id: 'de.ex.m4prqpwlct42uh' },
          ),
          ex.translationChoice(
            'Du musst nicht kommen.',
            'No hace falta que vengas.',
            ['No debes venir.', 'No puedes venir.', 'No quieres venir.'],
            ['de-du-musst'],
            {
              id: 'de.ex.dg537m4322lub8',
              explanation:
                'Nicht müssen significa que algo no es necesario; la prohibición sería nicht dürfen.',
            },
          ),
          ex.translateWrite(
            'Mañana tengo que trabajar.',
            'Morgen muss ich arbeiten.',
            ['de-ich-muss'],
            { id: 'de.ex.dc2subbxzvfvag', acceptedAnswers: ['Ich muss morgen arbeiten.'] },
          ),
          ex.shortAnswer(
            'Darf ich am Freitag zu Hause arbeiten?',
            '¿Puedo trabajar desde casa el viernes? (Eres el jefe: responde que sí, que puede.)',
            'Ja, Sie dürfen am Freitag zu Hause arbeiten.',
            [
              'Ja, natürlich.',
              'Ja, Sie dürfen.',
              'Ja, natürlich dürfen Sie zu Hause arbeiten.',
              'Ja, du darfst am Freitag zu Hause arbeiten.',
              'Ja, du darfst.',
            ],
            ['de-ich-darf', 'de-chef'],
            { id: 'de.ex.afh6badyc7plcm' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Seit einem Jahr',
        objective: 'Decir desde cuándo haces algo y hablar de la Ausbildung.',
        intro: {
          explanation:
            'Seit + presente cuenta algo que empezó en el pasado y sigue hoy: Ich arbeite seit einem Jahr hier = hace un año que trabajo aquí. No uses el Perfekt: el alemán lo ve como algo que todavía pasa. Después de seit va el dativo: seit einem Jahr, seit drei Jahren. En Alemania muchos jóvenes hacen una Ausbildung: formación profesional que combina días en una empresa (donde ya se verdient, se gana un sueldo) y días en la escuela. Un Praktikum es una pasantía corta.',
          examples: [
            {
              target: 'Seit einem Jahr mache ich eine Ausbildung.',
              base: 'Hace un año que hago una formación profesional.',
            },
            { target: 'Ich verdiene noch nicht viel.', base: 'Todavía no gano mucho.' },
          ],
        },
        takeaways: [
          'Dices desde cuándo haces algo con seit y el verbo en presente.',
          'Hablas de la Ausbildung, el Praktikum y lo que verdienst.',
        ],
        exercises: [
          ex.translationChoice(
            'seit',
            'desde hace',
            ['hace (en el pasado)', 'después', 'por fin'],
            ['de-seit'],
            { id: 'de.ex.b9bry4977zm7m8' },
          ),
          ex.translationChoice(
            'die Ausbildung',
            'la formación profesional',
            ['la pasantía', 'la universidad', 'el trabajo'],
            ['de-ausbildung'],
            { id: 'de.ex.lqyahf96r8s2cs' },
          ),
          ex.fillBlank(
            'Ich arbeite ___ zwei Jahren hier.',
            'Hace dos años que trabajo aquí.',
            'seit',
            ['vor', 'um', 'mit'],
            ['de-seit'],
            {
              id: 'de.ex.zf8i5puniqy47h',
              explanation:
                'Algo que empezó y sigue: seit + presente. Vor zwei Jahren es «hace dos años» para algo terminado.',
            },
          ),
          ex.fillBlank(
            'Ich ___ seit drei Monaten in Berlin.',
            'Hace tres meses que vivo en Berlín.',
            'wohne',
            ['wohnst', 'wohnt', 'wohnen'],
            ['de-seit'],
            {
              id: 'de.ex.o4mr3xtf7idw6p',
              explanation: 'Con seit el verbo va en presente, conjugado con ich: ich wohne seit…',
            },
          ),
          ex.listenChoice(
            'Ich mache ein Praktikum in einer Firma.',
            [
              'Ich mache eine Ausbildung in einer Firma.',
              'Ich mache ein Praktikum in einer Schule.',
              'Ich suche ein Praktikum in einer Firma.',
            ],
            ['de-praktikum'],
            { id: 'de.ex.xheogokm5jhkt9' },
          ),
          ex.matchPairs(
            [
              ['die Ausbildung', 'la formación profesional'],
              ['das Praktikum', 'la pasantía'],
              ['verdienen', 'ganar (dinero)'],
              ['seit', 'desde hace'],
            ],
            ['de-ausbildung', 'de-praktikum', 'de-verdienen', 'de-seit'],
            { id: 'de.ex.x5yon7btl0dgbz' },
          ),
          question(
            'de.ex.25up88m8c2y9ag',
            AUSBILDUNG,
            '¿Cuánto hace que Lena hace su formación profesional?',
            'Un año.',
            ['Dos años.', 'Tres días.', 'Todavía no empezó.'],
            ['de-seit', 'de-ausbildung'],
            'Lena escribe «Seit einem Jahr mache ich eine Ausbildung zur Köchin».',
          ),
          question(
            'de.ex.c7whwi1nx3koa7',
            AUSBILDUNG,
            '¿Qué dice Lena sobre el dinero?',
            'Que todavía no gana mucho.',
            ['Que gana mucho.', 'Que no le pagan nada.', 'No dice nada del dinero.'],
            ['de-verdienen'],
            'Escribe «Ich verdiene noch nicht viel, aber die Arbeit macht Spaß».',
          ),
          ex.translateWrite(
            'Hace dos años que trabajo como cocinero.',
            'Ich arbeite seit zwei Jahren als Koch.',
            ['de-seit'],
            {
              id: 'de.ex.uzm4766lpxnoq8',
              acceptedAnswers: [
                'Seit zwei Jahren arbeite ich als Koch.',
                'Ich arbeite seit zwei Jahren als Köchin.',
                'Seit zwei Jahren arbeite ich als Köchin.',
              ],
            },
          ),
          ex.shortAnswer(
            'Seit wann lernst du Deutsch?',
            '¿Desde cuándo aprendes alemán? (Responde: hace un año.)',
            'Ich lerne seit einem Jahr Deutsch.',
            ['Seit einem Jahr.', 'Seit einem Jahr lerne ich Deutsch.'],
            ['de-seit'],
            { id: 'de.ex.7eo5n1sf076gd0' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'An der Universität',
        objective: 'Hablar de lo que estudias y de los exámenes.',
        intro: {
          explanation:
            'Studieren es estudiar una carrera en la Universität (Ich studiere Spanisch); para estudiar para un examen o aprender algo se usa lernen (Ich muss für die Prüfung lernen). Die Prüfung es el examen. En una Prüfung muchas cosas están prohibidas: man darf kein Handy haben (no se permite tener celular). Man es el «se» impersonal.',
          examples: [
            { target: 'Ich studiere Deutsch und Spanisch.', base: 'Estudio alemán y español.' },
            { target: 'Morgen habe ich eine Prüfung.', base: 'Mañana tengo un examen.' },
          ],
        },
        takeaways: [
          'Dices qué estudias con studieren y die Universität.',
          'Distingues studieren (una carrera) de lernen (aprender, estudiar para un examen).',
        ],
        exercises: [
          ex.translationChoice(
            'die Prüfung',
            'el examen',
            ['la universidad', 'la escuela', 'la cita'],
            ['de-prufung'],
            { id: 'de.ex.k695y4cmkwmvh8' },
          ),
          ex.translationChoice(
            'studieren',
            'estudiar (una carrera)',
            ['trabajar', 'ganar (dinero)', 'leer'],
            ['de-studieren', 'de-universitat'],
            { id: 'de.ex.b34ubs5ffbhjec' },
          ),
          ex.fillBlank(
            'Ich ___ Spanisch an der Universität.',
            'Estudio español en la universidad.',
            'studiere',
            ['studierst', 'studiert', 'studieren'],
            ['de-studieren', 'de-universitat'],
            { id: 'de.ex.cuu1iyc1kerbcy' },
          ),
          ex.fillBlank(
            'Morgen habe ich eine ___. Ich muss lernen.',
            'Mañana tengo un examen. Tengo que estudiar.',
            'Prüfung',
            ['Universität', 'Schule', 'Stunde'],
            ['de-prufung', 'de-ich-muss'],
            { id: 'de.ex.jyi0ikzeowa5od', skill: 'vocabulary' },
          ),
          ex.listenChoice(
            'Anna studiert an der Universität in Berlin.',
            [
              'Anna arbeitet an der Universität in Berlin.',
              'Anna studiert an der Universität in München.',
              'Anna wohnt an der Universität in Berlin.',
            ],
            ['de-studieren', 'de-universitat'],
            { id: 'de.ex.7fg9kpea0v3mcd' },
          ),
          ex.orderWords(
            'In der Prüfung darf man kein Handy haben',
            'En el examen no se permite tener celular.',
            ['de-ich-darf', 'de-prufung'],
            { id: 'de.ex.s1f98enxhevn4r' },
          ),
          question(
            'de.ex.31sfr98ih2kgv9',
            PRUEFUNG,
            '¿Por qué Anna no tiene tiempo esta noche?',
            'Tiene que estudiar porque mañana tiene un examen.',
            [
              'Tiene que trabajar en un restaurante.',
              'Tiene una cita con el médico.',
              'Va a ir al cine con otra amiga.',
            ],
            ['de-ich-muss', 'de-prufung'],
            'Anna dice «Ich muss lernen. Morgen habe ich eine Prüfung».',
          ),
          question(
            'de.ex.d1lxabgcorj709',
            PRUEFUNG,
            '¿Qué no se puede tener en el examen?',
            'El celular.',
            ['Un libro.', 'Agua.', 'Un bolígrafo.'],
            ['de-ich-darf'],
            'Anna responde «In der Prüfung darf man kein Handy haben».',
          ),
          ex.translateWrite(
            'Estudio alemán en la universidad.',
            'Ich studiere Deutsch an der Universität.',
            ['de-studieren', 'de-universitat'],
            { id: 'de.ex.d4r5rrdwjxyu4p' },
          ),
          ex.shortAnswer(
            'Hast du heute Abend Zeit?',
            '¿Tienes tiempo esta noche? (Responde que no, que tienes que estudiar porque mañana tienes un examen.)',
            'Nein, ich muss lernen. Morgen habe ich eine Prüfung.',
            [
              'Nein, leider nicht. Ich muss lernen. Morgen habe ich eine Prüfung.',
              'Nein, ich muss lernen, weil ich morgen eine Prüfung habe.',
              'Nein, ich muss lernen. Ich habe morgen eine Prüfung.',
            ],
            ['de-ich-muss', 'de-prufung'],
            { id: 'de.ex.33iy8somlzvl7r' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Das Vorstellungsgespräch',
        objective: 'Entender una entrevista de trabajo y hablar de tu experiencia.',
        intro: {
          explanation:
            'Para buscar trabajo se manda una Bewerbung (postulación: carta y currículum). Si le gusta a la empresa, te invitan a un Vorstellungsgespräch (entrevista de trabajo). Ahí se habla de Sie y se llega puntual: en Alemania llegar tarde a una entrevista causa muy mala impresión. Te van a preguntar por tu Erfahrung (experiencia): Ich habe Erfahrung als Kellner. Ich arbeite seit drei Jahren als Koch.',
          examples: [
            { target: 'Danke für Ihre Bewerbung.', base: 'Gracias por su postulación.' },
            {
              target: 'Haben Sie schon Erfahrung als Koch?',
              base: '¿Ya tiene experiencia como cocinero?',
            },
          ],
        },
        takeaways: [
          'Hablas de la Bewerbung y el Vorstellungsgespräch.',
          'Cuentas tu Erfahrung con seit y als + profesión.',
        ],
        exercises: [
          ex.translationChoice(
            'das Vorstellungsgespräch',
            'la entrevista de trabajo',
            ['la postulación', 'la pasantía', 'el examen'],
            ['de-vorstellungsgesprach'],
            { id: 'de.ex.h7tb2vv3v4yuce' },
          ),
          ex.matchPairs(
            [
              ['die Bewerbung', 'la postulación'],
              ['das Vorstellungsgespräch', 'la entrevista de trabajo'],
              ['die Erfahrung', 'la experiencia'],
              ['der Chef', 'el jefe'],
            ],
            ['de-bewerbung', 'de-vorstellungsgesprach', 'de-erfahrung', 'de-chef'],
            { id: 'de.ex.itasojsio26wtv' },
          ),
          ex.fillBlank(
            'Haben Sie schon ___ als Kellner?',
            '¿Ya tiene experiencia como mesero?',
            'Erfahrung',
            ['Bewerbung', 'Prüfung', 'Ausbildung'],
            ['de-erfahrung'],
            { id: 'de.ex.ikfpy8qm19c87f', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Danke für Ihre ___.',
            'Gracias por su postulación.',
            'Bewerbung',
            ['Erfahrung', 'Stunde', 'Prüfung'],
            ['de-bewerbung'],
            { id: 'de.ex.9fq6k0thkegpve', skill: 'vocabulary' },
          ),
          ex.listenChoice(
            'Morgen habe ich ein Vorstellungsgespräch.',
            [
              'Morgen habe ich eine Prüfung.',
              'Heute habe ich ein Vorstellungsgespräch.',
              'Morgen habe ich einen Termin.',
            ],
            ['de-vorstellungsgesprach'],
            { id: 'de.ex.zsh2b5beg4tvln' },
          ),
          question(
            'de.ex.1efsy7iru4bgow',
            GESPRAECH,
            '¿Cuánto hace que el señor Schmidt trabaja en un restaurante?',
            'Tres años.',
            ['Tres meses.', 'Un año.', 'Todavía no tiene experiencia.'],
            ['de-seit', 'de-erfahrung'],
            'Responde «Ich arbeite seit drei Jahren in einem Restaurant in München».',
          ),
          question(
            'de.ex.t8ffu6xwzbcgyg',
            GESPRAECH,
            '¿Qué tiene que hacer en el nuevo trabajo?',
            'Trabajar también los fines de semana.',
            ['Trabajar de noche.', 'Viajar a Múnich.', 'Hacer un examen.'],
            ['de-ich-muss'],
            'La señora Weber dice «Hier müssen Sie auch am Wochenende arbeiten».',
          ),
          ex.orderWords(
            'Ich habe Erfahrung als Verkäuferin',
            'Tengo experiencia como vendedora.',
            ['de-erfahrung'],
            { id: 'de.ex.oou567ev0dztsu' },
          ),
          ex.translateWrite(
            'Mañana tengo una entrevista de trabajo.',
            'Morgen habe ich ein Vorstellungsgespräch.',
            ['de-vorstellungsgesprach'],
            {
              id: 'de.ex.oym5wmkaa0jfnh',
              acceptedAnswers: ['Ich habe morgen ein Vorstellungsgespräch.'],
            },
          ),
          ex.shortAnswer(
            'Haben Sie schon Erfahrung als Kellner?',
            '¿Ya tiene experiencia como mesero? (Responde que sí: hace dos años que trabajas como mesero.)',
            'Ja, ich arbeite seit zwei Jahren als Kellner.',
            [
              'Ja. Ich arbeite seit zwei Jahren als Kellner.',
              'Ja, seit zwei Jahren arbeite ich als Kellner.',
              'Ja, ich arbeite seit zwei Jahren als Kellnerin.',
            ],
            ['de-erfahrung', 'de-seit'],
            { id: 'de.ex.drhc3h51mig28r' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Die Stelle',
        objective: 'Entender un aviso de empleo: el puesto, las condiciones y el sueldo.',
        intro: {
          explanation:
            'Un aviso de trabajo dice qué Stelle (puesto) hay, qué tienes que hacer (Sie müssen…) y cuánto es el Gehalt (sueldo), casi siempre bruto y por mes. Sie müssen keine Erfahrung haben significa que no hace falta experiencia: no es una prohibición. Verdienen es ganar dinero trabajando: Wie viel verdienst du?',
          examples: [
            {
              target: 'Die Bäckerei hat eine Stelle frei.',
              base: 'La panadería tiene un puesto libre.',
            },
            {
              target: 'Sie müssen keine Erfahrung haben.',
              base: 'No hace falta tener experiencia.',
            },
          ],
        },
        takeaways: [
          'Entiendes un aviso de empleo: la Stelle, lo que müssen y el Gehalt.',
          'Sabes que keine… müssen es «no hace falta», no una prohibición.',
        ],
        exercises: [
          question(
            'de.ex.d9oi38z2ifro92',
            STELLE,
            '¿Hace falta experiencia para el puesto?',
            'No, no hace falta.',
            ['Sí, mucha experiencia.', 'Sí, como cocinero.', 'El aviso no lo dice.'],
            ['de-erfahrung', 'de-stelle'],
            'El aviso dice «Sie müssen keine Erfahrung haben»: no es necesaria.',
          ),
          question(
            'de.ex.6tpw2lc70im9el',
            STELLE,
            '¿Cuánto es el sueldo?',
            '2200 euros al mes.',
            ['2200 euros por semana.', '220 euros al mes.', 'No dice el sueldo.'],
            ['de-gehalt'],
            'El aviso dice «Das Gehalt: 2200 € im Monat».',
          ),
          ex.translationChoice(
            'das Gehalt',
            'el sueldo',
            ['el puesto de trabajo', 'la experiencia', 'la cuenta'],
            ['de-gehalt'],
            { id: 'de.ex.bu59cpmlis5kee' },
          ),
          ex.translationChoice(
            'die Stelle',
            'el puesto de trabajo',
            ['el sueldo', 'la empresa', 'la oficina'],
            ['de-stelle'],
            { id: 'de.ex.cuzfwmy2qxrwgr' },
          ),
          ex.fillBlank(
            'Wie viel ___ du?',
            '¿Cuánto ganas?',
            'verdienst',
            ['verdiene', 'verdient', 'verdienen'],
            ['de-verdienen'],
            {
              id: 'de.ex.njbfsisc8vz1w6',
              explanation: 'Con du el verbo termina en -st: du verdienst.',
            },
          ),
          ex.listenChoice(
            'Das Gehalt ist gut, aber ich muss am Wochenende arbeiten.',
            [
              'Das Gehalt ist gut, und ich muss nicht am Wochenende arbeiten.',
              'Das Gehalt ist nicht gut, aber ich muss am Wochenende arbeiten.',
              'Die Stelle ist gut, aber ich muss am Wochenende arbeiten.',
            ],
            ['de-gehalt', 'de-ich-muss'],
            { id: 'de.ex.nkfogmr3698874' },
          ),
          ex.matchPairs(
            [
              ['die Stelle', 'el puesto de trabajo'],
              ['das Gehalt', 'el sueldo'],
              ['verdienen', 'ganar (dinero)'],
              ['die Prüfung', 'el examen'],
            ],
            ['de-stelle', 'de-gehalt', 'de-verdienen', 'de-prufung'],
            { id: 'de.ex.96p0t8vflo8juq' },
          ),
          ex.orderWords(
            'Die Bäckerei hat eine Stelle frei',
            'La panadería tiene un puesto libre.',
            ['de-stelle'],
            { id: 'de.ex.qa4s70gakkt7bc' },
          ),
          ex.translateWrite(
            'No hace falta que trabajes el sábado.',
            'Du musst am Samstag nicht arbeiten.',
            ['de-du-musst'],
            {
              id: 'de.ex.x0hisb8l8a2jpf',
              acceptedAnswers: ['Am Samstag musst du nicht arbeiten.'],
            },
          ),
          ex.shortAnswer(
            'Was machst du jetzt?',
            '¿A qué te dedicas? (Responde que hace un año que haces una pasantía en una empresa.)',
            'Ich mache seit einem Jahr ein Praktikum in einer Firma.',
            [
              'Seit einem Jahr mache ich ein Praktikum in einer Firma.',
              'Ich mache seit einem Jahr ein Praktikum.',
            ],
            ['de-praktikum', 'de-seit'],
            { id: 'de.ex.um03j7irj7889k' },
          ),
        ],
      },
    ],
  },
};
