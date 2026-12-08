// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const IT_FROM_FR_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itf.a1.wt.presentazione",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a1-u02-l05",
    "title": "Présente-toi",
    "instructions": "Présente-toi en italien (vrai ou inventé) : salue, dis comment tu t’appelles, d’où tu viens et ce que tu es (studente, studentessa…).",
    "prompts": [
      "Come ti chiami?",
      "Di dove sei?"
    ],
    "requirements": [
      {
        "id": "name",
        "label": "Tu dis comment tu t’appelles (mi chiamo…)",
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
        "label": "Tu dis d’où tu viens (sono di…)",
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
    "model": "Ciao! Mi chiamo Marta. Sono di Córdoba. Sono argentina e sono studentessa.",
    "checklist": [
      "Je salue au début.",
      "J’utilise sono pour dire d’où je viens et ce que je suis."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itf.a1.wt.famiglia",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a1-u04-l05",
    "title": "Ta famille",
    "instructions": "Décris ta famille : qui sont ses membres et comment ils s’appellent. Utilise mio et mia.",
    "prompts": [
      "Come si chiama tua madre?",
      "Hai fratelli?"
    ],
    "requirements": [
      {
        "id": "possessive",
        "label": "Tu utilises mio ou mia (mio padre, mia sorella…)",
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
        "label": "Tu dis comment s’appelle quelqu’un (si chiama…)",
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
    "model": "La mia famiglia è piccola. Mia madre si chiama Anna e mio padre si chiama Marco. Ho un fratello e una sorella. Mia sorella ha dieci anni.",
    "checklist": [
      "J’utilise mia avec les femmes et mio avec les hommes.",
      "Je dis comment s’appelle chacun."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itf.a1.wt.casa",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a1-u06-l05",
    "title": "Ta maison",
    "instructions": "Décris ta maison ou ton appartement : quelles pièces il y a et ce qu’il y a dans chacune.",
    "prompts": [
      "Cosa c’è in cucina?",
      "Dov'è il letto?"
    ],
    "requirements": [
      {
        "id": "there-is",
        "label": "Tu dis ce qu’il y a avec c'è ou ci sono",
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
        "label": "Tu nommes une pièce avec nel / nella (nel soggiorno, nella cucina…)",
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
    "model": "Nel soggiorno c'è un divano grande. Nella cucina c'è un tavolo e ci sono quattro sedie. Nella mia camera c'è un letto.",
    "checklist": [
      "J’utilise c'è avec une chose et ci sono avec plusieurs.",
      "J’utilise nel et nella avec les pièces."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itf.a1.wt.routine",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a1-u08-l05",
    "title": "Ta routine",
    "instructions": "Raconte ce que tu fais un jour normal : le matin, ensuite et le soir.",
    "prompts": [
      "Ti svegli presto?",
      "Lavori o studi?"
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "Tu utilises un verbe pronominal (mi sveglio, mi alzo)",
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
        "label": "Tu dis quand (la mattina, la sera)",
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
    "model": "La mattina mi sveglio e mi alzo. Faccio colazione a casa. Poi studio e lavoro. La sera leggo un libro e dormo.",
    "checklist": [
      "J’utilise mi sveglio et mi alzo.",
      "J’organise ma journée avec la mattina, poi et la sera."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itf.a1.wt.gusti",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a1-u11-l05",
    "title": "Ce que tu aimes",
    "instructions": "Raconte ce que tu aimes et ce que tu n’aimes pas : plats, activités, animaux…",
    "prompts": [
      "Cosa ti piace?",
      "Ti piace cucinare?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Tu dis ce que tu aimes (mi piace / mi piacciono)",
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
        "label": "Tu dis ce que tu n’aimes pas (non mi piace…)",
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
    "model": "Mi piace il calcio e mi piace cucinare. Mi piacciono i gatti. Non mi piace ballare. E a te, cosa ti piace?",
    "checklist": [
      "J’utilise mi piace avec une chose et mi piacciono avec plusieurs.",
      "Je dis quelque chose que je n’aime pas avec non."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itf.a1.wt.lavoro",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a1-u13-l05",
    "title": "Ton travail et celui de ta famille",
    "instructions": "Raconte quel est ton métier (ou ce que tu étudies), quel est le métier d’autres personnes de ta famille, et où vous travaillez.",
    "prompts": [
      "Che lavoro fai?",
      "Dove lavorano i tuoi genitori?"
    ],
    "requirements": [
      {
        "id": "job",
        "label": "Tu dis un métier (sono infermiere, faccio il cuoco…)",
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
        "label": "Tu dis où quelqu’un travaille (lavoro in…, lavorano in…)",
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
    "model": "Mi chiamo Luca e sono infermiere. Lavoro in ospedale, la sera. Mia sorella è insegnante. I miei genitori lavorano in un negozio.",
    "checklist": [
      "Je dis le métier sans article avec sono.",
      "J’utilise lavoriamo / lavorano au pluriel."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itf.a1.wt.uscita",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a1-u16-l05",
    "title": "Un message pour sortir",
    "instructions": "Écris à un ami pour sortir le week-end : où vous allez, comment vous y allez et ce que vous faites après.",
    "prompts": [
      "Dove andiamo sabato?",
      "Come andiamo?"
    ],
    "requirements": [
      {
        "id": "place",
        "label": "Tu dis où (al mare, alla stazione, in montagna…)",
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
        "label": "Tu dis comment vous y allez (in treno, a piedi…)",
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
    "model": "Ciao Sara! Sabato andiamo al mare? Andiamo in treno, alle nove. La sera andiamo al cinema. Va bene?",
    "checklist": [
      "J’utilise al / alla pour dire où.",
      "J’utilise in avec les transports (ou a piedi)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itf.a1.wt.libero-io",
    "kind": "free",
    "codes": [],
    "lesson": "itf-a1-u16-final",
    "block": 1,
    "title": "Texte libre : moi",
    "instructions": "Écris un texte libre sur toi : qui tu es, ta famille, ta routine, ce que tu aimes et quelque chose que tu as fait hier. Il n’y a pas de bonne réponse : compare avec le modèle et vérifie la liste.",
    "prompts": [
      "Chi sei?",
      "Cosa ti piace?",
      "Cosa hai fatto ieri?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Indice : parle de quelque chose que tu aimes (mi piace…)",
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
        "label": "Indice : raconte quelque chose d’hier (ieri ho… / ieri sono andato…)",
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
        "label": "Indice : environ 40 mots",
        "kind": "min_words",
        "min": 40,
        "optional": true
      }
    ],
    "model": "Ciao! Mi chiamo Luca e sono di Rosario. Sono studente e la sera faccio il cameriere in un ristorante. La mia famiglia è piccola: mio padre, mia madre e una sorella. La mattina studio e la sera lavoro. Mi piace il calcio e mi piace viaggiare. Ieri sono andato al cinema con i miei amici e ho visto un film italiano. Oggi sono un po’ stanco, ma sono felice!",
    "checklist": [
      "Je me présente et je parle de ma famille.",
      "Je raconte ma routine avec des verbes au présent.",
      "Je raconte quelque chose d’hier avec ho / sono + participe."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.fine-settimana",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a2-u01-l05",
    "title": "Ton week-end",
    "instructions": "Raconte ce que tu as fait le week-end dernier : ce que tu as fait chaque jour et avec qui.",
    "prompts": [
      "Cosa hai fatto sabato?",
      "E domenica?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Tu utilises le passato prossimo avec avere (ho dormito, ho fatto…)",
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
        "label": "Tu dis quand (ieri, stamattina, sabato scorso…)",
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
    "model": "Sabato scorso ho dormito fino alle dieci. Poi ho fatto la spesa al supermercato. La sera ho visto un film con Sara. Domenica ho letto un libro e ho pulito la casa.",
    "checklist": [
      "J’utilise ho + participe (dormito, fatto, letto).",
      "Je situe chaque chose dans le temps."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.viaggio",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a2-u02-l05",
    "title": "Un voyage",
    "instructions": "Raconte un voyage : où tu es allé, quand, combien de temps tu es resté et quand tu es rentré.",
    "prompts": [
      "Dove sei andato?",
      "Quando sei tornato?"
    ],
    "requirements": [
      {
        "id": "essere",
        "label": "Tu utilises le passato prossimo avec essere (sono andata, siamo partiti…)",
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
        "label": "Tu dis il y a combien de temps avec fa (due anni fa…)",
        "kind": "pattern",
        "patterns": [
          [
            "fa"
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
    "model": "Due anni fa sono andata in Sicilia con mia sorella. Siamo partite da Roma in aereo. Siamo state a Palermo una settimana. Siamo andate al mare tutti i giorni e una sera siamo uscite con amici italiani. Sono tornata a casa molto felice.",
    "checklist": [
      "J’utilise essere avec andare, partire, tornare.",
      "J’accorde le participe (andata, partite)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.prenotazione",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a2-u03-l05",
    "title": "Un e-mail pour réserver",
    "instructions": "Écris à un hôtel pour réserver une chambre : quelle chambre tu veux, pour quels jours, et pose une question poliment.",
    "prompts": [
      "Che camera desidera?",
      "Per quante notti?"
    ],
    "requirements": [
      {
        "id": "book",
        "label": "Tu demandes la réservation avec vorrei prenotare…",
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
        "label": "Tu dis quelle chambre (camera doppia / singola)",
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
    "model": "Buongiorno, vorrei prenotare una camera doppia per venerdì e sabato. La colazione è compresa? Posso pagare con la carta? Grazie.",
    "checklist": [
      "Je salue et je demande poliment (vorrei, posso…?).",
      "Je dis quelle chambre et pour quels jours."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.infanzia",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a2-u04-l05",
    "title": "Quand tu étais petit",
    "instructions": "Raconte ta vie quand tu étais petit ou petite : où tu habitais, ce que tu faisais d’habitude et ce que tu aimais.",
    "prompts": [
      "Dove abitavi da piccolo?",
      "Cosa facevi d’estate?"
    ],
    "requirements": [
      {
        "id": "imperfetto",
        "label": "Tu utilises l’imperfetto (abitavo, giocavo, avevo, ero…)",
        "kind": "pattern",
        "patterns": [
          [
            "ero|era|eravamo|avevo|aveva|abitavo|giocavo|andavo|facevo"
          ]
        ]
      },
      {
        "id": "when",
        "label": "Tu situes le souvenir (quando ero piccolo, da piccola…)",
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
    "model": "Quando ero piccola, abitavo in un paese in campagna. Avevo un cane e giocavo sempre in piazza con i miei amici. Di solito d’estate andavo al mare con i nonni. Ero molto felice.",
    "checklist": [
      "J’utilise l’imperfetto pour ce que je faisais d’habitude.",
      "Je dis ce qu’il y avait et ce que j’aimais."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.fatto",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a2-u05-l05",
    "title": "Quelque chose qui t’est arrivé",
    "instructions": "Raconte quelque chose qui t’est arrivé : comment était le décor, ce qui s’est passé tout à coup et comment ça s’est terminé.",
    "prompts": [
      "Cos’è successo?",
      "Che tempo faceva?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Tu décris le décor à l’imperfetto (pioveva, ero, stavo…)",
        "kind": "pattern",
        "patterns": [
          [
            "pioveva|ero|era|stavo|c'era"
          ]
        ]
      },
      {
        "id": "event",
        "label": "Tu racontes l’événement au passato prossimo (è caduto, ho perso…)",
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
        "label": "Tu utilises un connecteur (mentre, all'improvviso, per fortuna, quindi)",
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
    "model": "Ieri pioveva e io ero in autobus. Mentre stavo leggendo, all'improvviso una signora è caduta. Ho aiutato la signora e ho chiamato subito il medico. Per fortuna non è successo niente.",
    "checklist": [
      "Le décor à l’imperfetto, l’événement au passato prossimo.",
      "J’utilise des connecteurs pour organiser mon récit."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.invito",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a2-u06-l05",
    "title": "Inviter et répondre",
    "instructions": "Écris deux messages : dans le premier, tu invites un ami à quelque chose (fête, cinéma, apéritif) ; dans le second, ton ami répond oui ou qu’il ne peut pas.",
    "prompts": [
      "Ti va di venire?",
      "Che ne dici di sabato?"
    ],
    "requirements": [
      {
        "id": "invite",
        "label": "Tu invites avec ti va di…? ou che ne dici di…?",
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
        "label": "Tu réponds avec volentieri, d'accordo ou mi dispiace",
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
    "model": "Ciao Marco! Sabato prossimo faccio una festa per il mio compleanno. Ti va di venire? Sarà a casa mia, alle nove. Ciao Chiara! Volentieri, verrò con Sara. Porto il dolce?",
    "checklist": [
      "J’invite en donnant le jour, l’heure et le lieu.",
      "Je réponds poliment, même si je ne peux pas."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.candidatura",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a2-u07-l05",
    "title": "Un e-mail pour un emploi",
    "instructions": "Écris un e-mail formel pour demander un entretien : qui tu es, ce que tu fais actuellement et depuis quand, et ce que tu as étudié.",
    "prompts": [
      "Cosa fa attualmente?",
      "Da quanto tempo?"
    ],
    "requirements": [
      {
        "id": "now",
        "label": "Tu dis ce que tu fais maintenant (attualmente…)",
        "kind": "pattern",
        "patterns": [
          [
            "attualmente"
          ]
        ]
      },
      {
        "id": "since",
        "label": "Tu dis depuis quand avec da (da due anni…)",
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
    "model": "Buongiorno, mi chiamo Tommaso. Attualmente lavoro in un negozio di scarpe, da due anni. Mi sono laureato in economia l’anno scorso. Vorrei un colloquio con voi. Posso venire lunedì o martedì. Grazie.",
    "checklist": [
      "J’utilise un registre formel et poli.",
      "Je dis ce que je fais, depuis quand et ce que j’ai étudié."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.consigli",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a2-u08-l05",
    "title": "Des conseils pour un ami malade",
    "instructions": "Un ami est malade. Écris-lui un message avec des conseils : ce qu’il doit faire et ce qu’il ne doit pas faire.",
    "prompts": [
      "Cosa ti fa male?",
      "Hai la febbre?"
    ],
    "requirements": [
      {
        "id": "imperative",
        "label": "Tu donnes des conseils à l’impératif (riposati, bevi, prendi…)",
        "kind": "pattern",
        "patterns": [
          [
            "riposati|bevi|prendi|dormi|mangia|cammina"
          ]
        ]
      },
      {
        "id": "negative",
        "label": "Tu dis ce qu’il ne doit pas faire (non uscire, non mangiare…)",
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
    "model": "Povero Luca! Riposati e bevi tanta acqua. Prendi un tè caldo. Non uscire stasera e non lavorare troppo. Se domani hai ancora la febbre, vai dal medico!",
    "checklist": [
      "J’utilise l’impératif avec tu.",
      "J’utilise non + infinitif pour ce qu’il ne doit pas faire."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.negozio",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a2-u09-l05",
    "title": "Recommander un magasin",
    "instructions": "Recommande à un ami un magasin ou un marché : compare-le à un autre endroit et dis pourquoi c’est le meilleur.",
    "prompts": [
      "Dove fai la spesa?",
      "Perché è il migliore?"
    ],
    "requirements": [
      {
        "id": "compare",
        "label": "Tu compares avec più / meno (più buona, meno cara…)",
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
        "label": "Tu dis lequel est le meilleur (il migliore, la più…)",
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
    "model": "Al mercato la frutta è più buona e meno cara del supermercato. Il negozio di Marco è il migliore del quartiere: le giacche sono bellissime. A luglio ci sono anche i saldi!",
    "checklist": [
      "Je compare avec più / meno … di.",
      "Je dis lequel est le meilleur et pourquoi."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.messaggio",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a2-u10-l05",
    "title": "Un message avec des pronoms",
    "instructions": "Écris à une amie : raconte-lui un problème avec ton portable, dis-lui quand tu l’appelles et ce que tu vas faire avec d’autres personnes ou d’autres choses.",
    "prompts": [
      "Quando mi chiami?",
      "Hai sentito Marco?"
    ],
    "requirements": [
      {
        "id": "you",
        "label": "Tu utilises ti (ti chiamo, ti scrivo…)",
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
        "label": "Tu utilises lo, la, gli ou le avant le verbe",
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
    "model": "Ciao Giulia! Il mio cellulare non ha batteria, quindi ti scrivo dal portatile. Stasera lo carico e ti chiamo. Hai sentito Marco? Io lo vedo domani e gli porto il libro. Un abbraccio!",
    "checklist": [
      "Je place les pronoms avant le verbe.",
      "J’utilise gli pour lui et le pour elle."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.opinione",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-a2-u12-l05",
    "title": "Ton avis",
    "instructions": "Donne ton avis sur une habitude italienne (le cappuccino après le déjeuner, l’apéritif…) : ce que tu en penses et ce qu’en pense une autre personne.",
    "prompts": [
      "Cosa ne pensi?",
      "Sei d’accordo?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Tu donnes ton avis (secondo me, penso di…, per me)",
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
        "label": "Tu utilises un connecteur (invece, comunque, purtroppo, ma)",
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
        "label": "Tu utilises le conditionnel (sarebbe, dovresti, preferirei…)",
        "kind": "pattern",
        "patterns": [
          [
            "sarebbe|dovresti|preferirei|piacerebbe|vorrei|potrei"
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
    "model": "Secondo me il cappuccino dopo pranzo va bene: se mi piace, lo prendo! Mia sorella, invece, non è d'accordo. Per lei sarebbe meglio prendere un espresso. Comunque al bar nessuno dice niente.",
    "checklist": [
      "Je donne mon avis et celui d’une autre personne.",
      "J’utilise un connecteur et le conditionnel."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.libero-viaggio",
    "kind": "free",
    "codes": [],
    "lesson": "itf-a2-u06-final",
    "block": 1,
    "title": "Texte libre : organiser un voyage",
    "instructions": "Écris à un ami pour organiser un voyage ensemble : où vous irez, comment, où vous logerez et ce que vous ferez. Il n’y a pas une seule bonne réponse : compare avec le modèle et vérifie la liste.",
    "prompts": [
      "Dove andiamo?",
      "Come andiamo?",
      "Cosa facciamo?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Astuce : utilise le futur (andremo, partiremo, sarà…)",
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
        "label": "Astuce : dis où vous allez loger (albergo, camera…)",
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
        "label": "Astuce : environ 60 mots",
        "kind": "min_words",
        "min": 60,
        "optional": true
      }
    ],
    "model": "Ciao Sara! L’estate prossima andremo in Puglia, va bene? Partiremo da Roma in treno il primo agosto. Ho trovato un albergo vicino al mare: ho già prenotato una camera doppia, con la colazione compresa. Andremo al mare tutti i giorni e la sera mangeremo il pesce in trattoria. Il giorno prima facciamo la spesa insieme. Sarà una vacanza bellissima! Che ne dici?",
    "checklist": [
      "J’utilise le futur pour les projets.",
      "Je dis comment on y va, où on loge et ce qu’on fait.",
      "Je termine par une question à mon ami."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itf.a2.wt.libero-giorno",
    "kind": "free",
    "codes": [],
    "lesson": "itf-a2-u12-final",
    "block": 1,
    "title": "Texte libre : un jour que tu n’oublies pas",
    "instructions": "Raconte un jour spécial de ta vie : où tu étais, comment c’était, ce qui s’est passé et ce que tu penses aujourd’hui de ce jour-là. Il n’y a pas de bonne réponse : compare avec le modèle et vérifie la liste.",
    "prompts": [
      "Dove eri?",
      "Cos’è successo?",
      "Cosa ne pensi oggi?"
    ],
    "glossary": [
      {
        "term": "Colosseo",
        "meaning": "le Colisée"
      }
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Piste : la scène à l’imparfait (imperfetto : pioveva, ero…)",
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
        "label": "Piste : ton avis d’aujourd’hui (secondo me…)",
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
        "label": "Piste : environ 70 mots",
        "kind": "min_words",
        "min": 70,
        "optional": true
      }
    ],
    "model": "Il giorno più bello della mia vita? Il mio primo giorno in Italia, cinque anni fa. Sono arrivato a Roma la mattina presto. Pioveva e faceva freddo, ma ero molto felice. Mentre ero in autobus, all’improvviso ho visto il Colosseo. Poi ho perso il portafoglio, ma per fortuna un signore molto simpatico l’ha trovato. La sera abbiamo mangiato una pizza insieme. Secondo me, è stato il giorno migliore della mia vita!",
    "checklist": [
      "Je décris la scène à l’imparfait (imperfetto) et je raconte les faits au passato prossimo (passé composé).",
      "J’utilise des connecteurs (mentre, all’improvviso, per fortuna).",
      "Je termine par mon avis d’aujourd’hui."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.esperienza",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-b1-u01-l05",
    "title": "Une expérience inoubliable",
    "instructions": "Écris sur une expérience inoubliable (vraie ou inventée). Utilise le passato prossimo avec des participes irréguliers (ho vissuto, ho scelto, sono nato…), dis si c’était la première fois ou combien de fois tu l’as fait, et ce qui t’a surpris.",
    "prompts": [
      "Ti è mai capitato di realizzare un sogno?",
      "Quando è stato e cosa ti ha sorpreso?"
    ],
    "requirements": [
      {
        "id": "perfect",
        "label": "Tu utilises le passato prossimo (ho scelto, sono stata, ho visto…)",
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
        "label": "Tu dis combien de fois ou si c’était la première fois (per la prima volta, più volte, mai…)",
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
    "model": "Il mio sogno è sempre stato andare sulle Dolomiti. Nel 2022 ho scelto di andare in montagna con mia sorella e ho realizzato il mio sogno. Sono stata in montagna per la prima volta nella mia vita. Mi ha sorpreso il freddo: a luglio! Non ho mai visto niente di così bello. È stata un’esperienza indimenticabile.",
    "checklist": [
      "J’utilise le passato prossimo, aussi avec une date (nel 2022 ho scelto…).",
      "J’utilise des participes irréguliers : vissuto, scelto, detto, messo, vinto.",
      "Je dis ce que j’ai ressenti : mi ha sorpreso, è stata indimenticabile."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.passatempo",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-b1-u02-l05",
    "title": "Mon passe-temps",
    "instructions": "Écris sur ton passe-temps préféré (réel ou inventé) : depuis quand tu le pratiques (da + durée), comment tu as commencé, à quelle fréquence tu le fais et combien de temps ou ce qu’il faut (ci vuole / ci vogliono).",
    "prompts": [
      "Qual è il tuo passatempo preferito?",
      "Da quanto tempo lo fai?"
    ],
    "requirements": [
      {
        "id": "since",
        "label": "Tu dis depuis quand avec da + durée (da due anni, da sei mesi…)",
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
        "label": "Tu utilises cominciare a, smettere di ou continuare a",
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
        "label": "Tu dis ce qu’il faut avec ci vuole ou ci vogliono",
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
    "model": "Il mio passatempo preferito è nuotare. Nuoto da tre anni. Ho cominciato a nuotare dopo l’università, perché in palestra mi annoiavo. Adesso vado in piscina il martedì e il giovedì e mi rilasso moltissimo. Per nuotare bene ci vuole pazienza. Continuo a farlo anche d’inverno!",
    "checklist": [
      "J’utilise da + durée avec le présent pour ce que je fais encore.",
      "J’utilise cominciare a, smettere di ou continuare a + infinitif.",
      "Je dis ce qu’il faut avec ci vuole / ci vogliono."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.aneddoto",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-b1-u03-l05",
    "title": "Une anecdote drôle",
    "instructions": "Raconte une anecdote drôle ou une grosse frayeur (réelle ou inventée). Dis ce qui s’était passé avant avec le trapassato (avevo dimenticato, ero già uscito), raconte les faits au passato prossimo et organise le récit avec des connecteurs (appena, in quel momento, alla fine…).",
    "prompts": [
      "Cosa ti è successo?",
      "Cosa avevi dimenticato?"
    ],
    "requirements": [
      {
        "id": "pluperfect",
        "label": "Tu utilises le trapassato prossimo (avevo dimenticato, ero già uscito…)",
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
        "label": "Tu racontes les faits au passato prossimo (sono arrivato, ho visto…)",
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
        "label": "Tu utilises un connecteur (appena, in quel momento, finalmente, alla fine…)",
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
    "model": "L’anno scorso sono andata a Roma per un colloquio di lavoro. Appena sono arrivata alla stazione, mi sono accorta che avevo dimenticato i documenti a casa! In quel momento ho preso un grande spavento. Per fortuna ho chiamato mia sorella e lei mi ha mandato tutto per email. Al colloquio, per sbaglio, ho chiamato il capo «Marco»: che figuraccia! Alla fine abbiamo riso tutti e adesso lavoro a Roma.",
    "checklist": [
      "J’utilise le trapassato (avevo dimenticato, ero già uscito) pour ce qui s’était passé avant.",
      "Je raconte les faits au passato prossimo et le décor à l’imperfetto.",
      "J’organise le récit avec appena, in quel momento et alla fine, et je termine par une réaction."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.obiettivi",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-b1-u04-l05",
    "title": "Tes objectifs",
    "instructions": "Écris sur un objectif important pour toi (réel ou inventé). Dis ce que tu feras pour l’atteindre au futur (avrò, dovrò, potrò…), ce que tu feras quand quelque chose arrivera (quando avrò…) et pour quand (tra due anni, entro dicembre, un giorno…).",
    "prompts": [
      "Qual è il tuo obiettivo più grande?",
      "Cosa farai quando avrai tempo?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Tu utilises le futur (avrò, dovrò, potrò, vivrò…)",
        "kind": "pattern",
        "patterns": [
          [
            "avrò|potrò|dovrò|saprò|vivrò|andrò|farò|sarò|sarà|verrò|lavorerò|studierò|cercherò|viaggerò|cambierò|riuscirò|trasferirò|parlerò|finirò|chiamerò|scriverò|avremo|dovremo|andremo|compreremo|riusciremo"
          ]
        ]
      },
      {
        "id": "quando",
        "label": "Tu dis ce que tu feras quand quelque chose arrivera (quando avrò…, appena…)",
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
        "label": "Tu dis quand (tra due anni, entro…, un giorno, in futuro)",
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
    "model": "Il mio obiettivo più grande è cambiare vita. Adesso lavoro in un ufficio a Milano, ma tra due anni mi trasferirò al mare. Prima dovrò risparmiare un po’ di soldi. Quando avrò i soldi, vivrò in una piccola casa vicino a Lecce. Spero di aprire un bar e di lavorare con mia sorella. Un giorno, chissà, riuscirò a vivere sempre al sole!",
    "checklist": [
      "J’utilise le futur (avrò, dovrò, potrò, vivrò) pour mes projets.",
      "Après quando, j’utilise le futur, pas le présent : quando avrò…",
      "Je dis pour quand : tra due anni, entro…, un giorno."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.libero-dieci-anni",
    "kind": "free",
    "codes": [],
    "lesson": "itf-b1-u04-final",
    "block": 1,
    "title": "Texte libre : ta vie dans dix ans",
    "instructions": "Imagine ta vie dans dix ans : où tu vivras, ce que tu feras, avec qui tu seras et ce qui sera différent. Dis ce que tu feras quand certaines choses arriveront. Il n’y a pas de bonne réponse : compare ton texte avec le modèle et vérifie la liste.",
    "prompts": [
      "Dove vivrai tra dieci anni?",
      "Cosa farai quando avrai tempo?",
      "Qual è il tuo obiettivo?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Astuce : utilise le futur (avrò, vivrò, potrò…)",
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
        "label": "Astuce : dis ce que tu feras quand quelque chose arrivera (quando avrò…)",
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
        "label": "Astuce : dis quand (tra dieci anni, un giorno, in futuro)",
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
        "label": "Astuce : environ 80 mots",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Tra dieci anni la mia vita sarà molto diversa. Spero di vivere in Italia, magari a Bologna, in un appartamento vicino al centro. Avrò un lavoro nuovo e potrò parlare italiano ogni giorno con i miei colleghi. Quando avrò un po’ di tempo libero, viaggerò in tutta Europa con la mia famiglia. Il fine settimana andrò al mare con i miei amici e la sera andremo a mangiare la pizza insieme. Non so se riuscirò a fare tutto, ma il mio obiettivo è questo: un giorno cambierò vita!",
    "checklist": [
      "J’utilise le futur pour mes projets (vivrò, avrò, potrò, andrò).",
      "Après quando, j’utilise le futur : quando avrò tempo…",
      "Je dis quand et comment sera ma vie : tra dieci anni, un giorno."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.candidatura",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-b1-u05-l05",
    "title": "Un mail formel pour postuler",
    "instructions": "Écris un mail formel pour postuler à un poste ou à un stage (informations réelles ou inventées, sans coordonnées). Commence par Gentile…, donne la raison avec Le scrivo per…, raconte ce que tu as étudié et quelle expérience tu as, utilise spero che ou è importante che + congiuntivo et termine par Cordiali saluti. Utilise Lei tout le temps.",
    "prompts": [
      "Per quale posto si candida?",
      "Che esperienza ha?",
      "Cosa spera?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Tu commences par Gentile… (Gentile signora, Gentile dottore…)",
        "kind": "pattern",
        "patterns": [
          [
            "gentile|gentili"
          ]
        ]
      },
      {
        "id": "purpose",
        "label": "Tu donnes la raison (Le scrivo per…)",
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
        "label": "Tu utilises un souhait ou un besoin + che (spero che, è importante che, voglio che…)",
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
        "label": "Tu termines par Cordiali saluti",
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
    "model": "Gentile signora Ricci, Le scrivo per candidarmi al posto di assistente nella Sua azienda. Ho finito il corso di laurea in economia a Firenze e ho fatto un tirocinio di sei mesi in un albergo. Parlo bene l’inglese e lo spagnolo. Spero che il mio curriculum sia interessante per Lei. Grazie per il Suo tempo. Cordiali saluti, Elena.",
    "checklist": [
      "Je commence par Gentile… et je termine par Cordiali saluti et mon nom.",
      "J’utilise Lei tout le temps : Le scrivo, la Sua azienda, per Lei.",
      "Après spero che ou è importante che, le verbe se met au congiuntivo (sia, abbia, possa)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.consigli-visitatore",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-b1-u06-l05",
    "title": "Conseils pour un visiteur",
    "instructions": "Un ami va visiter une ville que tu connais (en Italie ou là où tu vis). Écris-lui un message avec des conseils : quoi voir, où dormir, quand y aller et une coutume du lieu. Utilise ti consiglio di + infinitif, è meglio che + congiuntivo et une phrase avec se + présent.",
    "prompts": [
      "Cosa consigli di visitare?",
      "Dove è meglio dormire?",
      "Cosa è educato fare?"
    ],
    "requirements": [
      {
        "id": "advise",
        "label": "Tu conseilles avec ti consiglio di… (ou Le consiglio di…)",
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
        "label": "Tu utilises è meglio che + congiuntivo (è meglio che tu prenoti…)",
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
        "label": "Tu recommandes avec se + présent (se vai…, se hai tempo…)",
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
    "model": "Ciao Marco! Se vai a Bologna a maggio, ti consiglio di fare un giro a piedi nel centro. È meglio che tu prenoti l’alloggio in anticipo, perché la città è spesso affollata. Se hai tempo, visita anche i negozi di artigianato. Prova le tagliatelle: sono buonissime! E ricorda: nei negozi è educato salutare con «buongiorno».",
    "glossary": [
      {
        "term": "tagliatelle",
        "meaning": "tagliatelles (pâtes typiques de Bologna)"
      },
      {
        "term": "ricorda",
        "meaning": "souviens-toi"
      }
    ],
    "checklist": [
      "Je conseille avec ti consiglio di + infinitif et è meglio che + congiuntivo (prenoti, vada, parta).",
      "J’utilise se + présent pour recommander : se vai…, se hai tempo…",
      "Je raconte une coutume du lieu : ce qui est educato et ce qui est maleducato."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.consigli-salute",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-b1-u07-l05",
    "title": "Des conseils pour un ami stressé",
    "instructions": "Un ami t’écrit qu’il est épuisé et très stressé. Réponds-lui : réagis avec une émotion (mi dispiace che…, mi preoccupa che…, sono contento che…) et donne-lui au moins deux conseils au conditionnel (al posto tuo, io farei…, potresti…, dovresti…).",
    "prompts": [
      "Come sta il tuo amico?",
      "Cosa faresti al posto suo?"
    ],
    "requirements": [
      {
        "id": "emotion",
        "label": "Tu réagis avec une émotion + che (mi dispiace che, mi preoccupa che, sono contento che…)",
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
        "label": "Tu donnes un conseil au conditionnel (al posto tuo, farei, potresti, dovresti…)",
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
    "model": "Ciao Paolo! Mi dispiace che tu sia così stanco e che tu abbia tanto stress. Mi preoccupa che tu lavori sempre fino a mezzanotte. Al posto tuo, io farei una pausa di qualche giorno al mare. Potresti anche fare movimento: più cammini, più dormi bene. E dovresti mangiare meglio, con più frutta e verdura. Sono contento che tu mi abbia scritto. Un abbraccio!",
    "checklist": [
      "Je réagis avec une émotion + congiuntivo (mi dispiace che tu sia…, mi preoccupa che tu lavori…).",
      "Je donne au moins deux conseils au conditionnel (al posto tuo, io farei…, potresti…, dovresti…).",
      "J’utilise le vocabulaire de la santé : stress, sonno, fare movimento, alimentazione."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.app",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-b1-u08-l05",
    "title": "Recommande une appli",
    "instructions": "Écris à un ami pour lui recommander une appli que tu utilises. Explique à quoi elle sert et ce qui te plaît (quello che mi piace…), utilise au moins un relatif avec préposition (con cui, in cui, di cui) et propose-lui quelque chose avec un pronom combiné (te lo mando…).",
    "prompts": [
      "Qual è l’app che usi di più?",
      "Che cosa ti piace di questa app?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Tu utilises un relatif (con cui, in cui, di cui ou quello che)",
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
        "label": "Tu utilises un pronom combiné (te lo, me lo, glielo…)",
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
    "model": "Ciao Giulia! Ti consiglio un’app per imparare le lingue: si chiama Parlami. È l’app con cui studio inglese ogni giorno, anche in autobus. Quello che mi piace di più sono le lezioni brevi. Gli utenti sono molto gentili e puoi parlare con persone di tutto il mondo. Se vuoi, ti mando il collegamento: te lo mando stasera. A presto!",
    "checklist": [
      "J’explique ce qu’est l’appli et j’utilise che, quello che ou un relatif avec cui.",
      "Je propose quelque chose avec un pronom combiné (te lo mando, glielo dico).",
      "J’utilise le vocabulaire de la technologie : utenti, collegamento, salvare, aggiornare."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.libera-tecnologia",
    "kind": "free",
    "codes": [],
    "lesson": "itf-b1-u08-final",
    "block": 1,
    "title": "Écriture libre : la technologie dans ta vie",
    "instructions": "Écris sur la place de la technologie dans ta vie : quels appareils et quelles applis tu utilises, comment tu parles avec ta famille et tes amis, ce que tu publies ou partages sur les réseaux et ce qui t’inquiète. Il n’y a pas de bonne réponse unique : compare ton texte avec le modèle et relis la liste.",
    "prompts": [
      "Quali app usi ogni giorno?",
      "Come parli con la tua famiglia e con i tuoi amici?",
      "Che cosa ti preoccupa dei social?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Suggestion : décris avec che, quello che ou cui (l’app che uso, la persona con cui…)",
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
        "label": "Suggestion : réagis ou donne ton avis (mi preoccupa che…, sono contento che…, secondo me…)",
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
        "label": "Suggestion : environ 80 mots",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Uso il cellulare tutto il giorno. Quello che uso di più sono i social e un’app con cui parlo con la mia famiglia. Ogni domenica faccio una videochiamata con i miei nonni in Sicilia. Uso anche il computer per il lavoro: devo salvare tutti i documenti e condivido i collegamenti con i colleghi. Mi piace pubblicare le foto dei miei viaggi, ma non pubblico tutto. Quello che mi preoccupa è il tempo: secondo me sto troppo al cellulare, e più lo uso, meno dormo. Per questo la sera non lo guardo dopo le dieci.",
    "checklist": [
      "J’utilise che, quello che et cui pour relier mes idées.",
      "Je parle de ce que je publie et partage (pubblicare, condividere, i social).",
      "Je donne mon avis ou je dis ce qui m’inquiète (secondo me…, quello che mi preoccupa…)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.quartiere",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-b1-u09-l05",
    "title": "Ton quartier et l’environnement",
    "instructions": "Écris sur ton quartier ou ta ville et l’environnement (avec des infos vraies ou inventées) : ce qu’on fait des déchets (si ricicla, si mette…), quels problèmes il y a et ce qu’il faut changer selon toi (penso che / non credo che + congiuntivo).",
    "prompts": [
      "Cosa si fa nel tuo quartiere per l’ambiente?",
      "Secondo te, cosa bisogna cambiare?"
    ],
    "requirements": [
      {
        "id": "si",
        "label": "Tu utilises si + verbe pour dire ce qu’on fait (si ricicla, si mette, si vendono…)",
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
        "label": "Tu donnes ton avis avec penso che / credo che / non credo che",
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
    "model": "Nel mio quartiere si ricicla abbastanza: la carta, la plastica e il vetro si mettono in bidoni diversi. Purtroppo c’è ancora molto traffico e l’aria è inquinata. Penso che sia importante chiudere il centro alle macchine. Non credo che sia difficile: a Bologna lo fanno già. Il sabato faccio volontariato e puliamo il parco con altri vicini.",
    "checklist": [
      "J’explique ce qu’on fait avec si + verbe (si ricicla, si mettono).",
      "Je donne mon avis avec penso che / non credo che + congiuntivo (sia, faccia, possa).",
      "Je propose une solution pour mon quartier."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.racconto",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-b1-u10-l05",
    "title": "Ce qu’on t’a raconté",
    "instructions": "Raconte une conversation récente avec un ami ou une amie (vraie ou inventée) : ce qu’il ou elle t’a raconté ou expliqué (ha detto che, ha raccontato che + imperfetto), ce qu’il ou elle t’a demandé (mi ha chiesto se) et ce qu’il ou elle t’a demandé de faire (mi ha chiesto di + infinitif).",
    "prompts": [
      "Chi ti ha raccontato una notizia?",
      "Cosa ti ha detto? Cosa ti ha chiesto?"
    ],
    "requirements": [
      {
        "id": "reported",
        "label": "Tu rapportes ce qu’on a dit avec ha detto / ha spiegato / ha raccontato che",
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
        "label": "Tu rapportes une question ou une demande avec chiesto se / chiesto di",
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
    "model": "Ieri ho parlato con la mia amica Sara. Mi ha raccontato che il suo capo le ha offerto un nuovo lavoro a Milano. Ha detto che era molto contenta, ma anche un po’ stanca della sua città. Mi ha chiesto se volevo andare con lei a Milano sabato. Mi ha chiesto anche di scrivere un’email al suo capo. Le ho detto di sì!",
    "checklist": [
      "J’utilise ha detto / ha raccontato che et je passe le présent à l’imperfetto (era, aveva).",
      "Je rapporte les questions avec mi ha chiesto se et les demandes avec mi ha chiesto di + infinitif.",
      "Je dis qui me l’a raconté et quand."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.opinione",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-b1-u11-l05",
    "title": "Ton avis",
    "instructions": "Donne ton avis sur un sujet (le télétravail, vivre en ville ou à la campagne…). Présente un avantage et un inconvénient avec da un lato… dall’altro, et dis ce que tu ferais si tu pouvais choisir (se potessi…, se avessi…, + andrei, comprerei…).",
    "prompts": [
      "Qual è la tua opinione sul lavoro da casa?",
      "Cosa faresti se potessi?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Tu donnes ton avis (secondo me, per me, sono contrario…)",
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
        "label": "Tu compares deux aspects avec da un lato… dall'altro",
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
        "label": "Tu imagines avec se + avessi / potessi / fossi",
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
    "model": "Secondo me il lavoro da casa ha molti vantaggi. Da un lato non perdo tempo sul treno, dall'altro posso organizzare meglio la giornata. Però c'è anche uno svantaggio: a casa sono sempre solo. Se potessi, andrei in ufficio solo due volte alla settimana. Se fossi il capo, farei così per tutti!",
    "checklist": [
      "Je donne mon avis avec secondo me ou sono contrario / contraria.",
      "Je compare avec da un lato… dall’altro et je parle de vantaggi et de svantaggi.",
      "Après se, j’utilise avessi, potessi ou fossi, et dans l’autre partie, le conditionnel (andrei, farei)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.reclamo",
    "kind": "guided",
    "codes": [],
    "lesson": "itf-b1-u12-l05",
    "title": "Une réclamation formelle",
    "instructions": "Écris une réclamation formelle (vraie ou inventée) pour un appareil en panne, un hôtel ou un service. Utilise Lei : commence par Gentile… et Le scrivo per segnalare…, explique le problème avec des connecteurs (dato che, anche se, nonostante, perciò) et demande une solution (le remboursement, une réparation…). Termine par Cordiali saluti.",
    "prompts": [
      "Che problema vuoi segnalare?",
      "Che cosa chiedi?"
    ],
    "requirements": [
      {
        "id": "formal",
        "label": "Tu écris dans un registre formel (Le scrivo per…)",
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
        "label": "Tu utilises au moins un connecteur (dato che, anche se, nonostante, perciò)",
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
        "label": "Tu demandes une solution (il rimborso, riparare, cambiare…)",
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
    "model": "Gentile Direzione, Le scrivo per segnalare un problema con la lavatrice che ho comprato il mese scorso. Dato che è ancora in garanzia, ho chiamato l'assistenza clienti tre volte. Nonostante le mie chiamate, nessuno è venuto a riparare il guasto. Anche se capisco che avete molto lavoro, aspetto da due settimane. Perciò chiedo una lavatrice nuova o il rimborso. Cordiali saluti.",
    "checklist": [
      "J’utilise Lei et les formules Gentile…, Le scrivo per segnalare…, Cordiali saluti.",
      "J’explique le problème avec dato che, anche se (avec l’indicatif), nonostante ou perciò.",
      "Je demande une solution concrète : il rimborso, riparare, cambiare."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itf.b1.wt.libero-problema",
    "kind": "free",
    "codes": [],
    "lesson": "itf-b1-u12-final",
    "block": 1,
    "title": "Écriture libre : un problème que tu as résolu",
    "instructions": "Raconte un problème que tu as eu (à la maison, en voyage, au travail ou avec quelque chose que tu as acheté) et comment tu l’as résolu. Explique les causes et les conséquences avec des connecteurs et dis ce que tu as appris. Il n’y a pas de bonne réponse unique : compare ton texte avec le modèle et relis la liste.",
    "prompts": [
      "Che problema hai avuto?",
      "Come l’hai risolto?",
      "Che cosa hai imparato?"
    ],
    "requirements": [
      {
        "id": "connectors",
        "label": "Conseil : relie tes idées avec dato che, anche se, nonostante, perciò",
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
        "label": "Conseil : dis comment ça s’est résolu (risolto, riparato, alla fine…)",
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
        "label": "Conseil : environ 80 mots",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "L'anno scorso ho avuto un problema con il mio portatile. Dato che era guasto, per una settimana sono andata a lavorare in ufficio. Ho chiamato l'assistenza clienti, ma all'inizio non c'era nessuno. Anche se ero molto stanca, ho scritto una lamentela gentile e ho spiegato tutto. Nonostante le feste, il giorno dopo è venuto un tecnico e ha risolto il problema in un'ora. Alla fine il negozio mi ha chiesto scusa. Perciò adesso penso che con calma si può risolvere quasi tutto. E se c'è un problema, è meglio chiamare subito l'assistenza clienti!",
    "checklist": [
      "Je raconte le problème dans l’ordre avec le passato prossimo et l’imperfetto.",
      "Je relie mes idées avec dato che, anche se, nonostante et perciò.",
      "Je dis comment ça s’est résolu et ce que j’ai appris."
    ]
  }
];
