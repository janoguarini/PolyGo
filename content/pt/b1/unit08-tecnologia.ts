import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { dialogue, ex, PT_B1_RATE, question, reading, w } from '../helpers';

/**
 * PT-BR B1 U8 «Tecnología y comunicación» (docs/PT_B1.md §3): los relativos (que; quem con
 * preposición: com quem; onde; o que; o qual / a qual, formal, tras preposición), el subjuntivo en la
 * relativa de algo que no se conoce (procuro um aplicativo que seja simples) frente al indicativo (tenho
 * um aplicativo que é ótimo) y el infinitivo pessoal (é importante vocês atualizarem; para a gente
 * conversar; antes de entrarem).
 * Falsos amigos: salvar (guardar un archivo, además de «rescatar»); carregar (cargar y llevar);
 * o aparelho (aparato, dispositivo); curtir (disfrutar y dar «me gusta»: a curtida); o celular / a tela
 * (repaso).
 * Variante: portugués de Brasil (o celular, o zap, baixar, a tela; a senhora en el soporte técnico).
 * Cultura: soporte técnico por teléfono, una reseña de una app para aprender idiomas, dos hermanos de
 * Campinas y las redes, la reunión de padres por videollamada en una escuela de Porto Alegre.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SUPORTE = dialogue(
  'pt.stim.b1-u8-suporte',
  'Teresa llama al soporte técnico porque su celular nuevo tiene un problema.',
  [
    ['Marcelo', 'Suporte técnico, boa tarde. Com quem eu falo?'],
    [
      'Teresa',
      'Aqui é a Teresa. O meu celular novo não carrega direito e a bateria acaba muito rápido.',
    ],
    ['Marcelo', 'Entendi. A senhora já atualizou o aparelho?'],
    ['Teresa', 'Não sei. Eu não entendo muito de tecnologia.'],
    ['Marcelo', 'Sem problema. Vou mandar um link com tudo o que a senhora precisa fazer.'],
    ['Teresa', 'E quando eu atualizar, vou perder as minhas fotos?'],
    ['Marcelo', 'Não. Mas antes de atualizar, é melhor salvar as fotos no computador.'],
    ['Teresa', 'Combinado. Muito obrigada pela ajuda!'],
  ],
  PT_B1_RATE,
);

const RESENHA = reading(
  'pt.stim.b1-u8-resenha',
  'post',
  'Una reseña de una app para aprender idiomas.',
  [
    'Quem procura um aplicativo que seja simples para estudar espanhol vai gostar do Falô.',
    'Ele tem aulas curtas, áudios e videochamadas com professores, o que ajuda muito.',
    'Você também pode compartilhar a sua nota da semana nas redes sociais e ganhar curtidas dos amigos.',
    'O único problema é a bateria: o aplicativo gasta muito, e eu preciso carregar o celular duas vezes por dia.',
    'Outra coisa: o aplicativo só funciona bem se você atualizar sempre.',
    'Mas vale a pena!',
  ],
  { title: 'Falô: nota 4 de 5' },
);

const IRMAOS = dialogue(
  'pt.stim.b1-u8-irmaos',
  'Dos hermanos, Luana y Vítor, discuten en su casa de Campinas.',
  [
    ['Luana', 'Vítor, você está no celular há três horas! Sai um pouco das redes sociais.'],
    ['Vítor', 'Calma! Postei um vídeo ontem e agora estou lendo os comentários.'],
    ['Luana', 'E quem são essas pessoas? Você nem conhece os seus seguidores.'],
    ['Vítor', 'Tanto faz. Fico feliz com cada curtida.'],
    ['Luana', 'Eu sei, mas a mamãe pediu para a gente jantar sem celular.'],
    ['Vítor', 'Tá bom. Só vou salvar o vídeo e já vou.'],
    ['Luana', 'Rápido! E depois do jantar a gente faz uma videochamada com a vovó.'],
  ],
  PT_B1_RATE,
);

const AVISO = reading(
  'pt.stim.b1-u8-videochamada',
  'notice',
  'Un aviso de una escuela de Porto Alegre para los padres.',
  [
    'Prezados pais: a reunião de sexta-feira vai ser por videochamada.',
    'É importante vocês baixarem o aplicativo EscolaMeet antes da reunião.',
    'No dia, a escola vai mandar o link pelo zap, às sete da noite.',
    'Antes de entrarem na videochamada, carreguem bem o celular ou o computador.',
    'Se der problema, a professora Rita pode ajudar.',
    'Atenciosamente, Escola Aquarela.',
  ],
  { title: 'Reunião de pais por videochamada', from: 'Escola Aquarela' },
);

export const PT_B1_U08: PtUnitDef = {
  names: [
    'Marcelo',
    'Teresa',
    'Falô',
    'Luana',
    'Vítor',
    'Rita',
    'EscolaMeet',
    'Aquarela',
    'Campinas',
    'Porto Alegre',
    'Curitiba',
  ],
  support: [
    // Infinitivo pessoal
    'atualizarem',
    'baixarem',
    'entrarem',
    'salvarem',
    // Subjuntivo y otras formas verbales
    'seja',
    'carreguem',
    'carrega',
    'atualizou',
    'atualizei',
    'postei',
    'salvei',
    'salvou',
    'compartilho',
    'acaba',
    'precisa',
    'perder',
    'procura',
    'procuro',
    'gasta',
    'ganhar',
    'lendo',
    'conversar',
    // Léxico
    'suporte',
    'tecnologia',
    'curtas',
    'vídeo',
  ],
  unit: {
    position: 8,
    title: 'Tecnología y comunicación',
    titleEn: 'Tecnologia e comunicação',
    description:
      'Describir apps y aparatos con los relativos (que, com quem, onde, o que, o qual), buscar algo con el subjuntivo (procuro um aplicativo que seja…), pedir ayuda técnica, hablar de las redes sociales y usar el infinitivo pessoal (para a gente conversar, é importante vocês atualizarem).',
    emoji: '📱',
    objective:
      'Puedes describir apps y aparatos, pedir ayuda técnica, hablar de las redes sociales y dar instrucciones con el infinitivo pessoal.',
    grammar: {
      title: 'Relativos · subjuntivo en la relativa · infinitivo pessoal',
      explanation:
        'Relativos: que sirve para personas y cosas (o aplicativo que eu baixei); con preposición y persona se usa quem (a amiga com quem eu moro); onde para lugares (a cidade onde eu moro); o que es «lo que» (tudo o que você precisa). O qual / a qual (os quais, as quais) es «el cual / la cual»: más formal, sobre todo después de preposición (a empresa para a qual eu trabalho). Como en español, si buscas algo que no sabes si existe, la relativa va en subjuntivo (procuro um aplicativo que seja simples = que sea), y si ya lo conoces, en indicativo (tenho um aplicativo que é ótimo). El infinitivo pessoal no existe en español: el infinitivo lleva la terminación de la persona cuando tiene sujeto propio. Con vocês / eles se agrega -em (é importante vocês atualizarem = es importante que actualicen; antes de entrarem = antes de que entren); con eu, você, ele y a gente queda igual (para a gente conversar = para que conversemos).',
      examples: [
        {
          target: 'Procuro um aplicativo que seja simples.',
          base: 'Busco una aplicación que sea simple.',
        },
        { target: 'Essa é a amiga com quem eu moro.', base: 'Esta es la amiga con quien vivo.' },
        {
          target: 'É importante vocês atualizarem o aplicativo.',
          base: 'Es importante que ustedes actualicen la aplicación.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U8), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) «é importante vocês atualizarem» frente a la forma sin flexión «vocês atualizar», muy frecuente en el habla (aquí se marca como incorrecta: ¿conviene aceptarla en las respuestas?); (2) «com que» frente a «com quem» para personas en el ejercicio «a amiga com ___ eu moro» (com que se da como distractor); (3) «o qual» enseñado como formal; ¿suena natural «a empresa para a qual eu trabalho»?; (4) «Suporte técnico, boa tarde. Com quem eu falo?» como fórmula del soporte; (5) «não carrega direito» (¿«não está carregando»?); (6) «ganhar curtidas» y «Fico feliz com cada curtida»; (7) «Postei um vídeo… estou lendo os comentários» con el pronombre y los tiempos del habla; (8) «a mamãe pediu para a gente jantar sem celular» (pedir para + infinitivo, coloquial); (9) «Se der problema» en un aviso escolar (¿«em caso de problema» más formal?); (10) «carreguem bem o celular» (¿«deixem o celular carregado»?); (11) «o link» como palabra del portugués de Brasil (frente a «a ligação», que no se usa en este sentido); (12) «a curtida» traducida «el “me gusta”» (en las respuestas se acepta «like»).',
    },
    words: [
      w(
        'pt-tudo-o-que',
        'tudo o que',
        'todo lo que',
        'Vou te mandar tudo o que você precisa.',
        'Te voy a mandar todo lo que necesitas.',
        ['b1', 'relatives'],
        { acceptedTexts: ['tudo que'] },
      ),
      w(
        'pt-o-qual',
        'o qual',
        'el cual',
        'A empresa para a qual eu trabalho é de Curitiba.',
        'La empresa para la cual trabajo es de Curitiba.',
        ['b1', 'relatives'],
        { acceptedTranslations: ['la cual'], acceptedTexts: ['a qual', 'os quais', 'as quais'] },
      ),
      w(
        'pt-o-usuario',
        'o usuário',
        'el usuario',
        'Esse aplicativo tem muitos usuários no Brasil.',
        'Esa app tiene muchos usuarios en Brasil.',
        ['b1', 'technology'],
        { acceptedTexts: ['a usuária'] },
      ),
      w(
        'pt-as-redes-sociais',
        'as redes sociais',
        'las redes sociales',
        'Ela passa muito tempo nas redes sociais.',
        'Ella pasa mucho tiempo en las redes sociales.',
        ['b1', 'technology', 'social-media'],
        { acceptedTexts: ['a rede social'] },
      ),
      w(
        'pt-postar',
        'postar',
        'publicar (en redes)',
        'Ontem eu postei uma foto da praia.',
        'Ayer publiqué una foto de la playa.',
        ['b1', 'technology', 'social-media'],
        { acceptedTranslations: ['publicar', 'postear', 'subir'] },
      ),
      w(
        'pt-compartilhar',
        'compartilhar',
        'compartir',
        'Você pode compartilhar o link comigo?',
        '¿Puedes compartir el enlace conmigo?',
        ['b1', 'technology', 'social-media'],
      ),
      w(
        'pt-a-curtida',
        'a curtida',
        'el «me gusta»',
        'A minha foto teve muitas curtidas.',
        'Mi foto tuvo muchos «me gusta».',
        ['b1', 'technology', 'social-media'],
        { acceptedTranslations: ['el like', 'el me gusta'], emoji: '👍' },
      ),
      w(
        'pt-o-seguidor',
        'o seguidor',
        'el seguidor',
        'Ela tem muitos seguidores nas redes sociais.',
        'Ella tiene muchos seguidores en las redes sociales.',
        ['b1', 'technology', 'social-media'],
        { acceptedTexts: ['a seguidora'] },
      ),
      w(
        'pt-a-videochamada',
        'a videochamada',
        'la videollamada',
        'Todo domingo faço uma videochamada com a minha avó.',
        'Todos los domingos hago una videollamada con mi abuela.',
        ['b1', 'technology'],
        { emoji: '📹' },
      ),
      w(
        'pt-o-arquivo',
        'o arquivo',
        'el archivo',
        'Preciso salvar o arquivo antes de desligar o computador.',
        'Tengo que guardar el archivo antes de apagar la computadora.',
        ['b1', 'technology'],
        { emoji: '📁' },
      ),
      w(
        'pt-a-bateria',
        'a bateria',
        'la batería',
        'A bateria do meu celular acaba muito rápido.',
        'La batería de mi celular se acaba muy rápido.',
        ['b1', 'technology'],
        { emoji: '🔋' },
      ),
      w(
        'pt-carregar',
        'carregar',
        'cargar (la batería); llevar',
        'Preciso carregar o celular: estou sem bateria.',
        'Necesito cargar el celular: me quedé sin batería.',
        ['b1', 'technology'],
        { acceptedTranslations: ['cargar', 'llevar'] },
      ),
      w(
        'pt-atualizar',
        'atualizar',
        'actualizar',
        'Você deveria atualizar o aplicativo.',
        'Deberías actualizar la aplicación.',
        ['b1', 'technology'],
      ),
      w(
        'pt-salvar',
        'salvar',
        'guardar (un archivo)',
        'Antes de desligar, é melhor salvar o arquivo.',
        'Antes de apagar, es mejor guardar el archivo.',
        ['b1', 'technology'],
        { acceptedTranslations: ['guardar'] },
      ),
      w(
        'pt-o-link',
        'o link',
        'el enlace',
        'Vou mandar o link da videochamada pelo zap.',
        'Voy a mandar el enlace de la videollamada por WhatsApp.',
        ['b1', 'technology'],
        { acceptedTranslations: ['el link', 'el vínculo'], emoji: '🔗' },
      ),
      w(
        'pt-o-comentario',
        'o comentário',
        'el comentario',
        'A foto teve muitos comentários.',
        'La foto tuvo muchos comentarios.',
        ['b1', 'technology', 'social-media'],
      ),
      w(
        'pt-o-aparelho',
        'o aparelho',
        'el aparato, el dispositivo',
        'Esse aparelho é muito caro.',
        'Ese aparato es muy caro.',
        ['b1', 'technology'],
        { acceptedTranslations: ['el aparato', 'el dispositivo'], emoji: '📱' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'O celular não carrega',
        objective: 'Pedir ayuda técnica por teléfono y hablar de la batería y de los aparatos.',
        intro: {
          explanation:
            'Carregar es «cargar» la batería (o celular não carrega) y también «llevar» algo pesado (carregar uma mala); o carregador es el cargador. O aparelho es cualquier aparato o dispositivo: el celular, la computadora, la tele. Atualizar es «actualizar», sin c antes de la t (como ação, «acción»). Tudo o que es «todo lo que» (en el habla también tudo que). Ojo: desligar es «apagar» un aparato y apagar es «borrar». En el soporte técnico se trata de o senhor / a senhora, con el verbo en tercera persona: a senhora já atualizou?',
          examples: [
            {
              target: 'O meu celular não carrega e a bateria acaba rápido.',
              base: 'Mi celular no carga y la batería se acaba rápido.',
            },
            {
              target: 'Vou te mandar tudo o que você precisa.',
              base: 'Te voy a mandar todo lo que necesitas.',
            },
          ],
        },
        takeaways: [
          'Explicas un problema del celular: não carrega, a bateria acaba rápido.',
          'Entiendes al soporte técnico cuando te habla de a senhora / o senhor.',
        ],
        exercises: [
          ex.translationChoice(
            'carregar',
            'cargar (la batería); llevar',
            ['descargar', 'encender', 'el cargador'],
            ['pt-carregar'],
            { id: 'pt.ex.yevjz4u2rxr3us' },
          ),
          ex.fillBlank(
            'Preciso ___ o celular: estou sem bateria.',
            'Necesito cargar el celular: me quedé sin batería.',
            'carregar',
            ['desligar', 'apagar'],
            ['pt-carregar', 'pt-a-bateria'],
            {
              id: 'pt.ex.g2iv258o1dt3ta',
              explanation:
                'Sin batería, hay que cargar el celular: carregar. Ojo con los falsos amigos: desligar es «apagar» el aparato y apagar es «borrar».',
            },
          ),
          ex.listenChoice(
            'A bateria do meu celular acaba muito rápido.',
            [
              'A bateria do meu computador acaba muito rápido.',
              'O carregador do meu celular quebrou.',
            ],
            ['pt-a-bateria'],
            { id: 'pt.ex.b9exsdbrj9aygd' },
          ),
          ex.translationChoice(
            'o aparelho',
            'el aparato, el dispositivo',
            ['el estacionamiento', 'el espejo', 'la apariencia'],
            ['pt-o-aparelho'],
            { id: 'pt.ex.cmjezzleaqzuzd' },
          ),
          ex.fillBlank(
            'A senhora já ___ o aparelho?',
            '¿Usted ya actualizó el dispositivo?',
            'atualizou',
            ['atualizar', 'atualizei'],
            ['pt-atualizar', 'pt-o-aparelho'],
            {
              id: 'pt.ex.qfj4r7kbfs7oqe',
              explanation:
                'Con a senhora (usted) el verbo va en tercera persona: atualizou. Atualizei es la forma de eu y atualizar es el infinitivo. Fíjate en la ortografía: atualizar, sin c.',
            },
          ),
          question(
            'pt.ex.fvkogc5t9p6i53',
            SUPORTE,
            '¿Qué problema tiene el celular de Teresa?',
            'No carga bien y la batería se acaba muy rápido',
            ['Se le rompió la pantalla', 'No tiene internet', 'Teresa olvidó la contraseña'],
            ['pt-carregar', 'pt-a-bateria'],
            'Teresa dice «O meu celular novo não carrega direito e a bateria acaba muito rápido».',
          ),
          question(
            'pt.ex.hs02sesi4t17pw',
            SUPORTE,
            '¿Cómo va a ayudarla Marcelo?',
            'Le va a mandar un enlace con todo lo que tiene que hacer',
            [
              'Va a ir a su casa mañana',
              'Le va a cambiar el celular por otro',
              'Va a llamarla otra vez el lunes',
            ],
            ['pt-o-link', 'pt-tudo-o-que'],
            'Marcelo dice «Vou mandar um link com tudo o que a senhora precisa fazer». Tudo o que = todo lo que.',
          ),
          question(
            'pt.ex.4r6fq86seh135f',
            SUPORTE,
            '¿Qué debería hacer Teresa antes de actualizar?',
            'Guardar las fotos en la computadora',
            ['Borrar las fotos', 'Comprar un cargador nuevo', 'Apagar el celular'],
            ['pt-salvar', 'pt-atualizar', 'pt-o-aparelho'],
            'Marcelo dice «antes de atualizar, é melhor salvar as fotos no computador». Salvar un archivo o una foto es «guardarlo».',
          ),
          ex.translateWrite(
            'Te voy a mandar todo lo que necesitas.',
            'Vou te mandar tudo o que você precisa.',
            ['pt-tudo-o-que'],
            {
              id: 'pt.ex.jdoyjlhl4kqjuf',
              acceptedAnswers: [
                'Eu vou te mandar tudo o que você precisa.',
                'Vou te mandar tudo que você precisa.',
                'Vou mandar tudo o que você precisa.',
                'Vou te enviar tudo o que você precisa.',
                'Vou te mandar tudo o que precisa.',
                'Vou mandar para você tudo o que você precisa.',
              ],
            },
          ),
          ex.shortAnswer(
            'O seu celular está sem bateria. O que você precisa fazer?',
            '¿Qué tienes que hacer? (Responde que necesitas cargar el celular.)',
            'Preciso carregar o celular.',
            [
              'Preciso carregar o celular',
              'Eu preciso carregar o celular.',
              'Preciso carregar o meu celular.',
              'Tenho que carregar o celular.',
              'Preciso carregar a bateria.',
              'Eu preciso carregar o meu celular.',
            ],
            ['pt-carregar'],
            { id: 'pt.ex.x0mcb1t8ymwhf0' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Um aplicativo que seja simples',
        objective:
          'Describir apps y archivos con los relativos y buscar algo con el subjuntivo (que seja…).',
        intro: {
          explanation:
            'Los relativos: que (personas y cosas: o aplicativo que eu baixei), com quem / para quem con personas (a amiga com quem eu moro), onde con lugares y o que = «lo que». O qual / a qual («el cual / la cual») es más formal y aparece sobre todo después de una preposición: a empresa para a qual eu trabalho. Si buscas algo que no sabes si existe, el verbo de la relativa va en subjuntivo, igual que en español: procuro um aplicativo que seja simples (que sea). Si ya lo tienes, va en indicativo: tenho um aplicativo que é ótimo. Falso amigo: salvar un archivo es «guardarlo» (también significa «rescatar»).',
          examples: [
            {
              target: 'Procuro um aplicativo que seja simples.',
              base: 'Busco una aplicación que sea simple.',
            },
            {
              target: 'Essa é a amiga com quem eu moro.',
              base: 'Esta es la amiga con quien vivo.',
            },
          ],
        },
        takeaways: [
          'Usas que, com quem, onde, o que y a qual para unir ideas.',
          'Buscas algo con que + subjuntivo (que seja) y describes lo que tienes con indicativo (que é).',
        ],
        exercises: [
          ex.translationChoice(
            'salvar',
            'guardar (un archivo)',
            ['saludar', 'borrar', 'enviar'],
            ['pt-salvar'],
            { id: 'pt.ex.se65u1qppg2j3r' },
          ),
          ex.fillBlank(
            'Você precisa ___ o arquivo antes de desligar o computador.',
            'Tienes que guardar el archivo antes de apagar la computadora.',
            'salvar',
            ['apagar', 'ligar'],
            ['pt-salvar', 'pt-o-arquivo'],
            {
              id: 'pt.ex.awy5uvkrteczyu',
              skill: 'vocabulary',
              explanation:
                'Salvar un archivo es «guardarlo». Apagar es «borrar» (lo contrario de lo que quieres) y ligar es «encender» o «llamar».',
            },
          ),
          ex.listenChoice(
            'Procuro um aplicativo que seja simples.',
            ['Tenho um aplicativo que é simples.', 'Procuro um computador que seja simples.'],
            ['pt-o-usuario'],
            { id: 'pt.ex.e13funt5ridre0' },
          ),
          ex.fillBlank(
            'Procuro um aplicativo que ___ simples e barato.',
            'Busco una aplicación que sea simple y barata.',
            'seja',
            ['é', 'ser', 'foi'],
            ['pt-o-usuario'],
            {
              id: 'pt.ex.rwvsha929q30jp',
              explanation:
                'Todavía no conoces esa aplicación (la buscas), así que la relativa va en subjuntivo, como en español: que seja («que sea»). É sería para una app que ya tienes; ser es el infinitivo y foi, el pasado.',
            },
          ),
          ex.orderWords(
            'Tenho um aplicativo que é ótimo para estudar.',
            'Tengo una aplicación que es buenísima para estudiar.',
            ['pt-o-usuario'],
            { id: 'pt.ex.05gkr3bsp3gemz' },
          ),
          ex.fillBlank(
            'Esse aplicativo tem muitos ___ no Brasil.',
            'Esa aplicación tiene muchos usuarios en Brasil.',
            'usuários',
            ['arquivos', 'carregadores'],
            ['pt-o-usuario', 'pt-o-arquivo'],
            {
              id: 'pt.ex.5ufe9i0q0d1rwi',
              skill: 'vocabulary',
              explanation:
                'Os usuários son las personas que usan la aplicación (o usuário, a usuária). Os arquivos son archivos y os carregadores, cargadores.',
            },
          ),
          ex.fillBlank(
            'Essa é a amiga com ___ eu moro.',
            'Esta es la amiga con quien vivo.',
            'quem',
            ['onde', 'o qual'],
            ['pt-o-qual'],
            {
              id: 'pt.ex.f9cgs9vgs4ew82',
              explanation:
                'Después de una preposición y para una persona se usa quem: com quem («con quien»). Onde es para lugares, y o qual no concuerda con amiga (sería com a qual, más formal).',
            },
          ),
          ex.fillBlank(
            'A empresa para ___ eu trabalho é de Curitiba.',
            'La empresa para la cual trabajo es de Curitiba.',
            'a qual',
            ['o qual', 'quem'],
            ['pt-o-qual'],
            {
              id: 'pt.ex.s4ef1m79q0o0zp',
              explanation:
                'A qual concuerda con a empresa (femenino): para a qual = «para la cual». O qual es masculino, y quem se usa sólo para personas.',
            },
          ),
          ex.translateWrite(
            'Busco una aplicación que sea simple.',
            'Procuro um aplicativo que seja simples.',
            ['pt-o-usuario'],
            {
              id: 'pt.ex.r1n4zxm24d0ure',
              acceptedAnswers: [
                'Eu procuro um aplicativo que seja simples.',
                'Estou procurando um aplicativo que seja simples.',
                'Procuro um app que seja simples.',
                'Eu estou procurando um aplicativo que seja simples.',
              ],
            },
          ),
          ex.shortAnswer(
            'Você salvou o arquivo? (computador)',
            '¿Guardaste el archivo? (Responde que sí, que lo guardaste en la computadora.)',
            'Sim, salvei no computador.',
            [
              'Sim, salvei no computador',
              'Salvei no computador.',
              'Sim, eu salvei no computador.',
              'Sim, salvei o arquivo no computador.',
              'Salvei o arquivo no computador.',
              'Sim, eu salvei o arquivo no computador.',
            ],
            ['pt-salvar', 'pt-o-arquivo'],
            { id: 'pt.ex.yqda5o8y5njbh9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Nas redes sociais',
        objective: 'Hablar de lo que publicas y compartes en las redes sociales.',
        intro: {
          explanation:
            'Postar es «publicar» en las redes (postei uma foto). Compartilhar es «compartir», con lh. Curtir es un falso amigo: significa «disfrutar» (curti muito a festa) y también dar «me gusta»; por eso a curtida es el «me gusta». O seguidor y o comentário son como en español. En Brasil se dice nas redes sociais (em + as) y no zap para WhatsApp.',
          examples: [
            {
              target: 'Postei uma foto da praia nas redes sociais.',
              base: 'Publiqué una foto de la playa en las redes sociales.',
            },
            {
              target: 'A foto teve muitas curtidas e muitos comentários.',
              base: 'La foto tuvo muchos «me gusta» y muchos comentarios.',
            },
          ],
        },
        takeaways: [
          'Cuentas qué publicas y compartes: postei, compartilho.',
          'Sabes que curtir es «disfrutar» y dar «me gusta» (a curtida).',
        ],
        exercises: [
          ex.translationChoice(
            'postar',
            'publicar (en redes)',
            ['apostar', 'esperar', 'agarrar'],
            ['pt-postar'],
            { id: 'pt.ex.gq70p0ojn8ezsb' },
          ),
          ex.fillBlank(
            'Ontem eu ___ uma foto da praia.',
            'Ayer publiqué una foto de la playa.',
            'postei',
            ['postar', 'compartilhar'],
            ['pt-postar'],
            {
              id: 'pt.ex.z1gtkwkzutuz94',
              explanation:
                'Ontem pide el pasado (perfeito) de eu: postei, como falei o trabalhei. Postar y compartilhar son infinitivos.',
            },
          ),
          ex.translationChoice(
            'a curtida',
            'el «me gusta»',
            ['la cortina', 'el corte', 'el comentario'],
            ['pt-a-curtida'],
            { id: 'pt.ex.xpc1eyqhswv40s' },
          ),
          ex.listenChoice(
            'A minha foto teve muitas curtidas.',
            ['A minha foto teve muitos comentários.', 'A minha foto não teve curtidas.'],
            ['pt-a-curtida', 'pt-o-comentario'],
            { id: 'pt.ex.0vlwtxaxjvrlye' },
          ),
          question(
            'pt.ex.n2q9biknlwzg0k',
            IRMAOS,
            '¿Qué está haciendo Vítor en el celular?',
            'Está leyendo los comentarios de un video que publicó',
            [
              'Está mirando una película',
              'Está haciendo una videollamada',
              'Está borrando sus fotos',
            ],
            ['pt-postar', 'pt-o-comentario'],
            'Vítor dice «Postei um vídeo ontem e agora estou lendo os comentários».',
          ),
          question(
            'pt.ex.rj9ptmyk1y3nei',
            IRMAOS,
            '¿Qué le critica Luana a Vítor?',
            'Que ni siquiera conoce a sus seguidores',
            [
              'Que publica demasiadas fotos',
              'Que no tiene seguidores',
              'Que nunca le da «me gusta» a sus videos',
            ],
            ['pt-o-seguidor', 'pt-as-redes-sociais', 'pt-a-curtida'],
            'Luana dice «Você nem conhece os seus seguidores». Vítor responde «Tanto faz. Fico feliz com cada curtida».',
          ),
          ex.matchPairs(
            [
              ['as redes sociais', 'las redes sociales'],
              ['o seguidor', 'el seguidor'],
              ['o comentário', 'el comentario'],
              ['compartilhar', 'compartir'],
            ],
            ['pt-as-redes-sociais', 'pt-o-seguidor', 'pt-o-comentario', 'pt-compartilhar'],
            { id: 'pt.ex.zsvz25120m85zi' },
          ),
          question(
            'pt.ex.ccqc8w8vu7tm55',
            IRMAOS,
            '¿Qué van a hacer después de la cena?',
            'Una videollamada con la abuela',
            ['Publicar un video juntos', 'Mirar las redes sociales', 'Llamar a la mamá'],
            ['pt-a-videochamada'],
            'Luana dice «depois do jantar a gente faz uma videochamada com a vovó». Antes, «a mamãe pediu para a gente jantar sem celular».',
          ),
          ex.translateWrite(
            'Publiqué una foto en las redes sociales.',
            'Postei uma foto nas redes sociais.',
            ['pt-postar', 'pt-as-redes-sociais'],
            {
              id: 'pt.ex.x4w9cm9p1ek5nl',
              acceptedAnswers: [
                'Eu postei uma foto nas redes sociais.',
                'Postei uma foto nas redes.',
                'Eu postei uma foto nas redes.',
                'Compartilhei uma foto nas redes sociais.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que você faz nas redes sociais? (fotos)',
            '¿Qué haces en las redes sociales? (Responde que compartes fotos con tus amigos.)',
            'Eu compartilho fotos com os meus amigos.',
            [
              'Compartilho fotos com os meus amigos.',
              'Eu compartilho fotos com meus amigos.',
              'Compartilho fotos com meus amigos.',
              'Eu posto fotos para os meus amigos.',
              'Compartilho fotos com os amigos.',
            ],
            ['pt-compartilhar', 'pt-as-redes-sociais'],
            { id: 'pt.ex.9ttyglq52kva5v' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Para a gente conversar',
        objective:
          'Dar instrucciones para una videollamada con el infinitivo pessoal (é importante vocês…, para a gente…).',
        intro: {
          explanation:
            'El infinitivo pessoal no existe en español: el infinitivo toma la terminación de la persona cuando tiene un sujeto propio. Con vocês o eles se agrega -em: é importante vocês atualizarem o aplicativo (es importante que ustedes actualicen la app), antes de entrarem (antes de que entren). Con eu, você, ele y a gente se queda igual: vou mandar o link para a gente conversar (para que conversemos). El español usa que + subjuntivo; el portugués, este infinitivo. O link es «el enlace» y a videochamada, «la videollamada».',
          examples: [
            {
              target: 'É importante vocês atualizarem o aplicativo.',
              base: 'Es importante que ustedes actualicen la aplicación.',
            },
            {
              target: 'Vou mandar o link para a gente conversar.',
              base: 'Voy a mandar el enlace para que conversemos.',
            },
          ],
        },
        takeaways: [
          'Usas el infinitivo pessoal: é importante vocês atualizarem, antes de entrarem.',
          'Organizas una videollamada: mandas o link y explicas qué hacer.',
        ],
        exercises: [
          ex.translationChoice(
            'a videochamada',
            'la videollamada',
            ['el mensaje de voz', 'la llamada perdida', 'la contraseña'],
            ['pt-a-videochamada'],
            { id: 'pt.ex.pjq1xu1bpqfq95' },
          ),
          ex.translationChoice(
            'o link',
            'el enlace',
            ['el lago', 'la línea', 'el anillo'],
            ['pt-o-link'],
            { id: 'pt.ex.xgbeybdmu3ppqy' },
          ),
          ex.fillBlank(
            'Vou mandar o ___ da videochamada pelo zap.',
            'Voy a mandar el enlace de la videollamada por WhatsApp.',
            'link',
            ['carregador', 'seguidor'],
            ['pt-o-link', 'pt-a-videochamada'],
            {
              id: 'pt.ex.m3xutcoe10hcea',
              skill: 'vocabulary',
              explanation:
                'Para entrar en una videollamada se manda o link («el enlace»). Un carregador (cargador) o un seguidor no se mandan por el zap.',
            },
          ),
          ex.listenChoice(
            'É importante vocês atualizarem o aplicativo.',
            [
              'É importante você atualizar o aplicativo.',
              'É importante vocês baixarem o aplicativo.',
            ],
            ['pt-atualizar'],
            { id: 'pt.ex.j8miahs4solgx8' },
          ),
          ex.fillBlank(
            'É importante vocês ___ o aplicativo antes da reunião.',
            'Es importante que ustedes actualicen la aplicación antes de la reunión.',
            'atualizarem',
            ['atualizou', 'atualizei'],
            ['pt-atualizar'],
            {
              id: 'pt.ex.b4l3etclkdgz7o',
              explanation:
                'Con vocês como sujeto, el infinitivo pessoal agrega -em: atualizarem (el español dice «que actualicen»). Atualizou y atualizei son pasados de você y de eu.',
            },
          ),
          ex.fillBlank(
            'Vou mandar o link para a gente ___.',
            'Voy a mandar el enlace para que conversemos.',
            'conversar',
            ['conversa', 'converso'],
            ['pt-o-link'],
            {
              id: 'pt.ex.qo4jzz59strann',
              explanation:
                'Después de para va el infinitivo; con a gente el infinitivo pessoal no cambia: para a gente conversar («para que conversemos»). Conversa y converso son formas del presente.',
            },
          ),
          question(
            'pt.ex.1vixonxhghgjbe',
            AVISO,
            '¿Qué tienen que hacer los padres antes de la reunión?',
            'Descargar la aplicación EscolaMeet',
            [
              'Ir a la escuela el viernes',
              'Llamar a la profesora Rita',
              'Mandar un mensaje por WhatsApp',
            ],
            ['pt-a-videochamada'],
            'El aviso dice «É importante vocês baixarem o aplicativo EscolaMeet antes da reunião». Baixarem es el infinitivo pessoal de baixar (descargar).',
          ),
          question(
            'pt.ex.3wdei9jbgreg9f',
            AVISO,
            '¿Cómo y cuándo van a recibir el enlace?',
            'Por WhatsApp, a las siete de la noche',
            [
              'Por correo, el jueves',
              'En la escuela, a las siete de la mañana',
              'Por teléfono, el viernes a la tarde',
            ],
            ['pt-o-link'],
            'El aviso dice «a escola vai mandar o link pelo zap, às sete da noite». O zap es WhatsApp en el habla de Brasil.',
          ),
          ex.translateWrite(
            'Es importante que ustedes guarden el archivo.',
            'É importante vocês salvarem o arquivo.',
            ['pt-salvar', 'pt-o-arquivo'],
            {
              id: 'pt.ex.87p750olwvcmi5',
              acceptedAnswers: [
                'É importante que vocês salvem o arquivo.',
                'É importante vocês salvarem os arquivos.',
                'É importante que vocês salvem os arquivos.',
              ],
            },
          ),
          ex.shortAnswer(
            'Por que você mandou o link?',
            '¿Por qué mandaste el enlace? (Responde que es para que ustedes hagan la videollamada; usa «para a gente».)',
            'Para a gente fazer a videochamada.',
            [
              'Para a gente fazer a videochamada',
              'É para a gente fazer a videochamada.',
              'Mandei o link para a gente fazer a videochamada.',
              'Para nós fazermos a videochamada.',
              'Para a gente fazer uma videochamada.',
            ],
            ['pt-o-link', 'pt-a-videochamada'],
            { id: 'pt.ex.vh13xbm44ao9eb' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Recomendo este aplicativo',
        objective:
          'Entender la reseña de una app y recomendar una con relativos, subjuntivo e infinitivo pessoal.',
        intro: {
          explanation:
            'Para recomendar una app, junta lo de la unidad: los relativos (é um aplicativo que tem…, o que eu mais gosto é…), el subjuntivo para lo que buscas (procuro um aparelho que tenha uma bateria boa) y el infinitivo pessoal para los consejos (é importante vocês atualizarem…). Recuerda los falsos amigos: salvar (guardar), carregar (cargar, llevar), curtir (disfrutar, dar «me gusta») y desligar (apagar un aparato).',
          examples: [
            {
              target: 'O que eu mais gosto é que o aplicativo é simples.',
              base: 'Lo que más me gusta es que la aplicación es simple.',
            },
            {
              target: 'Procuro um aparelho que tenha uma bateria boa.',
              base: 'Busco un aparato que tenga una buena batería.',
            },
          ],
        },
        takeaways: [
          'Entiendes una reseña: lo bueno, lo malo y si vale la pena.',
          'Recomiendas una app con relativos, subjuntivo e infinitivo pessoal.',
        ],
        exercises: [
          ex.translationChoice(
            'tudo o que',
            'todo lo que',
            ['todos los días', 'nada más', 'lo de siempre'],
            ['pt-tudo-o-que'],
            { id: 'pt.ex.iump6oumdnwhow' },
          ),
          question(
            'pt.ex.wjwsezj00fazsl',
            RESENHA,
            '¿Qué tiene de bueno la aplicación, según la reseña?',
            'Clases cortas, audios y videollamadas con profesores',
            [
              'Clases largas con un profesor en casa',
              'Juegos para niños',
              'Un chat con otros usuarios',
            ],
            ['pt-a-videochamada'],
            'La reseña dice «Ele tem aulas curtas, áudios e videochamadas com professores, o que ajuda muito». O que = «lo que».',
          ),
          question(
            'pt.ex.z9ujpvlt62amei',
            RESENHA,
            '¿Cuál es el único problema de la aplicación?',
            'Gasta mucha batería: hay que cargar el celular dos veces por día',
            ['Es muy cara', 'No tiene audios', 'No funciona en la computadora'],
            ['pt-a-bateria', 'pt-carregar'],
            'La reseña dice «O único problema é a bateria: o aplicativo gasta muito, e eu preciso carregar o celular duas vezes por dia».',
          ),
          ex.listenChoice(
            'Você pode compartilhar o arquivo comigo?',
            ['Você pode compartilhar o link comigo?', 'Você pode mandar o arquivo para mim?'],
            ['pt-compartilhar', 'pt-o-arquivo'],
            { id: 'pt.ex.th05s39z2cfu2m' },
          ),
          question(
            'pt.ex.e97sj0ijljuu8e',
            RESENHA,
            '¿Qué puedes compartir en las redes sociales?',
            'Tu nota de la semana',
            ['Tus clases con los profesores', 'Tus audios', 'Tu contraseña'],
            ['pt-compartilhar', 'pt-as-redes-sociais', 'pt-a-curtida'],
            'La reseña dice «Você também pode compartilhar a sua nota da semana nas redes sociais e ganhar curtidas dos amigos».',
          ),
          question(
            'pt.ex.shvf8fhax6qcg1',
            AVISO,
            '¿Qué piden hacer antes de entrar en la videollamada?',
            'Cargar bien el celular o la computadora',
            ['Actualizar el celular', 'Apagar la computadora', 'Guardar los archivos'],
            ['pt-carregar', 'pt-a-videochamada'],
            'El aviso dice «Antes de entrarem na videochamada, carreguem bem o celular ou o computador». Entrarem es infinitivo pessoal: «antes de que entren».',
          ),
          ex.fillBlank(
            'O aplicativo ___ eu baixei tem muitos usuários.',
            'La aplicación que descargué tiene muchos usuarios.',
            'que',
            ['quem', 'onde'],
            ['pt-o-usuario'],
            {
              id: 'pt.ex.g1161fsy9scxd8',
              explanation:
                'Para una cosa y sin preposición se usa que: o aplicativo que eu baixei. Quem es para personas y onde, para lugares.',
            },
          ),
          ex.orderWords(
            'Procuro um aparelho que tenha uma bateria boa.',
            'Busco un aparato que tenga una buena batería.',
            ['pt-o-aparelho', 'pt-a-bateria'],
            { id: 'pt.ex.qoz52a80adss69' },
          ),
          ex.translateWrite(
            '¿Puedes compartir el enlace con los usuarios?',
            'Você pode compartilhar o link com os usuários?',
            ['pt-compartilhar', 'pt-o-link', 'pt-o-usuario'],
            {
              id: 'pt.ex.4e00xnq739mwzq',
              acceptedAnswers: [
                'Pode compartilhar o link com os usuários?',
                'Você poderia compartilhar o link com os usuários?',
                'Você pode compartilhar o link com os usuários',
              ],
            },
          ),
          ex.shortAnswer(
            'Que aplicativo você procura? (videochamada)',
            '¿Qué aplicación buscas? (Responde que buscas una aplicación que tenga videollamada; empieza con «Procuro».)',
            'Procuro um aplicativo que tenha videochamada.',
            [
              'Procuro um aplicativo que tenha videochamada',
              'Eu procuro um aplicativo que tenha videochamada.',
              'Procuro um aplicativo que tenha videochamadas.',
              'Procuro um app que tenha videochamada.',
              'Estou procurando um aplicativo que tenha videochamada.',
            ],
            ['pt-a-videochamada'],
            { id: 'pt.ex.7yrp9cfiqbqt2m' },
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
export const PT_B1_U08_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'pt.b1.wt.aplicativo',
    kind: 'guided',
    codes: [],
    lesson: 'pt-b1-u08-l05',
    title: 'Recomienda una app',
    instructions:
      'Recomienda una aplicación que uses (real o inventada): di qué es, qué tiene de bueno y de malo, y por qué tus amigos deberían usarla. Usa relativos (que, o que, onde…) y el infinitivo pessoal (para a gente…, é importante vocês…).',
    prompts: [
      'Qual é o seu aplicativo favorito?',
      'O que ele tem de bom?',
      'Por que vocês deveriam baixar esse aplicativo?',
    ],
    requirements: [
      {
        id: 'relative',
        label: 'Usas un relativo (um aplicativo que…, o que…, onde…)',
        kind: 'pattern',
        patterns: [['aplicativo|app', 'que'], ['o', 'que'], ['onde'], ['qual', '<WORD>']],
      },
      {
        id: 'personal',
        label: 'Usas el infinitivo pessoal (para a gente…, é importante vocês…)',
        kind: 'pattern',
        patterns: [
          ['para', 'a', 'gente'],
          ['para', 'vocês'],
          ['importante', 'vocês'],
          ['de', 'vocês'],
        ],
      },
      {
        id: 'recommend',
        label: 'Recomiendas la app (vale a pena, vocês deveriam…)',
        kind: 'pattern',
        patterns: [['vale', 'a', 'pena'], ['deveria|deveriam']],
      },
      ...common(5),
    ],
    model:
      'O meu aplicativo favorito é o Falô. É um aplicativo que tem aulas curtas, áudios e videochamadas com professores. O que eu mais gosto é que ele é simples. Também dá para compartilhar a nota da semana nas redes sociais. O único problema é a bateria: preciso carregar o celular duas vezes por dia. Vocês deveriam baixar o Falô para a gente estudar juntos. Vale a pena!',
    checklist: [
      'Uno ideas con que, o que y onde (um aplicativo que tem…, o que eu mais gosto…).',
      'Con vocês, el infinitivo lleva -em (é importante vocês atualizarem); con a gente, no cambia (para a gente estudar).',
      'Digo lo bueno, lo malo y por qué vale la pena.',
    ],
  },
  {
    ...base,
    id: 'pt.b1.wt.tecnologia',
    kind: 'free',
    codes: [],
    lesson: 'pt-b1-u08-final',
    block: 2,
    title: 'Escritura libre: la tecnología en tu vida',
    instructions:
      'Escribe sobre la tecnología en tu vida: qué aparatos y aplicaciones usas, cómo hablas con tu familia y tus amigos, qué publicas o compartes en las redes y qué te preocupa. No hay una respuesta correcta: compara tu texto con el modelo y repasa la lista de control.',
    prompts: [
      'Quais aparelhos você tem?',
      'Como você fala com a sua família e os seus amigos?',
      'O que você gosta de postar nas redes sociais?',
    ],
    requirements: [
      {
        id: 'relative',
        label: 'Pista: une ideas con que, onde u o que (o aplicativo que…, o que me preocupa…)',
        kind: 'pattern',
        patterns: [
          ['o', 'que'],
          ['onde'],
          ['aplicativo|aparelho|celular|computador|redes|pessoas', 'que'],
        ],
        optional: true,
      },
      {
        id: 'opinion',
        label:
          'Pista: da tu opinión o di qué te preocupa (acho que…, me preocupa que…, fico feliz que…)',
        kind: 'pattern',
        patterns: [
          ['acho', 'que'],
          ['me', 'preocupa'],
          ['fico', 'feliz'],
        ],
        optional: true,
      },
      { id: 'words', label: 'Pista: unas 90 palabras', kind: 'min_words', min: 90, optional: true },
    ],
    model:
      'A tecnologia é muito importante na minha vida. Todo dia eu falo com a minha família por videochamada, porque os meus pais moram em Córdoba. No trabalho, eu preciso salvar os arquivos no computador e compartilhar os links com a equipe. Gosto de postar fotos das minhas viagens nas redes sociais, mas não compartilho tudo. O que me preocupa é o tempo: acho que fico muito no celular, e quanto mais eu fico no celular, pior eu durmo. Por isso, agora procuro um aplicativo que desligue o celular às dez da noite.',
    checklist: [
      'Uno mis ideas con que, onde y o que.',
      'Uso el subjuntivo después de procuro um aplicativo que… (que desligue, que seja).',
      'Digo qué me preocupa o qué opino (o que me preocupa é…, acho que…).',
    ],
  },
];
