// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const PT_FROM_EN_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pte.a1.wt.apresentacao",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a1-u02-l05",
    "title": "Introduce yourself",
    "instructions": "Introduce yourself in Portuguese (real or made-up details): say hello, say your name, where you're from and what you are (student, teacher…).",
    "prompts": [
      "Como você se chama?",
      "De onde você é?"
    ],
    "requirements": [
      {
        "id": "name",
        "label": "You say your name (meu nome é…)",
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
        "label": "You say where you're from (sou de…)",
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
        "label": "You write at least 3 sentences",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi! Meu nome é Marina. Sou de Córdoba. Eu sou argentina e sou estudante.",
    "checklist": [
      "I say hello at the start.",
      "I use sou to say where I'm from and what I am."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pte.a1.wt.familia",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a1-u04-l05",
    "title": "Your family",
    "instructions": "Describe your family: who they are and what they're called. Use meu and minha.",
    "prompts": [
      "Como se chama a sua mãe?",
      "Você tem irmãos?"
    ],
    "requirements": [
      {
        "id": "possessive",
        "label": "You use meu or minha (meu pai, minha irmã…)",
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
        "label": "You say what someone is called (se chama…)",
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
        "label": "You write at least 3 sentences",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "A minha família é pequena. A minha mãe se chama Carla e o meu pai se chama Pedro. Eu tenho uma irmã. Ela tem dez anos.",
    "checklist": [
      "I use minha with women and meu with men.",
      "I say what each person is called."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pte.a1.wt.casa",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a1-u06-l05",
    "title": "Your home",
    "instructions": "Describe your house or apartment: what rooms it has and what there is in each one.",
    "prompts": [
      "Como é o seu quarto?",
      "O que tem na cozinha?"
    ],
    "requirements": [
      {
        "id": "there-is",
        "label": "You say what there is with tem or há",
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
        "label": "You name a room with no / na (no quarto, na cozinha…)",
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
        "label": "You write at least 3 sentences",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "No meu quarto tem uma cama e uma mesa. Na cozinha há uma mesa e quatro cadeiras. Na sala tem um sofá azul.",
    "checklist": [
      "I use tem or há to say what there is.",
      "I use no and na with the rooms."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pte.a1.wt.rotina",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a1-u08-l05",
    "title": "Your routine",
    "instructions": "Describe a normal day of yours: what time you wake up, what you do in the morning and at night.",
    "prompts": [
      "Você trabalha?",
      "Você janta em casa?"
    ],
    "requirements": [
      {
        "id": "verbs",
        "label": "You use at least one routine verb (acordo, trabalho, estudo, janto…)",
        "kind": "pattern",
        "patterns": [
          [
            "acordo|trabalho|estudo|almoço|janto|leio|escrevo|durmo|assisto|tomo"
          ]
        ]
      },
      {
        "id": "time",
        "label": "You say when (de manhã, à noite, todo dia…)",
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
        "label": "You write at least 3 sentences",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "De manhã eu acordo e tomo café da manhã. Depois eu trabalho em casa. À noite eu janto e leio um livro.",
    "checklist": [
      "I use present-tense verbs with eu (-o).",
      "I put my day in order: de manhã, depois, à noite."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pte.a1.wt.trabalho",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a1-u13-l05",
    "title": "Your job and your family's",
    "instructions": "Say what you and other people in your family do for a living, and where they work. Use at least one plural verb (nós…, eles…).",
    "prompts": [
      "O que você faz?",
      "Onde vocês trabalham?"
    ],
    "requirements": [
      {
        "id": "job",
        "label": "You say a job (sou professor, ela é médica…)",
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
        "label": "You use a plural verb (trabalhamos, trabalham, somos, são)",
        "kind": "pattern",
        "patterns": [
          [
            "trabalhamos|trabalham|somos|são"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "You write at least 3 sentences",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Eu sou engenheira e trabalho em um escritório no centro. O meu pai é motorista de ônibus. A minha mãe e a minha irmã são enfermeiras: elas trabalham à noite.",
    "checklist": [
      "I say jobs without an article.",
      "I use a plural verb with nós or eles."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pte.a1.wt.convite",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a1-u16-l05",
    "title": "A message to go out",
    "instructions": "Write a short message to a friend suggesting a plan: what day, where (ao / à) and how you'll get there.",
    "prompts": [
      "Vamos ao cinema?",
      "Como a gente vai?"
    ],
    "requirements": [
      {
        "id": "propose",
        "label": "You suggest a plan with vamos…?",
        "kind": "pattern",
        "patterns": [
          [
            "vamos"
          ]
        ]
      },
      {
        "id": "where",
        "label": "You say where with ao or à",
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
        "label": "You say what day (no sábado, amanhã…)",
        "kind": "pattern",
        "patterns": [
          [
            "segunda|terça|quarta|quinta|sexta|sábado|domingo|hoje|amanhã"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "You write at least 3 sentences",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Nina! Vamos ao cinema no sábado? O cinema é perto da estação. A gente vai de metrô. Tchau!",
    "checklist": [
      "I say hello and goodbye.",
      "I use ao with masculine words and à with feminine ones."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "pte.a1.wt.livre-eu",
    "kind": "free",
    "codes": [],
    "lesson": "pte-a1-u16-final",
    "block": 1,
    "title": "Free writing: me",
    "instructions": "Write freely about yourself: who you are, your family, your routine, what you like and what you do in your free time. There's no right answer: compare with the model and go through the checklist.",
    "prompts": [
      "Quem é você?",
      "O que você gosta de fazer?",
      "O que você faz no fim de semana?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Tip: say something you like (gosto de…)",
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
        "label": "Tip: say how you are today (estou…)",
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
        "label": "Tip: about 40 words",
        "kind": "min_words",
        "min": 40,
        "optional": true
      }
    ],
    "model": "Oi! Eu sou o Lucas e moro em Rosario. Sou estudante de engenharia. A minha família é pequena: o meu pai, a minha mãe e uma irmã. De manhã eu estudo e à noite eu trabalho em um restaurante. Eu gosto de futebol e de cinema. No fim de semana eu passeio de bicicleta pela cidade. Hoje eu estou cansado, mas feliz!",
    "checklist": [
      "I introduce myself and talk about my family.",
      "I describe my routine with verbs in the present tense.",
      "I use ser for what I'm like and estar for how I am right now."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.fim-de-semana",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a2-u01-l05",
    "title": "Your weekend",
    "instructions": "Tell what you did last weekend (real or made up), in order, using the preterite (pretérito perfeito).",
    "prompts": [
      "Como foi o seu fim de semana?",
      "O que você fez no sábado?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "You use the preterite (falei, comi, saí, joguei…)",
        "kind": "pattern",
        "patterns": [
          [
            "falei|trabalhei|estudei|joguei|comi|bebi|saí|dormi|assisti|acordei|fui|fiz|tive|estive|viajei|conheci|peguei|cozinhei|passeei|li|vi"
          ]
        ]
      },
      {
        "id": "when",
        "label": "You say when (no sábado, ontem, na semana passada…)",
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
        "label": "You write at least 4 sentences",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "O meu fim de semana foi ótimo! No sábado eu joguei futebol com uns amigos e depois a gente comeu uma pizza. No domingo eu dormi até meio-dia. À noite eu assisti a um filme em casa.",
    "checklist": [
      "I use the preterite for what I did.",
      "I tell it in order: no sábado, depois, no domingo."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.viagem",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a2-u02-l05",
    "title": "A trip",
    "instructions": "Tell about a trip you took: where you went, how, what you saw for the first time and how it was.",
    "prompts": [
      "Para onde você foi?",
      "O que você conheceu?",
      "Como foi a viagem?"
    ],
    "requirements": [
      {
        "id": "went",
        "label": "You say where you went (fui para…, viajei para…)",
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
        "label": "You say what you got to know (conheci…)",
        "kind": "pattern",
        "patterns": [
          [
            "conheci"
          ]
        ]
      },
      {
        "id": "opinion",
        "label": "You say how it was (foi ótima, foi legal…)",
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
        "label": "You write at least 4 sentences",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "No ano passado eu viajei para Salvador com a minha família. A gente foi de avião. Lá eu conheci o centro histórico e comi acarajé. Fez muito calor, mas a viagem foi ótima!",
    "checklist": [
      "I use fui, fiz, tive and estive correctly.",
      "I say when the trip was."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.reserva",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a2-u03-l05",
    "title": "An email to book a room",
    "instructions": "Write an email to a guesthouse to book a room: say hello, say what you want and for how many nights, and ask what's included.",
    "prompts": [
      "Para quantas noites?",
      "O café da manhã está incluído?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "You greet them (Olá, Bom dia, Prezados…)",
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
        "label": "You ask politely (gostaria de…, poderia…)",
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
        "label": "You say what room (quarto de casal…)",
        "kind": "pattern",
        "patterns": [
          [
            "quarto"
          ]
        ]
      },
      {
        "id": "question",
        "label": "You ask a question (…?)",
        "kind": "pattern",
        "patterns": [
          [
            "incluído|incluída|diária|quanto"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "You write at least 4 sentences",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Bom dia! Eu gostaria de reservar um quarto de casal para três noites, de dez a doze de março. O café da manhã está incluído? Quanto é a diária? Obrigada, Teresa Lima.",
    "checklist": [
      "I say hello and sign my name.",
      "I use gostaria de to ask for things.",
      "I ask at least one question."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.infancia",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a2-u04-l05",
    "title": "Your childhood",
    "instructions": "Tell what your life was like as a child: where you lived, what you were like and what you always used to do. Use the imperfect (imperfeito).",
    "prompts": [
      "Onde você morava?",
      "Do que você brincava?"
    ],
    "requirements": [
      {
        "id": "imperfect",
        "label": "You use the imperfect (era, tinha, morava, brincava, ia…)",
        "kind": "pattern",
        "patterns": [
          [
            "era|tinha|morava|brincava|brincávamos|gostava|ia|costumava|estudava|jogava"
          ]
        ]
      },
      {
        "id": "child",
        "label": "You set the memory in time (quando eu era criança, naquela época…)",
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
        "label": "You write at least 4 sentences",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Quando eu era criança, eu morava num bairro pequeno. Eu era tímido e tinha um cachorro. Todo dia eu brincava na rua com os vizinhos. No verão a gente ia à casa dos meus avós.",
    "checklist": [
      "I use the imperfect for habits and descriptions.",
      "I say where I lived and what I used to do."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.aconteceu",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a2-u05-l05",
    "title": "Something that happened to you",
    "instructions": "Tell about something that happened to you (a surprise, a problem, something funny): describe the scene with estava and tell what happened, using connectors.",
    "prompts": [
      "Onde você estava?",
      "O que aconteceu?",
      "E no final?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "You describe the scene (eu estava…, estava chovendo…)",
        "kind": "pattern",
        "patterns": [
          [
            "estava"
          ]
        ]
      },
      {
        "id": "event",
        "label": "You tell what happened with the preterite (perdi, caí, vi, encontrei…)",
        "kind": "pattern",
        "patterns": [
          [
            "perdi|caí|caiu|vi|ouvi|encontrei|percebi|cheguei|chegou|aconteceu|peguei"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "You use a connector (primeiro, então, de repente, no final…)",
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
        "label": "You write at least 4 sentences",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ontem eu estava no ônibus e estava chovendo muito. De repente, o ônibus parou. Quando eu desci, percebi que estava sem a minha chave! Então eu liguei para a minha irmã. No final, ela chegou com a chave.",
    "checklist": [
      "I use estava for the scene.",
      "I use the preterite for what happened.",
      "I put things in order with connectors."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.convite",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a2-u06-l05",
    "title": "Invite and reply",
    "instructions": "Write two messages: one inviting a friend (what, when, where) and your friend's reply (accepting or politely saying no).",
    "prompts": [
      "Topa?",
      "Que dia?",
      "Que pena, não posso…"
    ],
    "requirements": [
      {
        "id": "plan",
        "label": "You describe the plan with vou / vamos + verb",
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
        "label": "You invite (topa?, você quer…?, vamos…?)",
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
        "label": "You reply (com certeza, bora, que pena, combinado…)",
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
        "label": "You write at least 4 sentences",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Bia! No sábado eu vou fazer um churrasco lá em casa, às duas. Topa?\nQue pena, no sábado eu não posso. Vou viajar com os meus pais. Fica para outro dia!",
    "checklist": [
      "I say what, when and where.",
      "I reply politely."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.candidatura",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a2-u07-l05",
    "title": "An email for an internship",
    "instructions": "Write a formal email to apply for an internship: a formal greeting, what you study, why you're interested, and a formal sign-off.",
    "prompts": [
      "O que você estuda?",
      "Por que você quer a vaga?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "You greet formally (Prezados, Prezada…)",
        "kind": "pattern",
        "patterns": [
          [
            "prezados|prezada|prezado"
          ]
        ]
      },
      {
        "id": "studies",
        "label": "You say what you study (faculdade, curso…)",
        "kind": "pattern",
        "patterns": [
          [
            "faculdade|curso|estudo|estudante"
          ]
        ]
      },
      {
        "id": "goal",
        "label": "You say what you want (gostaria de…, pretendo…)",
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
        "label": "You sign off formally (Atenciosamente)",
        "kind": "pattern",
        "patterns": [
          [
            "atenciosamente"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "You write at least 4 sentences",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Prezada equipe, eu sou estudante de administração na faculdade e gostaria de me candidatar à vaga de estágio. Eu mandei o meu currículo. Pretendo trabalhar numa empresa grande depois do curso. Atenciosamente, Ana Souza.",
    "checklist": [
      "I use a formal register: prezados, atenciosamente.",
      "I explain what I study and what I want."
    ],
    "glossary": [
      {
        "term": "candidatar",
        "meaning": "to apply"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.conselhos",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a2-u08-l05",
    "title": "Health advice",
    "instructions": "A friend has a cold. Write them a message: ask how they're doing and give at least two pieces of advice using the imperative.",
    "prompts": [
      "Como você está?",
      "Você está com febre?"
    ],
    "requirements": [
      {
        "id": "imperative",
        "label": "You give advice with the imperative (tome, beba, descanse, evite…)",
        "kind": "pattern",
        "patterns": [
          [
            "tome|beba|descanse|evite|coma|durma|fique|marque"
          ]
        ]
      },
      {
        "id": "negative",
        "label": "You give one piece of advice in the negative (não tome…, não saia…)",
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
        "label": "You sign off wishing them well (melhoras!)",
        "kind": "pattern",
        "patterns": [
          [
            "melhoras"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "You write at least 4 sentences",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Pedro! Você está com febre? Descanse em casa e beba muita água. Não tome café à noite. Se a dor de garganta continuar, tome um remédio. Melhoras!",
    "checklist": [
      "I use the imperative with você (-e / -a).",
      "I sign off with melhoras."
    ],
    "glossary": [
      {
        "term": "saia",
        "meaning": "go out / don't go out (imperative of sair)"
      },
      {
        "term": "continuar",
        "meaning": "to continue"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.recomendacao",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a2-u09-l05",
    "title": "Recommend a store or a product",
    "instructions": "Recommend a store, a restaurant or a product to someone: compare it with another one and say why it's the best.",
    "prompts": [
      "Qual é o melhor?",
      "Por quê?"
    ],
    "requirements": [
      {
        "id": "compare",
        "label": "You compare (mais… do que, menos… do que, tão… quanto)",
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
        "label": "You say which one is the best (o melhor, o mais…)",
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
        "label": "You write at least 4 sentences",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Eu recomendo a loja do centro. As roupas lá são mais baratas do que no shopping e a qualidade é tão boa quanto. Os vendedores são muito simpáticos. Para mim, é a melhor loja da cidade!",
    "checklist": [
      "I compare two things.",
      "I give a reason with porque or with examples."
    ],
    "glossary": [
      {
        "term": "recomendo",
        "meaning": "I recommend"
      },
      {
        "term": "shopping",
        "meaning": "mall"
      },
      {
        "term": "qualidade",
        "meaning": "quality"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.mensagem",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a2-u10-l05",
    "title": "A message to a friend",
    "instructions": "Write a message to a friend: tell them your phone died or you forgot your password, and ask them to call you or send you something.",
    "prompts": [
      "O que aconteceu?",
      "O que você quer?"
    ],
    "requirements": [
      {
        "id": "pronoun",
        "label": "You use me or te before the verb (me manda, te ligo…)",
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
        "label": "You mention something tech-related (celular, senha, carregador…)",
        "kind": "pattern",
        "patterns": [
          [
            "celular|senha|carregador|computador|aplicativo|mensagem|áudio|zap|tela"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "You write at least 3 sentences",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Gui! O meu celular está sem bateria e esqueci o carregador em casa. Me manda o endereço da festa por e-mail? Te ligo à noite!",
    "checklist": [
      "I use me and te before the verb.",
      "I explain the problem and ask for something."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.opiniao",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-a2-u12-l05",
    "title": "Your opinion",
    "instructions": "Reply on a forum: is it better to live downtown or in a quiet neighborhood? Give your opinion, a reason, and something you agree or disagree with.",
    "prompts": [
      "O que você acha?",
      "Por quê?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "You give your opinion (acho que…, na minha opinião…)",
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
        "label": "You say whether you agree (concordo, discordo)",
        "kind": "pattern",
        "patterns": [
          [
            "concordo|discordo"
          ]
        ]
      },
      {
        "id": "reason",
        "label": "You give a reason (porque…)",
        "kind": "pattern",
        "patterns": [
          [
            "porque"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "You write at least 4 sentences",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Na minha opinião, morar num bairro tranquilo é melhor. Concordo que o centro é prático, porque tudo é perto. Mas acho que o barulho é um problema. No bairro eu durmo melhor e vale a pena!",
    "checklist": [
      "I give my opinion and a reason.",
      "I say what I agree with and what I don't."
    ],
    "glossary": [
      {
        "term": "prático",
        "meaning": "practical"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.livre-viagem",
    "kind": "free",
    "codes": [],
    "lesson": "pte-a2-u06-final",
    "block": 1,
    "title": "Free writing: planning a trip",
    "instructions": "Write to a friend to plan a trip together: where you'll go, how, where you'll stay and what you'll do. There's no right answer: compare with the model and go through the checklist.",
    "prompts": [
      "Para onde a gente vai?",
      "Onde a gente vai ficar?",
      "O que a gente vai fazer?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Tip: use vou / vamos + verb",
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
        "label": "Tip: say where you'll stay (pousada, hotel…)",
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
        "label": "Tip: about 50 words",
        "kind": "min_words",
        "min": 50,
        "optional": true
      }
    ],
    "model": "Oi, Carol! Vamos fazer uma viagem para Salvador em julho? A gente pode ir de avião: o voo é rápido. Eu vi uma pousada perto da praia com café da manhã incluído e a diária não é cara. Lá a gente vai visitar o Pelourinho, comer acarajé e ir à praia todo dia. Topa? Eu posso fazer a reserva amanhã!",
    "checklist": [
      "I suggest the destination, the transportation and where to stay.",
      "I use vou / vamos + verb for plans.",
      "I end with a question for my friend."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "pte.a2.wt.livre-acontecimento",
    "kind": "free",
    "codes": [],
    "lesson": "pte-a2-u12-final",
    "block": 2,
    "title": "Free writing: a day you'll never forget",
    "instructions": "Tell the story of an important day in your life (real or made up): what your life was like back then, what happened, how you felt, and what you think about it today. There's no single right answer: compare with the model and go through the checklist.",
    "prompts": [
      "Quando foi?",
      "O que aconteceu?",
      "O que você acha hoje?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Tip: combine the imperfect (imperfeito: era, tinha) and the preterite (perfeito: fui, conheci)",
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
        "label": "Tip: end with your opinion (acho que…)",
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
        "label": "Tip: about 60 words",
        "kind": "min_words",
        "min": 60,
        "optional": true
      }
    ],
    "model": "Há dez anos eu morava em Rosario e era estudante. Naquela época eu era muito tímido. Um dia, uma amiga me convidou para uma festa. Primeiro eu não queria ir, mas no final eu fui. Lá eu conheci a Marina, que hoje é a minha esposa! Eu me sentia nervoso, mas a gente conversou a noite toda. Acho que foi o dia mais importante da minha vida.",
    "checklist": [
      "I use the imperfeito for the background and the perfeito for what happened.",
      "I put the story in order with connectors.",
      "I end with what I think today."
    ],
    "glossary": [
      {
        "term": "convidou",
        "meaning": "invited"
      },
      {
        "term": "conversou",
        "meaning": "chatted"
      },
      {
        "term": "esposa",
        "meaning": "wife"
      },
      {
        "term": "nervoso",
        "meaning": "nervous"
      },
      {
        "term": "importante",
        "meaning": "important"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.experiencia",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-b1-u01-l05",
    "title": "An unforgettable experience",
    "instructions": "Tell about an unforgettable experience in your life (real or made up): where it was, what you did for the first time, what surprised you and whether you want to do it again. Use the perfeito and at least one of these markers: já, nunca, pela primeira vez.",
    "prompts": [
      "Qual foi a experiência mais emocionante da sua vida?",
      "O que você fez pela primeira vez?",
      "O que te surpreendeu?"
    ],
    "requirements": [
      {
        "id": "perfeito",
        "label": "You use the perfeito (fui, fiz, experimentei, conheci…)",
        "kind": "pattern",
        "patterns": [
          [
            "fui|foi|fiz|fez|comi|vi|conheci|viajei|morei|experimentei|andei|aprendi|assisti|realizei|corri|estive|tive|passei|gostei|adorei"
          ]
        ]
      },
      {
        "id": "marker",
        "label": "You use já, nunca or pela primeira vez",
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
        "label": "You say what it was like (inesquecível, emocionante, me surpreendeu…)",
        "kind": "pattern",
        "patterns": [
          [
            "inesquecível|emocionante|surpreendeu"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "A experiência mais emocionante da minha vida foi uma viagem para Salvador, no ano passado. Andei de avião pela primeira vez. Em Salvador, experimentei acarajé e assisti a duas aulas de capoeira. A cidade me surpreendeu: as pessoas são muito simpáticas. Foi inesquecível e nunca mais quero passar as férias em casa!",
    "checklist": [
      "I use the perfeito for events (fui, experimentei, assisti).",
      "I use já, nunca or pela primeira vez the Portuguese way, without a compound tense.",
      "I don't use tenho feito for something I did only once."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.passatempo",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-b1-u02-l05",
    "title": "Your hobby",
    "instructions": "Write about your favorite hobby (real or made up): what it is, how long you've been doing it (faz … que), when you usually do it (costumo…) and what you've been doing lately (estou / ando + gerund). If you want, also tell about something you started, stopped or went back to doing.",
    "prompts": [
      "Qual é o seu passatempo favorito?",
      "Faz quanto tempo que você faz isso?",
      "O que você tem feito ultimamente?"
    ],
    "requirements": [
      {
        "id": "costumo",
        "label": "You say what you usually do (costumo…)",
        "kind": "pattern",
        "patterns": [
          [
            "costumo|costuma|costumamos"
          ]
        ]
      },
      {
        "id": "since",
        "label": "You say how long (faz … que / há … que)",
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
        "label": "You use estar, andar or continuar + gerund (estou treinando, ando desenhando…)",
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
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "O meu passatempo favorito é correr. Faz três anos que eu corro no parque. Costumo treinar de manhã, antes do trabalho. Ultimamente ando correndo mais, porque me inscrevi numa corrida de dez quilômetros. Também comecei a fazer natação para relaxar.",
    "checklist": [
      "I use costumo + infinitive (costumo treinar), not the gerund.",
      "I use estar or andar + gerund (ando correndo), never estar a + infinitive.",
      "I write faz + time + que + present (faz três anos que eu corro)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.historia",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-b1-u03-l05",
    "title": "A funny story",
    "instructions": "Tell a funny story (real or made up) in order: where you were, what happened and how it ended. Say what had already happened before with tinha + participle (tinha saído, tinha esquecido) and put the events in order with connectors (assim que, naquele momento, logo depois, até que enfim, no final).",
    "prompts": [
      "O que aconteceu com você?",
      "Onde você estava?",
      "Como foi o final da história?"
    ],
    "requirements": [
      {
        "id": "pluperfect",
        "label": "You use tinha + participle (tinha saído, tinha esquecido…)",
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
        "label": "You put the story in order with a connector (assim que, naquele momento, logo depois, até que enfim…)",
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
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Aconteceu comigo uma coisa muito engraçada no ano passado. Eu tinha marcado um almoço com a minha chefe num restaurante no centro. Assim que cheguei, me dei conta de que eu tinha esquecido a carteira em casa. Naquele momento, fiquei com vergonha e liguei para o meu irmão. Logo depois, a minha chefe chegou e pagou o almoço. Que mico! No final, a gente riu muito da história.",
    "checklist": [
      "I use tinha + participle for what had already happened (tinha esquecido, tinha marcado).",
      "I put the events in order with connectors: assim que, naquele momento, logo depois, no final.",
      "I use esquecer, rir and errar without «se»: eu esqueci, eu ri, eu errei."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.metas",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-b1-u04-l05",
    "title": "Your goals",
    "instructions": "Write about your goals for the next few years (real or made up): what you want to achieve, what you'll do when something happens or if you manage something (quando / se + future subjunctive) and when (daqui a…, algum dia). Use the future (farei, terei, poderei…).",
    "prompts": [
      "Quais são as suas metas?",
      "O que você vai fazer quando terminar a faculdade?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "You use the simple future (farei, terei, poderei, trabalharei…)",
        "kind": "pattern",
        "patterns": [
          [
            "farei|fará|faremos|trarei|trará|terei|terá|teremos|poderei|poderá|poderemos|direi|serei|será|estarei|estará|irei|morarei|morará|viajarei|viajará|trabalharei|trabalhará|estudarei|economizarei|conseguirei|comprarei|mudarei|visitarei|falarei|falará"
          ]
        ]
      },
      {
        "id": "subjunctive",
        "label": "You use quando or se + future subjunctive (quando eu tiver…, se eu conseguir…)",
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
        "label": "You say when with daqui a or algum dia",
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
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Tenho três metas para o futuro. Primeiro, vou economizar dinheiro todo mês. Quando eu terminar a faculdade, farei um estágio numa empresa grande. Se eu conseguir um bom salário, vou mudar de casa. Daqui a cinco anos, poderei viajar para a Argentina. Algum dia, terei uma casa perto da praia!",
    "checklist": [
      "I use the future for goals and promises (farei, terei, poderei) or ir + infinitive (vou economizar).",
      "After quando and se, I use the future subjunctive, never the present: quando eu tiver, se eu conseguir.",
      "I say when with daqui a + time or algum dia."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.daqui-a-dez-anos",
    "kind": "free",
    "codes": [],
    "lesson": "pte-b1-u04-final",
    "block": 1,
    "title": "Free writing: your life ten years from now",
    "instructions": "Imagine your life ten years from now: where you'll live, what you'll do, who you'll be with and what will be different. Say what you'll do when certain things happen. There's no single right answer: compare your text with the model and go over the checklist.",
    "prompts": [
      "Onde você vai morar daqui a dez anos?",
      "O que você vai fazer quando tiver mais tempo?",
      "Qual é a sua maior meta?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Hint: use the future (terei, morarei, poderei…)",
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
        "label": "Hint: say what you'll do when something happens (quando eu tiver…, se eu conseguir…)",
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
        "label": "Hint: say when (daqui a…, algum dia)",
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
        "label": "Hint: about 80 words",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Daqui a dez anos, terei trinta e cinco anos. Acho que vou morar em Curitiba, num apartamento perto de um parque, porque lá a vida é mais tranquila. Trabalharei numa empresa grande e poderei falar português muito bem. Quando eu tiver filhos, vou sair menos à noite, mas farei viagens com eles para a praia todo verão. Aos domingos, farei um almoço grande para toda a família. Não sei se vou conseguir tudo, mas a minha meta é clara: algum dia terei a vida que eu quero.",
    "checklist": [
      "I use the future for what I imagine (terei, trabalharei, poderei) and also ir + infinitive (vou morar).",
      "I use quando / se + future subjunctive for what depends on something else (quando eu tiver filhos…).",
      "I say when (daqui a dez anos, algum dia) and give a reason with porque."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.candidatura",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-b1-u05-l05",
    "title": "A formal email to apply",
    "instructions": "Write a formal email to apply for a job or a scholarship (with real or made-up details). Open with Prezado / Prezada, say why you're writing (venho por meio deste e-mail…), what you studied and what experience you have, say what you hope for with espero que + subjunctive, and close with Atenciosamente. Address the reader as o senhor / a senhora and don't include real contact details.",
    "prompts": [
      "A qual cargo você quer se candidatar?",
      "O que você estudou?",
      "O que você espera?"
    ],
    "glossary": [
      {
        "term": "turismo",
        "meaning": "tourism"
      }
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "You open with Prezado or Prezada (Prezada senhora,…)",
        "kind": "pattern",
        "patterns": [
          [
            "prezado|prezada|prezados|prezadas"
          ]
        ]
      },
      {
        "id": "purpose",
        "label": "You say why you're writing (venho por meio deste e-mail…)",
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
        "label": "You use a wish or a need + que (espero que, quero que, é importante que, é preciso que…)",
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
        "label": "You close with Atenciosamente",
        "kind": "pattern",
        "patterns": [
          [
            "atenciosamente"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Prezada senhora, venho por meio deste e-mail me candidatar ao cargo de recepcionista no seu hotel. Eu me formei em turismo em Salvador e tenho dois anos de experiência com clientes. Falo inglês e espanhol e posso trabalhar no turno da noite. Espero que a senhora me ligue para uma entrevista. Obrigada pela atenção. Atenciosamente, Juliana.",
    "checklist": [
      "I open with Prezado / Prezada + a comma and close with Atenciosamente.",
      "I use o senhor / a senhora the whole time: no seu hotel, a senhora.",
      "After espero que or é importante que, the verb is in the subjunctive (ligue, possa, tenha)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.conselhos-viagem",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-b1-u06-l05",
    "title": "Tips for a visitor",
    "instructions": "A friend is going to visit your city (or a Brazilian city you know). Write them some tips: which places you recommend (recomendo que + subjunctive), what to do if they go somewhere or if they can (se você for…, se puder…), and what's polite or rude. Use você.",
    "prompts": [
      "Qual destino você recomenda?",
      "O que é melhor fazer?",
      "Se ele for, o que ele deve provar?"
    ],
    "requirements": [
      {
        "id": "recommend",
        "label": "You recommend with recomendo que, sugiro que or é melhor que",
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
        "label": "You use se or quando + future subjunctive (se você for, se puder, quando você chegar…)",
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
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Gustavo! Recomendo que você visite o Pelourinho de manhã, quando tem menos gente. Se você for à feira, pechinche um pouco: lá pode. Prove o acarajé, que é uma tradição da cidade. Se puder, faça um passeio de barco no fim da tarde. E não deixe de cumprimentar todo mundo: aqui é muito educado!",
    "checklist": [
      "After recomendo que, sugiro que or é melhor que, the verb is in the subjunctive (visite, faça, vá).",
      "After se or quando with a future meaning, I use the future subjunctive (for, puder, chegar), not the present.",
      "I give advice with the imperative: prove, leve, não deixe de…"
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.conselhos-saude",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-b1-u07-l05",
    "title": "Advice for a stressed-out friend",
    "instructions": "A friend is very stressed and exhausted. Write them a message (with real or made-up details): react to what's going on (sinto muito que, tenho medo que, fico feliz que…), give advice with você deveria, seria melhor or no seu lugar, eu…, and sign off warmly.",
    "prompts": [
      "Como está o seu amigo?",
      "O que ele deveria fazer?",
      "O que você faria no lugar dele?"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "You give advice with deveria or seria melhor",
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
        "label": "You say what you would do (no seu lugar, eu…)",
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
        "label": "You react with a feeling + que (fico feliz que, tenho medo que, sinto muito que…)",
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
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Caio! Sinto muito que você esteja tão esgotado. Você deveria dormir mais e fazer exercício. No seu lugar, eu iria à academia duas vezes por semana. Também seria melhor sair do escritório mais cedo. Tenho medo que você fique doente. Se cuida, tá? Um abraço!",
    "checklist": [
      "I give advice with deveria, seria melhor and no seu lugar + conditional (iria, faria).",
      "After sinto muito que, tenho medo que or fico feliz que, the verb is in the subjunctive (esteja, fique).",
      "I sign off warmly (Se cuida!, Um abraço!)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.aplicativo",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-b1-u08-l05",
    "title": "Recommend an app",
    "instructions": "Recommend an app you use (real or made up): say what it is, what's good and bad about it, and why your friends should use it. Use relative pronouns (que, o que, onde…) and the personal infinitive (para a gente…, é importante vocês…).",
    "prompts": [
      "Qual é o seu aplicativo favorito?",
      "O que ele tem de bom?",
      "Por que vocês deveriam baixar esse aplicativo?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "You use a relative pronoun (um aplicativo que…, o que…, onde…)",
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
        "label": "You use the personal infinitive (para a gente…, é importante vocês…)",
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
        "label": "You recommend the app (vale a pena, vocês deveriam…)",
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
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "O meu aplicativo favorito é o Falô. É um aplicativo que tem aulas curtas, áudios e videochamadas com professores. O que eu mais gosto é que ele é simples. Também dá para compartilhar a nota da semana nas redes sociais. O único problema é a bateria: preciso carregar o celular duas vezes por dia. Vocês deveriam baixar o Falô para a gente estudar juntos. Vale a pena!",
    "checklist": [
      "I link ideas with que, o que and onde (um aplicativo que tem…, o que eu mais gosto…).",
      "With vocês, the infinitive takes -em (é importante vocês atualizarem); with a gente, it doesn't change (para a gente estudar).",
      "I say what's good, what's bad and why it's worth it."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.tecnologia",
    "kind": "free",
    "codes": [],
    "lesson": "pte-b1-u08-final",
    "block": 2,
    "title": "Free writing: technology in your life",
    "instructions": "Write about technology in your life: which devices and apps you use, how you talk to your family and friends, what you post or share on social media, and what worries you. There's no single right answer: compare your text with the model and go over the checklist.",
    "prompts": [
      "Quais aparelhos você tem?",
      "Como você fala com a sua família e os seus amigos?",
      "O que você gosta de postar nas redes sociais?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Hint: link ideas with que, onde or o que (o aplicativo que…, o que me preocupa…)",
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
        "label": "Hint: give your opinion or say what worries you (acho que…, me preocupa que…, fico feliz que…)",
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
        "label": "Hint: about 90 words",
        "kind": "min_words",
        "min": 90,
        "optional": true
      }
    ],
    "model": "A tecnologia é muito importante na minha vida. Todo dia eu falo com a minha família por videochamada, porque os meus pais moram em Córdoba. No trabalho, eu preciso salvar os arquivos no computador e compartilhar os links com a equipe. Gosto de postar fotos das minhas viagens nas redes sociais, mas não compartilho tudo. O que me preocupa é o tempo: acho que fico muito no celular, e quanto mais eu fico no celular, pior eu durmo. Por isso, agora procuro um aplicativo que desligue o celular às dez da noite.",
    "checklist": [
      "I link my ideas with que, onde and o que.",
      "I use the subjunctive after procuro um aplicativo que… (que desligue, que seja).",
      "I say what worries me or what I think (o que me preocupa é…, acho que…)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.bairro",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-b1-u09-l05",
    "title": "Your neighborhood and the environment",
    "instructions": "Describe your neighborhood (real or made up) and its environment: what is done with the trash, what problems there are, and what you think. Use the impersonal se (aqui se recicla…), a passive (foi criado, é separado…), and não acho que or duvido que + subjunctive.",
    "prompts": [
      "O que se faz com o lixo no seu bairro?",
      "Quais são os problemas do meio ambiente onde você mora?",
      "O que a comunidade pode fazer?"
    ],
    "requirements": [
      {
        "id": "se",
        "label": "You use the impersonal se (aqui se recicla…, se separa…)",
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
        "label": "You use a passive (foi criado, é separado, são vendidas…)",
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
        "label": "You give an opinion with não acho que or duvido que",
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
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Eu moro num bairro perto do centro de Curitiba. Aqui se recicla muito: o lixo é separado em casa e a coleta seletiva passa duas vezes por semana. O parque do bairro foi criado em 1990 e tem uma floresta pequena. Mas ainda tem problemas: muita gente joga lixo na rua e os carros poluem o ar. Não acho que a prefeitura possa resolver tudo. Por isso, a comunidade faz um mutirão no parque todo mês, e eu sou voluntária.",
    "checklist": [
      "I put se before the verb for what is done in general (aqui se recicla).",
      "In the passive, the participle agrees with the subject (o lixo é separado, as frutas são vendidas).",
      "After não acho que and duvido que, I use the subjunctive (seja, possa, esteja)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.recado",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-b1-u10-l05",
    "title": "What they told you",
    "instructions": "A friend missed a meeting or a class. Write them a message and tell them what the person in charge (real or made up) said, asked, and requested. Use indirect speech: disse que / explicou que (with the tense shifted back: era, estava, ia), perguntou se, and pediu para + infinitive.",
    "prompts": [
      "O que a professora ou a chefe disse?",
      "O que ela perguntou?",
      "O que ela pediu?"
    ],
    "requirements": [
      {
        "id": "said",
        "label": "You report what someone said (disse que, explicou que, contou que)",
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
        "label": "You report a question (perguntou se…, perguntou quem…)",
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
        "label": "You report a request (pediu para…)",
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
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Lucas! Você não foi à escola hoje, então aqui vai um resumo. A professora disse que a prova ia ser na próxima semana. Ela explicou que a prova era sobre as notícias e os jornais. Depois ela perguntou se alguém já tinha visto a reportagem sobre a tempestade em Recife. Ela também pediu para a gente ler as manchetes do dia todo dia. Beijos!",
    "checklist": [
      "After disse que / explicou que, the tense shifts back: é → era, vai → ia, está → estava.",
      "For a yes/no question, I use perguntou se (se with no accent = “if”).",
      "I report a request with pediu para + infinitive (pediu para a gente ler)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.opiniao",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-b1-u11-l05",
    "title": "Your opinion",
    "instructions": "Give your opinion on working from home (or on living in the city or the countryside): present both sides with por um lado / por outro lado or em compensação, say whether you're for or against it, and say what you would do if you could choose (se eu pudesse…, se eu tivesse… + iria, faria…).",
    "prompts": [
      "O que você acha de trabalhar de casa?",
      "O que você faria se pudesse escolher?"
    ],
    "requirements": [
      {
        "id": "sides",
        "label": "You present two sides (por um lado, por outro lado, em compensação)",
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
        "label": "You imagine a situation with se + imperfect subjunctive (se eu pudesse, se eu tivesse…)",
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
        "label": "You say what you would do with the conditional (iria, faria, trabalharia…)",
        "kind": "pattern",
        "patterns": [
          [
            "iria|iríamos|faria|faríamos|seria|seríamos|teria|poderia|compraria|moraria|trabalharia|viajaria|conversaria|ficaria|gostaria|preferiria|escolheria|brigaria|ajudaria|mudaria"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Hoje muitas pessoas trabalham de casa. Por um lado, a maior vantagem é não perder tempo no trânsito. Por outro lado, em casa a gente não fala com ninguém e trabalha mais horas. Eu não sou contra, mas acho que o melhor é ter os dois. Se eu pudesse escolher, trabalharia de casa dois dias por semana. Nos outros dias, eu iria ao escritório para ver os meus colegas.",
    "checklist": [
      "I present both sides of the topic (por um lado…, por outro lado…, em compensação…).",
      "I give my opinion politely: eu acho que…, eu sou contra…, eu sou a favor…",
      "To imagine, I use se + imperfect subjunctive (se eu pudesse) and the conditional (trabalharia, iria)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.reclamacao",
    "kind": "guided",
    "codes": [],
    "lesson": "pte-b1-u12-l05",
    "title": "A formal complaint",
    "instructions": "Write a formal complaint email to a store, a hotel, or a pousada (real or made up): open with Prezado/Prezada, explain the problem (venho por meio deste e-mail…), give causes and contrasts with the unit's connectors (já que, apesar de, embora…), and ask for a solution (solicito o reembolso…). End with Atenciosamente.",
    "prompts": [
      "Qual foi o problema?",
      "Que solução você quer?"
    ],
    "requirements": [
      {
        "id": "formal",
        "label": "You use formal phrases (Prezado/Prezada, venho por meio deste, Atenciosamente)",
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
        "label": "You use connectors (já que, portanto, apesar de, embora, mesmo que)",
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
        "label": "You ask for a solution (solicito, o reembolso, a solução…)",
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
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "You end with a period, an exclamation point or a question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Prezada equipe da loja, venho por meio deste e-mail reclamar de uma máquina de lavar. Eu comprei a máquina na semana passada, mas ela chegou danificada: a porta está quebrada e ela não liga. Embora a máquina esteja na garantia, o técnico ainda não foi à minha casa. Já que eu preciso da máquina todo dia, isso é um problema para a minha família. Portanto, solicito o reembolso ou uma máquina nova. Atenciosamente, Marta.",
    "checklist": [
      "I start with Prezado/Prezada and venho por meio deste e-mail…, and I end with Atenciosamente.",
      "I explain the problem in detail (o defeito, chegou danificado…) and use connectors: já que, apesar de, portanto.",
      "After embora and mesmo que, I use the subjunctive (embora esteja, mesmo que seja)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "pte.b1.wt.problema-resolvido",
    "kind": "free",
    "codes": [],
    "lesson": "pte-b1-u12-final",
    "block": 3,
    "title": "Free writing: a problem you solved",
    "instructions": "Tell about a problem you had (with a neighbor, a purchase, a trip, work…) and how you solved it: what happened, what you did, and what you learned. Use connectors to explain causes and contrasts. There's no single right answer: compare your text with the model and go over the checklist.",
    "prompts": [
      "Que problema você teve?",
      "Como você resolveu o problema?",
      "Qual foi a solução?"
    ],
    "requirements": [
      {
        "id": "connectors",
        "label": "Tip: use connectors (já que, apesar de, embora, portanto…)",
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
        "label": "Tip: say what the solution was",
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
        "label": "Hint: about 80 words",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "No ano passado, eu tive um problema com o meu vizinho. Toda sexta tinha festa no apartamento dele até as duas da manhã, e eu não dormia nada. Embora eu não goste de brigar, um dia eu fui conversar com ele. Já que ele é muito simpático, a conversa foi fácil. A gente encontrou uma solução juntos: agora as festas vão só até as onze. Apesar do problema, hoje a gente é amigo. Portanto, eu aprendi uma coisa: conversar com calma é sempre a melhor solução.",
    "checklist": [
      "I tell the problem in the past (tive, tinha, fui) and explain the cause (já que…).",
      "I use contrast connectors: apesar do…, embora + subjunctive.",
      "I say what the solution was and what I learned (portanto…)."
    ]
  }
];
