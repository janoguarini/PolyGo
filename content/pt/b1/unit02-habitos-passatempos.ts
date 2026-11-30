import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { dialogue, ex, PT_B1_RATE, question, reading, w } from '../helpers';

/**
 * PT-BR B1 U2 «Hábitos y pasatiempos» (docs/PT_B1.md §3): costumar en presente (costumo correr de
 * manhã = suelo correr), estar + gerúndio (la forma de Brasil: estou treinando, nunca «estou a
 * treinar»), andar + gerúndio para lo que pasa últimamente (ando dormindo pouco), continuar +
 * gerúndio (continuo treinando = sigo entrenando), parar de / voltar a / começar a + infinitivo y,
 * en repaso, faz / há + tiempo + que (faz dois anos que toco violão = hace dos años que toco la
 * guitarra).
 * Falsos amigos: desenhar (dibujar ≠ diseñar), o violão (la guitarra ≠ violín, que es o violino),
 * o time (el equipo), ando + gerúndio (≠ caminar), a corrida (carrera a pie y también el viaje en
 * taxi o app), relaxar sin «se».
 * Variante: portugués de Brasil, você y a gente, pronombre antes del verbo (me inscrevi).
 * Escenarios: Porto Alegre, Curitiba, Florianópolis; forró, vôlei de praia, o cafezinho.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const CENTRO = reading(
  'pt.stim.b1-u2-centro',
  'ad',
  'Un anuncio de los talleres de un centro cultural de Curitiba.',
  [
    'Quer um passatempo novo? O Centro Cultural do Bairro tem cursos para adultos e crianças.',
    'Violão: segunda e quarta, às sete da noite.',
    'Desenho: sábado de manhã, para quem nunca desenhou na vida.',
    'Natação para adultos: terça e quinta, às seis da manhã.',
    'Todos os cursos custam 80 reais por mês.',
    'Inscrições na recepção até o dia 28 de fevereiro.',
  ],
  { title: 'Centro Cultural do Bairro: cursos de março' },
);

const ACADEMIA = dialogue(
  'pt.stim.b1-u2-academia',
  'Dos amigos, Gui y Nanda, se encuentran en la calle en Porto Alegre y hablan de la academia (el gimnasio).',
  [
    ['Gui', 'E aí, Nanda! Faz tempo que você não vem à academia.'],
    ['Nanda', 'É verdade… Ando muito cansada com o trabalho.'],
    ['Gui', 'Que pena! Eu continuo treinando três vezes por semana.'],
    ['Nanda', 'E a natação? Você costumava nadar todo dia, não?'],
    ['Gui', 'Ainda nado no sábado, mas agora estou treinando mais na academia.'],
    ['Nanda', 'Eu sinto falta. À noite, em casa, eu fico entediada.'],
    ['Gui', 'Então vem treinar comigo amanhã! É ótimo para relaxar.'],
    ['Nanda', 'Combinado! Amanhã eu vou.'],
  ],
  PT_B1_RATE,
);

const FORUM = reading(
  'pt.stim.b1-u2-forum',
  'post',
  'Respuestas en un foro a la pregunta «¿Qué pasatiempo empezaste este año?».',
  [
    'Lívia: Comecei a fazer aulas de forró. Toda sexta eu saio para dançar!',
    'Diego: Voltei a tocar violão depois de dez anos e estou adorando.',
    'Sara: Me inscrevi num time de vôlei de praia. A gente treina no domingo de manhã.',
    'Hugo: Parei de ver séries à noite. Agora eu leio antes de dormir e durmo melhor.',
    'Bete: E eu ando muito entediada… Alguém tem uma ideia?',
  ],
  { title: 'Que passatempo você começou este ano?' },
);

const CORREDORA = dialogue(
  'pt.stim.b1-u2-corredora',
  'Una periodista entrevista a Marta, una corredora de Florianópolis.',
  [
    ['Repórter', 'Marta, faz quanto tempo que você corre?'],
    ['Marta', 'Faz dez anos. Comecei a correr depois que parei de fumar.'],
    ['Repórter', 'E você treina todos os dias?'],
    ['Marta', 'Não. Costumo treinar cinco vezes por semana, sempre cedo, na praia.'],
    ['Repórter', 'Qual foi a corrida mais difícil?'],
    ['Marta', 'Uma maratona em Porto Alegre. Choveu o tempo todo!'],
    ['Repórter', 'E o que você faz para relaxar?'],
    ['Marta', 'Toco violão e desenho. Ultimamente ando desenhando muito.'],
  ],
  PT_B1_RATE,
);

export const PT_B1_U02: PtUnitDef = {
  names: [
    'Gui',
    'Nanda',
    'Lívia',
    'Diego',
    'Sara',
    'Hugo',
    'Bete',
    'Marta',
    'Repórter',
    'Porto Alegre',
    'Curitiba',
    'Florianópolis',
    'Centro Cultural',
  ],
  support: [
    // Gerundios
    'treinando',
    'desenhando',
    'dormindo',
    // Otras formas verbales
    'treino',
    'treina',
    'nadar',
    'nado',
    'toco',
    'tocar',
    'desenho',
    'desenhou',
    'fico',
    'fumar',
    'ver',
    'correr',
    // Léxico
    'inscrições',
    'forró',
    'vôlei',
    'séries',
    'quilômetros',
    'cafezinho',
    'falta',
  ],
  unit: {
    position: 2,
    title: 'Hábitos y pasatiempos',
    titleEn: 'Hábitos e passatempos',
    description:
      'Habla de tus costumbres y pasatiempos con costumo, estar y andar + gerundio, di desde cuándo haces algo (faz dois anos que…) y qué dejaste, empezaste o volviste a hacer (parei de, comecei a, voltei a).',
    emoji: '🎨',
    objective:
      'Puedes hablar de costumbres y pasatiempos, decir desde cuándo haces algo y qué dejaste o volviste a hacer.',
    grammar: {
      title: 'Costumo · estar / andar / continuar + gerúndio · parar de, voltar a, começar a',
      explanation:
        'Costumar + infinitivo es «soler»: costumo correr de manhã (suelo correr por la mañana). En Brasil, lo que pasa ahora va con estar + gerundio, como en español: estou treinando (nunca «estou a treinar», que es de Portugal). Andar + gerundio es «últimamente estoy…»: ando dormindo pouco (últimamente duermo poco); no tiene nada que ver con caminar. Continuar + gerundio es «seguir»: continuo treinando (sigo entrenando); no uses «sigo» para esto en portugués. Para empezar, dejar y retomar una actividad: começar a, parar de, voltar a + infinitivo (comecei a correr, parei de fumar, voltei a tocar violão). Ojo: dejar de se dice parar de, no «deixar de» en el habla de todos los días. Para decir desde cuándo: faz (o há) + tiempo + que + presente: faz dois anos que toco violão (hace dos años que toco la guitarra).',
      examples: [
        { target: 'Costumo correr de manhã.', base: 'Suelo correr por la mañana.' },
        { target: 'Ando dormindo pouco.', base: 'Últimamente estoy durmiendo poco.' },
        {
          target: 'Faz dois anos que eu toco violão.',
          base: 'Hace dos años que toco la guitarra.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U2), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) «ando + gerúndio» traducido «últimamente estoy…»: ¿se usa también con valor neutro de «estar» en Brasil?; (2) la afirmación de que «deixar de» es menos frecuente que «parar de» en el habla: confirmar; (3) «continuo treinando» frente a «continuo a treinar» (¿el segundo suena europeo?); (4) «Faz tempo que você não vem à academia» con «vem» (Gui no está en la academia: ¿mejor «não vai»?); (5) «Eu sinto falta» sin complemento; (6) «fazer aulas de forró» frente a «fazer forró» o «ter aulas»; (7) «vôlei de praia» y «A gente treina no domingo»; (8) «o violão» traducido «la guitarra (criolla)»: en México y otros países se dice simplemente «guitarra»; (9) «a corrida» también como viaje en taxi o app: no se practica, sólo se menciona; (10) «relaxar» sin «se»: confirmar que «me relaxar» es raro en el habla; (11) el anuncio «Inscrições na recepção até o dia 28 de fevereiro»; (12) el distractor «voltei de» en «Voltei ___ tocar violão»: ¿podría leerse como correcto («volví de tocar»)?',
    },
    words: [
      w(
        'pt-o-passatempo',
        'o passatempo',
        'el pasatiempo',
        'O meu passatempo favorito é desenhar.',
        'Mi pasatiempo favorito es dibujar.',
        ['b1', 'hobbies'],
        { acceptedTranslations: ['el hobby'], emoji: '🎨' },
      ),
      w(
        'pt-costumo',
        'costumo',
        'suelo',
        'Costumo correr de manhã, antes do trabalho.',
        'Suelo correr por la mañana, antes del trabajo.',
        ['b1', 'habits', 'grammar'],
        { acceptedTranslations: ['acostumbro'], acceptedTexts: ['costuma'] },
      ),
      w(
        'pt-ando',
        'ando',
        'últimamente estoy (+ gerundio)',
        'Ando dormindo pouco por causa do trabalho.',
        'Últimamente estoy durmiendo poco por el trabajo.',
        ['b1', 'habits', 'grammar', 'false-friends'],
        { acceptedTranslations: ['últimamente estoy', 'ando'], acceptedTexts: ['anda'] },
      ),
      w(
        'pt-continuo',
        'continuo',
        'sigo (+ gerundio)',
        'Continuo treinando três vezes por semana.',
        'Sigo entrenando tres veces por semana.',
        ['b1', 'habits', 'grammar'],
        { acceptedTranslations: ['sigo', 'continúo'], acceptedTexts: ['continua'] },
      ),
      w(
        'pt-parei-de',
        'parei de',
        'dejé de',
        'Parei de comer doce em janeiro.',
        'Dejé de comer dulces en enero.',
        ['b1', 'habits', 'grammar'],
        { acceptedTexts: ['parou de'] },
      ),
      w(
        'pt-voltei-a',
        'voltei a',
        'volví a',
        'Voltei a tocar violão depois de dez anos.',
        'Volví a tocar la guitarra después de diez años.',
        ['b1', 'habits', 'grammar'],
        { acceptedTexts: ['voltou a'] },
      ),
      w(
        'pt-comecei-a',
        'comecei a',
        'empecé a',
        'Comecei a correr no ano passado.',
        'Empecé a correr el año pasado.',
        ['b1', 'habits', 'grammar'],
        { acceptedTranslations: ['comencé a'], acceptedTexts: ['começou a'] },
      ),
      w(
        'pt-treinar',
        'treinar',
        'entrenar',
        'Eu gosto de treinar de manhã cedo.',
        'Me gusta entrenar temprano por la mañana.',
        ['b1', 'sports'],
        { acceptedTranslations: ['hacer ejercicio'], emoji: '🏋️' },
      ),
      w(
        'pt-a-corrida',
        'a corrida',
        'la carrera (correr)',
        'Me inscrevi numa corrida de cinco quilômetros.',
        'Me inscribí en una carrera de cinco kilómetros.',
        ['b1', 'sports', 'false-friends'],
        { acceptedTranslations: ['la carrera'], emoji: '🏃' },
      ),
      w(
        'pt-a-natacao',
        'a natação',
        'la natación',
        'A natação é ótima para as costas.',
        'La natación es excelente para la espalda.',
        ['b1', 'sports'],
        { emoji: '🏊' },
      ),
      w(
        'pt-desenhar',
        'desenhar',
        'dibujar',
        'A minha filha gosta muito de desenhar animais.',
        'A mi hija le gusta mucho dibujar animales.',
        ['b1', 'hobbies', 'false-friends'],
        { emoji: '✏️' },
      ),
      w(
        'pt-o-costume',
        'o costume',
        'la costumbre',
        'Tomar um cafezinho depois do almoço é um costume brasileiro.',
        'Tomar un cafecito después del almuerzo es una costumbre brasileña.',
        ['b1', 'habits'],
        { acceptedTranslations: ['el hábito'] },
      ),
      w(
        'pt-o-time',
        'o time',
        'el equipo',
        'Qual é o seu time de futebol?',
        '¿Cuál es tu equipo de fútbol?',
        ['b1', 'sports', 'false-friends'],
        { emoji: '⚽' },
      ),
      w(
        'pt-entediado',
        'entediado',
        'aburrido (sin nada que hacer)',
        'No domingo à tarde, eu fico entediado em casa.',
        'El domingo por la tarde me aburro en casa.',
        ['b1', 'feelings'],
        { acceptedTranslations: ['aburrido'], acceptedTexts: ['entediada'], emoji: '😑' },
      ),
      w(
        'pt-relaxar',
        'relaxar',
        'relajarse',
        'Eu leio um livro para relaxar.',
        'Leo un libro para relajarme.',
        ['b1', 'hobbies', 'false-friends'],
        { acceptedTranslations: ['relajarme', 'descansar'], emoji: '😌' },
      ),
      w(
        'pt-me-inscrevi',
        'me inscrevi',
        'me inscribí',
        'Me inscrevi num curso de violão.',
        'Me inscribí en un curso de guitarra.',
        ['b1', 'hobbies'],
        { acceptedTranslations: ['me anoté'] },
      ),
      w(
        'pt-o-violao',
        'o violão',
        'la guitarra (criolla)',
        'Faz dois anos que eu toco violão.',
        'Hace dos años que toco la guitarra.',
        ['b1', 'hobbies', 'music', 'false-friends'],
        { acceptedTranslations: ['la guitarra'], emoji: '🎸' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Costumo…',
        objective:
          'Hablar de tus costumbres y pasatiempos con costumo + infinitivo y entender la oferta de un centro cultural.',
        intro: {
          explanation:
            'Costumar + infinitivo es «soler»: costumo correr de manhã (suelo correr por la mañana), você costuma desenhar? En el pasado ya conoces costumava (solía). O costume es la costumbre y o passatempo, el pasatiempo. Dos falsos amigos de los pasatiempos: desenhar es «dibujar» (diseñar es projetar o fazer design) y o violão es la guitarra; el violín es o violino.',
          examples: [
            { target: 'Costumo correr de manhã.', base: 'Suelo correr por la mañana.' },
            {
              target: 'O meu passatempo favorito é desenhar.',
              base: 'Mi pasatiempo favorito es dibujar.',
            },
          ],
        },
        takeaways: [
          'Dices qué sueles hacer con costumo + infinitivo.',
          'Sabes que desenhar es dibujar y o violão es la guitarra.',
        ],
        exercises: [
          ex.translationChoice(
            'costumo',
            'suelo',
            ['me acostumbro', 'solía', 'me gusta'],
            ['pt-costumo'],
            { id: 'pt.ex.hkbtn0krlr53jk' },
          ),
          ex.fillBlank(
            'Eu ___ correr de manhã, antes do trabalho.',
            'Suelo correr por la mañana, antes del trabajo.',
            'costumo',
            ['costume', 'costumei', 'gosto'],
            ['pt-costumo'],
            {
              id: 'pt.ex.heyo4xql26fgnu',
              explanation:
                'Costumo + infinitivo (correr) = «suelo correr». Costumei es «me acostumbré» (y pide a: costumei a correr), gosto pide de (gosto de correr) y o costume es el sustantivo «la costumbre».',
            },
          ),
          ex.listenChoice(
            'Você costuma desenhar?',
            ['Você costumava desenhar?', 'Você gosta de desenhar?'],
            ['pt-costumo', 'pt-desenhar'],
            { id: 'pt.ex.b9rwhqbbjn80ge' },
          ),
          ex.translationChoice(
            'desenhar',
            'dibujar',
            ['diseñar', 'pintar una pared', 'escribir'],
            ['pt-desenhar'],
            { id: 'pt.ex.30ppbtctvan653' },
          ),
          ex.matchPairs(
            [
              ['o passatempo', 'el pasatiempo'],
              ['o costume', 'la costumbre'],
              ['o violão', 'la guitarra (criolla)'],
              ['a natação', 'la natación'],
            ],
            ['pt-o-passatempo', 'pt-o-costume', 'pt-o-violao', 'pt-a-natacao'],
            { id: 'pt.ex.flbiy3lle3gs9p' },
          ),
          question(
            'pt.ex.vl5yr80q8zs3k3',
            CENTRO,
            '¿Cuándo son las clases de guitarra?',
            'Los lunes y los miércoles a las siete de la noche',
            [
              'Los sábados por la mañana',
              'Los martes y los jueves a las seis de la mañana',
              'Todos los días a las siete',
            ],
            ['pt-o-violao', 'pt-o-passatempo'],
            'El anuncio dice «Violão: segunda e quarta, às sete da noite». O violão es la guitarra, no el violín.',
          ),
          question(
            'pt.ex.2p95mwpm3pq2ad',
            CENTRO,
            '¿Para quién es el curso de dibujo?',
            'Para personas que nunca dibujaron',
            ['Solo para niños', 'Para personas que ya saben dibujar', 'Solo para adultos'],
            ['pt-desenhar', 'pt-a-natacao'],
            'El anuncio dice «Desenho: sábado de manhã, para quem nunca desenhou na vida». Desenhar es dibujar.',
          ),
          ex.fillBlank(
            'Tomar um cafezinho depois do almoço é um ___ brasileiro.',
            'Tomar un cafecito después del almuerzo es una costumbre brasileña.',
            'costume',
            ['costumo', 'passatempo', 'time'],
            ['pt-o-costume'],
            {
              id: 'pt.ex.riq7l6k15cmw8y',
              skill: 'vocabulary',
              explanation:
                'O costume (masculino en portugués) es la costumbre: um costume brasileiro. Costumo es el verbo «suelo»; tomar café no es un pasatiempo ni un equipo (time).',
            },
          ),
          ex.translateWrite(
            'Suelo dibujar los domingos.',
            'Costumo desenhar no domingo.',
            ['pt-costumo', 'pt-desenhar'],
            {
              id: 'pt.ex.1hcw1crph7amu0',
              acceptedAnswers: [
                'Eu costumo desenhar no domingo.',
                'Costumo desenhar aos domingos.',
                'Eu costumo desenhar aos domingos.',
                'Costumo desenhar nos domingos.',
                'Eu costumo desenhar nos domingos.',
                'Costumo desenhar domingo.',
              ],
            },
          ),
          ex.shortAnswer(
            'Qual é o seu passatempo favorito?',
            '¿Cuál es tu pasatiempo favorito? (Responde que es tocar la guitarra.)',
            'O meu passatempo favorito é tocar violão.',
            [
              'Meu passatempo favorito é tocar violão.',
              'É tocar violão.',
              'Tocar violão.',
              'O meu passatempo favorito é o violão.',
              'Meu passatempo favorito é o violão.',
            ],
            ['pt-o-passatempo', 'pt-o-violao'],
            { id: 'pt.ex.1k3ugazuqgkzid' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Ando treinando pouco',
        objective:
          'Decir qué estás haciendo, qué vienes haciendo últimamente y qué sigues haciendo, con estar, andar y continuar + gerundio.',
        intro: {
          explanation:
            'En Brasil, lo que pasa ahora va con estar + gerundio, igual que en español: estou treinando. Andar + gerundio es lo que pasa últimamente, a veces con un poco de queja: ando muito cansada, ando dormindo pouco. No tiene que ver con caminar. Continuar + gerundio es «seguir»: continuo treinando (sigo entrenando). Treinar es entrenar, y relaxar (relajarse) va sin «se»: eu leio para relaxar. Entediado es «aburrido» cuando no tienes nada que hacer (um filme chato es una película aburrida).',
          examples: [
            { target: 'Ando dormindo pouco.', base: 'Últimamente estoy durmiendo poco.' },
            {
              target: 'Continuo treinando três vezes por semana.',
              base: 'Sigo entrenando tres veces por semana.',
            },
          ],
        },
        takeaways: [
          'Usas ando + gerundio para lo de últimamente y continuo + gerundio para «sigo».',
          'Dices treinar, relaxar (sin se) y entediado.',
        ],
        exercises: [
          ex.translationChoice(
            'ando',
            'últimamente estoy (+ gerundio)',
            ['camino', 'dejé de', 'suelo'],
            ['pt-ando'],
            { id: 'pt.ex.h6nyoj790hgd2h' },
          ),
          ex.fillBlank(
            'Ultimamente eu ___ dormindo pouco.',
            'Últimamente estoy durmiendo poco.',
            'ando',
            ['costumo', 'comecei', 'gosto'],
            ['pt-ando'],
            {
              id: 'pt.ex.foi8rjq5lbb47o',
              explanation:
                'Andar + gerundio (dormindo) = lo que pasa últimamente: ando dormindo. Costumo va con infinitivo (costumo dormir), comecei necesita a + infinitivo y gosto, de + infinitivo.',
            },
          ),
          ex.listenChoice(
            'Continuo treinando três vezes por semana.',
            ['Costumo treinar três vezes por semana.', 'Comecei a treinar três vezes por semana.'],
            ['pt-continuo', 'pt-treinar'],
            { id: 'pt.ex.10b9dbth647qwz' },
          ),
          ex.fillBlank(
            'Eu continuo ___ na academia.',
            'Sigo entrenando en el gimnasio.',
            'treinando',
            ['treinar', 'treino'],
            ['pt-continuo', 'pt-treinar'],
            {
              id: 'pt.ex.27h4iwqev8awym',
              explanation:
                'Continuar va con gerundio en Brasil: continuo treinando (sigo entrenando). Continuo treinar no existe, y treino es «entreno», otra forma conjugada.',
            },
          ),
          question(
            'pt.ex.xq3d9lfhrrznjt',
            ACADEMIA,
            '¿Por qué Nanda no va al gimnasio?',
            'Porque últimamente está muy cansada por el trabajo',
            ['Porque prefiere nadar', 'Porque está de viaje', 'Porque no le gusta entrenar'],
            ['pt-ando'],
            'Nanda dice «Ando muito cansada com o trabalho». Ando + adjetivo o gerundio = últimamente estoy.',
          ),
          question(
            'pt.ex.24420rqqpzne3n',
            ACADEMIA,
            '¿Qué sigue haciendo Gui?',
            'Entrenar tres veces por semana',
            ['Nadar todos los días', 'Correr en la playa', 'Dejó todo el deporte'],
            ['pt-continuo', 'pt-treinar', 'pt-a-natacao'],
            'Gui dice «Eu continuo treinando três vezes por semana». Ya no nada todos los días: «Ainda nado no sábado».',
          ),
          question(
            'pt.ex.wm0iy4mtbbqgs2',
            ACADEMIA,
            '¿Cómo se siente Nanda en casa por la noche?',
            'Aburrida',
            ['Tranquila', 'Contenta', 'Con hambre'],
            ['pt-entediado', 'pt-relaxar'],
            'Nanda dice «À noite, em casa, eu fico entediada», y Gui la invita: «É ótimo para relaxar».',
          ),
          ex.matchPairs(
            [
              ['ando', 'últimamente estoy (+ gerundio)'],
              ['continuo', 'sigo (+ gerundio)'],
              ['treinar', 'entrenar'],
              ['relaxar', 'relajarse'],
              ['entediado', 'aburrido (sin nada que hacer)'],
            ],
            ['pt-ando', 'pt-continuo', 'pt-treinar', 'pt-relaxar', 'pt-entediado'],
            { id: 'pt.ex.55fx4pvot32l34' },
          ),
          ex.translateWrite(
            'Últimamente estoy durmiendo poco.',
            'Ando dormindo pouco.',
            ['pt-ando'],
            {
              id: 'pt.ex.7kmplp3a1hbaq3',
              acceptedAnswers: [
                'Eu ando dormindo pouco.',
                'Ultimamente ando dormindo pouco.',
                'Ultimamente eu ando dormindo pouco.',
                'Ultimamente estou dormindo pouco.',
                'Ultimamente eu estou dormindo pouco.',
                'Ando dormindo pouco ultimamente.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que você faz para relaxar?',
            '¿Qué haces para relajarte? (Responde que lees un libro.)',
            'Eu leio um livro.',
            [
              'Leio um livro.',
              'Leio um livro para relaxar.',
              'Eu leio um livro para relaxar.',
              'Eu leio.',
              'Leio.',
              'Eu leio livros.',
            ],
            ['pt-relaxar'],
            { id: 'pt.ex.xeiq7a3p92y2oh' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Parei de, voltei a, comecei a',
        objective:
          'Contar qué dejaste de hacer, qué empezaste y qué volviste a hacer, y decir a qué te inscribiste.',
        intro: {
          explanation:
            'Para hablar de cambios de hábitos: começar a + infinitivo (comecei a correr = empecé a correr), parar de + infinitivo (parei de fumar = dejé de fumar) y voltar a + infinitivo (voltei a tocar violão = volví a tocar la guitarra). Las preposiciones son las mismas que en español salvo en parar de, que es el «dejar de» de todos los días. Me inscrevi (me inscribí) lleva el pronombre antes, como se habla en Brasil: me inscrevi num curso (num = em + um). Falso amigo: o time es «el equipo» (de fútbol, de vôlei).',
          examples: [
            { target: 'Parei de comer doce em janeiro.', base: 'Dejé de comer dulces en enero.' },
            {
              target: 'Voltei a tocar violão depois de dez anos.',
              base: 'Volví a tocar la guitarra después de diez años.',
            },
          ],
        },
        takeaways: [
          'Cuentas cambios de hábitos con parei de, comecei a y voltei a + infinitivo.',
          'Dices me inscrevi num curso o num time.',
        ],
        exercises: [
          ex.translationChoice(
            'parei de',
            'dejé de',
            ['empecé a', 'volví a', 'me paré'],
            ['pt-parei-de'],
            { id: 'pt.ex.s08qmc91avvdkk' },
          ),
          ex.fillBlank(
            'Parei ___ ver séries à noite.',
            'Dejé de ver series a la noche.',
            'de',
            ['a', 'em'],
            ['pt-parei-de'],
            {
              id: 'pt.ex.8eww6yx032y45e',
              explanation:
                'Parar de + infinitivo = dejar de: parei de ver. La preposición a va con começar y voltar (comecei a, voltei a), no con parar.',
            },
          ),
          ex.listenChoice(
            'Voltei a tocar violão.',
            ['Parei de tocar violão.', 'Comecei a tocar violão.'],
            ['pt-voltei-a', 'pt-o-violao'],
            { id: 'pt.ex.wy6tr0nzj2n0tw' },
          ),
          ex.fillBlank(
            'Depois de dez anos, eu ___ tocar violão.',
            'Después de diez años, volví a tocar la guitarra.',
            'voltei a',
            ['comecei', 'continuo', 'ando'],
            ['pt-voltei-a'],
            {
              id: 'pt.ex.gn1b34e92q307e',
              explanation:
                'Volver a hacer algo = voltar a + infinitivo: voltei a tocar. Comecei necesita a (comecei a tocar), y continuo y ando van con gerundio (continuo tocando).',
            },
          ),
          question(
            'pt.ex.gzup6hsfswxz55',
            FORUM,
            '¿Quién volvió a tocar la guitarra?',
            'Diego',
            ['Lívia', 'Hugo', 'Bete'],
            ['pt-voltei-a', 'pt-comecei-a'],
            'Diego escribe «Voltei a tocar violão depois de dez anos e estou adorando».',
          ),
          question(
            'pt.ex.ixp6l01ttadert',
            FORUM,
            '¿Qué hizo Sara este año?',
            'Se inscribió en un equipo de vóley de playa',
            ['Empezó clases de forró', 'Dejó de ver series', 'Volvió a tocar la guitarra'],
            ['pt-me-inscrevi', 'pt-o-time', 'pt-parei-de'],
            'Sara escribe «Me inscrevi num time de vôlei de praia». O time es el equipo.',
          ),
          ex.fillBlank(
            '___ num curso de violão.',
            'Me inscribí en un curso de guitarra.',
            'Me inscrevi',
            ['Inscrevi me', 'Se inscrevi'],
            ['pt-me-inscrevi'],
            {
              id: 'pt.ex.apg9galmal0228',
              explanation:
                'En Brasil el pronombre va antes del verbo, incluso al principio de la frase en el habla: Me inscrevi. «Inscrevi me» no se escribe así, y «se inscrevi» mezcla el pronombre de él / ella con el verbo de yo.',
            },
          ),
          ex.matchPairs(
            [
              ['parei de', 'dejé de'],
              ['voltei a', 'volví a'],
              ['comecei a', 'empecé a'],
              ['me inscrevi', 'me inscribí'],
              ['o time', 'el equipo'],
            ],
            ['pt-parei-de', 'pt-voltei-a', 'pt-comecei-a', 'pt-me-inscrevi', 'pt-o-time'],
            { id: 'pt.ex.exsrvevlb87jqw' },
          ),
          ex.translateWrite(
            'Empecé a correr el año pasado.',
            'Comecei a correr no ano passado.',
            ['pt-comecei-a'],
            {
              id: 'pt.ex.wz5op2wlkhnqa7',
              acceptedAnswers: [
                'Eu comecei a correr no ano passado.',
                'Comecei a correr ano passado.',
                'Eu comecei a correr ano passado.',
                'No ano passado comecei a correr.',
                'No ano passado, comecei a correr.',
                'No ano passado eu comecei a correr.',
              ],
            },
          ),
          ex.shortAnswer(
            'Você ainda come doce?',
            '¿Todavía comes dulces? (Responde que no, que dejaste de comer dulces.)',
            'Não, parei de comer doce.',
            [
              'Parei de comer doce.',
              'Não, eu parei de comer doce.',
              'Não, parei de comer doces.',
              'Não, eu parei.',
              'Não, parei.',
              'Eu parei de comer doce.',
            ],
            ['pt-parei-de'],
            { id: 'pt.ex.lqfq5ewoqt84m5' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Faz dez anos que eu corro',
        objective:
          'Decir desde cuándo haces un deporte con faz … que y hablar de carreras, natación y equipos.',
        intro: {
          explanation:
            'Para decir desde cuándo haces algo: faz (o há) + tiempo + que + presente: faz dez anos que eu corro (hace diez años que corro). Para preguntar: Faz quanto tempo que você corre? (¿Hace cuánto que corres?). A corrida es la carrera a pie (una corrida de cinco quilômetros) y también el viaje en taxi o en app; la carrera universitaria es o curso o a faculdade. A natação es la natación y o time, el equipo: o meu time de futebol.',
          examples: [
            { target: 'Faz dez anos que eu corro.', base: 'Hace diez años que corro.' },
            {
              target: 'Me inscrevi numa corrida de cinco quilômetros.',
              base: 'Me inscribí en una carrera de cinco kilómetros.',
            },
          ],
        },
        takeaways: [
          'Dices desde cuándo haces algo con faz + tiempo + que + presente.',
          'Hablas de a corrida, a natação y o time.',
        ],
        exercises: [
          ex.translationChoice(
            'a corrida',
            'la carrera (correr)',
            ['la carrera (en la universidad)', 'el corredor', 'la cancha'],
            ['pt-a-corrida'],
            { id: 'pt.ex.jbr0my5zlci23j' },
          ),
          ex.fillBlank(
            'Faz dez anos ___ eu corro.',
            'Hace diez años que corro.',
            'que',
            ['de', 'desde'],
            ['pt-a-corrida'],
            {
              id: 'pt.ex.dttg88ezovomds',
              explanation:
                'Faz + tiempo + que + presente, como «hace diez años que» en español. Desde va con una fecha (desde 2015), no después de faz dez anos.',
            },
          ),
          ex.listenChoice(
            'Faz quanto tempo que você corre?',
            ['Faz quanto tempo que você treina?', 'Quanto tempo você corre?'],
            ['pt-a-corrida'],
            { id: 'pt.ex.ribi07zcvtn4m8' },
          ),
          question(
            'pt.ex.nyanfwe3vperjn',
            CORREDORA,
            '¿Desde cuándo corre Marta?',
            'Desde hace diez años, cuando dejó de fumar',
            ['Desde hace cinco años', 'Desde que se mudó a Florianópolis', 'Desde el año pasado'],
            ['pt-comecei-a', 'pt-parei-de'],
            'Marta dice «Faz dez anos. Comecei a correr depois que parei de fumar».',
          ),
          question(
            'pt.ex.ms9fk52p0hv8p6',
            CORREDORA,
            '¿Cuál fue su carrera más difícil?',
            'Una maratón en Porto Alegre con lluvia',
            ['Una carrera en la playa', 'Una maratón en Florianópolis', 'Una carrera de natación'],
            ['pt-a-corrida'],
            'Marta dice «Uma maratona em Porto Alegre. Choveu o tempo todo!».',
          ),
          question(
            'pt.ex.ofvufi0klblm8m',
            CORREDORA,
            '¿Qué hace Marta para relajarse?',
            'Toca la guitarra y dibuja; últimamente dibuja mucho',
            ['Nada en el mar', 'Corre en la playa', 'Mira series'],
            ['pt-relaxar', 'pt-o-violao', 'pt-ando'],
            'Marta dice «Toco violão e desenho. Ultimamente ando desenhando muito».',
          ),
          ex.fillBlank(
            'A ___ é ótima para as costas.',
            'La natación es excelente para la espalda.',
            'natação',
            ['passatempo', 'costume', 'time'],
            ['pt-a-natacao'],
            {
              id: 'pt.ex.5floqjc3ecv9ao',
              skill: 'vocabulary',
              explanation:
                'A natação (la natación) es el deporte que se recomienda para la espalda. O passatempo, o costume y o time son masculinos (no van con «a») y no tienen sentido aquí.',
            },
          ),
          ex.matchPairs(
            [
              ['a corrida', 'la carrera (correr)'],
              ['a natação', 'la natación'],
              ['o time', 'el equipo'],
              ['treinar', 'entrenar'],
            ],
            ['pt-a-corrida', 'pt-a-natacao', 'pt-o-time', 'pt-treinar'],
            { id: 'pt.ex.4ewt2m6h1lwns1' },
          ),
          ex.translateWrite(
            'Hace dos años que toco la guitarra.',
            'Faz dois anos que eu toco violão.',
            ['pt-o-violao'],
            {
              id: 'pt.ex.stxuk4j89c9h0u',
              acceptedAnswers: [
                'Faz dois anos que toco violão.',
                'Há dois anos que eu toco violão.',
                'Há dois anos que toco violão.',
                'Toco violão faz dois anos.',
                'Eu toco violão faz dois anos.',
                'Toco violão há dois anos.',
                'Eu toco violão há dois anos.',
              ],
            },
          ),
          ex.shortAnswer(
            'Qual é o seu time de futebol?',
            '¿Cuál es tu equipo de fútbol? (Responde que no tienes equipo, que no te gusta el fútbol.)',
            'Não tenho time, não gosto de futebol.',
            [
              'Não tenho time. Não gosto de futebol.',
              'Eu não tenho time, não gosto de futebol.',
              'Não tenho time porque não gosto de futebol.',
              'Eu não tenho time porque não gosto de futebol.',
              'Não tenho, não gosto de futebol.',
            ],
            ['pt-o-time'],
            { id: 'pt.ex.gpsysfwdy5gf6v' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'O meu passatempo',
        objective:
          'Entender y contar cómo es tu pasatiempo: desde cuándo lo haces, qué sueles hacer, qué estás haciendo últimamente y qué empezaste o dejaste.',
        intro: {
          explanation:
            'Para hablar de tu pasatiempo combina todo lo de la unidad: costumo + infinitivo para la costumbre, faz … que para desde cuándo, ando o estou + gerundio para lo de últimamente, y comecei a, parei de, voltei a para los cambios. Recuerda los falsos amigos: desenhar (dibujar), o violão (la guitarra), o time (el equipo) y relaxar sin «se».',
          examples: [
            {
              target: 'Faz dois anos que eu toco violão e costumo treinar à noite.',
              base: 'Hace dos años que toco la guitarra y suelo practicar a la noche.',
            },
            {
              target: 'Ultimamente ando desenhando muito.',
              base: 'Últimamente estoy dibujando mucho.',
            },
          ],
        },
        takeaways: [
          'Describes tu pasatiempo con costumo, faz … que y ando + gerundio.',
          'Entiendes anuncios, foros y entrevistas sobre pasatiempos.',
        ],
        exercises: [
          ex.translationChoice(
            'entediado',
            'aburrido (sin nada que hacer)',
            ['enojado', 'entretenido', 'cansado'],
            ['pt-entediado'],
            { id: 'pt.ex.w82mqgw2erbu8z' },
          ),
          question(
            'pt.ex.1xega0w1hxucc6',
            FORUM,
            '¿Qué dejó de hacer Hugo y qué cambió?',
            'Dejó de ver series a la noche: ahora lee y duerme mejor',
            ['Dejó de leer y ahora ve series', 'Dejó de dormir temprano', 'Dejó de bailar forró'],
            ['pt-parei-de', 'pt-o-passatempo'],
            'Hugo escribe «Parei de ver séries à noite. Agora eu leio antes de dormir e durmo melhor».',
          ),
          ex.listenChoice(
            'Ultimamente ando desenhando muito.',
            ['Ultimamente ando dormindo muito.', 'Ultimamente costumo desenhar muito.'],
            ['pt-ando', 'pt-desenhar'],
            { id: 'pt.ex.cywlrgxxtk7rc8' },
          ),
          question(
            'pt.ex.au77d34uhzkg6k',
            CENTRO,
            '¿Hasta cuándo puedes inscribirte en los cursos?',
            'Hasta el 28 de febrero, en la recepción',
            ['Hasta el 2 de marzo, por internet', 'Todo el año', 'Solo el sábado por la mañana'],
            ['pt-me-inscrevi'],
            'El anuncio termina con «Inscrições na recepção até o dia 28 de fevereiro».',
          ),
          ex.fillBlank(
            'Eu leio um livro para ___.',
            'Leo un libro para relajarme.',
            'relaxar',
            ['descansei', 'cansado'],
            ['pt-relaxar'],
            {
              id: 'pt.ex.3nbay1iydxulks',
              explanation:
                'En Brasil relaxar va sin pronombre: para relaxar (para relajarme). Después de para va el infinitivo: descansei es un perfeito («descansé») y cansado, un adjetivo.',
            },
          ),
          ex.fillBlank(
            'No domingo à tarde, eu fico ___ em casa.',
            'El domingo por la tarde me aburro en casa.',
            'entediado',
            ['costumo', 'costume', 'passatempo'],
            ['pt-entediado'],
            {
              id: 'pt.ex.6yvv3bysadhdgr',
              skill: 'vocabulary',
              explanation:
                'Ficar entediado = aburrirse (quedarse sin nada que hacer). Costumo es el verbo «suelo», y costume y passatempo son sustantivos que no van después de fico.',
            },
          ),
          ex.orderWords(
            'O meu passatempo favorito é desenhar.',
            'Mi pasatiempo favorito es dibujar.',
            ['pt-o-passatempo', 'pt-desenhar'],
            { id: 'pt.ex.47ntneencuuo4s' },
          ),
          ex.matchPairs(
            [
              ['costumo', 'suelo'],
              ['desenhar', 'dibujar'],
              ['o violão', 'la guitarra (criolla)'],
              ['me inscrevi', 'me inscribí'],
            ],
            ['pt-costumo', 'pt-desenhar', 'pt-o-violao', 'pt-me-inscrevi'],
            { id: 'pt.ex.cmht5c7s2dnjq8' },
          ),
          ex.translateWrite(
            'Me inscribí en una carrera de cinco kilómetros.',
            'Me inscrevi numa corrida de cinco quilômetros.',
            ['pt-me-inscrevi', 'pt-a-corrida'],
            {
              id: 'pt.ex.ep2mocts0yeutv',
              acceptedAnswers: [
                'Eu me inscrevi numa corrida de cinco quilômetros.',
                'Me inscrevi em uma corrida de cinco quilômetros.',
                'Eu me inscrevi em uma corrida de cinco quilômetros.',
                'Me inscrevi numa corrida de 5 quilômetros.',
                'Me inscrevi numa corrida de 5 km.',
                'Me inscrevi numa corrida de cinco km.',
              ],
            },
          ),
          ex.shortAnswer(
            'Faz quanto tempo que você treina?',
            '¿Hace cuánto que entrenas? (Responde que hace tres años.)',
            'Faz três anos.',
            [
              'Faz três anos que eu treino.',
              'Faz três anos que treino.',
              'Há três anos.',
              'Há três anos que eu treino.',
              'Eu treino faz três anos.',
              'Treino faz três anos.',
              'Três anos.',
            ],
            ['pt-treinar'],
            { id: 'pt.ex.h4fmf04ni2ocl0' },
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

const GERUNDIOS =
  'treinando|correndo|desenhando|tocando|estudando|lendo|nadando|dormindo|trabalhando|jogando|dançando|cozinhando|fazendo|ouvindo|assistindo|andando';

/** Tareas de escritura de la unidad (docs/PT_B1.md). */
export const PT_B1_U02_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'pt.b1.wt.passatempo',
    kind: 'guided',
    codes: [],
    lesson: 'pt-b1-u02-l05',
    title: 'Tu pasatiempo',
    instructions:
      'Escribe sobre tu pasatiempo favorito (real o inventado): qué es, desde cuándo lo haces (faz … que), cuándo sueles hacerlo (costumo…) y qué estás haciendo últimamente (estou / ando + gerundio). Si quieres, cuenta también algo que empezaste, dejaste o volviste a hacer.',
    prompts: [
      'Qual é o seu passatempo favorito?',
      'Faz quanto tempo que você faz isso?',
      'O que você tem feito ultimamente?',
    ],
    requirements: [
      {
        id: 'costumo',
        label: 'Dices qué sueles hacer (costumo…)',
        kind: 'pattern',
        patterns: [['costumo|costuma|costumamos']],
      },
      {
        id: 'since',
        label: 'Dices desde cuándo (faz … que / há … que)',
        kind: 'pattern',
        patterns: [
          ['faz|há', '<WORD>', 'anos|ano|meses|mês|semanas|semana|dias|tempo', 'que'],
          ['faz|há', 'tempo', 'que'],
        ],
      },
      {
        id: 'gerund',
        label: 'Usas estar, andar o continuar + gerundio (estou treinando, ando desenhando…)',
        kind: 'pattern',
        patterns: [['estou|ando|continuo|está|anda|continua|estamos|andamos', GERUNDIOS]],
      },
      ...common(5),
    ],
    model:
      'O meu passatempo favorito é correr. Faz três anos que eu corro no parque. Costumo treinar de manhã, antes do trabalho. Ultimamente ando correndo mais, porque me inscrevi numa corrida de dez quilômetros. Também comecei a fazer natação para relaxar.',
    checklist: [
      'Uso costumo + infinitivo (costumo treinar), no gerundio.',
      'Uso estar o andar + gerundio (ando correndo), nunca estar a + infinitivo.',
      'Escribo faz + tiempo + que + presente (faz três anos que eu corro).',
    ],
  },
];
