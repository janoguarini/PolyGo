import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { dialogue, ex, PT_B1_RATE, question, reading, w } from '../helpers';

/**
 * PT-BR B1 U12 «Problemas y soluciones» («Problemas e soluções», docs/PT_B1.md §3): explicar un
 * problema (o defeito, danificado, a garantia, o técnico, o barulho), reclamar por escrito con
 * registro formal (venho por meio deste…, solicito o reembolso) y negociar una solución. Conectores de
 * causa, consecuencia y concesión: já que, portanto, apesar de; embora + subjuntivo (embora seja caro
 * = aunque es caro: el español usa indicativo para un hecho, el portugués siempre subjuntivo); mesmo que
 * + subjuntivo; probabilidad: talvez + subjuntivo, provavelmente, pode ser que + subjuntivo.
 * Falsos amigos y contrastes: embora (aunque; ir embora = irse), o prejuízo (pérdida ≠ prejuicio =
 * preconceito), o defeito (falla de un aparato), o barulho (ruido), apesar do / da (contracción).
 * Variante: Brasil (a senhora en el trato formal, a gente). Escenarios: Paraty, Porto Alegre.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const LAVADORA = dialogue(
  'pt.stim.b1-u12-lavadora',
  'Marta llama al servicio al cliente de una tienda porque su lavadora nueva llegó dañada.',
  [
    ['Sérgio', 'Atendimento ao cliente, boa tarde. Em que posso ajudar?'],
    ['Marta', 'Boa tarde. Eu comprei uma máquina de lavar com vocês, mas ela chegou danificada.'],
    ['Sérgio', 'Que pena! E qual é o defeito?'],
    ['Marta', 'A porta está quebrada e ela não liga. Ela é nova e já não funciona!'],
    ['Sérgio', 'A máquina está na garantia, então um técnico pode ir à sua casa amanhã.'],
    ['Marta', 'Amanhã eu trabalho. Pode ser na sexta?'],
    ['Sérgio', 'Pode, sim. E se o técnico não conseguir consertar, a senhora recebe o reembolso.'],
    ['Marta', 'Ótimo. Obrigada pelo atendimento!'],
  ],
  PT_B1_RATE,
);

const POUSADA = reading(
  'pt.stim.b1-u12-pousada',
  'email',
  'Rodrigo le escribe a una pousada de Paraty después de un fin de semana malo.',
  [
    'Prezada equipe da pousada,',
    'Venho por meio deste e-mail reclamar do meu fim de semana na pousada.',
    'Apesar do preço alto, o quarto não estava limpo.',
    'Também teve muito barulho de uma festa até as duas da manhã.',
    'Eu reclamei na recepção, mas ninguém fez nada.',
    'Já que eu não consegui dormir, cheguei atrasado ao trabalho na segunda.',
    'Portanto, solicito o reembolso de uma diária.',
    'Atenciosamente, Rodrigo',
  ],
  { title: 'Reclamação' },
);

const VIZINHOS = dialogue(
  'pt.stim.b1-u12-vizinhos',
  'Helena y Tiago, vecinos de un edificio de Porto Alegre, buscan una solución al ruido.',
  [
    ['Helena', 'Oi, Tiago. Desculpa, mas a gente precisa conversar sobre o barulho.'],
    ['Tiago', 'Barulho? Que barulho?'],
    [
      'Helena',
      'A música do seu apartamento. Toda noite vai até uma da manhã, e eu acordo às seis.',
    ],
    [
      'Tiago',
      'Nossa, desculpa! Provavelmente é o meu irmão. Ele mora comigo agora e gosta de música alta.',
    ],
    ['Helena', 'Tudo bem, mas eu preciso dormir. Você tem uma solução?'],
    [
      'Tiago',
      'Claro. Depois das dez, ele vai usar fone de ouvido. Mesmo que ele não goste, eu vou falar com ele.',
    ],
    ['Helena', 'Perfeito! Assim fica bom para todo mundo.'],
    ['Tiago', 'E se tiver outro problema, pode falar comigo.'],
  ],
  PT_B1_RATE,
);

const LOJA = reading(
  'pt.stim.b1-u12-loja',
  'email',
  'Una tienda le responde a Juliana, que reclamó por un ventilador que llegó dañado.',
  [
    'Prezada Juliana,',
    'Recebemos a sua reclamação sobre o ventilador que chegou danificado.',
    'Pedimos desculpas pelo problema.',
    'Embora o ventilador não esteja mais na garantia, vamos fazer o reembolso total.',
    'Talvez o defeito seja da fábrica, e a senhora não deve ter prejuízo.',
    'O dinheiro vai estar na sua conta em até cinco dias.',
    'Atenciosamente, Equipe de atendimento ao cliente',
  ],
  { title: 'Sobre a sua reclamação' },
);

export const PT_B1_U12: PtUnitDef = {
  names: [
    'Marta',
    'Sérgio',
    'Rodrigo',
    'Helena',
    'Tiago',
    'Juliana',
    'Paraty',
    'Porto Alegre',
    'Bahia',
  ],
  support: [
    // Subjuntivo y otras formas verbales
    'chova',
    'viaje',
    'venha',
    'goste',
    'recebe',
    'reclamei',
    'reclamar',
    'consigo',
    'solicito',
    'pedimos',
    // Otras palabras
    'máquina',
    'lavar',
    'quebrada',
    'ouvido',
    'ventilador',
    'total',
  ],
  unit: {
    position: 12,
    title: 'Problemas y soluciones',
    titleEn: 'Problemas e soluções',
    description:
      'Explica un problema (o defeito, danificado, o barulho), reclama por escrito con registro formal y negocia una solución con conectores (já que, portanto, apesar de, embora, mesmo que) y probabilidad (talvez, provavelmente, pode ser que).',
    emoji: '🛠️',
    objective:
      'Puedes explicar un problema, presentar una reclamación formal y negociar una solución.',
    grammar: {
      title: 'Já que, portanto, apesar de · embora / mesmo que / talvez + subjuntivo',
      explanation:
        'Causa: já que (ya que), casi siempre al principio: já que você está aqui… Consecuencia: portanto (por lo tanto), propio de lo escrito y lo formal; en el habla se dice então o por isso. Concesión: apesar de (a pesar de) + sustantivo o infinitivo, con contracción: apesar do preço, apesar da chuva. Embora es «aunque», pero siempre lleva subjuntivo, incluso cuando el español usa indicativo para un hecho real: embora seja caro = aunque es caro. Mesmo que + subjuntivo es «aun si / aunque sea»: mesmo que chova, eu vou. Probabilidad: talvez + subjuntivo cuando va antes del verbo (talvez seja = tal vez sea), provavelmente con indicativo (provavelmente é) y pode ser que + subjuntivo (pode ser que chova). Falsos amigos: ir embora es «irse» (eu vou embora), y o prejuízo es «la pérdida» (prejuicio es preconceito). En una reclamación formal: Prezados senhores, venho por meio deste e-mail…, solicito o reembolso…, Atenciosamente.',
      examples: [
        {
          target: 'Embora seja caro, o hotel é muito bom.',
          base: 'Aunque es caro, el hotel es muy bueno.',
        },
        {
          target: 'Já que eu não consegui dormir, cheguei atrasado ao trabalho.',
          base: 'Ya que no pude dormir, llegué tarde al trabajo.',
        },
        {
          target: 'Talvez o defeito seja da fábrica.',
          base: 'Tal vez la falla sea de fábrica.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U12), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) «embora seja caro» traducido «aunque es caro» (la explicación dice que el portugués siempre usa subjuntivo: ¿hay usos con indicativo en el habla?); (2) «portanto» presentado como formal y «então / por isso» como su equivalente hablado; (3) «mesmo que» traducido «aun si» (se aceptan «incluso si», «aun cuando»), sin «aunque» para no repetir la traducción de embora; (4) «Talvez o defeito seja da fábrica» y «Pode ser que eu viaje para a Bahia»; (5) «o prejuízo» traducido «la pérdida» y «a senhora não deve ter prejuízo» en la respuesta de la tienda; (6) «o atendimento ao cliente» como nombre del servicio («Atendimento ao cliente, boa tarde») y firma («Equipe de atendimento ao cliente»): ¿se usa más «SAC»?; (7) «Também teve muito barulho» (ter impersonal) en un correo formal: ¿mejor «houve»?; (8) «solicito o reembolso de uma diária» y «Prezada equipe da pousada»; (9) «Mesmo que ele não goste, eu vou falar com ele» en el diálogo de vecinos; (10) «fone de ouvido» después de las diez; (11) «A máquina está na garantia» (estar na garantia) y «não esteja mais na garantia»; (12) «Já que eu estava doente, fiquei em casa»: ¿suena natural ya que con una causa conocida por quien escucha?; (13) en la tarea libre, «a gente é amigo» (concordancia con a gente).',
    },
    words: [
      w(
        'pt-embora',
        'embora',
        'aunque',
        'Embora seja caro, o hotel é muito bom.',
        'Aunque es caro, el hotel es muy bueno.',
        ['b1', 'problems', 'connectors'],
        { acceptedTranslations: ['si bien'] },
      ),
      w(
        'pt-ja-que',
        'já que',
        'ya que',
        'Já que você está aqui, vamos almoçar juntos.',
        'Ya que estás aquí, almorcemos juntos.',
        ['b1', 'problems', 'connectors'],
        { acceptedTranslations: ['puesto que', 'dado que'] },
      ),
      w(
        'pt-portanto',
        'portanto',
        'por lo tanto',
        'Eu não dormi bem. Portanto, estou cansado hoje.',
        'No dormí bien. Por lo tanto, estoy cansado hoy.',
        ['b1', 'problems', 'connectors'],
        { acceptedTranslations: ['por consiguiente'] },
      ),
      w(
        'pt-apesar-de',
        'apesar de',
        'a pesar de',
        'Apesar da chuva, a gente foi à praia.',
        'A pesar de la lluvia, fuimos a la playa.',
        ['b1', 'problems', 'connectors'],
      ),
      w(
        'pt-mesmo-que',
        'mesmo que',
        'aun si',
        'Vou à praia mesmo que chova.',
        'Voy a la playa aun si llueve.',
        ['b1', 'problems', 'connectors', 'subjunctive'],
        { acceptedTranslations: ['incluso si', 'aun cuando'] },
      ),
      w(
        'pt-talvez',
        'talvez',
        'tal vez',
        'Talvez o defeito seja da fábrica.',
        'Tal vez la falla sea de fábrica.',
        ['b1', 'problems', 'probability'],
        { acceptedTranslations: ['quizás', 'quizá'] },
      ),
      w(
        'pt-provavelmente',
        'provavelmente',
        'probablemente',
        'Provavelmente é o meu irmão.',
        'Probablemente es mi hermano.',
        ['b1', 'problems', 'probability'],
      ),
      w(
        'pt-pode-ser-que',
        'pode ser que',
        'puede ser que',
        'Pode ser que chova amanhã.',
        'Puede ser que llueva mañana.',
        ['b1', 'problems', 'probability', 'subjunctive'],
        { acceptedTranslations: ['es posible que'] },
      ),
      w(
        'pt-a-solucao',
        'a solução',
        'la solución',
        'A melhor solução é conversar com os vizinhos.',
        'La mejor solución es hablar con los vecinos.',
        ['b1', 'problems'],
        { acceptedTexts: ['solução'], emoji: '💡' },
      ),
      w(
        'pt-o-reembolso',
        'o reembolso',
        'el reembolso',
        'Eu quero o reembolso, por favor.',
        'Quiero el reembolso, por favor.',
        ['b1', 'problems', 'money'],
        { acceptedTranslations: ['la devolución del dinero'], acceptedTexts: ['reembolso'] },
      ),
      w(
        'pt-a-garantia',
        'a garantia',
        'la garantía',
        'A máquina ainda está na garantia.',
        'La máquina todavía está en garantía.',
        ['b1', 'problems'],
        { acceptedTexts: ['garantia'] },
      ),
      w(
        'pt-o-tecnico',
        'o técnico',
        'el técnico',
        'O técnico vem amanhã para consertar a máquina.',
        'El técnico viene mañana a arreglar la máquina.',
        ['b1', 'problems', 'people'],
        { acceptedTexts: ['técnico'], emoji: '🧑‍🔧' },
      ),
      w(
        'pt-danificado',
        'danificado',
        'dañado',
        'O meu celular chegou danificado.',
        'Mi celular llegó dañado.',
        ['b1', 'problems'],
        { acceptedTranslations: ['estropeado', 'averiado'] },
      ),
      w(
        'pt-o-defeito',
        'o defeito',
        'el defecto',
        'Qual é o defeito da máquina?',
        '¿Cuál es la falla de la máquina?',
        ['b1', 'problems'],
        { acceptedTranslations: ['la falla', 'la avería'], acceptedTexts: ['defeito'] },
      ),
      w(
        'pt-o-atendimento-ao-cliente',
        'o atendimento ao cliente',
        'el servicio al cliente',
        'Eu liguei para o atendimento ao cliente.',
        'Llamé al servicio al cliente.',
        ['b1', 'problems'],
        {
          acceptedTranslations: ['la atención al cliente'],
          acceptedTexts: ['atendimento ao cliente'],
          emoji: '☎️',
        },
      ),
      w(
        'pt-o-prejuizo',
        'o prejuízo',
        'la pérdida',
        'A empresa teve um prejuízo de dez mil reais.',
        'La empresa tuvo una pérdida de diez mil reales.',
        ['b1', 'problems', 'money'],
        { acceptedTranslations: ['el perjuicio'], acceptedTexts: ['prejuízo'] },
      ),
      w(
        'pt-o-barulho',
        'o barulho',
        'el ruido',
        'Tem muito barulho na rua: não consigo dormir.',
        'Hay mucho ruido en la calle: no puedo dormir.',
        ['b1', 'problems', 'home'],
        { acceptedTexts: ['barulho'], emoji: '🔊' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Chegou com defeito',
        objective:
          'Explicar qué problema tiene un producto: o defeito, danificado, a garantia, o técnico.',
        intro: {
          explanation:
            'O defeito es la falla de un aparato (qual é o defeito? = ¿qué falla tiene?); danificado es «dañado» y concuerda con el nombre: a máquina chegou danificada, o celular chegou danificado. Si el producto todavía está cubierto, está na garantia (en garantía), y o técnico viene a consertar (arreglar) el aparato. Fíjate: en portugués se dice estar na garantia, con artículo.',
          examples: [
            {
              target: 'O meu celular chegou danificado.',
              base: 'Mi celular llegó dañado.',
            },
            {
              target: 'A máquina ainda está na garantia.',
              base: 'La máquina todavía está en garantía.',
            },
          ],
        },
        takeaways: [
          'Explicas qué falla tiene algo: o defeito, chegou danificado.',
          'Dices que algo está na garantia y que o técnico vem consertar.',
        ],
        exercises: [
          ex.translationChoice(
            'o defeito',
            'el defecto',
            ['el deseo', 'el efecto', 'la deuda'],
            ['pt-o-defeito'],
            { id: 'pt.ex.f0zfub25wm0ujx' },
          ),
          ex.fillBlank(
            'A máquina chegou ___.',
            'La máquina llegó dañada.',
            'danificada',
            ['danificado', 'garantia'],
            ['pt-danificado'],
            {
              id: 'pt.ex.ygbxppmotzu3ni',
              explanation:
                'Danificado concuerda con a máquina, que es femenina: danificada. Danificado es la forma masculina (o celular chegou danificado) y garantia es un sustantivo («garantía»).',
            },
          ),
          ex.listenChoice(
            'A máquina ainda está na garantia.',
            ['A máquina não está mais na garantia.', 'O celular ainda está na garantia.'],
            ['pt-a-garantia'],
            { id: 'pt.ex.fobgxcgghwdwvl' },
          ),
          ex.translationChoice(
            'danificado',
            'dañado',
            ['dañino', 'arreglado', 'nuevo'],
            ['pt-danificado'],
            { id: 'pt.ex.ss0x5bji3vnxqk' },
          ),
          ex.fillBlank(
            'O ___ vem amanhã para consertar a máquina.',
            'El técnico viene mañana a arreglar la máquina.',
            'técnico',
            ['defeito', 'garantia'],
            ['pt-o-tecnico'],
            {
              id: 'pt.ex.8jl80s778r1hxr',
              skill: 'vocabulary',
              explanation:
                'Quien viene a arreglar es una persona: o técnico. O defeito es la falla y garantia es femenina (a garantia), así que no va con o.',
            },
          ),
          question(
            'pt.ex.7m2ulbkuwz96yh',
            LAVADORA,
            '¿Qué problema tiene la lavadora de Marta?',
            'La puerta está rota y no enciende',
            ['Hace mucho ruido', 'Pierde agua', 'Es de otro color'],
            ['pt-o-defeito', 'pt-danificado'],
            'Marta explica: «A porta está quebrada e ela não liga».',
          ),
          question(
            'pt.ex.vb035dxpdkgrms',
            LAVADORA,
            '¿Qué día va a ir el técnico a la casa de Marta?',
            'El viernes',
            ['Mañana', 'El lunes', 'Hoy por la tarde'],
            ['pt-o-tecnico', 'pt-a-garantia', 'pt-o-reembolso'],
            'Sérgio ofrece «amanhã», pero Marta trabaja y pregunta: «Pode ser na sexta?». Sérgio responde: «Pode, sim».',
          ),
          ex.matchPairs(
            [
              ['o defeito', 'el defecto'],
              ['danificado', 'dañado'],
              ['a garantia', 'la garantía'],
              ['o técnico', 'el técnico'],
            ],
            ['pt-o-defeito', 'pt-danificado', 'pt-a-garantia', 'pt-o-tecnico'],
            { id: 'pt.ex.kput1v1eoz54f5' },
          ),
          ex.translateWrite(
            'Mi celular llegó dañado.',
            'O meu celular chegou danificado.',
            ['pt-danificado'],
            {
              id: 'pt.ex.n11mh4g85mhojs',
              acceptedAnswers: [
                'Meu celular chegou danificado.',
                'O meu celular chegou danificado!',
                'Meu celular chegou danificado!',
              ],
            },
          ),
          ex.shortAnswer(
            'Qual é o defeito do seu computador?',
            '¿Qué falla tiene tu computadora? (Responde que la pantalla no funciona.)',
            'A tela não funciona.',
            [
              'A tela não está funcionando.',
              'O defeito é a tela.',
              'O defeito é que a tela não funciona.',
              'A tela não funciona!',
            ],
            ['pt-o-defeito'],
            { id: 'pt.ex.v6l3t0kzz83eeq' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Atendimento ao cliente',
        objective:
          'Pedir una solución: o atendimento ao cliente, o reembolso, a solução, o prejuízo, o barulho.',
        intro: {
          explanation:
            'O atendimento ao cliente es el servicio al cliente (eu liguei para o atendimento ao cliente). O reembolso es la devolución del dinero: eu quero o reembolso. A solução es femenina, como en español. Dos falsos amigos: o prejuízo es «la pérdida» (de dinero, por ejemplo), no «el prejuicio», que en portugués es o preconceito; y o barulho es «el ruido» (muito barulho).',
          examples: [
            { target: 'Eu quero o reembolso, por favor.', base: 'Quiero el reembolso, por favor.' },
            {
              target: 'A empresa teve um prejuízo de dez mil reais.',
              base: 'La empresa tuvo una pérdida de diez mil reales.',
            },
          ],
        },
        takeaways: [
          'Pides una solución o el reembolso al atendimento ao cliente.',
          'Sabes que o prejuízo es una pérdida y o barulho es el ruido.',
        ],
        exercises: [
          ex.translationChoice(
            'o prejuízo',
            'la pérdida',
            ['el prejuicio', 'el precio', 'el juicio'],
            ['pt-o-prejuizo'],
            { id: 'pt.ex.7lohmybwgpobc4' },
          ),
          ex.fillBlank(
            'A empresa teve um ___ de dez mil reais.',
            'La empresa tuvo una pérdida de diez mil reales.',
            'prejuízo',
            ['reembolso', 'barulho'],
            ['pt-o-prejuizo'],
            {
              id: 'pt.ex.dfn6a74jz8urm3',
              skill: 'vocabulary',
              explanation:
                'Perder dinero es ter um prejuízo (tener una pérdida). O reembolso es el dinero que te devuelven y o barulho es el ruido.',
            },
          ),
          ex.listenChoice(
            'Eu quero o reembolso, por favor.',
            ['Eu quero a garantia, por favor.', 'Eu não quero o reembolso.'],
            ['pt-o-reembolso'],
            { id: 'pt.ex.bk4azo7x636d2p' },
          ),
          ex.translationChoice(
            'o barulho',
            'el ruido',
            ['la música', 'el bar', 'la basura'],
            ['pt-o-barulho'],
            { id: 'pt.ex.ucaumwsr5cdl5b' },
          ),
          ex.fillBlank(
            'Tem muito ___ na rua: não consigo dormir.',
            'Hay mucho ruido en la calle: no puedo dormir.',
            'barulho',
            ['prejuízo', 'reembolso'],
            ['pt-o-barulho'],
            {
              id: 'pt.ex.sa6gg934ja3b29',
              skill: 'vocabulary',
              explanation:
                'Lo que no te deja dormir es o barulho (el ruido). O prejuízo es una pérdida y o reembolso, la devolución del dinero.',
            },
          ),
          question(
            'pt.ex.cdnht3dcfcr9v6',
            VIZINHOS,
            '¿Por qué Helena habla con Tiago?',
            'Por la música fuerte de su apartamento por la noche',
            [
              'Porque Tiago estaciona en su lugar',
              'Por el ruido de una obra',
              'Porque Tiago no la saluda',
            ],
            ['pt-o-barulho', 'pt-provavelmente'],
            'Helena dice: «a gente precisa conversar sobre o barulho… A música do seu apartamento. Toda noite vai até uma da manhã».',
          ),
          question(
            'pt.ex.6obhx3bw1w2gv3',
            VIZINHOS,
            '¿Qué solución propone Tiago?',
            'Que su hermano use auriculares después de las diez',
            [
              'Que su hermano se mude',
              'Que Helena cambie de habitación',
              'Poner la música solo los fines de semana',
            ],
            ['pt-a-solucao', 'pt-mesmo-que'],
            'Tiago dice: «Depois das dez, ele vai usar fone de ouvido».',
          ),
          question(
            'pt.ex.itn3offp1hi6le',
            LAVADORA,
            '¿Qué pasa si el técnico no puede arreglar la lavadora?',
            'Marta recibe el reembolso',
            [
              'Marta paga el arreglo',
              'La tienda cambia solo la puerta',
              'Marta pierde la garantía',
            ],
            ['pt-o-reembolso', 'pt-o-atendimento-ao-cliente'],
            'Sérgio dice: «se o técnico não conseguir consertar, a senhora recebe o reembolso».',
          ),
          ex.translateWrite(
            'Quiero hablar con el servicio al cliente.',
            'Eu quero falar com o atendimento ao cliente.',
            ['pt-o-atendimento-ao-cliente'],
            {
              id: 'pt.ex.tlog3050hsi62a',
              acceptedAnswers: [
                'Quero falar com o atendimento ao cliente.',
                'Eu quero falar com o atendimento ao cliente, por favor.',
                'Quero falar com o atendimento ao cliente, por favor.',
              ],
            },
          ),
          ex.shortAnswer(
            'Qual é a melhor solução para o barulho?',
            '¿Cuál es la mejor solución para el ruido? (Responde que la mejor solución es hablar con los vecinos.)',
            'A melhor solução é conversar com os vizinhos.',
            [
              'A melhor solução é falar com os vizinhos.',
              'É conversar com os vizinhos.',
              'É falar com os vizinhos.',
              'Conversar com os vizinhos.',
              'Falar com os vizinhos.',
            ],
            ['pt-a-solucao'],
            { id: 'pt.ex.vsn8ij553wlmco' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Já que, portanto, apesar de',
        objective: 'Explicar causas, consecuencias y contrastes con já que, portanto y apesar de.',
        intro: {
          explanation:
            'Já que (ya que) presenta la causa, casi siempre al principio: já que você está aqui, vamos almoçar. Portanto (por lo tanto) presenta la consecuencia y es propio de lo escrito y formal; en el habla se dice então o por isso. Apesar de (a pesar de) va con un sustantivo o un infinitivo y se contrae con el artículo: apesar do preço, apesar da chuva, apesar dos problemas.',
          examples: [
            {
              target: 'Apesar da chuva, a gente foi à praia.',
              base: 'A pesar de la lluvia, fuimos a la playa.',
            },
            {
              target: 'Eu não dormi bem. Portanto, estou cansado hoje.',
              base: 'No dormí bien. Por lo tanto, estoy cansado hoy.',
            },
          ],
        },
        takeaways: [
          'Das la causa con já que y la consecuencia con portanto.',
          'Contrastas con apesar do / da + sustantivo.',
        ],
        exercises: [
          ex.translationChoice(
            'portanto',
            'por lo tanto',
            ['por lo menos', 'sin embargo', 'mientras tanto'],
            ['pt-portanto'],
            { id: 'pt.ex.xnd2mu34uwoqm9' },
          ),
          ex.fillBlank(
            '___ você está aqui, vamos almoçar juntos.',
            'Ya que estás aquí, almorcemos juntos.',
            'Já que',
            ['Apesar de', 'Portanto'],
            ['pt-ja-que'],
            {
              id: 'pt.ex.gyjwxmn55mtlr3',
              explanation:
                'Estar aquí es la causa: já que (ya que). Apesar de es «a pesar de» (contraste) y portanto es «por lo tanto», que va con la consecuencia, no con la causa.',
            },
          ),
          ex.listenChoice(
            'Apesar da chuva, a gente foi à praia.',
            ['Apesar do frio, a gente foi à praia.', 'Apesar da chuva, a gente foi ao cinema.'],
            ['pt-apesar-de'],
            { id: 'pt.ex.1iu0500j1y17dx' },
          ),
          ex.translationChoice(
            'apesar de',
            'a pesar de',
            ['a causa de', 'además de', 'después de'],
            ['pt-apesar-de'],
            { id: 'pt.ex.qzkfj1jz2p4siv' },
          ),
          ex.fillBlank(
            'Apesar ___ preço alto, o quarto não estava limpo.',
            'A pesar del precio alto, la habitación no estaba limpia.',
            'do',
            ['da', 'de'],
            ['pt-apesar-de'],
            {
              id: 'pt.ex.9siyr0qjh62e8w',
              explanation:
                'Apesar de + o preço se contrae: apesar do preço (a pesar del precio). Da es para femeninos (apesar da chuva), y de sin artículo no va antes de o preço.',
            },
          ),
          ex.fillBlank(
            'Eu não dormi bem. ___, estou cansado hoje.',
            'No dormí bien. Por lo tanto, estoy cansado hoy.',
            'Portanto',
            ['Já que', 'Apesar de'],
            ['pt-portanto'],
            {
              id: 'pt.ex.sd0t9dq5wxnr9n',
              explanation:
                'Estar cansado es la consecuencia: portanto (por lo tanto). Já que introduce una causa y apesar de, un contraste; ninguno de los dos va solo antes de una coma.',
            },
          ),
          question(
            'pt.ex.0calvi1a3nrzis',
            POUSADA,
            '¿Por qué Rodrigo llegó tarde al trabajo?',
            'Porque no pudo dormir por el ruido de una fiesta',
            [
              'Porque perdió el autobús',
              'Porque la pousada estaba lejos',
              'Porque tuvo que esperar en la recepción',
            ],
            ['pt-ja-que', 'pt-o-barulho'],
            'Rodrigo escribe: «teve muito barulho de uma festa até as duas da manhã… Já que eu não consegui dormir, cheguei atrasado ao trabalho».',
          ),
          question(
            'pt.ex.48vxxn405ah4rd',
            POUSADA,
            '¿Qué pide Rodrigo al final?',
            'El reembolso de una noche',
            ['Otra habitación', 'Una noche gratis en otra fecha', 'Hablar con el dueño'],
            ['pt-portanto', 'pt-o-reembolso'],
            'Rodrigo termina: «Portanto, solicito o reembolso de uma diária». A diária es el precio de una noche.',
          ),
          ex.translateWrite(
            'A pesar del ruido, dormí bien.',
            'Apesar do barulho, eu dormi bem.',
            ['pt-apesar-de', 'pt-o-barulho'],
            {
              id: 'pt.ex.i0rh62x1fwjg8k',
              acceptedAnswers: [
                'Apesar do barulho, dormi bem.',
                'Apesar do barulho dormi bem.',
                'Apesar do barulho eu dormi bem.',
                'Eu dormi bem apesar do barulho.',
                'Dormi bem apesar do barulho.',
              ],
            },
          ),
          ex.shortAnswer(
            'Por que você não foi à festa?',
            '¿Por qué no fuiste a la fiesta? (Responde con já que: como estabas enfermo, te quedaste en casa.)',
            'Já que eu estava doente, fiquei em casa.',
            [
              'Já que estava doente, fiquei em casa.',
              'Já que eu estava doente, eu fiquei em casa.',
              'Já que eu estava doente fiquei em casa.',
              'Fiquei em casa já que eu estava doente.',
              'Eu fiquei em casa já que estava doente.',
            ],
            ['pt-ja-que'],
            { id: 'pt.ex.35ggq9adwhzwq9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Embora seja caro…',
        objective: 'Hacer concesiones con embora y mesmo que + subjuntivo.',
        intro: {
          explanation:
            'Embora es «aunque», pero siempre lleva subjuntivo, incluso cuando el español usa indicativo para un hecho real: embora seja caro, o hotel é bom = aunque es caro, el hotel es bueno. Nunca digas embora é. Mesmo que + subjuntivo es «aun si» o «aunque» con algo que todavía no pasó: vou à praia mesmo que chova. Falso amigo: ir embora no tiene nada que ver: es «irse» (já vou embora = ya me voy).',
          examples: [
            {
              target: 'Embora seja caro, o hotel é muito bom.',
              base: 'Aunque es caro, el hotel es muy bueno.',
            },
            { target: 'Vou à praia mesmo que chova.', base: 'Voy a la playa aun si llueve.' },
          ],
        },
        takeaways: [
          'Usas embora + subjuntivo (embora seja) donde el español dice «aunque es».',
          'Usas mesmo que + subjuntivo para «aun si»: mesmo que chova.',
        ],
        exercises: [
          ex.translationChoice('embora', 'aunque', ['ahora', 'afuera', 'entonces'], ['pt-embora'], {
            id: 'pt.ex.pkz9li6r9cco87',
          }),
          ex.fillBlank(
            'Embora o hotel ___ caro, a gente gostou muito.',
            'Aunque el hotel es caro, nos gustó mucho.',
            'seja',
            ['é', 'foi'],
            ['pt-embora'],
            {
              id: 'pt.ex.6nax27stld7iiy',
              explanation:
                'Embora siempre pide subjuntivo: embora seja caro, aunque en español digas «aunque es caro». É y foi son indicativo y no van después de embora.',
            },
          ),
          ex.listenChoice(
            'Embora seja caro, o hotel é muito bom.',
            ['Embora seja barato, o hotel é muito bom.', 'Embora seja caro, o hotel não é bom.'],
            ['pt-embora'],
            { id: 'pt.ex.knr1os6kowzavi' },
          ),
          ex.translationChoice(
            'mesmo que',
            'aun si',
            ['lo mismo que', 'igual que', 'ya que'],
            ['pt-mesmo-que'],
            { id: 'pt.ex.9iatdk9kvn8zsy' },
          ),
          ex.fillBlank(
            'Mesmo que ___ caro, eu vou comprar.',
            'Aunque sea caro, lo voy a comprar.',
            'seja',
            ['é', 'foi'],
            ['pt-mesmo-que'],
            {
              id: 'pt.ex.i7awbufn66d9ry',
              explanation:
                'Mesmo que siempre pide subjuntivo: mesmo que seja caro (aunque sea caro). É y foi son indicativo.',
            },
          ),
          question(
            'pt.ex.tpncqsgd3flbjh',
            LOJA,
            '¿Qué decide la tienda?',
            'Devolverle todo el dinero a Juliana',
            [
              'Mandar un técnico',
              'Cambiar el ventilador por otro',
              'Nada, porque ya no hay garantía',
            ],
            ['pt-embora', 'pt-o-reembolso'],
            'La tienda escribe: «Embora o ventilador não esteja mais na garantia, vamos fazer o reembolso total».',
          ),
          question(
            'pt.ex.i9v0thjkbucs9o',
            LOJA,
            '¿Por qué la tienda no quiere que Juliana pierda dinero?',
            'Porque tal vez la falla sea de fábrica',
            [
              'Porque el ventilador está en garantía',
              'Porque el ventilador era barato',
              'Porque Juliana compra mucho en la tienda',
            ],
            ['pt-talvez', 'pt-o-defeito', 'pt-o-prejuizo'],
            'La tienda escribe: «Talvez o defeito seja da fábrica, e a senhora não deve ter prejuízo».',
          ),
          ex.orderWords(
            'Eu vou comprar o celular mesmo que seja caro.',
            'Voy a comprar el celular aunque sea caro.',
            ['pt-mesmo-que'],
            { id: 'pt.ex.jfuiyjb7s7po6r' },
          ),
          ex.translateWrite(
            'Aunque es caro, el hotel es muy bueno.',
            'Embora seja caro, o hotel é muito bom.',
            ['pt-embora'],
            {
              id: 'pt.ex.bhpyvxqg6dfg5i',
              acceptedAnswers: [
                'Embora seja caro o hotel é muito bom.',
                'Embora o hotel seja caro, ele é muito bom.',
                'O hotel é muito bom, embora seja caro.',
                'Embora seja caro, o hotel é ótimo.',
              ],
            },
          ),
          ex.shortAnswer(
            'Você vai à praia amanhã?',
            '¿Vas a ir a la playa mañana? (Responde que sí, que vas aun si llueve: usa mesmo que.)',
            'Vou, mesmo que chova.',
            [
              'Sim, mesmo que chova.',
              'Sim, vou mesmo que chova.',
              'Vou sim, mesmo que chova.',
              'Sim, eu vou, mesmo que chova.',
              'Vou mesmo que chova.',
              'Sim, vou, mesmo que chova.',
            ],
            ['pt-mesmo-que'],
            { id: 'pt.ex.5rbo4n8n4mn2eo' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Talvez, provavelmente',
        objective:
          'Decir qué es probable con talvez, provavelmente y pode ser que, y resolver un problema con todo lo de la unidad.',
        intro: {
          explanation:
            'Talvez (tal vez) lleva subjuntivo cuando va antes del verbo: talvez seja (tal vez sea), talvez o técnico venha amanhã. Provavelmente (probablemente) va con indicativo: provavelmente é o meu irmão. Pode ser que (puede ser que) siempre lleva subjuntivo, como en español: pode ser que chova. Con estas tres expresiones explicas qué crees que pasó o va a pasar sin estar seguro.',
          examples: [
            {
              target: 'Talvez o defeito seja da fábrica.',
              base: 'Tal vez la falla sea de fábrica.',
            },
            { target: 'Provavelmente é o meu irmão.', base: 'Probablemente es mi hermano.' },
          ],
        },
        takeaways: [
          'Dices qué es probable: talvez + subjuntivo, provavelmente + indicativo.',
          'Usas pode ser que + subjuntivo para algo posible: pode ser que chova.',
        ],
        exercises: [
          ex.translationChoice(
            'provavelmente',
            'probablemente',
            ['finalmente', 'rápidamente', 'realmente'],
            ['pt-provavelmente'],
            { id: 'pt.ex.uag7ynrv8dpeau' },
          ),
          ex.fillBlank(
            'Talvez o defeito ___ da fábrica.',
            'Tal vez la falla sea de fábrica.',
            'seja',
            ['é', 'foi'],
            ['pt-talvez'],
            {
              id: 'pt.ex.juglbdfnjf5lqp',
              explanation:
                'Talvez antes del verbo pide subjuntivo: talvez seja (tal vez sea), como en español. É y foi son indicativo.',
            },
          ),
          ex.listenChoice(
            'Pode ser que chova amanhã.',
            ['Pode ser que chova hoje.', 'Vai chover amanhã.'],
            ['pt-pode-ser-que'],
            { id: 'pt.ex.w54c7frm1hqmza' },
          ),
          ex.fillBlank(
            '___ é o meu irmão: ele gosta de música alta.',
            'Probablemente es mi hermano: le gusta la música fuerte.',
            'Provavelmente',
            ['Embora', 'Mesmo que'],
            ['pt-provavelmente'],
            {
              id: 'pt.ex.6ypqrhz6am5vp6',
              skill: 'vocabulary',
              explanation:
                'Provavelmente (probablemente) va con indicativo: provavelmente é. Embora y mesmo que son de concesión («aunque», «aun si») y además pedirían subjuntivo.',
            },
          ),
          question(
            'pt.ex.z8sse3ivjr7gp1',
            VIZINHOS,
            'Según Tiago, ¿quién pone la música?',
            'Probablemente su hermano',
            ['Él mismo', 'Una vecina del edificio', 'Unos amigos de visita'],
            ['pt-provavelmente', 'pt-o-barulho'],
            'Tiago dice: «Provavelmente é o meu irmão. Ele mora comigo agora e gosta de música alta».',
          ),
          question(
            'pt.ex.zaxsmdjhy7db42',
            POUSADA,
            '¿Qué hizo la recepción cuando Rodrigo se quejó?',
            'Nada',
            ['Le cambió la habitación', 'Le devolvió el dinero', 'Paró la fiesta'],
            ['pt-apesar-de', 'pt-a-solucao'],
            'Rodrigo escribe: «Eu reclamei na recepção, mas ninguém fez nada».',
          ),
          question(
            'pt.ex.zqov5dewupafkw',
            LOJA,
            '¿Cuándo va a tener Juliana el dinero en su cuenta?',
            'En un máximo de cinco días',
            ['Mañana', 'En un mes', 'Cuando devuelva el ventilador'],
            ['pt-o-reembolso', 'pt-o-atendimento-ao-cliente'],
            'La tienda escribe: «O dinheiro vai estar na sua conta em até cinco dias».',
          ),
          ex.matchPairs(
            [
              ['talvez', 'tal vez'],
              ['provavelmente', 'probablemente'],
              ['pode ser que', 'puede ser que'],
              ['embora', 'aunque'],
            ],
            ['pt-talvez', 'pt-provavelmente', 'pt-pode-ser-que', 'pt-embora'],
            { id: 'pt.ex.oofkuoqtfpfprq' },
          ),
          ex.translateWrite(
            'Tal vez el técnico venga mañana.',
            'Talvez o técnico venha amanhã.',
            ['pt-talvez', 'pt-o-tecnico'],
            {
              id: 'pt.ex.reiw9f0zbtdb2q',
              acceptedAnswers: [
                'Talvez o técnico venha amanhã!',
                'Amanhã talvez o técnico venha.',
                'Pode ser que o técnico venha amanhã.',
              ],
            },
          ),
          ex.shortAnswer(
            'Você vai viajar nas férias?',
            '¿Vas a viajar en las vacaciones? (Responde con pode ser que: puede ser que viajes a Bahía.)',
            'Pode ser que eu viaje para a Bahia.',
            [
              'Pode ser que viaje para a Bahia.',
              'Pode ser que eu viaje pra Bahia.',
              'Pode ser que eu viaje para a Bahia nas férias.',
              'Pode ser que sim: pode ser que eu viaje para a Bahia.',
            ],
            ['pt-pode-ser-que'],
            { id: 'pt.ex.ejwv72bu0esjmz' },
          ),
        ],
      },
    ],
  },
};

const common = (minSentences: number): WritingRequirement[] => [
  {
    id: 'sentences',
    label: `Escribes al menos ${minSentences} oraciones`,
    kind: 'min_sentences',
    min: minSentences,
  },
  { id: 'capital', label: 'Cada oración empieza con mayúscula', kind: 'capital_start' },
  {
    id: 'punctuation',
    label: 'Terminas con punto, signo de exclamación o de pregunta',
    kind: 'end_punctuation',
  },
];

const base = { language: 'pt', allowInvented: true as const, maxChars: 1500 };

/** Conectores de la unidad (causa, consecuencia, concesión). */
const CONECTORES: string[][] = [
  ['embora'],
  ['já', 'que'],
  ['portanto'],
  ['apesar', 'de|do|da|dos|das'],
  ['mesmo', 'que'],
];

