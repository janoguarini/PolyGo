// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const PT_FROM_IT_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pti.a1.wt.apresentacao",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a1-u02-l05",
    "title": "Presentati",
    "instructions": "Presentati in portoghese (con dati veri o inventati): saluta, di’ il tuo nome, di dove sei e che cosa fai (studente, professore…).",
    "prompts": [
      "Como você se chama?",
      "De onde você é?"
    ],
    "requirements": [
      {
        "id": "name",
        "label": "Dici il tuo nome (meu nome é…)",
        "kind": "pattern",
        "patterns": [
          [
            "meu",
            "nome",
            "é"
          ]
        ]
      },
      {
        "id": "origin",
        "label": "Dici di dove sei (sou de…)",
        "kind": "pattern",
        "patterns": [
          [
            "sou",
            "de"
          ],
          [
            "sou",
            "do|da"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 3 frasi",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi! Meu nome é Marina. Sou de Córdoba. Eu sou argentina e sou estudante.",
    "checklist": [
      "Saluto all’inizio.",
      "Uso sou per dire di dove sono e che cosa faccio."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pti.a1.wt.familia",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a1-u04-l05",
    "title": "La tua famiglia",
    "instructions": "Descrivi la tua famiglia: chi sono e come si chiamano. Usa meu e minha.",
    "prompts": [
      "Como se chama a sua mãe?",
      "Você tem irmãos?"
    ],
    "requirements": [
      {
        "id": "possessive",
        "label": "Usi meu o minha (meu pai, minha irmã…)",
        "kind": "pattern",
        "patterns": [
          [
            "meu|minha|meus|minhas",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "name",
        "label": "Dici come si chiama qualcuno (se chama…)",
        "kind": "pattern",
        "patterns": [
          [
            "se",
            "chama"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 3 frasi",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "A minha família é pequena. A minha mãe se chama Carla e o meu pai se chama Pedro. Eu tenho uma irmã. Ela tem dez anos.",
    "checklist": [
      "Uso minha con le donne e meu con gli uomini.",
      "Dico come si chiama ognuno."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pti.a1.wt.casa",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a1-u06-l05",
    "title": "La tua casa",
    "instructions": "Descrivi la tua casa o il tuo appartamento: quali stanze ha e che cosa c’è in ognuna.",
    "prompts": [
      "Como é o seu quarto?",
      "O que tem na cozinha?"
    ],
    "requirements": [
      {
        "id": "there-is",
        "label": "Dici che cosa c’è con tem o há",
        "kind": "pattern",
        "patterns": [
          [
            "tem"
          ],
          [
            "há"
          ]
        ]
      },
      {
        "id": "room",
        "label": "Nomini una stanza con no / na (no quarto, na cozinha…)",
        "kind": "pattern",
        "patterns": [
          [
            "no|na",
            "quarto|cozinha|sala|banheiro"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 3 frasi",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "No meu quarto tem uma cama e uma mesa. Na cozinha há uma mesa e quatro cadeiras. Na sala tem um sofá azul.",
    "checklist": [
      "Uso tem o há per dire che cosa c’è.",
      "Uso no e na con le stanze."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pti.a1.wt.rotina",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a1-u08-l05",
    "title": "La tua routine",
    "instructions": "Racconta una tua giornata normale: a che ora ti svegli, che cosa fai la mattina e la sera.",
    "prompts": [
      "Você trabalha?",
      "Você janta em casa?"
    ],
    "requirements": [
      {
        "id": "verbs",
        "label": "Usi almeno un verbo della routine (acordo, trabalho, estudo, janto…)",
        "kind": "pattern",
        "patterns": [
          [
            "acordo|trabalho|estudo|almoço|janto|leio|escrevo|durmo|assisto|tomo"
          ]
        ]
      },
      {
        "id": "time",
        "label": "Dici quando (de manhã, à noite, todo dia…)",
        "kind": "pattern",
        "patterns": [
          [
            "de",
            "manhã"
          ],
          [
            "à",
            "noite"
          ],
          [
            "todo",
            "dia"
          ],
          [
            "sempre"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 3 frasi",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "De manhã eu acordo e tomo café da manhã. Depois eu trabalho em casa. À noite eu janto e leio um livro.",
    "checklist": [
      "Uso i verbi al presente con eu (-o).",
      "Metto in ordine la giornata: de manhã, depois, à noite."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pti.a1.wt.trabalho",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a1-u13-l05",
    "title": "Il tuo lavoro e quello della tua famiglia",
    "instructions": "Racconta che lavoro fai tu e che lavoro fanno altre persone della tua famiglia, e dove lavorano. Usa almeno un verbo al plurale (nós…, eles…).",
    "prompts": [
      "O que você faz?",
      "Onde vocês trabalham?"
    ],
    "requirements": [
      {
        "id": "job",
        "label": "Dici una professione (sou professor, ela é médica…)",
        "kind": "pattern",
        "patterns": [
          [
            "sou|é|são|somos",
            "médico|médica|enfermeiro|enfermeira|engenheiro|engenheira|garçom|garçonete|cozinheiro|cozinheira|motorista|professor|professora|estudante|estudantes|professores|médicos"
          ]
        ]
      },
      {
        "id": "plural",
        "label": "Usi un verbo al plurale (trabalhamos, trabalham, somos, são)",
        "kind": "pattern",
        "patterns": [
          [
            "trabalhamos|trabalham|somos|são"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 3 frasi",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Eu sou engenheira e trabalho em um escritório no centro. O meu pai é motorista de ônibus. A minha mãe e a minha irmã são enfermeiras: elas trabalham à noite.",
    "checklist": [
      "Dico le professioni senza articolo.",
      "Uso un verbo al plurale con nós o eles."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pti.a1.wt.convite",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a1-u16-l05",
    "title": "Un messaggio per uscire",
    "instructions": "Scrivi un breve messaggio a un amico per proporgli un programma: che giorno, dove (ao / à) e come ci andate.",
    "prompts": [
      "Vamos ao cinema?",
      "Como a gente vai?"
    ],
    "requirements": [
      {
        "id": "propose",
        "label": "Proponi un programma con vamos…?",
        "kind": "pattern",
        "patterns": [
          [
            "vamos"
          ]
        ]
      },
      {
        "id": "where",
        "label": "Dici dove con ao o à",
        "kind": "pattern",
        "patterns": [
          [
            "ao|à",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "day",
        "label": "Dici che giorno (no sábado, amanhã…)",
        "kind": "pattern",
        "patterns": [
          [
            "segunda|terça|quarta|quinta|sexta|sábado|domingo|hoje|amanhã"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 3 frasi",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Nina! Vamos ao cinema no sábado? O cinema é perto da estação. A gente vai de metrô. Tchau!",
    "checklist": [
      "Saluto all’inizio e alla fine.",
      "Uso ao con il maschile e à con il femminile."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pti.a1.wt.livre-eu",
    "kind": "free",
    "codes": [],
    "lesson": "pti-a1-u16-final",
    "block": 1,
    "title": "Testo libero: io",
    "instructions": "Scrivi un testo libero su di te: chi sei, la tua famiglia, la tua routine, che cosa ti piace e che cosa fai nel tempo libero. Non c’è una risposta giusta: confronta il tuo testo con il modello e controlla la lista.",
    "prompts": [
      "Quem é você?",
      "O que você gosta de fazer?",
      "O que você faz no fim de semana?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Suggerimento: racconta una cosa che ti piace (gosto de…)",
        "kind": "pattern",
        "patterns": [
          [
            "gosto",
            "de|do|da"
          ]
        ],
        "optional": true
      },
      {
        "id": "state",
        "label": "Suggerimento: di’ come stai oggi (estou…)",
        "kind": "pattern",
        "patterns": [
          [
            "estou"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Suggerimento: circa 40 parole",
        "kind": "min_words",
        "min": 40,
        "optional": true
      }
    ],
    "model": "Oi! Eu sou o Lucas e moro em Rosario. Sou estudante de engenharia. A minha família é pequena: o meu pai, a minha mãe e uma irmã. De manhã eu estudo e à noite eu trabalho em um restaurante. Eu gosto de futebol e de cinema. No fim de semana eu passeio de bicicleta pela cidade. Hoje eu estou cansado, mas feliz!",
    "checklist": [
      "Mi presento e parlo della mia famiglia.",
      "Racconto la mia routine con verbi al presente.",
      "Uso ser per come sono ed estar per come sto."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.fim-de-semana",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a2-u01-l05",
    "title": "Il tuo fine settimana",
    "instructions": "Racconta che cosa hai fatto lo scorso fine settimana (vero o inventato), in ordine, con il pretérito perfeito.",
    "prompts": [
      "Como foi o seu fim de semana?",
      "O que você fez no sábado?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Usi il perfeito (falei, comi, saí, joguei…)",
        "kind": "pattern",
        "patterns": [
          [
            "falei|trabalhei|estudei|joguei|comi|bebi|saí|dormi|assisti|acordei|fui|fiz|tive|estive|viajei|conheci|peguei|cozinhei|passeei|li|vi"
          ]
        ]
      },
      {
        "id": "when",
        "label": "Dici quando (no sábado, ontem, na semana passada…)",
        "kind": "pattern",
        "patterns": [
          [
            "no",
            "sábado|domingo"
          ],
          [
            "ontem"
          ],
          [
            "semana",
            "passada"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 4 frasi",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "O meu fim de semana foi ótimo! No sábado eu joguei futebol com uns amigos e depois a gente comeu uma pizza. No domingo eu dormi até meio-dia. À noite eu assisti a um filme em casa.",
    "checklist": [
      "Uso il perfeito per quello che ho fatto.",
      "Metto in ordine il racconto: no sábado, depois, no domingo."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.viagem",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a2-u02-l05",
    "title": "Un viaggio",
    "instructions": "Racconta un viaggio che hai fatto: dove sei andato, come, che cosa hai visitato e com’è stato.",
    "prompts": [
      "Para onde você foi?",
      "O que você conheceu?",
      "Como foi a viagem?"
    ],
    "requirements": [
      {
        "id": "went",
        "label": "Dici dove sei andato (fui para…, viajei para…)",
        "kind": "pattern",
        "patterns": [
          [
            "fui|viajei",
            "para|a|ao|à"
          ]
        ]
      },
      {
        "id": "visited",
        "label": "Dici che cosa hai visitato (conheci…)",
        "kind": "pattern",
        "patterns": [
          [
            "conheci"
          ]
        ]
      },
      {
        "id": "opinion",
        "label": "Dici com’è stato (foi ótima, foi legal…)",
        "kind": "pattern",
        "patterns": [
          [
            "foi|foram",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 4 frasi",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "No ano passado eu viajei para Salvador com a minha família. A gente foi de avião. Lá eu conheci o centro histórico e comi acarajé. Fez muito calor, mas a viagem foi ótima!",
    "checklist": [
      "Uso bene fui, fiz, tive o estive.",
      "Dico quando ho fatto il viaggio."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.reserva",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a2-u03-l05",
    "title": "Un’email per prenotare",
    "instructions": "Scrivi un’email a una pousada per prenotare una camera: saluta, di’ che cosa vuoi, per quante notti e chiedi che cosa è compreso.",
    "prompts": [
      "Para quantas noites?",
      "O café da manhã está incluído?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Saluti (Olá, Bom dia, Prezados…)",
        "kind": "pattern",
        "patterns": [
          [
            "olá|oi|prezados|prezada|prezado"
          ],
          [
            "bom",
            "dia"
          ],
          [
            "boa",
            "tarde|noite"
          ]
        ]
      },
      {
        "id": "polite",
        "label": "Chiedi con gentilezza (gostaria de…, poderia…)",
        "kind": "pattern",
        "patterns": [
          [
            "gostaria"
          ],
          [
            "poderia"
          ]
        ]
      },
      {
        "id": "room",
        "label": "Dici quale camera (quarto de casal…)",
        "kind": "pattern",
        "patterns": [
          [
            "quarto"
          ]
        ]
      },
      {
        "id": "question",
        "label": "Fai una domanda (…?)",
        "kind": "pattern",
        "patterns": [
          [
            "incluído|incluída|diária|quanto"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 4 frasi",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Bom dia! Eu gostaria de reservar um quarto de casal para três noites, de dez a doze de março. O café da manhã está incluído? Quanto é a diária? Obrigada, Teresa Lima.",
    "checklist": [
      "Saluto e firmo.",
      "Uso gostaria de per chiedere.",
      "Faccio almeno una domanda."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.infancia",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a2-u04-l05",
    "title": "La tua infanzia",
    "instructions": "Racconta com’era la tua vita da bambino: dove abitavi, com’eri e che cosa facevi sempre. Usa l’imperfeito.",
    "prompts": [
      "Onde você morava?",
      "Do que você brincava?"
    ],
    "requirements": [
      {
        "id": "imperfect",
        "label": "Usi l’imperfeito (era, tinha, morava, brincava, ia…)",
        "kind": "pattern",
        "patterns": [
          [
            "era|tinha|morava|brincava|brincávamos|gostava|ia|costumava|estudava|jogava"
          ]
        ]
      },
      {
        "id": "child",
        "label": "Collochi il ricordo nel tempo (quando eu era criança, naquela época…)",
        "kind": "pattern",
        "patterns": [
          [
            "quando",
            "eu",
            "era"
          ],
          [
            "naquela",
            "época"
          ],
          [
            "antigamente"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 4 frasi",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Quando eu era criança, eu morava num bairro pequeno. Eu era tímido e tinha um cachorro. Todo dia eu brincava na rua com os vizinhos. No verão a gente ia à casa dos meus avós.",
    "checklist": [
      "Uso l’imperfeito per abitudini e descrizioni.",
      "Dico dove abitavo e che cosa facevo."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.aconteceu",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a2-u05-l05",
    "title": "Una cosa che ti è successa",
    "instructions": "Racconta una cosa che ti è successa (una sorpresa, un problema, qualcosa di divertente): descrivi la scena con estava e racconta che cosa è successo, con i connettivi.",
    "prompts": [
      "Onde você estava?",
      "O que aconteceu?",
      "E no final?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Descrivi la scena (eu estava…, estava chovendo…)",
        "kind": "pattern",
        "patterns": [
          [
            "estava"
          ]
        ]
      },
      {
        "id": "event",
        "label": "Racconti che cosa è successo con il perfeito (perdi, caí, vi, encontrei…)",
        "kind": "pattern",
        "patterns": [
          [
            "perdi|caí|caiu|vi|ouvi|encontrei|percebi|cheguei|chegou|aconteceu|peguei"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "Usi un connettivo (primeiro, então, de repente, no final…)",
        "kind": "pattern",
        "patterns": [
          [
            "primeiro|então|enquanto|depois"
          ],
          [
            "de",
            "repente"
          ],
          [
            "no",
            "final"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 4 frasi",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ontem eu estava no ônibus e estava chovendo muito. De repente, o ônibus parou. Quando eu desci, percebi que estava sem a minha chave! Então eu liguei para a minha irmã. No final, ela chegou com a chave.",
    "checklist": [
      "Uso estava per la scena.",
      "Uso il perfeito per quello che è successo.",
      "Ordino il racconto con i connettivi."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.convite",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a2-u06-l05",
    "title": "Invitare e rispondere",
    "instructions": "Scrivi due messaggi: uno per invitare un amico (che cosa, quando, dove) e la risposta del tuo amico (accetta o rifiuta con gentilezza).",
    "prompts": [
      "Topa?",
      "Que dia?",
      "Que pena, não posso…"
    ],
    "requirements": [
      {
        "id": "plan",
        "label": "Racconti il programma con vou / vamos + verbo",
        "kind": "pattern",
        "patterns": [
          [
            "vou|vamos|vai",
            "fazer|jantar|sair|almoçar|viajar|comer|assistir|ver|jogar|passear|ficar|ir"
          ]
        ]
      },
      {
        "id": "invite",
        "label": "Inviti (topa?, você quer…?, vamos…?)",
        "kind": "pattern",
        "patterns": [
          [
            "topa"
          ],
          [
            "você",
            "quer"
          ],
          [
            "quer",
            "ir|vir"
          ],
          [
            "vamos"
          ]
        ]
      },
      {
        "id": "answer",
        "label": "Rispondi (com certeza, bora, que pena, combinado…)",
        "kind": "pattern",
        "patterns": [
          [
            "bora|combinado|topo"
          ],
          [
            "com",
            "certeza"
          ],
          [
            "que",
            "pena"
          ],
          [
            "não",
            "posso"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 4 frasi",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Bia! No sábado eu vou fazer um churrasco lá em casa, às duas. Topa?\nQue pena, no sábado eu não posso. Vou viajar com os meus pais. Fica para outro dia!",
    "checklist": [
      "Dico che cosa, quando e dove.",
      "Rispondo con gentilezza."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.candidatura",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a2-u07-l05",
    "title": "Un’email per un tirocinio",
    "instructions": "Scrivi un’email formale per candidarti a un tirocinio: saluto formale, che cosa studi, perché ti interessa e saluto finale formale.",
    "prompts": [
      "O que você estuda?",
      "Por que você quer a vaga?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Saluti in modo formale (Prezados, Prezada…)",
        "kind": "pattern",
        "patterns": [
          [
            "prezados|prezada|prezado"
          ]
        ]
      },
      {
        "id": "studies",
        "label": "Dici che cosa studi (faculdade, curso…)",
        "kind": "pattern",
        "patterns": [
          [
            "faculdade|curso|estudo|estudante"
          ]
        ]
      },
      {
        "id": "goal",
        "label": "Dici che cosa vuoi (gostaria de…, pretendo…)",
        "kind": "pattern",
        "patterns": [
          [
            "gostaria"
          ],
          [
            "pretendo"
          ]
        ]
      },
      {
        "id": "closing",
        "label": "Ti congedi in modo formale (Atenciosamente)",
        "kind": "pattern",
        "patterns": [
          [
            "atenciosamente"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 4 frasi",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Prezada equipe, eu sou estudante de administração na faculdade e gostaria de me candidatar à vaga de estágio. Eu mandei o meu currículo. Pretendo trabalhar numa empresa grande depois do curso. Atenciosamente, Ana Souza.",
    "checklist": [
      "Uso un registro formale: prezados, atenciosamente.",
      "Spiego che cosa studio e che cosa voglio."
    ],
    "glossary": [
      {
        "term": "candidatar",
        "meaning": "candidarsi"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.conselhos",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a2-u08-l05",
    "title": "Consigli per la salute",
    "instructions": "Un amico ha il raffreddore. Scrivigli un messaggio: chiedigli come sta e dagli almeno due consigli con l’imperativo.",
    "prompts": [
      "Como você está?",
      "Você está com febre?"
    ],
    "requirements": [
      {
        "id": "imperative",
        "label": "Dai consigli con l’imperativo (tome, beba, descanse, evite…)",
        "kind": "pattern",
        "patterns": [
          [
            "tome|beba|descanse|evite|coma|durma|fique|marque"
          ]
        ]
      },
      {
        "id": "negative",
        "label": "Dai un consiglio al negativo (não tome…, não saia…)",
        "kind": "pattern",
        "patterns": [
          [
            "não",
            "tome|beba|coma|saia|trabalhe|vá"
          ]
        ],
        "optional": true
      },
      {
        "id": "wish",
        "label": "Ti congedi augurando una pronta guarigione (melhoras!)",
        "kind": "pattern",
        "patterns": [
          [
            "melhoras"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 4 frasi",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Pedro! Você está com febre? Descanse em casa e beba muita água. Não tome café à noite. Se a dor de garganta continuar, tome um remédio. Melhoras!",
    "checklist": [
      "Uso l’imperativo con você (-e / -a).",
      "Mi congedo con melhoras."
    ],
    "glossary": [
      {
        "term": "saia",
        "meaning": "esci / non uscire (imperativo di sair)"
      },
      {
        "term": "continuar",
        "meaning": "continuare"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.recomendacao",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a2-u09-l05",
    "title": "Consiglia un negozio o un prodotto",
    "instructions": "Consiglia a qualcuno un negozio, un ristorante o un prodotto: confrontalo con un altro e di’ perché è il migliore.",
    "prompts": [
      "Qual é o melhor?",
      "Por quê?"
    ],
    "requirements": [
      {
        "id": "compare",
        "label": "Fai paragoni (mais… do que, menos… do que, tão… quanto)",
        "kind": "pattern",
        "patterns": [
          [
            "mais|menos",
            "<WORD>",
            "do|que"
          ],
          [
            "tão",
            "<WORD>",
            "quanto"
          ]
        ]
      },
      {
        "id": "best",
        "label": "Dici qual è il migliore (o melhor, o mais…)",
        "kind": "pattern",
        "patterns": [
          [
            "o|a",
            "melhor|mais|pior"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 4 frasi",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Eu recomendo a loja do centro. As roupas lá são mais baratas do que no shopping e a qualidade é tão boa quanto. Os vendedores são muito simpáticos. Para mim, é a melhor loja da cidade!",
    "checklist": [
      "Confronto due cose.",
      "Do un motivo con porque o con degli esempi."
    ],
    "glossary": [
      {
        "term": "recomendo",
        "meaning": "consiglio"
      },
      {
        "term": "shopping",
        "meaning": "centro commerciale"
      },
      {
        "term": "qualidade",
        "meaning": "qualità"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.mensagem",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a2-u10-l05",
    "title": "Un messaggio a un amico",
    "instructions": "Scrivi un messaggio a un amico: raccontagli che ti si è scaricato il cellulare o che hai dimenticato la password, e chiedigli di chiamarti o di mandarti qualcosa.",
    "prompts": [
      "O que aconteceu?",
      "O que você quer?"
    ],
    "requirements": [
      {
        "id": "pronoun",
        "label": "Usi me o te prima del verbo (me manda, te ligo…)",
        "kind": "pattern",
        "patterns": [
          [
            "me|te",
            "manda|mando|liga|ligo|ajuda|ajudo|mandar|ligar"
          ]
        ]
      },
      {
        "id": "tech",
        "label": "Nomini qualcosa di tecnologia (celular, senha, carregador…)",
        "kind": "pattern",
        "patterns": [
          [
            "celular|senha|carregador|computador|aplicativo|mensagem|áudio|zap|tela"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 3 frasi",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Gui! O meu celular está sem bateria e esqueci o carregador em casa. Me manda o endereço da festa por e-mail? Te ligo à noite!",
    "checklist": [
      "Uso me e te prima del verbo.",
      "Spiego il problema e chiedo qualcosa."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.opiniao",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-a2-u12-l05",
    "title": "La tua opinione",
    "instructions": "Rispondi in un forum: è meglio abitare in centro o in un quartiere tranquillo? Dai la tua opinione, un motivo e qualcosa su cui sei o non sei d’accordo.",
    "prompts": [
      "O que você acha?",
      "Por quê?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Dai la tua opinione (acho que…, na minha opinião…)",
        "kind": "pattern",
        "patterns": [
          [
            "acho",
            "que"
          ],
          [
            "na",
            "minha",
            "opinião"
          ]
        ]
      },
      {
        "id": "agree",
        "label": "Dici se sei d’accordo (concordo, discordo)",
        "kind": "pattern",
        "patterns": [
          [
            "concordo|discordo"
          ]
        ]
      },
      {
        "id": "reason",
        "label": "Dai un motivo (porque…)",
        "kind": "pattern",
        "patterns": [
          [
            "porque"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 4 frasi",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Na minha opinião, morar num bairro tranquilo é melhor. Concordo que o centro é prático, porque tudo é perto. Mas acho que o barulho é um problema. No bairro eu durmo melhor e vale a pena!",
    "checklist": [
      "Do la mia opinione e un motivo.",
      "Dico con che cosa sono d’accordo e con che cosa no."
    ],
    "glossary": [
      {
        "term": "prático",
        "meaning": "pratico"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.livre-viagem",
    "kind": "free",
    "codes": [],
    "lesson": "pti-a2-u06-final",
    "block": 1,
    "title": "Testo libero: organizzare un viaggio",
    "instructions": "Scrivi a un amico per organizzare un viaggio insieme: dove andrete, come, dove alloggerete e che cosa farete. Non c’è una risposta giusta: confronta con il modello e controlla la lista.",
    "prompts": [
      "Para onde a gente vai?",
      "Onde a gente vai ficar?",
      "O que a gente vai fazer?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Suggerimento: usa vou / vamos + verbo",
        "kind": "pattern",
        "patterns": [
          [
            "vou|vamos|vai",
            "<WORD>"
          ]
        ],
        "optional": true
      },
      {
        "id": "stay",
        "label": "Suggerimento: di’ dove alloggiate (pousada, hotel…)",
        "kind": "pattern",
        "patterns": [
          [
            "pousada|hotel|quarto"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Suggerimento: circa 50 parole",
        "kind": "min_words",
        "min": 50,
        "optional": true
      }
    ],
    "model": "Oi, Carol! Vamos fazer uma viagem para Salvador em julho? A gente pode ir de avião: o voo é rápido. Eu vi uma pousada perto da praia com café da manhã incluído e a diária não é cara. Lá a gente vai visitar o Pelourinho, comer acarajé e ir à praia todo dia. Topa? Eu posso fazer a reserva amanhã!",
    "checklist": [
      "Propongo la destinazione, il mezzo di trasporto e l’alloggio.",
      "Uso vou / vamos + verbo per i programmi.",
      "Finisco con una domanda per il mio amico."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pti.a2.wt.livre-acontecimento",
    "kind": "free",
    "codes": [],
    "lesson": "pti-a2-u12-final",
    "block": 2,
    "title": "Testo libero: un giorno che non dimentichi",
    "instructions": "Racconta un giorno importante della tua vita (vero o inventato): com’era la tua vita in quel periodo, che cosa è successo, come ti sei sentito e che cosa ne pensi oggi. Non c’è una risposta giusta: confronta il tuo testo con il modello e controlla la lista.",
    "prompts": [
      "Quando foi?",
      "O que aconteceu?",
      "O que você acha hoje?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Suggerimento: combina l’imperfeito (era, tinha) e il pretérito perfeito (fui, conheci)",
        "kind": "pattern",
        "patterns": [
          [
            "era|tinha|morava|estava"
          ],
          [
            "falei|trabalhei|estudei|joguei|comi|bebi|saí|dormi|assisti|acordei|fui|fiz|tive|estive|viajei|conheci|peguei|cozinhei|passeei|li|vi"
          ]
        ],
        "optional": true
      },
      {
        "id": "opinion",
        "label": "Suggerimento: chiudi con la tua opinione (acho que…)",
        "kind": "pattern",
        "patterns": [
          [
            "acho",
            "que"
          ],
          [
            "na",
            "minha",
            "opinião"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Suggerimento: circa 60 parole",
        "kind": "min_words",
        "min": 60,
        "optional": true
      }
    ],
    "model": "Há dez anos eu morava em Rosario e era estudante. Naquela época eu era muito tímido. Um dia, uma amiga me convidou para uma festa. Primeiro eu não queria ir, mas no final eu fui. Lá eu conheci a Marina, que hoje é a minha esposa! Eu me sentia nervoso, mas a gente conversou a noite toda. Acho que foi o dia mais importante da minha vida.",
    "checklist": [
      "Uso l’imperfeito per la scena e il pretérito perfeito per quello che è successo.",
      "Metto in ordine il racconto con i connettivi.",
      "Chiudo con quello che penso oggi."
    ],
    "glossary": [
      {
        "term": "convidou",
        "meaning": "ha invitato"
      },
      {
        "term": "conversou",
        "meaning": "ha chiacchierato"
      },
      {
        "term": "esposa",
        "meaning": "la moglie"
      },
      {
        "term": "nervoso",
        "meaning": "nervoso"
      },
      {
        "term": "importante",
        "meaning": "importante"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.experiencia",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-b1-u01-l05",
    "title": "Un’esperienza indimenticabile",
    "instructions": "Racconta un’esperienza indimenticabile della tua vita (vera o inventata): dov’è stata, che cosa hai fatto per la prima volta, che cosa ti ha sorpreso e se la vuoi ripetere. Usa il perfeito e almeno uno di questi marcatori: já, nunca, pela primeira vez.",
    "prompts": [
      "Qual foi a experiência mais emocionante da sua vida?",
      "O que você fez pela primeira vez?",
      "O que te surpreendeu?"
    ],
    "requirements": [
      {
        "id": "perfeito",
        "label": "Usi il perfeito (fui, fiz, experimentei, conheci…)",
        "kind": "pattern",
        "patterns": [
          [
            "fui|foi|fiz|fez|comi|vi|conheci|viajei|morei|experimentei|andei|aprendi|assisti|realizei|corri|estive|tive|passei|gostei|adorei"
          ]
        ]
      },
      {
        "id": "marker",
        "label": "Usi já, nunca o pela primeira vez",
        "kind": "pattern",
        "patterns": [
          [
            "já"
          ],
          [
            "nunca"
          ],
          [
            "pela",
            "primeira",
            "vez"
          ]
        ]
      },
      {
        "id": "feeling",
        "label": "Dici com’è stata (inesquecível, emocionante, me surpreendeu…)",
        "kind": "pattern",
        "patterns": [
          [
            "inesquecível|emocionante|surpreendeu"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 5 frasi",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "A experiência mais emocionante da minha vida foi uma viagem para Salvador, no ano passado. Andei de avião pela primeira vez. Em Salvador, experimentei acarajé e assisti a duas aulas de capoeira. A cidade me surpreendeu: as pessoas são muito simpáticas. Foi inesquecível e nunca mais quero passar as férias em casa!",
    "checklist": [
      "Uso il perfeito per i fatti (fui, experimentei, assisti).",
      "Uso já, nunca o pela primeira vez come in portoghese, senza tempo composto (anche dove in italiano direi “sono stato”, “ho visto”).",
      "Non uso tenho feito per una cosa che ho fatto una sola volta."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.passatempo",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-b1-u02-l05",
    "title": "Il tuo passatempo",
    "instructions": "Scrivi del tuo passatempo preferito (vero o inventato): che cos’è, da quanto tempo lo fai (faz … que), quando lo fai di solito (costumo…) e che cosa stai facendo ultimamente (estou / ando + gerundio). Se vuoi, racconta anche qualcosa che hai cominciato, smesso o ripreso a fare.",
    "prompts": [
      "Qual é o seu passatempo favorito?",
      "Faz quanto tempo que você faz isso?",
      "O que você tem feito ultimamente?"
    ],
    "requirements": [
      {
        "id": "costumo",
        "label": "Dici che cosa fai di solito (costumo…)",
        "kind": "pattern",
        "patterns": [
          [
            "costumo|costuma|costumamos"
          ]
        ]
      },
      {
        "id": "since",
        "label": "Dici da quanto tempo (faz … que / há … que)",
        "kind": "pattern",
        "patterns": [
          [
            "faz|há",
            "<WORD>",
            "anos|ano|meses|mês|semanas|semana|dias|tempo",
            "que"
          ],
          [
            "faz|há",
            "tempo",
            "que"
          ]
        ]
      },
      {
        "id": "gerund",
        "label": "Usi estar, andar o continuar + gerundio (estou treinando, ando desenhando…)",
        "kind": "pattern",
        "patterns": [
          [
            "estou|ando|continuo|está|anda|continua|estamos|andamos",
            "treinando|correndo|desenhando|tocando|estudando|lendo|nadando|dormindo|trabalhando|jogando|dançando|cozinhando|fazendo|ouvindo|assistindo|andando"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 5 frasi",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "O meu passatempo favorito é correr. Faz três anos que eu corro no parque. Costumo treinar de manhã, antes do trabalho. Ultimamente ando correndo mais, porque me inscrevi numa corrida de dez quilômetros. Também comecei a fazer natação para relaxar.",
    "checklist": [
      "Uso costumo + infinito (costumo treinar), non il gerundio.",
      "Uso estar o andar + gerundio (ando correndo), mai estar a + infinito.",
      "Scrivo faz + tempo + que + presente (faz três anos que eu corro)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.historia",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-b1-u03-l05",
    "title": "Un aneddoto divertente",
    "instructions": "Racconta un aneddoto divertente (vero o inventato) in ordine: dov’eri, che cosa è successo e com’è finita. Di’ che cosa era già successo prima con tinha + participio (tinha saído, tinha esquecido) e metti in ordine i fatti con i connettivi (assim que, naquele momento, logo depois, até que enfim, no final).",
    "prompts": [
      "O que aconteceu com você?",
      "Onde você estava?",
      "Como foi o final da história?"
    ],
    "requirements": [
      {
        "id": "pluperfect",
        "label": "Usi tinha + participio (tinha saído, tinha esquecido…)",
        "kind": "pattern",
        "patterns": [
          [
            "tinha|tinham",
            "saído|esquecido|passado|começado|chegado|perdido|feito|marcado|errado|resolvido|desligado|comprado|terminado|acabado|ido|visto|dito|ligado|deixado|levado|pegado|comido|saido"
          ],
          [
            "tinha|tinham",
            "já",
            "saído|esquecido|passado|começado|chegado|perdido|feito|marcado|errado|resolvido|desligado|comprado|terminado|acabado|ido|visto|dito|ligado|deixado|levado|pegado|comido|saido"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "Metti in ordine il racconto con un connettivo (assim que, naquele momento, logo depois, até que enfim…)",
        "kind": "pattern",
        "patterns": [
          [
            "assim",
            "que"
          ],
          [
            "naquele",
            "momento"
          ],
          [
            "logo",
            "depois"
          ],
          [
            "finalmente"
          ],
          [
            "até",
            "que",
            "enfim"
          ],
          [
            "de",
            "repente"
          ],
          [
            "no",
            "final"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 5 frasi",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Aconteceu comigo uma coisa muito engraçada no ano passado. Eu tinha marcado um almoço com a minha chefe num restaurante no centro. Assim que cheguei, me dei conta de que eu tinha esquecido a carteira em casa. Naquele momento, fiquei com vergonha e liguei para o meu irmão. Logo depois, a minha chefe chegou e pagou o almoço. Que mico! No final, a gente riu muito da história.",
    "checklist": [
      "Uso tinha + participio per quello che era già successo (tinha esquecido, tinha marcado), anche dove in italiano userei “essere”.",
      "Metto in ordine i fatti con i connettivi: assim que, naquele momento, logo depois, no final.",
      "Uso esquecer, rir ed errar senza pronome: eu esqueci, eu ri, eu errei."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.metas",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-b1-u04-l05",
    "title": "I tuoi obiettivi",
    "instructions": "Scrivi dei tuoi obiettivi per i prossimi anni (veri o inventati): che cosa vuoi ottenere, che cosa farai quando succederà qualcosa o se ci riuscirai (quando / se + futuro do subjuntivo) e quando (daqui a…, algum dia). Usa il futuro (farei, terei, poderei…).",
    "prompts": [
      "Quais são as suas metas?",
      "O que você vai fazer quando terminar a faculdade?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Usi il futuro semplice (farei, terei, poderei, trabalharei…)",
        "kind": "pattern",
        "patterns": [
          [
            "farei|fará|faremos|trarei|trará|terei|terá|teremos|poderei|poderá|poderemos|direi|serei|será|estarei|estará|irei|morarei|morará|viajarei|viajará|trabalharei|trabalhará|estudarei|economizarei|conseguirei|comprarei|mudarei|visitarei|falarei|falará"
          ]
        ]
      },
      {
        "id": "subjunctive",
        "label": "Usi quando o se + futuro do subjuntivo (quando eu tiver…, se eu conseguir…)",
        "kind": "pattern",
        "patterns": [
          [
            "quando|se",
            "tiver|tivermos|tiverem|puder|pudermos|quiser|fizer|for|formos|der|estiver|souber|terminar|terminarmos|conseguir|conseguirmos|economizar|mudar|morar|viajar|estudar|trabalhar|voltar|sair|chegar|visitar"
          ],
          [
            "quando|se",
            "eu|você|ele|ela|nós|vocês|eles|elas",
            "tiver|tivermos|tiverem|puder|pudermos|quiser|fizer|for|formos|der|estiver|souber|terminar|terminarmos|conseguir|conseguirmos|economizar|mudar|morar|viajar|estudar|trabalhar|voltar|sair|chegar|visitar"
          ],
          [
            "quando|se",
            "a",
            "gente",
            "tiver|tivermos|tiverem|puder|pudermos|quiser|fizer|for|formos|der|estiver|souber|terminar|terminarmos|conseguir|conseguirmos|economizar|mudar|morar|viajar|estudar|trabalhar|voltar|sair|chegar|visitar"
          ],
          [
            "assim",
            "que",
            "tiver|tivermos|tiverem|puder|pudermos|quiser|fizer|for|formos|der|estiver|souber|terminar|terminarmos|conseguir|conseguirmos|economizar|mudar|morar|viajar|estudar|trabalhar|voltar|sair|chegar|visitar"
          ],
          [
            "assim",
            "que",
            "eu|você|ele|ela|nós",
            "tiver|tivermos|tiverem|puder|pudermos|quiser|fizer|for|formos|der|estiver|souber|terminar|terminarmos|conseguir|conseguirmos|economizar|mudar|morar|viajar|estudar|trabalhar|voltar|sair|chegar|visitar"
          ]
        ]
      },
      {
        "id": "time",
        "label": "Dici quando con daqui a o algum dia",
        "kind": "pattern",
        "patterns": [
          [
            "daqui",
            "a"
          ],
          [
            "algum",
            "dia"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 5 frasi",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Tenho três metas para o futuro. Primeiro, vou economizar dinheiro todo mês. Quando eu terminar a faculdade, farei um estágio numa empresa grande. Se eu conseguir um bom salário, vou mudar de casa. Daqui a cinco anos, poderei viajar para a Argentina. Algum dia, terei uma casa perto da praia!",
    "checklist": [
      "Uso il futuro per obiettivi e promesse (farei, terei, poderei) o ir + infinito (vou economizar).",
      "Dopo quando e se uso il futuro do subjuntivo, mai il presente né il futuro: quando eu tiver, se eu conseguir.",
      "Dico quando con daqui a + tempo o algum dia."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.daqui-a-dez-anos",
    "kind": "free",
    "codes": [],
    "lesson": "pti-b1-u04-final",
    "block": 1,
    "title": "Scrittura libera: la tua vita tra dieci anni",
    "instructions": "Immagina la tua vita tra dieci anni: dove vivrai, che cosa farai, con chi starai e che cosa sarà diverso. Di’ che cosa farai quando succederanno certe cose. Non c’è una risposta giusta: confronta il tuo testo con il modello e controlla la lista di verifica.",
    "prompts": [
      "Onde você vai morar daqui a dez anos?",
      "O que você vai fazer quando tiver mais tempo?",
      "Qual é a sua maior meta?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Suggerimento: usa il futuro (terei, morarei, poderei…)",
        "kind": "pattern",
        "patterns": [
          [
            "farei|fará|faremos|trarei|trará|terei|terá|teremos|poderei|poderá|poderemos|direi|serei|será|estarei|estará|irei|morarei|morará|viajarei|viajará|trabalharei|trabalhará|estudarei|economizarei|conseguirei|comprarei|mudarei|visitarei|falarei|falará"
          ]
        ],
        "optional": true
      },
      {
        "id": "subjunctive",
        "label": "Suggerimento: di’ che cosa farai quando succederà qualcosa (quando eu tiver…, se eu conseguir…)",
        "kind": "pattern",
        "patterns": [
          [
            "quando|se",
            "tiver|tivermos|tiverem|puder|pudermos|quiser|fizer|for|formos|der|estiver|souber|terminar|terminarmos|conseguir|conseguirmos|economizar|mudar|morar|viajar|estudar|trabalhar|voltar|sair|chegar|visitar"
          ],
          [
            "quando|se",
            "eu|você|ele|ela|nós|vocês|eles|elas",
            "tiver|tivermos|tiverem|puder|pudermos|quiser|fizer|for|formos|der|estiver|souber|terminar|terminarmos|conseguir|conseguirmos|economizar|mudar|morar|viajar|estudar|trabalhar|voltar|sair|chegar|visitar"
          ],
          [
            "quando|se",
            "a",
            "gente",
            "tiver|tivermos|tiverem|puder|pudermos|quiser|fizer|for|formos|der|estiver|souber|terminar|terminarmos|conseguir|conseguirmos|economizar|mudar|morar|viajar|estudar|trabalhar|voltar|sair|chegar|visitar"
          ]
        ],
        "optional": true
      },
      {
        "id": "time",
        "label": "Suggerimento: di’ quando (daqui a…, algum dia)",
        "kind": "pattern",
        "patterns": [
          [
            "daqui",
            "a"
          ],
          [
            "algum",
            "dia"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Suggerimento: circa 80 parole",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Daqui a dez anos, terei trinta e cinco anos. Acho que vou morar em Curitiba, num apartamento perto de um parque, porque lá a vida é mais tranquila. Trabalharei numa empresa grande e poderei falar português muito bem. Quando eu tiver filhos, vou sair menos à noite, mas farei viagens com eles para a praia todo verão. Aos domingos, farei um almoço grande para toda a família. Não sei se vou conseguir tudo, mas a minha meta é clara: algum dia terei a vida que eu quero.",
    "checklist": [
      "Uso il futuro per quello che immagino (terei, trabalharei, poderei) e anche ir + infinito (vou morar).",
      "Uso quando / se + futuro do subjuntivo per quello che dipende da un’altra cosa (quando eu tiver filhos…).",
      "Dico quando (daqui a dez anos, algum dia) e do un motivo con porque."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.candidatura",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-b1-u05-l05",
    "title": "Un’e-mail formale per candidarti",
    "instructions": "Scrivi un’e-mail formale per candidarti a un posto di lavoro o a una borsa di studio (con dati veri o inventati). Apri con Prezado / Prezada, di’ perché scrivi (venho por meio deste e-mail…), che cosa hai studiato e che esperienza hai, di’ che cosa speri con espero que + congiuntivo e chiudi con Atenciosamente. Dai del Lei con o senhor / a senhora e non inserire dati di contatto reali.",
    "prompts": [
      "A qual cargo você quer se candidatar?",
      "O que você estudou?",
      "O que você espera?"
    ],
    "glossary": [
      {
        "term": "turismo",
        "meaning": "turismo"
      }
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Apri con Prezado o Prezada (Prezada senhora,…)",
        "kind": "pattern",
        "patterns": [
          [
            "prezado|prezada|prezados|prezadas"
          ]
        ]
      },
      {
        "id": "purpose",
        "label": "Dici perché scrivi (venho por meio deste e-mail…)",
        "kind": "pattern",
        "patterns": [
          [
            "venho",
            "por",
            "meio"
          ]
        ]
      },
      {
        "id": "subjunctive",
        "label": "Usi un desiderio o una necessità + que (espero que, quero que, é importante que, é preciso que…)",
        "kind": "pattern",
        "patterns": [
          [
            "espero",
            "que"
          ],
          [
            "quero",
            "que"
          ],
          [
            "importante",
            "que"
          ],
          [
            "preciso",
            "que"
          ]
        ]
      },
      {
        "id": "closing",
        "label": "Chiudi con Atenciosamente",
        "kind": "pattern",
        "patterns": [
          [
            "atenciosamente"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 5 frasi",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Prezada senhora, venho por meio deste e-mail me candidatar ao cargo de recepcionista no seu hotel. Eu me formei em turismo em Salvador e tenho dois anos de experiência com clientes. Falo inglês e espanhol e posso trabalhar no turno da noite. Espero que a senhora me ligue para uma entrevista. Obrigada pela atenção. Atenciosamente, Juliana.",
    "checklist": [
      "Apro con Prezado / Prezada + virgola e chiudo con Atenciosamente.",
      "Do del Lei con o senhor / a senhora per tutto il testo: no seu hotel, a senhora.",
      "Dopo espero que o é importante que, il verbo va al congiuntivo (ligue, possa, tenha)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.conselhos-viagem",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-b1-u06-l05",
    "title": "Consigli per un visitatore",
    "instructions": "Un amico verrà a visitare la tua città (o una città del Brasile che conosci). Scrivigli dei consigli: quali posti gli consigli (recomendo que + congiuntivo), che cosa fare se va da qualche parte o se può (se você for…, se puder…) e che cosa è educato o scortese. Usa você.",
    "prompts": [
      "Qual destino você recomenda?",
      "O que é melhor fazer?",
      "Se ele for, o que ele deve provar?"
    ],
    "requirements": [
      {
        "id": "recommend",
        "label": "Consigli con recomendo que, sugiro que o é melhor que",
        "kind": "pattern",
        "patterns": [
          [
            "recomendo",
            "que"
          ],
          [
            "sugiro",
            "que"
          ],
          [
            "melhor",
            "que"
          ]
        ]
      },
      {
        "id": "future-subjunctive",
        "label": "Usi se o quando + futuro do subjuntivo (se você for, se puder, quando você chegar…)",
        "kind": "pattern",
        "patterns": [
          [
            "se",
            "você",
            "for|puder|quiser|tiver"
          ],
          [
            "se",
            "for|puder|quiser|tiver|der"
          ],
          [
            "quando",
            "você",
            "for|chegar|tiver|puder"
          ],
          [
            "quando",
            "chegar"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 5 frasi",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Gustavo! Recomendo que você visite o Pelourinho de manhã, quando tem menos gente. Se você for à feira, pechinche um pouco: lá pode. Prove o acarajé, que é uma tradição da cidade. Se puder, faça um passeio de barco no fim da tarde. E não deixe de cumprimentar todo mundo: aqui é muito educado!",
    "checklist": [
      "Dopo recomendo que, sugiro que o é melhor que, il verbo va al congiuntivo (visite, faça, vá).",
      "Dopo se o quando con valore futuro uso il futuro do subjuntivo (for, puder, chegar), non il presente.",
      "Do consigli con l’imperativo: prove, leve, não deixe de…"
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.conselhos-saude",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-b1-u07-l05",
    "title": "Consigli per un amico stressato",
    "instructions": "Un amico è molto stressato ed esausto. Scrivigli un messaggio (con dati veri o inventati): reagisci a quello che gli succede (sinto muito que, tenho medo que, fico feliz que…), dagli consigli con você deveria, seria melhor o no seu lugar, eu… e salutalo con affetto.",
    "prompts": [
      "Como está o seu amigo?",
      "O que ele deveria fazer?",
      "O que você faria no lugar dele?"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "Dai un consiglio con deveria o seria melhor",
        "kind": "pattern",
        "patterns": [
          [
            "deveria|deveriam"
          ],
          [
            "seria",
            "melhor"
          ]
        ]
      },
      {
        "id": "lugar",
        "label": "Dici che cosa faresti tu (no seu lugar, eu…)",
        "kind": "pattern",
        "patterns": [
          [
            "no",
            "seu",
            "lugar"
          ]
        ]
      },
      {
        "id": "feeling",
        "label": "Reagisci con un’emozione + que (fico feliz que, tenho medo que, sinto muito que…)",
        "kind": "pattern",
        "patterns": [
          [
            "fico",
            "feliz",
            "que"
          ],
          [
            "tenho",
            "medo",
            "que|de"
          ],
          [
            "sinto",
            "muito",
            "que"
          ],
          [
            "me",
            "preocupa",
            "que"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 5 frasi",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Caio! Sinto muito que você esteja tão esgotado. Você deveria dormir mais e fazer exercício. No seu lugar, eu iria à academia duas vezes por semana. Também seria melhor sair do escritório mais cedo. Tenho medo que você fique doente. Se cuida, tá? Um abraço!",
    "checklist": [
      "Do consigli con deveria, seria melhor e no seu lugar + condizionale (iria, faria).",
      "Dopo sinto muito que, tenho medo que o fico feliz que, il verbo va al congiuntivo (esteja, fique).",
      "Saluto con affetto (Se cuida!, Um abraço!)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.aplicativo",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-b1-u08-l05",
    "title": "Consiglia un’app",
    "instructions": "Consiglia un’app che usi (vera o inventata): di’ che cos’è, che pregi e difetti ha e perché i tuoi amici dovrebbero usarla. Usa i relativi (que, o que, onde…) e l’infinito personale (para a gente…, é importante vocês…).",
    "prompts": [
      "Qual é o seu aplicativo favorito?",
      "O que ele tem de bom?",
      "Por que vocês deveriam baixar esse aplicativo?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Usi un relativo (um aplicativo que…, o que…, onde…)",
        "kind": "pattern",
        "patterns": [
          [
            "aplicativo|app",
            "que"
          ],
          [
            "o",
            "que"
          ],
          [
            "onde"
          ],
          [
            "qual",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "personal",
        "label": "Usi l’infinito personale (para a gente…, é importante vocês…)",
        "kind": "pattern",
        "patterns": [
          [
            "para",
            "a",
            "gente"
          ],
          [
            "para",
            "vocês"
          ],
          [
            "importante",
            "vocês"
          ],
          [
            "de",
            "vocês"
          ]
        ]
      },
      {
        "id": "recommend",
        "label": "Consigli l’app (vale a pena, vocês deveriam…)",
        "kind": "pattern",
        "patterns": [
          [
            "vale",
            "a",
            "pena"
          ],
          [
            "deveria|deveriam"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 5 frasi",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "O meu aplicativo favorito é o Falô. É um aplicativo que tem aulas curtas, áudios e videochamadas com professores. O que eu mais gosto é que ele é simples. Também dá para compartilhar a nota da semana nas redes sociais. O único problema é a bateria: preciso carregar o celular duas vezes por dia. Vocês deveriam baixar o Falô para a gente estudar juntos. Vale a pena!",
    "checklist": [
      "Collego le idee con que, o que e onde (um aplicativo que tem…, o que eu mais gosto…).",
      "Con vocês, l’infinito prende -em (é importante vocês atualizarem); con a gente, non cambia (para a gente estudar).",
      "Dico i pregi, i difetti e perché ne vale la pena."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.tecnologia",
    "kind": "free",
    "codes": [],
    "lesson": "pti-b1-u08-final",
    "block": 2,
    "title": "Scrittura libera: la tecnologia nella tua vita",
    "instructions": "Scrivi della tecnologia nella tua vita: quali apparecchi e app usi, come parli con la tua famiglia e i tuoi amici, che cosa pubblichi o condividi sui social e che cosa ti preoccupa. Non c’è una risposta giusta: confronta il tuo testo con il modello e ripassa la lista di controllo.",
    "prompts": [
      "Quais aparelhos você tem?",
      "Como você fala com a sua família e os seus amigos?",
      "O que você gosta de postar nas redes sociais?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Suggerimento: collega le idee con que, onde o o que (o aplicativo que…, o que me preocupa…)",
        "kind": "pattern",
        "patterns": [
          [
            "o",
            "que"
          ],
          [
            "onde"
          ],
          [
            "aplicativo|aparelho|celular|computador|redes|pessoas",
            "que"
          ]
        ],
        "optional": true
      },
      {
        "id": "opinion",
        "label": "Suggerimento: da’ la tua opinione o di’ che cosa ti preoccupa (acho que…, me preocupa que…, fico feliz que…)",
        "kind": "pattern",
        "patterns": [
          [
            "acho",
            "que"
          ],
          [
            "me",
            "preocupa"
          ],
          [
            "fico",
            "feliz"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Suggerimento: circa 90 parole",
        "kind": "min_words",
        "min": 90,
        "optional": true
      }
    ],
    "model": "A tecnologia é muito importante na minha vida. Todo dia eu falo com a minha família por videochamada, porque os meus pais moram em Córdoba. No trabalho, eu preciso salvar os arquivos no computador e compartilhar os links com a equipe. Gosto de postar fotos das minhas viagens nas redes sociais, mas não compartilho tudo. O que me preocupa é o tempo: acho que fico muito no celular, e quanto mais eu fico no celular, pior eu durmo. Por isso, agora procuro um aplicativo que desligue o celular às dez da noite.",
    "checklist": [
      "Collego le mie idee con que, onde e o que.",
      "Uso il congiuntivo dopo procuro um aplicativo que… (que desligue, que seja).",
      "Dico che cosa mi preoccupa o che cosa ne penso (o que me preocupa é…, acho que…)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.bairro",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-b1-u09-l05",
    "title": "Il tuo quartiere e l’ambiente",
    "instructions": "Descrivi il tuo quartiere (vero o inventato) e l’ambiente: che cosa si fa con la spazzatura, quali problemi ci sono e che cosa ne pensi. Usa il se impersonale (aqui se recicla…), una passiva (foi criado, é separado…) e não acho que o duvido que + congiuntivo.",
    "prompts": [
      "O que se faz com o lixo no seu bairro?",
      "Quais são os problemas do meio ambiente onde você mora?",
      "O que a comunidade pode fazer?"
    ],
    "requirements": [
      {
        "id": "se",
        "label": "Usi il se impersonale (aqui se recicla…, se separa…)",
        "kind": "pattern",
        "patterns": [
          [
            "se",
            "recicla|separa|faz|joga|vende|usa|desperdiça"
          ]
        ]
      },
      {
        "id": "passive",
        "label": "Usi una passiva (foi criado, é separado, são vendidas…)",
        "kind": "pattern",
        "patterns": [
          [
            "é|são|foi|foram",
            "criado|criada|criados|criadas|separado|separada|separados|separadas|vendido|vendida|vendidos|vendidas|fechado|fechada|feito|feita"
          ]
        ]
      },
      {
        "id": "opinion",
        "label": "Dai un’opinione con não acho que o duvido que",
        "kind": "pattern",
        "patterns": [
          [
            "não",
            "acho",
            "que"
          ],
          [
            "duvido",
            "que"
          ],
          [
            "não",
            "acredito",
            "que"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 5 frasi",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Eu moro num bairro perto do centro de Curitiba. Aqui se recicla muito: o lixo é separado em casa e a coleta seletiva passa duas vezes por semana. O parque do bairro foi criado em 1990 e tem uma floresta pequena. Mas ainda tem problemas: muita gente joga lixo na rua e os carros poluem o ar. Não acho que a prefeitura possa resolver tudo. Por isso, a comunidade faz um mutirão no parque todo mês, e eu sou voluntária.",
    "checklist": [
      "Uso se prima del verbo per quello che si fa in generale (aqui se recicla).",
      "Nella passiva il participio si accorda con il soggetto (o lixo é separado, as frutas são vendidas).",
      "Dopo não acho que e duvido que uso il congiuntivo (seja, possa, esteja)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.recado",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-b1-u10-l05",
    "title": "Quello che ti hanno detto",
    "instructions": "Un amico non è andato a una riunione o a una lezione. Scrivigli un messaggio e raccontagli che cosa ha detto, chiesto e domandato di fare la persona che la guidava (vera o inventata). Usa il discurso indireto: disse que / explicou que (con il tempo che si sposta indietro: era, estava, ia), perguntou se e pediu para + infinito.",
    "prompts": [
      "O que a professora ou a chefe disse?",
      "O que ela perguntou?",
      "O que ela pediu?"
    ],
    "requirements": [
      {
        "id": "said",
        "label": "Racconti che cosa ha detto qualcuno (disse que, explicou que, contou que)",
        "kind": "pattern",
        "patterns": [
          [
            "disse|explicou|contou|falou",
            "que"
          ]
        ]
      },
      {
        "id": "asked",
        "label": "Riferisci una domanda (perguntou se…, perguntou quem…)",
        "kind": "pattern",
        "patterns": [
          [
            "perguntou",
            "se|quem|onde|quando|como|o"
          ]
        ]
      },
      {
        "id": "request",
        "label": "Riferisci una richiesta (pediu para…)",
        "kind": "pattern",
        "patterns": [
          [
            "pediu",
            "para|que"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 5 frasi",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Lucas! Você não foi à escola hoje, então aqui vai um resumo. A professora disse que a prova ia ser na próxima semana. Ela explicou que a prova era sobre as notícias e os jornais. Depois ela perguntou se alguém já tinha visto a reportagem sobre a tempestade em Recife. Ela também pediu para a gente ler as manchetes do dia todo dia. Beijos!",
    "checklist": [
      "Dopo disse que / explicou que, il tempo si sposta indietro: é → era, vai → ia, está → estava.",
      "Per una domanda sì/no uso perguntou se (se = “se”, sim = “sì”).",
      "Riferisco una richiesta con pediu para + infinito (pediu para a gente ler)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.opiniao",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-b1-u11-l05",
    "title": "La tua opinione",
    "instructions": "Dai la tua opinione sul lavoro da casa (o sul vivere in città o in provincia): presenta i due lati con por um lado / por outro lado o em compensação, di’ se sei a favore o contro e racconta che cosa faresti se potessi scegliere (se eu pudesse…, se eu tivesse… + iria, faria…).",
    "prompts": [
      "O que você acha de trabalhar de casa?",
      "O que você faria se pudesse escolher?"
    ],
    "requirements": [
      {
        "id": "sides",
        "label": "Presenti due lati (por um lado, por outro lado, em compensação)",
        "kind": "pattern",
        "patterns": [
          [
            "por",
            "um",
            "lado"
          ],
          [
            "por",
            "outro",
            "lado"
          ],
          [
            "em",
            "compensação"
          ]
        ]
      },
      {
        "id": "hypothesis",
        "label": "Immagini una situazione con se + imperfeito do subjuntivo (se eu pudesse, se eu tivesse…)",
        "kind": "pattern",
        "patterns": [
          [
            "se",
            "tivesse|tivéssemos|pudesse|pudéssemos|fosse|fôssemos|fizesse|quisesse|morasse|ganhasse|trabalhasse"
          ],
          [
            "se",
            "eu|você|ele|ela|nós|vocês|eles|elas",
            "tivesse|tivéssemos|pudesse|pudéssemos|fosse|fôssemos|fizesse|quisesse|morasse|ganhasse|trabalhasse"
          ],
          [
            "se",
            "a",
            "gente",
            "tivesse|tivéssemos|pudesse|pudéssemos|fosse|fôssemos|fizesse|quisesse|morasse|ganhasse|trabalhasse"
          ]
        ]
      },
      {
        "id": "conditional",
        "label": "Dici che cosa faresti con il condizionale (iria, faria, trabalharia…)",
        "kind": "pattern",
        "patterns": [
          [
            "iria|iríamos|faria|faríamos|seria|seríamos|teria|poderia|compraria|moraria|trabalharia|viajaria|conversaria|ficaria|gostaria|preferiria|escolheria|brigaria|ajudaria|mudaria"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 5 frasi",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Hoje muitas pessoas trabalham de casa. Por um lado, a maior vantagem é não perder tempo no trânsito. Por outro lado, em casa a gente não fala com ninguém e trabalha mais horas. Eu não sou contra, mas acho que o melhor é ter os dois. Se eu pudesse escolher, trabalharia de casa dois dias por semana. Nos outros dias, eu iria ao escritório para ver os meus colegas.",
    "checklist": [
      "Presento i due lati del tema (por um lado…, por outro lado…, em compensação…).",
      "Dico la mia opinione con cortesia: eu acho que…, eu sou contra…, eu sou a favor…",
      "Per immaginare uso se + imperfeito do subjuntivo (se eu pudesse) e il condizionale (trabalharia, iria)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.reclamacao",
    "kind": "guided",
    "codes": [],
    "lesson": "pti-b1-u12-l05",
    "title": "Un reclamo formale",
    "instructions": "Scrivi un’e-mail formale di reclamo a un negozio, un hotel o una pousada (vero o inventato): saluta con Prezado/Prezada, spiega il problema (venho por meio deste e-mail…), dai cause e contrasti con i connettivi dell’unità (já que, apesar de, embora…) e chiedi una soluzione (solicito o reembolso…). Chiudi con Atenciosamente.",
    "prompts": [
      "Qual foi o problema?",
      "Que solução você quer?"
    ],
    "requirements": [
      {
        "id": "formal",
        "label": "Usi formule formali (Prezado/Prezada, venho por meio deste, Atenciosamente)",
        "kind": "pattern",
        "patterns": [
          [
            "prezado|prezada|prezados|prezadas"
          ],
          [
            "venho",
            "por",
            "meio"
          ],
          [
            "atenciosamente"
          ]
        ]
      },
      {
        "id": "connectors",
        "label": "Usi connettivi (já que, portanto, apesar de, embora, mesmo que)",
        "kind": "pattern",
        "patterns": [
          [
            "embora"
          ],
          [
            "já",
            "que"
          ],
          [
            "portanto"
          ],
          [
            "apesar",
            "de|do|da|dos|das"
          ],
          [
            "mesmo",
            "que"
          ]
        ]
      },
      {
        "id": "request",
        "label": "Chiedi una soluzione (solicito, o reembolso, a solução…)",
        "kind": "pattern",
        "patterns": [
          [
            "solicito"
          ],
          [
            "reembolso"
          ],
          [
            "solução"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Scrivi almeno 5 frasi",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Ogni frase comincia con la maiuscola",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Finisci con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Prezada equipe da loja, venho por meio deste e-mail reclamar de uma máquina de lavar. Eu comprei a máquina na semana passada, mas ela chegou danificada: a porta está quebrada e ela não liga. Embora a máquina esteja na garantia, o técnico ainda não foi à minha casa. Já que eu preciso da máquina todo dia, isso é um problema para a minha família. Portanto, solicito o reembolso ou uma máquina nova. Atenciosamente, Marta.",
    "checklist": [
      "Comincio con Prezado/Prezada e venho por meio deste e-mail…, e chiudo con Atenciosamente.",
      "Spiego il problema nei dettagli (o defeito, chegou danificado…) e uso connettivi: já que, apesar de, portanto.",
      "Dopo embora e mesmo que uso il congiuntivo (embora esteja, mesmo que seja)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pti.b1.wt.problema-resolvido",
    "kind": "free",
    "codes": [],
    "lesson": "pti-b1-u12-final",
    "block": 3,
    "title": "Scrittura libera: un problema che hai risolto",
    "instructions": "Racconta un problema che hai avuto (con un vicino, un acquisto, un viaggio, il lavoro…) e come l’hai risolto: che cosa è successo, che cosa hai fatto e che cosa hai imparato. Usa i connettivi per spiegare cause e contrasti. Non c’è una risposta giusta: confronta il tuo testo con il modello e controlla la lista di verifica.",
    "prompts": [
      "Que problema você teve?",
      "Como você resolveu o problema?",
      "Qual foi a solução?"
    ],
    "requirements": [
      {
        "id": "connectors",
        "label": "Suggerimento: usa i connettivi (já que, apesar de, embora, portanto…)",
        "kind": "pattern",
        "patterns": [
          [
            "embora"
          ],
          [
            "já",
            "que"
          ],
          [
            "portanto"
          ],
          [
            "apesar",
            "de|do|da|dos|das"
          ],
          [
            "mesmo",
            "que"
          ]
        ],
        "optional": true
      },
      {
        "id": "solution",
        "label": "Suggerimento: racconta qual è stata la soluzione",
        "kind": "pattern",
        "patterns": [
          [
            "solução"
          ],
          [
            "resolvi"
          ],
          [
            "resolveu"
          ],
          [
            "resolver"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Suggerimento: circa 80 parole",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "No ano passado, eu tive um problema com o meu vizinho. Toda sexta tinha festa no apartamento dele até as duas da manhã, e eu não dormia nada. Embora eu não goste de brigar, um dia eu fui conversar com ele. Já que ele é muito simpático, a conversa foi fácil. A gente encontrou uma solução juntos: agora as festas vão só até as onze. Apesar do problema, hoje a gente é amigo. Portanto, eu aprendi uma coisa: conversar com calma é sempre a melhor solução.",
    "checklist": [
      "Racconto il problema al passato (tive, tinha, fui) e spiego la causa (já que…).",
      "Uso connettivi di contrasto: apesar do…, embora + congiuntivo.",
      "Dico qual è stata la soluzione e che cosa ho imparato (portanto…)."
    ]
  }
];
