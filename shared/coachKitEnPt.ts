/**
 * Kit del Coach para inglés de quien habla portugués de Brasil (en<pt): textos de sus patrones en
 * portugués con «você», banco de ejercicios A1–B1 escrito a mano (cada frase practica UN patrón de
 * errorPatternsEnglish.ts; las frases en inglés son las de en<es salvo falsos amigos y portugués
 * colado) y diagnóstico exprés. Se registra solo al importarse.
 *
 * en.twice y en.too aplican: «duas vezes» se calca como «two times» y «você também» / «eu
 * também» empujan a «also» en lugar de «too».
 */
import { registerCoachKit, duel, type DrillSet, type CoachKit } from './coachKits';
import { coachText, pairOf, type Copy } from './coachText';
import { falseFriendSourcePt } from './errorPatternsEnPt';

const { q } = coachText('pt');

const CATALOG: Record<string, Copy> = {
  'en.perfect_participle': (s) => {
    const [g, e] = pairOf(s);
    const varied = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied
        ? 'Com have/has você não usa o particípio'
        : g
          ? `Com have/has você usa ${q(g)} em vez de ${q(e)}`
          : 'Falta o have/has do present perfect',
      explain:
        'Depois de have, has ou had vem o particípio: “has gone”, “have taken”, “have written”. Não o passado (“went”) nem a forma com -ing.',
    };
  },
  'en.perfect_time': (s) => {
    const [g] = pairOf(s);
    const verb = /^(have|has|had)\b/.test(g);
    return {
      title:
        g && !verb
          ? `Você usa ${q(g)} com o present perfect`
          : 'Você mistura o present perfect com um tempo terminado',
      explain:
        'O present perfect (“I have visited”) fala de algo sem um momento terminado. Com “ago”, “yesterday” ou “last year” vai o passado simples: “I visited… two years ago”.',
    };
  },
  'en.past_tense': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Você fica no presente: ${q(g)} em vez de ${q(e)}`,
      explain:
        'Se em português você diz “escrevi”, “fui”, “peguei”, em inglês o verbo muda para o passado: wrote, went, took.',
    };
  },
  'en.verb_form': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Você muda a forma do verbo: ${q(g)} em vez de ${q(e)}`,
      explain:
        'É o verbo certo, mas não na forma que a frase pede. Repare no que vem antes (he/she, have, to…).',
    };
  },
  'en.was_were': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Você confunde ${q(g)} com ${q(e)}`,
      explain: 'I/he/she/it → was. You/we/they → were. “She was happy”, “They were happy”.',
    };
  },
  'en.be_agreement': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Você confunde ${q(g)} com ${q(e)}`,
      explain: 'I → am. He/she/it → is. You/we/they → are.',
    };
  },
  'en.third_person_s': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `O -s escapa: ${q(g)} em vez de ${q(e)}`,
      explain:
        'Com he, she ou it o verbo no presente leva -s: “she plays”, “he works”, “it rains”.',
    };
  },
  'en.false_friend': (s) => {
    const [g, e] = pairOf(s);
    const portuguese = falseFriendSourcePt(g);
    return {
      // «data» se escribe igual en inglés y en portugués: «data não é data» no se entiende.
      title:
        portuguese === g
          ? `Falso amigo: em inglês ${q(g)} é outra coisa`
          : `Falso amigo: ${q(g)} não é ${portuguese ? q(portuguese) : 'o que parece'}`,
      explain:
        portuguese === g
          ? `Em inglês ${q(g)} não tem o sentido do português. O que você queria é ${q(e)}.`
          : `${q(g)} parece português, mas significa outra coisa. O que você queria é ${q(e)}.`,
    };
  },
  'en.l1_leak': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `O português escapa: ${q(g)} em vez de ${q(e)}` : `O português escapa: ${q(g)}`,
      explain:
        'Acontece quando você escreve rápido pensando em português. Leia a frase baixinho antes de enviar.',
    };
  },
  'en.twice': () => ({
    title: 'Você traduz “duas vezes” palavra por palavra',
    explain:
      'Em inglês se diz “once” (uma vez) e “twice” (duas vezes). A partir de três: “three times”.',
  }),
  'en.article': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Falta o artigo ${q(e)}` : `Você coloca o artigo ${q(g)} sobrando`,
      explain:
        'O artigo em inglês nem sempre bate com o português: “I am a teacher” (com “a”, mesmo que você diga “sou professor”), mas “I like music” (sem “the”, mesmo que você diga “gosto da música”).',
    };
  },
  'en.a_an': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Você usa ${q(g)} em vez de ${q(e)}`,
      explain:
        '“An” vem antes de um som de vogal: “an apple”, “an hour”. Se não, “a”: “a car”, “a university”.',
    };
  },
  'en.too': () => ({
    title: 'Falta o “too” para devolver um cumprimento',
    explain:
      'Para devolver a mesma coisa, coloque “too” no final: “Nice to meet you too”, “You too”.',
  }),
  word_order: () => ({
    title: 'A ordem das palavras',
    explain:
      'Em inglês a ordem básica é quem + verbo + o resto: “I play the guitar every day”. O adjetivo vem antes do substantivo: “a red car”.',
  }),
};