/** Tareas de escritura de la unidad (docs/PT_B1.md). */
export const PT_B1_U12_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'pt.b1.wt.reclamacao',
    kind: 'guided',
    codes: [],
    lesson: 'pt-b1-u12-l05',
    title: 'Una reclamación formal',
    instructions:
      'Escribe un correo formal de reclamo a una tienda, un hotel o una pousada (real o inventado): saluda con Prezado/Prezada, explica el problema (venho por meio deste e-mail…), da causas y contrastes con los conectores de la unidad (já que, apesar de, embora…) y pide una solución (solicito o reembolso…). Termina con Atenciosamente.',
    prompts: ['Qual foi o problema?', 'Que solução você quer?'],
    requirements: [
      {
        id: 'formal',
        label: 'Usas fórmulas formales (Prezado/Prezada, venho por meio deste, Atenciosamente)',
        kind: 'pattern',
        patterns: [
          ['prezado|prezada|prezados|prezadas'],
          ['venho', 'por', 'meio'],
          ['atenciosamente'],
        ],
      },
      {
        id: 'connectors',
        label: 'Usas conectores (já que, portanto, apesar de, embora, mesmo que)',
        kind: 'pattern',
        patterns: CONECTORES,
      },
      {
        id: 'request',
        label: 'Pides una solución (solicito, o reembolso, a solução…)',
        kind: 'pattern',
        patterns: [['solicito'], ['reembolso'], ['solução']],
      },
      ...common(5),
    ],
    model:
      'Prezada equipe da loja, venho por meio deste e-mail reclamar de uma máquina de lavar. Eu comprei a máquina na semana passada, mas ela chegou danificada: a porta está quebrada e ela não liga. Embora a máquina esteja na garantia, o técnico ainda não foi à minha casa. Já que eu preciso da máquina todo dia, isso é um problema para a minha família. Portanto, solicito o reembolso ou uma máquina nova. Atenciosamente, Marta.',
    checklist: [
      'Empiezo con Prezado/Prezada y venho por meio deste e-mail…, y termino con Atenciosamente.',
      'Explico el problema con detalles (o defeito, chegou danificado…) y uso conectores: já que, apesar de, portanto.',
      'Después de embora y mesmo que uso el subjuntivo (embora esteja, mesmo que seja).',
    ],
  },
  {
    ...base,
    id: 'pt.b1.wt.problema-resolvido',
    kind: 'free',
    codes: [],
    lesson: 'pt-b1-u12-final',
    block: 3,
    title: 'Escritura libre: un problema que resolviste',
    instructions:
      'Cuenta un problema que tuviste (con un vecino, una compra, un viaje, el trabajo…) y cómo lo resolviste: qué pasó, qué hiciste y qué aprendiste. Usa conectores para explicar causas y contrastes. No hay una respuesta correcta: compara tu texto con el modelo y revisa la lista de control.',
    prompts: ['Que problema você teve?', 'Como você resolveu o problema?', 'Qual foi a solução?'],
    requirements: [
      {
        id: 'connectors',
        label: 'Pista: usa conectores (já que, apesar de, embora, portanto…)',
        kind: 'pattern',
        patterns: CONECTORES,
        optional: true,
      },
      {
        id: 'solution',
        label: 'Pista: cuenta cuál fue la solución',
        kind: 'pattern',
        patterns: [['solução'], ['resolvi'], ['resolveu'], ['resolver']],
        optional: true,
      },
      { id: 'words', label: 'Pista: unas 80 palabras', kind: 'min_words', min: 80, optional: true },
    ],
    model:
      'No ano passado, eu tive um problema com o meu vizinho. Toda sexta tinha festa no apartamento dele até as duas da manhã, e eu não dormia nada. Embora eu não goste de brigar, um dia eu fui conversar com ele. Já que ele é muito simpático, a conversa foi fácil. A gente encontrou uma solução juntos: agora as festas vão só até as onze. Apesar do problema, hoje a gente é amigo. Portanto, eu aprendi uma coisa: conversar com calma é sempre a melhor solução.',
    checklist: [
      'Cuento el problema en pasado (tive, tinha, fui) y explico la causa (já que…).',
      'Uso conectores de contraste: apesar do…, embora + subjuntivo.',
      'Digo cuál fue la solución y qué aprendí (portanto…).',
    ],
  },
];
