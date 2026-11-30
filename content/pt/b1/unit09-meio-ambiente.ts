import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { dialogue, ex, PT_B1_RATE, question, reading, w } from '../helpers';

/**
 * PT-BR B1 U9 «Medio ambiente y sociedad» (docs/PT_B1.md §3): la voz pasiva con ser + participio, que
 * concuerda con el sujeto (o parque foi criado, as frutas são vendidas); el se pasivo e impersonal (aqui
 * se recicla tudo; vende-se en carteles, se vende en el habla) y la opinión negada con subjuntivo (não
 * acho que seja, duvido que, não acredito que) frente a acho que + indicativo (acho que é).
 * Falsos amigos: o lixo (basura ≠ lujo = o luxo); jogar fora (tirar, no «jugar afuera»); a poluição
 * (contaminación; contaminar en portugués es sobre todo «infectar»); as mudanças (cambios, no mudanzas).
 * Variante: portugués de Brasil (a coleta seletiva, a prefeitura, o mutirão, a sacola, a gente).
 * Cultura: la recolección selectiva de Curitiba, un mutirão de limpieza en una playa de Florianópolis,
 * vecinos de Belém y un río contaminado, una feria sin plástico en São Paulo.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const RADIO = dialogue(
  'pt.stim.b1-u9-radio',
  'Un programa de radio de Curitiba: Sônia entrevista a Guilherme, que trabaja en la recolección selectiva.',
  [
    [
      'Sônia',
      'Bom dia! Hoje a gente vai falar de reciclagem aqui em Curitiba. Guilherme, como funciona?',
    ],
    [
      'Guilherme',
      'Bom dia, Sônia. Aqui o lixo é separado em casa: o plástico, o papel e o vidro vão para a reciclagem.',
    ],
    ['Sônia', 'E quando passa a coleta seletiva?'],
    ['Guilherme', 'Ela passa duas vezes por semana em cada bairro.'],
    ['Sônia', 'Mas muita gente ainda joga tudo fora junto, não é?'],
    [
      'Guilherme',
      'É verdade. Mas não acho que seja falta de interesse: muitas pessoas não sabem como separar.',
    ],
    ['Sônia', 'E o que se faz com o plástico?'],
    [
      'Guilherme',
      'O plástico é vendido para empresas que fazem coisas novas, como cadeiras e sacolas.',
    ],
  ],
  PT_B1_RATE,
);

const FEIRA = reading(
  'pt.stim.b1-u9-feira',
  'post',
  'Una nota sobre una feria de São Paulo que dejó de usar plástico.',
  [
    'Na Vila Madalena, em São Paulo, uma feira de rua não usa mais sacolas de plástico.',
    'A ideia foi criada por um grupo de vendedores em 2024.',
    'Hoje, as frutas e as verduras são vendidas sem sacola: cada cliente traz a sua.',
    'Quem esquece pode comprar uma sacola de pano por cinco reais.',
    'Antes, a feira jogava fora duas mil sacolas por semana.',
    'Nem todo mundo gostou no começo, mas agora os clientes acham normal.',
    'E as frutas que não são vendidas vão para uma cozinha do bairro.',
  ],
  { title: 'Uma feira sem plástico' },
);

const RIO = dialogue(
  'pt.stim.b1-u9-rio',
  'Dos vecinos de Belém, Jorge y doña Cida, hablan del río de su barrio.',
  [
    ['Jorge', 'Dona Cida, a senhora viu o rio hoje? A água está preta e com um cheiro horrível.'],
    ['Cida', 'Vi, sim. Acho que a fábrica do bairro está jogando lixo no rio.'],
    ['Jorge', 'Duvido que seja a fábrica. Ela foi fechada no ano passado.'],
    ['Cida', 'Então é o esgoto das casas novas. Essa poluição é um absurdo!'],
    ['Jorge', 'A gente precisa falar com a prefeitura. Não acho que eles saibam do problema.'],
    ['Cida', 'Concordo. Vamos fazer uma reunião da comunidade no sábado?'],
    ['Jorge', 'Boa ideia. Eu escrevo a reclamação e a senhora chama os vizinhos.'],
  ],
  PT_B1_RATE,
);

const MUTIRAO = reading(
  'pt.stim.b1-u9-mutirao',
  'notice',
  'Un cartel invita a limpiar una playa de Florianópolis.',
  [
    'Precisamos de voluntários para limpar a praia da Joaquina no sábado, às oito da manhã.',
    'No ano passado, foram tirados mais de 300 quilos de lixo da areia, a maior parte de plástico.',
    'Traga uma garrafa de água, boné e protetor solar.',
    'As luvas e os sacos são dados pela organização.',
    'Depois do mutirão, tem açaí para todo mundo!',
    'Participe: a natureza agradece.',
  ],
  { title: 'Mutirão na praia da Joaquina' },
);

export const PT_B1_U09: PtUnitDef = {
  names: [
    'Sônia',
    'Guilherme',
    'Jorge',
    'Cida',
    'Joaquina',
    'Vila Madalena',
    'Curitiba',
    'Belém',
    'Florianópolis',
    'São Paulo',
  ],
  support: [
    // Voz pasiva: participios
    'separado',
    'vendido',
    'criado',
    'fechado',
    'tirado',
    'dado',
    'poluído',
    // Se pasivo e impersonal
    'recicla',
    'reciclar',
    // Subjuntivo
    'saibam',
    'resolva',
    // Otras formas verbales
    'separar',
    'separo',
    'jogava',
    'poluem',
    'proteger',
    'limpar',
    'traga',
    'participe',
    'agradece',
    // Léxico
    'papel',
    'vidro',
    'interesse',
    'grupo',
    'vendedores',
    'verduras',
    'pano',
    'mil',
    'normal',
    'fábrica',
    'cheiro',
    'esgoto',
    'absurdo',
    'prefeitura',
    'quilos',
    'areia',
    'boné',
    'protetor',
    'solar',
    'luvas',
    'sacos',
    'organização',
    'mutirão',
    'ar',
    'limpo',
    'sacola',
    'comprar',
    'usa',
    'gostou',
    'criar',
    'polui',
    'fácil',
    'jogando',
    'precisamos',
    'cuidam',
    'jogue',
  ],
  unit: {
    position: 9,
    title: 'Medio ambiente y sociedad',
    titleEn: 'Meio ambiente e sociedade',
    description:
      'Hablar del medio ambiente y de los problemas del barrio, explicar qué se hace con la voz pasiva (foi criado, são vendidas) y el se impersonal (aqui se recicla), y dar una opinión matizada con não acho que y duvido que + subjuntivo.',
    emoji: '♻️',
    objective:
      'Puedes hablar de problemas del medio ambiente y de la comunidad, explicar qué se hace para resolverlos y dar una opinión matizada.',
    grammar: {
      title: 'Voz pasiva · se pasivo e impersonal · não acho que + subjuntivo',
      explanation:
        'La voz pasiva se forma como en español, con ser + participio, y el participio concuerda con el sujeto: o parque foi criado, as frutas são vendidas, os sacos são dados pela organização (por + a = pela). En el habla es más frecuente el se: aqui se recicla tudo («aquí se recicla todo»). En carteles y textos escritos el se va después del verbo con guion (vende-se, aluga-se); en el habla de Brasil va antes (aqui se vende). Para opinar, acho que va con indicativo (acho que é), pero la opinión negada y la duda llevan subjuntivo, igual que en español: não acho que seja («no creo que sea»), duvido que eles saibam («dudo que sepan»), não acredito que esteja limpo. Ojo: el portugués usa achar para opinar donde el español dice «creer».',
      examples: [
        {
          target: 'O parque foi criado para proteger a floresta.',
          base: 'El parque fue creado para proteger el bosque.',
        },
        { target: 'Aqui se recicla tudo.', base: 'Aquí se recicla todo.' },
        {
          target: 'Não acho que o rio esteja limpo.',
          base: 'No creo que el río esté limpio.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U9), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) «Aqui se recicla tudo» frente a «Aqui recicla-se tudo»: en las respuestas se aceptan ambas, ¿es correcto marcar como preferida la del habla?; (2) «a coleta seletiva passa duas vezes por semana» (¿«o caminhão da coleta seletiva passa»?); (3) «muita gente ainda joga tudo fora junto»; (4) «O plástico é vendido para empresas que fazem coisas novas» (¿«é vendido a empresas»?); (5) «Quem esquece pode comprar uma sacola de pano» en una nota de prensa; (6) «a fábrica do bairro está jogando lixo no rio» (¿«despejando»?); (7) «Não acho que eles saibam do problema» con eles = a prefeitura (¿«que a prefeitura saiba»?); (8) «foram tirados mais de 300 quilos de lixo da areia» (¿«retirados» o «recolhidos» suena más natural en un cartel?); (9) «Os sacos são dados pela organização» (¿«A organização fornece as luvas e os sacos»?); (10) «Por causa das mudanças climáticas, faz cada vez mais calor no verão»; (11) «Tomar banho de uma hora é desperdiçar água»; (12) traducción de a floresta como «el bosque, la selva» y de a coleta seletiva como «la recolección selectiva».',
    },
    words: [
      w(
        'pt-o-lixo',
        'o lixo',
        'la basura',
        'O lixo é separado em casa.',
        'La basura se separa en casa.',
        ['b1', 'environment'],
        { emoji: '🗑️' },
      ),
      w(
        'pt-jogar-fora',
        'jogar fora',
        'tirar (a la basura)',
        'Não jogue fora as garrafas de plástico.',
        'No tires las botellas de plástico.',
        ['b1', 'environment'],
        { acceptedTranslations: ['tirar', 'botar'] },
      ),
      w(
        'pt-a-reciclagem',
        'a reciclagem',
        'el reciclaje',
        'O papel e o vidro vão para a reciclagem.',
        'El papel y el vidrio van al reciclaje.',
        ['b1', 'environment'],
        { emoji: '♻️' },
      ),
      w(
        'pt-a-coleta-seletiva',
        'a coleta seletiva',
        'la recolección selectiva',
        'A coleta seletiva passa duas vezes por semana.',
        'La recolección selectiva pasa dos veces por semana.',
        ['b1', 'environment'],
        { acceptedTranslations: ['la separación de residuos', 'la recolección de reciclables'] },
      ),
      w(
        'pt-o-plastico',
        'o plástico',
        'el plástico',
        'O plástico é vendido para empresas.',
        'El plástico se vende a empresas.',
        ['b1', 'environment'],
      ),
      w(
        'pt-o-meio-ambiente',
        'o meio ambiente',
        'el medio ambiente',
        'O meio ambiente é importante para todo mundo.',
        'El medio ambiente es importante para todos.',
        ['b1', 'environment'],
        { emoji: '🌍' },
      ),
      w(
        'pt-a-natureza',
        'a natureza',
        'la naturaleza',
        'Eu gosto de passar o fim de semana na natureza.',
        'Me gusta pasar el fin de semana en la naturaleza.',
        ['b1', 'environment'],
        { emoji: '🌿' },
      ),
      w(
        'pt-a-floresta',
        'a floresta',
        'el bosque, la selva',
        'O parque foi criado para proteger a floresta.',
        'El parque fue creado para proteger el bosque.',
        ['b1', 'environment'],
        { acceptedTranslations: ['el bosque', 'la selva'], emoji: '🌳' },
      ),
      w(
        'pt-a-energia',
        'a energia',
        'la energía',
        'É importante desligar o computador para economizar energia.',
        'Es importante apagar la computadora para ahorrar energía.',
        ['b1', 'environment'],
        { emoji: '⚡' },
      ),
      w(
        'pt-a-poluicao',
        'a poluição',
        'la contaminación',
        'A poluição do ar é um problema na cidade.',
        'La contaminación del aire es un problema en la ciudad.',
        ['b1', 'environment'],
        { acceptedTranslations: ['la polución'] },
      ),
      w(
        'pt-poluir',
        'poluir',
        'contaminar',
        'Os carros poluem muito o ar da cidade.',
        'Los autos contaminan mucho el aire de la ciudad.',
        ['b1', 'environment'],
      ),
      w(
        'pt-desperdicar',
        'desperdiçar',
        'desperdiciar',
        'A gente não deve desperdiçar água.',
        'No debemos desperdiciar agua.',
        ['b1', 'environment'],
      ),
      w(
        'pt-as-mudancas-climaticas',
        'as mudanças climáticas',
        'el cambio climático',
        'Por causa das mudanças climáticas, faz cada vez mais calor no verão.',
        'Por el cambio climático, hace cada vez más calor en verano.',
        ['b1', 'environment'],
        { acceptedTranslations: ['los cambios climáticos'] },
      ),
      w(
        'pt-a-comunidade',
        'a comunidade',
        'la comunidad',
        'A comunidade fez uma reunião sobre o rio.',
        'La comunidad hizo una reunión sobre el río.',
        ['b1', 'society'],
      ),
      w(
        'pt-nao-acho-que',
        'não acho que',
        'no creo que',
        'Não acho que seja fácil limpar o rio.',
        'No creo que sea fácil limpiar el río.',
        ['b1', 'opinion', 'subjunctive'],
        { acceptedTranslations: ['no pienso que'] },
      ),
      w(
        'pt-duvido-que',
        'duvido que',
        'dudo que',
        'Duvido que eles saibam do problema.',
        'Dudo que sepan del problema.',
        ['b1', 'opinion', 'subjunctive'],
      ),
      w(
        'pt-o-voluntario',
        'o voluntário',
        'el voluntario',
        'Precisamos de voluntários para limpar a praia.',
        'Necesitamos voluntarios para limpiar la playa.',
        ['b1', 'society'],
        { acceptedTexts: ['a voluntária'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Aqui se recicla tudo',
        objective:
          'Hablar de la basura y del reciclaje, y explicar qué se hace con el se impersonal.',
        intro: {
          explanation:
            'Falso amigo: o lixo es «la basura» (el lujo es o luxo). Jogar fora es «tirar» algo a la basura: jogar solo es «jugar» o «lanzar». A coleta seletiva es la recolección de lo que se recicla. Para decir qué se hace en general, el portugués de Brasil usa se antes del verbo: aqui se recicla tudo («aquí se recicla todo»). En carteles verás el se después, con guion: vende-se, aluga-se.',
          examples: [
            { target: 'Aqui se recicla tudo.', base: 'Aquí se recicla todo.' },
            {
              target: 'O plástico vai para a reciclagem.',
              base: 'El plástico va al reciclaje.',
            },
          ],
        },
        takeaways: [
          'Sabes que o lixo es «la basura» y jogar fora es «tirar».',
          'Explicas qué se hace con el se impersonal: aqui se recicla tudo.',
        ],
        exercises: [
          ex.translationChoice(
            'o lixo',
            'la basura',
            ['el lujo', 'la limpieza', 'el ruido'],
            ['pt-o-lixo'],
            { id: 'pt.ex.y9xv4b937fda9a' },
          ),
          ex.translationChoice(
            'jogar fora',
            'tirar (a la basura)',
            ['jugar afuera', 'salir a jugar', 'echar de menos'],
            ['pt-jogar-fora'],
            { id: 'pt.ex.6a32w07s260ls6' },
          ),
          ex.fillBlank(
            'Essa camiseta está muito velha: vou ___.',
            'Esta camiseta está muy vieja: la voy a tirar.',
            'jogar fora',
            ['jogar futebol', 'comprar'],
            ['pt-jogar-fora'],
            {
              id: 'pt.ex.8x3vcv7cps9ycr',
              skill: 'vocabulary',
              explanation:
                'Jogar fora es «tirar» algo que ya no sirve. Jogar futebol es «jugar al fútbol» (jogar solo no es «tirar») y comprar una camiseta vieja no tiene sentido.',
            },
          ),
          ex.listenChoice(
            'Em Curitiba, o plástico vai para a reciclagem.',
            [
              'Em Curitiba, o papel vai para a reciclagem.',
              'Em Curitiba, o plástico vai para o lixo.',
            ],
            ['pt-o-plastico', 'pt-a-reciclagem'],
            { id: 'pt.ex.qxpru34onkaq61' },
          ),
          ex.fillBlank(
            'Aqui ___ tudo: o papel, o vidro e o plástico.',
            'Aquí se recicla todo: el papel, el vidrio y el plástico.',
            'se recicla',
            ['se reciclar', 'é reciclar'],
            ['pt-a-reciclagem', 'pt-o-plastico'],
            {
              id: 'pt.ex.o5tbigp05z36uy',
              explanation:
                'Para decir qué se hace en general se usa se + verbo conjugado: se recicla («se recicla»). Con el infinitivo (se reciclar, é reciclar) la oración no tiene verbo conjugado.',
            },
          ),
          question(
            'pt.ex.ykdgaqvenw3qpo',
            RADIO,
            '¿Cada cuánto pasa la recolección selectiva por cada barrio?',
            'Dos veces por semana',
            ['Todos los días', 'Una vez por mes', 'Sólo los sábados'],
            ['pt-a-coleta-seletiva'],
            'Guilherme dice «Ela passa duas vezes por semana em cada bairro». Ela es a coleta seletiva.',
          ),
          question(
            'pt.ex.o0i5f1xeppcv6t',
            RADIO,
            '¿Por qué mucha gente tira todo junto, según Guilherme?',
            'Porque muchas personas no saben cómo separar la basura',
            [
              'Porque no le interesa el medio ambiente',
              'Porque la recolección no pasa por su barrio',
              'Porque separar la basura es caro',
            ],
            ['pt-o-lixo', 'pt-jogar-fora'],
            'Guilherme dice «não acho que seja falta de interesse: muitas pessoas não sabem como separar». Não acho que va con subjuntivo: seja.',
          ),
          question(
            'pt.ex.ibe0i6i76liw4z',
            RADIO,
            '¿Qué se hace con el plástico?',
            'Se vende a empresas que hacen cosas nuevas',
            ['Se tira al río', 'Se quema en el barrio', 'Se manda a otra ciudad'],
            ['pt-o-plastico', 'pt-a-reciclagem'],
            'Guilherme dice «O plástico é vendido para empresas que fazem coisas novas, como cadeiras e sacolas». É vendido es la voz pasiva: «es vendido, se vende».',
          ),
          ex.translateWrite(
            'Aquí se recicla todo el plástico.',
            'Aqui se recicla todo o plástico.',
            ['pt-o-plastico', 'pt-a-reciclagem'],
            {
              id: 'pt.ex.4697lw34vyq4nt',
              acceptedAnswers: [
                'Aqui recicla-se todo o plástico.',
                'Aqui se recicla o plástico todo.',
                'Aqui a gente recicla todo o plástico.',
                'Aqui se recicla todo plástico.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que você faz com as garrafas de plástico? (reciclagem)',
            '¿Qué haces con las botellas de plástico? (Responde que las separas para el reciclaje.)',
            'Eu separo as garrafas para a reciclagem.',
            [
              'Eu separo as garrafas para a reciclagem',
              'Separo as garrafas para a reciclagem.',
              'Eu separo para a reciclagem.',
              'Separo para a reciclagem.',
              'Eu separo as garrafas de plástico para a reciclagem.',
              'Separo as garrafas de plástico para a reciclagem.',
            ],
            ['pt-o-plastico', 'pt-a-reciclagem'],
            { id: 'pt.ex.7o5ctmswakrwjy' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'O parque foi criado em 1990',
        objective: 'Contar qué se hizo o qué se hace con la voz pasiva (foi criado, são vendidas).',
        intro: {
          explanation:
            'La voz pasiva se forma como en español: ser + participio. El participio concuerda con el sujeto en género y número: o parque foi criado, a ideia foi criada, as frutas são vendidas. Quien hace la acción va con por, que se contrae con el artículo: pelo, pela (os sacos são dados pela organização). O meio ambiente es «el medio ambiente» y a floresta puede ser «el bosque» o «la selva» (a floresta amazônica).',
          examples: [
            {
              target: 'O parque foi criado para proteger a floresta.',
              base: 'El parque fue creado para proteger el bosque.',
            },
            {
              target: 'As frutas são vendidas sem sacola.',
              base: 'Las frutas se venden sin bolsa.',
            },
          ],
        },
        takeaways: [
          'Formas la voz pasiva con ser + participio que concuerda: foi criado, são vendidas.',
          'Hablas de la naturaleza, el bosque y la energía.',
        ],
        exercises: [
          ex.translationChoice(
            'o meio ambiente',
            'el medio ambiente',
            ['el mediodía', 'el clima', 'el aire libre'],
            ['pt-o-meio-ambiente'],
            { id: 'pt.ex.kmi1pp1dm6k73v' },
          ),
          ex.translationChoice(
            'a floresta',
            'el bosque, la selva',
            ['la flor', 'la fiesta', 'la huerta'],
            ['pt-a-floresta'],
            { id: 'pt.ex.dqsk7bqh0gcysx' },
          ),
          ex.listenChoice(
            'O meio ambiente é importante para todo mundo.',
            [
              'O meio ambiente é importante para as crianças.',
              'A natureza é importante para todo mundo.',
            ],
            ['pt-o-meio-ambiente', 'pt-a-natureza'],
            { id: 'pt.ex.8ivz9j1t891vf7' },
          ),
          ex.fillBlank(
            'O parque foi ___ para proteger a natureza.',
            'El parque fue creado para proteger la naturaleza.',
            'criado',
            ['criada', 'criar'],
            ['pt-a-natureza'],
            {
              id: 'pt.ex.hvhpn74kbgiick',
              explanation:
                'En la voz pasiva el participio concuerda con el sujeto: o parque (masculino) foi criado. Criada sería para un sujeto femenino (a ideia foi criada) y criar es el infinitivo.',
            },
          ),
          ex.fillBlank(
            'As frutas ___ vendidas sem sacola.',
            'Las frutas se venden sin bolsa.',
            'são',
            ['é', 'está'],
            ['pt-o-plastico'],
            {
              id: 'pt.ex.ko1g80kpi588s2',
              explanation:
                'La pasiva se hace con ser, y as frutas es plural: são vendidas. É es singular y la pasiva no se forma con estar.',
            },
          ),
          question(
            'pt.ex.bdsyt6pzsashgj',
            FEIRA,
            '¿Quién tuvo la idea de la feria sin plástico?',
            'Un grupo de vendedores, en 2024',
            ['La alcaldía de São Paulo', 'Los clientes de la feria', 'Una empresa de reciclaje'],
            ['pt-o-plastico'],
            'La nota dice «A ideia foi criada por um grupo de vendedores em 2024». Foi criada: voz pasiva, con el participio en femenino porque concuerda con a ideia.',
          ),
          question(
            'pt.ex.hfgopuvdiipa6w',
            FEIRA,
            '¿Cómo se venden ahora las frutas y las verduras?',
            'Sin bolsa: cada cliente trae la suya',
            ['En bolsas de plástico gratis', 'Sólo por internet', 'En cajas de papel de la feria'],
            ['pt-o-plastico'],
            'La nota dice «as frutas e as verduras são vendidas sem sacola: cada cliente traz a sua». A sacola es «la bolsa».',
          ),
          ex.fillBlank(
            'É importante desligar o computador para economizar ___.',
            'Es importante apagar la computadora para ahorrar energía.',
            'energia',
            ['natureza', 'floresta'],
            ['pt-a-energia'],
            {
              id: 'pt.ex.gttuwxzyydtdbl',
              skill: 'vocabulary',
              explanation:
                'Al apagar (desligar) un aparato se ahorra energía: economizar energia. No se «ahorra» la naturaleza ni el bosque.',
            },
          ),
          ex.translateWrite(
            'El parque fue creado en 1990.',
            'O parque foi criado em 1990.',
            ['pt-a-natureza'],
            {
              id: 'pt.ex.xqv064g36emri0',
              acceptedAnswers: [
                'O parque foi criado em 1990',
                'O parque foi criado no ano de 1990.',
              ],
            },
          ),
          ex.shortAnswer(
            'Por que o parque foi criado? (a floresta)',
            '¿Por qué fue creado el parque? (Responde que fue creado para proteger el bosque.)',
            'O parque foi criado para proteger a floresta.',
            [
              'O parque foi criado para proteger a floresta',
              'Foi criado para proteger a floresta.',
              'Para proteger a floresta.',
              'Ele foi criado para proteger a floresta.',
            ],
            ['pt-a-floresta'],
            { id: 'pt.ex.w5ilb646me7362' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Poluição e desperdício',
        objective: 'Hablar de la contaminación, del desperdicio y del cambio climático.',
        intro: {
          explanation:
            'A poluição es «la contaminación» y poluir, «contaminar» (os carros poluem o ar). En portugués, contaminar se usa sobre todo para una infección o un alimento, así que para el aire o el agua di poluir. Desperdiçar es «desperdiciar», con ç. As mudanças climáticas es «el cambio climático»: mudança es «cambio» (falso amigo de «mudanza»; mudar de casa es «mudarse»).',
          examples: [
            {
              target: 'Os carros poluem muito o ar da cidade.',
              base: 'Los autos contaminan mucho el aire de la ciudad.',
            },
            {
              target: 'A gente não deve desperdiçar água.',
              base: 'No debemos desperdiciar agua.',
            },
          ],
        },
        takeaways: [
          'Dices poluir y a poluição para el aire y el agua.',
          'Hablas del desperdicio y de as mudanças climáticas.',
        ],
        exercises: [
          ex.translationChoice(
            'a poluição',
            'la contaminación',
            ['la población', 'la política', 'la solución'],
            ['pt-a-poluicao'],
            { id: 'pt.ex.7x2hrucxyopp81' },
          ),
          ex.fillBlank(
            'Os carros ___ muito o ar da cidade.',
            'Los autos contaminan mucho el aire de la ciudad.',
            'poluem',
            ['poluir', 'poluição'],
            ['pt-poluir'],
            {
              id: 'pt.ex.5ea8k8oi43p7iy',
              explanation:
                'Os carros (ellos) pide el verbo conjugado en plural: poluem. Poluir es el infinitivo y poluição es el sustantivo («la contaminación»).',
            },
          ),
          ex.translationChoice(
            'desperdiçar',
            'desperdiciar',
            ['despertar', 'despedir', 'desordenar'],
            ['pt-desperdicar'],
            { id: 'pt.ex.d0dc179d8puh45' },
          ),
          ex.listenChoice(
            'A gente não deve desperdiçar água.',
            ['A gente não deve desperdiçar energia.', 'A gente não deve poluir a água.'],
            ['pt-desperdicar'],
            { id: 'pt.ex.bvwnwq32s6gkbp' },
          ),
          ex.fillBlank(
            'Tomar banho de uma hora é ___ água.',
            'Bañarse una hora es desperdiciar agua.',
            'desperdiçar',
            ['economizar', 'reciclar'],
            ['pt-desperdicar'],
            {
              id: 'pt.ex.enzqm9k1namfci',
              skill: 'vocabulary',
              explanation:
                'Un baño de una hora gasta mucha agua: es desperdiçar («desperdiciar»). Economizar es lo contrario («ahorrar») y el agua no se recicla en la ducha.',
            },
          ),
          ex.translationChoice(
            'as mudanças climáticas',
            'el cambio climático',
            ['las mudanzas de casa', 'el pronóstico del tiempo', 'las estaciones del año'],
            ['pt-as-mudancas-climaticas'],
            { id: 'pt.ex.5wd50hlzvc1faa' },
          ),
          ex.fillBlank(
            'Por causa das ___, faz cada vez mais calor no verão.',
            'Por el cambio climático, hace cada vez más calor en verano.',
            'mudanças climáticas',
            ['mudanças de casa', 'florestas'],
            ['pt-as-mudancas-climaticas', 'pt-a-floresta'],
            {
              id: 'pt.ex.gxx2fnrlz6su7f',
              skill: 'vocabulary',
              explanation:
                'El calor que aumenta cada año es efecto de as mudanças climáticas. As mudanças de casa son «mudanzas» y as florestas no causan calor (al contrario).',
            },
          ),
          question(
            'pt.ex.jnurrv33jrnlgt',
            FEIRA,
            '¿Cuántas bolsas tiraba la feria antes?',
            'Dos mil por semana',
            ['Doscientas por día', 'Cinco mil por mes', 'Ninguna'],
            ['pt-jogar-fora', 'pt-desperdicar'],
            'La nota dice «Antes, a feira jogava fora duas mil sacolas por semana». Jogava fora: «tiraba» (imperfeito de jogar fora).',
          ),
          ex.translateWrite(
            'No debemos desperdiciar agua.',
            'A gente não deve desperdiçar água.',
            ['pt-desperdicar'],
            {
              id: 'pt.ex.p04t22p48cig4i',
              acceptedAnswers: [
                'Nós não devemos desperdiçar água.',
                'Não devemos desperdiçar água.',
                'A gente não deve desperdiçar a água.',
                'Não devemos desperdiçar a água.',
                'A gente não pode desperdiçar água.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que polui o ar da sua cidade? (os carros)',
            '¿Qué contamina el aire de tu ciudad? (Responde que los autos contaminan el aire.)',
            'Os carros poluem o ar.',
            [
              'Os carros poluem o ar',
              'Os carros poluem o ar da cidade.',
              'Os carros poluem o ar da minha cidade.',
              'São os carros.',
              'Os carros.',
              'Os carros poluem.',
            ],
            ['pt-poluir'],
            { id: 'pt.ex.n3r8jev3ykb3ww' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Não acho que seja fácil',
        objective:
          'Dar una opinión matizada sobre un problema del barrio con não acho que y duvido que.',
        intro: {
          explanation:
            'Para opinar, el portugués usa achar donde el español dice «creer» o «pensar». Acho que va con indicativo: acho que o rio está poluído. La opinión negada y la duda van con subjuntivo, igual que en español: não acho que seja fácil («no creo que sea fácil»), duvido que eles saibam («dudo que sepan»), não acredito que o rio esteja limpo. Formas frecuentes: seja (ser), esteja (estar), tenha (ter), saiba (saber), resolva (resolver). A comunidade es la gente del barrio que se organiza.',
          examples: [
            {
              target: 'Não acho que seja fácil limpar o rio.',
              base: 'No creo que sea fácil limpiar el río.',
            },
            {
              target: 'Duvido que eles saibam do problema.',
              base: 'Dudo que sepan del problema.',
            },
          ],
        },
        takeaways: [
          'Opinas con acho que + indicativo y niegas o dudas con não acho que / duvido que + subjuntivo.',
          'Hablas de un problema de la comunidad y propones qué hacer.',
        ],
        exercises: [
          ex.translationChoice(
            'duvido que',
            'dudo que',
            ['dudé que', 'debo que', 'opino que'],
            ['pt-duvido-que'],
            { id: 'pt.ex.491qz0k1dluow9' },
          ),
          ex.fillBlank(
            'Acho que o rio ___ poluído.',
            'Creo que el río está contaminado.',
            'está',
            ['esteja', 'estar'],
            ['pt-a-poluicao'],
            {
              id: 'pt.ex.1asxvacygkr8e5',
              explanation:
                'Acho que (afirmativo) va con indicativo: está. Esteja es subjuntivo, para não acho que o duvido que; estar es el infinitivo.',
            },
          ),
          ex.fillBlank(
            'Não acho que o rio ___ limpo.',
            'No creo que el río esté limpio.',
            'esteja',
            ['está', 'estar'],
            ['pt-nao-acho-que'],
            {
              id: 'pt.ex.6wtce39vm9cg6q',
              explanation:
                'Não acho que lleva subjuntivo, como «no creo que esté» en español: esteja. Está es indicativo (sería acho que o rio está limpo) y estar, el infinitivo.',
            },
          ),
          ex.listenChoice(
            'Não acho que seja fácil limpar o rio.',
            ['Acho que é fácil limpar o rio.', 'Não acho que seja fácil limpar a praia.'],
            ['pt-nao-acho-que'],
            { id: 'pt.ex.oxahimel2ehhp6' },
          ),
          ex.translationChoice(
            'a comunidade',
            'la comunidad',
            ['la comodidad', 'la comunicación', 'la unidad'],
            ['pt-a-comunidade'],
            { id: 'pt.ex.2pi8ty6k25u74g' },
          ),
          question(
            'pt.ex.1xrn65b1mclp4u',
            RIO,
            '¿Por qué Jorge duda de que el problema sea la fábrica?',
            'Porque la fábrica cerró el año pasado',
            [
              'Porque la fábrica está lejos del río',
              'Porque la fábrica recicla todo',
              'Porque él trabaja en la fábrica',
            ],
            ['pt-duvido-que'],
            'Jorge dice «Duvido que seja a fábrica. Ela foi fechada no ano passado». Foi fechada: voz pasiva («fue cerrada»).',
          ),
          question(
            'pt.ex.7f9x4z5f3maci7',
            RIO,
            '¿Qué cree Cida que contamina el río al final?',
            'Las aguas residuales de las casas nuevas',
            ['La basura de la feria', 'Los autos del barrio', 'La fábrica que abrió este año'],
            ['pt-a-poluicao', 'pt-poluir'],
            'Cida dice «Então é o esgoto das casas novas. Essa poluição é um absurdo!». O esgoto son las aguas residuales.',
          ),
          question(
            'pt.ex.6v2bmsmqoj7ocg',
            RIO,
            '¿Qué deciden hacer los vecinos?',
            'Una reunión de la comunidad el sábado y un reclamo a la alcaldía',
            [
              'Limpiar el río ellos solos el domingo',
              'Llamar a un periodista',
              'Mudarse a otro barrio',
            ],
            ['pt-a-comunidade', 'pt-nao-acho-que'],
            'Cida propone «Vamos fazer uma reunião da comunidade no sábado?» y Jorge dice «Eu escrevo a reclamação». Antes dijo «A gente precisa falar com a prefeitura».',
          ),
          ex.translateWrite(
            'No creo que sea fácil.',
            'Não acho que seja fácil.',
            ['pt-nao-acho-que'],
            {
              id: 'pt.ex.7fvn72p1m4fmov',
              acceptedAnswers: [
                'Eu não acho que seja fácil.',
                'Não acredito que seja fácil.',
                'Eu não acredito que seja fácil.',
                'Não acho que seja fácil',
              ],
            },
          ),
          ex.shortAnswer(
            'A prefeitura vai resolver o problema do rio? (duvido)',
            '¿La alcaldía va a resolver el problema del río? (Responde que dudas que la alcaldía resuelva el problema.)',
            'Duvido que a prefeitura resolva o problema.',
            [
              'Duvido que a prefeitura resolva o problema',
              'Eu duvido que a prefeitura resolva o problema.',
              'Duvido que ela resolva o problema.',
              'Duvido que a prefeitura resolva o problema do rio.',
              'Eu duvido que a prefeitura resolva o problema do rio.',
            ],
            ['pt-duvido-que'],
            { id: 'pt.ex.gr1clqqmlr78mi' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Mutirão na praia',
        objective:
          'Entender un cartel de voluntarios y hablar de lo que hace tu comunidad por el medio ambiente.',
        intro: {
          explanation:
            'Um mutirão es un trabajo colectivo y voluntario: la gente del barrio se junta para limpiar una playa, pintar una escuela o plantar árboles. Para contar lo que se hizo, usa la voz pasiva en pasado: foram tirados 300 quilos de lixo («se sacaron 300 kilos de basura»). Precisar lleva de antes de un sustantivo: precisamos de voluntários; antes de un infinitivo, no: precisamos limpar.',
          examples: [
            {
              target: 'Precisamos de voluntários para limpar a praia.',
              base: 'Necesitamos voluntarios para limpiar la playa.',
            },
            {
              target: 'No ano passado, foram tirados 300 quilos de lixo da praia.',
              base: 'El año pasado se sacaron 300 kilos de basura de la playa.',
            },
          ],
        },
        takeaways: [
          'Entiendes un cartel de voluntarios: qué, cuándo, qué llevar.',
          'Cuentas lo que se hizo con la voz pasiva en pasado: foram tirados.',
        ],
        exercises: [
          ex.translationChoice(
            'o voluntário',
            'el voluntario',
            ['el vecino', 'el vendedor', 'el bombero'],
            ['pt-o-voluntario'],
            { id: 'pt.ex.hlkp51jiqupohq' },
          ),
          question(
            'pt.ex.f0hcnflkd02pgi',
            MUTIRAO,
            '¿Qué se sacó de la playa el año pasado?',
            'Más de 300 kilos de basura, la mayor parte de plástico',
            ['Más de 300 botellas de vidrio', 'Sólo papel y cartón', 'Muy poca basura'],
            ['pt-o-lixo', 'pt-o-plastico'],
            'El cartel dice «foram tirados mais de 300 quilos de lixo da areia, a maior parte de plástico».',
          ),
          question(
            'pt.ex.mxozffx7j5v399',
            MUTIRAO,
            '¿Qué da la organización?',
            'Los guantes y las bolsas',
            ['La botella de agua', 'La gorra y el protector solar', 'El açaí y el almuerzo'],
            ['pt-o-voluntario'],
            'El cartel dice «As luvas e os sacos são dados pela organização» (pela = por + a). El agua, la gorra y el protector los lleva cada voluntario: «Traga uma garrafa de água, boné e protetor solar».',
          ),
          question(
            'pt.ex.urb4mqhsbru2ry',
            MUTIRAO,
            '¿Qué hay después del mutirão?',
            'Açaí para todos',
            ['Una fiesta con música', 'Un almuerzo en la playa', 'Una reunión con la alcaldía'],
            ['pt-a-natureza', 'pt-o-voluntario'],
            'El cartel dice «Depois do mutirão, tem açaí para todo mundo!». Todo mundo es «todo el mundo, todos».',
          ),
          ex.listenChoice(
            'Precisamos de voluntários para limpar a praia.',
            [
              'Precisamos de voluntários para limpar o rio.',
              'Precisamos de sacos para limpar a praia.',
            ],
            ['pt-o-voluntario'],
            { id: 'pt.ex.vslj6zweqldmzp' },
          ),
          ex.matchPairs(
            [
              ['o lixo', 'la basura'],
              ['a poluição', 'la contaminación'],
              ['a floresta', 'el bosque, la selva'],
              ['a comunidade', 'la comunidad'],
            ],
            ['pt-o-lixo', 'pt-a-poluicao', 'pt-a-floresta', 'pt-a-comunidade'],
            { id: 'pt.ex.wdwupld23ee32r' },
          ),
          ex.fillBlank(
            'No ano passado, 300 quilos de lixo ___ tirados da praia.',
            'El año pasado se sacaron 300 kilos de basura de la playa.',
            'foram',
            ['foi', 'são'],
            ['pt-o-lixo'],
            {
              id: 'pt.ex.8yaevg1hu04vum',
              explanation:
                'El sujeto es plural (300 quilos) y la acción es pasada (no ano passado): foram tirados. Foi es singular y são es presente.',
            },
          ),
          ex.orderWords(
            'Os voluntários cuidam da praia todo sábado.',
            'Los voluntarios cuidan la playa todos los sábados.',
            ['pt-o-voluntario'],
            { id: 'pt.ex.c2nfah74uzafef' },
          ),
          ex.translateWrite(
            'Necesitamos voluntarios para limpiar la playa.',
            'Precisamos de voluntários para limpar a praia.',
            ['pt-o-voluntario'],
            {
              id: 'pt.ex.ssqkcscyfsh6za',
              acceptedAnswers: [
                'Nós precisamos de voluntários para limpar a praia.',
                'A gente precisa de voluntários para limpar a praia.',
                'Precisamos de voluntários para limpar a praia',
              ],
            },
          ),
          ex.shortAnswer(
            'Você quer ser voluntário no mutirão? (sim, no sábado)',
            '¿Quieres ser voluntario en el mutirão? (Responde que sí, que quieres ser voluntario el sábado.)',
            'Sim, quero ser voluntário no sábado.',
            [
              'Sim, quero ser voluntário no sábado',
              'Sim, quero ser voluntária no sábado.',
              'Sim, eu quero ser voluntário no sábado.',
              'Sim, eu quero ser voluntária no sábado.',
              'Quero, sim. No sábado.',
              'Sim, no sábado.',
            ],
            ['pt-o-voluntario'],
            { id: 'pt.ex.vtqtgjhb7m06q0' },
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
export const PT_B1_U09_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'pt.b1.wt.bairro',
    kind: 'guided',
    codes: [],
    lesson: 'pt-b1-u09-l05',
    title: 'Tu barrio y el medio ambiente',
    instructions:
      'Describe tu barrio (real o inventado) y el medio ambiente: qué se hace con la basura, qué problemas hay y qué opinas. Usa el se impersonal (aqui se recicla…), una pasiva (foi criado, é separado…) y não acho que o duvido que + subjuntivo.',
    prompts: [
      'O que se faz com o lixo no seu bairro?',
      'Quais são os problemas do meio ambiente onde você mora?',
      'O que a comunidade pode fazer?',
    ],
    requirements: [
      {
        id: 'se',
        label: 'Usas el se impersonal (aqui se recicla…, se separa…)',
        kind: 'pattern',
        patterns: [['se', 'recicla|separa|faz|joga|vende|usa|desperdiça']],
      },
      {
        id: 'passive',
        label: 'Usas una pasiva (foi criado, é separado, são vendidas…)',
        kind: 'pattern',
        patterns: [
          [
            'é|são|foi|foram',
            'criado|criada|criados|criadas|separado|separada|separados|separadas|vendido|vendida|vendidos|vendidas|fechado|fechada|feito|feita',
          ],
        ],
      },
      {
        id: 'opinion',
        label: 'Das una opinión con não acho que o duvido que',
        kind: 'pattern',
        patterns: [
          ['não', 'acho', 'que'],
          ['duvido', 'que'],
          ['não', 'acredito', 'que'],
        ],
      },
      ...common(5),
    ],
    model:
      'Eu moro num bairro perto do centro de Curitiba. Aqui se recicla muito: o lixo é separado em casa e a coleta seletiva passa duas vezes por semana. O parque do bairro foi criado em 1990 e tem uma floresta pequena. Mas ainda tem problemas: muita gente joga lixo na rua e os carros poluem o ar. Não acho que a prefeitura possa resolver tudo. Por isso, a comunidade faz um mutirão no parque todo mês, e eu sou voluntária.',
    checklist: [
      'Uso se antes del verbo para lo que se hace en general (aqui se recicla).',
      'En la pasiva, el participio concuerda con el sujeto (o lixo é separado, as frutas são vendidas).',
      'Después de não acho que y duvido que uso subjuntivo (seja, possa, esteja).',
    ],
  },
];