const SHORT: Record<string, string> = {
  'en.perfect_participle': 'have + particípio',
  'en.perfect_time': 'Present perfect',
  'en.past_tense': 'Passado',
  'en.verb_form': 'Forma do verbo',
  'en.was_were': 'was / were',
  'en.be_agreement': 'am / is / are',
  'en.third_person_s': 'O -s de he/she',
  'en.false_friend': 'Falso amigo',
  'en.l1_leak': 'Sem português',
  'en.twice': 'once / twice',
  'en.article': 'Artigos',
  'en.a_an': 'a / an',
  'en.too': 'too',
};

const DRILLS: Record<string, DrillSet> = {
  'en.perfect_participle': {
    duels: [
      duel('She has ___ to the supermarket.', 'gone', ['went', 'go'], 'Ela foi ao supermercado.'),
      duel(
        'I have ___ three emails today.',
        'written',
        ['wrote', 'write'],
        'Escrevi três e-mails hoje.',
      ),
      duel('We have ___ a lot of photos.', 'taken', ['took', 'taking'], 'Tiramos muitas fotos.'),
      duel(
        'Have you ever ___ to a famous person?',
        'spoken',
        ['spoke', 'speak'],
        'Você já falou com alguém famoso?',
      ),
      duel(
        'He has ___ his keys again.',
        'lost',
        ['lose', 'losing'],
        'Ele perdeu as chaves de novo.',
      ),
      duel(
        'They have ___ that movie twice.',
        'seen',
        ['saw', 'see'],
        'Eles viram esse filme duas vezes.',
      ),
      duel('I have never ___ sushi.', 'eaten', ['ate', 'eat'], 'Nunca comi sushi.'),
      duel('She has ___ the book already.', 'read', ['reading', 'reads'], 'Ela já leu o livro.'),
    ],
    builds: [
      { sentence: 'She has gone to work.', help: 'Ela foi trabalhar.' },
      { sentence: 'I have written a long email.', help: 'Escrevi um e-mail longo.' },
      { sentence: 'We have never seen snow.', help: 'Nunca vimos neve.' },
    ],
  },
  'en.perfect_time': {
    duels: [
      duel('I ___ to Paris two years ago.', 'went', ['have gone'], 'Fui a Paris há dois anos.'),
      duel(
        'I have visited five countries ___.',
        'so far',
        ['ago', 'yesterday'],
        'Até agora visitei cinco países.',
      ),
      duel('She ___ me yesterday.', 'called', ['has called'], 'Ela me ligou ontem.'),
      duel(
        'We have lived here ___ 2020.',
        'since',
        ['ago', 'last year'],
        'Moramos aqui desde 2020.',
      ),
      duel(
        'They ___ the house last year.',
        'bought',
        ['have bought'],
        'Eles compraram a casa no ano passado.',
      ),
      duel('Have you finished ___?', 'yet', ['yesterday', 'ago'], 'Você já terminou?'),
    ],
    builds: [
      { sentence: 'I saw her two days ago.', help: 'Eu a vi há dois dias.' },
      { sentence: 'We have been here since Monday.', help: 'Estamos aqui desde segunda.' },
    ],
  },
  'en.past_tense': {
    duels: [
      duel('Yesterday I ___ a long email.', 'wrote', ['write'], 'Ontem escrevi um e-mail longo.'),
      duel('Last week we ___ to the beach.', 'went', ['go'], 'Na semana passada fomos à praia.'),
      duel(
        'She ___ a new phone on Monday.',
        'bought',
        ['buys', 'buy'],
        'Na segunda ela comprou um celular novo.',
      ),
      duel('I ___ the train this morning.', 'took', ['take'], 'Hoje de manhã peguei o trem.'),
      duel(
        'He ___ me the truth last night.',
        'told',
        ['tells', 'tell'],
        'Ontem à noite ele me contou a verdade.',
      ),
      duel('We ___ pizza for dinner yesterday.', 'ate', ['eat'], 'Ontem jantamos pizza.'),
    ],
    builds: [
      { sentence: 'I wrote a letter yesterday.', help: 'Ontem escrevi uma carta.' },
      { sentence: 'We went to the cinema last night.', help: 'Ontem à noite fomos ao cinema.' },
    ],
  },
  'en.was_were': {
    duels: [
      duel('She ___ very happy.', 'was', ['were'], 'Ela estava muito feliz.'),
      duel('They ___ at home last night.', 'were', ['was'], 'Ontem à noite eles estavam em casa.'),
      duel('I ___ tired after work.', 'was', ['were'], 'Eu estava cansado depois do trabalho.'),
      duel('You ___ right!', 'were', ['was'], 'Você tinha razão!'),
      duel('The children ___ in the garden.', 'were', ['was'], 'As crianças estavam no jardim.'),
      duel(
        'My brother ___ a student last year.',
        'was',
        ['were'],
        'No ano passado meu irmão era estudante.',
      ),
      duel('We ___ late for the class.', 'were', ['was'], 'Chegamos atrasados à aula.'),
    ],
    builds: [
      { sentence: 'They were very happy.', help: 'Eles estavam muito felizes.' },
      { sentence: 'I was a student last year.', help: 'No ano passado eu era estudante.' },
    ],
  },
  'en.be_agreement': {
    duels: [
      duel('I ___ a teacher.', 'am', ['is', 'are'], 'Sou professor.'),
      duel('They ___ tired.', 'are', ['is', 'am'], 'Eles estão cansados.'),
      duel('She ___ my sister.', 'is', ['are', 'am'], 'Ela é minha irmã.'),
      duel('We ___ from Brazil.', 'are', ['is', 'am'], 'Somos do Brasil.'),
      duel('It ___ cold today.', 'is', ['are', 'am'], 'Hoje está frio.'),
      duel('You ___ very kind.', 'are', ['is', 'am'], 'Você é muito gentil.'),
    ],
    builds: [
      { sentence: 'We are from Brazil.', help: 'Somos do Brasil.' },
      { sentence: 'She is my best friend.', help: 'Ela é minha melhor amiga.' },
    ],
  },
  'en.third_person_s': {
    duels: [
      duel('She ___ tennis on Sundays.', 'plays', ['play'], 'Ela joga tênis aos domingos.'),
      duel('He ___ in a bank.', 'works', ['work'], 'Ele trabalha num banco.'),
      duel(
        'My mother ___ coffee every morning.',
        'drinks',
        ['drink'],
        'Minha mãe toma café toda manhã.',
      ),
      duel('It ___ a lot in April.', 'rains', ['rain'], 'Chove muito em abril.'),
      duel('They ___ English at school.', 'study', ['studies'], 'Eles estudam inglês na escola.'),
      duel(
        'Tom ___ to music every day.',
        'listens',
        ['listen'],
        'O Tom ouve música todos os dias.',
      ),
      duel('She ___ TV at night.', 'watches', ['watch'], 'Ela assiste TV à noite.'),
    ],
    builds: [
      { sentence: 'He plays the guitar every day.', help: 'Ele toca violão todos os dias.' },
      { sentence: 'She lives in London.', help: 'Ela mora em Londres.' },
    ],
  },
  'en.false_friend': {
    duels: [
      duel(
        '___ the door toward you to open it.',
        'Pull',
        ['Push'],
        'Puxe a porta na sua direção para abrir.',
      ),
      duel('I ___ to travel next year.', 'intend', ['pretend'], 'Pretendo viajar no ano que vem.'),
      duel(
        'My cousins and uncles are my ___.',
        'relatives',
        ['parents'],
        'Meus primos e tios são meus parentes.',
      ),
      duel(
        'That man is very ___. He talks to his plants.',
        'strange',
        ['exquisite'],
        'Aquele homem é muito esquisito. Ele fala com as plantas.',
      ),
      duel('I ___ live in São Paulo.', 'currently', ['actually'], 'Atualmente moro em São Paulo.'),
      duel(
        'I bought a novel at the ___.',
        'bookstore',
        ['library'],
        'Comprei um romance na livraria.',
      ),
      duel(
        'I watch movies with ___ in English.',
        'subtitles',
        ['legends'],
        'Assisto filmes com legendas em inglês.',
      ),
      duel('What is the ___ of the party?', 'date', ['data'], 'Qual é a data da festa?'),
    ],
    builds: [
      { sentence: 'I intend to study tonight.', help: 'Pretendo estudar hoje à noite.' },
      { sentence: 'Pull the door toward you.', help: 'Puxe a porta na sua direção.' },
    ],
  },
  'en.l1_leak': {
    duels: [
      duel('___ name is Lucas.', 'My', ['Meu'], 'Meu nome é Lucas.'),
      duel('Coffee ___ milk, please.', 'with', ['com'], 'Café com leite, por favor.'),
      duel('I am ___ tired.', 'very', ['muito'], 'Estou muito cansado.'),
      duel('This is ___ brother.', 'my', ['meu'], 'Este é meu irmão.'),
      duel('I do ___ eat meat.', 'not', ['não'], 'Eu não como carne.'),
      duel('___ live in Rio.', 'We', ['Nós'], 'Nós moramos no Rio.'),
    ],
    builds: [
      { sentence: 'My name is Lucas.', help: 'Meu nome é Lucas.' },
      { sentence: 'I like coffee with milk.', help: 'Gosto de café com leite.' },
    ],
  },
  'en.twice': {
    duels: [
      duel(
        'I have been to England ___.',
        'twice',
        ['two times'],
        'Já fui à Inglaterra duas vezes.',
      ),
      duel(
        'I go to the gym ___ a week.',
        'twice',
        ['two times'],
        'Vou à academia duas vezes por semana.',
      ),
      duel('I only saw him ___.', 'once', ['one time'], 'Só o vi uma vez.'),
      duel('We meet ___ a month.', 'once', ['one time'], 'A gente se vê uma vez por mês.'),
    ],
    builds: [
      { sentence: 'I have been there twice.', help: 'Já estive lá duas vezes.' },
      { sentence: 'We eat out once a week.', help: 'Comemos fora uma vez por semana.' },
    ],
  },
  'en.article': {
    duels: [
      duel('I am ___ teacher.', 'a', ['(nada)'], 'Sou professor.'),
      duel('I like ___ music.', '(nada)', ['the'], 'Gosto de música.'),
      duel('She is ___ engineer.', 'an', ['(nada)'], 'Ela é engenheira.'),
      duel('___ life is beautiful.', '(nada)', ['The'], 'A vida é bela.'),
      duel('He is ___ doctor.', 'a', ['(nada)'], 'Ele é médico.'),
      duel('I play ___ guitar.', 'the', ['(nada)'], 'Toco violão.'),
    ],
    builds: [
      { sentence: 'I am a doctor.', help: 'Sou médico.' },
      { sentence: 'I love music.', help: 'Adoro música.' },
    ],
  },
  'en.a_an': {
    duels: [
      duel('I eat ___ apple every day.', 'an', ['a'], 'Como uma maçã todo dia.'),
      duel('She has ___ car.', 'a', ['an'], 'Ela tem um carro.'),
      duel('It takes ___ hour.', 'an', ['a'], 'Leva uma hora.'),
      duel(
        'He goes to ___ university in Spain.',
        'a',
        ['an'],
        'Ele estuda numa universidade na Espanha.',
      ),
      duel('I need ___ umbrella.', 'an', ['a'], 'Preciso de um guarda-chuva.'),
      duel('This is ___ easy question.', 'an', ['a'], 'Esta é uma pergunta fácil.'),
    ],
    builds: [
      { sentence: 'I have an orange and a banana.', help: 'Tenho uma laranja e uma banana.' },
      { sentence: 'She is an English teacher.', help: 'Ela é professora de inglês.' },
    ],
  },
  'en.too': {
    duels: [
      duel(
        '— Nice to meet you. — Nice to meet you ___.',
        'too',
        ['also'],
        '— Prazer. — O prazer é meu.',
      ),
      duel('— Have a nice day! — You ___!', 'too', ['also'], '— Tenha um bom dia! — Você também!'),
      duel('— I love you. — I love you ___.', 'too', ['also'], '— Te amo. — Também te amo.'),
      duel('— I am hungry. — Me ___!', 'too', ['also'], '— Estou com fome. — Eu também!'),
    ],
    builds: [
      { sentence: 'Nice to meet you too.', help: 'O prazer é meu.' },
      { sentence: 'I love you too.', help: 'Também te amo.' },
    ],
  },
};

