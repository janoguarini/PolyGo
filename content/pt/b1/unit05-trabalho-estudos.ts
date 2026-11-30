import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { dialogue, ex, PT_B1_RATE, question, reading, w } from '../helpers';

/**
 * PT-BR B1 U5 «Trabajo y estudios» (docs/PT_B1.md §3): el presente do subjuntivo como sistema
 * (desde la forma de eu: falo → fale, faço → faça, tenho → tenha; irregulares seja, esteja, vá,
 * saiba, queira, dê) con deseo y necesidad: quero que, espero que, é importante que, é preciso que.
 * Dos sujetos → que + subjuntivo; un solo sujeto o una regla general → infinitivo (quero trabalhar,
 * é importante chegar cedo). El correo formal (Prezado/a…, venho por meio deste e-mail…,
 * Atenciosamente) y o senhor / a senhora en la entrevista.
 * Falsos amigos: o cargo (puesto), a bolsa de estudos (beca; a bolsa sola es la cartera), a promoção
 * (ascenso, y también oferta), o expediente (horario de trabajo, no un legajo), demitir (despedir, no
 * dimitir: para renunciar se dice pedir demissão), o prazo (plazo, fecha límite).
 * Variante: Brasil, con você entre colegas y o senhor / a senhora en la entrevista; a gente en el habla.
 * Escenarios: Salvador (hotel), São Paulo (entrevista), Recife (correo de la jefa), Belo Horizonte
 * (dos estudiantes y una beca).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const ANUNCIO = reading(
  'pt.stim.b1-u5-anuncio',
  'ad',
  'Un aviso de trabajo de un hotel de Salvador.',
  [
    'Hotel em Salvador tem vaga de recepcionista para o turno da noite.',
    'É preciso que o candidato fale inglês e tenha experiência com clientes.',
    'Também é importante que saiba usar o computador e que possa trabalhar nos fins de semana.',
    'O expediente é de terça a sábado, das 22h às 6h.',
    'Salário: 2.500 reais por mês.',
    'Para se candidatar ao cargo, envie o seu currículo até o dia 15 de março.',
  ],
  { title: 'Vaga de recepcionista' },
);

const ENTREVISTA = dialogue(
  'pt.stim.b1-u5-entrevista',
  'Una entrevista de trabajo en una empresa de São Paulo. Marcelo, el gerente, trata de «a senhora» a Juliana, la candidata.',
  [
    ['Marcelo', 'Bom dia, Juliana. Fale um pouco sobre a senhora.'],
    ['Juliana', 'Eu me formei em administração e trabalhei três anos num hotel em Recife.'],
    ['Marcelo', 'E por que a senhora quer esse cargo?'],
    ['Juliana', 'Porque eu gosto muito de trabalhar com clientes e quero crescer na empresa.'],
    [
      'Marcelo',
      'Muito bem. Nesta vaga, é preciso que a senhora fale inglês com clientes de outros países.',
    ],
    ['Juliana', 'Sem problema: eu morei dois anos em Londres e falo inglês todo dia.'],
    ['Marcelo', 'Ótimo. A gente quer contratar alguém este mês. Eu ligo para a senhora na sexta.'],
    ['Juliana', 'Muito obrigada. Então espero que o senhor me ligue na sexta!'],
  ],
  PT_B1_RATE,
);

const EMAIL = reading(
  'pt.stim.b1-u5-email',
  'email',
  'Fernanda, jefa de un equipo de ventas en Recife, le escribe a su equipo.',
  [
    'Prezada equipe,',
    'Venho por meio deste e-mail falar de duas coisas importantes.',
    'Primeiro, como vocês já sabem, o Rodrigo pediu demissão na semana passada porque vai morar em Fortaleza.',
    'Por isso, a partir de segunda, a Bruna é a nova chefe da equipe: parabéns pela promoção, Bruna!',
    'Também lembro que o prazo do relatório é sexta-feira, dia 20.',
    'É preciso que cada um faça a sua parte até quinta, porque quero que a gente revise tudo junto na sexta de manhã.',
    'Atenciosamente, Fernanda',
  ],
  { from: 'Fernanda', to: 'Equipe de vendas' },
);

const BOLSA = dialogue(
  'pt.stim.b1-u5-bolsa',
  'Dos estudiantes de una facultad de Belo Horizonte hablan de una beca.',
  [
    ['Lucas', 'Bia, você viu a bolsa de estudos para estudar um ano em Lisboa?'],
    ['Bia', 'Vi! Quero me candidatar, mas não sei o que é preciso fazer.'],
    ['Lucas', 'É preciso que você tenha notas boas e escreva uma carta em português e em inglês.'],
    ['Bia', 'E qual é o prazo?'],
    [
      'Lucas',
      'Trinta de abril. É importante que você mande tudo antes, então você tem três semanas.',
    ],
    ['Bia', 'É pouco tempo… Você me ajuda com a carta em inglês?'],
    ['Lucas', 'Claro! Espero que você consiga a bolsa.'],
    ['Bia', 'Obrigada! Se der certo, te levo para Lisboa!'],
  ],
  PT_B1_RATE,
);

export const PT_B1_U05: PtUnitDef = {
  names: [
    'Marcelo',
    'Juliana',
    'Fernanda',
    'Londres',
    'Fortaleza',
    'São Paulo',
    'Belo Horizonte',
    'Lisboa',
    'Vendas',
  ],
  support: [
    // Presente do subjuntivo (formas nuevas)
    'tenha',
    'saiba',
    'possa',
    'faça',
    'esteja',
    'vá',
    'dê',
    'chegue',
    'trabalhe',
    'trabalhem',
    'mande',
    'consiga',
    'escreva',
    'revise',
    'contrate',
    // Otras formas
    'contratar',
    'sabem',
    // Léxico
    'candidato',
    'deste',
    'parabéns',
    'relatório',
    'parte',
    'carta',
    'satisfeito',
  ],
  unit: {
    position: 5,
    title: 'Trabajo y estudios',
    titleEn: 'Trabalho e estudos',
    description:
      'El presente do subjuntivo: di qué quieres o esperas que hagan otros (quero que, espero que) y qué es importante o necesario (é importante que, é preciso que); postúlate a un puesto o a una beca, preséntate en una entrevista y escribe un correo formal.',
    emoji: '💼',
    objective:
      'Puedes postularte a un puesto o a una beca, presentarte en una entrevista tratando de o senhor / a senhora, decir qué quieres, esperas o necesitas que hagan otros con el subjuntivo y escribir un correo formal breve.',
    grammar: {
      title: 'Presente do subjuntivo · quero que, espero que, é importante / preciso que',
      explanation:
        'Como en español, después de expresiones de deseo, esperanza y necesidad con dos sujetos distintos va que + subjuntivo: quero que você fale (quiero que hables). Con un solo sujeto o una regla general va el infinitivo: quero trabalhar, é importante chegar cedo; pero é importante que você chegue cedo. Se forma desde la forma de eu del presente: se quita la -o y se cambia la vocal. Verbos en -ar toman -e: falo → fale, fale, falemos, falem; en -er y en -ir toman -a: como → coma, escrevo → escreva. Las irregularidades de eu pasan al subjuntivo: tenho → tenha, faço → faça, posso → possa. De memoria: ser → seja, estar → esteja, ir → vá, saber → saiba, querer → queira, dar → dê. Ortografía: chegar → chegue, ficar → fique. Ojo: con você y con o senhor / a senhora se usa la forma de ele (que você tenha, que a senhora saiba), y no hay forma de tú distinta en Brasil. Correo formal: abre con Prezado senhor / Prezada senhora (con coma, no con dos puntos como en español), di para qué escribes con venho por meio deste e-mail + infinitivo y cierra con Atenciosamente.',
      examples: [
        {
          target: 'Quero que você fale com o cliente hoje.',
          base: 'Quiero que hables con el cliente hoy.',
        },
        {
          target: 'É preciso que a senhora saiba inglês para este cargo.',
          base: 'Es necesario que usted sepa inglés para este puesto.',
        },
        {
          target: 'Espero que você consiga a bolsa de estudos.',
          base: 'Espero que consigas la beca.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U5), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) la regla «forma de eu sin -o + vocal contraria» (simplificación: falla con ser, estar, ir, saber, querer, dar, que se dan aparte); (2) «demitir» = despedir y «pedir demissão» = renunciar: en Brasil también se oye «me demiti» (= renuncié); no se enseña para no mezclar, pero ¿conviene mencionarlo en la explicación?; (3) «a promoção» se enseña como ascenso; en comercios es «oferta»: ¿mostrar las dos acepciones en la palabra?; (4) «Prezada equipe,» y «Atenciosamente» en un correo interno de la jefa a su equipo: ¿demasiado formal? (se mantuvo para practicar); (5) «Venho por meio deste e-mail falar de…» y «me candidatar ao cargo / à vaga»: confirmar la regencia (candidatar-se a); (6) «O expediente é de terça a sábado, das 22h às 6h» en un aviso de hotel: ¿«horário» sería más natural en el aviso?; (7) «Eu ligo para a senhora na sexta» y «espero que o senhor me ligue»; (8) «chegue na hora» frente a «chegue no horário»; (9) «Se der certo, te levo para Lisboa!» como cierre informal; (10) «notas boas» frente a «boas notas» (se aceptan las dos en las respuestas); (11) «É importante que o cliente esteja satisfeito»: ¿«fique satisfeito» es más natural?; (12) el aviso usa «o candidato» en masculino genérico.',
    },
    words: [
      w(
        'pt-quero-que',
        'quero que',
        'quiero que',
        'Quero que você fale com o cliente hoje.',
        'Quiero que hables con el cliente hoy.',
        ['b1', 'subjunctive', 'wishes'],
        { acceptedTexts: ['quer que'] },
      ),
      w(
        'pt-espero-que',
        'espero que',
        'espero que / ojalá que',
        'Espero que você tenha um bom dia.',
        'Espero que tengas un buen día.',
        ['b1', 'subjunctive', 'wishes'],
        { acceptedTranslations: ['ojalá que', 'ojalá'] },
      ),
      w(
        'pt-e-importante-que',
        'é importante que',
        'es importante que',
        'É importante que você chegue na hora.',
        'Es importante que llegues a tiempo.',
        ['b1', 'subjunctive', 'necessity'],
      ),
      w(
        'pt-e-preciso-que',
        'é preciso que',
        'es necesario que',
        'É preciso que a senhora saiba inglês para este cargo.',
        'Es necesario que usted sepa inglés para este puesto.',
        ['b1', 'subjunctive', 'necessity'],
        { acceptedTranslations: ['hace falta que', 'es preciso que'] },
      ),
      w(
        'pt-cargo',
        'o cargo',
        'el puesto',
        'Eu quero me candidatar ao cargo de recepcionista.',
        'Quiero postularme al puesto de recepcionista.',
        ['b1', 'work'],
        { acceptedTranslations: ['el cargo', 'la posición'] },
      ),
      w(
        'pt-se-candidatar',
        'se candidatar',
        'postularse',
        'Vou me candidatar a uma bolsa de estudos em Lisboa.',
        'Voy a postularme a una beca en Lisboa.',
        ['b1', 'work', 'studies'],
        {
          acceptedTexts: ['me candidatar', 'candidatar'],
          acceptedTranslations: ['candidatearse', 'presentarse'],
        },
      ),
      w(
        'pt-cliente',
        'o cliente',
        'el cliente',
        'Hoje eu tenho uma reunião com um cliente de Recife.',
        'Hoy tengo una reunión con un cliente de Recife.',
        ['b1', 'work'],
        { acceptedTexts: ['a cliente'], acceptedTranslations: ['la clienta', 'la cliente'] },
      ),
      w(
        'pt-demitir',
        'demitir',
        'despedir (echar del trabajo)',
        'O chefe demitiu o Pedro porque ele sempre estava atrasado.',
        'El jefe despidió a Pedro porque siempre llegaba tarde.',
        ['b1', 'work', 'false-friend'],
        { acceptedTexts: ['demitiu'], acceptedTranslations: ['despedir', 'echar'] },
      ),
      w(
        'pt-pedir-demissao',
        'pedir demissão',
        'renunciar (dejar el trabajo)',
        'O Rodrigo pediu demissão porque o salário era baixo.',
        'Rodrigo renunció porque el sueldo era bajo.',
        ['b1', 'work'],
        { acceptedTexts: ['pediu demissão'], acceptedTranslations: ['renunciar', 'dimitir'] },
      ),
      w(
        'pt-bolsa-de-estudos',
        'a bolsa de estudos',
        'la beca',
        'A minha irmã tem uma bolsa de estudos para estudar em Lisboa.',
        'Mi hermana tiene una beca para estudiar en Lisboa.',
        ['b1', 'studies', 'false-friend'],
        { emoji: '🎓' },
      ),
      w(
        'pt-prazo',
        'o prazo',
        'el plazo / la fecha límite',
        'O prazo para se candidatar é trinta de abril.',
        'La fecha límite para postularse es el treinta de abril.',
        ['b1', 'work', 'studies'],
        { acceptedTranslations: ['el plazo', 'la fecha límite'], emoji: '📅' },
      ),
      w(
        'pt-turno',
        'o turno',
        'el turno',
        'Esta semana eu trabalho no turno da noite.',
        'Esta semana trabajo en el turno de la noche.',
        ['b1', 'work'],
      ),
      w(
        'pt-promocao',
        'a promoção',
        'el ascenso',
        'Parabéns pela promoção, Bruna!',
        '¡Felicitaciones por el ascenso, Bruna!',
        ['b1', 'work', 'false-friend'],
        { acceptedTranslations: ['la promoción'] },
      ),
      w(
        'pt-expediente',
        'o expediente',
        'el horario de trabajo',
        'O meu expediente é das nove às seis.',
        'Mi horario de trabajo es de nueve a seis.',
        ['b1', 'work', 'false-friend'],
        { acceptedTranslations: ['la jornada laboral', 'el horario laboral'] },
      ),
      w(
        'pt-prezado',
        'prezado',
        'estimado',
        'Prezado senhor Silva, venho por meio deste e-mail me candidatar à vaga.',
        'Estimado señor Silva: le escribo para postularme a la vacante.',
        ['b1', 'formal'],
        { acceptedTexts: ['prezada'], acceptedTranslations: ['estimada'] },
      ),
      w(
        'pt-atenciosamente',
        'atenciosamente',
        'atentamente',
        'Obrigada pela atenção. Atenciosamente, Juliana.',
        'Gracias por su atención. Atentamente, Juliana.',
        ['b1', 'formal'],
        { acceptedTranslations: ['saludos cordiales'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Quero que…',
        objective:
          'Decir qué quieres o esperas que haga otra persona con quero que y espero que + subjuntivo.',
        intro: {
          explanation:
            'Compara quero trabalhar (quiero trabajar: un solo sujeto) con quero que você trabalhe (quiero que trabajes: dos sujetos). Igual que en español, cuando quien quiere y quien hace son personas distintas va que + presente do subjuntivo. Se forma desde la forma de eu: trabalho → trabalhe, tenho → tenha, falo → fale. Con você se usa la forma de ele: que você tenha (que tengas). Espero que funciona igual y sirve también para «ojalá»: espero que você tenha um bom dia. Dar tiene un subjuntivo corto con tilde: dê (espero que a empresa me dê o cargo).',
          examples: [
            {
              target: 'A minha chefe quer que eu chegue às oito.',
              base: 'Mi jefa quiere que llegue a las ocho.',
            },
            { target: 'Espero que você tenha um bom dia.', base: 'Espero que tengas un buen día.' },
          ],
        },
        takeaways: [
          'Dices qué quieres que haga otra persona con quero que + subjuntivo.',
          'Formas el subjuntivo desde la forma de eu: trabalho → trabalhe, tenho → tenha.',
        ],
        exercises: [
          ex.translationChoice(
            'quero que',
            'quiero que',
            ['quiero', 'creo que', 'sé que'],
            ['pt-quero-que'],
            { id: 'pt.ex.jv9bhret8orwu9' },
          ),
          ex.fillBlank(
            'A minha chefe quer que eu ___ às oito.',
            'Mi jefa quiere que llegue a las ocho.',
            'chegue',
            ['chegou', 'chegar', 'cheguei'],
            ['pt-quero-que'],
            {
              id: 'pt.ex.3eyeo5q2ci0c1e',
              explanation:
                'Dos sujetos (ella quiere / yo llego), así que va que + subjuntivo: chegue. La g pasa a gu para mantener el sonido, como en español (llegue). Chegou y cheguei son pasado, y chegar es el infinitivo: no van después de quer que con otro sujeto.',
            },
          ),
          ex.listenChoice(
            'Quero que você trabalhe no sábado.',
            ['Quero trabalhar no sábado.', 'Quero que vocês trabalhem no sábado.'],
            ['pt-quero-que'],
            { id: 'pt.ex.jt2nw0va9tyuju' },
          ),
          ex.translationChoice(
            'espero que',
            'espero que / ojalá que',
            ['quiero que', 'creo que', 'sé que'],
            ['pt-espero-que'],
            { id: 'pt.ex.3ot6tvy1j6uedp' },
          ),
          ex.fillBlank(
            'Espero que você ___ um bom dia.',
            'Espero que tengas un buen día.',
            'tenha',
            ['tem', 'ter', 'tenho'],
            ['pt-espero-que'],
            {
              id: 'pt.ex.10bfl8zlne07g4',
              explanation:
                'Espero que + subjuntivo. De tenho sale tenha, y con você se usa esa forma: que você tenha. Tem es el presente normal (você tem = tienes) y no va después de espero que.',
            },
          ),
          ex.matchPairs(
            [
              ['quero que', 'quiero que'],
              ['espero que', 'espero que / ojalá que'],
              ['o cargo', 'el puesto'],
              ['o cliente', 'el cliente'],
            ],
            ['pt-quero-que', 'pt-espero-que', 'pt-cargo', 'pt-cliente'],
            { id: 'pt.ex.8or1ae63j06f9e' },
          ),
          ex.fillBlank(
            'Espero que a empresa me ___ o cargo.',
            'Espero que la empresa me dé el puesto.',
            'dê',
            ['dá', 'dar'],
            ['pt-espero-que', 'pt-cargo'],
            {
              id: 'pt.ex.n5dn9pj7nrvxmr',
              explanation:
                'Dar tiene un subjuntivo corto con tilde: dê (como «dé» en español). Dá es el presente normal (a empresa dá = la empresa da). Ojo: o cargo es «el puesto», no una carga.',
            },
          ),
          ex.orderWords(
            'Quero que você fale com o cliente.',
            'Quiero que hables con el cliente.',
            ['pt-quero-que', 'pt-cliente'],
            { id: 'pt.ex.eu5ivsq2vqjen2' },
          ),
          ex.translateWrite(
            'Espero que consigas el puesto.',
            'Espero que você consiga o cargo.',
            ['pt-espero-que', 'pt-cargo'],
            {
              id: 'pt.ex.5gdhcvgridlop9',
              acceptedAnswers: [
                'Espero que consiga o cargo.',
                'Espero que você consiga a vaga.',
                'Espero que consiga a vaga.',
                'Espero que a empresa te dê o cargo.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que a sua chefe quer?',
            '¿Qué quiere tu jefa? Responde que quiere que trabajes el sábado (empieza con «Ela quer que eu»).',
            'Ela quer que eu trabalhe no sábado.',
            [
              'Ela quer que eu trabalhe no sábado',
              'Quer que eu trabalhe no sábado.',
              'A minha chefe quer que eu trabalhe no sábado.',
              'Ela quer que eu trabalhe sábado.',
            ],
            ['pt-quero-que'],
            { id: 'pt.ex.0a8kay34u14mdm' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'É importante que…',
        objective:
          'Decir qué es importante o necesario en un trabajo con é importante que y é preciso que, y usar los subjuntivos irregulares más frecuentes.',
        intro: {
          explanation:
            'É importante que y é preciso que (es necesario que) llevan subjuntivo cuando hablan de una persona concreta: é importante que você chegue cedo. Para una regla general, infinitivo: é importante chegar cedo. Ojo: «preciso» solo es «necesito» (preciso de ajuda), pero é preciso que es «hace falta que». Irregulares que tienes que saber ya: ser → seja, estar → esteja, ir → vá, saber → saiba, fazer → faça, poder → possa, ter → tenha. Los avisos de trabajo los usan mucho: é preciso que o candidato saiba inglês. O turno es igual que en español; o expediente es el horario de trabajo (no un legajo).',
          examples: [
            {
              target: 'É importante que você chegue cedo.',
              base: 'Es importante que llegues temprano.',
            },
            {
              target: 'É preciso que o candidato saiba inglês.',
              base: 'Es necesario que el candidato sepa inglés.',
            },
          ],
        },
        takeaways: [
          'Dices qué es necesario o importante para alguien con é preciso / importante que + subjuntivo.',
          'Reconoces los irregulares seja, esteja, vá, saiba, faça, possa y tenha.',
        ],
        exercises: [
          ex.translationChoice(
            'é preciso que',
            'es necesario que',
            ['es importante que', 'necesito que', 'es posible que'],
            ['pt-e-preciso-que'],
            { id: 'pt.ex.8ywn4l9oml58ff' },
          ),
          ex.fillBlank(
            'É preciso que o candidato ___ inglês.',
            'Es necesario que el candidato sepa inglés.',
            'saiba',
            ['sabem', 'sei'],
            ['pt-e-preciso-que'],
            {
              id: 'pt.ex.spwl5rsnayr193',
              explanation:
                'Saber tiene un subjuntivo irregular: saiba (como «sepa»). Sei y sabem son el presente normal (yo sé, ellos saben) y no van después de é preciso que.',
            },
          ),
          ex.listenChoice(
            'É importante que você chegue cedo.',
            ['É importante chegar cedo.', 'É importante que você chegue tarde.'],
            ['pt-e-importante-que'],
            { id: 'pt.ex.t4pf2n8pw1to1m' },
          ),
          ex.fillBlank(
            'É importante que o cliente ___ satisfeito.',
            'Es importante que el cliente esté satisfecho.',
            'esteja',
            ['está', 'estar', 'estava'],
            ['pt-e-importante-que', 'pt-cliente'],
            {
              id: 'pt.ex.q8nspwy20dqi14',
              explanation:
                'Satisfeito va con estar, y después de é importante que se usa el subjuntivo de estar: esteja (como «esté»). Está es el presente normal; estava es el pasado.',
            },
          ),
          ex.fillBlank(
            'É preciso que você ___ ao banco hoje.',
            'Es necesario que vayas al banco hoy.',
            'vá',
            ['vai', 'ir', 'foi'],
            ['pt-e-preciso-que'],
            {
              id: 'pt.ex.f4lthp5pjytehx',
              explanation:
                'Ir tiene un subjuntivo irregular: vá (como «vaya»), con tilde. Vai es el presente normal (você vai = vas) y no va después de é preciso que.',
            },
          ),
          ex.matchPairs(
            [
              ['é preciso que', 'es necesario que'],
              ['é importante que', 'es importante que'],
              ['o turno', 'el turno'],
              ['o expediente', 'el horario de trabajo'],
            ],
            ['pt-e-preciso-que', 'pt-e-importante-que', 'pt-turno', 'pt-expediente'],
            { id: 'pt.ex.pgm6a6ebtopqrp' },
          ),
          question(
            'pt.ex.3di379pvzpg5ed',
            ANUNCIO,
            '¿Para qué turno es el puesto?',
            'El de la noche, de las 22 a las 6 h',
            ['El de la mañana', 'El de la tarde, de las 14 a las 22 h', 'Solo los domingos'],
            ['pt-turno', 'pt-expediente'],
            'El aviso dice «vaga de recepcionista para o turno da noite» y «O expediente é de terça a sábado, das 22h às 6h». O expediente es el horario de trabajo.',
          ),
          question(
            'pt.ex.n2rceyz5ygep3d',
            ANUNCIO,
            '¿Qué es necesario para el puesto?',
            'Hablar inglés y tener experiencia con clientes',
            ['Tener un título universitario', 'Vivir en el centro', 'Trabajar los lunes'],
            ['pt-e-preciso-que', 'pt-cliente', 'pt-se-candidatar'],
            'El aviso dice «É preciso que o candidato fale inglês e tenha experiência com clientes». Fale y tenha son subjuntivos.',
          ),
          ex.translateWrite(
            'Es importante que llegues temprano.',
            'É importante que você chegue cedo.',
            ['pt-e-importante-que'],
            {
              id: 'pt.ex.fne7v0r0cf35ng',
              acceptedAnswers: [
                'É importante que chegue cedo.',
                'É importante que você chegue cedo',
                'É importante você chegar cedo.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que é preciso para o cargo?',
            '¿Qué es necesario para el puesto? Responde que es necesario que el candidato hable inglés (empieza con «É preciso que»).',
            'É preciso que o candidato fale inglês.',
            [
              'É preciso que o candidato fale inglês',
              'É preciso que fale inglês.',
              'É preciso que o candidato saiba inglês.',
              'É preciso que saiba inglês.',
              'É preciso que ele fale inglês.',
            ],
            ['pt-e-preciso-que', 'pt-cargo'],
            { id: 'pt.ex.0dzdhldh797z11' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'A entrevista',
        objective:
          'Presentarte en una entrevista de trabajo con o senhor / a senhora y hablar de tus estudios y tu experiencia.',
        intro: {
          explanation:
            'En una entrevista se usa o senhor / a senhora, con la forma de ele: o que a senhora estudou? (¿qué estudió usted?). Se candidatar es «postularse»: lleva el pronombre antes del verbo en el habla (eu me candidato) y la preposición a (me candidatar ao cargo, à vaga). O cargo es el puesto: o cargo de recepcionista. Ojo: contratar es igual que en español, pero sin «a» personal: a gente quer contratar alguém.',
          examples: [
            {
              target: 'Eu quero me candidatar ao cargo de recepcionista.',
              base: 'Quiero postularme al puesto de recepcionista.',
            },
            {
              target: 'A gente quer contratar alguém este mês.',
              base: 'Queremos contratar a alguien este mes.',
            },
          ],
        },
        takeaways: [
          'Respondes preguntas de una entrevista sobre tus estudios y tu experiencia.',
          'Dices que te postulas con me candidatar a + cargo, vaga o bolsa.',
        ],
        exercises: [
          ex.translationChoice(
            'se candidatar',
            'postularse',
            ['contratar', 'despedir', 'renunciar'],
            ['pt-se-candidatar'],
            { id: 'pt.ex.llepyw3ixgr5pb' },
          ),
          ex.fillBlank(
            'Eu quero me ___ para a vaga de recepcionista.',
            'Quiero postularme para la vacante de recepcionista.',
            'candidatar',
            ['trabalhar', 'chamar'],
            ['pt-se-candidatar'],
            {
              id: 'pt.ex.k0qgm0ut75zipm',
              skill: 'vocabulary',
              explanation:
                'Se candidatar es «postularse», con el pronombre: eu quero me candidatar. Trabalhar no lleva me, y me chamar es «llamarme».',
            },
          ),
          ex.listenChoice(
            'O que a senhora estudou?',
            ['O que a senhora estuda?', 'Onde a senhora estudou?'],
            ['pt-se-candidatar'],
            { id: 'pt.ex.nj3a9icxmoop16' },
          ),
          question(
            'pt.ex.8opzy6y29ogjt6',
            ENTREVISTA,
            '¿Qué experiencia tiene Juliana?',
            'Trabajó tres años en un hotel de Recife',
            [
              'Trabajó tres años en una empresa de São Paulo',
              'Vivió tres años en Recife sin trabajar',
              'Nunca trabajó con clientes',
            ],
            ['pt-cargo'],
            'Juliana dice «Eu me formei em administração e trabalhei três anos num hotel em Recife».',
          ),
          question(
            'pt.ex.kisdqq27s4esn8',
            ENTREVISTA,
            '¿Por qué es necesario que Juliana hable inglés?',
            'Porque va a hablar con clientes de otros países',
            [
              'Porque va a vivir en Londres',
              'Porque el gerente no habla portugués',
              'Porque tiene que escribir cartas en inglés',
            ],
            ['pt-e-preciso-que', 'pt-cliente'],
            'Marcelo dice «é preciso que a senhora fale inglês com clientes de outros países». Fale es subjuntivo.',
          ),
          question(
            'pt.ex.kd29ii1scishyp',
            ENTREVISTA,
            '¿Qué dice Marcelo al final?',
            'Que quieren contratar a alguien este mes y que la llama el viernes',
            [
              'Que el puesto ya es de Juliana y empieza el lunes',
              'Que no quieren contratar a nadie este año',
              'Que Juliana tiene que volver mañana',
            ],
            ['pt-cargo', 'pt-espero-que'],
            'Marcelo dice «A gente quer contratar alguém este mês. Eu ligo para a senhora na sexta», y Juliana responde «espero que o senhor me ligue na sexta».',
          ),
          ex.translationChoice(
            'o expediente',
            'el horario de trabajo',
            ['el archivo de un caso', 'el examen', 'la oficina'],
            ['pt-expediente'],
            { id: 'pt.ex.056n0o87v1embh' },
          ),
          ex.fillBlank(
            'O meu ___ é das nove às seis.',
            'Mi horario de trabajo es de nueve a seis.',
            'expediente',
            ['cliente', 'projeto', 'cargo'],
            ['pt-expediente'],
            {
              id: 'pt.ex.6hl3kyaex2cjbp',
              skill: 'vocabulary',
              explanation:
                'O expediente es el horario de trabajo (falso amigo: no es un legajo). O cargo es el puesto y o projeto es un proyecto: ninguno es un horario.',
            },
          ),
          ex.translateWrite(
            'Espero que la empresa me contrate.',
            'Espero que a empresa me contrate.',
            ['pt-espero-que'],
            {
              id: 'pt.ex.q881dg1so41800',
              acceptedAnswers: ['Espero que a empresa me contrate'],
            },
          ),
          ex.shortAnswer(
            'Por que a senhora quer esse cargo?',
            'Estás en una entrevista. Responde que te gusta trabajar con clientes (empieza con «Porque eu gosto de»).',
            'Porque eu gosto de trabalhar com clientes.',
            [
              'Porque eu gosto de trabalhar com clientes',
              'Porque gosto de trabalhar com clientes.',
              'Porque eu gosto muito de trabalhar com clientes.',
              'Porque gosto muito de trabalhar com clientes.',
            ],
            ['pt-cargo', 'pt-cliente'],
            { id: 'pt.ex.0r21j5w58vigim' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Prezado senhor',
        objective:
          'Entender y escribir un correo formal de trabajo, y hablar de plazos, ascensos, despidos y renuncias.',
        intro: {
          explanation:
            'Un correo formal en portugués abre con Prezado senhor, o Prezada senhora, (prezado concuerda con la persona y lleva coma, no dos puntos). A un grupo: Prezada equipe,. Para decir por qué escribes: venho por meio deste e-mail + infinitivo (le escribo para…). Se cierra con Atenciosamente y tu nombre. Falsos amigos: demitir es «despedir» (lo hace la empresa); para renunciar se dice pedir demissão. A promoção en el trabajo es el ascenso (en una tienda, la oferta). O prazo es el plazo o la fecha límite.',
          examples: [
            {
              target: 'Prezada senhora, venho por meio deste e-mail me candidatar à vaga.',
              base: 'Estimada señora: le escribo para postularme a la vacante.',
            },
            {
              target: 'O Rodrigo pediu demissão na semana passada.',
              base: 'Rodrigo renunció la semana pasada.',
            },
          ],
        },
        takeaways: [
          'Escribes un correo formal con prezado, venho por meio deste e-mail y atenciosamente.',
          'Distingues demitir (despedir) de pedir demissão (renunciar).',
        ],
        exercises: [
          ex.translationChoice(
            'a promoção',
            'el ascenso',
            ['el ascensor', 'el turno', 'el plazo'],
            ['pt-promocao'],
            { id: 'pt.ex.0q4n55u6709bl5' },
          ),
          ex.fillBlank(
            '___ senhor Silva, venho por meio deste e-mail me candidatar à vaga.',
            'Estimado señor Silva: le escribo para postularme a la vacante.',
            'Prezado',
            ['Prezada', 'Atenciosamente', 'Oi'],
            ['pt-prezado', 'pt-se-candidatar'],
            {
              id: 'pt.ex.3q30hx7kkdtgam',
              explanation:
                'Prezado concuerda con la persona: prezado senhor, prezada senhora. Atenciosamente va al final del correo, y oi es demasiado informal.',
            },
          ),
          ex.listenChoice(
            'Venho por meio deste e-mail me candidatar à vaga.',
            [
              'Venho por meio deste e-mail pedir demissão.',
              'Venho por meio deste e-mail me candidatar à bolsa.',
            ],
            ['pt-se-candidatar', 'pt-pedir-demissao'],
            { id: 'pt.ex.k53g0lq15cz1e6' },
          ),
          ex.fillBlank(
            'Se a empresa não me der a promoção, eu vou ___.',
            'Si la empresa no me da el ascenso, voy a renunciar.',
            'pedir demissão',
            ['demitir', 'contratar'],
            ['pt-pedir-demissao', 'pt-demitir', 'pt-promocao'],
            {
              id: 'pt.ex.7rr09x1wf3u1tn',
              skill: 'vocabulary',
              explanation:
                'Pedir demissão es renunciar (lo decide el trabajador). Demitir es un falso amigo: significa «despedir» y lo hace la empresa (o chefe demitiu o Pedro). Contratar también lo hace la empresa.',
            },
          ),
          question(
            'pt.ex.rlg8qitlpoly3m',
            EMAIL,
            '¿Por qué Rodrigo deja el equipo?',
            'Renunció porque se va a vivir a Fortaleza',
            ['Lo despidieron', 'Recibió un ascenso', 'Va a estudiar en Recife'],
            ['pt-pedir-demissao', 'pt-demitir'],
            'Fernanda escribe «o Rodrigo pediu demissão na semana passada porque vai morar em Fortaleza». Pedir demissão es renunciar; no lo despidieron (demitir).',
          ),
          question(
            'pt.ex.2w2bqu2qy9bfjh',
            EMAIL,
            '¿Qué le pasó a Bruna?',
            'Recibió un ascenso: es la nueva jefa del equipo',
            ['Renunció', 'Se va a vivir a Fortaleza', 'Tiene que hacer todo el informe'],
            ['pt-promocao'],
            'Fernanda escribe «a Bruna é a nova chefe da equipe: parabéns pela promoção, Bruna!». A promoção es el ascenso.',
          ),
          question(
            'pt.ex.gtbvtyz7mzu54w',
            EMAIL,
            '¿Cuál es la fecha límite del informe?',
            'El viernes 20',
            ['El jueves', 'El lunes', 'La semana que viene'],
            ['pt-prazo', 'pt-quero-que'],
            'El correo dice «o prazo do relatório é sexta-feira, dia 20». El jueves es el día para que cada uno termine su parte («até quinta»), y el viernes lo revisan juntos.',
          ),
          ex.matchPairs(
            [
              ['prezado', 'estimado'],
              ['atenciosamente', 'atentamente'],
              ['o prazo', 'el plazo / la fecha límite'],
              ['pedir demissão', 'renunciar (dejar el trabajo)'],
            ],
            ['pt-prezado', 'pt-atenciosamente', 'pt-prazo', 'pt-pedir-demissao'],
            { id: 'pt.ex.z0i5e3kyefdapp' },
          ),
          ex.translateWrite(
            'Es importante que mandes el informe antes del plazo.',
            'É importante que você mande o relatório antes do prazo.',
            ['pt-e-importante-que', 'pt-prazo'],
            {
              id: 'pt.ex.wry4pc65hm7p7p',
              acceptedAnswers: [
                'É importante que mande o relatório antes do prazo.',
                'É importante você mandar o relatório antes do prazo.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que a senhora deseja?',
            'En un correo formal, di que escribes para postularte al puesto (empieza con «Venho por meio deste e-mail»).',
            'Venho por meio deste e-mail me candidatar ao cargo.',
            [
              'Venho por meio deste e-mail me candidatar ao cargo',
              'Venho por meio deste e-mail me candidatar à vaga.',
              'Venho por meio deste e-mail para me candidatar ao cargo.',
              'Venho por meio deste e-mail para me candidatar à vaga.',
            ],
            ['pt-se-candidatar', 'pt-cargo'],
            { id: 'pt.ex.r10bszcduyqmhs' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'A bolsa de estudos',
        objective:
          'Entender una conversación sobre una beca y un aviso de trabajo, y usar el subjuntivo para hablar de requisitos y deseos.',
        intro: {
          explanation:
            'A bolsa de estudos es la beca (a bolsa sola es la cartera o el bolso): me candidatar a uma bolsa de estudos. Los requisitos se dicen con é preciso que + subjuntivo: é preciso que você tenha notas boas. Para desear suerte, espero que: espero que você consiga a bolsa! O prazo es el plazo o la fecha límite: qual é o prazo?',
          examples: [
            {
              target: 'Eu quero me candidatar a uma bolsa de estudos.',
              base: 'Quiero postularme a una beca.',
            },
            {
              target: 'É preciso que você tenha notas boas.',
              base: 'Es necesario que tengas buenas notas.',
            },
          ],
        },
        takeaways: [
          'Entiendes los requisitos y el plazo de una beca.',
          'Le deseas suerte a alguien con espero que + subjuntivo.',
        ],
        exercises: [
          ex.translationChoice(
            'a bolsa de estudos',
            'la beca',
            ['la mochila', 'la cartera', 'el plazo'],
            ['pt-bolsa-de-estudos'],
            { id: 'pt.ex.ni7lzpgu656hy5' },
          ),
          question(
            'pt.ex.c7as5cracasvgd',
            BOLSA,
            '¿Qué quiere hacer Bia?',
            'Postularse a una beca para estudiar un año en Lisboa',
            [
              'Buscar trabajo en Lisboa',
              'Estudiar inglés en Belo Horizonte',
              'Visitar a Lucas en Lisboa',
            ],
            ['pt-bolsa-de-estudos', 'pt-se-candidatar'],
            'Lucas pregunta por «a bolsa de estudos para estudar um ano em Lisboa» y Bia responde «Quero me candidatar».',
          ),
          question(
            'pt.ex.44zuxgrjgvxzaa',
            BOLSA,
            '¿Qué es necesario para la beca?',
            'Buenas notas y una carta en portugués y en inglés',
            [
              'Una entrevista en inglés',
              'Dos años de experiencia de trabajo',
              'Una carta de un profesor',
            ],
            ['pt-e-preciso-que', 'pt-bolsa-de-estudos'],
            'Lucas dice «É preciso que você tenha notas boas e escreva uma carta em português e em inglês». Tenha y escreva son subjuntivos.',
          ),
          question(
            'pt.ex.mda03u7184r4tg',
            BOLSA,
            '¿Cuánto tiempo tiene Bia antes de la fecha límite?',
            'Tres semanas',
            ['Tres días', 'Hasta mayo', 'Un año'],
            ['pt-prazo', 'pt-e-importante-que'],
            'O prazo es el 30 de abril, y Lucas dice «então você tem três semanas».',
          ),
          ex.listenChoice(
            'É preciso que você tenha notas boas.',
            ['É preciso ter notas boas.', 'É importante que você tenha notas boas.'],
            ['pt-e-preciso-que'],
            { id: 'pt.ex.xtrefmreftbfii' },
          ),
          ex.fillBlank(
            'É importante que você ___ a carta antes do prazo.',
            'Es importante que mandes la carta antes del plazo.',
            'mande',
            ['manda', 'mandar', 'mandou'],
            ['pt-e-importante-que', 'pt-prazo'],
            {
              id: 'pt.ex.w6648duabwn9h8',
              explanation:
                'Mandar es regular en -ar: mando → mande. Después de é importante que + una persona concreta va el subjuntivo. Manda es el presente normal y mandou es el pasado.',
            },
          ),
          question(
            'pt.ex.rcevbvs2r62tdg',
            ANUNCIO,
            '¿Cómo te postulas al puesto del hotel?',
            'Mandando el currículum antes del 15 de marzo',
            [
              'Yendo al hotel el sábado',
              'Llamando al hotel a la noche',
              'Escribiendo una carta en inglés',
            ],
            ['pt-se-candidatar', 'pt-cargo'],
            'El aviso termina con «Para se candidatar ao cargo, envie o seu currículo até o dia 15 de março».',
          ),
          ex.orderWords(
            'Eu quero me candidatar a uma bolsa de estudos.',
            'Quiero postularme a una beca.',
            ['pt-se-candidatar', 'pt-bolsa-de-estudos'],
            { id: 'pt.ex.djcthabeo7rlm2' },
          ),
          ex.translateWrite(
            'Es necesario que escribas una carta en inglés.',
            'É preciso que você escreva uma carta em inglês.',
            ['pt-e-preciso-que'],
            {
              id: 'pt.ex.mfvnwapsybbl0q',
              acceptedAnswers: [
                'É preciso que escreva uma carta em inglês.',
                'É preciso que você escreva uma carta em inglês',
              ],
            },
          ),
          ex.shortAnswer(
            'Amanhã eu tenho uma entrevista!',
            'Tu amiga tiene una entrevista mañana. Deséale suerte: di que esperas que consiga el puesto (empieza con «Espero que»).',
            'Espero que você consiga o cargo.',
            [
              'Espero que você consiga o cargo',
              'Espero que consiga o cargo.',
              'Espero que você consiga a vaga.',
              'Espero que consiga a vaga.',
              'Espero que dê tudo certo!',
              'Espero que dê tudo certo.',
            ],
            ['pt-espero-que', 'pt-cargo'],
            { id: 'pt.ex.pnag68qeg5a14d' },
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
export const PT_B1_U05_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'pt.b1.wt.candidatura',
    kind: 'guided',
    codes: [],
    lesson: 'pt-b1-u05-l05',
    title: 'Un correo formal para postularte',
    instructions:
      'Escribe un correo formal para postularte a un puesto o a una beca (con datos reales o inventados). Abre con Prezado / Prezada, di para qué escribes (venho por meio deste e-mail…), qué estudiaste y qué experiencia tienes, di qué esperas con espero que + subjuntivo y cierra con Atenciosamente. Trata de o senhor / a senhora y no incluyas datos de contacto reales.',
    prompts: ['A qual cargo você quer se candidatar?', 'O que você estudou?', 'O que você espera?'],
    glossary: [{ term: 'turismo', meaning: 'turismo' }],
    requirements: [
      {
        id: 'greeting',
        label: 'Abres con Prezado o Prezada (Prezada senhora,…)',
        kind: 'pattern',
        patterns: [['prezado|prezada|prezados|prezadas']],
      },
      {
        id: 'purpose',
        label: 'Dices para qué escribes (venho por meio deste e-mail…)',
        kind: 'pattern',
        patterns: [['venho', 'por', 'meio']],
      },
      {
        id: 'subjunctive',
        label:
          'Usas un deseo o una necesidad + que (espero que, quero que, é importante que, é preciso que…)',
        kind: 'pattern',
        patterns: [
          ['espero', 'que'],
          ['quero', 'que'],
          ['importante', 'que'],
          ['preciso', 'que'],
        ],
      },
      {
        id: 'closing',
        label: 'Cierras con Atenciosamente',
        kind: 'pattern',
        patterns: [['atenciosamente']],
      },
      ...common(5),
    ],
    model:
      'Prezada senhora, venho por meio deste e-mail me candidatar ao cargo de recepcionista no seu hotel. Eu me formei em turismo em Salvador e tenho dois anos de experiência com clientes. Falo inglês e espanhol e posso trabalhar no turno da noite. Espero que a senhora me ligue para uma entrevista. Obrigada pela atenção. Atenciosamente, Juliana.',
    checklist: [
      'Abro con Prezado / Prezada + coma y cierro con Atenciosamente.',
      'Trato de o senhor / a senhora todo el tiempo: no seu hotel, a senhora.',
      'Después de espero que o é importante que, el verbo va en subjuntivo (ligue, possa, tenha).',
    ],
  },
];
