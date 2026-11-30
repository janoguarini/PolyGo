import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { dialogue, ex, PT_B1_RATE, question, reading, w } from '../helpers';

/**
 * PT-BR B1 U10 «Noticias y medios» (docs/PT_B1.md §3): el discurso indireto (disse que, explicou que,
 * contou que + cambio de tiempo: é → era, está → estava, vai → ia); las preguntas indirectas (perguntou
 * se, perguntou onde / quem); pedir para + infinitivo (pessoal) en el habla (pediu para eu ligar, pediu
 * para a gente mandar) frente a pediu que + subjuntivo en lo formal (sólo reconocer); segundo y de acordo
 * com para citar la fuente.
 * Falsos amigos: o jornal (periódico o noticiero, no «el jornal» = sueldo por día); a matéria (artículo,
 * nota; también asignatura); segundo (según y segundo); a testemunha (siempre femenino, también para un
 * hombre); apagar o incêndio (aquí sí «apagar» un fuego).
 * Variante: portugués de Brasil (a prefeitura, o repórter, a previsão do tempo, a gente).
 * Cultura: una tormenta en Recife en la radio, los titulares del día, una testigo de un incendio en
 * Belém y el mensaje que resume una reunión de trabajo.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const MANCHETES = reading(
  'pt.stim.b1-u10-manchetes',
  'post',
  'Los titulares del día en un sitio de noticias.',
  [
    'Recife: tempestade deixa cinquenta famílias fora de casa.',
    'Manaus: incêndio destrói loja no centro de madrugada; ninguém ficou ferido.',
    'Governo anuncia bolsas para mil estudantes de escolas públicas.',
    'Futebol: o Bahia ganha do Grêmio por 2 a 1 em Salvador.',
    'A Festa Junina de Campina Grande começa nesta sexta-feira.',
    'Previsão do tempo: sol em São Paulo e chuva no Sul.',
  ],
  { title: 'As manchetes do dia' },
);

const RADIO = dialogue(
  'pt.stim.b1-u10-radio',
  'Una noticia de radio: Rafael, en el estudio, habla con la reportera Lívia, que está en Recife.',
  [
    [
      'Rafael',
      'Boa noite. Uma tempestade muito forte caiu hoje à tarde sobre Recife. Lívia, o que ocorreu na cidade?',
    ],
    ['Lívia', 'Boa noite, Rafael. Choveu durante três horas e muitas ruas ficaram cheias de água.'],
    ['Rafael', 'Alguém ficou ferido?'],
    [
      'Lívia',
      'Segundo os bombeiros, ninguém ficou ferido, mas cinquenta famílias tiveram que sair de casa.',
    ],
    ['Rafael', 'E onde essas famílias vão dormir?'],
    ['Lívia', 'A prefeitura disse que elas vão ficar numa escola até domingo.'],
    ['Rafael', 'E amanhã? Vai continuar chovendo?'],
    [
      'Lívia',
      'De acordo com a previsão do tempo, sim. Por isso, a prefeitura pediu para as pessoas não saírem de casa.',
    ],
  ],
  PT_B1_RATE,
);

const RECADO = reading(
  'pt.stim.b1-u10-recado',
  'message',
  'Bia les manda a sus compañeros un resumen de la reunión de trabajo.',
  [
    'Oi, gente! Um resumo da reunião de hoje para quem não foi.',
    'A chefe contou que a empresa vai abrir uma loja nova em Fortaleza.',
    'Ela explicou que a loja ia abrir em março, mas agora só vai abrir em maio.',
    'O Caio perguntou se alguém da equipe ia trabalhar lá, e ela respondeu que ainda não sabia.',
    'Ela também pediu para a gente mandar os relatórios até sexta.',
    'Ah, e perguntou quem queria fazer o curso de inglês. Eu já disse que quero!',
    'Beijos, Bia',
  ],
  { from: 'Bia' },
);

const TESTEMUNHA = dialogue(
  'pt.stim.b1-u10-testemunha',
  'En Belém, un periodista habla con doña Neusa, que vio un incendio en su calle.',
  [
    [
      'Paulo',
      'Boa tarde, senhora. Sou jornalista e estou fazendo uma reportagem sobre o incêndio. A senhora viu o que aconteceu?',
    ],
    ['Neusa', 'Vi, sim. Eu estava na padaria quando vi a fumaça saindo da loja.'],
    ['Paulo', 'Que horas eram?'],
    ['Neusa', 'Eram umas seis da manhã. Liguei para os bombeiros na hora.'],
    ['Paulo', 'E o dono da loja já falou com a senhora?'],
    ['Neusa', 'Falou. Ele disse que a loja estava fechada e que não tinha ninguém lá dentro.'],
    ['Paulo', 'Posso escrever o seu nome na matéria?'],
    ['Neusa', 'Prefiro que não. Pode escrever só que uma testemunha viu tudo.'],
  ],
  PT_B1_RATE,
);

export const PT_B1_U10: PtUnitDef = {
  names: [
    'Rafael',
    'Lívia',
    'Bia',
    'Caio',
    'Paulo',
    'Neusa',
    'Bahia',
    'Grêmio',
    'Festa Junina',
    'Campina Grande',
    'Recife',
    'Manaus',
    'Salvador',
    'São Paulo',
    'Fortaleza',
    'Belém',
  ],
  support: [
    // Discurso indireto y otras formas verbales
    'disse',
    'ocorreu',
    'lê',
    'apagaram',
    'destrói',
    'anuncia',
    'ganha',
    'tiveram',
    'continuar',
    'saírem',
    'abrir',
    'sabia',
    'escrever',
    // Léxico
    'forte',
    'cheias',
    'ferido',
    'bombeiros',
    'madrugada',
    'públicas',
    'previsão',
    'chuva',
    'resumo',
    'relatórios',
    'fumaça',
    'dentro',
    'deixa',
    'deixou',
    'ocorrido',
    'durante',
    'ficaram',
    'escrevendo',
    'fazendo',
  ],
  unit: {
    position: 10,
    title: 'Noticias y medios',
    titleEn: 'Notícias e mídia',
    description:
      'Entender titulares y noticias, citar la fuente (segundo, de acordo com) y contar lo que otra persona dijo, preguntó o pidió con el discurso indireto (disse que, perguntou se, pediu para).',
    emoji: '📰',
    objective:
      'Puedes contar una noticia, transmitir lo que dijo o preguntó otra persona y hablar de los medios que consultas.',
    grammar: {
      title: 'Discurso indireto · perguntou se · pediu para',
      explanation:
        'Para contar lo que alguien dijo se usa disse que, explicou que o contou que, y el tiempo verbal retrocede como en español: «Estou cansado» → ele disse que estava cansado; «A loja vai abrir em maio» → ela disse que a loja ia abrir em maio; «É fácil» → disse que era fácil. Las preguntas de sí o no se cuentan con perguntou se («preguntó si»); las otras, con la misma palabra interrogativa (perguntou onde, perguntou quem). Para un pedido, en el habla de Brasil se dice pediu para + infinitivo, que lleva su propio sujeto (pediu para eu ligar = «me pidió que llamara»; pediu para a gente mandar). En textos formales verás pediu que + subjuntivo (pediu que as pessoas não saíssem): basta reconocerlo. Para citar la fuente: segundo os bombeiros, de acordo com a previsão («según…»).',
      examples: [
        {
          target: 'Ela disse que a loja ia abrir em maio.',
          base: 'Dijo que la tienda iba a abrir en mayo.',
        },
        {
          target: 'O Caio perguntou se alguém ia trabalhar lá.',
          base: 'Caio preguntó si alguien iba a trabajar allá.',
        },
        {
          target: 'Ela pediu para a gente mandar os relatórios.',
          base: 'Nos pidió que mandáramos los informes.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U10), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) el retroceso de tiempos: en el ejercicio «Ela disse que a loja ___ abrir em maio» sólo se acepta ia (en el habla también se oye vai cuando el hecho sigue siendo futuro); (2) «Uma tempestade muito forte caiu hoje à tarde sobre Recife» (¿«atingiu Recife»?); (3) «o que ocorreu na cidade?» en la radio (¿demasiado formal? ¿«o que aconteceu»?); (4) «a prefeitura pediu para as pessoas não saírem de casa» en una noticia de radio (¿«pediu que as pessoas não saíssem», más formal?); (5) titulares: «incêndio destrói loja no centro de madrugada; ninguém ficou ferido» y «o Bahia ganha do Grêmio por 2 a 1» (¿«vence o Grêmio»?); (6) «Ela explicou que a loja ia abrir em março, mas agora só vai abrir em maio» (mezcla de tiempos en un mensaje informal); (7) «Prefiro que não» como respuesta de la testigo; (8) a testemunha traducida «el testigo, la testigo» (siempre femenino en portugués); (9) o jornal traducido como «el periódico, el noticiero» (o jornal da TV); (10) «Os bombeiros apagaram o incêndio» (apagar = extinguir sólo con fuego y luz); (11) «Segundo o jornal, o governo vai ajudar as famílias» (¿«às famílias»? se aceptan ambas).',
    },
    words: [
      w(
        'pt-as-noticias',
        'as notícias',
        'las noticias',
        'Eu leio as notícias no celular todo dia.',
        'Leo las noticias en el celular todos los días.',
        ['b1', 'media'],
        { acceptedTexts: ['a notícia'], emoji: '📰' },
      ),
      w(
        'pt-o-jornal',
        'o jornal',
        'el periódico, el noticiero',
        'Vi a notícia no jornal.',
        'Vi la noticia en el periódico.',
        ['b1', 'media'],
        { acceptedTranslations: ['el periódico', 'el diario', 'el noticiero'] },
      ),
      w(
        'pt-a-manchete',
        'a manchete',
        'el titular',
        'A manchete do jornal é sobre a tempestade.',
        'El titular del periódico es sobre la tormenta.',
        ['b1', 'media'],
      ),
      w(
        'pt-a-tempestade',
        'a tempestade',
        'la tormenta',
        'A tempestade deixou cinquenta famílias fora de casa.',
        'La tormenta dejó a cincuenta familias fuera de su casa.',
        ['b1', 'media', 'weather'],
        { acceptedTranslations: ['la tempestad'], emoji: '⛈️' },
      ),
      w(
        'pt-o-incendio',
        'o incêndio',
        'el incendio',
        'Os bombeiros apagaram o incêndio na loja.',
        'Los bomberos apagaron el incendio en la tienda.',
        ['b1', 'media'],
        { emoji: '🔥' },
      ),
      w(
        'pt-o-governo',
        'o governo',
        'el gobierno',
        'O governo anuncia bolsas para mil estudantes.',
        'El gobierno anuncia becas para mil estudiantes.',
        ['b1', 'media', 'society'],
      ),
      w(
        'pt-segundo',
        'segundo',
        'según',
        'Segundo os bombeiros, ninguém ficou ferido.',
        'Según los bomberos, nadie resultó herido.',
        ['b1', 'media'],
      ),
      w(
        'pt-de-acordo-com',
        'de acordo com',
        'de acuerdo con',
        'De acordo com a previsão, vai chover amanhã.',
        'De acuerdo con el pronóstico, va a llover mañana.',
        ['b1', 'media'],
      ),
      w(
        'pt-ocorrer',
        'ocorrer',
        'ocurrir',
        'O incêndio ocorreu de madrugada.',
        'El incendio ocurrió de madrugada.',
        ['b1', 'media'],
        { acceptedTranslations: ['suceder', 'pasar'] },
      ),
      w(
        'pt-explicou-que',
        'explicou que',
        'explicó que',
        'Ela explicou que a loja ia abrir em maio.',
        'Explicó que la tienda iba a abrir en mayo.',
        ['b1', 'reported-speech'],
      ),
      w(
        'pt-contou-que',
        'contou que',
        'contó que',
        'A chefe contou que a empresa vai abrir uma loja nova.',
        'La jefa contó que la empresa va a abrir una tienda nueva.',
        ['b1', 'reported-speech'],
      ),
      w(
        'pt-perguntou-se',
        'perguntou se',
        'preguntó si',
        'O Caio perguntou se alguém ia trabalhar lá.',
        'Caio preguntó si alguien iba a trabajar allá.',
        ['b1', 'reported-speech'],
      ),
      w(
        'pt-pediu-para',
        'pediu para',
        'pidió que',
        'A minha mãe pediu para eu ligar mais cedo.',
        'Mi mamá me pidió que llamara más temprano.',
        ['b1', 'reported-speech'],
      ),
      w(
        'pt-o-jornalista',
        'o jornalista',
        'el periodista',
        'O jornalista está fazendo uma reportagem sobre o incêndio.',
        'El periodista está haciendo un reportaje sobre el incendio.',
        ['b1', 'media'],
        { acceptedTexts: ['a jornalista'] },
      ),
      w(
        'pt-a-reportagem',
        'a reportagem',
        'el reportaje',
        'Vi uma reportagem sobre a tempestade na TV.',
        'Vi un reportaje sobre la tormenta en la tele.',
        ['b1', 'media'],
      ),
      w(
        'pt-a-materia',
        'a matéria',
        'el artículo, la nota',
        'O jornalista está escrevendo uma matéria sobre o incêndio.',
        'El periodista está escribiendo un artículo sobre el incendio.',
        ['b1', 'media'],
        { acceptedTranslations: ['el artículo', 'la nota'] },
      ),
      w(
        'pt-a-testemunha',
        'a testemunha',
        'el testigo, la testigo',
        'A testemunha disse que a loja estava fechada.',
        'El testigo dijo que la tienda estaba cerrada.',
        ['b1', 'media'],
        { acceptedTranslations: ['el testigo', 'la testigo'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'As manchetes do dia',
        objective: 'Entender los titulares del día y hablar de dónde lees o ves las noticias.',
        intro: {
          explanation:
            'Falso amigo: o jornal es «el periódico» y también «el noticiero» de la tele (o jornal da noite); no tiene nada que ver con el jornal (sueldo por día). A manchete es «el titular». Los titulares van en presente y sin artículos, como en español: tempestade deixa famílias fora de casa. Ojo: apagar o incêndio sí es «apagar» un fuego (para un aparato se dice desligar).',
          examples: [
            {
              target: 'Eu leio as notícias no celular todo dia.',
              base: 'Leo las noticias en el celular todos los días.',
            },
            {
              target: 'A manchete do jornal é sobre a tempestade.',
              base: 'El titular del periódico es sobre la tormenta.',
            },
          ],
        },
        takeaways: [
          'Entiendes titulares: tempestade, incêndio, governo.',
          'Sabes que o jornal es el periódico o el noticiero.',
        ],
        exercises: [
          ex.translationChoice(
            'o jornal',
            'el periódico, el noticiero',
            ['el sueldo por día', 'la jornada', 'el viaje'],
            ['pt-o-jornal'],
            { id: 'pt.ex.8i6nwago8kugvk' },
          ),
          ex.translationChoice(
            'a manchete',
            'el titular',
            ['la mancha', 'el mantel', 'la manta'],
            ['pt-a-manchete'],
            { id: 'pt.ex.pzkh6icxfxf96q' },
          ),
          ex.fillBlank(
            'Eu leio as ___ no celular todo dia.',
            'Leo las noticias en el celular todos los días.',
            'notícias',
            ['tempestades', 'governos'],
            ['pt-as-noticias', 'pt-a-tempestade', 'pt-o-governo'],
            {
              id: 'pt.ex.48te9n8mhu6k3h',
              skill: 'vocabulary',
              explanation:
                'Lo que se lee cada día en el celular son as notícias («las noticias»). Las tormentas (tempestades) y los gobiernos (governos) no se leen.',
            },
          ),
          ex.listenChoice(
            'A tempestade deixou cinquenta famílias fora de casa.',
            [
              'O incêndio deixou cinquenta famílias fora de casa.',
              'A tempestade deixou quinze famílias fora de casa.',
            ],
            ['pt-a-tempestade', 'pt-o-incendio'],
            { id: 'pt.ex.2f5f5ernlk9pci' },
          ),
          question(
            'pt.ex.0bydpx9emgrhtb',
            MANCHETES,
            '¿Por qué hay cincuenta familias fuera de su casa en Recife?',
            'Por una tormenta',
            ['Por un incendio', 'Por un partido de fútbol', 'Por una fiesta'],
            ['pt-a-tempestade', 'pt-a-manchete'],
            'El titular dice «Recife: tempestade deixa cinquenta famílias fora de casa». A tempestade es «la tormenta».',
          ),
          question(
            'pt.ex.c8z7wrcrxghyj1',
            MANCHETES,
            '¿Qué pasó en Manaus?',
            'Un incendio destruyó una tienda del centro de madrugada, sin heridos',
            [
              'Una tormenta dejó familias sin casa',
              'Un incendio dejó muchos heridos en una escuela',
              'El gobierno cerró una tienda del centro',
            ],
            ['pt-o-incendio'],
            'El titular dice «incêndio destrói loja no centro de madrugada; ninguém ficou ferido».',
          ),
          question(
            'pt.ex.ny1lzqlzj1xiih',
            MANCHETES,
            '¿Qué anuncia el gobierno?',
            'Becas para mil estudiantes de escuelas públicas',
            [
              'Nuevas escuelas en el Sur',
              'Una fiesta en Campina Grande',
              'Ayuda para las familias de Recife',
            ],
            ['pt-o-governo', 'pt-as-noticias'],
            'El titular dice «Governo anuncia bolsas para mil estudantes de escolas públicas». A bolsa es «la beca».',
          ),
          ex.fillBlank(
            'Os bombeiros apagaram o ___ na loja.',
            'Los bomberos apagaron el incendio en la tienda.',
            'incêndio',
            ['governo', 'jornal'],
            ['pt-o-incendio'],
            {
              id: 'pt.ex.oqcrttwmdzdf17',
              skill: 'vocabulary',
              explanation:
                'Los bomberos apagan un fuego: o incêndio. Con el fuego, apagar sí es «apagar». O governo y o jornal no se apagan.',
            },
          ),
          ex.translateWrite(
            'Vi la noticia en el periódico.',
            'Vi a notícia no jornal.',
            ['pt-as-noticias', 'pt-o-jornal'],
            {
              id: 'pt.ex.va8n8bpiy2l600',
              acceptedAnswers: [
                'Eu vi a notícia no jornal.',
                'Li a notícia no jornal.',
                'Eu li a notícia no jornal.',
                'Vi a notícia no jornal',
              ],
            },
          ),
          ex.shortAnswer(
            'Onde você lê as notícias? (no celular)',
            '¿Dónde lees las noticias? (Responde que lees las noticias en el celular.)',
            'Eu leio as notícias no celular.',
            [
              'Eu leio as notícias no celular',
              'Leio as notícias no celular.',
              'No celular.',
              'Leio no celular.',
              'Eu leio no celular.',
              'Eu leio as notícias no meu celular.',
            ],
            ['pt-as-noticias'],
            { id: 'pt.ex.ijxepce0xkawbv' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Segundo os bombeiros',
        objective: 'Entender una noticia de radio y decir de dónde viene la información.',
        intro: {
          explanation:
            'Segundo tiene dos sentidos: «segundo» (o segundo dia) y «según» para citar la fuente (segundo os bombeiros, segundo o jornal). De acordo com es «de acuerdo con» y también sirve para citar (de acordo com a previsão do tempo); ojo: de acordo, solo, es «de acuerdo, está bien». Ocorrer es «ocurrir»: es más formal que acontecer y aparece mucho en las noticias (o incêndio ocorreu de madrugada).',
          examples: [
            {
              target: 'Segundo os bombeiros, ninguém ficou ferido.',
              base: 'Según los bomberos, nadie resultó herido.',
            },
            {
              target: 'De acordo com a previsão, vai chover amanhã.',
              base: 'De acuerdo con el pronóstico, va a llover mañana.',
            },
          ],
        },
        takeaways: [
          'Citas la fuente con segundo y de acordo com.',
          'Entiendes una noticia de radio: qué ocurrió, a quién afectó, qué piden.',
        ],
        exercises: [
          ex.translationChoice(
            'segundo',
            'según',
            ['seguro', 'siguiente', 'enseguida'],
            ['pt-segundo'],
            { id: 'pt.ex.pdg1p5czbt75px' },
          ),
          ex.fillBlank(
            '___ os bombeiros, ninguém ficou ferido.',
            'Según los bomberos, nadie resultó herido.',
            'Segundo',
            ['Sobre', 'Depois'],
            ['pt-segundo'],
            {
              id: 'pt.ex.6tlulku8prq5vs',
              explanation:
                'Para decir de dónde viene la información se usa segundo («según»). Sobre es «sobre, acerca de» y depois («después») necesita de: depois de.',
            },
          ),
          ex.listenChoice(
            'De acordo com a previsão, vai chover amanhã.',
            [
              'De acordo com a previsão, vai fazer sol amanhã.',
              'Segundo a previsão, vai chover hoje.',
            ],
            ['pt-de-acordo-com'],
            { id: 'pt.ex.puc3fl1gupb1fp' },
          ),
          ex.translationChoice(
            'ocorrer',
            'ocurrir',
            ['ocupar', 'correr', 'recorrer'],
            ['pt-ocorrer'],
            { id: 'pt.ex.16rk8jsvpo6295' },
          ),
          ex.fillBlank(
            'O incêndio ___ de madrugada.',
            'El incendio ocurrió de madrugada.',
            'ocorreu',
            ['ocorrer', 'ocorrido'],
            ['pt-ocorrer', 'pt-o-incendio'],
            {
              id: 'pt.ex.9uk6j8h7hj81xe',
              explanation:
                'Hace falta el pasado (perfeito) de ele: ocorreu («ocurrió»), como aconteceu. Ocorrer es el infinitivo y ocorrido, el participio (necesitaría ter: tinha ocorrido).',
            },
          ),
          question(
            'pt.ex.89i7t2llhjyfqm',
            RADIO,
            '¿Qué dicen los bomberos?',
            'Que nadie resultó herido, pero cincuenta familias tuvieron que salir de su casa',
            [
              'Que hay muchos heridos en el centro',
              'Que la lluvia ya terminó',
              'Que las calles están secas',
            ],
            ['pt-segundo', 'pt-a-tempestade'],
            'Lívia dice «Segundo os bombeiros, ninguém ficou ferido, mas cinquenta famílias tiveram que sair de casa».',
          ),
          question(
            'pt.ex.zmbhc8tbqdqzxu',
            RADIO,
            '¿Dónde van a quedarse las familias?',
            'En una escuela hasta el domingo',
            ['En un hotel hasta el lunes', 'En casa de familiares', 'En un club del centro'],
            ['pt-ocorrer'],
            'Lívia cuenta «A prefeitura disse que elas vão ficar numa escola até domingo». Numa = em + uma.',
          ),
          question(
            'pt.ex.9gtihrapxwpqxr',
            RADIO,
            '¿Qué pidió la alcaldía?',
            'Que la gente no salga de su casa',
            [
              'Que la gente ayude a las familias',
              'Que la gente llame a los bomberos',
              'Que la gente vaya a la escuela',
            ],
            ['pt-de-acordo-com', 'pt-pediu-para'],
            'Lívia dice «De acordo com a previsão do tempo, sim. Por isso, a prefeitura pediu para as pessoas não saírem de casa». Saírem es el infinitivo pessoal de sair.',
          ),
          ex.translateWrite(
            'Según el periódico, nadie resultó herido.',
            'Segundo o jornal, ninguém ficou ferido.',
            ['pt-segundo', 'pt-o-jornal'],
            {
              id: 'pt.ex.03f3x2y9bhh347',
              acceptedAnswers: [
                'De acordo com o jornal, ninguém ficou ferido.',
                'Segundo o jornal, ninguém ficou ferido',
              ],
            },
          ),
          ex.shortAnswer(
            'Vai chover amanhã? (segundo a previsão, sim)',
            '¿Va a llover mañana? (Responde que sí, que según el pronóstico va a llover mañana.)',
            'Sim, segundo a previsão, vai chover amanhã.',
            [
              'Sim, segundo a previsão, vai chover amanhã',
              'Segundo a previsão, vai chover amanhã.',
              'Sim, segundo a previsão vai chover amanhã.',
              'Sim, de acordo com a previsão, vai chover amanhã.',
              'De acordo com a previsão, vai chover amanhã.',
              'Segundo a previsão, sim.',
              'Sim, segundo a previsão.',
            ],
            ['pt-segundo'],
            { id: 'pt.ex.unymnqlc2wxt33' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Ela disse que…',
        objective: 'Contar lo que otra persona dijo o preguntó con el discurso indireto.',
        intro: {
          explanation:
            'Para contar lo que alguien dijo se usa disse que, explicou que o contou que, y el verbo retrocede un tiempo, igual que en español: «Estou cansado» → ele disse que estava cansado; «A loja vai abrir em maio» → ela explicou que a loja ia abrir em maio; «É fácil» → disse que era fácil. Una pregunta de sí o no se cuenta con perguntou se («preguntó si»): O Caio perguntou se alguém ia trabalhar lá. Ojo: se sin tilde es «si»; sim es «sí».',
          examples: [
            {
              target: 'Ela explicou que a loja ia abrir em maio.',
              base: 'Explicó que la tienda iba a abrir en mayo.',
            },
            {
              target: 'O Caio perguntou se alguém ia trabalhar lá.',
              base: 'Caio preguntó si alguien iba a trabajar allá.',
            },
          ],
        },
        takeaways: [
          'Cuentas lo que alguien dijo: disse que, explicou que, contou que + estava, ia, era.',
          'Cuentas una pregunta: perguntou se…',
        ],
        exercises: [
          ex.translationChoice(
            'explicou que',
            'explicó que',
            ['exigió que', 'esperó que', 'olvidó que'],
            ['pt-explicou-que'],
            { id: 'pt.ex.e3mv3qnhr0199c' },
          ),
          ex.fillBlank(
            'Ele disse: «Estou cansado.» Ele disse que ___ cansado.',
            'Él dijo: «Estoy cansado». Dijo que estaba cansado.',
            'estava',
            ['estou', 'esteja'],
            ['pt-explicou-que'],
            {
              id: 'pt.ex.hvpidj04eqs5ja',
              explanation:
                'En el discurso indireto el presente retrocede al imperfeito, como en español: estou → estava («estaba»). Estou repite la frase original sin cambiarla y esteja es subjuntivo.',
            },
          ),
          ex.fillBlank(
            'O Caio perguntou ___ alguém ia trabalhar lá.',
            'Caio preguntó si alguien iba a trabajar allá.',
            'se',
            ['que', 'sim'],
            ['pt-perguntou-se'],
            {
              id: 'pt.ex.yhxf8vbvvbiqfw',
              explanation:
                'Una pregunta de sí o no se cuenta con perguntou se («preguntó si»). Que se usa para lo que alguien dice (disse que) y sim es «sí», la respuesta.',
            },
          ),
          ex.listenChoice(
            'Ela contou que a empresa vai abrir uma loja nova.',
            [
              'Ela explicou que a empresa vai abrir uma loja nova.',
              'Ela contou que a empresa vai abrir um restaurante novo.',
            ],
            ['pt-contou-que'],
            { id: 'pt.ex.fyxzyksh5o8vj6' },
          ),
          ex.translationChoice(
            'perguntou se',
            'preguntó si',
            ['respondió que', 'preguntó quién', 'contó que'],
            ['pt-perguntou-se'],
            { id: 'pt.ex.13ev5bngmigbh8' },
          ),
          ex.fillBlank(
            'A chefe disse: «A loja vai abrir em maio.» Ela disse que a loja ___ abrir em maio.',
            'La jefa dijo: «La tienda va a abrir en mayo». Dijo que la tienda iba a abrir en mayo.',
            'ia',
            ['vou', 'foi'],
            ['pt-contou-que'],
            {
              id: 'pt.ex.ufmlfdf8cuepy7',
              explanation:
                'Vai + infinitivo retrocede a ia + infinitivo, como «va a» → «iba a» en español: ia abrir. Vou es la forma de eu y foi abrir sería «fue a abrir».',
            },
          ),
          question(
            'pt.ex.552vxj4mvcic08',
            RECADO,
            '¿Cuándo va a abrir la tienda nueva?',
            'En mayo',
            ['En marzo', 'El viernes', 'Todavía no se sabe'],
            ['pt-explicou-que', 'pt-contou-que'],
            'Bia escribe «Ela explicou que a loja ia abrir em março, mas agora só vai abrir em maio».',
          ),
          question(
            'pt.ex.x1sufgn02ujl3c',
            RECADO,
            '¿Qué preguntó Caio?',
            'Si alguien del equipo iba a trabajar en la tienda nueva',
            [
              'Cuándo iba a abrir la tienda',
              'Quién quería hacer el curso de inglés',
              'Dónde iba a ser la reunión',
            ],
            ['pt-perguntou-se'],
            'Bia escribe «O Caio perguntou se alguém da equipe ia trabalhar lá, e ela respondeu que ainda não sabia». Lá es la tienda de Fortaleza.',
          ),
          ex.translateWrite(
            'Ella me contó que va a viajar a Salvador.',
            'Ela me contou que vai viajar para Salvador.',
            ['pt-contou-que'],
            {
              id: 'pt.ex.s0uekqdf38saty',
              acceptedAnswers: [
                'Ela me contou que ia viajar para Salvador.',
                'Ela me contou que vai viajar a Salvador.',
                'Ela contou que vai viajar para Salvador.',
                'Ela contou que ia viajar para Salvador.',
                'Ela me contou que vai para Salvador.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que a sua amiga perguntou? (se você vai à festa)',
            '¿Qué te preguntó tu amiga? (Responde que te preguntó si vas a la fiesta.)',
            'Ela perguntou se eu vou à festa.',
            [
              'Ela perguntou se eu vou à festa',
              'Ela perguntou se eu ia à festa.',
              'Perguntou se eu vou à festa.',
              'Perguntou se eu ia à festa.',
              'Ela me perguntou se eu vou à festa.',
              'Ela me perguntou se eu ia à festa.',
              'Ela perguntou se eu vou na festa.',
            ],
            ['pt-perguntou-se'],
            { id: 'pt.ex.juk36q24aavdp3' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Uma testemunha viu tudo',
        objective:
          'Entender una entrevista de un periodista con una testigo y contar lo que alguien pidió.',
        intro: {
          explanation:
            'A testemunha es «el testigo» o «la testigo»: la palabra es siempre femenina, también para un hombre (ele é uma testemunha). A matéria es un artículo o una nota de periódico (y también una asignatura de la escuela); a reportagem es un reportaje más largo. Para contar un pedido, en el habla de Brasil se dice pediu para + infinitivo: a minha mãe pediu para eu ligar («me pidió que llamara»). En lo formal verás pediu que + subjuntivo.',
          examples: [
            {
              target: 'A testemunha disse que a loja estava fechada.',
              base: 'El testigo dijo que la tienda estaba cerrada.',
            },
            {
              target: 'A minha mãe pediu para eu ligar mais cedo.',
              base: 'Mi mamá me pidió que llamara más temprano.',
            },
          ],
        },
        takeaways: [
          'Sabes que a testemunha es siempre femenina y que a matéria es un artículo.',
          'Cuentas un pedido con pediu para + infinitivo.',
        ],
        exercises: [
          ex.translationChoice(
            'a testemunha',
            'el testigo, la testigo',
            ['el testamento', 'la tetera', 'el estudiante'],
            ['pt-a-testemunha'],
            { id: 'pt.ex.mrpcmvi1lmt8ge' },
          ),
          ex.translationChoice(
            'o jornalista',
            'el periodista',
            ['el jornalero', 'el lector', 'el cartero'],
            ['pt-o-jornalista'],
            { id: 'pt.ex.od2am3s2to5xnv' },
          ),
          ex.fillBlank(
            'A minha mãe pediu ___ eu ligar mais cedo.',
            'Mi mamá me pidió que llamara más temprano.',
            'para',
            ['que', 'se'],
            ['pt-pediu-para'],
            {
              id: 'pt.ex.q5i06hktw3svd1',
              explanation:
                'Con el infinitivo (eu ligar) se dice pediu para. Pediu que necesitaría subjuntivo (pediu que eu ligasse) y se es para preguntas (perguntou se).',
            },
          ),
          ex.listenChoice(
            'A testemunha disse que a loja estava fechada.',
            [
              'A testemunha disse que a loja estava aberta.',
              'O jornalista disse que a loja estava fechada.',
            ],
            ['pt-a-testemunha', 'pt-o-jornalista'],
            { id: 'pt.ex.mp5c33owzn3vc4' },
          ),
          ex.fillBlank(
            'O jornalista está escrevendo uma ___ sobre o incêndio.',
            'El periodista está escribiendo un artículo sobre el incendio.',
            'matéria',
            ['testemunha', 'tempestade'],
            ['pt-a-materia', 'pt-o-jornalista'],
            {
              id: 'pt.ex.r1obcmuxfyznbv',
              skill: 'vocabulary',
              explanation:
                'Un periodista escribe a matéria («el artículo»). A testemunha es la persona que vio algo y a tempestade, una tormenta.',
            },
          ),
          question(
            'pt.ex.yswqo58bkhl3jd',
            TESTEMUNHA,
            '¿Dónde estaba Neusa cuando vio el humo?',
            'En la panadería',
            ['En su casa', 'En la tienda', 'En el trabajo'],
            ['pt-a-testemunha', 'pt-a-reportagem'],
            'Neusa dice «Eu estava na padaria quando vi a fumaça saindo da loja». A fumaça es «el humo».',
          ),
          question(
            'pt.ex.0rdetsfrydkq6c',
            TESTEMUNHA,
            '¿Qué dijo el dueño de la tienda?',
            'Que la tienda estaba cerrada y que no había nadie adentro',
            [
              'Que la tienda estaba abierta',
              'Que él llamó a los bomberos',
              'Que no sabía nada del incendio',
            ],
            ['pt-o-incendio', 'pt-a-testemunha'],
            'Neusa cuenta «Ele disse que a loja estava fechada e que não tinha ninguém lá dentro». Estava y tinha: el tiempo retrocede en el discurso indireto.',
          ),
          question(
            'pt.ex.jywyhwqdb8kap7',
            TESTEMUNHA,
            '¿Qué prefiere Neusa?',
            'Que el periodista no escriba su nombre en el artículo',
            [
              'Hablar en la televisión',
              'Que el periodista la llame mañana',
              'Escribir ella misma el artículo',
            ],
            ['pt-a-materia', 'pt-o-jornalista'],
            'Paulo pregunta «Posso escrever o seu nome na matéria?» y Neusa responde «Prefiro que não. Pode escrever só que uma testemunha viu tudo».',
          ),
          ex.translateWrite(
            'Ella me pidió que comprara pan.',
            'Ela pediu para eu comprar pão.',
            ['pt-pediu-para'],
            {
              id: 'pt.ex.47fn7vqazfjmjr',
              acceptedAnswers: [
                'Ela me pediu para comprar pão.',
                'Ela pediu para eu comprar o pão.',
                'Ela me pediu para eu comprar pão.',
                'Ela me pediu para comprar o pão.',
                'Ela pediu para eu comprar pão',
              ],
            },
          ),
          ex.shortAnswer(
            'O que a testemunha viu? (a fumaça saindo da loja)',
            '¿Qué vio la testigo? (Responde que vio el humo que salía de la tienda.)',
            'Ela viu a fumaça saindo da loja.',
            [
              'Ela viu a fumaça saindo da loja',
              'Viu a fumaça saindo da loja.',
              'A testemunha viu a fumaça saindo da loja.',
              'A fumaça saindo da loja.',
              'Ela viu fumaça saindo da loja.',
            ],
            ['pt-a-testemunha'],
            { id: 'pt.ex.80cb3wp2rnuf8u' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Conta tudo!',
        objective:
          'Resumir una noticia o una reunión: lo que dijeron, preguntaron y pidieron, citando la fuente.',
        intro: {
          explanation:
            'Para resumir una reunión o una noticia, junta lo de la unidad: la fuente (segundo, de acordo com), lo que dijeron (disse que, explicou que, contou que + estava, ia, era), las preguntas (perguntou se, perguntou quem) y los pedidos (pediu para a gente + infinitivo). Recuerda los falsos amigos: o jornal (periódico, noticiero), a matéria (artículo), a testemunha (siempre femenina).',
          examples: [
            {
              target: 'Ela pediu para a gente mandar os relatórios até sexta.',
              base: 'Nos pidió que mandáramos los informes antes del viernes.',
            },
            {
              target: 'Segundo o jornal, o governo vai ajudar as famílias.',
              base: 'Según el periódico, el gobierno va a ayudar a las familias.',
            },
          ],
        },
        takeaways: [
          'Resumes lo que dijeron, preguntaron y pidieron en una reunión.',
          'Citas la fuente de una noticia con segundo o de acordo com.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['o jornal', 'el periódico, el noticiero'],
              ['a manchete', 'el titular'],
              ['o governo', 'el gobierno'],
              ['a tempestade', 'la tormenta'],
            ],
            ['pt-o-jornal', 'pt-a-manchete', 'pt-o-governo', 'pt-a-tempestade'],
            { id: 'pt.ex.3c2trrd17nrvi2' },
          ),
          question(
            'pt.ex.xh0up1u3rdvbwp',
            RECADO,
            '¿Qué les pidió la jefa a los del equipo?',
            'Que manden los informes antes del viernes',
            [
              'Que vayan a trabajar a Fortaleza',
              'Que hagan el curso de inglés',
              'Que abran la tienda en marzo',
            ],
            ['pt-pediu-para'],
            'Bia escribe «Ela também pediu para a gente mandar os relatórios até sexta». Pediu para a gente mandar = «nos pidió que mandáramos».',
          ),
          ex.fillBlank(
            'Ela pediu para a gente ___ os relatórios até sexta.',
            'Nos pidió que mandáramos los informes antes del viernes.',
            'mandar',
            ['manda', 'mandou'],
            ['pt-pediu-para'],
            {
              id: 'pt.ex.mdx6h91tkhxef9',
              explanation:
                'Después de pediu para va el infinitivo, con su propio sujeto: para a gente mandar. Manda y mandou son formas conjugadas.',
            },
          ),
          ex.listenChoice(
            'O jornalista perguntou se a testemunha viu o incêndio.',
            [
              'O jornalista perguntou se a testemunha viu a tempestade.',
              'A testemunha perguntou se o jornalista viu o incêndio.',
            ],
            ['pt-perguntou-se', 'pt-o-jornalista', 'pt-a-testemunha'],
            { id: 'pt.ex.0l2mzxxml0wzsr' },
          ),
          ex.fillBlank(
            'Ele disse: «Vou fazer a reportagem.» Ele disse que ___ fazer a reportagem.',
            'Él dijo: «Voy a hacer el reportaje». Dijo que iba a hacer el reportaje.',
            'ia',
            ['vou', 'foi'],
            ['pt-a-reportagem'],
            {
              id: 'pt.ex.f4yqzc5fysqfuo',
              explanation:
                'Vou fazer pasa a ia fazer («iba a hacer») en el discurso indireto. Vou repite la frase de eu sin cambiarla y foi fazer sería «fue a hacer».',
            },
          ),
          ex.fillBlank(
            'A Bia contou: «A chefe é muito simpática.» A Bia contou que a chefe ___ muito simpática.',
            'Bia contó: «La jefa es muy simpática». Bia contó que la jefa era muy simpática.',
            'era',
            ['sou', 'ser'],
            ['pt-contou-que'],
            {
              id: 'pt.ex.c7nf1bz9tu3e35',
              explanation:
                'É retrocede a era en el discurso indireto, como «es» → «era» en español. Sou es la forma de eu y ser, el infinitivo.',
            },
          ),
          ex.translationChoice(
            'contou que',
            'contó que',
            ['cantó que', 'contestó que', 'calló que'],
            ['pt-contou-que'],
            { id: 'pt.ex.xyntsb8fl1ilqd' },
          ),
          ex.orderWords(
            'O jornalista perguntou se a loja estava fechada.',
            'El periodista preguntó si la tienda estaba cerrada.',
            ['pt-o-jornalista', 'pt-perguntou-se'],
            { id: 'pt.ex.k9hwfaqmrkdwje' },
          ),
          ex.translateWrite(
            'Según el periódico, el gobierno va a ayudar a las familias.',
            'Segundo o jornal, o governo vai ajudar as famílias.',
            ['pt-segundo', 'pt-o-jornal', 'pt-o-governo'],
            {
              id: 'pt.ex.30yfkhc2qk205v',
              acceptedAnswers: [
                'De acordo com o jornal, o governo vai ajudar as famílias.',
                'Segundo o jornal, o governo vai ajudar às famílias.',
                'Segundo o jornal o governo vai ajudar as famílias.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que a sua chefe pediu? (mandar o relatório até sexta)',
            '¿Qué te pidió tu jefa? (Responde que te pidió que mandes el informe antes del viernes; usa «pediu para eu».)',
            'Ela pediu para eu mandar o relatório até sexta.',
            [
              'Ela pediu para eu mandar o relatório até sexta',
              'Pediu para eu mandar o relatório até sexta.',
              'Ela me pediu para mandar o relatório até sexta.',
              'Ela pediu para eu mandar o relatório até sexta-feira.',
              'Ela me pediu para eu mandar o relatório até sexta.',
            ],
            ['pt-pediu-para'],
            { id: 'pt.ex.16h6su6ain8utg' },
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

/** Tareas de escritura de la unidad (docs/PT_B1.md). */
export const PT_B1_U10_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'pt.b1.wt.recado',
    kind: 'guided',
    codes: [],
    lesson: 'pt-b1-u10-l05',
    title: 'Lo que te dijeron',
    instructions:
      'Un amigo no fue a una reunión o a una clase. Escríbele un mensaje y cuéntale lo que dijo, preguntó y pidió la persona que la dirigió (real o inventada). Usa el discurso indireto: disse que / explicou que (con el tiempo que retrocede: era, estava, ia), perguntou se y pediu para + infinitivo.',
    prompts: ['O que a professora ou a chefe disse?', 'O que ela perguntou?', 'O que ela pediu?'],
    requirements: [
      {
        id: 'said',
        label: 'Cuentas lo que alguien dijo (disse que, explicou que, contou que)',
        kind: 'pattern',
        patterns: [['disse|explicou|contou|falou', 'que']],
      },
      {
        id: 'asked',
        label: 'Cuentas una pregunta (perguntou se…, perguntou quem…)',
        kind: 'pattern',
        patterns: [['perguntou', 'se|quem|onde|quando|como|o']],
      },
      {
        id: 'request',
        label: 'Cuentas un pedido (pediu para…)',
        kind: 'pattern',
        patterns: [['pediu', 'para|que']],
      },
      ...common(5),
    ],
    model:
      'Oi, Lucas! Você não foi à escola hoje, então aqui vai um resumo. A professora disse que a prova ia ser na próxima semana. Ela explicou que a prova era sobre as notícias e os jornais. Depois ela perguntou se alguém já tinha visto a reportagem sobre a tempestade em Recife. Ela também pediu para a gente ler as manchetes do dia todo dia. Beijos!',
    checklist: [
      'Después de disse que / explicou que, el tiempo retrocede: é → era, vai → ia, está → estava.',
      'Para una pregunta de sí o no uso perguntou se (se sin tilde = «si»).',
      'Cuento un pedido con pediu para + infinitivo (pediu para a gente ler).',
    ],
  },
];