const PROBES: CoachKit['probes'] = {
  // A1: o que primeiro escapa a quem fala português.
  basic: [
    {
      kind: 'choice',
      pattern: 'en.be_agreement',
      sentence: 'They ___ tired.',
      answer: 'are',
      wrong: ['is'],
      help: 'Eles estão cansados.',
    },
    {
      kind: 'choice',
      pattern: 'en.third_person_s',
      sentence: 'She ___ tennis on Sundays.',
      answer: 'plays',
      wrong: ['play'],
      help: 'Ela joga tênis aos domingos.',
    },
    {
      kind: 'choice',
      pattern: 'en.a_an',
      sentence: 'I eat ___ apple every day.',
      answer: 'an',
      wrong: ['a'],
      help: 'Como uma maçã todo dia.',
    },
    {
      kind: 'choice',
      pattern: 'en.false_friend',
      sentence: '___ the door toward you to open it.',
      answer: 'Pull',
      wrong: ['Push'],
      help: 'Puxe a porta na sua direção para abrir.',
    },
    {
      kind: 'choice',
      pattern: 'en.too',
      sentence: '— Nice to meet you. — Nice to meet you ___.',
      answer: 'too',
      wrong: ['also'],
      help: '— Prazer. — O prazer é meu.',
    },
    { kind: 'write', source: 'Meu irmão é alto.', answer: 'My brother is tall.', accepted: [] },
  ],
  // A2 em diante: tempos verbais e decalques.
  intermediate: [
    {
      kind: 'choice',
      pattern: 'en.was_were',
      sentence: 'They ___ at home last night.',
      answer: 'were',
      wrong: ['was'],
      help: 'Ontem à noite eles estavam em casa.',
    },
    {
      kind: 'choice',
      pattern: 'en.perfect_participle',
      sentence: 'She has ___ to the supermarket.',
      answer: 'gone',
      wrong: ['went', 'go'],
      help: 'Ela foi ao supermercado.',
    },
    {
      kind: 'choice',
      pattern: 'en.perfect_time',
      sentence: 'I ___ to Paris two years ago.',
      answer: 'went',
      wrong: ['have gone'],
      help: 'Fui a Paris há dois anos.',
    },
    {
      kind: 'choice',
      pattern: 'en.twice',
      sentence: 'I have been to England ___.',
      answer: 'twice',
      wrong: ['two times'],
      help: 'Já fui à Inglaterra duas vezes.',
    },
    {
      kind: 'choice',
      pattern: 'en.false_friend',
      sentence: 'I ___ to travel next year.',
      answer: 'intend',
      wrong: ['pretend'],
      help: 'Pretendo viajar no ano que vem.',
    },
    {
      kind: 'write',
      source: 'Ontem escrevi um e-mail longo.',
      answer: 'Yesterday I wrote a long email.',
      accepted: ['I wrote a long email yesterday.'],
    },
  ],
};

registerCoachKit('en', 'pt', { catalog: CATALOG, short: SHORT, drills: DRILLS, probes: PROBES });
