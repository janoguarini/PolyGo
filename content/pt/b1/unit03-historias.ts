import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { dialogue, ex, PT_B1_RATE, question, reading, w } from '../helpers';

/**
 * PT-BR B1 U3 «Anécdotas» («Histórias», docs/PT_B1.md §3): el mais-que-perfeito composto (tinha +
 * particípio = había + participio: quando cheguei, o ônibus já tinha saído; haver sólo en lo escrito),
 * la narración con perfeito (hechos) e imperfeito (escena), y los conectores del relato: naquele
 * momento, assim que, logo depois, até que enfim (+ repaso de de repente, então, aí, no final).
 * Reaccionar a la historia de otra persona: que susto!, que engraçado!, que mico!
 * Falsos amigos: engraçado (gracioso, no «engrasado»); esquecer y rir sin «se» (esqueci a chave, eu
 * ri muito); errar = equivocarse (errei a estação); logo = enseguida (no «luego» = depois); assim que =
 * en cuanto (no «así que» = então).
 * Variante: Brasil (você, a gente, pronombre antes del verbo: me dei conta). Escenarios: el metrô de
 * São Paulo, Fortaleza, Ouro Preto.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const METRO = dialogue(
  'pt.stim.b1-u3-metro',
  'Lívia le cuenta a su compañero Caio por qué llegó tarde a una reunión en São Paulo.',
  [
    ['Caio', 'Lívia, por que você chegou tão atrasada na reunião ontem?'],
    ['Lívia', 'Você não vai acreditar. Aconteceu comigo uma coisa muito engraçada no metrô.'],
    ['Caio', 'Conta! O que aconteceu?'],
    [
      'Lívia',
      'Eu estava ouvindo música, bem tranquila. Aí, naquele momento, me dei conta de que eu tinha passado a minha estação.',
    ],
    ['Caio', 'Poxa! E o que você fez?'],
    ['Lívia', 'Desci na próxima estação, mas peguei o metrô errado de novo!'],
    ['Caio', 'Que engraçado! Você pagou mico!'],
    [
      'Lívia',
      'Paguei! Até que enfim cheguei, mas a reunião já tinha começado. Todo mundo riu de mim.',
    ],
  ],
  PT_B1_RATE,
);

const MENSAGEM = reading(
  'pt.stim.b1-u3-mensagem',
  'message',
  'Bia le escribe a su amiga Duda por WhatsApp.',
  [
    'Amiga, você não vai acreditar no que aconteceu comigo hoje!',
    'Eu tinha marcado um café com o Hugo às quatro, lembra?',
    'Saí do trabalho correndo e cheguei ao café na hora certa.',
    'Fiquei lá meia hora, e nada do Hugo.',
    'Assim que liguei para ele, me dei conta do problema: o café era amanhã!',
    'Eu errei o dia. Que mico!',
    'No final, eu ri muito da história.',
  ],
  { from: 'Bia', to: 'Duda' },
);

const SUSTO = dialogue(
  'pt.stim.b1-u3-susto',
  'Dos compañeros de trabajo en Fortaleza: Rafael le cuenta a Joana el susto de la noche anterior.',
  [
    ['Joana', 'Rafael, tudo bem? Você está com cara de cansado.'],
    ['Rafael', 'Ontem eu levei um susto!'],
    ['Joana', 'Nossa! O que aconteceu?'],
    [
      'Rafael',
      'Eu tinha saído de casa cedo para ir à praia. Assim que cheguei em casa, à noite, ouvi um barulho na cozinha.',
    ],
    ['Joana', 'E aí? Quem era?'],
    [
      'Rafael',
      'Naquele momento, peguei o celular para ligar para o meu irmão. Logo depois, o gato do vizinho saiu da cozinha!',
    ],
    ['Joana', 'Que engraçado! E por onde ele entrou?'],
    [
      'Rafael',
      'Eu tinha esquecido a janela da cozinha aberta. Agora eu rio, mas na hora levei um susto!',
    ],
  ],
  PT_B1_RATE,
);

const CASAMENTO = reading(
  'pt.stim.b1-u3-casamento',
  'post',
  'Una publicación en un blog sobre una boda en Ouro Preto.',
  [
    'No sábado passado, fui ao casamento da minha prima em Ouro Preto.',
    'A festa era numa pousada bonita, e todo mundo estava muito feliz.',
    'Quando cheguei, me dei conta de que eu tinha esquecido o presente em casa.',
    'Depois, na festa, fui dançar e caí no chão!',
    'Todo mundo riu, e eu fiquei com vergonha.',
    'Mas logo depois a noiva também caiu, e a gente riu muito juntos.',
    'No final, foi a festa mais engraçada do ano.',
  ],
  { title: 'O casamento da minha prima' },
);

export const PT_B1_U03: PtUnitDef = {
  names: [
    'Lívia',
    'Caio',
    'Bia',
    'Duda',
    'Hugo',
    'Rafael',
    'Joana',
    'São Paulo',
    'Fortaleza',
    'Ouro Preto',
    'WhatsApp',
  ],
  support: [
    // Participios y formas verbales nuevas
    'começado',
    'marcado',
    'errado',
    'errei',
    'errou',
    'pagou',
    'paguei',
    'riu',
    'ri',
    'levei',
    'levou',
    'fiquei',
    'entrou',
    // Léxico
    'aberta',
    'presente',
    'casamento',
    'noiva',
  ],
  unit: {
    position: 3,
    title: 'Anécdotas',
    titleEn: 'Histórias',
    description:
      'Cuenta una anécdota en orden con el mais-que-perfeito (tinha saído, tinha esquecido) y los conectores del relato (naquele momento, assim que, logo depois, até que enfim), y reacciona a la historia de otra persona: que susto!, que engraçado!, que mico!',
    emoji: '😅',
    objective:
      'Puedes contar una anécdota en orden, decir qué ya había pasado antes de otro hecho y reaccionar a la historia de otra persona.',
    grammar: {
      title: 'Mais-que-perfeito composto · conectores del relato',
      explanation:
        'Para decir que algo ya había pasado antes de otro hecho pasado, el portugués usa tinha + participio, igual que el español «había + participio»: quando cheguei, o ônibus já tinha saído (cuando llegué, el autobús ya había salido). El participio regular termina en -ado (-ar) o en -ido (-er, -ir): passado, começado, esquecido, saído. Tinha no cambia con el participio y va con todas las personas: eu tinha, você tinha, a gente tinha. En textos formales también aparece havia saído, pero en el habla de Brasil se dice tinha. Para contar, el perfeito da los hechos (cheguei, liguei) y el imperfeito pinta la escena (eu estava ouvindo música, era tarde). Los conectores ordenan el relato: naquele momento (en ese momento), assim que (en cuanto, apenas; ¡no «así que»!), logo depois (justo después: logo es «enseguida», no «luego»), até que enfim (¡por fin!, muy usado como exclamación), y los que ya conoces: de repente, então, aí (muy coloquial: «y entonces») y no final.',
      examples: [
        {
          target: 'Quando eu cheguei, o ônibus já tinha saído.',
          base: 'Cuando llegué, el autobús ya había salido.',
        },
        {
          target: 'Naquele momento, me dei conta de que eu tinha esquecido a chave.',
          base: 'En ese momento me di cuenta de que había olvidado la llave.',
        },
        {
          target: 'Assim que eu cheguei em casa, liguei para a minha mãe.',
          base: 'En cuanto llegué a casa, llamé a mi mamá.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U3), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) «tinha + particípio» como forma única del habla, con «havia saído» sólo mencionado para lo escrito; (2) «me dei conta de que» frente a «percebi que» (¿cuál es más natural en el habla de São Paulo?); (3) «pagar mico» traducido «hacer el ridículo» y «Que mico!» como reacción: ¿suena actual o algo infantil?; (4) «levei um susto» (con levar) como colocación enseñada en apoyo; (5) «eu peguei o metrô errado» y «eu errei a estação»: ¿las dos son naturales?; (6) «Agora eu rio» (presente de rir): ¿se prefiere «agora eu dou risada»?; (7) «com vergonha» como palabra («fiquei com vergonha»), traducido «avergonzado, con vergüenza»; (8) «cheguei ao café» frente a «cheguei no café» (Brasil oral prefiere «em»: se usa «chegar em casa» en el resto de la unidad); (9) «na hora certa» y «na hora» (en el momento) en el mismo bloque; (10) «nada do Hugo» (= ni rastro de Hugo) en un mensaje informal; (11) el blog del casamiento usa «a gente riu muito juntos» (concordancia ad sensum con juntos): ¿mejor «rimos muito juntos»?; (12) «Conta!» como imperativo coloquial («¡cuenta!»).',
    },
    words: [
      w(
        'pt-historia',
        'a história',
        'la historia',
        'A história do metrô foi muito engraçada.',
        'La historia del metro fue muy graciosa.',
        ['b1', 'stories'],
        {
          acceptedTranslations: ['el cuento', 'la anécdota'],
          acceptedTexts: ['história'],
          emoji: '📖',
        },
      ),
      w(
        'pt-esquecer',
        'esquecer',
        'olvidar',
        'Eu sempre esqueço a chave em casa.',
        'Siempre me olvido la llave en casa.',
        ['b1', 'stories', 'verbs'],
        { acceptedTranslations: ['olvidarse'], acceptedTexts: ['esqueço'] },
      ),
      w(
        'pt-tinha-esquecido',
        'tinha esquecido',
        'había olvidado',
        'Eu tinha esquecido o presente em casa.',
        'Había olvidado el regalo en casa.',
        ['b1', 'stories', 'past'],
        { acceptedTranslations: ['me había olvidado'] },
      ),
      w(
        'pt-tinha-saido',
        'tinha saído',
        'había salido',
        'Quando eu cheguei, o ônibus já tinha saído.',
        'Cuando llegué, el autobús ya había salido.',
        ['b1', 'stories', 'past'],
        { acceptedTranslations: ['se había ido'] },
      ),
      w(
        'pt-me-dei-conta',
        'me dei conta',
        'me di cuenta',
        'Naquele momento, me dei conta de que estava atrasada.',
        'En ese momento me di cuenta de que estaba atrasada.',
        ['b1', 'stories', 'past'],
        { acceptedTranslations: ['noté'] },
      ),
      w(
        'pt-naquele-momento',
        'naquele momento',
        'en ese momento',
        'Naquele momento, ouvi um barulho na cozinha.',
        'En ese momento oí un ruido en la cocina.',
        ['b1', 'stories', 'connectors'],
        { acceptedTranslations: ['en aquel momento'] },
      ),
      w(
        'pt-ate-que-enfim',
        'até que enfim',
        '¡por fin!',
        'Até que enfim você chegou!',
        '¡Por fin llegaste!',
        ['b1', 'stories', 'connectors'],
        { acceptedTranslations: ['por fin', 'al fin'] },
      ),
      w(
        'pt-assim-que',
        'assim que',
        'en cuanto, apenas',
        'Assim que cheguei em casa, liguei para a minha mãe.',
        'En cuanto llegué a casa, llamé a mi mamá.',
        ['b1', 'stories', 'connectors'],
        { acceptedTranslations: ['en cuanto', 'apenas', 'tan pronto como'] },
      ),
      w(
        'pt-logo-depois',
        'logo depois',
        'justo después',
        'Logo depois, o gato saiu da cozinha.',
        'Justo después, el gato salió de la cocina.',
        ['b1', 'stories', 'connectors'],
        { acceptedTranslations: ['enseguida', 'inmediatamente después'] },
      ),
      w(
        'pt-errar',
        'errar',
        'equivocarse',
        'Eu errei a estação e cheguei atrasada.',
        'Me equivoqué de estación y llegué tarde.',
        ['b1', 'stories', 'verbs'],
        { acceptedTranslations: ['confundirse'] },
      ),
      w(
        'pt-susto',
        'o susto',
        'el susto',
        'Ontem eu levei um susto no metrô.',
        'Ayer me di un susto en el metro.',
        ['b1', 'stories', 'feelings'],
        { acceptedTexts: ['susto'], emoji: '😱' },
      ),
      w(
        'pt-rir',
        'rir',
        'reírse',
        'Todo mundo riu muito da história.',
        'Todos se rieron mucho de la historia.',
        ['b1', 'stories', 'verbs'],
        { acceptedTranslations: ['reír'], emoji: '😂' },
      ),
      w(
        'pt-surpresa',
        'a surpresa',
        'la sorpresa',
        'Os meus amigos fizeram uma surpresa para mim.',
        'Mis amigos me dieron una sorpresa.',
        ['b1', 'stories', 'feelings'],
        { acceptedTexts: ['surpresa'], emoji: '🎉' },
      ),
      w(
        'pt-com-vergonha',
        'com vergonha',
        'avergonzado, con vergüenza',
        'Eu caí na festa e fiquei com vergonha.',
        'Me caí en la fiesta y me dio vergüenza.',
        ['b1', 'stories', 'feelings'],
        { acceptedTranslations: ['avergonzado', 'con vergüenza', 'avergonzada'], emoji: '😳' },
      ),
      w(
        'pt-pagar-mico',
        'pagar mico',
        'hacer el ridículo',
        'Eu caí na festa e paguei mico.',
        'Me caí en la fiesta e hice el ridículo.',
        ['b1', 'stories', 'colloquial'],
        { acceptedTranslations: ['quedar en ridículo'] },
      ),
      w(
        'pt-engracado',
        'engraçado',
        'gracioso, chistoso',
        'A história foi muito engraçada.',
        'La historia fue muy graciosa.',
        ['b1', 'stories', 'feelings'],
        {
          acceptedTranslations: ['gracioso', 'chistoso', 'divertido'],
          acceptedTexts: ['engraçada'],
        },
      ),
      w(
        'pt-aconteceu-comigo',
        'aconteceu comigo',
        'me pasó',
        'Isso aconteceu comigo no ano passado.',
        'Esto me pasó el año pasado.',
        ['b1', 'stories', 'past'],
        { acceptedTranslations: ['me sucedió', 'me ocurrió'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Já tinha saído',
        objective:
          'Decir qué ya había pasado antes de otro hecho pasado con tinha + participio (tinha saído, tinha esquecido).',
        intro: {
          explanation:
            'Tinha + participio es el «había + participio» del español: quando eu cheguei, o ônibus já tinha saído. El participio regular termina en -ado o en -ido: passar → passado, começar → começado, esquecer → esquecido, sair → saído (con tilde, para que se lea sa-í-do). Ojo con esquecer: en portugués no lleva «se». El español dice «me olvidé la llave»; el portugués, eu esqueci a chave, y en el pasado anterior, eu tinha esquecido a chave. En los textos formales puedes leer havia saído, pero en el habla de Brasil se usa tinha.',
          examples: [
            {
              target: 'Quando eu cheguei, o ônibus já tinha saído.',
              base: 'Cuando llegué, el autobús ya había salido.',
            },
            {
              target: 'Eu tinha esquecido a chave em casa.',
              base: 'Había olvidado la llave en casa.',
            },
          ],
        },
        takeaways: [
          'Dices qué ya había pasado con tinha + participio: tinha saído, tinha esquecido.',
          'Usas esquecer sin «se»: eu esqueci a chave.',
        ],
        exercises: [
          ex.translationChoice(
            'tinha esquecido',
            'había olvidado',
            ['había salido', 'olvidé', 'me di cuenta'],
            ['pt-tinha-esquecido'],
            { id: 'pt.ex.22v953tce2htkx' },
          ),
          ex.fillBlank(
            'Quando eu cheguei, o ônibus já tinha ___.',
            'Cuando llegué, el autobús ya había salido.',
            'saído',
            ['saiu', 'sair', 'saindo'],
            ['pt-tinha-saido'],
            {
              id: 'pt.ex.vyo0hssp0fnost',
              explanation:
                'Después de tinha va el participio: tinha saído (había salido). Saiu es el perfeito («salió») y no puede ir después de tinha.',
            },
          ),
          ex.listenChoice(
            'Eu tinha esquecido a chave em casa.',
            ['Eu esqueci a chave em casa.', 'Ele tinha esquecido a chave em casa.'],
            ['pt-tinha-esquecido', 'pt-esquecer'],
            { id: 'pt.ex.qyxb1sa6puriho' },
          ),
          ex.translationChoice(
            'esquecer',
            'olvidar',
            ['equivocarse', 'recordar', 'salir'],
            ['pt-esquecer'],
            { id: 'pt.ex.1cwj3ids53soel' },
          ),
          ex.fillBlank(
            'Ontem eu ___ o celular no táxi.',
            'Ayer me olvidé el celular en el taxi.',
            'esqueci',
            ['esqueceu', 'esquecer'],
            ['pt-esquecer'],
            {
              id: 'pt.ex.yx5p3crzofhq2s',
              explanation:
                'Con eu, el perfeito es esqueci, sin «me»: el español dice «me olvidé el celular», el portugués «eu esqueci o celular». Esqueceu es la forma de você o ele.',
            },
          ),
          question(
            'pt.ex.3pafj8derqhgxo',
            METRO,
            '¿Qué le pasó a Lívia en el metro?',
            'Se pasó de su estación y después tomó el metro equivocado',
            [
              'Perdió el celular en el metro',
              'El metro se detuvo una hora',
              'Se olvidó de la reunión',
            ],
            ['pt-me-dei-conta', 'pt-aconteceu-comigo', 'pt-naquele-momento', 'pt-engracado'],
            'Lívia cuenta: «me dei conta de que eu tinha passado a minha estação» y después «peguei o metrô errado de novo».',
          ),
          question(
            'pt.ex.xduwkw1wh1r45r',
            METRO,
            '¿Cómo estaba la reunión cuando Lívia llegó?',
            'Ya había empezado',
            ['Todavía no había empezado', 'Ya había terminado', 'La habían cancelado'],
            ['pt-tinha-saido', 'pt-ate-que-enfim', 'pt-pagar-mico'],
            'Lívia dice: «Até que enfim cheguei, mas a reunião já tinha começado» (ya había empezado).',
          ),
          ex.matchPairs(
            [
              ['tinha esquecido', 'había olvidado'],
              ['tinha saído', 'había salido'],
              ['esquecer', 'olvidar'],
              ['a história', 'la historia'],
            ],
            ['pt-tinha-esquecido', 'pt-tinha-saido', 'pt-esquecer', 'pt-historia'],
            { id: 'pt.ex.94nlco50mwvixj' },
          ),
          ex.translateWrite(
            'Cuando llegué, mi amiga ya había salido.',
            'Quando eu cheguei, a minha amiga já tinha saído.',
            ['pt-tinha-saido'],
            {
              id: 'pt.ex.vz9pzas7hjrvru',
              acceptedAnswers: [
                'Quando cheguei, a minha amiga já tinha saído.',
                'Quando eu cheguei, minha amiga já tinha saído.',
                'Quando cheguei, minha amiga já tinha saído.',
                'Quando eu cheguei, a minha amiga tinha saído.',
                'Quando cheguei, minha amiga tinha saído.',
              ],
            },
          ),
          ex.shortAnswer(
            'Por que você não entrou em casa?',
            '¿Por qué no entraste a tu casa? (Responde que habías olvidado la llave.)',
            'Eu tinha esquecido a chave.',
            [
              'Tinha esquecido a chave.',
              'Porque eu tinha esquecido a chave.',
              'Porque tinha esquecido a chave.',
              'Eu tinha esquecido a chave em casa.',
              'Porque eu tinha esquecido a minha chave.',
              'Eu tinha esquecido as chaves.',
            ],
            ['pt-tinha-esquecido'],
            { id: 'pt.ex.400sagb47jq3um' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Assim que, logo depois',
        objective:
          'Ordenar los hechos de una anécdota con naquele momento, assim que, logo depois, até que enfim y me dei conta.',
        intro: {
          explanation:
            'Los conectores ordenan una historia. Assim que es «en cuanto, apenas» (assim que cheguei = en cuanto llegué): no lo confundas con el «así que» español, que en portugués es então. Logo depois es «justo después»: logo significa «enseguida», no «luego» (el «luego» de «más tarde» es depois). Naquele momento (em + aquele) es «en ese momento», y até que enfim es «¡por fin!», después de una espera larga (até que enfim você chegou!). Para el momento en que entiendes algo, el portugués dice me dei conta (de que…), con el pronombre antes del verbo, como en el habla de Brasil; también se oye percebi que.',
          examples: [
            {
              target: 'Assim que cheguei em casa, liguei para a minha mãe.',
              base: 'En cuanto llegué a casa, llamé a mi mamá.',
            },
            {
              target: 'Naquele momento, me dei conta de que estava atrasada.',
              base: 'En ese momento me di cuenta de que estaba atrasada.',
            },
          ],
        },
        takeaways: [
          'Ordenas un relato con assim que, naquele momento, logo depois y até que enfim.',
          'Dices cuándo entendiste algo con me dei conta de que…',
        ],
        exercises: [
          ex.translationChoice(
            'assim que',
            'en cuanto, apenas',
            ['así que', 'mientras', 'antes de'],
            ['pt-assim-que'],
            { id: 'pt.ex.2dsdzjgg7mtcrt' },
          ),
          ex.translationChoice(
            'logo depois',
            'justo después',
            ['mucho después', 'antes', 'de repente'],
            ['pt-logo-depois'],
            { id: 'pt.ex.gfqc9o436srwx2' },
          ),
          ex.fillBlank(
            '___ cheguei em casa, liguei para a minha mãe.',
            'En cuanto llegué a casa, llamé a mi mamá.',
            'Assim que',
            ['Enquanto', 'Antes'],
            ['pt-assim-que'],
            {
              id: 'pt.ex.brlpiyt1zpt1p6',
              skill: 'vocabulary',
              explanation:
                'Assim que = en cuanto: un hecho justo después del otro. Enquanto es «mientras» (para dos cosas a la vez, no para un hecho puntual como cheguei), y antes necesitaría «de» («antes de chegar»).',
            },
          ),
          ex.listenChoice(
            'Naquele momento, me dei conta de que estava atrasada.',
            [
              'Naquele momento, me dei conta de que estava cansada.',
              'Logo depois, me dei conta de que estava atrasada.',
            ],
            ['pt-naquele-momento', 'pt-me-dei-conta'],
            { id: 'pt.ex.6vuwkjfqvwinte' },
          ),
          ex.translationChoice(
            'me dei conta',
            'me di cuenta',
            ['me olvidé', 'me reí', 'pagué la cuenta'],
            ['pt-me-dei-conta'],
            { id: 'pt.ex.u16jy43vk6x8s0' },
          ),
          ex.fillBlank(
            '___ você chegou! Já são dez horas.',
            '¡Por fin llegaste! Ya son las diez.',
            'Até que enfim',
            ['Assim que', 'Enquanto'],
            ['pt-ate-que-enfim'],
            {
              id: 'pt.ex.u9v4l2ew34a1un',
              skill: 'vocabulary',
              explanation:
                'Até que enfim = ¡por fin!, después de una espera larga. Assim que (en cuanto) y enquanto (mientras) unen dos oraciones («assim que você chegou, eu…»): solos no completan la frase.',
            },
          ),
          question(
            'pt.ex.2kdzz0vrxv8ba2',
            MENSAGEM,
            '¿Qué entendió Bia cuando llamó a Hugo?',
            'Que el café era al día siguiente',
            ['Que Hugo ya se había ido', 'Que Hugo estaba enfermo', 'Que el café estaba cerrado'],
            ['pt-assim-que', 'pt-me-dei-conta', 'pt-pagar-mico'],
            'Bia escribe: «Assim que liguei para ele, me dei conta do problema: o café era amanhã!».',
          ),
          ex.matchPairs(
            [
              ['assim que', 'en cuanto, apenas'],
              ['logo depois', 'justo después'],
              ['naquele momento', 'en ese momento'],
              ['até que enfim', '¡por fin!'],
            ],
            ['pt-assim-que', 'pt-logo-depois', 'pt-naquele-momento', 'pt-ate-que-enfim'],
            { id: 'pt.ex.uz9mkbn6u7i9jq' },
          ),
          ex.translateWrite(
            'En cuanto salí de casa, me di cuenta de que había olvidado el celular.',
            'Assim que saí de casa, me dei conta de que tinha esquecido o celular.',
            ['pt-assim-que', 'pt-me-dei-conta', 'pt-tinha-esquecido'],
            {
              id: 'pt.ex.oehrr1bs69d9da',
              acceptedAnswers: [
                'Assim que eu saí de casa, me dei conta de que tinha esquecido o celular.',
                'Assim que saí de casa, me dei conta de que eu tinha esquecido o celular.',
                'Assim que eu saí de casa, me dei conta de que eu tinha esquecido o celular.',
                'Assim que saí de casa, percebi que tinha esquecido o celular.',
                'Assim que eu saí de casa, percebi que tinha esquecido o celular.',
                'Assim que saí de casa, me dei conta que tinha esquecido o celular.',
                'Assim que saí de casa, me dei conta de que tinha esquecido o meu celular.',
              ],
            },
          ),
          ex.shortAnswer(
            'E depois, o que aconteceu?',
            '¿Y después qué pasó? (Responde que justo después llegó el autobús.)',
            'Logo depois, o ônibus chegou.',
            [
              'Logo depois o ônibus chegou.',
              'Logo depois, chegou o ônibus.',
              'Logo depois chegou o ônibus.',
              'Logo depois, o ônibus chegou!',
            ],
            ['pt-logo-depois'],
            { id: 'pt.ex.ahek5xdxzcbfwk' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Que susto!',
        objective: 'Contar un susto o una sorpresa y decir que te equivocaste con errar.',
        intro: {
          explanation:
            'O susto es «el susto»; para decir «me asusté» lo más natural es levar um susto (eu levei um susto). A surpresa es «la sorpresa»: fazer uma surpresa para alguém, uma festa surpresa. Errar es «equivocarse», sin «se»: eu errei a estação (me equivoqué de estación), eu errei o dia. Y el participio errado sirve de adjetivo: peguei o ônibus errado (tomé el autobús equivocado). Para reaccionar a la historia de alguien: Nossa!, Que susto!, Poxa!',
          examples: [
            {
              target: 'Ontem eu levei um susto no metrô.',
              base: 'Ayer me di un susto en el metro.',
            },
            {
              target: 'Eu errei a estação e cheguei atrasada.',
              base: 'Me equivoqué de estación y llegué tarde.',
            },
          ],
        },
        takeaways: [
          'Cuentas un susto (levei um susto) o una sorpresa (fizeram uma surpresa para mim).',
          'Dices que te equivocaste con errar, sin «se»: eu errei o dia.',
        ],
        exercises: [
          ex.translationChoice(
            'o susto',
            'el susto',
            ['la sorpresa', 'el sueño', 'la vergüenza'],
            ['pt-susto'],
            { id: 'pt.ex.pz6c3dw7jynpoa' },
          ),
          ex.translationChoice(
            'errar',
            'equivocarse',
            ['olvidar', 'asustarse', 'reírse'],
            ['pt-errar'],
            { id: 'pt.ex.qboerlg36xqhdo' },
          ),
          ex.listenChoice(
            'Ontem eu levei um susto.',
            ['Hoje eu levei um susto.', 'Ontem ele levou um susto.'],
            ['pt-susto'],
            { id: 'pt.ex.qger68z46u0kph' },
          ),
          ex.fillBlank(
            'Eu ___ a estação e cheguei atrasada.',
            'Me equivoqué de estación y llegué tarde.',
            'errei',
            ['me errei', 'errou', 'errar'],
            ['pt-errar'],
            {
              id: 'pt.ex.vmdz1j2k4zgdgi',
              explanation:
                'Errar no lleva «se»: eu errei a estação = me equivoqué de estación. Me errei no existe; errou es la forma de você o ele.',
            },
          ),
          ex.fillBlank(
            'Os meus amigos fizeram uma festa ___ para mim!',
            '¡Mis amigos me hicieron una fiesta sorpresa!',
            'surpresa',
            ['susto', 'história'],
            ['pt-surpresa'],
            {
              id: 'pt.ex.iyf23t5azvf57i',
              skill: 'vocabulary',
              explanation:
                'Uma festa surpresa es una fiesta sorpresa, como en español. Susto es el miedo de un momento, no una fiesta.',
            },
          ),
          question(
            'pt.ex.kf2zj89nyehhm0',
            SUSTO,
            '¿Qué oyó Rafael cuando llegó a su casa?',
            'Un ruido en la cocina',
            ['A su hermano en la sala', 'Música en la casa del vecino', 'El celular en la cocina'],
            ['pt-susto', 'pt-assim-que', 'pt-engracado'],
            'Rafael cuenta: «Assim que cheguei em casa, à noite, ouvi um barulho na cozinha».',
          ),
          question(
            'pt.ex.vknz33dxnzedmh',
            SUSTO,
            '¿Quién estaba en la cocina?',
            'El gato del vecino',
            ['Su hermano', 'Un ladrón', 'El vecino'],
            ['pt-logo-depois', 'pt-naquele-momento'],
            'Rafael dice: «Logo depois, o gato do vizinho saiu da cozinha!».',
          ),
          question(
            'pt.ex.o4m6oloai4jt10',
            SUSTO,
            '¿Por qué pudo entrar el gato?',
            'Porque Rafael había dejado la ventana de la cocina abierta',
            [
              'Porque Rafael había dejado la puerta abierta',
              'Porque el vecino tenía la llave',
              'Porque el hermano de Rafael lo dejó entrar',
            ],
            ['pt-tinha-esquecido', 'pt-errar'],
            'Rafael explica: «Eu tinha esquecido a janela da cozinha aberta» (había olvidado la ventana abierta).',
          ),
          ex.translateWrite(
            '¡Qué susto! Me equivoqué de autobús.',
            'Que susto! Eu peguei o ônibus errado.',
            ['pt-susto', 'pt-errar'],
            {
              id: 'pt.ex.fk932tlatk0id0',
              acceptedAnswers: [
                'Que susto! Peguei o ônibus errado.',
                'Que susto! Eu errei o ônibus.',
                'Que susto! Errei o ônibus.',
                'Que susto, eu peguei o ônibus errado.',
                'Que susto, peguei o ônibus errado.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que aconteceu no seu aniversário?',
            '¿Qué pasó en tu cumpleaños? (Responde que tus amigos te hicieron una sorpresa.)',
            'Os meus amigos fizeram uma surpresa para mim.',
            [
              'Meus amigos fizeram uma surpresa para mim.',
              'Os meus amigos me fizeram uma surpresa.',
              'Meus amigos me fizeram uma surpresa.',
              'Os meus amigos fizeram uma festa surpresa para mim.',
              'Meus amigos fizeram uma festa surpresa para mim.',
              'Os meus amigos fizeram uma surpresa.',
            ],
            ['pt-surpresa'],
            { id: 'pt.ex.vnlnynlvjok85y' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Que mico!',
        objective:
          'Contar un momento de vergüenza y reaccionar a una historia graciosa con rir, engraçado, pagar mico y com vergonha.',
        intro: {
          explanation:
            'Engraçado es «gracioso, chistoso» (falso amigo: no tiene nada que ver con la grasa): que engraçado!, uma história engraçada. Rir es «reírse», sin «se»: eu ri muito, todo mundo riu de mim (todos se rieron de mí). Pagar mico es una expresión coloquial de Brasil: «hacer el ridículo» (paguei mico na festa), y Que mico! es «¡qué papelón, qué vergüenza!». Ficar com vergonha es «darle vergüenza a uno, avergonzarse»: fiquei com vergonha.',
          examples: [
            { target: 'Todo mundo riu de mim.', base: 'Todos se rieron de mí.' },
            {
              target: 'Eu caí na festa e paguei mico.',
              base: 'Me caí en la fiesta e hice el ridículo.',
            },
          ],
        },
        takeaways: [
          'Cuentas un momento de vergüenza con paguei mico y fiquei com vergonha.',
          'Usas rir sin «se» (eu ri muito) y engraçado para lo gracioso.',
        ],
        exercises: [
          ex.translationChoice(
            'engraçado',
            'gracioso, chistoso',
            ['grasoso', 'enojado', 'aburrido'],
            ['pt-engracado'],
            { id: 'pt.ex.jrals4za83omgt' },
          ),
          ex.translationChoice(
            'pagar mico',
            'hacer el ridículo',
            ['pagar la cuenta', 'comprar un mono', 'ahorrar dinero'],
            ['pt-pagar-mico'],
            { id: 'pt.ex.s5xnd5lt8hxho6' },
          ),
          ex.listenChoice(
            'Todo mundo riu de mim.',
            ['Todo mundo ria de mim.', 'Todo mundo riu comigo.'],
            ['pt-rir'],
            { id: 'pt.ex.24srikqovidfu1' },
          ),
          ex.fillBlank(
            'Eu ___ muito com o filme.',
            'Me reí mucho con la película.',
            'ri',
            ['me ri', 'riu', 'rir'],
            ['pt-rir'],
            {
              id: 'pt.ex.uju3wfeci0n0no',
              explanation:
                'Rir no lleva «se»: eu ri muito = me reí mucho. Me ri es un calco del español; riu es la forma de você o ele.',
            },
          ),
          ex.fillBlank(
            'Eu caí na festa e fiquei com ___.',
            'Me caí en la fiesta y me dio vergüenza.',
            'vergonha',
            ['surpresa', 'engraçado'],
            ['pt-com-vergonha'],
            {
              id: 'pt.ex.jl4kf2ig1u9wpd',
              skill: 'vocabulary',
              explanation:
                'Ficar com vergonha = avergonzarse, darle vergüenza a uno. Engraçado es un adjetivo («gracioso») y no va después de com; ficar com surpresa no se dice.',
            },
          ),
          question(
            'pt.ex.vrzi7jj0pul17x',
            CASAMENTO,
            '¿Qué se había olvidado la autora en su casa?',
            'El regalo',
            ['Las llaves de la posada', 'El vestido para la fiesta', 'El celular'],
            ['pt-tinha-esquecido', 'pt-me-dei-conta'],
            'La autora escribe: «me dei conta de que eu tinha esquecido o presente em casa». O presente es el regalo.',
          ),
          question(
            'pt.ex.ujb1ghx2shq49y',
            CASAMENTO,
            '¿Por qué se rieron todos la primera vez?',
            'Porque la autora se cayó bailando',
            [
              'Porque la novia contó un chiste',
              'Porque la autora llegó tarde',
              'Porque el novio se cayó',
            ],
            ['pt-rir', 'pt-com-vergonha'],
            'La autora cuenta: «fui dançar e caí no chão! Todo mundo riu, e eu fiquei com vergonha».',
          ),
          ex.matchPairs(
            [
              ['com vergonha', 'avergonzado, con vergüenza'],
              ['pagar mico', 'hacer el ridículo'],
              ['rir', 'reírse'],
              ['engraçado', 'gracioso, chistoso'],
            ],
            ['pt-com-vergonha', 'pt-pagar-mico', 'pt-rir', 'pt-engracado'],
            { id: 'pt.ex.w0xocm6tttz1pa' },
          ),
          ex.translateWrite(
            'La historia fue muy graciosa.',
            'A história foi muito engraçada.',
            ['pt-historia', 'pt-engracado'],
            {
              id: 'pt.ex.iqypq94atiz00e',
              acceptedAnswers: [
                'A história era muito engraçada.',
                'Foi uma história muito engraçada.',
              ],
            },
          ),
          ex.shortAnswer(
            'Você já pagou mico?',
            '¿Alguna vez hiciste el ridículo? (Responde que sí, que te caíste en una fiesta.)',
            'Já, eu caí numa festa.',
            [
              'Sim, eu caí numa festa.',
              'Já! Eu caí numa festa.',
              'Sim, caí numa festa.',
              'Já, caí numa festa.',
              'Já paguei, eu caí numa festa.',
              'Já paguei! Caí numa festa.',
              'Sim, eu caí em uma festa.',
            ],
            ['pt-pagar-mico'],
            { id: 'pt.ex.mzlnsipsie2xi9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Aconteceu comigo',
        objective:
          'Entender y contar una anécdota completa, en orden, con tinha + participio y los conectores del relato.',
        intro: {
          explanation:
            'Para empezar una anécdota: aconteceu comigo («me pasó»; el español dice «me pasó», el portugués «aconteceu comigo», con la persona después del verbo) o você não vai acreditar (no vas a creer). Después: la escena en imperfeito (eu estava no metrô), los hechos en perfeito (desci, peguei), lo que ya había pasado con tinha + participio (a reunião já tinha começado) y los conectores para ordenar: naquele momento, assim que, logo depois, até que enfim, no final.',
          examples: [
            {
              target: 'Aconteceu comigo uma coisa muito engraçada no metrô.',
              base: 'Me pasó algo muy gracioso en el metro.',
            },
            {
              target: 'Até que enfim cheguei, mas a reunião já tinha começado.',
              base: 'Por fin llegué, pero la reunión ya había empezado.',
            },
          ],
        },
        takeaways: [
          'Empiezas una anécdota con aconteceu comigo o você não vai acreditar.',
          'Cuentas una historia en orden: escena, hechos, lo que ya había pasado y el final.',
        ],
        exercises: [
          ex.translationChoice(
            'aconteceu comigo',
            'me pasó',
            ['me acompañó', 'te pasó', 'me contó'],
            ['pt-aconteceu-comigo'],
            { id: 'pt.ex.342ye57o4qajco' },
          ),
          question(
            'pt.ex.i03srir266pr7c',
            METRO,
            '¿Cómo reacciona Caio a la historia de Lívia?',
            'Le parece muy graciosa y le dice que hizo el ridículo',
            ['Se enoja porque ella llegó tarde', 'Le da miedo el metro', 'No le cree'],
            ['pt-engracado', 'pt-pagar-mico'],
            'Caio dice: «Que engraçado! Você pagou mico!», y Lívia responde «Paguei!».',
          ),
          question(
            'pt.ex.ml9difdgsw4obv',
            MENSAGEM,
            '¿Cuánto tiempo esperó Bia en el café?',
            'Media hora',
            ['Una hora', 'Diez minutos', 'No esperó: Hugo ya estaba'],
            ['pt-errar', 'pt-historia'],
            'Bia escribe: «Fiquei lá meia hora, e nada do Hugo». Después explica: «Eu errei o dia».',
          ),
          ex.listenChoice(
            'Isso aconteceu comigo no ano passado.',
            ['Isso aconteceu com ela no ano passado.', 'Isso acontece comigo todo ano.'],
            ['pt-aconteceu-comigo'],
            { id: 'pt.ex.xiwvk0dpkxqg9d' },
          ),
          ex.fillBlank(
            'Quando cheguei à festa, todo mundo já ___ saído.',
            'Cuando llegué a la fiesta, todos ya se habían ido.',
            'tinha',
            ['teve', 'tem'],
            ['pt-tinha-saido'],
            {
              id: 'pt.ex.dh1lga81uibza7',
              explanation:
                'El pasado anterior se forma con el imperfeito de ter: tinha saído (había salido). Todo mundo va en singular, como «todo el mundo». Teve es el perfeito («tuvo») y no forma tiempos compuestos; tem es presente.',
            },
          ),
          ex.orderWords(
            'Eu me dei conta de que tinha esquecido o celular.',
            'Me di cuenta de que había olvidado el celular.',
            ['pt-me-dei-conta', 'pt-tinha-esquecido'],
            { id: 'pt.ex.53dvzh8lk5ocs2' },
          ),
          question(
            'pt.ex.q9hxho8kv4lqs3',
            CASAMENTO,
            '¿Cómo terminó la fiesta para la autora?',
            'Bien: la novia también se cayó y todos se rieron juntos',
            [
              'Mal: se fue temprano con vergüenza',
              'Se peleó con su prima',
              'Volvió a su casa a buscar el regalo',
            ],
            ['pt-logo-depois', 'pt-engracado'],
            'La autora escribe: «logo depois a noiva também caiu, e a gente riu muito juntos» y «foi a festa mais engraçada do ano».',
          ),
          ex.matchPairs(
            [
              ['aconteceu comigo', 'me pasó'],
              ['o susto', 'el susto'],
              ['a surpresa', 'la sorpresa'],
              ['errar', 'equivocarse'],
            ],
            ['pt-aconteceu-comigo', 'pt-susto', 'pt-surpresa', 'pt-errar'],
            { id: 'pt.ex.ff4z2l44ecxqeh' },
          ),
          ex.translateWrite(
            'Me pasó algo muy gracioso en el metro.',
            'Aconteceu comigo uma coisa muito engraçada no metrô.',
            ['pt-aconteceu-comigo', 'pt-engracado'],
            {
              id: 'pt.ex.5k17g20qgmcm2j',
              acceptedAnswers: [
                'Uma coisa muito engraçada aconteceu comigo no metrô.',
                'Aconteceu uma coisa muito engraçada comigo no metrô.',
                'Aconteceu uma coisa muito engraçada no metrô comigo.',
                'Aconteceu comigo uma coisa engraçada no metrô.',
              ],
            },
          ),
          ex.shortAnswer(
            'E aí, o que aconteceu?',
            '¿Y entonces qué pasó? (Responde que en cuanto llegaste, te diste cuenta de que habías olvidado el celular.)',
            'Assim que eu cheguei, me dei conta de que tinha esquecido o celular.',
            [
              'Assim que cheguei, me dei conta de que tinha esquecido o celular.',
              'Assim que eu cheguei, me dei conta de que eu tinha esquecido o celular.',
              'Assim que cheguei, me dei conta de que eu tinha esquecido o celular.',
              'Assim que eu cheguei, percebi que tinha esquecido o celular.',
              'Assim que cheguei, percebi que tinha esquecido o celular.',
              'Assim que cheguei, me dei conta que tinha esquecido o celular.',
              'Assim que eu cheguei, me dei conta de que tinha esquecido o meu celular.',
            ],
            ['pt-assim-que', 'pt-me-dei-conta', 'pt-tinha-esquecido'],
            { id: 'pt.ex.77bh7cbcqckb8h' },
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

/** Participios frecuentes después de tinha. */
const PARTICIPIOS =
  'saído|esquecido|passado|começado|chegado|perdido|feito|marcado|errado|resolvido|desligado|comprado|terminado|acabado|ido|visto|dito|ligado|deixado|levado|pegado|comido|saido';

