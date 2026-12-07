// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const IT_FROM_EN_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ite.a1.wt.presentazione",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a1-u02-l05",
    "title": "Introduce yourself",
    "instructions": "Introduce yourself in Italian (real or made-up details): say hello, say your name, where you're from and what you are (studente, studentessa…).",
    "prompts": [
      "Come ti chiami?",
      "Di dove sei?"
    ],
    "requirements": [
      {
        "id": "name",
        "label": "You say your name (mi chiamo…)",
        "kind": "pattern",
        "patterns": [
          [
            "mi",
            "chiamo"
          ]
        ]
      },
      {
        "id": "origin",
        "label": "You say where you're from (sono di…)",
        "kind": "pattern",
        "patterns": [
          [
            "sono",
            "di"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ciao! Mi chiamo Marta. Sono di Córdoba. Sono argentina e sono studentessa.",
    "checklist": [
      "I say hello at the beginning.",
      "I use sono to say where I'm from and what I am."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ite.a1.wt.famiglia",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a1-u04-l05",
    "title": "Your family",
    "instructions": "Describe your family: who they are and what their names are. Use mio and mia.",
    "prompts": [
      "Come si chiama tua madre?",
      "Hai fratelli?"
    ],
    "requirements": [
      {
        "id": "possessive",
        "label": "You use mio or mia (mio padre, mia sorella…)",
        "kind": "pattern",
        "patterns": [
          [
            "mio|mia|miei",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "name",
        "label": "You say someone's name (si chiama…)",
        "kind": "pattern",
        "patterns": [
          [
            "si",
            "chiama"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "La mia famiglia è piccola. Mia madre si chiama Anna e mio padre si chiama Marco. Ho un fratello e una sorella. Mia sorella ha dieci anni.",
    "checklist": [
      "I use mia with women and mio with men.",
      "I say each person's name."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ite.a1.wt.casa",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a1-u06-l05",
    "title": "Your home",
    "instructions": "Describe your house or apartment: what rooms it has and what's in each one.",
    "prompts": [
      "Cosa c’è in cucina?",
      "Dov'è il letto?"
    ],
    "requirements": [
      {
        "id": "there-is",
        "label": "You say what there is with c'è or ci sono",
        "kind": "pattern",
        "patterns": [
          [
            "c'è"
          ],
          [
            "ci",
            "sono"
          ]
        ]
      },
      {
        "id": "room",
        "label": "You name a room with nel / nella (nel soggiorno, nella cucina…)",
        "kind": "pattern",
        "patterns": [
          [
            "nel|nella",
            "soggiorno|cucina|camera|bagno"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Nel soggiorno c'è un divano grande. Nella cucina c'è un tavolo e ci sono quattro sedie. Nella mia camera c'è un letto.",
    "checklist": [
      "I use c'è with one thing and ci sono with several.",
      "I use nel and nella with the rooms."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ite.a1.wt.routine",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a1-u08-l05",
    "title": "Your routine",
    "instructions": "Describe what you do on a normal day: in the morning, afterwards and in the evening.",
    "prompts": [
      "Ti svegli presto?",
      "Lavori o studi?"
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "You use a reflexive verb (mi sveglio, mi alzo)",
        "kind": "pattern",
        "patterns": [
          [
            "mi",
            "sveglio|alzo"
          ]
        ]
      },
      {
        "id": "moment",
        "label": "You say when (la mattina, la sera)",
        "kind": "pattern",
        "patterns": [
          [
            "la",
            "mattina|sera"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "La mattina mi sveglio e mi alzo. Faccio colazione a casa. Poi studio e lavoro. La sera leggo un libro e dormo.",
    "checklist": [
      "I use mi sveglio and mi alzo.",
      "I put my day in order with la mattina, poi and la sera."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ite.a1.wt.gusti",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a1-u11-l05",
    "title": "What you like",
    "instructions": "Write about what you like and don't like: food, activities, animals…",
    "prompts": [
      "Cosa ti piace?",
      "Ti piace cucinare?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "You say what you like (mi piace / mi piacciono)",
        "kind": "pattern",
        "patterns": [
          [
            "mi",
            "piace|piacciono"
          ]
        ]
      },
      {
        "id": "dislikes",
        "label": "You say what you don't like (non mi piace…)",
        "kind": "pattern",
        "patterns": [
          [
            "non",
            "mi",
            "piace|piacciono"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi piace il calcio e mi piace cucinare. Mi piacciono i gatti. Non mi piace ballare. E a te, cosa ti piace?",
    "checklist": [
      "I use mi piace with one thing and mi piacciono with several.",
      "I say something I don't like with non."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ite.a1.wt.lavoro",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a1-u13-l05",
    "title": "Your job and your family's jobs",
    "instructions": "Write what you do for a living (or what you study) and what other people in your family do, and where.",
    "prompts": [
      "Che lavoro fai?",
      "Dove lavorano i tuoi genitori?"
    ],
    "requirements": [
      {
        "id": "job",
        "label": "You name a job (sono infermiere, faccio il cuoco…)",
        "kind": "pattern",
        "patterns": [
          [
            "sono|è",
            "medico|infermiere|infermiera|cameriere|cameriera|cuoco|cuoca|insegnante|commesso|commessa|impiegato|impiegata|studente|studentessa"
          ],
          [
            "faccio|fa",
            "il|la|lo"
          ]
        ]
      },
      {
        "id": "place",
        "label": "You say where someone works (lavoro in…, lavorano in…)",
        "kind": "pattern",
        "patterns": [
          [
            "lavoro|lavora|lavoriamo|lavorano",
            "in|a"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi chiamo Luca e sono infermiere. Lavoro in ospedale, la sera. Mia sorella è insegnante. I miei genitori lavorano in un negozio.",
    "checklist": [
      "I say the job without an article with sono.",
      "I use lavoriamo / lavorano in the plural."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ite.a1.wt.uscita",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a1-u16-l05",
    "title": "A message to make plans",
    "instructions": "Write to a friend to make plans for the weekend: where you're going, how you're getting there and what you'll do afterward.",
    "prompts": [
      "Dove andiamo sabato?",
      "Come andiamo?"
    ],
    "requirements": [
      {
        "id": "place",
        "label": "You say where (al mare, alla stazione, in montagna…)",
        "kind": "pattern",
        "patterns": [
          [
            "al|alla",
            "<WORD>"
          ],
          [
            "in",
            "montagna"
          ]
        ]
      },
      {
        "id": "transport",
        "label": "You say how you're getting there (in treno, a piedi…)",
        "kind": "pattern",
        "patterns": [
          [
            "in",
            "treno|autobus|macchina|bicicletta"
          ],
          [
            "a",
            "piedi"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ciao Sara! Sabato andiamo al mare? Andiamo in treno, alle nove. La sera andiamo al cinema. Va bene?",
    "checklist": [
      "I use al / alla to say where.",
      "I use in with transportation (or a piedi)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "ite.a1.wt.libero-io",
    "kind": "free",
    "codes": [],
    "lesson": "ite-a1-u16-final",
    "block": 1,
    "title": "Free writing: me",
    "instructions": "Write freely about yourself: who you are, your family, your routine, what you like and something you did yesterday. There's no right answer: compare with the model and check the list.",
    "prompts": [
      "Chi sei?",
      "Cosa ti piace?",
      "Cosa hai fatto ieri?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Tip: say something you like (mi piace…)",
        "kind": "pattern",
        "patterns": [
          [
            "mi",
            "piace|piacciono"
          ]
        ],
        "optional": true
      },
      {
        "id": "yesterday",
        "label": "Tip: say something about yesterday (ieri ho… / ieri sono andato…)",
        "kind": "pattern",
        "patterns": [
          [
            "ieri"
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
    "model": "Ciao! Mi chiamo Luca e sono di Rosario. Sono studente e la sera faccio il cameriere in un ristorante. La mia famiglia è piccola: mio padre, mia madre e una sorella. La mattina studio e la sera lavoro. Mi piace il calcio e mi piace viaggiare. Ieri sono andato al cinema con i miei amici e ho visto un film italiano. Oggi sono un po’ stanco, ma sono felice!",
    "checklist": [
      "I introduce myself and talk about my family.",
      "I describe my routine with verbs in the present tense.",
      "I tell something about yesterday with ho / sono + participle."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.fine-settimana",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a2-u01-l05",
    "title": "Your weekend",
    "instructions": "Tell what you did last weekend: what you did each day and who you were with.",
    "prompts": [
      "Cosa hai fatto sabato?",
      "E domenica?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "You use the passato prossimo with avere (ho dormito, ho fatto…)",
        "kind": "pattern",
        "patterns": [
          [
            "ho|abbiamo|hai|ha|hanno",
            "parlato|dormito|bevuto|fatto|letto|scritto|preso|pulito|mangiato|visto|guardato|lavorato|studiato"
          ]
        ]
      },
      {
        "id": "when",
        "label": "You say when (ieri, stamattina, sabato scorso…)",
        "kind": "pattern",
        "patterns": [
          [
            "ieri"
          ],
          [
            "stamattina"
          ],
          [
            "scorso|scorsa"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Sabato scorso ho dormito fino alle dieci. Poi ho fatto la spesa al supermercato. La sera ho visto un film con Sara. Domenica ho letto un libro e ho pulito la casa.",
    "checklist": [
      "I use ho + participle (dormito, fatto, letto).",
      "I say when each thing happened."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.viaggio",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a2-u02-l05",
    "title": "A trip",
    "instructions": "Tell about a trip: where you went, when, how long you stayed and when you came back.",
    "prompts": [
      "Dove sei andato?",
      "Quando sei tornato?"
    ],
    "requirements": [
      {
        "id": "essere",
        "label": "You use the passato prossimo with essere (sono andata, siamo partiti…)",
        "kind": "pattern",
        "patterns": [
          [
            "sono|siamo|è|sei",
            "andato|andata|andati|andate|partito|partita|partiti|partite|arrivato|arrivata|arrivati|arrivate|tornato|tornata|tornati|tornate|stato|stata|stati|state|rimasto|rimasta|rimasti|rimaste|uscito|uscita|usciti|uscite|salito|salita|saliti|salite|sceso|scesa|scesi|scese"
          ]
        ]
      },
      {
        "id": "ago",
        "label": "You say how long ago with fa (due anni fa…)",
        "kind": "pattern",
        "patterns": [
          [
            "fa"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Due anni fa sono andata in Sicilia con mia sorella. Siamo partite da Roma in aereo. Siamo state a Palermo una settimana. Siamo andate al mare tutti i giorni e una sera siamo uscite con amici italiani. Sono tornata a casa molto felice.",
    "checklist": [
      "I use essere with andare, partire, tornare.",
      "I make the participle agree (andata, partite)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.prenotazione",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a2-u03-l05",
    "title": "An email to book a room",
    "instructions": "Write to a hotel to book a room: what room you want, for which days, and ask something politely.",
    "prompts": [
      "Che camera desidera?",
      "Per quante notti?"
    ],
    "requirements": [
      {
        "id": "book",
        "label": "You ask for the reservation with vorrei prenotare…",
        "kind": "pattern",
        "patterns": [
          [
            "vorrei",
            "prenotare"
          ]
        ]
      },
      {
        "id": "room",
        "label": "You say what room (camera doppia / singola)",
        "kind": "pattern",
        "patterns": [
          [
            "camera",
            "doppia|singola"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buongiorno, vorrei prenotare una camera doppia per venerdì e sabato. La colazione è compresa? Posso pagare con la carta? Grazie.",
    "checklist": [
      "I greet them and ask politely (vorrei, posso…?).",
      "I say what room and for which days."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.infanzia",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a2-u04-l05",
    "title": "When you were a kid",
    "instructions": "Describe your life as a kid: where you lived, what you usually did and what you liked.",
    "prompts": [
      "Dove abitavi da piccolo?",
      "Cosa facevi d’estate?"
    ],
    "requirements": [
      {
        "id": "imperfetto",
        "label": "You use the imperfetto (abitavo, giocavo, avevo, ero…)",
        "kind": "pattern",
        "patterns": [
          [
            "ero|era|eravamo|avevo|aveva|abitavo|giocavo|andavo|facevo"
          ]
        ]
      },
      {
        "id": "when",
        "label": "You set the memory in time (quando ero piccolo, da piccola…)",
        "kind": "pattern",
        "patterns": [
          [
            "quando",
            "ero"
          ],
          [
            "da",
            "piccolo|piccola|bambino|bambina"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Quando ero piccola, abitavo in un paese in campagna. Avevo un cane e giocavo sempre in piazza con i miei amici. Di solito d’estate andavo al mare con i nonni. Ero molto felice.",
    "checklist": [
      "I use the imperfetto for what I always used to do.",
      "I say what there was and what I liked."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.fatto",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a2-u05-l05",
    "title": "Something that happened to you",
    "instructions": "Tell something that happened to you: what the scene was like, what suddenly happened and how it ended.",
    "prompts": [
      "Cos’è successo?",
      "Che tempo faceva?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "You describe the scene in the imperfetto (pioveva, ero, stavo…)",
        "kind": "pattern",
        "patterns": [
          [
            "pioveva|ero|era|stavo|c'era"
          ]
        ]
      },
      {
        "id": "event",
        "label": "You tell the event in the passato prossimo (è caduto, ho perso…)",
        "kind": "pattern",
        "patterns": [
          [
            "è|sono|ho",
            "successo|caduto|caduta|perso|trovato|chiamato|arrivato|arrivata|visto"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "You use a connector (mentre, all'improvviso, per fortuna, quindi)",
        "kind": "pattern",
        "patterns": [
          [
            "mentre"
          ],
          [
            "all'improvviso"
          ],
          [
            "per",
            "fortuna"
          ],
          [
            "quindi"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ieri pioveva e io ero in autobus. Mentre stavo leggendo, all'improvviso una signora è caduta. Ho aiutato la signora e ho chiamato subito il medico. Per fortuna non è successo niente.",
    "checklist": [
      "The scene in the imperfetto, the event in the passato prossimo.",
      "I use connectors to put the story in order."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.invito",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a2-u06-l05",
    "title": "Inviting and answering",
    "instructions": "Write two messages: in one, you invite a friend to something (a party, the movies, an aperitivo); in the other, your friend says yes or that they can't come.",
    "prompts": [
      "Ti va di venire?",
      "Che ne dici di sabato?"
    ],
    "requirements": [
      {
        "id": "invite",
        "label": "You invite with ti va di…? or che ne dici di…?",
        "kind": "pattern",
        "patterns": [
          [
            "ti",
            "va",
            "di"
          ],
          [
            "che",
            "ne",
            "dici"
          ]
        ]
      },
      {
        "id": "answer",
        "label": "You answer with volentieri, d'accordo or mi dispiace",
        "kind": "pattern",
        "patterns": [
          [
            "volentieri"
          ],
          [
            "d'accordo"
          ],
          [
            "mi",
            "dispiace"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ciao Marco! Sabato prossimo faccio una festa per il mio compleanno. Ti va di venire? Sarà a casa mia, alle nove. Ciao Chiara! Volentieri, verrò con Sara. Porto il dolce?",
    "checklist": [
      "I invite with a day, time and place.",
      "I answer nicely, even if I can't come."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.candidatura",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a2-u07-l05",
    "title": "An email about a job",
    "instructions": "Write a formal email asking for an interview: who you are, what you do now and for how long, and what you studied.",
    "prompts": [
      "Cosa fa attualmente?",
      "Da quanto tempo?"
    ],
    "requirements": [
      {
        "id": "now",
        "label": "You say what you do now (attualmente…)",
        "kind": "pattern",
        "patterns": [
          [
            "attualmente"
          ]
        ]
      },
      {
        "id": "since",
        "label": "You say for how long with da (da due anni…)",
        "kind": "pattern",
        "patterns": [
          [
            "da",
            "<WORD>",
            "anni|anno|mesi|settimane"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buongiorno, mi chiamo Tommaso. Attualmente lavoro in un negozio di scarpe, da due anni. Mi sono laureato in economia l’anno scorso. Vorrei un colloquio con voi. Posso venire lunedì o martedì. Grazie.",
    "checklist": [
      "I use a polite, formal tone (Lei).",
      "I say what I do, for how long, and what I studied."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.consigli",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a2-u08-l05",
    "title": "Advice for a sick friend",
    "instructions": "A friend is sick. Write them a message with advice: what they should do and what they shouldn't.",
    "prompts": [
      "Cosa ti fa male?",
      "Hai la febbre?"
    ],
    "requirements": [
      {
        "id": "imperative",
        "label": "You give advice with the imperative (riposati, bevi, prendi…)",
        "kind": "pattern",
        "patterns": [
          [
            "riposati|bevi|prendi|dormi|mangia|cammina"
          ]
        ]
      },
      {
        "id": "negative",
        "label": "You say what they shouldn't do (non uscire, non mangiare…)",
        "kind": "pattern",
        "patterns": [
          [
            "non",
            "mangiare|bere|uscire|lavorare|prendere"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Povero Luca! Riposati e bevi tanta acqua. Prendi un tè caldo. Non uscire stasera e non lavorare troppo. Se domani hai ancora la febbre, vai dal medico!",
    "checklist": [
      "I use the imperative with tu.",
      "I use non + infinitive for what they shouldn't do."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.negozio",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a2-u09-l05",
    "title": "Recommend a store",
    "instructions": "Recommend a store or a market to a friend: compare it with another place and say why it's the best.",
    "prompts": [
      "Dove fai la spesa?",
      "Perché è il migliore?"
    ],
    "requirements": [
      {
        "id": "compare",
        "label": "You compare with più / meno (più buona, meno cara…)",
        "kind": "pattern",
        "patterns": [
          [
            "più|meno",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "best",
        "label": "You say which is the best (il migliore, la più…)",
        "kind": "pattern",
        "patterns": [
          [
            "migliore"
          ],
          [
            "il|la",
            "più"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Al mercato la frutta è più buona e meno cara del supermercato. Il negozio di Marco è il migliore del quartiere: le giacche sono bellissime. A luglio ci sono anche i saldi!",
    "checklist": [
      "I compare with più / meno … di.",
      "I say which is the best and why."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.messaggio",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a2-u10-l05",
    "title": "A message with pronouns",
    "instructions": "Write to a friend (a woman): tell her about a problem with your phone, when you'll call her, and what you'll do with other people or things.",
    "prompts": [
      "Quando mi chiami?",
      "Hai sentito Marco?"
    ],
    "requirements": [
      {
        "id": "you",
        "label": "You use ti (ti chiamo, ti scrivo…)",
        "kind": "pattern",
        "patterns": [
          [
            "ti",
            "chiamo|scrivo|mando|telefono"
          ]
        ]
      },
      {
        "id": "pronoun",
        "label": "You use lo, la, gli or le before the verb",
        "kind": "pattern",
        "patterns": [
          [
            "lo|la|gli|le",
            "chiamo|vedo|scrivo|telefono|mando|porto|carico"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ciao Giulia! Il mio cellulare non ha batteria, quindi ti scrivo dal portatile. Stasera lo carico e ti chiamo. Hai sentito Marco? Io lo vedo domani e gli porto il libro. Un abbraccio!",
    "checklist": [
      "I put the pronouns before the verb.",
      "I use gli for him and le for her."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.opinione",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-a2-u12-l05",
    "title": "Your opinion",
    "instructions": "Give your opinion on an Italian custom (cappuccino after lunch, the aperitivo…): what you think and what someone else thinks.",
    "prompts": [
      "Cosa ne pensi?",
      "Sei d’accordo?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "You give your opinion (secondo me, penso di…, per me)",
        "kind": "pattern",
        "patterns": [
          [
            "secondo",
            "me"
          ],
          [
            "penso",
            "di"
          ],
          [
            "per",
            "me"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "You use a connector (invece, comunque, purtroppo, ma)",
        "kind": "pattern",
        "patterns": [
          [
            "invece"
          ],
          [
            "comunque"
          ],
          [
            "purtroppo"
          ],
          [
            "ma"
          ]
        ]
      },
      {
        "id": "conditional",
        "label": "You use the conditional (sarebbe, dovresti, preferirei…)",
        "kind": "pattern",
        "patterns": [
          [
            "sarebbe|dovresti|preferirei|piacerebbe|vorrei|potrei"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Secondo me il cappuccino dopo pranzo va bene: se mi piace, lo prendo! Mia sorella, invece, non è d'accordo. Per lei sarebbe meglio prendere un espresso. Comunque al bar nessuno dice niente.",
    "checklist": [
      "I give my opinion and someone else's.",
      "I use a connector and the conditional."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.libero-viaggio",
    "kind": "free",
    "codes": [],
    "lesson": "ite-a2-u06-final",
    "block": 1,
    "title": "Free writing: planning a trip",
    "instructions": "Write to a friend to plan a trip together: where you'll go, how, where you'll stay and what you'll do. There's no right answer: compare with the model and check the list.",
    "prompts": [
      "Dove andiamo?",
      "Come andiamo?",
      "Cosa facciamo?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Tip: use the future tense (andremo, partiremo, sarà…)",
        "kind": "pattern",
        "patterns": [
          [
            "andremo|andrò|faremo|farò|sarà|partiremo|verrò|mangeremo"
          ]
        ],
        "optional": true
      },
      {
        "id": "stay",
        "label": "Tip: say where you'll stay (albergo, camera…)",
        "kind": "pattern",
        "patterns": [
          [
            "albergo|camera|casa"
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
    "model": "Ciao Sara! L’estate prossima andremo in Puglia, va bene? Partiremo da Roma in treno il primo agosto. Ho trovato un albergo vicino al mare: ho già prenotato una camera doppia, con la colazione compresa. Andremo al mare tutti i giorni e la sera mangeremo il pesce in trattoria. Il giorno prima facciamo la spesa insieme. Sarà una vacanza bellissima! Che ne dici?",
    "checklist": [
      "I use the future tense for plans.",
      "I say how we're getting there, where we're staying and what we're doing.",
      "I end with a question for my friend."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "ite.a2.wt.libero-giorno",
    "kind": "free",
    "codes": [],
    "lesson": "ite-a2-u12-final",
    "block": 1,
    "title": "Free writing: a day you'll never forget",
    "instructions": "Tell about a special day in your life: where you were, what everything was like, what happened, and what you think of that day now. There's no right answer: compare with the model and check the list.",
    "prompts": [
      "Dove eri?",
      "Cos’è successo?",
      "Cosa ne pensi oggi?"
    ],
    "glossary": [
      {
        "term": "Colosseo",
        "meaning": "the Colosseum"
      }
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Tip: set the scene in the imperfetto (pioveva, ero…)",
        "kind": "pattern",
        "patterns": [
          [
            "pioveva|ero|era|faceva|stavo"
          ]
        ],
        "optional": true
      },
      {
        "id": "opinion",
        "label": "Tip: your opinion today (secondo me…)",
        "kind": "pattern",
        "patterns": [
          [
            "secondo",
            "me"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Tip: about 70 words",
        "kind": "min_words",
        "min": 70,
        "optional": true
      }
    ],
    "model": "Il giorno più bello della mia vita? Il mio primo giorno in Italia, cinque anni fa. Sono arrivato a Roma la mattina presto. Pioveva e faceva freddo, ma ero molto felice. Mentre ero in autobus, all’improvviso ho visto il Colosseo. Poi ho perso il portafoglio, ma per fortuna un signore molto simpatico l’ha trovato. La sera abbiamo mangiato una pizza insieme. Secondo me, è stato il giorno migliore della mia vita!",
    "checklist": [
      "I describe the scene in the imperfetto and tell what happened in the passato prossimo.",
      "I use connectors (mentre, all’improvviso, per fortuna).",
      "I end with my opinion today."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.esperienza",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-b1-u01-l05",
    "title": "An unforgettable experience",
    "instructions": "Write about an unforgettable experience (real or made up). Use the passato prossimo with irregular participles (ho vissuto, ho scelto, sono nato…), say whether it was the first time or how many times you did it, and what surprised you.",
    "prompts": [
      "Ti è mai capitato di realizzare un sogno?",
      "Quando è stato e cosa ti ha sorpreso?"
    ],
    "requirements": [
      {
        "id": "perfect",
        "label": "You use the passato prossimo (ho scelto, sono stata, ho visto…)",
        "kind": "pattern",
        "patterns": [
          [
            "ho|hai|ha|abbiamo|hanno|sono|sei|è|siamo",
            "vissuto|aperto|messo|detto|scelto|vinto|nato|nata|fatto|visto|letto|scritto|preso|chiuso|rotto|realizzato|stato|stata"
          ]
        ]
      },
      {
        "id": "times",
        "label": "You say how many times or whether it was the first time (per la prima volta, più volte, mai…)",
        "kind": "pattern",
        "patterns": [
          [
            "prima",
            "volta"
          ],
          [
            "più",
            "volte"
          ],
          [
            "mai"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Il mio sogno è sempre stato andare sulle Dolomiti. Nel 2022 ho scelto di andare in montagna con mia sorella e ho realizzato il mio sogno. Sono stata in montagna per la prima volta nella mia vita. Mi ha sorpreso il freddo: a luglio! Non ho mai visto niente di così bello. È stata un’esperienza indimenticabile.",
    "checklist": [
      "I use the passato prossimo, with dates too (nel 2022 ho scelto…).",
      "I use irregular participles: vissuto, scelto, detto, messo, vinto.",
      "I say how I felt: mi ha sorpreso, è stata indimenticabile."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.passatempo",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-b1-u02-l05",
    "title": "My hobby",
    "instructions": "Write about your favorite hobby (real or made up): how long you've been doing it (da + time), how you started, how often you do it, and how much time or what it takes (ci vuole / ci vogliono).",
    "prompts": [
      "Qual è il tuo passatempo preferito?",
      "Da quanto tempo lo fai?"
    ],
    "requirements": [
      {
        "id": "since",
        "label": "You say how long with da + time (da due anni, da sei mesi…)",
        "kind": "pattern",
        "patterns": [
          [
            "da",
            "<NUMBER>"
          ],
          [
            "da",
            "un|una|due|tre|quattro|cinque|sei|dieci|molto"
          ]
        ]
      },
      {
        "id": "change",
        "label": "You use cominciare a, smettere di or continuare a",
        "kind": "pattern",
        "patterns": [
          [
            "cominciato|cominciata",
            "a|ad"
          ],
          [
            "smesso",
            "di"
          ],
          [
            "continuo",
            "a|ad"
          ]
        ]
      },
      {
        "id": "need",
        "label": "You say what it takes with ci vuole or ci vogliono",
        "kind": "pattern",
        "patterns": [
          [
            "ci",
            "vuole|vogliono"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Il mio passatempo preferito è nuotare. Nuoto da tre anni. Ho cominciato a nuotare dopo l’università, perché in palestra mi annoiavo. Adesso vado in piscina il martedì e il giovedì e mi rilasso moltissimo. Per nuotare bene ci vuole pazienza. Continuo a farlo anche d’inverno!",
    "checklist": [
      "I use da + time with the present for what I still do.",
      "I use cominciare a, smettere di or continuare a + infinitive.",
      "I say what it takes with ci vuole / ci vogliono."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.aneddoto",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-b1-u03-l05",
    "title": "A funny story",
    "instructions": "Tell a funny story or a scary moment (real or made up). Say what had happened before with the trapassato (avevo dimenticato, ero già uscito), tell the events in the passato prossimo, and put the story in order with connectors (appena, in quel momento, alla fine…).",
    "prompts": [
      "Cosa ti è successo?",
      "Cosa avevi dimenticato?"
    ],
    "requirements": [
      {
        "id": "pluperfect",
        "label": "You use the trapassato prossimo (avevo dimenticato, ero già uscito…)",
        "kind": "pattern",
        "patterns": [
          [
            "avevo|aveva|avevamo|avevano|ero|era|eravamo|erano",
            "dimenticato|dimenticata|dimenticati|chiuso|perso|lasciato|preso|fatto|visto|mangiato|detto|uscito|uscita|usciti|partito|partita|partiti|arrivato|arrivata|arrivati|già"
          ]
        ]
      },
      {
        "id": "events",
        "label": "You tell the events in the passato prossimo (sono arrivato, ho visto…)",
        "kind": "pattern",
        "patterns": [
          [
            "ho|ha|abbiamo|hanno",
            "fatto|preso|detto|visto|chiamato|riso|trovato|perso|cominciato|sbagliato|mandato"
          ],
          [
            "sono|è|siamo",
            "arrivato|arrivata|arrivati|tornato|tornata|uscito|uscita|andato|andata|accorto|accorta"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "You use a connector (appena, in quel momento, finalmente, alla fine…)",
        "kind": "pattern",
        "patterns": [
          [
            "in",
            "quel",
            "momento"
          ],
          [
            "finalmente"
          ],
          [
            "alla",
            "fine"
          ],
          [
            "appena"
          ],
          [
            "all'improvviso"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "L’anno scorso sono andata a Roma per un colloquio di lavoro. Appena sono arrivata alla stazione, mi sono accorta che avevo dimenticato i documenti a casa! In quel momento ho preso un grande spavento. Per fortuna ho chiamato mia sorella e lei mi ha mandato tutto per email. Al colloquio, per sbaglio, ho chiamato il capo «Marco»: che figuraccia! Alla fine abbiamo riso tutti e adesso lavoro a Roma.",
    "checklist": [
      "I use the trapassato (avevo dimenticato, ero già uscito) for what happened earlier.",
      "I tell the events in the passato prossimo and the scene in the imperfetto.",
      "I put the story in order with appena, in quel momento and alla fine, and end with a reaction."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.obiettivi",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-b1-u04-l05",
    "title": "Your goals",
    "instructions": "Write about an important goal of yours (real or made up). Say what you'll do to reach it using the future (avrò, dovrò, potrò…), what you'll do when something happens (quando avrò…), and by when (tra due anni, entro dicembre, un giorno…).",
    "prompts": [
      "Qual è il tuo obiettivo più grande?",
      "Cosa farai quando avrai tempo?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "You use the future (avrò, dovrò, potrò, vivrò…)",
        "kind": "pattern",
        "patterns": [
          [
            "avrò|potrò|dovrò|saprò|vivrò|andrò|farò|sarò|sarà|verrò|lavorerò|studierò|cercherò|viaggerò|cambierò|riuscirò|trasferirò|parlerò|finirò|chiamerò|scriverò|avremo|dovremo|andremo|compreremo|riusciremo"
          ]
        ]
      },
      {
        "id": "quando",
        "label": "You say what you'll do when something happens (quando avrò…, appena…)",
        "kind": "pattern",
        "patterns": [
          [
            "quando|appena",
            "avrò|potrò|dovrò|saprò|vivrò|andrò|farò|sarò|sarà|verrò|lavorerò|studierò|cercherò|viaggerò|cambierò|riuscirò|trasferirò|parlerò|finirò|chiamerò|scriverò|avremo|dovremo|andremo|compreremo|riusciremo"
          ]
        ]
      },
      {
        "id": "time",
        "label": "You say when (tra due anni, entro…, un giorno, in futuro)",
        "kind": "pattern",
        "patterns": [
          [
            "tra"
          ],
          [
            "entro"
          ],
          [
            "un",
            "giorno"
          ],
          [
            "in",
            "futuro"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Il mio obiettivo più grande è cambiare vita. Adesso lavoro in un ufficio a Milano, ma tra due anni mi trasferirò al mare. Prima dovrò risparmiare un po’ di soldi. Quando avrò i soldi, vivrò in una piccola casa vicino a Lecce. Spero di aprire un bar e di lavorare con mia sorella. Un giorno, chissà, riuscirò a vivere sempre al sole!",
    "checklist": [
      "I use the future (avrò, dovrò, potrò, vivrò) for my plans.",
      "After quando I use the future, not the present: quando avrò…",
      "I say by when: tra due anni, entro…, un giorno."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.libero-dieci-anni",
    "kind": "free",
    "codes": [],
    "lesson": "ite-b1-u04-final",
    "block": 1,
    "title": "Free writing: your life ten years from now",
    "instructions": "Imagine your life ten years from now: where you'll live, what you'll do, who you'll be with, and what will be different. Say what you'll do when certain things happen. There's no right answer: compare your text with the model and go through the checklist.",
    "prompts": [
      "Dove vivrai tra dieci anni?",
      "Cosa farai quando avrai tempo?",
      "Qual è il tuo obiettivo?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Tip: use the future (avrò, vivrò, potrò…)",
        "kind": "pattern",
        "patterns": [
          [
            "avrò|potrò|dovrò|saprò|vivrò|andrò|farò|sarò|sarà|verrò|lavorerò|studierò|cercherò|viaggerò|cambierò|riuscirò|trasferirò|parlerò|finirò|chiamerò|scriverò|avremo|dovremo|andremo|compreremo|riusciremo"
          ]
        ],
        "optional": true
      },
      {
        "id": "quando",
        "label": "Tip: say what you'll do when something happens (quando avrò…)",
        "kind": "pattern",
        "patterns": [
          [
            "quando|appena",
            "avrò|potrò|dovrò|saprò|vivrò|andrò|farò|sarò|sarà|verrò|lavorerò|studierò|cercherò|viaggerò|cambierò|riuscirò|trasferirò|parlerò|finirò|chiamerò|scriverò|avremo|dovremo|andremo|compreremo|riusciremo"
          ]
        ],
        "optional": true
      },
      {
        "id": "time",
        "label": "Tip: say when (tra dieci anni, un giorno, in futuro)",
        "kind": "pattern",
        "patterns": [
          [
            "tra"
          ],
          [
            "un",
            "giorno"
          ],
          [
            "in",
            "futuro"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Tip: about 80 words",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Tra dieci anni la mia vita sarà molto diversa. Spero di vivere in Italia, magari a Bologna, in un appartamento vicino al centro. Avrò un lavoro nuovo e potrò parlare italiano ogni giorno con i miei colleghi. Quando avrò un po’ di tempo libero, viaggerò in tutta Europa con la mia famiglia. Il fine settimana andrò al mare con i miei amici e la sera andremo a mangiare la pizza insieme. Non so se riuscirò a fare tutto, ma il mio obiettivo è questo: un giorno cambierò vita!",
    "checklist": [
      "I use the future for my plans (vivrò, avrò, potrò, andrò).",
      "After quando I use the future: quando avrò tempo…",
      "I say when and what my life will be like: tra dieci anni, un giorno."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.candidatura",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-b1-u05-l05",
    "title": "A formal email to apply",
    "instructions": "Write a formal email applying for a job or an internship (real or made-up details, no contact information). Open with Gentile…, give your reason with Le scrivo per…, say what you studied and what experience you have, use spero che or è importante che + subjunctive, and close with Cordiali saluti. Use Lei the whole time.",
    "prompts": [
      "Per quale posto si candida?",
      "Che esperienza ha?",
      "Cosa spera?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "You open with Gentile… (Gentile signora, Gentile dottore…)",
        "kind": "pattern",
        "patterns": [
          [
            "gentile|gentili"
          ]
        ]
      },
      {
        "id": "purpose",
        "label": "You give your reason (Le scrivo per…)",
        "kind": "pattern",
        "patterns": [
          [
            "le",
            "scrivo",
            "per"
          ]
        ]
      },
      {
        "id": "subjunctive",
        "label": "You use a wish or a need + che (spero che, è importante che, voglio che…)",
        "kind": "pattern",
        "patterns": [
          [
            "spero",
            "che"
          ],
          [
            "importante",
            "che"
          ],
          [
            "voglio",
            "che"
          ],
          [
            "bisogna",
            "che"
          ]
        ]
      },
      {
        "id": "closing",
        "label": "You close with Cordiali saluti",
        "kind": "pattern",
        "patterns": [
          [
            "cordiali",
            "saluti"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Gentile signora Ricci, Le scrivo per candidarmi al posto di assistente nella Sua azienda. Ho finito il corso di laurea in economia a Firenze e ho fatto un tirocinio di sei mesi in un albergo. Parlo bene l’inglese e lo spagnolo. Spero che il mio curriculum sia interessante per Lei. Grazie per il Suo tempo. Cordiali saluti, Elena.",
    "checklist": [
      "I open with Gentile… and close with Cordiali saluti and my name.",
      "I use Lei the whole time: Le scrivo, la Sua azienda, per Lei.",
      "After spero che or è importante che, the verb is in the subjunctive (sia, abbia, possa)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.consigli-visitatore",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-b1-u06-l05",
    "title": "Tips for a visitor",
    "instructions": "A friend is going to visit a city you know (in Italy or where you live). Write them a message with tips: what to see, where to stay, when to go, and one local custom. Use ti consiglio di + infinitive, è meglio che + subjunctive, and one sentence with se + present.",
    "prompts": [
      "Cosa consigli di visitare?",
      "Dove è meglio dormire?",
      "Cosa è educato fare?"
    ],
    "requirements": [
      {
        "id": "advise",
        "label": "You give advice with ti consiglio di… (or Le consiglio di…)",
        "kind": "pattern",
        "patterns": [
          [
            "consiglio",
            "di"
          ]
        ]
      },
      {
        "id": "better",
        "label": "You use è meglio che + subjunctive (è meglio che tu prenoti…)",
        "kind": "pattern",
        "patterns": [
          [
            "meglio",
            "che"
          ]
        ]
      },
      {
        "id": "if",
        "label": "You make a recommendation with se + present (se vai…, se hai tempo…)",
        "kind": "pattern",
        "patterns": [
          [
            "se",
            "vai|hai|vieni|arrivi|parti|vuoi|ti|resti|visiti|sei"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ciao Marco! Se vai a Bologna a maggio, ti consiglio di fare un giro a piedi nel centro. È meglio che tu prenoti l’alloggio in anticipo, perché la città è spesso affollata. Se hai tempo, visita anche i negozi di artigianato. Prova le tagliatelle: sono buonissime! E ricorda: nei negozi è educato salutare con «buongiorno».",
    "glossary": [
      {
        "term": "tagliatelle",
        "meaning": "tagliatelle (flat egg pasta typical of Bologna)"
      },
      {
        "term": "ricorda",
        "meaning": "remember"
      }
    ],
    "checklist": [
      "I give advice with ti consiglio di + infinitive and è meglio che + subjunctive (prenoti, vada, parta).",
      "I use se + present to make recommendations: se vai…, se hai tempo…",
      "I describe a local custom: what's educato and what's maleducato."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.consigli-salute",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-b1-u07-l05",
    "title": "Advice for a stressed-out friend",
    "instructions": "A friend writes that they're exhausted and very stressed. Write back: react with an emotion (mi dispiace che…, mi preoccupa che…, sono contento che…) and give at least two pieces of advice with the conditional (al posto tuo, io farei…, potresti…, dovresti…).",
    "prompts": [
      "Come sta il tuo amico?",
      "Cosa faresti al posto suo?"
    ],
    "requirements": [
      {
        "id": "emotion",
        "label": "You react with an emotion + che (mi dispiace che, mi preoccupa che, sono contento che…)",
        "kind": "pattern",
        "patterns": [
          [
            "dispiace|preoccupa",
            "che"
          ],
          [
            "contento|contenta",
            "che"
          ]
        ]
      },
      {
        "id": "advice",
        "label": "You give advice with the conditional (al posto tuo, farei, potresti, dovresti…)",
        "kind": "pattern",
        "patterns": [
          [
            "al",
            "posto",
            "tuo"
          ],
          [
            "farei"
          ],
          [
            "potresti"
          ],
          [
            "dovresti"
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
    "model": "Ciao Paolo! Mi dispiace che tu sia così stanco e che tu abbia tanto stress. Mi preoccupa che tu lavori sempre fino a mezzanotte. Al posto tuo, io farei una pausa di qualche giorno al mare. Potresti anche fare movimento: più cammini, più dormi bene. E dovresti mangiare meglio, con più frutta e verdura. Sono contento che tu mi abbia scritto. Un abbraccio!",
    "checklist": [
      "I react with an emotion + subjunctive (mi dispiace che tu sia…, mi preoccupa che tu lavori…).",
      "I give at least two pieces of advice with the conditional (al posto tuo, io farei…, potresti…, dovresti…).",
      "I use health vocabulary: stress, sonno, fare movimento, alimentazione."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.app",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-b1-u08-l05",
    "title": "Recommend an app",
    "instructions": "Write to a friend to recommend an app you use. Explain what it's for and what you like about it (quello che mi piace…), use at least one relative pronoun with a preposition (con cui, in cui, di cui), and offer them something with a double pronoun (te lo mando…).",
    "prompts": [
      "Qual è l’app che usi di più?",
      "Che cosa ti piace di questa app?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "You use a relative pronoun (con cui, in cui, di cui or quello che)",
        "kind": "pattern",
        "patterns": [
          [
            "con|in|di",
            "cui"
          ],
          [
            "quello",
            "che"
          ]
        ]
      },
      {
        "id": "pronouns",
        "label": "You use a double pronoun (te lo, me lo, glielo…)",
        "kind": "pattern",
        "patterns": [
          [
            "te|me|ce",
            "lo|la|li|le"
          ],
          [
            "glielo|gliela|glieli|gliele"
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
    "model": "Ciao Giulia! Ti consiglio un’app per imparare le lingue: si chiama Parlami. È l’app con cui studio inglese ogni giorno, anche in autobus. Quello che mi piace di più sono le lezioni brevi. Gli utenti sono molto gentili e puoi parlare con persone di tutto il mondo. Se vuoi, ti mando il collegamento: te lo mando stasera. A presto!",
    "checklist": [
      "I explain what the app is and use che, quello che or a relative pronoun with cui.",
      "I offer something with a double pronoun (te lo mando, glielo dico).",
      "I use tech vocabulary: utenti, collegamento, salvare, aggiornare."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.libera-tecnologia",
    "kind": "free",
    "codes": [],
    "lesson": "ite-b1-u08-final",
    "block": 1,
    "title": "Free writing: technology in your life",
    "instructions": "Write about the place technology has in your life: which devices and apps you use, how you talk to your family and friends, what you post or share on social media, and what worries you. There's no single right answer: compare your text with the model and go through the checklist.",
    "prompts": [
      "Quali app usi ogni giorno?",
      "Come parli con la tua famiglia e con i tuoi amici?",
      "Che cosa ti preoccupa dei social?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Tip: describe things with che, quello che or cui (l’app che uso, la persona con cui…)",
        "kind": "pattern",
        "patterns": [
          [
            "quello",
            "che"
          ],
          [
            "cui"
          ],
          [
            "app|cellulare|computer|social|persone",
            "che"
          ]
        ],
        "optional": true
      },
      {
        "id": "opinion",
        "label": "Tip: react or give your opinion (mi preoccupa che…, sono contento che…, secondo me…)",
        "kind": "pattern",
        "patterns": [
          [
            "preoccupa|dispiace",
            "che"
          ],
          [
            "contento|contenta",
            "che"
          ],
          [
            "secondo",
            "me"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Tip: about 80 words",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Uso il cellulare tutto il giorno. Quello che uso di più sono i social e un’app con cui parlo con la mia famiglia. Ogni domenica faccio una videochiamata con i miei nonni in Sicilia. Uso anche il computer per il lavoro: devo salvare tutti i documenti e condivido i collegamenti con i colleghi. Mi piace pubblicare le foto dei miei viaggi, ma non pubblico tutto. Quello che mi preoccupa è il tempo: secondo me sto troppo al cellulare, e più lo uso, meno dormo. Per questo la sera non lo guardo dopo le dieci.",
    "checklist": [
      "I use che, quello che and cui to connect my ideas.",
      "I talk about what I post and share (pubblicare, condividere, i social).",
      "I give my opinion or say what worries me (secondo me…, quello che mi preoccupa…)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.quartiere",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-b1-u09-l05",
    "title": "Your neighborhood and the environment",
    "instructions": "Write about your neighborhood or your city and the environment (real or made-up facts): what's done with waste (si ricicla, si mette…), what problems there are, and what you think needs to change (penso che / non credo che + subjunctive).",
    "prompts": [
      "Cosa si fa nel tuo quartiere per l’ambiente?",
      "Secondo te, cosa bisogna cambiare?"
    ],
    "requirements": [
      {
        "id": "si",
        "label": "You use si + verb to say what's done (si ricicla, si mette, si vendono…)",
        "kind": "pattern",
        "patterns": [
          [
            "si",
            "ricicla|riciclano|usa|usano|vende|vendono|mette|mettono|fa|fanno|spreca|sprecano|raccolgono|portano|trova|trovano|può|deve"
          ]
        ]
      },
      {
        "id": "opinion",
        "label": "You give your opinion with penso che / credo che / non credo che",
        "kind": "pattern",
        "patterns": [
          [
            "penso|credo|pensiamo",
            "che"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Nel mio quartiere si ricicla abbastanza: la carta, la plastica e il vetro si mettono in bidoni diversi. Purtroppo c’è ancora molto traffico e l’aria è inquinata. Penso che sia importante chiudere il centro alle macchine. Non credo che sia difficile: a Bologna lo fanno già. Il sabato faccio volontariato e puliamo il parco con altri vicini.",
    "checklist": [
      "I explain what's done with si + verb (si ricicla, si mettono).",
      "I give my opinion with penso che / non credo che + subjunctive (sia, faccia, possa).",
      "I suggest a solution for my neighborhood."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.racconto",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-b1-u10-l05",
    "title": "What they told you",
    "instructions": "Write about a recent conversation with a friend (real or made up): what they told you or explained (ha detto che, ha raccontato che + imperfetto), what they asked you (mi ha chiesto se) and what they asked you to do (mi ha chiesto di + infinitive).",
    "prompts": [
      "Chi ti ha raccontato una notizia?",
      "Cosa ti ha detto? Cosa ti ha chiesto?"
    ],
    "requirements": [
      {
        "id": "reported",
        "label": "You report what was said with ha detto / ha spiegato / ha raccontato che",
        "kind": "pattern",
        "patterns": [
          [
            "ha|hanno",
            "detto|spiegato|raccontato",
            "che"
          ]
        ]
      },
      {
        "id": "asked",
        "label": "You report a question or a request with chiesto se / chiesto di",
        "kind": "pattern",
        "patterns": [
          [
            "chiesto",
            "se|di"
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
        "label": "You end with a period, exclamation point or question mark",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ieri ho parlato con la mia amica Sara. Mi ha raccontato che il suo capo le ha offerto un nuovo lavoro a Milano. Ha detto che era molto contenta, ma anche un po’ stanca della sua città. Mi ha chiesto se volevo andare con lei a Milano sabato. Mi ha chiesto anche di scrivere un’email al suo capo. Le ho detto di sì!",
    "checklist": [
      "I use ha detto / ha raccontato che and shift the present to the imperfetto (era, aveva).",
      "I report questions with mi ha chiesto se and requests with mi ha chiesto di + infinitive.",
      "I say who told me and when."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.opinione",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-b1-u11-l05",
    "title": "Your opinion",
    "instructions": "Give your opinion on a topic (working from home, living in the city or in the country…). Present one advantage and one disadvantage with da un lato… dall’altro, and say what you'd do if you could choose (se potessi…, se avessi…, + andrei, comprerei…).",
    "prompts": [
      "Qual è la tua opinione sul lavoro da casa?",
      "Cosa faresti se potessi?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "You give your opinion (secondo me, per me, sono contrario…)",
        "kind": "pattern",
        "patterns": [
          [
            "secondo",
            "me"
          ],
          [
            "per",
            "me"
          ],
          [
            "sono",
            "contrario|contraria"
          ]
        ]
      },
      {
        "id": "sides",
        "label": "You compare two sides with da un lato… dall'altro",
        "kind": "pattern",
        "patterns": [
          [
            "da",
            "un",
            "lato"
          ]
        ]
      },
      {
        "id": "hypothesis",
        "label": "You imagine with se + avessi / potessi / fossi",
        "kind": "pattern",
        "patterns": [
          [
            "se",
            "avessi|potessi|fossi"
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
    "model": "Secondo me il lavoro da casa ha molti vantaggi. Da un lato non perdo tempo sul treno, dall'altro posso organizzare meglio la giornata. Però c'è anche uno svantaggio: a casa sono sempre solo. Se potessi, andrei in ufficio solo due volte alla settimana. Se fossi il capo, farei così per tutti!",
    "checklist": [
      "I give my opinion with secondo me or sono contrario / contraria.",
      "I compare with da un lato… dall’altro and talk about vantaggi and svantaggi.",
      "After se I use avessi, potessi or fossi, and the conditional in the other half (andrei, farei)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.reclamo",
    "kind": "guided",
    "codes": [],
    "lesson": "ite-b1-u12-l05",
    "title": "A formal complaint",
    "instructions": "Write a formal complaint (real or made up) about a broken appliance, a hotel or a service. Use Lei: start with Gentile… and Le scrivo per segnalare…, explain the problem with connectors (dato che, anche se, nonostante, perciò) and ask for a solution (a refund, a repair…). End with Cordiali saluti.",
    "prompts": [
      "Che problema vuoi segnalare?",
      "Che cosa chiedi?"
    ],
    "requirements": [
      {
        "id": "formal",
        "label": "You write in a formal register (Le scrivo per…)",
        "kind": "pattern",
        "patterns": [
          [
            "le",
            "scrivo",
            "per"
          ]
        ]
      },
      {
        "id": "connectors",
        "label": "You use at least one connector (dato che, anche se, nonostante, perciò)",
        "kind": "pattern",
        "patterns": [
          [
            "anche",
            "se"
          ],
          [
            "perciò"
          ],
          [
            "dato",
            "che"
          ],
          [
            "nonostante"
          ]
        ]
      },
      {
        "id": "solution",
        "label": "You ask for a solution (il rimborso, riparare, cambiare…)",
        "kind": "pattern",
        "patterns": [
          [
            "rimborso"
          ],
          [
            "riparare"
          ],
          [
            "cambiare"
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
    "model": "Gentile Direzione, Le scrivo per segnalare un problema con la lavatrice che ho comprato il mese scorso. Dato che è ancora in garanzia, ho chiamato l'assistenza clienti tre volte. Nonostante le mie chiamate, nessuno è venuto a riparare il guasto. Anche se capisco che avete molto lavoro, aspetto da due settimane. Perciò chiedo una lavatrice nuova o il rimborso. Cordiali saluti.",
    "checklist": [
      "I use Lei and the set phrases Gentile…, Le scrivo per segnalare…, Cordiali saluti.",
      "I explain the problem with dato che, anche se (with the indicative), nonostante or perciò.",
      "I ask for a specific solution: il rimborso, riparare, cambiare."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "ite.b1.wt.libero-problema",
    "kind": "free",
    "codes": [],
    "lesson": "ite-b1-u12-final",
    "block": 1,
    "title": "Free writing: a problem you solved",
    "instructions": "Tell about a problem you had (at home, on a trip, at work or with something you bought) and how you solved it. Explain the causes and consequences with connectors and say what you learned. There's no single right answer: compare your text with the model and go through the checklist.",
    "prompts": [
      "Che problema hai avuto?",
      "Come l’hai risolto?",
      "Che cosa hai imparato?"
    ],
    "requirements": [
      {
        "id": "connectors",
        "label": "Tip: link your ideas with dato che, anche se, nonostante, perciò",
        "kind": "pattern",
        "patterns": [
          [
            "anche",
            "se"
          ],
          [
            "perciò"
          ],
          [
            "dato",
            "che"
          ],
          [
            "nonostante"
          ]
        ],
        "optional": true
      },
      {
        "id": "solved",
        "label": "Tip: say how it was solved (risolto, riparato, alla fine…)",
        "kind": "pattern",
        "patterns": [
          [
            "risolto"
          ],
          [
            "riparato"
          ],
          [
            "alla",
            "fine"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Tip: about 80 words",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "L'anno scorso ho avuto un problema con il mio portatile. Dato che era guasto, per una settimana sono andata a lavorare in ufficio. Ho chiamato l'assistenza clienti, ma all'inizio non c'era nessuno. Anche se ero molto stanca, ho scritto una lamentela gentile e ho spiegato tutto. Nonostante le feste, il giorno dopo è venuto un tecnico e ha risolto il problema in un'ora. Alla fine il negozio mi ha chiesto scusa. Perciò adesso penso che con calma si può risolvere quasi tutto. E se c'è un problema, è meglio chiamare subito l'assistenza clienti!",
    "checklist": [
      "I tell the problem in order with the passato prossimo and the imperfetto.",
      "I link my ideas with dato che, anche se, nonostante and perciò.",
      "I say how it was solved and what I learned."
    ]
  }
];
