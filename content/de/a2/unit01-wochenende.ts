import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U1 «¿Qué hiciste el fin de semana?» (docs/DE_A1_A2.md): contar qué hiciste ayer o el
 * fin de semana pasado con el Perfekt con haben: haben conjugado en segundo lugar y el participio al
 * final (Gestern habe ich Fußball gespielt). Participios regulares ge-…-t (gemacht, gekauft), en
 * -et (gearbeitet), sin ge- con be- (besucht) e irregulares ge-…-en (gegessen, getrunken, gesehen).
 * schon / noch nicht. Contraste: en la conversación el Perfekt es nuestro pretérito (ich habe
 * gegessen = comí), no sólo «he comido».
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const PARTY = dialogue('de.stim.a2-u1-party', 'El lunes, Mia y Jonas hablan del fin de semana.', [
  ['Mia', 'Hallo, Jonas! Was hast du am Wochenende gemacht?'],
  [
    'Jonas',
    'Am Samstag habe ich gearbeitet. Aber am Abend hat meine Schwester eine Party gemacht.',
  ],
  ['Mia', 'Schön! Und was habt ihr gegessen?'],
  ['Jonas', 'Wir haben Pizza gegessen und Saft getrunken. Und du?'],
  ['Mia', 'Ich habe nicht viel gemacht. Ich habe zu Hause gekocht und meine Oma besucht.'],
]);

const SONNTAG = reading(
  'de.stim.a2-u1-sonntag',
  'post',
  'Lena cuenta su fin de semana en una red social.',
  [
    'Am Samstag habe ich lange geschlafen.',
    'Dann habe ich zu Hause ein Buch gelesen.',
    'Am Abend haben Paul und ich zusammen einen Film gesehen.',
    'Am Sonntag habe ich meine Eltern besucht. Mein Vater hat gekocht und wir haben zusammen gegessen.',
  ],
  { from: 'Lena', title: 'Mein Wochenende' },
);

const SCHON = dialogue('de.stim.a2-u1-schon', 'Una mamá habla con su hijo Tim por la noche.', [
  ['Mutter', 'Tim, es ist schon acht Uhr! Hast du schon gegessen?'],
  ['Tim', 'Ja, ich habe schon ein Brot mit Käse gegessen.'],
  ['Mutter', 'Gut. Und das Buch? Hast du es schon gelesen?'],
  ['Tim', 'Nein, noch nicht. Ich habe mit Max Fußball gespielt.'],
  ['Mutter', 'Tim! Dann jetzt bitte das Buch!'],
]);

