import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { dialogue, ex, PT_B1_RATE, question, reading, w } from '../helpers';

/**
 * PT-BR B1 U7 «Salud y bienestar» (docs/PT_B1.md §3): el futuro do pretérito para aconsejar
 * (deveria, seria melhor, no seu lugar eu faria / dormiria; en el habla también eu ia), el subjuntivo
 * con sentimientos (fico feliz que, tenho medo que, me preocupa que + esteja, fique, entenda) y las
 * comparaciones progresivas quanto mais… mais / melhor y cada vez mais.
 * Falsos amigos: o sono (ganas de dormir) / o sonho (lo que sueñas); esgotado (agotado, también «sin
 * stock»); a academia (gimnasio); emagrecer / engordar; mudar (cambiar).
 * Variante: portugués de Brasil, con você, a gente y el pronombre antes del verbo (se cuida, me cuido).
 * Cultura: consulta con una nutricionista en Belo Horizonte, estrés laboral en Recife, «se cuida!» y
 * «um abraço» como despedidas entre amigos.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const NUTRI = dialogue(
  'pt.stim.b1-u7-nutricionista',
  'Rogério va a una consulta con Cláudia, una nutricionista de Belo Horizonte.',
  [
    ['Cláudia', 'Bom dia, Rogério. Como está a sua alimentação?'],
    ['Rogério', 'Não muito boa. Eu como muito doce e quase nunca tomo café da manhã.'],
    ['Cláudia', 'E o sono? Quantas horas você dorme por noite?'],
    ['Rogério', 'Umas cinco horas. Estou sempre esgotado por causa do trabalho.'],
    [
      'Cláudia',
      'No seu lugar, eu dormiria pelo menos sete horas. E você deveria comer mais frutas e menos açúcar.',
    ],
    ['Rogério', 'Entendi. E o exercício? Eu queria emagrecer um pouco.'],
    [
      'Cláudia',
      'Seria melhor caminhar meia hora por dia. Quanto mais exercício você faz, melhor você dorme.',
    ],
    ['Rogério', 'Combinado! Vou mudar os meus hábitos a partir de amanhã.'],
  ],
  PT_B1_RATE,
);

const SONO = reading(
  'pt.stim.b1-u7-dormir-melhor',
  'post',
  'Una publicación de un blog de salud.',
  [
    'Você acorda esgotado todos os dias? O problema pode ser o sono.',
    'Os adultos deveriam dormir de sete a nove horas por noite.',
    'Para dormir melhor, evite café depois das quatro da tarde e não fique no celular na cama.',
    'Também ajuda ter uma rotina, até no fim de semana.',
    'O exercício faz bem ao sono, mas não à noite: o melhor horário é de manhã.',
    'Atenção: quanto mais você se preocupa com o sono, pior você dorme.',
    'Quem dorme bem tem mais saúde e mais bem-estar.',
  ],
  { title: 'Como dormir melhor' },
);

const ESTRESSE = dialogue(
  'pt.stim.b1-u7-estresse',
  'Dos amigas, Juliana y Patrícia, conversan en un café de Recife.',
  [
    ['Juliana', 'Paty, você está com uma cara cansada. Está tudo bem?'],
    [
      'Patrícia',
      'Não muito. O estresse no trabalho está cada vez maior. Ontem saí do escritório às dez da noite.',
    ],
    ['Juliana', 'Nossa! Tenho medo que você fique doente. Você deveria falar com a sua chefe.'],
    ['Patrícia', 'Eu sei, mas tenho medo que ela não entenda.'],
    [
      'Juliana',
      'No seu lugar, eu falaria com ela essa semana. E seria melhor você tirar uns dias de férias.',
    ],
    ['Patrícia', 'É verdade. Ontem eu também marquei uma consulta com uma médica.'],
    ['Juliana', 'Que bom! Fico feliz que você esteja se cuidando.'],
  ],
  PT_B1_RATE,
);

const MENSAGEM = reading(
  'pt.stim.b1-u7-mensagem',
  'message',
  'Felipe le escribe a su amigo Caio.',
  [
    'Oi, Caio! A Lu me contou que você não está bem.',
    'Sinto muito que você esteja tão esgotado.',
    'Quanto mais você trabalha, mais cansado você fica.',
    'No seu lugar, eu iria à academia duas vezes por semana e dormiria mais cedo.',
    'Se você quiser, a gente pode caminhar no parque no sábado.',
    'Tenho medo que você fique doente. Se cuida, tá?',
    'Um abraço!',
  ],
  { from: 'Felipe', to: 'Caio' },
);

export const PT_B1_U07: PtUnitDef = {
  names: [
    'Cláudia',
    'Rogério',
    'Juliana',
    'Patrícia',
    'Paty',
    'Felipe',
    'Caio',
    'Lu',
    'Belo Horizonte',
    'Recife',
  ],
  support: [
    // Futuro do pretérito (formas nuevas)
    'dormiria',
    'falaria',
    'iria',
    'faria',
    'tiraria',
    'deveriam',
    // Subjuntivo y otras formas verbales
    'entenda',
    'dorme',
    'preocupa',
    'cuida',
    'cuidando',
    'contou',
    'caminhar',
    'tirar',
    // Léxico
    'frutas',
    'abraço',
  ],
  unit: {
    position: 7,
    title: 'Salud y bienestar',
    titleEn: 'Saúde e bem-estar',
    description:
      'Dar y pedir consejos de salud con el futuro do pretérito (deveria, seria melhor, no seu lugar eu faria…), hablar del sueño, del estrés y de hábitos sanos, y reaccionar con emoción con fico feliz que y tenho medo que + subjuntivo.',
    emoji: '🧘',
    objective:
      'Puedes dar y pedir consejos de salud, hablar del estrés, del sueño y de hábitos sanos, y reaccionar con emoción a lo que te cuenta otra persona.',
    grammar: {
      title: 'Futuro do pretérito · subjuntivo con sentimientos · quanto mais…',
      explanation:
        'El futuro do pretérito es el condicional del español y se forma igual: infinitivo + -ia (dormiria, falaria, tiraria; fazer → faria, dizer → diria). Sirve para aconsejar: você deveria (deberías), seria melhor (sería mejor), no seu lugar eu faria… (en tu lugar, yo haría…). Ojo: con você el verbo va en tercera persona (você deveria = deberías). En el habla, el imperfeito reemplaza muchas veces al condicional: no seu lugar, eu ia ao médico (= iría). Con sentimientos + que se usa el subjuntivo, como en español: fico feliz que você esteja melhor (me alegra que estés mejor), tenho medo que você fique doente (tengo miedo de que te enfermes), me preocupa que… En el habla se dice tenho medo que, sin «de». Quanto mais… mais / melhor / pior = cuanto más… más / mejor / peor; cada vez mais = cada vez más.',
      examples: [
        {
          target: 'No seu lugar, eu faria mais exercício.',
          base: 'En tu lugar, yo haría más ejercicio.',
        },
        { target: 'Fico feliz que você esteja melhor.', base: 'Me alegra que estés mejor.' },
        {
          target: 'Quanto mais exercício você faz, melhor você dorme.',
          base: 'Cuanto más ejercicio haces, mejor duermes.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U7), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) «tenho medo que» sin «de» como forma del habla (se acepta «tenho medo de que» en las respuestas); (2) «no seu lugar, eu ia ao médico» como condicional coloquial: ¿natural en todo Brasil?; (3) «fico feliz que + subjuntivo» frente a «fico feliz por + infinitivo»; (4) «Estou sempre esgotado por causa do trabalho»: ¿mejor «ando esgotado»?; (5) «não fique no celular na cama» en la lectura (registro de blog); (6) «Se cuida, tá?» con imperativo en forma de presente (frente a «se cuide»); (7) «a minha alimentação não é boa: como muito doce» (¿«muito doce» o «muitos doces»?); (8) «Com que frequência você faz exercício?» frente a «exercícios» en plural; (9) «Seria melhor você ficar em casa» traducido «que te quedes / quedaras»; (10) «tirar uns dias de férias» como «tomarse unos días de vacaciones»; (11) «Dormir bem faz bem para a saúde» (¿«faz bem à saúde» más natural en lo escrito?); (12) el juego de falsos amigos o sono / o sonho y a academia (gimnasio) en las explicaciones.',
    },
    words: [
      w(
        'pt-deveria',
        'deveria',
        'deberías, debería',
        'Você deveria dormir mais.',
        'Deberías dormir más.',
        ['b1', 'health', 'advice'],
        { acceptedTranslations: ['deberías', 'debería'] },
      ),
      w(
        'pt-no-seu-lugar',
        'no seu lugar',
        'en tu lugar',
        'No seu lugar, eu ia ao médico.',
        'En tu lugar, yo iría al médico.',
        ['b1', 'advice'],
        { acceptedTranslations: ['en su lugar', 'yo que tú'] },
      ),
      w(
        'pt-seria-melhor',
        'seria melhor',
        'sería mejor',
        'Seria melhor você ficar em casa hoje.',
        'Sería mejor que te quedes en casa hoy.',
        ['b1', 'advice'],
      ),
      w(
        'pt-fico-feliz-que',
        'fico feliz que',
        'me alegra que',
        'Fico feliz que você esteja melhor.',
        'Me alegra que estés mejor.',
        ['b1', 'subjunctive', 'feelings'],
        { acceptedTranslations: ['me alegro de que', 'me pone feliz que'] },
      ),
      w(
        'pt-tenho-medo-que',
        'tenho medo que',
        'tengo miedo de que',
        'Tenho medo que você fique doente.',
        'Tengo miedo de que te enfermes.',
        ['b1', 'subjunctive', 'feelings'],
        { acceptedTranslations: ['temo que'], acceptedTexts: ['tenho medo de que'] },
      ),
      w(
        'pt-a-saude',
        'a saúde',
        'la salud',
        'A saúde vem em primeiro lugar.',
        'La salud es lo primero.',
        ['b1', 'health'],
        { emoji: '🩺' },
      ),
      w(
        'pt-o-estresse',
        'o estresse',
        'el estrés',
        'O estresse no trabalho está cada vez maior.',
        'El estrés en el trabajo es cada vez mayor.',
        ['b1', 'health'],
      ),
      w(
        'pt-saudavel',
        'saudável',
        'sano, saludable',
        'Ela tem uma alimentação saudável.',
        'Ella tiene una alimentación sana.',
        ['b1', 'health'],
        { acceptedTranslations: ['sano', 'saludable'], acceptedTexts: ['saudáveis'] },
      ),
      w(
        'pt-o-exercicio',
        'o exercício',
        'el ejercicio',
        'Faço exercício três vezes por semana.',
        'Hago ejercicio tres veces por semana.',
        ['b1', 'health'],
        { emoji: '🏃' },
      ),
      w(
        'pt-se-cuidar',
        'se cuidar',
        'cuidarse',
        'Ela se cuida: come bem e dorme oito horas.',
        'Ella se cuida: come bien y duerme ocho horas.',
        ['b1', 'health', 'pronouns'],
      ),
      w(
        'pt-emagrecer',
        'emagrecer',
        'adelgazar, bajar de peso',
        'Ele quer emagrecer e vai à academia todo dia.',
        'Él quiere bajar de peso y va al gimnasio todos los días.',
        ['b1', 'health'],
        { acceptedTranslations: ['adelgazar', 'bajar de peso'] },
      ),
      w(
        'pt-esgotado',
        'esgotado',
        'agotado',
        'Estou esgotado: trabalhei doze horas hoje.',
        'Estoy agotado: trabajé doce horas hoy.',
        ['b1', 'health', 'feelings'],
        { acceptedTexts: ['esgotada'] },
      ),
      w(
        'pt-o-bem-estar',
        'o bem-estar',
        'el bienestar',
        'Quem dorme bem tem mais bem-estar.',
        'Quien duerme bien tiene más bienestar.',
        ['b1', 'health'],
      ),
      w(
        'pt-quanto-mais',
        'quanto mais',
        'cuanto más',
        'Quanto mais você dorme, melhor você se sente.',
        'Cuanto más duermes, mejor te sientes.',
        ['b1', 'comparison'],
      ),
      w(
        'pt-o-sono',
        'o sono',
        'el sueño (ganas de dormir)',
        'Estou com sono: vou dormir cedo.',
        'Tengo sueño: me voy a dormir temprano.',
        ['b1', 'health'],
        { acceptedTranslations: ['el sueño', 'el descanso'], emoji: '😴' },
      ),
      w(
        'pt-a-alimentacao',
        'a alimentação',
        'la alimentación',
        'Uma boa alimentação faz bem para a saúde.',
        'Una buena alimentación es buena para la salud.',
        ['b1', 'health', 'food'],
        { emoji: '🥗' },
      ),
      w(
        'pt-o-habito',
        'o hábito',
        'el hábito',
        'Tomar café da manhã é um bom hábito.',
        'Desayunar es un buen hábito.',
        ['b1', 'health'],
        { acceptedTranslations: ['la costumbre'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Você deveria…',
        objective:
          'Dar consejos de salud con deveria, seria melhor y no seu lugar + futuro do pretérito.',
        intro: {
          explanation:
            'Para aconsejar, el portugués usa el futuro do pretérito, que es el condicional del español: infinitivo + -ia (dormir → dormiria, falar → falaria; fazer → faria). Deveria es «debería / deberías»: como você va con la tercera persona, você deveria = «deberías». Seria melhor es «sería mejor», y no seu lugar es «en tu lugar». En la conversación, muchos brasileños usan el imperfeito en lugar del condicional: no seu lugar, eu ia ao médico (= yo iría). Ojo con a saúde (la salud): saudação es «saludo» y saudade es «nostalgia».',
          examples: [
            { target: 'Você deveria ir ao médico.', base: 'Deberías ir al médico.' },
            { target: 'No seu lugar, eu ia ao médico.', base: 'En tu lugar, yo iría al médico.' },
          ],
        },
        takeaways: [
          'Das consejos con você deveria…, seria melhor… y no seu lugar, eu…',
          'Reconoces el condicional en -ia (dormiria, faria) y el eu ia del habla.',
        ],
        exercises: [
          ex.translationChoice(
            'deveria',
            'deberías, debería',
            ['debías', 'deberás', 'quisieras'],
            ['pt-deveria'],
            { id: 'pt.ex.1ryylvwtlsyk2e' },
          ),
          ex.fillBlank(
            'Você ___ ir ao médico.',
            'Deberías ir al médico.',
            'deveria',
            ['gostaria', 'estava', 'tinha'],
            ['pt-deveria'],
            {
              id: 'pt.ex.kjqqum3do17n6f',
              explanation:
                'Deveria es el futuro do pretérito de dever: «deberías». Con você el verbo va en tercera persona. Gostaria es «te gustaría» y no da un consejo; estava y tinha no van seguidos de infinitivo así.',
            },
          ),
          ex.listenChoice(
            'Você deveria dormir mais.',
            ['Você queria dormir mais.', 'Você poderia dormir mais.'],
            ['pt-deveria'],
            { id: 'pt.ex.if1z3u6siyuur0' },
          ),
          ex.translationChoice(
            'no seu lugar',
            'en tu lugar',
            ['en tu casa', 'a tu manera', 'en su momento'],
            ['pt-no-seu-lugar'],
            { id: 'pt.ex.etg3k3ilrc7jcf' },
          ),
          ex.fillBlank(
            'No seu lugar, eu ___ ao médico.',
            'En tu lugar, yo iría al médico.',
            'ia',
            ['vou', 'fui', 'vai'],
            ['pt-no-seu-lugar'],
            {
              id: 'pt.ex.gvkzkijizy5sex',
              explanation:
                'En el habla, eu ia (imperfeito) reemplaza a eu iria: «yo iría». Vou (voy) y fui (fui) no hablan de algo hipotético, y vai no concuerda con eu.',
            },
          ),
          ex.translationChoice(
            'seria melhor',
            'sería mejor',
            ['fue mejor', 'será mejor', 'es peor'],
            ['pt-seria-melhor'],
            { id: 'pt.ex.94tr7ccgp2pfhp' },
          ),
          ex.fillBlank(
            'Dormir bem faz bem para a ___.',
            'Dormir bien es bueno para la salud.',
            'saúde',
            ['praia', 'mesa', 'janela'],
            ['pt-a-saude'],
            {
              id: 'pt.ex.cxs7tqcd75wt51',
              skill: 'vocabulary',
              explanation:
                'A saúde es «la salud» (femenino, como en español). Fazer bem para… es «ser bueno para…». Praia, mesa y janela no tienen sentido aquí.',
            },
          ),
          ex.orderWords(
            'Seria melhor você ficar em casa hoje.',
            'Sería mejor que te quedes en casa hoy.',
            ['pt-seria-melhor'],
            { id: 'pt.ex.23p45o1od0j99c' },
          ),
          ex.translateWrite(
            'En tu lugar, yo dormiría más.',
            'No seu lugar, eu dormiria mais.',
            ['pt-no-seu-lugar'],
            {
              id: 'pt.ex.ttqlpr3advz0f7',
              acceptedAnswers: [
                'No seu lugar eu dormiria mais.',
                'No seu lugar, dormiria mais.',
                'No seu lugar, eu ia dormir mais.',
                'No seu lugar, eu dormia mais.',
                'Se eu fosse você, eu dormiria mais.',
                'Se eu fosse você, dormiria mais.',
              ],
            },
          ),
          ex.shortAnswer(
            'Estou com dor de cabeça há três dias. O que eu faço?',
            'Tu amigo tiene dolor de cabeza hace tres días. Aconséjale ir al médico (empieza con «Você deveria»).',
            'Você deveria ir ao médico.',
            [
              'Você deveria ir ao médico',
              'Você deveria ir no médico.',
              'Você deveria ir a um médico.',
              'Você deveria ir ao médico hoje.',
              'Deveria ir ao médico.',
            ],
            ['pt-deveria'],
            { id: 'pt.ex.ynw59zox8j174d' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Hábitos saudáveis',
        objective:
          'Hablar de alimentación, ejercicio y hábitos sanos, y entender los consejos de una nutricionista.',
        intro: {
          explanation:
            'Saudável es «sano, saludable» (plural saudáveis). A alimentação es «la alimentación»: las palabras en -ção son femeninas, como las del español en -ción. O hábito es masculino, como en español. Emagrecer es «adelgazar, bajar de peso» (viene de magro, «flaco»); lo contrario es engordar. Quanto mais… mais / melhor funciona como «cuanto más… más / mejor». Ojo: a academia es el gimnasio, no una academia de idiomas.',
          examples: [
            {
              target: 'Eu tenho hábitos saudáveis: como bem e faço exercício.',
              base: 'Tengo hábitos saludables: como bien y hago ejercicio.',
            },
            {
              target: 'Quanto mais exercício você faz, melhor você se sente.',
              base: 'Cuanto más ejercicio haces, mejor te sientes.',
            },
          ],
        },
        takeaways: [
          'Hablas de tu alimentación, tus hábitos y el ejercicio que haces.',
          'Usas quanto mais… mais / melhor para relacionar dos cosas.',
        ],
        exercises: [
          ex.translationChoice(
            'saudável',
            'sano, saludable',
            ['salado', 'sabroso', 'cansado'],
            ['pt-saudavel'],
            { id: 'pt.ex.ifzfcf8oo91i18' },
          ),
          ex.translationChoice(
            'emagrecer',
            'adelgazar, bajar de peso',
            ['engordar, subir de peso', 'envejecer', 'enfermarse'],
            ['pt-emagrecer'],
            { id: 'pt.ex.00qaj2mvaef37e' },
          ),
          ex.fillBlank(
            'Eu como menos doce porque quero ___.',
            'Como menos dulces porque quiero bajar de peso.',
            'emagrecer',
            ['crescer', 'acordar', 'gostar'],
            ['pt-emagrecer'],
            {
              id: 'pt.ex.5bcbsl4aqmfkqd',
              skill: 'vocabulary',
              explanation:
                'Emagrecer es «adelgazar, bajar de peso» (de magro, «flaco»); lo contrario es engordar. Crescer es «crecer», y acordar y gostar no tienen sentido con «como menos doce».',
            },
          ),
          ex.listenChoice(
            'Quanto mais exercício você faz, melhor você dorme.',
            [
              'Quanto mais exercício você faz, pior você dorme.',
              'Quanto menos exercício você faz, melhor você dorme.',
            ],
            ['pt-quanto-mais', 'pt-o-exercicio'],
            { id: 'pt.ex.0ri8k6fq0dty9z' },
          ),
          question(
            'pt.ex.8e5umokew26e8r',
            NUTRI,
            '¿Cuánto duerme Rogério y cómo se siente?',
            'Unas cinco horas, y está siempre agotado',
            [
              'Ocho horas, y se siente muy bien',
              'Siete horas, pero tiene hambre de noche',
              'Duerme mucho, pero solo de día',
            ],
            ['pt-o-sono', 'pt-esgotado'],
            'Rogério dice «Umas cinco horas» y «Estou sempre esgotado por causa do trabalho». O sono es el descanso, las ganas de dormir.',
          ),
          question(
            'pt.ex.xmru8scn87im2t',
            NUTRI,
            '¿Qué le aconseja Cláudia sobre la alimentación?',
            'Comer más fruta y menos azúcar',
            ['Tomar más café por la mañana', 'Comer más dulces', 'No cenar nunca'],
            ['pt-deveria', 'pt-a-alimentacao', 'pt-no-seu-lugar'],
            'Cláudia dice «você deveria comer mais frutas e menos açúcar». Deveria = deberías.',
          ),
          ex.fillBlank(
            'A minha ___ não é boa: como muito doce.',
            'Mi alimentación no es buena: como muchos dulces.',
            'alimentação',
            ['opinião', 'reunião', 'estação'],
            ['pt-a-alimentacao'],
            {
              id: 'pt.ex.vcoohbnj3j9l7g',
              skill: 'vocabulary',
              explanation:
                'A alimentação es lo que comes («la alimentación»), femenina como las palabras en -ção. Opinião, reunião y estação también terminan en -ão, pero no hablan de la comida.',
            },
          ),
          question(
            'pt.ex.q7hmqxotw6yomx',
            NUTRI,
            '¿Qué ejercicio le recomienda Cláudia?',
            'Caminar media hora por día',
            [
              'Correr una hora por la noche',
              'Ir al gimnasio todos los días',
              'Nadar los fines de semana',
            ],
            ['pt-o-exercicio', 'pt-seria-melhor', 'pt-quanto-mais', 'pt-emagrecer'],
            'Cláudia dice «Seria melhor caminhar meia hora por dia» y explica «Quanto mais exercício você faz, melhor você dorme».',
          ),
          ex.translateWrite(
            'Tengo hábitos saludables: duermo bien y hago ejercicio.',
            'Eu tenho hábitos saudáveis: durmo bem e faço exercício.',
            ['pt-o-habito', 'pt-saudavel', 'pt-o-exercicio'],
            {
              id: 'pt.ex.884aetsvzj9aus',
              acceptedAnswers: [
                'Tenho hábitos saudáveis: durmo bem e faço exercício.',
                'Eu tenho hábitos saudáveis, durmo bem e faço exercício.',
                'Tenho hábitos saudáveis, durmo bem e faço exercício.',
                'Eu tenho hábitos saudáveis: durmo bem e faço exercícios.',
                'Tenho hábitos saudáveis: durmo bem e faço exercícios.',
                'Eu tenho hábitos saudáveis: eu durmo bem e faço exercício.',
              ],
            },
          ),
          ex.shortAnswer(
            'Com que frequência você faz exercício? (três vezes)',
            '¿Con qué frecuencia haces ejercicio? (Responde que tres veces por semana.)',
            'Eu faço exercício três vezes por semana.',
            [
              'Faço exercício três vezes por semana.',
              'Três vezes por semana.',
              'Eu faço exercícios três vezes por semana.',
              'Faço exercícios três vezes por semana.',
              'Faço três vezes por semana.',
            ],
            ['pt-o-exercicio'],
            { id: 'pt.ex.z9b6oiem23zc18' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Dormir bem',
        objective: 'Hablar del sueño, del cansancio y de cómo te cuidas.',
        intro: {
          explanation:
            'Falso amigo clave: o sono es el sueño de dormir (estou com sono = tengo sueño; o sono é importante = el descanso es importante), y o sonho es lo que sueñas o deseas (o meu sonho é morar no Rio). Esgotado es «agotado», muy cansado; también se dice de un producto o de las entradas que se terminaron. Se cuidar es «cuidarse»: en Brasil el pronombre va antes del verbo (eu me cuido, ela se cuida), y «Se cuida!» es una despedida cariñosa.',
          examples: [
            {
              target: 'Estou com sono: ontem dormi muito pouco.',
              base: 'Tengo sueño: ayer dormí muy poco.',
            },
            {
              target: 'Ela se cuida: come bem e dorme oito horas.',
              base: 'Ella se cuida: come bien y duerme ocho horas.',
            },
          ],
        },
        takeaways: [
          'Distingues o sono (ganas de dormir) de o sonho (lo que sueñas).',
          'Dices cómo te cuidas con el pronombre antes del verbo: eu me cuido, ela se cuida.',
        ],
        exercises: [
          ex.translationChoice(
            'o sono',
            'el sueño (ganas de dormir)',
            ['el sonido', 'el sueño (lo que sueñas)', 'el hambre'],
            ['pt-o-sono'],
            { id: 'pt.ex.3lpan3yy0ygq5u' },
          ),
          ex.fillBlank(
            'Estou com ___: vou dormir cedo hoje.',
            'Tengo sueño: hoy me voy a dormir temprano.',
            'sono',
            ['sonho', 'fome', 'sede'],
            ['pt-o-sono'],
            {
              id: 'pt.ex.vmlg4hbqnq1app',
              skill: 'vocabulary',
              explanation:
                'Estar com sono = «tener sueño», ganas de dormir. O sonho es lo que sueñas o deseas (o meu sonho é viajar), así que no va con «estou com». Fome es hambre y sede es sed.',
            },
          ),
          ex.listenChoice(
            'Hoje eu estou esgotado.',
            ['Ontem eu estava esgotado.', 'Hoje eu estou cansado.'],
            ['pt-esgotado'],
            { id: 'pt.ex.8ss7p3jwsayn8o' },
          ),
          question(
            'pt.ex.bqxa961a0vsu39',
            SONO,
            '¿Cuántas horas deberían dormir los adultos, según el texto?',
            'Entre siete y nueve horas',
            ['Cinco o seis horas', 'Más de diez horas', 'Cuatro horas'],
            ['pt-o-sono', 'pt-deveria'],
            'El texto dice «Os adultos deveriam dormir de sete a nove horas por noite». Deveriam es el plural de deveria.',
          ),
          question(
            'pt.ex.sb600z2loqpnsj',
            SONO,
            '¿Cuándo es mejor hacer ejercicio, según el texto?',
            'Por la mañana',
            ['Por la noche', 'Después de las cuatro de la tarde', 'Justo antes de acostarse'],
            ['pt-o-exercicio', 'pt-o-sono'],
            'El texto dice «O exercício faz bem ao sono, mas não à noite: o melhor horário é de manhã».',
          ),
          ex.translationChoice(
            'se cuidar',
            'cuidarse',
            ['curarse', 'preocuparse', 'quedarse'],
            ['pt-se-cuidar'],
            { id: 'pt.ex.mo563gipkue2c2' },
          ),
          ex.fillBlank(
            'Ela ___ muito bem: come bem e faz exercício.',
            'Ella se cuida muy bien: come bien y hace ejercicio.',
            'se cuida',
            ['se cuidar', 'se cuidando'],
            ['pt-se-cuidar'],
            {
              id: 'pt.ex.oqv5d19359t9y7',
              explanation:
                'Con ela el verbo va conjugado en presente: se cuida (el pronombre antes del verbo, como en el habla de Brasil). Se cuidar es el infinitivo y se cuidando es el gerundio: ninguno va solo después de ela.',
            },
          ),
          question(
            'pt.ex.ydi6a7stguf93l',
            SONO,
            '¿Qué tiene quien duerme bien, según el texto?',
            'Más salud y más bienestar',
            ['Más estrés', 'Más sueño durante el día', 'Menos tiempo libre'],
            ['pt-o-bem-estar', 'pt-a-saude'],
            'La última oración dice «Quem dorme bem tem mais saúde e mais bem-estar».',
          ),
          ex.translateWrite(
            'Tengo sueño y estoy agotado.',
            'Estou com sono e estou esgotado.',
            ['pt-o-sono', 'pt-esgotado'],
            {
              id: 'pt.ex.0gaw0nh7vz6b9o',
              acceptedAnswers: [
                'Estou com sono e esgotado.',
                'Eu estou com sono e estou esgotado.',
                'Eu estou com sono e esgotado.',
                'Estou com sono e estou esgotada.',
                'Estou com sono e esgotada.',
                'Tenho sono e estou esgotado.',
              ],
            },
          ),
          ex.shortAnswer(
            'Como você se cuida? (dormir, comer)',
            '¿Cómo te cuidas? (Responde que duermes ocho horas y comes bien.)',
            'Eu durmo oito horas e como bem.',
            [
              'Durmo oito horas e como bem.',
              'Eu me cuido: durmo oito horas e como bem.',
              'Me cuido: durmo oito horas e como bem.',
              'Eu durmo oito horas e eu como bem.',
              'Eu como bem e durmo oito horas.',
            ],
            ['pt-se-cuidar'],
            { id: 'pt.ex.4pxlf3ei9am8rk' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Fico feliz que…',
        objective:
          'Reaccionar con emoción a lo que cuenta otra persona con fico feliz que y tenho medo que + subjuntivo, y hablar del estrés.',
        intro: {
          explanation:
            'Con un sentimiento + que, el portugués usa el subjuntivo, igual que el español: fico feliz que você esteja bem (me alegra que estés bien), tenho medo que você fique doente (tengo miedo de que te enfermes), me preocupa que você trabalhe tanto. Fico feliz es literalmente «quedo feliz» y equivale a «me alegra». En el habla se dice tenho medo que, sin «de» (lo escrito admite tenho medo de que). Formas útiles del subjuntivo: estar → esteja, ficar → fique, entender → entenda, ser → seja, ter → tenha. O estresse se escribe con e- al principio y doble s.',
          examples: [
            { target: 'Fico feliz que você esteja melhor.', base: 'Me alegra que estés mejor.' },
            {
              target: 'Tenho medo que você fique doente.',
              base: 'Tengo miedo de que te enfermes.',
            },
          ],
        },
        takeaways: [
          'Reaccionas con fico feliz que y tenho medo que + subjuntivo (esteja, fique).',
          'Hablas del estrés en el trabajo y le das consejos a una amiga.',
        ],
        exercises: [
          ex.translationChoice(
            'o estresse',
            'el estrés',
            ['el esfuerzo', 'el ejercicio', 'el descanso'],
            ['pt-o-estresse'],
            { id: 'pt.ex.7cd7pr0onfd7ep' },
          ),
          ex.translationChoice(
            'fico feliz que',
            'me alegra que',
            ['estoy feliz porque', 'espero que', 'me quedo con'],
            ['pt-fico-feliz-que'],
            { id: 'pt.ex.8xwh90pwm3zkjh' },
          ),
          ex.fillBlank(
            'Fico feliz que você ___ melhor.',
            'Me alegra que estés mejor.',
            'esteja',
            ['está', 'estar', 'estava'],
            ['pt-fico-feliz-que'],
            {
              id: 'pt.ex.jm414ykqof5fgl',
              explanation:
                'Después de fico feliz que va el subjuntivo, como en español («que estés»): esteja. Está es el presente de indicativo, que aquí no corresponde; estar es el infinitivo y estava, el pasado.',
            },
          ),
          ex.listenChoice(
            'Tenho medo que você fique doente.',
            ['Tenho medo que ele fique doente.', 'Fico feliz que você fique em casa.'],
            ['pt-tenho-medo-que'],
            { id: 'pt.ex.zyu37dde6dyb7l' },
          ),
          ex.fillBlank(
            'Tenho medo que você ___ doente.',
            'Tengo miedo de que te enfermes.',
            'fique',
            ['fica', 'ficou', 'ficar'],
            ['pt-tenho-medo-que'],
            {
              id: 'pt.ex.mxz8lo7yrv4mzi',
              explanation:
                'Tenho medo que pide subjuntivo: ficar → fique («que te pongas / te enfermes»). Fica es el presente, ficou el pasado y ficar el infinitivo.',
            },
          ),
          question(
            'pt.ex.dz69jx3y9ibevu',
            ESTRESSE,
            '¿Por qué está tan cansada Patrícia?',
            'Por el estrés del trabajo: ayer salió de la oficina a las diez de la noche',
            [
              'Porque durmió mal por el ruido',
              'Porque está enferma desde el lunes',
              'Porque hizo mucho ejercicio',
            ],
            ['pt-o-estresse'],
            'Patrícia dice «O estresse no trabalho está cada vez maior. Ontem saí do escritório às dez da noite».',
          ),
          question(
            'pt.ex.5osl1r5vziboc4',
            ESTRESSE,
            '¿Qué le aconseja Juliana?',
            'Hablar con su jefa y tomarse unos días de vacaciones',
            ['Cambiar de trabajo', 'Ir al gimnasio todos los días', 'Trabajar desde casa'],
            ['pt-deveria', 'pt-no-seu-lugar', 'pt-seria-melhor'],
            'Juliana dice «Você deveria falar com a sua chefe» y «seria melhor você tirar uns dias de férias».',
          ),
          question(
            'pt.ex.iio1dpy4xei64n',
            ESTRESSE,
            '¿Por qué se alegra Juliana al final?',
            'Porque Patrícia pidió una cita con una médica',
            [
              'Porque Patrícia ya habló con su jefa',
              'Porque Patrícia renunció a su trabajo',
              'Porque Patrícia se va de vacaciones mañana',
            ],
            ['pt-fico-feliz-que', 'pt-se-cuidar'],
            'Patrícia cuenta «marquei uma consulta com uma médica» y Juliana responde «Fico feliz que você esteja se cuidando».',
          ),
          ex.translateWrite(
            'Me alegra que estés bien.',
            'Fico feliz que você esteja bem.',
            ['pt-fico-feliz-que'],
            {
              id: 'pt.ex.nd4p2pk21hdau4',
              acceptedAnswers: [
                'Fico feliz que esteja bem.',
                'Eu fico feliz que você esteja bem.',
                'Fico feliz de que você esteja bem.',
                'Fico muito feliz que você esteja bem.',
              ],
            },
          ),
          ex.shortAnswer(
            'Estou com muito estresse no trabalho.',
            'Tu amiga está muy estresada. Dile que tienes miedo de que se enferme (empieza con «Tenho medo que»).',
            'Tenho medo que você fique doente.',
            [
              'Tenho medo que você fique doente',
              'Eu tenho medo que você fique doente.',
              'Tenho medo de que você fique doente.',
              'Tenho medo que fique doente.',
              'Eu tenho medo de que você fique doente.',
            ],
            ['pt-tenho-medo-que', 'pt-o-estresse'],
            { id: 'pt.ex.orz682joqnl59s' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Cada vez mais',
        objective:
          'Entender un mensaje de ánimo y combinar consejos, emociones y quanto mais… / cada vez mais.',
        intro: {
          explanation:
            'Cada vez mais es «cada vez más» y quanto mais… mais / melhor / pior es «cuanto más… más / mejor / peor», igual que en español: quanto mais você trabalha, mais cansado você fica. En un mensaje de ánimo entre amigos se combina todo: sinto muito que você esteja… (siento que estés…), no seu lugar eu…, tenho medo que…, y se despide con «Se cuida!» o «Um abraço!». Recuerda: ir à academia es ir al gimnasio.',
          examples: [
            {
              target: 'Cada vez mais pessoas fazem exercício.',
              base: 'Cada vez más personas hacen ejercicio.',
            },
            {
              target: 'Quanto mais você trabalha, mais cansado você fica.',
              base: 'Cuanto más trabajas, más cansado te pones.',
            },
          ],
        },
        takeaways: [
          'Relacionas dos cosas con quanto mais… mais / melhor y cada vez mais.',
          'Escribes un mensaje de ánimo con consejos y emociones.',
        ],
        exercises: [
          ex.translationChoice(
            'quanto mais',
            'cuanto más',
            ['cada vez más', 'cuando más', 'por lo menos'],
            ['pt-quanto-mais'],
            { id: 'pt.ex.0qllxq2rigqu2r' },
          ),
          ex.fillBlank(
            '___ você trabalha, mais cansado você fica.',
            'Cuanto más trabajas, más cansado te pones.',
            'Quanto mais',
            ['Cada vez mais', 'Quando mais'],
            ['pt-quanto-mais'],
            {
              id: 'pt.ex.210v2blw1apdxh',
              explanation:
                'La estructura es quanto mais…, mais… («cuanto más…, más…»). Cada vez mais no lleva una segunda parte con mais, y quando (cuando) no forma esta comparación.',
            },
          ),
          ex.listenChoice(
            'Cada vez mais pessoas fazem exercício.',
            ['Cada vez menos pessoas fazem exercício.', 'Muitas pessoas fazem exercício.'],
            ['pt-o-exercicio'],
            { id: 'pt.ex.fnoqx38bq6fxw2' },
          ),
          question(
            'pt.ex.93ivrwl4ar7g9s',
            MENSAGEM,
            '¿Qué le propone Felipe a Caio?',
            'Caminar juntos en el parque el sábado',
            ['Correr todos los días', 'Ir al médico el lunes', 'Cenar juntos el sábado'],
            ['pt-se-cuidar'],
            'Felipe escribe «Se você quiser, a gente pode caminhar no parque no sábado».',
          ),
          question(
            'pt.ex.qya6f87xht6j3w',
            MENSAGEM,
            '¿Qué haría Felipe en el lugar de Caio?',
            'Iría al gimnasio dos veces por semana y dormiría más temprano',
            [
              'Estudiaría en una academia de idiomas',
              'Trabajaría también los sábados',
              'Tomaría remedios para dormir',
            ],
            ['pt-no-seu-lugar'],
            'Felipe escribe «No seu lugar, eu iria à academia duas vezes por semana e dormiria mais cedo». Falso amigo: a academia es el gimnasio.',
          ),
          question(
            'pt.ex.gj57rca069vngp',
            MENSAGEM,
            '¿De qué tiene miedo Felipe?',
            'De que Caio se enferme',
            [
              'De que Caio pierda el trabajo',
              'De que Caio no le conteste',
              'De que Lu esté enojada',
            ],
            ['pt-tenho-medo-que', 'pt-esgotado'],
            'Felipe escribe «Tenho medo que você fique doente». Ficar doente = enfermarse.',
          ),
          ex.matchPairs(
            [
              ['o estresse', 'el estrés'],
              ['o bem-estar', 'el bienestar'],
              ['esgotado', 'agotado'],
              ['emagrecer', 'bajar de peso'],
            ],
            ['pt-o-estresse', 'pt-o-bem-estar', 'pt-esgotado', 'pt-emagrecer'],
            { id: 'pt.ex.bsamt1p6hc0eiq' },
          ),
          ex.orderWords(
            'Você deveria ir à academia de manhã.',
            'Deberías ir al gimnasio por la mañana.',
            ['pt-deveria'],
            { id: 'pt.ex.ejrfumjvi3zder' },
          ),
          ex.translateWrite(
            'Cuanto más duermes, mejor te sientes.',
            'Quanto mais você dorme, melhor você se sente.',
            ['pt-quanto-mais'],
            {
              id: 'pt.ex.oxkpsx2tvp47i8',
              acceptedAnswers: [
                'Quanto mais dorme, melhor se sente.',
                'Quanto mais você dorme, melhor se sente.',
                'Quanto mais você dorme, melhor você fica.',
                'Quanto mais a gente dorme, melhor a gente se sente.',
              ],
            },
          ),
          ex.shortAnswer(
            'Estou esgotado e com muito estresse. O que você acha?',
            'Tu amigo está agotado. Dile que en su lugar te tomarías unos días de vacaciones (empieza con «No seu lugar»).',
            'No seu lugar, eu tiraria uns dias de férias.',
            [
              'No seu lugar eu tiraria uns dias de férias.',
              'No seu lugar, tiraria uns dias de férias.',
              'No seu lugar, eu ia tirar uns dias de férias.',
              'No seu lugar, eu tiraria umas férias.',
              'No seu lugar, eu tiraria alguns dias de férias.',
            ],
            ['pt-no-seu-lugar', 'pt-esgotado'],
            { id: 'pt.ex.q5lepb9uab1vos' },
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
export const PT_B1_U07_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'pt.b1.wt.conselhos-saude',
    kind: 'guided',
    codes: [],
    lesson: 'pt-b1-u07-l05',
    title: 'Consejos para un amigo estresado',
    instructions:
      'Un amigo está muy estresado y agotado. Escríbele un mensaje (con datos reales o inventados): reacciona a lo que le pasa (sinto muito que, tenho medo que, fico feliz que…), dale consejos con você deveria, seria melhor o no seu lugar, eu… y despídete con cariño.',
    prompts: [
      'Como está o seu amigo?',
      'O que ele deveria fazer?',
      'O que você faria no lugar dele?',
    ],
    requirements: [
      {
        id: 'advice',
        label: 'Das un consejo con deveria o seria melhor',
        kind: 'pattern',
        patterns: [['deveria|deveriam'], ['seria', 'melhor']],
      },
      {
        id: 'lugar',
        label: 'Dices qué harías tú (no seu lugar, eu…)',
        kind: 'pattern',
        patterns: [['no', 'seu', 'lugar']],
      },
      {
        id: 'feeling',
        label:
          'Reaccionas con una emoción + que (fico feliz que, tenho medo que, sinto muito que…)',
        kind: 'pattern',
        patterns: [
          ['fico', 'feliz', 'que'],
          ['tenho', 'medo', 'que|de'],
          ['sinto', 'muito', 'que'],
          ['me', 'preocupa', 'que'],
        ],
      },
      ...common(5),
    ],
    model:
      'Oi, Caio! Sinto muito que você esteja tão esgotado. Você deveria dormir mais e fazer exercício. No seu lugar, eu iria à academia duas vezes por semana. Também seria melhor sair do escritório mais cedo. Tenho medo que você fique doente. Se cuida, tá? Um abraço!',
    checklist: [
      'Doy consejos con deveria, seria melhor y no seu lugar + condicional (iria, faria).',
      'Después de sinto muito que, tenho medo que o fico feliz que, el verbo va en subjuntivo (esteja, fique).',
      'Me despido con cariño (Se cuida!, Um abraço!).',
    ],
  },
];