/** Tareas de escritura de la unidad (docs/PT_B1.md). */
export const PT_B1_U03_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'pt.b1.wt.historia',
    kind: 'guided',
    codes: [],
    lesson: 'pt-b1-u03-l05',
    title: 'Una anécdota graciosa',
    instructions:
      'Cuenta una anécdota graciosa (real o inventada) en orden: dónde estabas, qué pasó y cómo terminó. Di qué ya había pasado antes con tinha + participio (tinha saído, tinha esquecido) y ordena los hechos con conectores (assim que, naquele momento, logo depois, até que enfim, no final).',
    prompts: ['O que aconteceu com você?', 'Onde você estava?', 'Como foi o final da história?'],
    requirements: [
      {
        id: 'pluperfect',
        label: 'Usas tinha + participio (tinha saído, tinha esquecido…)',
        kind: 'pattern',
        patterns: [
          ['tinha|tinham', PARTICIPIOS],
          ['tinha|tinham', 'já', PARTICIPIOS],
        ],
      },
      {
        id: 'connector',
        label:
          'Ordenas el relato con un conector (assim que, naquele momento, logo depois, até que enfim…)',
        kind: 'pattern',
        patterns: [
          ['assim', 'que'],
          ['naquele', 'momento'],
          ['logo', 'depois'],
          ['finalmente'],
          ['até', 'que', 'enfim'],
          ['de', 'repente'],
          ['no', 'final'],
        ],
      },
      ...common(5),
    ],
    model:
      'Aconteceu comigo uma coisa muito engraçada no ano passado. Eu tinha marcado um almoço com a minha chefe num restaurante no centro. Assim que cheguei, me dei conta de que eu tinha esquecido a carteira em casa. Naquele momento, fiquei com vergonha e liguei para o meu irmão. Logo depois, a minha chefe chegou e pagou o almoço. Que mico! No final, a gente riu muito da história.',
    checklist: [
      'Uso tinha + participio para lo que ya había pasado (tinha esquecido, tinha marcado).',
      'Ordeno los hechos con conectores: assim que, naquele momento, logo depois, no final.',
      'Uso esquecer, rir y errar sin «se»: eu esqueci, eu ri, eu errei.',
    ],
  },
];
