// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const PT_FROM_FR_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ptf.a1.wt.apresentacao",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a1-u02-l05",
    "title": "Présente-toi",
    "instructions": "Présente-toi en portugais (avec des infos vraies ou inventées) : salue, dis ton nom, d’où tu viens et ce que tu fais (étudiant, professeur…).",
    "prompts": [
      "Como você se chama?",
      "De onde você é?"
    ],
    "requirements": [
      {
        "id": "name",
        "label": "Tu dis ton nom (meu nome é…)",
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
        "label": "Tu dis d’où tu viens (sou de…)",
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
        "label": "Tu écris au moins 3 phrases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi! Meu nome é Marina. Sou de Córdoba. Eu sou argentina e sou estudante.",
    "checklist": [
      "Je salue au début.",
      "J’utilise sou pour dire d’où je viens et ce que je fais."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ptf.a1.wt.familia",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a1-u04-l05",
    "title": "Ta famille",
    "instructions": "Décris ta famille : qui sont ses membres et comment ils s’appellent. Utilise meu et minha.",
    "prompts": [
      "Como se chama a sua mãe?",
      "Você tem irmãos?"
    ],
    "requirements": [
      {
        "id": "possessive",
        "label": "Tu utilises meu ou minha (meu pai, minha irmã…)",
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
        "label": "Tu dis comment s’appelle quelqu’un (se chama…)",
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
        "label": "Tu écris au moins 3 phrases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "A minha família é pequena. A minha mãe se chama Carla e o meu pai se chama Pedro. Eu tenho uma irmã. Ela tem dez anos.",
    "checklist": [
      "J’utilise minha pour les femmes et meu pour les hommes.",
      "Je dis comment s’appelle chacun."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ptf.a1.wt.casa",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a1-u06-l05",
    "title": "Ta maison",
    "instructions": "Décris ta maison ou ton appartement : quelles pièces il y a et ce qu’il y a dans chacune.",
    "prompts": [
      "Como é o seu quarto?",
      "O que tem na cozinha?"
    ],
    "requirements": [
      {
        "id": "there-is",
        "label": "Tu dis ce qu’il y a avec tem ou há",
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
        "label": "Tu nommes une pièce avec no / na (no quarto, na cozinha…)",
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
        "label": "Tu écris au moins 3 phrases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "No meu quarto tem uma cama e uma mesa. Na cozinha há uma mesa e quatro cadeiras. Na sala tem um sofá azul.",
    "checklist": [
      "J’utilise tem ou há pour dire ce qu’il y a.",
      "J’utilise no et na avec les pièces."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ptf.a1.wt.rotina",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a1-u08-l05",
    "title": "Ta routine",
    "instructions": "Raconte une journée normale : à quelle heure tu te réveilles, ce que tu fais le matin et le soir.",
    "prompts": [
      "Você trabalha?",
      "Você janta em casa?"
    ],
    "requirements": [
      {
        "id": "verbs",
        "label": "Tu utilises au moins un verbe de la routine (acordo, trabalho, estudo, janto…)",
        "kind": "pattern",
        "patterns": [
          [
            "acordo|trabalho|estudo|almoço|janto|leio|escrevo|durmo|assisto|tomo"
          ]
        ]
      },
      {
        "id": "time",
        "label": "Tu dis quand (de manhã, à noite, todo dia…)",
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
        "label": "Tu écris au moins 3 phrases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "De manhã eu acordo e tomo café da manhã. Depois eu trabalho em casa. À noite eu janto e leio um livro.",
    "checklist": [
      "J’utilise des verbes au présent avec eu (-o).",
      "J’ordonne la journée : de manhã, depois, à noite."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ptf.a1.wt.trabalho",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a1-u13-l05",
    "title": "Ton travail et celui de ta famille",
    "instructions": "Raconte ce que tu fais dans la vie, ce que font d’autres personnes de ta famille et où elles travaillent. Utilise au moins un verbe au pluriel (nós…, eles…).",
    "prompts": [
      "O que você faz?",
      "Onde vocês trabalham?"
    ],
    "requirements": [
      {
        "id": "job",
        "label": "Tu dis un métier (sou professor, ela é médica…)",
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
        "label": "Tu utilises un verbe au pluriel (trabalhamos, trabalham, somos, são)",
        "kind": "pattern",
        "patterns": [
          [
            "trabalhamos|trabalham|somos|são"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 3 phrases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Eu sou engenheira e trabalho em um escritório no centro. O meu pai é motorista de ônibus. A minha mãe e a minha irmã são enfermeiras: elas trabalham à noite.",
    "checklist": [
      "Je dis les métiers sans article.",
      "J’utilise un verbe au pluriel avec nós ou eles."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ptf.a1.wt.convite",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a1-u16-l05",
    "title": "Un message pour sortir",
    "instructions": "Écris un court message à un ami pour lui proposer une sortie : quel jour, où (ao / à) et comment vous y allez.",
    "prompts": [
      "Vamos ao cinema?",
      "Como a gente vai?"
    ],
    "requirements": [
      {
        "id": "propose",
        "label": "Tu proposes une sortie avec vamos…?",
        "kind": "pattern",
        "patterns": [
          [
            "vamos"
          ]
        ]
      },
      {
        "id": "where",
        "label": "Tu dis où avec ao ou à",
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
        "label": "Tu dis quel jour (no sábado, amanhã…)",
        "kind": "pattern",
        "patterns": [
          [
            "segunda|terça|quarta|quinta|sexta|sábado|domingo|hoje|amanhã"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 3 phrases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Nina! Vamos ao cinema no sábado? O cinema é perto da estação. A gente vai de metrô. Tchau!",
    "checklist": [
      "Je salue et je dis au revoir.",
      "J’utilise ao avec le masculin et à avec le féminin."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ptf.a1.wt.livre-eu",
    "kind": "free",
    "codes": [],
    "lesson": "ptf-a1-u16-final",
    "block": 1,
    "title": "Texte libre : moi",
    "instructions": "Écris un texte libre sur toi : qui tu es, ta famille, ta routine, ce que tu aimes et ce que tu fais pendant ton temps libre. Il n’y a pas de bonne réponse : compare avec le modèle et vérifie la liste.",
    "prompts": [
      "Quem é você?",
      "O que você gosta de fazer?",
      "O que você faz no fim de semana?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Astuce : raconte quelque chose que tu aimes (gosto de…)",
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
        "label": "Astuce : dis comment tu vas aujourd’hui (estou…)",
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
        "label": "Astuce : environ 40 mots",
        "kind": "min_words",
        "min": 40,
        "optional": true
      }
    ],
    "model": "Oi! Eu sou o Lucas e moro em Rosario. Sou estudante de engenharia. A minha família é pequena: o meu pai, a minha mãe e uma irmã. De manhã eu estudo e à noite eu trabalho em um restaurante. Eu gosto de futebol e de cinema. No fim de semana eu passeio de bicicleta pela cidade. Hoje eu estou cansado, mas feliz!",
    "checklist": [
      "Je me présente et je parle de ma famille.",
      "Je raconte ma routine avec des verbes au présent.",
      "J’utilise ser pour ce que je suis et estar pour comment je vais."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.fim-de-semana",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a2-u01-l05",
    "title": "Ton week-end",
    "instructions": "Raconte ce que tu as fait le week-end dernier (vrai ou inventé), dans l’ordre, avec le pretérito perfeito.",
    "prompts": [
      "Como foi o seu fim de semana?",
      "O que você fez no sábado?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Tu utilises le perfeito (falei, comi, saí, joguei…)",
        "kind": "pattern",
        "patterns": [
          [
            "falei|trabalhei|estudei|joguei|comi|bebi|saí|dormi|assisti|acordei|fui|fiz|tive|estive|viajei|conheci|peguei|cozinhei|passeei|li|vi"
          ]
        ]
      },
      {
        "id": "when",
        "label": "Tu dis quand (no sábado, ontem, na semana passada…)",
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
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "O meu fim de semana foi ótimo! No sábado eu joguei futebol com uns amigos e depois a gente comeu uma pizza. No domingo eu dormi até meio-dia. À noite eu assisti a um filme em casa.",
    "checklist": [
      "J’utilise le perfeito pour ce que j’ai fait.",
      "Je raconte dans l’ordre : no sábado, depois, no domingo."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.viagem",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a2-u02-l05",
    "title": "Un voyage",
    "instructions": "Raconte un voyage que tu as fait : où tu es allé, comment, ce que tu as découvert et comment c’était.",
    "prompts": [
      "Para onde você foi?",
      "O que você conheceu?",
      "Como foi a viagem?"
    ],
    "requirements": [
      {
        "id": "went",
        "label": "Tu dis où tu es allé (fui para…, viajei para…)",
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
        "label": "Tu dis ce que tu as découvert (conheci…)",
        "kind": "pattern",
        "patterns": [
          [
            "conheci"
          ]
        ]
      },
      {
        "id": "opinion",
        "label": "Tu dis comment c’était (foi ótima, foi legal…)",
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
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "No ano passado eu viajei para Salvador com a minha família. A gente foi de avião. Lá eu conheci o centro histórico e comi acarajé. Fez muito calor, mas a viagem foi ótima!",
    "checklist": [
      "J’utilise bien fui, fiz, tive ou estive.",
      "Je dis quand a eu lieu le voyage."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.reserva",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a2-u03-l05",
    "title": "Un e-mail pour réserver",
    "instructions": "Écris un e-mail à une pousada pour réserver une chambre : salue, dis ce que tu veux, pour combien de nuits et demande ce qui est inclus.",
    "prompts": [
      "Para quantas noites?",
      "O café da manhã está incluído?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Tu salues (Olá, Bom dia, Prezados…)",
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
        "label": "Tu demandes poliment (gostaria de…, poderia…)",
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
        "label": "Tu dis quelle chambre (quarto de casal…)",
        "kind": "pattern",
        "patterns": [
          [
            "quarto"
          ]
        ]
      },
      {
        "id": "question",
        "label": "Tu poses une question (…?)",
        "kind": "pattern",
        "patterns": [
          [
            "incluído|incluída|diária|quanto"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Bom dia! Eu gostaria de reservar um quarto de casal para três noites, de dez a doze de março. O café da manhã está incluído? Quanto é a diária? Obrigada, Teresa Lima.",
    "checklist": [
      "Je salue et je signe.",
      "J’utilise gostaria de pour demander.",
      "Je pose au moins une question."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.infancia",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a2-u04-l05",
    "title": "Ton enfance",
    "instructions": "Raconte ta vie d’enfant : où tu habitais, comment tu étais et ce que tu faisais toujours. Utilise l’imperfeito.",
    "prompts": [
      "Onde você morava?",
      "Do que você brincava?"
    ],
    "requirements": [
      {
        "id": "imperfect",
        "label": "Tu utilises l’imperfeito (era, tinha, morava, brincava, ia…)",
        "kind": "pattern",
        "patterns": [
          [
            "era|tinha|morava|brincava|brincávamos|gostava|ia|costumava|estudava|jogava"
          ]
        ]
      },
      {
        "id": "child",
        "label": "Tu situes le souvenir (quando eu era criança, naquela época…)",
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
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Quando eu era criança, eu morava num bairro pequeno. Eu era tímido e tinha um cachorro. Todo dia eu brincava na rua com os vizinhos. No verão a gente ia à casa dos meus avós.",
    "checklist": [
      "J’utilise l’imperfeito pour les habitudes et les descriptions.",
      "Je dis où j’habitais et ce que je faisais."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.aconteceu",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a2-u05-l05",
    "title": "Quelque chose qui t’est arrivé",
    "instructions": "Raconte quelque chose qui t’est arrivé (une surprise, un problème, un truc drôle) : décris la scène avec estava et raconte ce qui s’est passé, avec des connecteurs.",
    "prompts": [
      "Onde você estava?",
      "O que aconteceu?",
      "E no final?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Tu décris la scène (eu estava…, estava chovendo…)",
        "kind": "pattern",
        "patterns": [
          [
            "estava"
          ]
        ]
      },
      {
        "id": "event",
        "label": "Tu racontes ce qui s’est passé avec le perfeito (perdi, caí, vi, encontrei…)",
        "kind": "pattern",
        "patterns": [
          [
            "perdi|caí|caiu|vi|ouvi|encontrei|percebi|cheguei|chegou|aconteceu|peguei"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "Tu utilises un connecteur (primeiro, então, de repente, no final…)",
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
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ontem eu estava no ônibus e estava chovendo muito. De repente, o ônibus parou. Quando eu desci, percebi que estava sem a minha chave! Então eu liguei para a minha irmã. No final, ela chegou com a chave.",
    "checklist": [
      "J’utilise estava pour la scène.",
      "J’utilise le perfeito pour ce qui s’est passé.",
      "J’organise avec des connecteurs."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.convite",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a2-u06-l05",
    "title": "Inviter et répondre",
    "instructions": "Écris deux messages : un pour inviter un ami (quoi, quand, où) et la réponse de ton ami (il accepte ou refuse poliment).",
    "prompts": [
      "Topa?",
      "Que dia?",
      "Que pena, não posso…"
    ],
    "requirements": [
      {
        "id": "plan",
        "label": "Tu racontes le projet avec vou / vamos + verbe",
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
        "label": "Tu invites (topa?, você quer…?, vamos…?)",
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
        "label": "Tu réponds (com certeza, bora, que pena, combinado…)",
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
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Bia! No sábado eu vou fazer um churrasco lá em casa, às duas. Topa?\nQue pena, no sábado eu não posso. Vou viajar com os meus pais. Fica para outro dia!",
    "checklist": [
      "Je dis quoi, quand et où.",
      "Je réponds poliment."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.candidatura",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a2-u07-l05",
    "title": "Un e-mail pour un stage",
    "instructions": "Écris un e-mail formel pour postuler à un stage : formule d’appel formelle, ce que tu étudies, pourquoi ça t’intéresse et formule de politesse.",
    "prompts": [
      "O que você estuda?",
      "Por que você quer a vaga?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Tu salues de façon formelle (Prezados, Prezada…)",
        "kind": "pattern",
        "patterns": [
          [
            "prezados|prezada|prezado"
          ]
        ]
      },
      {
        "id": "studies",
        "label": "Tu dis ce que tu étudies (faculdade, curso…)",
        "kind": "pattern",
        "patterns": [
          [
            "faculdade|curso|estudo|estudante"
          ]
        ]
      },
      {
        "id": "goal",
        "label": "Tu dis ce que tu veux (gostaria de…, pretendo…)",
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
        "label": "Tu prends congé de façon formelle (Atenciosamente)",
        "kind": "pattern",
        "patterns": [
          [
            "atenciosamente"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Prezada equipe, eu sou estudante de administração na faculdade e gostaria de me candidatar à vaga de estágio. Eu mandei o meu currículo. Pretendo trabalhar numa empresa grande depois do curso. Atenciosamente, Ana Souza.",
    "checklist": [
      "J’utilise un registre formel : prezados, atenciosamente.",
      "J’explique ce que j’étudie et ce que je veux."
    ],
    "glossary": [
      {
        "term": "candidatar",
        "meaning": "postuler"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.conselhos",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a2-u08-l05",
    "title": "Conseils de santé",
    "instructions": "Un ami est enrhumé. Écris-lui un message : demande-lui comment il va et donne-lui au moins deux conseils à l’impératif.",
    "prompts": [
      "Como você está?",
      "Você está com febre?"
    ],
    "requirements": [
      {
        "id": "imperative",
        "label": "Tu donnes des conseils à l’impératif (tome, beba, descanse, evite…)",
        "kind": "pattern",
        "patterns": [
          [
            "tome|beba|descanse|evite|coma|durma|fique|marque"
          ]
        ]
      },
      {
        "id": "negative",
        "label": "Tu donnes un conseil à la forme négative (não tome…, não saia…)",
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
        "label": "Tu termines en souhaitant un bon rétablissement (melhoras!)",
        "kind": "pattern",
        "patterns": [
          [
            "melhoras"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Pedro! Você está com febre? Descanse em casa e beba muita água. Não tome café à noite. Se a dor de garganta continuar, tome um remédio. Melhoras!",
    "checklist": [
      "J’utilise l’impératif avec você (-e / -a).",
      "Je termine par melhoras."
    ],
    "glossary": [
      {
        "term": "saia",
        "meaning": "sors / ne sors pas (impératif de sair)"
      },
      {
        "term": "continuar",
        "meaning": "continuer"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.recomendacao",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a2-u09-l05",
    "title": "Recommande un magasin ou un produit",
    "instructions": "Recommande à quelqu’un un magasin, un restaurant ou un produit : compare-le avec un autre et dis pourquoi c’est le meilleur.",
    "prompts": [
      "Qual é o melhor?",
      "Por quê?"
    ],
    "requirements": [
      {
        "id": "compare",
        "label": "Tu compares (mais… do que, menos… do que, tão… quanto)",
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
        "label": "Tu dis lequel est le meilleur (o melhor, o mais…)",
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
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Eu recomendo a loja do centro. As roupas lá são mais baratas do que no shopping e a qualidade é tão boa quanto. Os vendedores são muito simpáticos. Para mim, é a melhor loja da cidade!",
    "checklist": [
      "Je compare deux choses.",
      "Je donne une raison avec porque ou avec des exemples."
    ],
    "glossary": [
      {
        "term": "recomendo",
        "meaning": "je recommande"
      },
      {
        "term": "shopping",
        "meaning": "centre commercial"
      },
      {
        "term": "qualidade",
        "meaning": "qualité"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.mensagem",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a2-u10-l05",
    "title": "Un message à un ami",
    "instructions": "Écris un message à un ami : raconte-lui que ton portable n’a plus de batterie ou que tu as oublié ton mot de passe, et demande-lui de t’appeler ou de t’envoyer quelque chose.",
    "prompts": [
      "O que aconteceu?",
      "O que você quer?"
    ],
    "requirements": [
      {
        "id": "pronoun",
        "label": "Tu mets me ou te avant le verbe (me manda, te ligo…)",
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
        "label": "Tu cites un mot de la technologie (celular, senha, carregador…)",
        "kind": "pattern",
        "patterns": [
          [
            "celular|senha|carregador|computador|aplicativo|mensagem|áudio|zap|tela"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 3 phrases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Gui! O meu celular está sem bateria e esqueci o carregador em casa. Me manda o endereço da festa por e-mail? Te ligo à noite!",
    "checklist": [
      "Je mets me et te avant le verbe.",
      "J’explique le problème et je demande quelque chose."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.opiniao",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-a2-u12-l05",
    "title": "Ton avis",
    "instructions": "Réponds sur un forum : vaut-il mieux vivre dans le centre ou dans un quartier calme ? Donne ton avis, une raison et quelque chose avec quoi tu es d’accord ou pas.",
    "prompts": [
      "O que você acha?",
      "Por quê?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Tu donnes ton avis (acho que…, na minha opinião…)",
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
        "label": "Tu dis si tu es d’accord (concordo, discordo)",
        "kind": "pattern",
        "patterns": [
          [
            "concordo|discordo"
          ]
        ]
      },
      {
        "id": "reason",
        "label": "Tu donnes une raison (porque…)",
        "kind": "pattern",
        "patterns": [
          [
            "porque"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Na minha opinião, morar num bairro tranquilo é melhor. Concordo que o centro é prático, porque tudo é perto. Mas acho que o barulho é um problema. No bairro eu durmo melhor e vale a pena!",
    "checklist": [
      "Je donne mon avis et une raison.",
      "Je dis avec quoi je suis d’accord et avec quoi je ne le suis pas."
    ],
    "glossary": [
      {
        "term": "prático",
        "meaning": "pratique"
      }
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.livre-viagem",
    "kind": "free",
    "codes": [],
    "lesson": "ptf-a2-u06-final",
    "block": 1,
    "title": "Texte libre : organiser un voyage",
    "instructions": "Écris à un ami pour organiser un voyage ensemble : où vous allez aller, comment, où vous allez loger et ce que vous allez faire. Il n’y a pas de bonne réponse unique : compare avec le modèle et vérifie la liste.",
    "prompts": [
      "Para onde a gente vai?",
      "Onde a gente vai ficar?",
      "O que a gente vai fazer?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Astuce : utilise vou / vamos + verbe",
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
        "label": "Astuce : dis où vous logez (pousada, hotel…)",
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
        "label": "Astuce : environ 50 mots",
        "kind": "min_words",
        "min": 50,
        "optional": true
      }
    ],
    "model": "Oi, Carol! Vamos fazer uma viagem para Salvador em julho? A gente pode ir de avião: o voo é rápido. Eu vi uma pousada perto da praia com café da manhã incluído e a diária não é cara. Lá a gente vai visitar o Pelourinho, comer acarajé e ir à praia todo dia. Topa? Eu posso fazer a reserva amanhã!",
    "checklist": [
      "Je propose la destination, le transport et le logement.",
      "J’utilise vou / vamos + verbe pour les projets.",
      "Je termine par une question pour mon ami."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ptf.a2.wt.livre-acontecimento",
    "kind": "free",
    "codes": [],
    "lesson": "ptf-a2-u12-final",
    "block": 2,
    "title": "Texte libre : un jour que tu n’oublies pas",
    "instructions": "Raconte un jour important de ta vie (réel ou inventé) : comment était ta vie à cette époque, ce qui s’est passé, ce que tu as ressenti et ce que tu en penses aujourd’hui. Il n’y a pas de bonne réponse : compare avec le modèle et relis la liste.",
    "prompts": [
      "Quando foi?",
      "O que aconteceu?",
      "O que você acha hoje?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Astuce : combine l’imperfeito (era, tinha) et le perfeito (fui, conheci)",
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
        "label": "Astuce : termine par ton avis (acho que…)",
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
        "label": "Astuce : environ 60 mots",
        "kind": "min_words",
        "min": 60,
        "optional": true
      }
    ],
    "model": "Há dez anos eu morava em Rosario e era estudante. Naquela época eu era muito tímido. Um dia, uma amiga me convidou para uma festa. Primeiro eu não queria ir, mas no final eu fui. Lá eu conheci a Marina, que hoje é a minha esposa! Eu me sentia nervoso, mas a gente conversou a noite toda. Acho que foi o dia mais importante da minha vida.",
    "checklist": [
      "J’utilise l’imperfeito pour le décor et le perfeito pour ce qui s’est passé.",
      "J’organise mon récit avec des connecteurs.",
      "Je termine par ce que je pense aujourd’hui."
    ],
    "glossary": [
      {
        "term": "convidou",
        "meaning": "a invité"
      },
      {
        "term": "conversou",
        "meaning": "a discuté"
      },
      {
        "term": "esposa",
        "meaning": "épouse"
      },
      {
        "term": "nervoso",
        "meaning": "nerveux"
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
    "id": "ptf.b1.wt.experiencia",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-b1-u01-l05",
    "title": "Une expérience inoubliable",
    "instructions": "Raconte une expérience inoubliable de ta vie (réelle ou inventée) : où c’était, ce que tu as fait pour la première fois, ce qui t’a surpris et si tu veux recommencer. Utilise le perfeito et au moins un de ces marqueurs : já, nunca, pela primeira vez.",
    "prompts": [
      "Qual foi a experiência mais emocionante da sua vida?",
      "O que você fez pela primeira vez?",
      "O que te surpreendeu?"
    ],
    "requirements": [
      {
        "id": "perfeito",
        "label": "Tu utilises le perfeito (fui, fiz, experimentei, conheci…)",
        "kind": "pattern",
        "patterns": [
          [
            "fui|foi|fiz|fez|comi|vi|conheci|viajei|morei|experimentei|andei|aprendi|assisti|realizei|corri|estive|tive|passei|gostei|adorei"
          ]
        ]
      },
      {
        "id": "marker",
        "label": "Tu utilises já, nunca ou pela primeira vez",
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
        "label": "Tu dis comment c’était (inesquecível, emocionante, me surpreendeu…)",
        "kind": "pattern",
        "patterns": [
          [
            "inesquecível|emocionante|surpreendeu"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "A experiência mais emocionante da minha vida foi uma viagem para Salvador, no ano passado. Andei de avião pela primeira vez. Em Salvador, experimentei acarajé e assisti a duas aulas de capoeira. A cidade me surpreendeu: as pessoas são muito simpáticas. Foi inesquecível e nunca mais quero passar as férias em casa!",
    "checklist": [
      "J’utilise le perfeito pour les faits (fui, experimentei, assisti).",
      "J’utilise já, nunca ou pela primeira vez comme en portugais, sans temps composé.",
      "Je n’utilise pas tenho feito pour quelque chose que j’ai fait une seule fois."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.passatempo",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-b1-u02-l05",
    "title": "Ton passe-temps",
    "instructions": "Écris sur ton passe-temps préféré (réel ou inventé) : ce que c’est, depuis quand tu le pratiques (faz … que), quand tu as l’habitude de le faire (costumo…) et ce que tu fais ces derniers temps (estou / ando + gérondif). Si tu veux, raconte aussi quelque chose que tu as commencé, arrêté ou recommencé à faire.",
    "prompts": [
      "Qual é o seu passatempo favorito?",
      "Faz quanto tempo que você faz isso?",
      "O que você tem feito ultimamente?"
    ],
    "requirements": [
      {
        "id": "costumo",
        "label": "Tu dis ce que tu as l’habitude de faire (costumo…)",
        "kind": "pattern",
        "patterns": [
          [
            "costumo|costuma|costumamos"
          ]
        ]
      },
      {
        "id": "since",
        "label": "Tu dis depuis quand (faz … que / há … que)",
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
        "label": "Tu utilises estar, andar ou continuar + gérondif (estou treinando, ando desenhando…)",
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
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "O meu passatempo favorito é correr. Faz três anos que eu corro no parque. Costumo treinar de manhã, antes do trabalho. Ultimamente ando correndo mais, porque me inscrevi numa corrida de dez quilômetros. Também comecei a fazer natação para relaxar.",
    "checklist": [
      "J’utilise costumo + infinitif (costumo treinar), pas le gérondif.",
      "J’utilise estar ou andar + gérondif (ando correndo), jamais estar a + infinitif.",
      "J’écris faz + durée + que + présent (faz três anos que eu corro)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.historia",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-b1-u03-l05",
    "title": "Une anecdote drôle",
    "instructions": "Raconte une anecdote drôle (vraie ou inventée) dans l’ordre : où tu étais, ce qui s’est passé et comment ça s’est terminé. Dis ce qui s’était déjà passé avec tinha + participe (tinha saído, tinha esquecido) et organise les faits avec des connecteurs (assim que, naquele momento, logo depois, até que enfim, no final).",
    "prompts": [
      "O que aconteceu com você?",
      "Onde você estava?",
      "Como foi o final da história?"
    ],
    "requirements": [
      {
        "id": "pluperfect",
        "label": "Tu utilises tinha + participe (tinha saído, tinha esquecido…)",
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
        "label": "Tu organises le récit avec un connecteur (assim que, naquele momento, logo depois, até que enfim…)",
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
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Aconteceu comigo uma coisa muito engraçada no ano passado. Eu tinha marcado um almoço com a minha chefe num restaurante no centro. Assim que cheguei, me dei conta de que eu tinha esquecido a carteira em casa. Naquele momento, fiquei com vergonha e liguei para o meu irmão. Logo depois, a minha chefe chegou e pagou o almoço. Que mico! No final, a gente riu muito da história.",
    "checklist": [
      "J’utilise tinha + participe pour ce qui s’était déjà passé (tinha esquecido, tinha marcado).",
      "J’organise les faits avec des connecteurs : assim que, naquele momento, logo depois, no final.",
      "J’utilise esquecer, rir et errar sans pronom : eu esqueci, eu ri, eu errei."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.metas",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-b1-u04-l05",
    "title": "Tes objectifs",
    "instructions": "Écris sur tes objectifs pour les années à venir (réels ou inventés) : ce que tu veux réussir, ce que tu feras quand quelque chose arrivera ou si tu réussis quelque chose (quando / se + subjonctif futur) et quand (daqui a…, algum dia). Utilise le futur (farei, terei, poderei…).",
    "prompts": [
      "Quais são as suas metas?",
      "O que você vai fazer quando terminar a faculdade?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Tu utilises le futur simple (farei, terei, poderei, trabalharei…)",
        "kind": "pattern",
        "patterns": [
          [
            "farei|fará|faremos|trarei|trará|terei|terá|teremos|poderei|poderá|poderemos|direi|serei|será|estarei|estará|irei|morarei|morará|viajarei|viajará|trabalharei|trabalhará|estudarei|economizarei|conseguirei|comprarei|mudarei|visitarei|falarei|falará"
          ]
        ]
      },
      {
        "id": "subjunctive",
        "label": "Tu utilises quando ou se + subjonctif futur (quando eu tiver…, se eu conseguir…)",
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
        "label": "Tu dis quand avec daqui a ou algum dia",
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
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Tenho três metas para o futuro. Primeiro, vou economizar dinheiro todo mês. Quando eu terminar a faculdade, farei um estágio numa empresa grande. Se eu conseguir um bom salário, vou mudar de casa. Daqui a cinco anos, poderei viajar para a Argentina. Algum dia, terei uma casa perto da praia!",
    "checklist": [
      "J’utilise le futur pour les objectifs et les promesses (farei, terei, poderei) ou ir + infinitif (vou economizar).",
      "Après quando et se, j’utilise le subjonctif futur, jamais le présent : quando eu tiver, se eu conseguir.",
      "Je dis quand avec daqui a + durée ou algum dia."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.daqui-a-dez-anos",
    "kind": "free",
    "codes": [],
    "lesson": "ptf-b1-u04-final",
    "block": 1,
    "title": "Écriture libre : ta vie dans dix ans",
    "instructions": "Imagine ta vie dans dix ans : où tu habiteras, ce que tu feras, avec qui tu seras et ce qui aura changé. Dis ce que tu feras quand certaines choses arriveront. Il n’y a pas de bonne réponse unique : compare ton texte avec le modèle et vérifie la liste de contrôle.",
    "prompts": [
      "Onde você vai morar daqui a dez anos?",
      "O que você vai fazer quando tiver mais tempo?",
      "Qual é a sua maior meta?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Astuce : utilise le futur (terei, morarei, poderei…)",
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
        "label": "Astuce : dis ce que tu feras quand quelque chose arrivera (quando eu tiver…, se eu conseguir…)",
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
        "label": "Astuce : dis quand (daqui a…, algum dia)",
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
        "label": "Astuce : environ 80 mots",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Daqui a dez anos, terei trinta e cinco anos. Acho que vou morar em Curitiba, num apartamento perto de um parque, porque lá a vida é mais tranquila. Trabalharei numa empresa grande e poderei falar português muito bem. Quando eu tiver filhos, vou sair menos à noite, mas farei viagens com eles para a praia todo verão. Aos domingos, farei um almoço grande para toda a família. Não sei se vou conseguir tudo, mas a minha meta é clara: algum dia terei a vida que eu quero.",
    "checklist": [
      "J’utilise le futur pour ce que j’imagine (terei, trabalharei, poderei) et aussi ir + infinitif (vou morar).",
      "J’utilise quando / se + subjonctif futur pour ce qui dépend d’autre chose (quando eu tiver filhos…).",
      "Je dis quand (daqui a dez anos, algum dia) et je donne une raison avec porque."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.candidatura",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-b1-u05-l05",
    "title": "Un e-mail formel pour postuler",
    "instructions": "Écris un e-mail formel pour postuler à un poste ou à une bourse (avec des informations réelles ou inventées). Commence par Prezado / Prezada, dis pourquoi tu écris (venho por meio deste e-mail…), ce que tu as étudié et quelle expérience tu as, dis ce que tu espères avec espero que + subjonctif et termine par Atenciosamente. Vouvoie avec o senhor / a senhora et n’indique pas tes vraies coordonnées.",
    "prompts": [
      "A qual cargo você quer se candidatar?",
      "O que você estudou?",
      "O que você espera?"
    ],
    "glossary": [
      {
        "term": "turismo",
        "meaning": "le tourisme"
      }
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Tu commences par Prezado ou Prezada (Prezada senhora,…)",
        "kind": "pattern",
        "patterns": [
          [
            "prezado|prezada|prezados|prezadas"
          ]
        ]
      },
      {
        "id": "purpose",
        "label": "Tu dis pourquoi tu écris (venho por meio deste e-mail…)",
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
        "label": "Tu utilises un souhait ou une nécessité + que (espero que, quero que, é importante que, é preciso que…)",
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
        "label": "Tu termines par Atenciosamente",
        "kind": "pattern",
        "patterns": [
          [
            "atenciosamente"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Prezada senhora, venho por meio deste e-mail me candidatar ao cargo de recepcionista no seu hotel. Eu me formei em turismo em Salvador e tenho dois anos de experiência com clientes. Falo inglês e espanhol e posso trabalhar no turno da noite. Espero que a senhora me ligue para uma entrevista. Obrigada pela atenção. Atenciosamente, Juliana.",
    "checklist": [
      "Je commence par Prezado / Prezada + virgule et je termine par Atenciosamente.",
      "Je vouvoie avec o senhor / a senhora du début à la fin : no seu hotel, a senhora.",
      "Après espero que ou é importante que, le verbe est au subjonctif (ligue, possa, tenha)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.conselhos-viagem",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-b1-u06-l05",
    "title": "Conseils pour un visiteur",
    "instructions": "Un ami va visiter ta ville (ou une ville du Brésil que tu connais). Écris-lui des conseils : quels lieux tu lui recommandes (recomendo que + subjonctif), quoi faire s’il va quelque part ou s’il peut (se você for…, se puder…) et ce qui est poli ou grossier. Utilise você.",
    "prompts": [
      "Qual destino você recomenda?",
      "O que é melhor fazer?",
      "Se ele for, o que ele deve provar?"
    ],
    "requirements": [
      {
        "id": "recommend",
        "label": "Tu recommandes avec recomendo que, sugiro que ou é melhor que",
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
        "label": "Tu utilises se ou quando + subjonctif futur (se você for, se puder, quando você chegar…)",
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
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Gustavo! Recomendo que você visite o Pelourinho de manhã, quando tem menos gente. Se você for à feira, pechinche um pouco: lá pode. Prove o acarajé, que é uma tradição da cidade. Se puder, faça um passeio de barco no fim da tarde. E não deixe de cumprimentar todo mundo: aqui é muito educado!",
    "checklist": [
      "Après recomendo que, sugiro que ou é melhor que, le verbe est au subjonctif (visite, faça, vá).",
      "Après se ou quando avec un sens futur, j’utilise le subjonctif futur (for, puder, chegar), pas le présent.",
      "Je donne des conseils avec l’impératif : prove, leve, não deixe de…"
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.conselhos-saude",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-b1-u07-l05",
    "title": "Des conseils pour un ami stressé",
    "instructions": "Un ami est très stressé et épuisé. Écris-lui un message (avec des infos vraies ou inventées) : réagis à ce qui lui arrive (sinto muito que, tenho medo que, fico feliz que…), donne-lui des conseils avec você deveria, seria melhor ou no seu lugar, eu… et termine par un mot affectueux.",
    "prompts": [
      "Como está o seu amigo?",
      "O que ele deveria fazer?",
      "O que você faria no lugar dele?"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "Tu donnes un conseil avec deveria ou seria melhor",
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
        "label": "Tu dis ce que tu ferais (no seu lugar, eu…)",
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
        "label": "Tu réagis avec une émotion + que (fico feliz que, tenho medo que, sinto muito que…)",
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
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Caio! Sinto muito que você esteja tão esgotado. Você deveria dormir mais e fazer exercício. No seu lugar, eu iria à academia duas vezes por semana. Também seria melhor sair do escritório mais cedo. Tenho medo que você fique doente. Se cuida, tá? Um abraço!",
    "checklist": [
      "Je donne des conseils avec deveria, seria melhor et no seu lugar + conditionnel (iria, faria).",
      "Après sinto muito que, tenho medo que ou fico feliz que, le verbe est au subjonctif (esteja, fique).",
      "Je termine par un mot affectueux (Se cuida!, Um abraço!)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.aplicativo",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-b1-u08-l05",
    "title": "Recommande une appli",
    "instructions": "Recommande une appli que tu utilises (réelle ou inventée) : dis ce que c’est, ses points forts et ses points faibles, et pourquoi tes amis devraient l’utiliser. Utilise des relatifs (que, o que, onde…) et l’infinitif personnel (para a gente…, é importante vocês…).",
    "prompts": [
      "Qual é o seu aplicativo favorito?",
      "O que ele tem de bom?",
      "Por que vocês deveriam baixar esse aplicativo?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Tu utilises un relatif (um aplicativo que…, o que…, onde…)",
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
        "label": "Tu utilises l’infinitif personnel (para a gente…, é importante vocês…)",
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
        "label": "Tu recommandes l’appli (vale a pena, vocês deveriam…)",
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
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "O meu aplicativo favorito é o Falô. É um aplicativo que tem aulas curtas, áudios e videochamadas com professores. O que eu mais gosto é que ele é simples. Também dá para compartilhar a nota da semana nas redes sociais. O único problema é a bateria: preciso carregar o celular duas vezes por dia. Vocês deveriam baixar o Falô para a gente estudar juntos. Vale a pena!",
    "checklist": [
      "Je relie mes idées avec que, o que et onde (um aplicativo que tem…, o que eu mais gosto…).",
      "Avec vocês, l’infinitif prend -em (é importante vocês atualizarem) ; avec a gente, il ne change pas (para a gente estudar).",
      "Je dis les points forts, les points faibles et pourquoi ça vaut le coup."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.tecnologia",
    "kind": "free",
    "codes": [],
    "lesson": "ptf-b1-u08-final",
    "block": 2,
    "title": "Écriture libre : la technologie dans ta vie",
    "instructions": "Écris sur la technologie dans ta vie : quels appareils et quelles applis tu utilises, comment tu parles avec ta famille et tes amis, ce que tu publies ou partages sur les réseaux et ce qui t’inquiète. Il n’y a pas de bonne réponse : compare ton texte avec le modèle et relis la liste de vérification.",
    "prompts": [
      "Quais aparelhos você tem?",
      "Como você fala com a sua família e os seus amigos?",
      "O que você gosta de postar nas redes sociais?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Astuce : relie tes idées avec que, onde ou o que (o aplicativo que…, o que me preocupa…)",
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
        "label": "Astuce : donne ton avis ou dis ce qui t’inquiète (acho que…, me preocupa que…, fico feliz que…)",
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
        "label": "Astuce : environ 90 mots",
        "kind": "min_words",
        "min": 90,
        "optional": true
      }
    ],
    "model": "A tecnologia é muito importante na minha vida. Todo dia eu falo com a minha família por videochamada, porque os meus pais moram em Córdoba. No trabalho, eu preciso salvar os arquivos no computador e compartilhar os links com a equipe. Gosto de postar fotos das minhas viagens nas redes sociais, mas não compartilho tudo. O que me preocupa é o tempo: acho que fico muito no celular, e quanto mais eu fico no celular, pior eu durmo. Por isso, agora procuro um aplicativo que desligue o celular às dez da noite.",
    "checklist": [
      "Je relie mes idées avec que, onde et o que.",
      "J’utilise le subjonctif après procuro um aplicativo que… (que desligue, que seja).",
      "Je dis ce qui m’inquiète ou ce que je pense (o que me preocupa é…, acho que…)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.bairro",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-b1-u09-l05",
    "title": "Ton quartier et l’environnement",
    "instructions": "Décris ton quartier (réel ou inventé) et l’environnement : ce qu’on fait des déchets, quels problèmes il y a et ce que tu en penses. Utilise le se impersonnel (aqui se recicla…), une voix passive (foi criado, é separado…) et não acho que ou duvido que + subjonctif.",
    "prompts": [
      "O que se faz com o lixo no seu bairro?",
      "Quais são os problemas do meio ambiente onde você mora?",
      "O que a comunidade pode fazer?"
    ],
    "requirements": [
      {
        "id": "se",
        "label": "Tu utilises le se impersonnel (aqui se recicla…, se separa…)",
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
        "label": "Tu utilises une voix passive (foi criado, é separado, são vendidas…)",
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
        "label": "Tu donnes ton avis avec não acho que ou duvido que",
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
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Eu moro num bairro perto do centro de Curitiba. Aqui se recicla muito: o lixo é separado em casa e a coleta seletiva passa duas vezes por semana. O parque do bairro foi criado em 1990 e tem uma floresta pequena. Mas ainda tem problemas: muita gente joga lixo na rua e os carros poluem o ar. Não acho que a prefeitura possa resolver tudo. Por isso, a comunidade faz um mutirão no parque todo mês, e eu sou voluntária.",
    "checklist": [
      "Je mets se avant le verbe pour ce qu’on fait en général (aqui se recicla).",
      "À la voix passive, le participe s’accorde avec le sujet (o lixo é separado, as frutas são vendidas).",
      "Après não acho que et duvido que, j’utilise le subjonctif (seja, possa, esteja)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.recado",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-b1-u10-l05",
    "title": "Ce qu’on t’a dit",
    "instructions": "Un ami n’est pas venu à une réunion ou à un cours. Écris-lui un message et raconte-lui ce que la personne qui l’animait (réelle ou inventée) a dit, demandé et réclamé. Utilise le discours indirect : disse que / explicou que (avec le temps qui recule : era, estava, ia), perguntou se et pediu para + infinitif.",
    "prompts": [
      "O que a professora ou a chefe disse?",
      "O que ela perguntou?",
      "O que ela pediu?"
    ],
    "requirements": [
      {
        "id": "said",
        "label": "Tu rapportes ce que quelqu’un a dit (disse que, explicou que, contou que)",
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
        "label": "Tu rapportes une question (perguntou se…, perguntou quem…)",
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
        "label": "Tu rapportes une demande (pediu para…)",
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
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Oi, Lucas! Você não foi à escola hoje, então aqui vai um resumo. A professora disse que a prova ia ser na próxima semana. Ela explicou que a prova era sobre as notícias e os jornais. Depois ela perguntou se alguém já tinha visto a reportagem sobre a tempestade em Recife. Ela também pediu para a gente ler as manchetes do dia todo dia. Beijos!",
    "checklist": [
      "Après disse que / explicou que, le temps recule : é → era, vai → ia, está → estava.",
      "Pour une question fermée, j’utilise perguntou se (se = « si » ; sim = « oui »).",
      "Je rapporte une demande avec pediu para + infinitif (pediu para a gente ler)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.opiniao",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-b1-u11-l05",
    "title": "Ton avis",
    "instructions": "Donne ton avis sur le télétravail (ou sur la vie en ville ou en province) : présente les deux aspects avec por um lado / por outro lado ou em compensação, dis si tu es pour ou contre et raconte ce que tu ferais si tu pouvais choisir (se eu pudesse…, se eu tivesse… + iria, faria…).",
    "prompts": [
      "O que você acha de trabalhar de casa?",
      "O que você faria se pudesse escolher?"
    ],
    "requirements": [
      {
        "id": "sides",
        "label": "Tu présentes deux aspects (por um lado, por outro lado, em compensação)",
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
        "label": "Tu imagines une situation avec se + imperfeito do subjuntivo (se eu pudesse, se eu tivesse…)",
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
        "label": "Tu dis ce que tu ferais avec le conditionnel (iria, faria, trabalharia…)",
        "kind": "pattern",
        "patterns": [
          [
            "iria|iríamos|faria|faríamos|seria|seríamos|teria|poderia|compraria|moraria|trabalharia|viajaria|conversaria|ficaria|gostaria|preferiria|escolheria|brigaria|ajudaria|mudaria"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Hoje muitas pessoas trabalham de casa. Por um lado, a maior vantagem é não perder tempo no trânsito. Por outro lado, em casa a gente não fala com ninguém e trabalha mais horas. Eu não sou contra, mas acho que o melhor é ter os dois. Se eu pudesse escolher, trabalharia de casa dois dias por semana. Nos outros dias, eu iria ao escritório para ver os meus colegas.",
    "checklist": [
      "Je présente les deux aspects du sujet (por um lado…, por outro lado…, em compensação…).",
      "Je donne mon avis poliment : eu acho que…, eu sou contra…, eu sou a favor…",
      "Pour imaginer, j’utilise se + imperfeito do subjuntivo (se eu pudesse) et le conditionnel (trabalharia, iria)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.reclamacao",
    "kind": "guided",
    "codes": [],
    "lesson": "ptf-b1-u12-l05",
    "title": "Une réclamation formelle",
    "instructions": "Écris un e-mail de réclamation formel à un magasin, un hôtel ou une pousada (réels ou inventés) : commence par Prezado/Prezada, explique le problème (venho por meio deste e-mail…), donne des causes et des contrastes avec les connecteurs de l’unité (já que, apesar de, embora…) et demande une solution (solicito o reembolso…). Termine par Atenciosamente.",
    "prompts": [
      "Qual foi o problema?",
      "Que solução você quer?"
    ],
    "requirements": [
      {
        "id": "formal",
        "label": "Tu utilises des formules formelles (Prezado/Prezada, venho por meio deste, Atenciosamente)",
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
        "label": "Tu utilises des connecteurs (já que, portanto, apesar de, embora, mesmo que)",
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
        "label": "Tu demandes une solution (solicito, o reembolso, a solução…)",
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
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Tu termines par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Prezada equipe da loja, venho por meio deste e-mail reclamar de uma máquina de lavar. Eu comprei a máquina na semana passada, mas ela chegou danificada: a porta está quebrada e ela não liga. Embora a máquina esteja na garantia, o técnico ainda não foi à minha casa. Já que eu preciso da máquina todo dia, isso é um problema para a minha família. Portanto, solicito o reembolso ou uma máquina nova. Atenciosamente, Marta.",
    "checklist": [
      "Je commence par Prezado/Prezada et venho por meio deste e-mail…, et je termine par Atenciosamente.",
      "J’explique le problème en détail (o defeito, chegou danificado…) et j’utilise des connecteurs : já que, apesar de, portanto.",
      "Après embora et mesmo que, j’utilise le subjonctif (embora esteja, mesmo que seja)."
    ]
  },
  {
    "language": "pt",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ptf.b1.wt.problema-resolvido",
    "kind": "free",
    "codes": [],
    "lesson": "ptf-b1-u12-final",
    "block": 3,
    "title": "Écriture libre : un problème que tu as résolu",
    "instructions": "Raconte un problème que tu as eu (avec un voisin, un achat, un voyage, le travail…) et comment tu l’as résolu : ce qui s’est passé, ce que tu as fait et ce que tu as appris. Utilise des connecteurs pour expliquer les causes et les contrastes. Il n’y a pas de bonne réponse : compare ton texte avec le modèle et relis la liste de vérification.",
    "prompts": [
      "Que problema você teve?",
      "Como você resolveu o problema?",
      "Qual foi a solução?"
    ],
    "requirements": [
      {
        "id": "connectors",
        "label": "Astuce : utilise des connecteurs (já que, apesar de, embora, portanto…)",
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
        "label": "Astuce : raconte quelle a été la solution",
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
        "label": "Astuce : environ 80 mots",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "No ano passado, eu tive um problema com o meu vizinho. Toda sexta tinha festa no apartamento dele até as duas da manhã, e eu não dormia nada. Embora eu não goste de brigar, um dia eu fui conversar com ele. Já que ele é muito simpático, a conversa foi fácil. A gente encontrou uma solução juntos: agora as festas vão só até as onze. Apesar do problema, hoje a gente é amigo. Portanto, eu aprendi uma coisa: conversar com calma é sempre a melhor solução.",
    "checklist": [
      "Je raconte le problème au passé (tive, tinha, fui) et j’explique la cause (já que…).",
      "J’utilise des connecteurs de contraste : apesar do…, embora + subjonctif.",
      "Je dis quelle a été la solution et ce que j’ai appris (portanto…)."
    ]
  }
];