export const DE_A2_U01: DeUnitDef = {
  names: ['Mia', 'Jonas', 'Lena', 'Paul', 'Tim', 'Max', 'Anna', 'Hamburg'],
  support: ['pizza', 'film'],
  unit: {
    position: 1,
    title: '¿Qué hiciste el fin de semana?',
    titleEn: 'Das Wochenende',
    description:
      'El Perfekt con haben: habe… gemacht, hast… gegessen. Participios con ge-…-t, ge-…-en y besucht; gestern, letzte Woche, schon y noch nicht.',
    emoji: '🗓️',
    objective:
      'Puedes contar qué hiciste ayer o el fin de semana pasado, preguntar qué hizo otra persona y decir si ya hiciste algo o todavía no.',
    grammar: {
      title: 'El Perfekt con haben',
      explanation:
        'Para contar algo que ya pasó, en la conversación se usa el Perfekt: haben conjugado (habe, hast, hat, haben, habt) + participio. El participio va siempre al final de la frase y haben, en segundo lugar: Gestern habe ich Fußball gespielt. Los verbos regulares hacen el participio con ge- + raíz + -t (spielen → gespielt, kaufen → gekauft, machen → gemacht); si la raíz termina en t, con -et (arbeiten → gearbeitet). Muchos verbos irregulares terminan en -en y a veces cambian la vocal (essen → gegessen, trinken → getrunken, sehen → gesehen). Los verbos que empiezan con be- no llevan ge- (besuchen → besucht). Ojo: ich habe gegessen se traduce casi siempre «comí», no sólo «he comido».',
      examples: [
        { target: 'Gestern habe ich Fußball gespielt.', base: 'Ayer jugué al fútbol.' },
        { target: 'Was hast du am Wochenende gemacht?', base: '¿Qué hiciste el fin de semana?' },
        { target: 'Ich habe noch nicht gegessen.', base: 'Todavía no comí.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U1). Sin revisión nativa: revisar «eine Party machen» (coloquial, ¿mejor feiern, que se enseña en A2 U6?), «lange geschlafen» traducido «dormí hasta tarde», y si las traducciones de los participios sueltos (hecho, jugado, comido…) sirven en los repasos generados. «pizza» y «film» van como apoyo.',
    },
    words: [
      w(
        'de-gemacht',
        'gemacht',
        'hecho',
        'Was hast du am Wochenende gemacht?',
        '¿Qué hiciste el fin de semana?',
        ['past'],
      ),
      w(
        'de-gespielt',
        'gespielt',
        'jugado',
        'Wir haben Fußball gespielt.',
        'Jugamos al fútbol.',
        ['past'],
        { emoji: '⚽' },
      ),
      w('de-gekauft', 'gekauft', 'comprado', 'Ich habe Schuhe gekauft.', 'Compré zapatos.', [
        'past',
      ]),
      w(
        'de-gearbeitet',
        'gearbeitet',
        'trabajado',
        'Am Samstag habe ich gearbeitet.',
        'El sábado trabajé.',
        ['past'],
      ),
      w('de-gekocht', 'gekocht', 'cocinado', 'Mein Vater hat gekocht.', 'Mi papá cocinó.', [
        'past',
      ]),
      w(
        'de-gegessen',
        'gegessen',
        'comido',
        'Wir haben Pizza gegessen.',
        'Comimos pizza.',
        ['past'],
        { emoji: '🍕' },
      ),
      w(
        'de-getrunken',
        'getrunken',
        'bebido',
        'Ich habe einen Tee getrunken.',
        'Tomé un té.',
        ['past'],
        { acceptedTranslations: ['tomado'] },
      ),
      w('de-gesehen', 'gesehen', 'visto', 'Ich habe einen Film gesehen.', 'Vi una película.', [
        'past',
      ]),
      w('de-gelesen', 'gelesen', 'leído', 'Ich habe ein Buch gelesen.', 'Leí un libro.', ['past'], {
        emoji: '📖',
      }),
      w(
        'de-geschlafen',
        'geschlafen',
        'dormido',
        'Am Sonntag habe ich lange geschlafen.',
        'El domingo dormí hasta tarde.',
        ['past'],
        { emoji: '😴' },
      ),
      w('de-besucht', 'besucht', 'visitado', 'Ich habe meine Oma besucht.', 'Visité a mi abuela.', [
        'past',
      ]),
      w('de-gestern', 'gestern', 'ayer', 'Gestern habe ich gearbeitet.', 'Ayer trabajé.', ['time']),
      w(
        'de-letzte',
        'letzte',
        'pasado (la semana pasada)',
        'Letzte Woche habe ich viel gelesen.',
        'La semana pasada leí mucho.',
        ['time'],
        { acceptedTranslations: ['último', 'última', 'pasada'] },
      ),
      w('de-schon', 'schon', 'ya', 'Ich habe schon gegessen.', 'Ya comí.', ['time']),
      w(
        'de-noch-nicht',
        'noch nicht',
        'todavía no',
        'Ich habe das Buch noch nicht gelesen.',
        'Todavía no leí el libro.',
        ['time'],
        { acceptedTranslations: ['aún no'] },
      ),
      w(
        'de-party',
        'die Party',
        'la fiesta',
        'Wir haben auf der Party viel gegessen.',
        'En la fiesta comimos mucho.',
        ['free-time'],
        { emoji: '🎉' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ich habe gespielt',
        objective: 'Contar qué hiciste ayer con el Perfekt de verbos regulares.',
        intro: {
          explanation:
            'Para hablar del pasado en una conversación, el alemán usa el Perfekt: haben + participio. Haben va en segundo lugar y el participio, al final: Gestern habe ich Fußball gespielt. Los verbos regulares forman el participio con ge- + raíz + -t: spielen → gespielt, kaufen → gekauft, machen → gemacht. Aunque se parece a nuestro «he jugado», se traduce como pretérito: ayer jugué.',
          examples: [
            { target: 'Gestern habe ich Fußball gespielt.', base: 'Ayer jugué al fútbol.' },
            { target: 'Was hast du gemacht?', base: '¿Qué hiciste?' },
          ],
        },
        takeaways: [
          'Cuentas el pasado con haben + participio al final: ich habe gespielt.',
          'Formas el participio regular con ge- + raíz + -t: gemacht, gekauft.',
        ],
        exercises: [
          ex.translationChoice(
            'gespielt',
            'jugado',
            ['comprado', 'hecho', 'ayer'],
            ['de-gespielt'],
            { id: 'de.ex.3ebqrfkgr3emxw' },
          ),
          ex.translationChoice('gestern', 'ayer', ['hoy', 'mañana', 'ahora'], ['de-gestern'], {
            id: 'de.ex.i0wb0x68tzzaz8',
          }),
          ex.matchPairs(
            [
              ['gemacht', 'hecho'],
              ['gespielt', 'jugado'],
              ['gekauft', 'comprado'],
              ['gestern', 'ayer'],
            ],
            ['de-gemacht', 'de-gespielt', 'de-gekauft', 'de-gestern'],
            { id: 'de.ex.ksf22uqlxs7nyh' },
          ),
          ex.listenChoice(
            'Gestern habe ich Fußball gespielt.',
            [
              'Heute habe ich Fußball gespielt.',
              'Gestern habe ich eine Jacke gekauft.',
              'Gestern hast du Fußball gespielt.',
            ],
            ['de-gestern', 'de-gespielt'],
            { id: 'de.ex.fayhylp78exue7' },
          ),
          ex.fillBlank(
            'Ich ___ eine Jacke gekauft.',
            'Compré una chaqueta.',
            'habe',
            ['hast', 'hat', 'bin'],
            ['de-gekauft'],
            {
              id: 'de.ex.f5e8wdsqatkf99',
              explanation: 'El Perfekt de kaufen va con haben; con ich: ich habe gekauft.',
            },
          ),
          ex.fillBlank(
            'Was hast du gestern ___?',
            '¿Qué hiciste ayer?',
            'gemacht',
            ['spielen', 'kaufen', 'gekauft'],
            ['de-gemacht', 'de-gestern'],
            {
              id: 'de.ex.nrtm55wrkzqqm2',
              explanation: 'El participio va al final: Was hast du gemacht? (machen → gemacht).',
            },
          ),
          ex.orderWords(
            'Am Samstag habe ich Schuhe gekauft.',
            'El sábado compré zapatos.',
            ['de-gekauft'],
            { id: 'de.ex.ykmguwuta3weqa' },
          ),
          ex.listenChoice(
            'Was hast du gemacht?',
            ['Was hat er gemacht?', 'Was hast du gekauft?', 'Wo hast du gespielt?'],
            ['de-gemacht'],
            { id: 'de.ex.95m758ugrw1ck9' },
          ),
          ex.translateWrite(
            'Ayer jugué al fútbol.',
            'Gestern habe ich Fußball gespielt.',
            ['de-gestern', 'de-gespielt'],
            {
              id: 'de.ex.pp6ye49hmi0r8t',
              acceptedAnswers: [
                'Gestern habe ich Fussball gespielt.',
                'Ich habe gestern Fußball gespielt.',
                'Ich habe gestern Fussball gespielt.',
              ],
            },
          ),
          ex.shortAnswer(
            'Was hast du gestern gekauft?',
            '¿Qué compraste ayer? (Responde que compraste un libro.)',
            'Ich habe ein Buch gekauft.',
            [
              'Gestern habe ich ein Buch gekauft.',
              'Ich habe gestern ein Buch gekauft.',
              'Ein Buch.',
            ],
            ['de-gekauft'],
            { id: 'de.ex.vswbcqeyitc5hl' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Letzte Woche habe ich gearbeitet',
        objective: 'Usar participios en -et y sin ge-, y ubicar el pasado con letzte.',
        intro: {
          explanation:
            'Si la raíz termina en t, el participio lleva -et: arbeiten → gearbeitet. Los verbos que empiezan con be- no llevan ge-: besuchen → besucht. Para decir «pasado» se usa letzte, que cambia según el sustantivo: letzte Woche, letzten Samstag, letztes Wochenende. Si la frase empieza con el tiempo, el verbo sigue en segundo lugar: Letzte Woche habe ich gearbeitet.',
          examples: [
            {
              target: 'Letzte Woche habe ich viel gearbeitet.',
              base: 'La semana pasada trabajé mucho.',
            },
            { target: 'Ich habe meine Oma besucht.', base: 'Visité a mi abuela.' },
          ],
        },
        takeaways: [
          'Formas gearbeitet con -et y besucht sin ge-.',
          'Dices cuándo pasó con letzte Woche, letzten Samstag o letztes Wochenende.',
        ],
        exercises: [
          ex.translationChoice(
            'gearbeitet',
            'trabajado',
            ['cocinado', 'visitado', 'comprado'],
            ['de-gearbeitet'],
            { id: 'de.ex.t7hmw68qm41mvg' },
          ),
          ex.translationChoice(
            'besucht',
            'visitado',
            ['trabajado', 'jugado', 'hecho'],
            ['de-besucht'],
            {
              id: 'de.ex.2176rd8xmnywf3',
              explanation: 'Los verbos con be- no llevan ge-: besuchen → besucht.',
            },
          ),
          ex.matchPairs(
            [
              ['gearbeitet', 'trabajado'],
              ['gekocht', 'cocinado'],
              ['besucht', 'visitado'],
              ['letzte Woche', 'la semana pasada'],
            ],
            ['de-gearbeitet', 'de-gekocht', 'de-besucht', 'de-letzte'],
            { id: 'de.ex.80gloviqqvrmf3' },
          ),
          ex.listenChoice(
            'Mein Vater hat gekocht.',
            ['Mein Vater hat gearbeitet.', 'Meine Mutter hat gekocht.', 'Mein Bruder hat gekocht.'],
            ['de-gekocht'],
            { id: 'de.ex.oksb1c32m6086t' },
          ),
          ex.fillBlank(
            'Ich habe ___ Woche viel gearbeitet.',
            'La semana pasada trabajé mucho.',
            'letzte',
            ['letzten', 'letztes', 'gestern'],
            ['de-letzte', 'de-gearbeitet'],
            {
              id: 'de.ex.6yqy9yoitq9hud',
              explanation: 'Woche es femenino (die Woche): letzte Woche.',
            },
          ),
          ex.fillBlank(
            'Am Sonntag haben wir meine Oma ___.',
            'El domingo visitamos a mi abuela.',
            'besucht',
            ['gekocht', 'gekauft', 'gespielt'],
            ['de-besucht'],
            {
              id: 'de.ex.ran2b6kgd65jzw',
              skill: 'vocabulary',
              explanation: 'Visitar a alguien es besuchen; el participio es besucht, sin ge-.',
            },
          ),
          ex.orderWords(
            'Letztes Wochenende habe ich gekocht.',
            'El fin de semana pasado cociné.',
            ['de-letzte', 'de-gekocht'],
            { id: 'de.ex.7txaccq4wy696c' },
          ),
          ex.listenChoice(
            'Hast du am Samstag gearbeitet?',
            [
              'Hast du am Sonntag gearbeitet?',
              'Hat er am Samstag gearbeitet?',
              'Hast du am Samstag gekocht?',
            ],
            ['de-gearbeitet'],
            { id: 'de.ex.cs3rhaxygbzgv4' },
          ),
          ex.translateWrite(
            'Ayer mi mamá cocinó.',
            'Gestern hat meine Mutter gekocht.',
            ['de-gestern', 'de-gekocht'],
            { id: 'de.ex.fr37f19hhadyi2', acceptedAnswers: ['Meine Mutter hat gestern gekocht.'] },
          ),
          ex.shortAnswer(
            'Was hast du letzte Woche gemacht?',
            '¿Qué hiciste la semana pasada? (Responde que visitaste a tus padres.)',
            'Ich habe meine Eltern besucht.',
            [
              'Letzte Woche habe ich meine Eltern besucht.',
              'Ich habe letzte Woche meine Eltern besucht.',
            ],
            ['de-besucht', 'de-letzte'],
            { id: 'de.ex.n98le0o5r64evf' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Gegessen und getrunken',
        objective: 'Contar qué comiste y tomaste con participios irregulares en -en.',
        intro: {
          explanation:
            'Muchos verbos irregulares hacen el participio con ge- + -en, y a veces cambian la vocal: essen → gegessen, trinken → getrunken. Hay que aprenderlos de a uno, como nuestro «hecho» o «visto». Haben se conjuga con la persona: ich habe, du hast, er hat, wir haben, ihr habt. Die Party es una fiesta entre amigos.',
          examples: [
            { target: 'Wir haben Pizza gegessen.', base: 'Comimos pizza.' },
            { target: 'Was habt ihr getrunken?', base: '¿Qué tomaron ustedes?' },
          ],
        },
        takeaways: [
          'Usas participios irregulares en -en: gegessen, getrunken.',
          'Conjugas haben con cada persona: ich habe, ihr habt, wir haben.',
        ],
        exercises: [
          ex.translationChoice(
            'gegessen',
            'comido',
            ['bebido', 'cocinado', 'comprado'],
            ['de-gegessen'],
            { id: 'de.ex.l0h43r4d2sa7ni' },
          ),
          ex.translationChoice(
            'die Party',
            'la fiesta',
            ['la semana', 'la familia', 'la cuenta'],
            ['de-party'],
            { id: 'de.ex.o0k4siivy1k3oq' },
          ),
          ex.matchPairs(
            [
              ['gegessen', 'comido'],
              ['getrunken', 'bebido'],
              ['gekocht', 'cocinado'],
              ['die Party', 'la fiesta'],
            ],
            ['de-gegessen', 'de-getrunken', 'de-gekocht', 'de-party'],
            { id: 'de.ex.3aq551e85qgv0z' },
          ),
          ex.listenChoice(
            'Wir haben Kaffee getrunken.',
            ['Wir haben Käse gegessen.', 'Ihr habt Kaffee getrunken.', 'Wir haben Kaffee gekocht.'],
            ['de-getrunken'],
            { id: 'de.ex.36t0i3yo5qc6an' },
          ),
          ex.fillBlank(
            'Ich habe einen Apfel ___.',
            'Me comí una manzana.',
            'gegessen',
            ['getrunken', 'gespielt', 'gearbeitet'],
            ['de-gegessen'],
            {
              id: 'de.ex.viqih5jilvk9ns',
              skill: 'vocabulary',
              explanation: 'essen (comer) → gegessen; trinken (beber) → getrunken.',
            },
          ),
          ex.orderWords('Was habt ihr gegessen?', '¿Qué comieron ustedes?', ['de-gegessen'], {
            id: 'de.ex.f88qtjw2fe9qkz',
          }),
          question(
            'de.ex.gixbnv5xw3qk87',
            PARTY,
            '¿Qué hizo Jonas el sábado durante el día?',
            'Trabajó.',
            ['Fue a una fiesta.', 'Visitó a su abuela.', 'Cocinó en casa.'],
            ['de-gearbeitet'],
            'Jonas dice «Am Samstag habe ich gearbeitet»; la fiesta fue a la noche.',
          ),
          question(
            'de.ex.ejz1p3y1ihra1d',
            PARTY,
            '¿Qué comieron y tomaron en la fiesta?',
            'Pizza y jugo.',
            ['Pan con queso y café.', 'Pizza y té.', 'No comieron nada.'],
            ['de-gegessen', 'de-getrunken', 'de-party'],
            'Jonas cuenta: «Wir haben Pizza gegessen und Saft getrunken».',
          ),
          ex.translateWrite(
            'En la fiesta comimos pizza.',
            'Auf der Party haben wir Pizza gegessen.',
            ['de-party', 'de-gegessen'],
            {
              id: 'de.ex.2wx76dehmg9uol',
              acceptedAnswers: ['Wir haben auf der Party Pizza gegessen.'],
            },
          ),
          ex.shortAnswer(
            'Was hast du heute getrunken?',
            '¿Qué tomaste hoy? (Responde que tomaste té.)',
            'Ich habe Tee getrunken.',
            [
              'Ich habe heute Tee getrunken.',
              'Heute habe ich Tee getrunken.',
              'Ich habe einen Tee getrunken.',
              'Tee.',
            ],
            ['de-getrunken'],
            { id: 'de.ex.3hti1ur4u2zs74' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Gesehen, gelesen, geschlafen',
        objective: 'Contar qué viste, qué leíste y cómo dormiste.',
        intro: {
          explanation:
            'Otros participios en -en mantienen la vocal: sehen → gesehen, lesen → gelesen, schlafen → geschlafen. Aunque la frase sea larga, el participio va al final: Am Sonntag habe ich lange geschlafen. Nicht va antes del participio: Ich habe nicht gut geschlafen (no dormí bien).',
          examples: [
            { target: 'Ich habe einen Film gesehen.', base: 'Vi una película.' },
            {
              target: 'Am Sonntag habe ich lange geschlafen.',
              base: 'El domingo dormí hasta tarde.',
            },
          ],
        },
        takeaways: [
          'Usas gesehen, gelesen y geschlafen con el participio al final.',
          'Niegas con nicht antes del participio: ich habe nicht gut geschlafen.',
        ],
        exercises: [
          ex.translationChoice('gesehen', 'visto', ['leído', 'dormido', 'hecho'], ['de-gesehen'], {
            id: 'de.ex.8ds1gz7ap557t6',
          }),
          ex.translationChoice(
            'geschlafen',
            'dormido',
            ['visto', 'bebido', 'trabajado'],
            ['de-geschlafen'],
            { id: 'de.ex.ean5n8ehq68179' },
          ),
          ex.matchPairs(
            [
              ['gesehen', 'visto'],
              ['gelesen', 'leído'],
              ['geschlafen', 'dormido'],
              ['getrunken', 'bebido'],
            ],
            ['de-gesehen', 'de-gelesen', 'de-geschlafen', 'de-getrunken'],
            { id: 'de.ex.xnzcrifcstiq64' },
          ),
          ex.listenChoice(
            'Ich habe nicht gut geschlafen.',
            [
              'Ich habe sehr gut geschlafen.',
              'Du hast nicht gut geschlafen.',
              'Ich habe nicht viel gelesen.',
            ],
            ['de-geschlafen'],
            { id: 'de.ex.u8q1aodbgi1gcu' },
          ),
          ex.fillBlank(
            'Hast du das Buch ___?',
            '¿Leíste el libro?',
            'gelesen',
            ['gesehen', 'geschlafen', 'getrunken'],
            ['de-gelesen'],
            {
              id: 'de.ex.7361jwn5m95lae',
              skill: 'vocabulary',
              explanation: 'lesen (leer) → gelesen; sehen (ver) → gesehen.',
            },
          ),
          ex.orderWords(
            'Am Sonntag habe ich lange geschlafen.',
            'El domingo dormí hasta tarde.',
            ['de-geschlafen'],
            { id: 'de.ex.13b0ipzqd5f5ql' },
          ),
          question(
            'de.ex.4ymcukiywdbz82',
            SONNTAG,
            '¿Qué hizo Lena el sábado por la noche?',
            'Vio una película con Paul.',
            ['Leyó un libro sola.', 'Visitó a sus padres.', 'Durmió hasta tarde.'],
            ['de-gesehen'],
            'Escribe «Am Abend haben Paul und ich zusammen einen Film gesehen».',
          ),
          question(
            'de.ex.4xvx4so535zp65',
            SONNTAG,
            '¿Quién cocinó el domingo?',
            'El papá de Lena.',
            ['Lena.', 'La mamá de Lena.', 'Paul.'],
            ['de-gekocht', 'de-besucht'],
            'Lena visitó a sus padres: «Mein Vater hat gekocht».',
          ),
          ex.translateWrite(
            'Ayer vi una película.',
            'Gestern habe ich einen Film gesehen.',
            ['de-gestern', 'de-gesehen'],
            {
              id: 'de.ex.ao7y58krusednv',
              acceptedAnswers: ['Ich habe gestern einen Film gesehen.'],
            },
          ),
          ex.shortAnswer(
            'Was hast du am Sonntag gemacht?',
            '¿Qué hiciste el domingo? (Responde que leíste un libro.)',
            'Ich habe ein Buch gelesen.',
            ['Am Sonntag habe ich ein Buch gelesen.', 'Ich habe am Sonntag ein Buch gelesen.'],
            ['de-gelesen'],
            { id: 'de.ex.85u5wbrxce7w1b' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Schon oder noch nicht?',
        objective: 'Preguntar si alguien ya hizo algo y responder ya o todavía no.',
        intro: {
          explanation:
            'Schon es «ya» y noch nicht, «todavía no». Van antes del participio: Ich habe schon gegessen. Ich habe noch nicht gegessen. Para preguntar, haben va primero: Hast du schon gegessen? En español decimos «¿ya comiste?»; en alemán es el mismo Perfekt de siempre.',
          examples: [
            { target: 'Hast du schon gegessen?', base: '¿Ya comiste?' },
            { target: 'Nein, noch nicht.', base: 'No, todavía no.' },
          ],
        },
        takeaways: [
          'Preguntas con Hast du schon…? y respondes ja, schon o nein, noch nicht.',
          'Pones schon y noch nicht antes del participio.',
        ],
        exercises: [
          question(
            'de.ex.adwehxz4ung01i',
            SCHON,
            '¿Qué comió Tim?',
            'Pan con queso.',
            ['Pizza.', 'Una manzana.', 'Todavía no comió.'],
            ['de-schon', 'de-gegessen'],
            'Tim responde «Ja, ich habe schon ein Brot mit Käse gegessen».',
          ),
          question(
            'de.ex.hz2htclqhg3gay',
            SCHON,
            '¿Ya leyó Tim el libro?',
            'No, todavía no: jugó al fútbol con Max.',
            ['Sí, ya lo leyó.', 'Sí, lo leyó con Max.', 'No, durmió toda la tarde.'],
            ['de-noch-nicht', 'de-gelesen'],
            'Dice «Nein, noch nicht. Ich habe mit Max Fußball gespielt».',
          ),
          ex.translationChoice('schon', 'ya', ['todavía no', 'ayer', 'nunca'], ['de-schon'], {
            id: 'de.ex.al6tkrb9cjdvnn',
          }),
          ex.translationChoice(
            'noch nicht',
            'todavía no',
            ['ya', 'nunca', 'también'],
            ['de-noch-nicht'],
            { id: 'de.ex.q8len6mzq9257d' },
          ),
          ex.listenChoice(
            'Nein, ich habe noch nicht gegessen.',
            [
              'Ja, ich habe schon gegessen.',
              'Nein, ich habe noch nicht getrunken.',
              'Nein, er hat noch nicht gegessen.',
            ],
            ['de-noch-nicht', 'de-gegessen'],
            { id: 'de.ex.rfnyzbo9d3evoz' },
          ),
          ex.fillBlank(
            'Hast du ___ gegessen? — Ja, um zwölf Uhr.',
            '¿Ya comiste? — Sí, a las doce.',
            'schon',
            ['noch', 'nicht', 'nie'],
            ['de-schon'],
            {
              id: 'de.ex.bha5jx6n18x714',
              skill: 'vocabulary',
              explanation: '«¿Ya…?» se pregunta con schon: Hast du schon gegessen?',
            },
          ),
          ex.orderWords(
            'Ich habe das Buch noch nicht gelesen.',
            'Todavía no leí el libro.',
            ['de-noch-nicht', 'de-gelesen'],
            { id: 'de.ex.ivqws33pnle5k2' },
          ),
          ex.matchPairs(
            [
              ['schon', 'ya'],
              ['noch nicht', 'todavía no'],
              ['gestern', 'ayer'],
              ['die Party', 'la fiesta'],
            ],
            ['de-schon', 'de-noch-nicht', 'de-gestern', 'de-party'],
            { id: 'de.ex.6i4gwdsqwojw4v' },
          ),
          ex.translateWrite(
            'Todavía no comí.',
            'Ich habe noch nicht gegessen.',
            ['de-noch-nicht', 'de-gegessen'],
            { id: 'de.ex.kdy3cqazvpm8we' },
          ),
          ex.shortAnswer(
            'Hast du schon Kaffee getrunken?',
            '¿Ya tomaste café? (Responde que sí, que ya tomaste café.)',
            'Ja, ich habe schon Kaffee getrunken.',
            ['Ja, schon.', 'Ja, ich habe heute schon Kaffee getrunken.', 'Ja, schon getrunken.'],
            ['de-schon', 'de-getrunken'],
            { id: 'de.ex.vyamwslawren0w' },
          ),
        ],
      },
    ],
  },
};
