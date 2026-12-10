// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const FR_FROM_IT_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fri.a1.wt.presentation",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a1-u02-l05",
    "title": "Presentati",
    "instructions": "Presentati in francese (con dati veri o inventati): saluta, di’ come ti chiami, di dove sei o dove abiti e che lingua parli.",
    "prompts": [
      "Tu t'appelles comment?",
      "Tu es d'où?"
    ],
    "glossary": [
      {
        "term": "Rosario",
        "meaning": "Rosario (città argentina)"
      }
    ],
    "requirements": [
      {
        "id": "name",
        "label": "Dici come ti chiami (je m'appelle…)",
        "kind": "pattern",
        "patterns": [
          [
            "je",
            "m'appelle"
          ]
        ]
      },
      {
        "id": "origin",
        "label": "Dici di dove sei o dove abiti (je suis de… / j'habite à…)",
        "kind": "pattern",
        "patterns": [
          [
            "je",
            "suis",
            "de"
          ],
          [
            "j'habite",
            "à"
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
    "model": "Bonjour! Je m'appelle Ana. Je suis argentine. J'habite à Rosario et je parle espagnol.",
    "checklist": [
      "Saluto all’inizio.",
      "Uso je suis per la nazionalità e j'habite à per la città.",
      "Al femminile aggiungo una e: argentine, française."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fri.a1.wt.famille",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a1-u04-l05",
    "title": "La tua famiglia",
    "instructions": "Presenta la tua famiglia: chi sono e come si chiamano. Usa mon, ma e mes.",
    "prompts": [
      "Ta mère s'appelle comment?",
      "Tu as des frères?"
    ],
    "requirements": [
      {
        "id": "possessive",
        "label": "Usi mon, ma o mes (mon père, ma sœur…)",
        "kind": "pattern",
        "patterns": [
          [
            "mon|ma|mes",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "name",
        "label": "Dici come si chiama qualcuno (il s'appelle… / elle s'appelle…)",
        "kind": "pattern",
        "patterns": [
          [
            "s'appelle"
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
    "model": "Voici ma famille. Mon père s'appelle Paul et ma mère s'appelle Marie. J'ai un frère et une sœur. Ma sœur a douze ans. J'ai aussi un chat.",
    "checklist": [
      "Uso ma con i femminili, mon con i maschili e mes con i plurali.",
      "Per l’età uso avoir: elle a douze ans."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fri.a1.wt.maison",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a1-u06-l05",
    "title": "La tua casa",
    "instructions": "Descrivi la tua casa o il tuo appartamento: quali stanze ha e che cosa c’è in ognuna.",
    "prompts": [
      "Qu'est-ce qu'il y a dans la cuisine?",
      "Où est le lit?"
    ],
    "requirements": [
      {
        "id": "there-is",
        "label": "Dici che cosa c’è con il y a (o il n'y a pas de)",
        "kind": "pattern",
        "patterns": [
          [
            "il",
            "y",
            "a"
          ],
          [
            "il",
            "n'y",
            "a"
          ]
        ]
      },
      {
        "id": "room",
        "label": "Nomini una stanza con dans (dans la cuisine, dans ma chambre…)",
        "kind": "pattern",
        "patterns": [
          [
            "dans",
            "la|le|ma|mon|une|un",
            "cuisine|chambre|salon|maison|salle"
          ],
          [
            "dans",
            "l'appartement"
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
    "model": "J'habite dans un appartement. Dans la cuisine, il y a une table et quatre chaises. Dans ma chambre, il y a un lit. Il n'y a pas de salon.",
    "checklist": [
      "Uso il y a per una cosa e per più cose.",
      "Al negativo scrivo il n'y a pas de (senza un né une)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fri.a1.wt.journee",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a1-u08-l05",
    "title": "La tua giornata",
    "instructions": "Racconta una giornata normale: che cosa fai la mattina, il pomeriggio e la sera. Metti in ordine le azioni con d'abord ed ensuite.",
    "prompts": [
      "Le matin, tu bois un café?",
      "Le soir, tu regardes la télé?"
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "Usi un verbo con me (je me lève, je me couche)",
        "kind": "pattern",
        "patterns": [
          [
            "me",
            "lève|couche"
          ]
        ]
      },
      {
        "id": "order",
        "label": "Metti in ordine con d'abord o ensuite",
        "kind": "pattern",
        "patterns": [
          [
            "d'abord|ensuite"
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
    "model": "Le matin, je me lève et je bois un café. D'abord, je mange du pain. Ensuite, je travaille. Le soir, je regarde la télé et je me couche.",
    "checklist": [
      "Uso je + verbo al presente.",
      "Metto in ordine la giornata con le matin, le soir, d'abord ed ensuite."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fri.a1.wt.loisirs",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a1-u11-l05",
    "title": "Il tuo tempo libero",
    "instructions": "Racconta che cosa ti piace e che cosa non ti piace fare nel tempo libero. Ricorda: j'aime le sport (con l’articolo).",
    "prompts": [
      "Tu aimes le sport?",
      "Qu'est-ce que tu fais le week-end?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Dici che cosa ti piace (j'aime, j'adore, je préfère, je déteste…)",
        "kind": "pattern",
        "patterns": [
          [
            "j'aime|j'adore|aime|adore|préfère|déteste"
          ]
        ]
      },
      {
        "id": "activity",
        "label": "Racconti un’attività con faire o jouer (je fais du sport, je joue au foot…)",
        "kind": "pattern",
        "patterns": [
          [
            "fais|fait|joue",
            "du|de|au"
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
    "model": "J'aime le sport et j'adore la musique. Le samedi, je fais du foot. Je joue de la guitare avec ma sœur. Je déteste cuisiner!",
    "checklist": [
      "Dopo j'aime e j'adore metto l’articolo: le sport, la musique.",
      "Con un verbo uso l’infinito: je déteste cuisiner."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fri.a1.wt.achats",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a1-u12-l05",
    "title": "In un negozio",
    "instructions": "Scrivi quello che dici a un commesso: che cosa cerchi, chiedi il prezzo e reagisci.",
    "prompts": [
      "Vous cherchez un sac?",
      "C'est combien?"
    ],
    "requirements": [
      {
        "id": "looking",
        "label": "Dici che cosa cerchi (je cherche…)",
        "kind": "pattern",
        "patterns": [
          [
            "je",
            "cherche"
          ]
        ]
      },
      {
        "id": "question",
        "label": "Fai una domanda (combien, pourquoi, comment, quel…)",
        "kind": "pattern",
        "patterns": [
          [
            "combien|pourquoi|comment|quel|quelle|qui"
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
    "model": "Bonjour monsieur! Je cherche un sac noir pour mon fils. C'est combien? Cinquante euros? C'est cher! Merci, au revoir.",
    "checklist": [
      "Saluto con monsieur o madame.",
      "Chiedo il prezzo con c'est combien?"
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fri.a1.wt.travail",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a1-u13-l05",
    "title": "Il tuo lavoro",
    "instructions": "Racconta che cosa fai (lavoro o studio), dove e quando cominci e finisci. Aggiungi qualcuno della tua famiglia.",
    "prompts": [
      "Qu'est-ce que tu fais dans la vie?"
    ],
    "requirements": [
      {
        "id": "job",
        "label": "Dici un mestiere senza articolo (je suis professeur…)",
        "kind": "pattern",
        "patterns": [
          [
            "suis|est|sommes|sont",
            "médecin|infirmier|infirmière|serveur|serveuse|vendeur|vendeuse|professeur|professeure|ingénieur|ingénieure|boulanger|boulangère|étudiant|étudiante"
          ]
        ]
      },
      {
        "id": "work",
        "label": "Dici dove lavori o studi (je travaille dans… / à…)",
        "kind": "pattern",
        "patterns": [
          [
            "travaille|travaillons|travaillent",
            "dans|à|au|aux|chez"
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
    "model": "Je suis professeur. Je travaille dans une école. Je commence le matin et je finis le soir. Ma sœur est médecin. Elle travaille à l'hôpital.",
    "checklist": [
      "Dico il mestiere senza un né une: je suis médecin.",
      "Uso dans une école, à l'hôpital, au bureau."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fri.a1.wt.portrait",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a1-u14-l05",
    "title": "Descrivi qualcuno",
    "instructions": "Descrivi un amico o qualcuno della tua famiglia: com’è fisicamente e che carattere ha.",
    "prompts": [
      "Comment est-il?"
    ],
    "requirements": [
      {
        "id": "description",
        "label": "Descrivi con il est / elle est + aggettivo",
        "kind": "pattern",
        "patterns": [
          [
            "il|elle",
            "est",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "hair-eyes",
        "label": "Nomini i capelli o gli occhi (il a les cheveux… / les yeux…)",
        "kind": "pattern",
        "patterns": [
          [
            "les",
            "cheveux|yeux"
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
    "model": "Mon ami s'appelle Hugo. Il est grand et mince. Il a les cheveux courts et les yeux bleus. Il est très sympa et assez drôle.",
    "checklist": [
      "Accordo l’aggettivo: il est grand, elle est grande.",
      "Per capelli e occhi uso avoir: il a les yeux bleus."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fri.a1.wt.projets",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a1-u17-l05",
    "title": "I tuoi progetti",
    "instructions": "Racconta i tuoi progetti per il fine settimana o per le vacanze: dove vai, con chi e con quale mezzo di trasporto.",
    "prompts": [
      "Tu vas où ce week-end?",
      "Tu prends le train?"
    ],
    "requirements": [
      {
        "id": "near-future",
        "label": "Usi aller + infinito (je vais visiter…, on va prendre…)",
        "kind": "pattern",
        "patterns": [
          [
            "vais|vas|va|allons|allez|vont",
            "prendre|visiter|partir|rester|voyager|faire|danser|cuisiner|jouer|lire|manger|travailler|aller|regarder|écouter|dormir"
          ]
        ]
      },
      {
        "id": "transport",
        "label": "Nomini un mezzo di trasporto (le train, en voiture, à pied…)",
        "kind": "pattern",
        "patterns": [
          [
            "train|bus|voiture|avion|métro|vélo|pied"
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
    "model": "Ce week-end, je vais visiter Paris avec ma famille. On va prendre le train. Nous allons rester deux jours. La semaine prochaine, je vais partir à la mer.",
    "checklist": [
      "Uso aller coniugato + infinito per il futuro vicino.",
      "Uso prendre con i mezzi di trasporto: prendre le train."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fri.a1.wt.libre-moi",
    "kind": "free",
    "codes": [],
    "lesson": "fri-a1-u17-final",
    "block": 1,
    "title": "Testo libero: io",
    "instructions": "Scrivi un testo libero su di te: chi sei, la tua famiglia, la tua giornata, che cosa ti piace e i tuoi progetti. Non c'è una risposta giusta: confronta con il modello e controlla la lista.",
    "prompts": [
      "Tu t'appelles comment?",
      "Qu'est-ce que tu aimes?",
      "Tu vas où ce week-end?"
    ],
    "glossary": [
      {
        "term": "Rosario",
        "meaning": "Rosario (città argentina)"
      }
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Suggerimento: racconta una cosa che ti piace (j'aime…, j'adore…)",
        "kind": "pattern",
        "patterns": [
          [
            "j'aime|j'adore"
          ]
        ],
        "optional": true
      },
      {
        "id": "plans",
        "label": "Suggerimento: racconta un progetto (je vais + infinito)",
        "kind": "pattern",
        "patterns": [
          [
            "vais|va",
            "prendre|visiter|partir|rester|voyager|faire|danser|cuisiner|jouer|lire|manger|travailler|aller|regarder|écouter|dormir"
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
    "model": "Bonjour! Je m'appelle Lucas et je suis argentin. J'habite à Rosario. Je suis étudiant et le soir je travaille dans un supermarché. Ma famille est petite: mon père, ma mère et une sœur. J'aime la musique et j'adore le foot. Ce week-end, je vais visiter Paris avec ma sœur. On va prendre le train!",
    "checklist": [
      "Mi presento e parlo della mia famiglia.",
      "Racconto che cosa mi piace con l'articolo (le foot, la musique).",
      "Racconto un progetto con je vais + infinito."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.week-end",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u01-l05",
    "title": "Il tuo fine settimana",
    "instructions": "Racconta che cosa hai fatto lo scorso fine settimana: che cosa hai fatto ogni giorno e con chi. Usa il passé composé con avoir.",
    "prompts": [
      "Qu'est-ce que tu as fait samedi?",
      "Et dimanche?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Usi il passé composé con avoir (j'ai mangé, j'ai vu…)",
        "kind": "pattern",
        "patterns": [
          [
            "j'ai|ai|as|a|avons|avez|ont",
            "mangé|parlé|regardé|fini|dormi|fait|vu|bu|lu|pris|rangé|visité|perdu|appelé|eu|acheté|envoyé|reçu|réservé|choisi"
          ]
        ]
      },
      {
        "id": "time",
        "label": "Collochi i fatti nel tempo (samedi, dimanche, hier, le soir…)",
        "kind": "pattern",
        "patterns": [
          [
            "samedi|dimanche|hier|soir|matin|après-midi|week-end"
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
    "model": "Samedi, j'ai fait les courses et j'ai rangé la maison. Le soir, j'ai vu un film avec Paul. Dimanche, j'ai dormi et j'ai lu un livre. Je n'ai pas encore fini mon livre!",
    "checklist": [
      "Uso avoir + participio: j'ai fait, j'ai vu, j'ai lu.",
      "Al negativo, ne… pas circonda avoir: je n'ai pas fini."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.voyage",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u02-l05",
    "title": "Un viaggio",
    "instructions": "Racconta un viaggio che hai fatto: dove sei andato, quando sei partito e arrivato, quanto sei rimasto. Usa être con i verbi di movimento.",
    "prompts": [
      "Tu es allé où?",
      "Tu es resté combien de temps?"
    ],
    "glossary": [
      {
        "term": "Buenos Aires",
        "meaning": "Buenos Aires"
      },
      {
        "term": "Argentine",
        "meaning": "Argentina"
      }
    ],
    "requirements": [
      {
        "id": "etre",
        "label": "Usi être + participio (je suis allé, je suis arrivée…)",
        "kind": "pattern",
        "patterns": [
          [
            "suis|es|est|sommes|êtes|sont",
            "allé|allée|allés|allées|parti|partie|partis|parties|arrivé|arrivée|arrivés|arrivées|resté|restée|restés|restées|rentré|rentrée|rentrés|rentrées|venu|venue|venus|venues|tombé|tombée|tombés|tombées"
          ]
        ]
      },
      {
        "id": "ago",
        "label": "Dici quando è successo (il y a…, hier, le week-end dernier…)",
        "kind": "pattern",
        "patterns": [
          [
            "il",
            "y",
            "a"
          ],
          [
            "hier"
          ],
          [
            "dernier|dernière"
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
    "model": "Il y a deux ans, je suis allé en France. Je suis parti de Buenos Aires en avion. Je suis arrivé à Paris le matin. Je suis resté dix jours à l'hôtel. Ensuite, je suis rentré en Argentine.",
    "checklist": [
      "Con aller, partir, arriver, rester, rentrer e venir uso être.",
      "Se sono una donna, il participio prende la e: je suis allée (sono andata)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.reservation",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u03-l05",
    "title": "Prenotare un albergo",
    "instructions": "Scrivi all'albergo per prenotare una camera: per quante notti, come la vuoi e una domanda gentile.",
    "prompts": [
      "Pour combien de nuits?"
    ],
    "requirements": [
      {
        "id": "polite",
        "label": "Chiedi con cortesia (je voudrais, j'aimerais, pourriez-vous…)",
        "kind": "pattern",
        "patterns": [
          [
            "voudrais|j'aimerais|pourrais|pourriez-vous|pourriez"
          ]
        ]
      },
      {
        "id": "book",
        "label": "Dici che cosa vuoi prenotare (réserver une chambre…)",
        "kind": "pattern",
        "patterns": [
          [
            "réserver"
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
    "model": "Bonjour! Je voudrais réserver une chambre double pour deux nuits. J'aimerais une chambre au troisième étage. Le petit-déjeuner est compris? Merci beaucoup!",
    "checklist": [
      "Uso je voudrais o j'aimerais per chiedere.",
      "Chiudo con merci e una formula gentile."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.enfance",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u04-l05",
    "title": "Quando eri piccolo",
    "instructions": "Racconta com’era la tua vita quando eri piccolo: dove abitavi, com’era il posto e che cosa facevi sempre. Usa l’imparfait.",
    "prompts": [
      "Quand tu étais petit, tu habitais où?",
      "Qu'est-ce que tu faisais d'habitude?"
    ],
    "requirements": [
      {
        "id": "imparfait",
        "label": "Usi l’imparfait (j'étais, j'habitais, il y avait, je jouais…)",
        "kind": "pattern",
        "patterns": [
          [
            "j'étais|j'avais|j'habitais|jouais|jouait|c'était|avait|étais|allais|faisais|adorais|habitait"
          ]
        ]
      },
      {
        "id": "habit",
        "label": "Indichi l’abitudine (d'habitude, quand, avant, chaque…)",
        "kind": "pattern",
        "patterns": [
          [
            "d'habitude|quand|avant|chaque"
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
    "model": "Quand j'étais petit, j'habitais dans un village. Il y avait une église et beaucoup de vaches. D'habitude, je jouais dehors avec mon cousin. Chaque été, nous allions à la mer. C'était un bon souvenir.",
    "checklist": [
      "Descrivo e racconto abitudini con l’imparfait.",
      "Uso d'habitude, chaque e quand j'étais petit."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.histoire",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u05-l05",
    "title": "Che cos’è successo?",
    "instructions": "Racconta qualcosa che ti è successo: descrivi la scena con l’imparfait e i fatti con il passé composé. Usa un connettivo come soudain.",
    "prompts": [
      "Qu'est-ce qui s'est passé?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Descrivi la scena all’imparfait (il pleuvait, je rentrais…)",
        "kind": "pattern",
        "patterns": [
          [
            "pleuvait|rentrais|dormais|regardais|faisait|était|étais|avait"
          ]
        ]
      },
      {
        "id": "event",
        "label": "Racconti il fatto al passé composé (quelqu'un a volé…, j'ai perdu…)",
        "kind": "pattern",
        "patterns": [
          [
            "j'ai|ai|a|avons|ont",
            "mangé|parlé|regardé|fini|dormi|fait|vu|bu|lu|pris|rangé|visité|perdu|appelé|eu|acheté|envoyé|reçu|réservé|choisi|volé"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "Usi un connettivo (soudain, tout à coup, alors, heureusement…)",
        "kind": "pattern",
        "patterns": [
          [
            "soudain|alors|heureusement|malheureusement"
          ],
          [
            "tout",
            "à",
            "coup"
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
    "model": "Hier soir, je rentrais à la maison. Il pleuvait. Soudain, quelqu'un a volé mon portefeuille. J'ai eu peur! Alors j'ai appelé la police. Heureusement, la police est arrivée.",
    "checklist": [
      "La scena va all’imparfait e i fatti al passé composé.",
      "Metto in ordine la storia con i connettivi."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.invitation",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u06-l05",
    "title": "Un invito",
    "instructions": "Scrivi a un amico per invitarlo a una festa: quand’è, che cosa ci sarà e dove vi trovate.",
    "prompts": [
      "Ça te dit de venir samedi?"
    ],
    "requirements": [
      {
        "id": "invite",
        "label": "Inviti (ça te dit de…? / je t'invite…)",
        "kind": "pattern",
        "patterns": [
          [
            "ça",
            "te",
            "dit"
          ],
          [
            "t'invite"
          ],
          [
            "inviter"
          ]
        ]
      },
      {
        "id": "future",
        "label": "Usi il futuro (je ferai, il y aura, ce sera…)",
        "kind": "pattern",
        "patterns": [
          [
            "ferai|serai|viendrai|irai|aura|sera|viendra"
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
    "model": "Salut Léa! Samedi prochain, je ferai une fête chez moi. Ça te dit de venir? Il y aura de la musique et un apéro. On se retrouve à huit heures? Bises!",
    "checklist": [
      "Invito con ça te dit de + infinito.",
      "Uso il futur simple: je ferai, il y aura, ce sera."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.candidature",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u07-l05",
    "title": "Chiedere uno stage",
    "instructions": "Scrivi a un’azienda per chiedere uno stage: presentati, racconta che cosa studi e da quando, e che cosa vuoi fare.",
    "prompts": [
      "Tu fais un stage depuis quand?"
    ],
    "requirements": [
      {
        "id": "modal",
        "label": "Usi devoir, pouvoir o vouloir (je veux, je peux, je dois…)",
        "kind": "pattern",
        "patterns": [
          [
            "dois|peux|veux|faut"
          ]
        ]
      },
      {
        "id": "since",
        "label": "Dici da quando o per quanto tempo (depuis…, pendant…)",
        "kind": "pattern",
        "patterns": [
          [
            "depuis|pendant"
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
    "model": "Bonjour madame, je m'appelle Lucas. J'étudie à l'université depuis trois ans. Je veux faire un stage dans votre entreprise. Je peux venir pour un entretien lundi. Voici mon CV. Merci!",
    "checklist": [
      "Uso depuis + tempo per qualcosa che continua oggi.",
      "Dopo je veux, je peux e je dois va un infinito."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.malade",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u08-l05",
    "title": "Sei malato",
    "instructions": "Scrivi a un collega per avvisare che non vai al lavoro: che cosa ti fa male, come ti senti e che cosa farai.",
    "prompts": [
      "Ça va? Tu es malade?"
    ],
    "requirements": [
      {
        "id": "pain",
        "label": "Dici che cosa ti fa male (j'ai mal à la tête, au dos…)",
        "kind": "pattern",
        "patterns": [
          [
            "j'ai",
            "mal"
          ]
        ]
      },
      {
        "id": "feel",
        "label": "Dici come ti senti (je me sens…)",
        "kind": "pattern",
        "patterns": [
          [
            "me",
            "sens"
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
    "model": "Bonjour Paul, aujourd'hui je ne peux pas venir au bureau. J'ai mal à la tête et j'ai de la fièvre. Je me sens très fatigué. Ce soir, je vais chez le médecin.",
    "checklist": [
      "Uso j'ai mal à la / au / aux secondo la parte del corpo.",
      "Accordo l’aggettivo: fatigué, fatiguée."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.comparer",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u09-l05",
    "title": "Confrontare prima di comprare",
    "instructions": "Racconta un acquisto: confronta due capi (prezzo, qualità) e di’ quale scegli e come paghi.",
    "prompts": [
      "Quelle robe est la plus chère?"
    ],
    "requirements": [
      {
        "id": "compare",
        "label": "Fai un confronto (plus… que, moins… que, aussi… que, meilleur…)",
        "kind": "pattern",
        "patterns": [
          [
            "plus|moins|aussi",
            "<WORD>",
            "que"
          ],
          [
            "meilleur|meilleure|meilleurs|meilleures"
          ]
        ]
      },
      {
        "id": "shop",
        "label": "Usi una parola del negozio (la taille, la pointure, payer par carte…)",
        "kind": "pattern",
        "patterns": [
          [
            "taille|pointure|carte|soldes|cabine"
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
    "model": "Je cherche une veste pour l'hiver. La veste noire est plus chère que la veste bleue. Mais elle est de meilleure qualité! Je prends la taille M et je paie par carte.",
    "checklist": [
      "Confronto con plus / moins / aussi + aggettivo + que.",
      "Per “buono” uso meilleur, non plus bon."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.message",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u10-l05",
    "title": "Un problema con la tecnologia",
    "instructions": "Scrivi a un amico: raccontagli che problema hai con il computer o il cellulare e come lo contatterai. Usa un pronome (le, la, les, lui, leur, te).",
    "prompts": [
      "Ton ordinateur marche?"
    ],
    "requirements": [
      {
        "id": "pronoun",
        "label": "Usi un pronome prima del verbo (je t'appelle, je lui écris, je les vois…)",
        "kind": "pattern",
        "patterns": [
          [
            "t'appelle|l'appelle|t'écris|t'envoie|l'envoie"
          ],
          [
            "lui|leur",
            "<WORD>"
          ],
          [
            "les|la|le|te",
            "vois|appelle|envoie|écris"
          ]
        ]
      },
      {
        "id": "tech",
        "label": "Nomini qualcosa di tecnologia (l'ordinateur, le portable, le mot de passe…)",
        "kind": "pattern",
        "patterns": [
          [
            "l'ordinateur|portable|mail|message|l'appli|l'écran|ordinateur|passe"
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
    "model": "Salut Hugo! Mon ordinateur ne marche pas. J'ai oublié mon mot de passe. Je t'écris avec mon portable. Je t'appelle ce soir? Bises!",
    "checklist": [
      "Il pronome va prima del verbo: je t'appelle, je lui écris.",
      "Uso lui e leur con verbi come parler à, écrire à."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.couple",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u11-l05",
    "title": "Una coppia",
    "instructions": "Racconta come si sono conosciute due persone (tu e il tuo partner, i tuoi genitori, degli amici) e com’è la loro relazione oggi. Usa una negazione (ne… jamais, ne… plus…).",
    "prompts": [
      "Ils se sont rencontrés où?"
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "Usi un verbo pronominale (on s'est rencontrés, on s'entend bien…)",
        "kind": "pattern",
        "patterns": [
          [
            "s'est",
            "<WORD>"
          ],
          [
            "s'entend|s'entendent|s'entendre"
          ],
          [
            "se|me|nous",
            "dispute|disputent|marier|marient|réveille|suis|sommes|sont"
          ]
        ]
      },
      {
        "id": "negation",
        "label": "Usi una negazione (ne… jamais, ne… plus, ne… rien, ne… personne)",
        "kind": "pattern",
        "patterns": [
          [
            "jamais|plus|rien|personne"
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
    "model": "Je m'appelle Claire et mon copain s'appelle Thomas. On s'est rencontrés il y a deux ans à Lyon. On s'entend bien, mais parfois on se dispute. Il ne fait jamais le ménage!",
    "checklist": [
      "Con i verbi pronominali il passato vuole être: on s'est rencontrés.",
      "La negazione circonda il verbo: il ne range jamais."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.avis",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u12-l05",
    "title": "La tua opinione",
    "instructions": "Racconta un problema della tua città, del tuo lavoro o della tua casa, da’ la tua opinione e proponi una soluzione.",
    "prompts": [
      "Quel est le problème?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Dai la tua opinione (à mon avis, je pense que…)",
        "kind": "pattern",
        "patterns": [
          [
            "à",
            "mon",
            "avis"
          ],
          [
            "je",
            "pense",
            "que"
          ]
        ]
      },
      {
        "id": "advice",
        "label": "Proponi una soluzione (on pourrait…, tu devrais…)",
        "kind": "pattern",
        "patterns": [
          [
            "pourrait|devrais|devrait|devriez"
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
    "model": "À mon avis, le bus est un problème dans ma ville. Il est souvent en retard. Pourtant, il y a une solution: on pourrait prendre le vélo. Je pense que c'est une bonne idée.",
    "checklist": [
      "Do la mia opinione con à mon avis o je pense que.",
      "Propongo con il condizionale: on pourrait, tu devrais."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.consignes",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-a2-u13-l05",
    "title": "Un biglietto con le indicazioni",
    "instructions": "Un amico resta a casa tua per qualche giorno. Lasciagli un biglietto: che cosa deve fare e che cosa no (con l’imperativo di tu) e usa almeno un pronome tonico (chez moi, avec moi, pour toi…).",
    "prompts": [
      "Qu'est-ce qu'il faut faire chez toi?"
    ],
    "requirements": [
      {
        "id": "imperative",
        "label": "Usi l’imperativo con tu (prends, regarde, attends, dépêche-toi…)",
        "kind": "pattern",
        "patterns": [
          [
            "prends|regarde|attends|mange|fais|viens|va|sois|aie|sache|ferme|oublie|donne|écoute|range|appelle|aide|cherche|laisse|achète|parle|prépare|lave|entre|reste|rentre|ouvre|mets|dis|lis|écris|bois|dors|finis|choisis|pars|sors|arrose|nettoie|téléphone|envoie|dépêche|assieds|lève|couche|repose|amuse|inquiète|hésite|nourris|promène|éteins|profite|prends-moi|prends-toi|prends-le|prends-la|prends-les|prends-lui|prends-leur|prends-nous|prends-y|prends-en|regarde-moi|regarde-toi|regarde-le|regarde-la|regarde-les|regarde-lui|regarde-leur|regarde-nous|regarde-y|regarde-en|attends-moi|attends-toi|attends-le|attends-la|attends-les|attends-lui|attends-leur|attends-nous|attends-y|attends-en|mange-moi|mange-toi|mange-le|mange-la|mange-les|mange-lui|mange-leur|mange-nous|mange-y|mange-en|fais-moi|fais-toi|fais-le|fais-la|fais-les|fais-lui|fais-leur|fais-nous|fais-y|fais-en|viens-moi|viens-toi|viens-le|viens-la|viens-les|viens-lui|viens-leur|viens-nous|viens-y|viens-en|va-moi|va-toi|va-le|va-la|va-les|va-lui|va-leur|va-nous|va-y|va-en|sois-moi|sois-toi|sois-le|sois-la|sois-les|sois-lui|sois-leur|sois-nous|sois-y|sois-en|aie-moi|aie-toi|aie-le|aie-la|aie-les|aie-lui|aie-leur|aie-nous|aie-y|aie-en|sache-moi|sache-toi|sache-le|sache-la|sache-les|sache-lui|sache-leur|sache-nous|sache-y|sache-en|ferme-moi|ferme-toi|ferme-le|ferme-la|ferme-les|ferme-lui|ferme-leur|ferme-nous|ferme-y|ferme-en|oublie-moi|oublie-toi|oublie-le|oublie-la|oublie-les|oublie-lui|oublie-leur|oublie-nous|oublie-y|oublie-en|donne-moi|donne-toi|donne-le|donne-la|donne-les|donne-lui|donne-leur|donne-nous|donne-y|donne-en|écoute-moi|écoute-toi|écoute-le|écoute-la|écoute-les|écoute-lui|écoute-leur|écoute-nous|écoute-y|écoute-en|range-moi|range-toi|range-le|range-la|range-les|range-lui|range-leur|range-nous|range-y|range-en|appelle-moi|appelle-toi|appelle-le|appelle-la|appelle-les|appelle-lui|appelle-leur|appelle-nous|appelle-y|appelle-en|aide-moi|aide-toi|aide-le|aide-la|aide-les|aide-lui|aide-leur|aide-nous|aide-y|aide-en|cherche-moi|cherche-toi|cherche-le|cherche-la|cherche-les|cherche-lui|cherche-leur|cherche-nous|cherche-y|cherche-en|laisse-moi|laisse-toi|laisse-le|laisse-la|laisse-les|laisse-lui|laisse-leur|laisse-nous|laisse-y|laisse-en|achète-moi|achète-toi|achète-le|achète-la|achète-les|achète-lui|achète-leur|achète-nous|achète-y|achète-en|parle-moi|parle-toi|parle-le|parle-la|parle-les|parle-lui|parle-leur|parle-nous|parle-y|parle-en|prépare-moi|prépare-toi|prépare-le|prépare-la|prépare-les|prépare-lui|prépare-leur|prépare-nous|prépare-y|prépare-en|lave-moi|lave-toi|lave-le|lave-la|lave-les|lave-lui|lave-leur|lave-nous|lave-y|lave-en|entre-moi|entre-toi|entre-le|entre-la|entre-les|entre-lui|entre-leur|entre-nous|entre-y|entre-en|reste-moi|reste-toi|reste-le|reste-la|reste-les|reste-lui|reste-leur|reste-nous|reste-y|reste-en|rentre-moi|rentre-toi|rentre-le|rentre-la|rentre-les|rentre-lui|rentre-leur|rentre-nous|rentre-y|rentre-en|ouvre-moi|ouvre-toi|ouvre-le|ouvre-la|ouvre-les|ouvre-lui|ouvre-leur|ouvre-nous|ouvre-y|ouvre-en|mets-moi|mets-toi|mets-le|mets-la|mets-les|mets-lui|mets-leur|mets-nous|mets-y|mets-en|dis-moi|dis-toi|dis-le|dis-la|dis-les|dis-lui|dis-leur|dis-nous|dis-y|dis-en|lis-moi|lis-toi|lis-le|lis-la|lis-les|lis-lui|lis-leur|lis-nous|lis-y|lis-en|écris-moi|écris-toi|écris-le|écris-la|écris-les|écris-lui|écris-leur|écris-nous|écris-y|écris-en|bois-moi|bois-toi|bois-le|bois-la|bois-les|bois-lui|bois-leur|bois-nous|bois-y|bois-en|dors-moi|dors-toi|dors-le|dors-la|dors-les|dors-lui|dors-leur|dors-nous|dors-y|dors-en|finis-moi|finis-toi|finis-le|finis-la|finis-les|finis-lui|finis-leur|finis-nous|finis-y|finis-en|choisis-moi|choisis-toi|choisis-le|choisis-la|choisis-les|choisis-lui|choisis-leur|choisis-nous|choisis-y|choisis-en|pars-moi|pars-toi|pars-le|pars-la|pars-les|pars-lui|pars-leur|pars-nous|pars-y|pars-en|sors-moi|sors-toi|sors-le|sors-la|sors-les|sors-lui|sors-leur|sors-nous|sors-y|sors-en|arrose-moi|arrose-toi|arrose-le|arrose-la|arrose-les|arrose-lui|arrose-leur|arrose-nous|arrose-y|arrose-en|nettoie-moi|nettoie-toi|nettoie-le|nettoie-la|nettoie-les|nettoie-lui|nettoie-leur|nettoie-nous|nettoie-y|nettoie-en|téléphone-moi|téléphone-toi|téléphone-le|téléphone-la|téléphone-les|téléphone-lui|téléphone-leur|téléphone-nous|téléphone-y|téléphone-en|envoie-moi|envoie-toi|envoie-le|envoie-la|envoie-les|envoie-lui|envoie-leur|envoie-nous|envoie-y|envoie-en|dépêche-moi|dépêche-toi|dépêche-le|dépêche-la|dépêche-les|dépêche-lui|dépêche-leur|dépêche-nous|dépêche-y|dépêche-en|assieds-moi|assieds-toi|assieds-le|assieds-la|assieds-les|assieds-lui|assieds-leur|assieds-nous|assieds-y|assieds-en|lève-moi|lève-toi|lève-le|lève-la|lève-les|lève-lui|lève-leur|lève-nous|lève-y|lève-en|couche-moi|couche-toi|couche-le|couche-la|couche-les|couche-lui|couche-leur|couche-nous|couche-y|couche-en|repose-moi|repose-toi|repose-le|repose-la|repose-les|repose-lui|repose-leur|repose-nous|repose-y|repose-en|amuse-moi|amuse-toi|amuse-le|amuse-la|amuse-les|amuse-lui|amuse-leur|amuse-nous|amuse-y|amuse-en|inquiète-moi|inquiète-toi|inquiète-le|inquiète-la|inquiète-les|inquiète-lui|inquiète-leur|inquiète-nous|inquiète-y|inquiète-en|hésite-moi|hésite-toi|hésite-le|hésite-la|hésite-les|hésite-lui|hésite-leur|hésite-nous|hésite-y|hésite-en|nourris-moi|nourris-toi|nourris-le|nourris-la|nourris-les|nourris-lui|nourris-leur|nourris-nous|nourris-y|nourris-en|promène-moi|promène-toi|promène-le|promène-la|promène-les|promène-lui|promène-leur|promène-nous|promène-y|promène-en|éteins-moi|éteins-toi|éteins-le|éteins-la|éteins-les|éteins-lui|éteins-leur|éteins-nous|éteins-y|éteins-en|profite-moi|profite-toi|profite-le|profite-la|profite-les|profite-lui|profite-leur|profite-nous|profite-y|profite-en|vas-moi|vas-toi|vas-le|vas-la|vas-les|vas-lui|vas-leur|vas-nous|vas-y|vas-en|n'attends|t'attends|m'attends|l'attends|n'aie|t'aie|m'aie|l'aie|n'oublie|t'oublie|m'oublie|l'oublie|n'écoute|t'écoute|m'écoute|l'écoute|n'appelle|t'appelle|m'appelle|l'appelle|n'aide|t'aide|m'aide|l'aide|n'achète|t'achète|m'achète|l'achète|n'entre|t'entre|m'entre|l'entre|n'ouvre|t'ouvre|m'ouvre|l'ouvre|n'écris|t'écris|m'écris|l'écris|n'arrose|t'arrose|m'arrose|l'arrose|n'envoie|t'envoie|m'envoie|l'envoie|n'assieds|t'assieds|m'assieds|l'assieds|n'amuse|t'amuse|m'amuse|l'amuse|n'inquiète|t'inquiète|m'inquiète|l'inquiète|n'hésite|t'hésite|m'hésite|l'hésite|n'éteins|t'éteins|m'éteins|l'éteins"
          ],
          [
            "ne",
            "te|le|la|les|lui|me|nous|leur|y|en",
            "prends|regarde|attends|mange|fais|viens|va|sois|aie|sache|ferme|oublie|donne|écoute|range|appelle|aide|cherche|laisse|achète|parle|prépare|lave|entre|reste|rentre|ouvre|mets|dis|lis|écris|bois|dors|finis|choisis|pars|sors|arrose|nettoie|téléphone|envoie|dépêche|assieds|lève|couche|repose|amuse|inquiète|hésite|nourris|promène|éteins|profite|vas"
          ],
          [
            "ne",
            "prends|regarde|attends|mange|fais|viens|va|sois|aie|sache|ferme|oublie|donne|écoute|range|appelle|aide|cherche|laisse|achète|parle|prépare|lave|entre|reste|rentre|ouvre|mets|dis|lis|écris|bois|dors|finis|choisis|pars|sors|arrose|nettoie|téléphone|envoie|dépêche|assieds|lève|couche|repose|amuse|inquiète|hésite|nourris|promène|éteins|profite|vas"
          ]
        ]
      },
      {
        "id": "tonic",
        "label": "Usi un pronome tonico dopo una preposizione (chez moi, avec toi, sans eux…)",
        "kind": "pattern",
        "patterns": [
          [
            "avec|pour|sans|chez",
            "moi|toi|lui|elle|nous|vous|eux|elles"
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
    "model": "Salut Hugo! Cette semaine, tu restes chez moi. Prends les clés sur la table. Le chat dort avec moi: ne ferme pas la porte de ma chambre. Ne regarde pas la télé toute la nuit et n'oublie pas de manger! Bisous, Léa.",
    "checklist": [
      "Nell’imperativo di tu dei verbi in -er non c’è la s: regarde, mange.",
      "Dopo chez, avec, pour e sans uso moi, toi, lui, elle, eux…"
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.libre-fete",
    "kind": "free",
    "codes": [],
    "lesson": "fri-a2-u06-final",
    "block": 1,
    "title": "Testo libero: un fine settimana speciale",
    "instructions": "Racconta un fine settimana passato (che cosa hai fatto, dove sei andato) e uno che arriva (che cosa farai). Non c’è una risposta giusta: confronta con il modello e controlla la lista.",
    "prompts": [
      "Qu'est-ce que tu as fait le week-end dernier?",
      "Et le week-end prochain?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Suggerimento: racconta il passato (j'ai fait…, je suis allé…)",
        "kind": "pattern",
        "patterns": [
          [
            "j'ai",
            "mangé|parlé|regardé|fini|dormi|fait|vu|bu|lu|pris|rangé|visité|perdu|appelé|eu|acheté|envoyé|reçu|réservé|choisi"
          ],
          [
            "suis",
            "allé|allée|allés|allées|parti|partie|partis|parties|arrivé|arrivée|arrivés|arrivées|resté|restée|restés|restées|rentré|rentrée|rentrés|rentrées|venu|venue|venus|venues|tombé|tombée|tombés|tombées"
          ]
        ],
        "optional": true
      },
      {
        "id": "future",
        "label": "Suggerimento: usa il futuro (je ferai, il y aura…)",
        "kind": "pattern",
        "patterns": [
          [
            "ferai|serai|viendrai|irai|aura|sera"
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
    "model": "Le week-end dernier, je suis allé à la campagne avec ma famille. Samedi, j'ai mangé chez ma grand-mère et j'ai dormi chez elle. Dimanche, nous sommes rentrés en train. Le week-end prochain, je ferai une fête pour l'anniversaire de ma sœur. Il y aura de la musique et beaucoup de gens. Je vais inviter toute la famille et mes amis. Ce sera une belle fête!",
    "checklist": [
      "Racconto il passato con avoir o être + participio.",
      "Racconto i programmi con il futur simple.",
      "Uso indicatori di tempo: le week-end dernier, samedi, le week-end prochain."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fri.a2.wt.libre-souvenir",
    "kind": "free",
    "codes": [],
    "lesson": "fri-a2-u12-final",
    "block": 1,
    "title": "Testo libero: un giorno che non dimentichi",
    "instructions": "Racconta un giorno speciale della tua vita: dov’eri, com’era tutto, che cosa è successo e che cosa pensi oggi di quel giorno. Non c’è una risposta giusta: confronta con il modello e controlla la lista.",
    "prompts": [
      "Tu étais où?",
      "Qu'est-ce qui s'est passé?",
      "Qu'est-ce que tu en penses?"
    ],
    "glossary": [
      {
        "term": "la tour Eiffel",
        "meaning": "la torre Eiffel"
      }
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Suggerimento: la scena all’imparfait (il pleuvait, j'étais…)",
        "kind": "pattern",
        "patterns": [
          [
            "pleuvait|j'étais|était|faisait|avait|c'était"
          ]
        ],
        "optional": true
      },
      {
        "id": "opinion",
        "label": "Suggerimento: la tua opinione di oggi (à mon avis, je pense que…)",
        "kind": "pattern",
        "patterns": [
          [
            "à",
            "mon",
            "avis"
          ],
          [
            "je",
            "pense",
            "que"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Suggerimento: circa 70 parole",
        "kind": "min_words",
        "min": 70,
        "optional": true
      }
    ],
    "model": "Le plus beau jour de ma vie? Mon premier jour en France, il y a cinq ans. Je suis arrivé à Paris le matin. Il pleuvait et il faisait froid, mais j'étais très content. Soudain, j'ai vu la tour Eiffel. Ensuite, j'ai perdu mon portefeuille, mais heureusement, un voisin très gentil a appelé la police. Le soir, nous avons mangé ensemble chez lui. Je pense que les gens à Paris sont sympas. À mon avis, c'était le meilleur jour de ma vie!",
    "checklist": [
      "Descrivo la scena all’imparfait e racconto i fatti al passé composé.",
      "Uso connettivi (soudain, ensuite, heureusement).",
      "Finisco con la mia opinione di oggi."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.experience",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-b1-u01-l05",
    "title": "Un’esperienza indimenticabile",
    "instructions": "Racconta un’esperienza indimenticabile (vera o inventata): dove e quando è successa, che cosa hai fatto per la prima volta e che cosa ti ha sorpreso. Usa il passé composé con participi come vécu, appris o goûté, un’espressione di esperienza (déjà, jamais, une fois, plusieurs fois…) e un’espressione di tempo (en 2022, il y a deux ans, l'année dernière…).",
    "prompts": [
      "Tu as déjà réalisé un rêve?",
      "C'était quand? Qu'est-ce qui t'a surpris?"
    ],
    "glossary": [
      {
        "term": "le désert",
        "meaning": "il deserto"
      },
      {
        "term": "le mafé",
        "meaning": "stufato senegalese con salsa di arachidi"
      },
      {
        "term": "le wolof",
        "meaning": "lingua del Senegal"
      }
    ],
    "requirements": [
      {
        "id": "passe-compose",
        "label": "Usi il passé composé (j'ai vécu, j'ai appris, je suis allé…)",
        "kind": "pattern",
        "patterns": [
          [
            "j'ai|ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont",
            "vécu|connu|écrit|appris|goûté|ouvert|mis|été|eu|vu|fait|pris|lu|bu|mangé|visité|réalisé|perdu|allé|allée|allés|allées|venu|venue|venus|venues|arrivé|arrivée|arrivés|arrivées|parti|partie|partis|parties|resté|restée|restés|restées|rentré|rentrée|rentrés|rentrées"
          ]
        ]
      },
      {
        "id": "experience",
        "label": "Usi déjà, jamais, pas encore, une fois, plusieurs fois o pour la première fois",
        "kind": "pattern",
        "patterns": [
          [
            "déjà"
          ],
          [
            "jamais"
          ],
          [
            "pas",
            "encore"
          ],
          [
            "une|plusieurs|première|deux|trois",
            "fois"
          ]
        ]
      },
      {
        "id": "when",
        "label": "Dici quando è successo (en 2022, il y a deux ans, l'année dernière, en juillet…)",
        "kind": "pattern",
        "patterns": [
          [
            "en",
            "<NUMBER>"
          ],
          [
            "il",
            "y",
            "a"
          ],
          [
            "dernier|dernière"
          ],
          [
            "en",
            "janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre"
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
    "model": "Mon rêve, c'était de voir le désert. En 2022, je suis allée au Sénégal avec ma sœur et j'ai réalisé mon rêve. Nous avons dormi une nuit dans le désert: c'était inoubliable! J'ai goûté le mafé pour la première fois et j'ai appris quelques mots de wolof. Ça m'a surpris: les gens ont été très gentils avec nous. J'ai déjà fait plusieurs voyages, mais c'est la plus belle expérience de ma vie.",
    "checklist": [
      "Uso il passé composé con participi irregolari (j'ai vécu, j'ai appris, j'ai été…).",
      "Dico quando è successo (en 2022, il y a deux ans) senza cambiare tempo verbale, come fa il francese (e l’italiano).",
      "Dico quante volte e come mi sono sentito: pour la première fois, ça m'a surpris, c'était inoubliable."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.loisir",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-b1-u02-l05",
    "title": "Il mio passatempo",
    "instructions": "Scrivi del tuo passatempo (vero o inventato): che cosa fai, da quanto tempo lo fai e quando lo fai di solito. Usa ça fait… que (o depuis), avoir l'habitude de e almeno un cambiamento: qualcosa che hai smesso, cominciato, continui o hai appena fatto (arrêter de, se mettre à, continuer à, venir de).",
    "prompts": [
      "Quel est ton loisir préféré?",
      "Ça fait combien de temps que tu en fais? Tu as l'habitude d'en faire quand?"
    ],
    "glossary": [
      {
        "term": "les Pyrénées",
        "meaning": "i Pirenei"
      }
    ],
    "requirements": [
      {
        "id": "duration",
        "label": "Dici da quanto tempo con ça fait… que o con depuis",
        "kind": "pattern",
        "patterns": [
          [
            "ça",
            "fait"
          ],
          [
            "depuis"
          ]
        ]
      },
      {
        "id": "habit",
        "label": "Usi avoir l'habitude de (j'ai l'habitude de…)",
        "kind": "pattern",
        "patterns": [
          [
            "l'habitude"
          ]
        ]
      },
      {
        "id": "change",
        "label": "Usi arrêter de, se mettre à, continuer à o venir de",
        "kind": "pattern",
        "patterns": [
          [
            "arrêté|arrête"
          ],
          [
            "mis|mise",
            "à"
          ],
          [
            "continue",
            "à"
          ],
          [
            "viens|vient",
            "de"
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
    "model": "Mon loisir préféré, c'est la randonnée. Ça fait cinq ans que j'en fais avec mon équipe de Toulouse. J'ai l'habitude de partir le samedi matin, à la montagne. Avant, je jouais au foot, mais j'ai arrêté: j'avais mal au dos. L'année dernière, je me suis mise à peindre aussi: je peins les montagnes que je vois. Je ne m'ennuie jamais le week-end! Je viens de m'inscrire à une randonnée de trois jours dans les Pyrénées.",
    "checklist": [
      "Dico da quanto tempo faccio il mio passatempo (ça fait… que, depuis) con il verbo al presente.",
      "Racconto le mie abitudini con j'ai l'habitude de + infinito.",
      "Racconto un cambiamento: j'ai arrêté de, je me suis mis(e) à, je continue à o je viens de."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.anecdote",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-b1-u03-l05",
    "title": "Un aneddoto divertente",
    "instructions": "Racconta un aneddoto divertente o sorprendente (vero o inventato): dipingi la scena con l’imparfait, racconta i fatti con il passé composé, di’ che cosa era già successo con il plus-que-parfait e collega la storia con i connettivi. Finisci raccontando come è andata a finire.",
    "prompts": [
      "Qu'est-ce qui t'est arrivé?",
      "Qu'est-ce qui s'était passé avant?",
      "Qu'est-ce qui s'est passé finalement?"
    ],
    "requirements": [
      {
        "id": "pluperfect",
        "label": "Usi il plus-que-parfait: avais / étais + participio (j'avais oublié, il était parti…)",
        "kind": "pattern",
        "patterns": [
          [
            "j'avais|avais|avait|avions|aviez|avaient|l'avais|l'avait|j'étais|étais|était|étions|étiez|étaient|m'étais|t'étais|s'était|s'étaient",
            "oublié|oubliée|oubliés|oubliées|laissé|laissée|laissés|laissées|perdu|perdue|perdus|perdues|fait|faite|faits|faites|vu|vue|vus|vues|pris|prise|priss|prises|dit|dite|dits|dites|mis|mise|miss|mises|écrit|écrite|écrits|écrites|ouvert|ouverte|ouverts|ouvertes|fini|finie|finis|finies|mangé|mangée|mangés|mangées|acheté|achetée|achetés|achetées|appelé|appelée|appelés|appelées|reçu|reçue|reçus|reçues|envoyé|envoyée|envoyés|envoyées|réservé|réservée|réservés|réservées|commencé|commencée|commencés|commencées|fermé|fermée|fermés|fermées|vécu|vécue|vécus|vécues|connu|connue|connus|connues|appris|apprise|appriss|apprises|lu|lue|lus|lues|bu|bue|bus|bues|dormi|dormie|dormis|dormies|trouvé|trouvée|trouvés|trouvées|pensé|pensée|pensés|pensées|raconté|racontée|racontés|racontées|parti|partie|partis|parties|arrivé|arrivée|arrivés|arrivées|allé|allée|allés|allées|rentré|rentrée|rentrés|rentrées|venu|venue|venus|venues|revenu|revenue|revenus|revenues|resté|restée|restés|restées|tombé|tombée|tombés|tombées|entré|entrée|entrés|entrées|trompé|trompée|trompés|trompées|endormi|endormie|endormis|endormies|réveillé|réveillée|réveillés|réveillées|levé|levée|levés|levées|couché|couchée|couchés|couchées|rendu|rendue|rendus|rendues"
          ],
          [
            "j'avais|avais|avait|avions|aviez|avaient|l'avais|l'avait|j'étais|étais|était|étions|étiez|étaient|m'étais|t'étais|s'était|s'étaient",
            "déjà",
            "oublié|oubliée|oubliés|oubliées|laissé|laissée|laissés|laissées|perdu|perdue|perdus|perdues|fait|faite|faits|faites|vu|vue|vus|vues|pris|prise|priss|prises|dit|dite|dits|dites|mis|mise|miss|mises|écrit|écrite|écrits|écrites|ouvert|ouverte|ouverts|ouvertes|fini|finie|finis|finies|mangé|mangée|mangés|mangées|acheté|achetée|achetés|achetées|appelé|appelée|appelés|appelées|reçu|reçue|reçus|reçues|envoyé|envoyée|envoyés|envoyées|réservé|réservée|réservés|réservées|commencé|commencée|commencés|commencées|fermé|fermée|fermés|fermées|vécu|vécue|vécus|vécues|connu|connue|connus|connues|appris|apprise|appriss|apprises|lu|lue|lus|lues|bu|bue|bus|bues|dormi|dormie|dormis|dormies|trouvé|trouvée|trouvés|trouvées|pensé|pensée|pensés|pensées|raconté|racontée|racontés|racontées|parti|partie|partis|parties|arrivé|arrivée|arrivés|arrivées|allé|allée|allés|allées|rentré|rentrée|rentrés|rentrées|venu|venue|venus|venues|revenu|revenue|revenus|revenues|resté|restée|restés|restées|tombé|tombée|tombés|tombées|entré|entrée|entrés|entrées|trompé|trompée|trompés|trompées|endormi|endormie|endormis|endormies|réveillé|réveillée|réveillés|réveillées|levé|levée|levés|levées|couché|couchée|couchés|couchées|rendu|rendue|rendus|rendues"
          ],
          [
            "j'avais|avais|avait|avions|aviez|avaient|l'avais|l'avait|j'étais|étais|était|étions|étiez|étaient|m'étais|t'étais|s'était|s'étaient",
            "pas",
            "oublié|oubliée|oubliés|oubliées|laissé|laissée|laissés|laissées|perdu|perdue|perdus|perdues|fait|faite|faits|faites|vu|vue|vus|vues|pris|prise|priss|prises|dit|dite|dits|dites|mis|mise|miss|mises|écrit|écrite|écrits|écrites|ouvert|ouverte|ouverts|ouvertes|fini|finie|finis|finies|mangé|mangée|mangés|mangées|acheté|achetée|achetés|achetées|appelé|appelée|appelés|appelées|reçu|reçue|reçus|reçues|envoyé|envoyée|envoyés|envoyées|réservé|réservée|réservés|réservées|commencé|commencée|commencés|commencées|fermé|fermée|fermés|fermées|vécu|vécue|vécus|vécues|connu|connue|connus|connues|appris|apprise|appriss|apprises|lu|lue|lus|lues|bu|bue|bus|bues|dormi|dormie|dormis|dormies|trouvé|trouvée|trouvés|trouvées|pensé|pensée|pensés|pensées|raconté|racontée|racontés|racontées|parti|partie|partis|parties|arrivé|arrivée|arrivés|arrivées|allé|allée|allés|allées|rentré|rentrée|rentrés|rentrées|venu|venue|venus|venues|revenu|revenue|revenus|revenues|resté|restée|restés|restées|tombé|tombée|tombés|tombées|entré|entrée|entrés|entrées|trompé|trompée|trompés|trompées|endormi|endormie|endormis|endormies|réveillé|réveillée|réveillés|réveillées|levé|levée|levés|levées|couché|couchée|couchés|couchées|rendu|rendue|rendus|rendues"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "Usi un connettivo del racconto (à ce moment-là, dès que, finalement, enfin, soudain…)",
        "kind": "pattern",
        "patterns": [
          [
            "ce",
            "moment-là"
          ],
          [
            "dès",
            "que|qu'il|qu'elle|qu'on|qu'ils|qu'elles"
          ],
          [
            "finalement"
          ],
          [
            "enfin"
          ],
          [
            "soudain"
          ]
        ]
      },
      {
        "id": "story",
        "label": "Usi un’espressione del racconto (je me suis rendu compte, je me suis trompé, on a ri, j'avais honte, gêné…)",
        "kind": "pattern",
        "patterns": [
          [
            "rendu",
            "compte"
          ],
          [
            "trompé|trompée|trompés|trompées"
          ],
          [
            "ri|rit|ris|rire"
          ],
          [
            "honte"
          ],
          [
            "gêné|gênée|gênés|gênées"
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
    "model": "L'année dernière, je suis allée à Lyon pour un entretien. Il faisait froid et j'étais très fatiguée. Dès que je suis arrivée au bureau, je me suis rendu compte que j'avais oublié mon CV à l'hôtel. Quelle frayeur! Alors, j'ai tout dit à la dame de l'entretien. Heureusement, elle était très sympa et on a beaucoup ri. Finalement, l'entretien s'est très bien passé.",
    "checklist": [
      "La scena è all’imparfait (il faisait, j'étais) e i fatti al passé composé (je suis arrivée, j'ai dit).",
      "Uso il plus-que-parfait per qualcosa che era successo prima (j'avais oublié).",
      "Collego la storia con i connettivi (dès que, alors, finalement)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.objectifs",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-b1-u04-l05",
    "title": "I tuoi obiettivi",
    "instructions": "Racconta i tuoi obiettivi e i tuoi progetti per i prossimi anni: che cosa vuoi ottenere, che cosa farai per riuscirci e che cosa farai quando succederà qualcosa. Usa il futur simple e quand + futur.",
    "prompts": [
      "Quels sont tes objectifs?",
      "Qu'est-ce que tu feras quand tu auras de l'argent?",
      "Où est-ce que tu seras dans cinq ans?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Usi il futur simple (j'aurai, je pourrai, je travaillerai…)",
        "kind": "pattern",
        "patterns": [
          [
            "aurai|auras|aura|aurons|aurez|auront|pourrai|pourras|pourra|pourrons|pourrez|pourront|saurai|sauras|saura|saurons|saurez|sauront|verrai|verras|verra|verrons|verrez|verront|devrai|devras|devra|devrons|devrez|devront|irai|iras|ira|irons|irez|iront|ferai|feras|fera|ferons|ferez|feront|serai|seras|sera|serons|serez|seront|viendrai|viendras|viendra|viendrons|viendrez|viendront|prendrai|prendras|prendra|prendrons|prendrez|prendront|travaillerai|travailleras|travaillera|travaillerons|travaillerez|travailleront|habiterai|habiteras|habitera|habiterons|habiterez|habiteront|étudierai|étudieras|étudiera|étudierons|étudierez|étudieront|économiserai|économiseras|économisera|économiserons|économiserez|économiseront|déménagerai|déménageras|déménagera|déménagerons|déménagerez|déménageront|changerai|changeras|changera|changerons|changerez|changeront|chercherai|chercheras|cherchera|chercherons|chercherez|chercheront|demanderai|demanderas|demandera|demanderons|demanderez|demanderont|ouvrirai|ouvriras|ouvrira|ouvrirons|ouvrirez|ouvriront|finirai|finiras|finira|finirons|finirez|finiront|resterai|resteras|restera|resterons|resterez|resteront|partirai|partiras|partira|partirons|partirez|partiront|voyagerai|voyageras|voyagera|voyagerons|voyagerez|voyageront|acheterai|acheteras|achetera|acheterons|acheterez|acheteront|apprendrai|apprendras|apprendra|apprendrons|apprendrez|apprendront|parlerai|parleras|parlera|parlerons|parlerez|parleront|visiterai|visiteras|visitera|visiterons|visiterez|visiteront|mangerai|mangeras|mangera|mangerons|mangerez|mangeront|jouerai|joueras|jouera|jouerons|jouerez|joueront|aimerai|aimeras|aimera|aimerons|aimerez|aimeront|essayerai|essayeras|essayera|essayerons|essayerez|essayeront|commencerai|commenceras|commencera|commencerons|commencerez|commenceront|arrêterai|arrêteras|arrêtera|arrêterons|arrêterez|arrêteront"
          ],
          [
            "j'aurai|j'irai|j'étudierai|j'économiserai|j'ouvrirai|j'acheterai|j'apprendrai|j'aimerai|j'essayerai|j'arrêterai"
          ]
        ]
      },
      {
        "id": "quand",
        "label": "Dici che cosa farai quando succederà qualcosa con quand + futur (quand j'aurai…, quand je finirai…)",
        "kind": "pattern",
        "patterns": [
          [
            "quand|dès",
            "j'aurai|j'irai|j'étudierai|j'économiserai|j'ouvrirai|j'acheterai|j'apprendrai|j'aimerai|j'essayerai|j'arrêterai"
          ],
          [
            "quand|dès",
            "je|tu|il|elle|on|nous|vous|ils|elles",
            "aurai|auras|aura|aurons|aurez|auront|pourrai|pourras|pourra|pourrons|pourrez|pourront|saurai|sauras|saura|saurons|saurez|sauront|verrai|verras|verra|verrons|verrez|verront|devrai|devras|devra|devrons|devrez|devront|irai|iras|ira|irons|irez|iront|ferai|feras|fera|ferons|ferez|feront|serai|seras|sera|serons|serez|seront|viendrai|viendras|viendra|viendrons|viendrez|viendront|prendrai|prendras|prendra|prendrons|prendrez|prendront|travaillerai|travailleras|travaillera|travaillerons|travaillerez|travailleront|habiterai|habiteras|habitera|habiterons|habiterez|habiteront|étudierai|étudieras|étudiera|étudierons|étudierez|étudieront|économiserai|économiseras|économisera|économiserons|économiserez|économiseront|déménagerai|déménageras|déménagera|déménagerons|déménagerez|déménageront|changerai|changeras|changera|changerons|changerez|changeront|chercherai|chercheras|cherchera|chercherons|chercherez|chercheront|demanderai|demanderas|demandera|demanderons|demanderez|demanderont|ouvrirai|ouvriras|ouvrira|ouvrirons|ouvrirez|ouvriront|finirai|finiras|finira|finirons|finirez|finiront|resterai|resteras|restera|resterons|resterez|resteront|partirai|partiras|partira|partirons|partirez|partiront|voyagerai|voyageras|voyagera|voyagerons|voyagerez|voyageront|acheterai|acheteras|achetera|acheterons|acheterez|acheteront|apprendrai|apprendras|apprendra|apprendrons|apprendrez|apprendront|parlerai|parleras|parlera|parlerons|parlerez|parleront|visiterai|visiteras|visitera|visiterons|visiterez|visiteront|mangerai|mangeras|mangera|mangerons|mangerez|mangeront|jouerai|joueras|jouera|jouerons|jouerez|joueront|aimerai|aimeras|aimera|aimerons|aimerez|aimeront|essayerai|essayeras|essayera|essayerons|essayerez|essayeront|commencerai|commenceras|commencera|commencerons|commencerez|commenceront|arrêterai|arrêteras|arrêtera|arrêterons|arrêterez|arrêteront"
          ],
          [
            "dès",
            "que",
            "je|tu|il|elle|on|nous|vous|ils|elles",
            "aurai|auras|aura|aurons|aurez|auront|pourrai|pourras|pourra|pourrons|pourrez|pourront|saurai|sauras|saura|saurons|saurez|sauront|verrai|verras|verra|verrons|verrez|verront|devrai|devras|devra|devrons|devrez|devront|irai|iras|ira|irons|irez|iront|ferai|feras|fera|ferons|ferez|feront|serai|seras|sera|serons|serez|seront|viendrai|viendras|viendra|viendrons|viendrez|viendront|prendrai|prendras|prendra|prendrons|prendrez|prendront|travaillerai|travailleras|travaillera|travaillerons|travaillerez|travailleront|habiterai|habiteras|habitera|habiterons|habiterez|habiteront|étudierai|étudieras|étudiera|étudierons|étudierez|étudieront|économiserai|économiseras|économisera|économiserons|économiserez|économiseront|déménagerai|déménageras|déménagera|déménagerons|déménagerez|déménageront|changerai|changeras|changera|changerons|changerez|changeront|chercherai|chercheras|cherchera|chercherons|chercherez|chercheront|demanderai|demanderas|demandera|demanderons|demanderez|demanderont|ouvrirai|ouvriras|ouvrira|ouvrirons|ouvrirez|ouvriront|finirai|finiras|finira|finirons|finirez|finiront|resterai|resteras|restera|resterons|resterez|resteront|partirai|partiras|partira|partirons|partirez|partiront|voyagerai|voyageras|voyagera|voyagerons|voyagerez|voyageront|acheterai|acheteras|achetera|acheterons|acheterez|acheteront|apprendrai|apprendras|apprendra|apprendrons|apprendrez|apprendront|parlerai|parleras|parlera|parlerons|parlerez|parleront|visiterai|visiteras|visitera|visiterons|visiterez|visiteront|mangerai|mangeras|mangera|mangerons|mangerez|mangeront|jouerai|joueras|jouera|jouerons|jouerez|joueront|aimerai|aimeras|aimera|aimerons|aimerez|aimeront|essayerai|essayeras|essayera|essayerons|essayerez|essayeront|commencerai|commenceras|commencera|commencerons|commencerez|commenceront|arrêterai|arrêteras|arrêtera|arrêterons|arrêterez|arrêteront"
          ],
          [
            "dès",
            "que",
            "j'aurai|j'irai|j'étudierai|j'économiserai|j'ouvrirai|j'acheterai|j'apprendrai|j'aimerai|j'essayerai|j'arrêterai"
          ]
        ]
      },
      {
        "id": "time",
        "label": "Dici quando (dans deux ans, un jour…)",
        "kind": "pattern",
        "patterns": [
          [
            "dans",
            "<NUMBER>|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|quelques"
          ],
          [
            "un",
            "jour"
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
    "model": "Cette année, j'ai trois objectifs. D'abord, je finirai mon stage en juin. Quand je finirai mon stage, je chercherai un emploi à Lyon. Ensuite, je vais économiser de l'argent, parce que mon but est de voyager au Québec. Quand j'aurai assez d'argent, j'irai à Montréal pour un mois. Et un jour, j'aurai aussi mon permis de conduire!",
    "checklist": [
      "Uso il futur simple per i miei obiettivi (je finirai, j'irai, j'aurai).",
      "Dopo quand uso il futur, non il presente (quand j'aurai, non quand j'ai).",
      "Dico quando con dans + tempo o un jour."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.libre-dix-ans",
    "kind": "free",
    "codes": [],
    "lesson": "fri-b1-u04-final",
    "block": 1,
    "title": "Scrittura libera: la tua vita tra dieci anni",
    "instructions": "Immagina la tua vita tra dieci anni: dove vivrai, che cosa farai, con chi sarai e che cosa sarà diverso. Di’ che cosa farai quando succederanno certe cose. Non c’è una risposta giusta: confronta il tuo testo con il modello e ripassa la lista di controllo.",
    "prompts": [
      "Où est-ce que tu seras dans dix ans?",
      "Qu'est-ce que tu feras quand tu auras plus de temps?",
      "Quel est ton plus grand but?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Suggerimento: usa il futur (j'aurai, j'habiterai, je pourrai…)",
        "kind": "pattern",
        "patterns": [
          [
            "aurai|auras|aura|aurons|aurez|auront|pourrai|pourras|pourra|pourrons|pourrez|pourront|saurai|sauras|saura|saurons|saurez|sauront|verrai|verras|verra|verrons|verrez|verront|devrai|devras|devra|devrons|devrez|devront|irai|iras|ira|irons|irez|iront|ferai|feras|fera|ferons|ferez|feront|serai|seras|sera|serons|serez|seront|viendrai|viendras|viendra|viendrons|viendrez|viendront|prendrai|prendras|prendra|prendrons|prendrez|prendront|travaillerai|travailleras|travaillera|travaillerons|travaillerez|travailleront|habiterai|habiteras|habitera|habiterons|habiterez|habiteront|étudierai|étudieras|étudiera|étudierons|étudierez|étudieront|économiserai|économiseras|économisera|économiserons|économiserez|économiseront|déménagerai|déménageras|déménagera|déménagerons|déménagerez|déménageront|changerai|changeras|changera|changerons|changerez|changeront|chercherai|chercheras|cherchera|chercherons|chercherez|chercheront|demanderai|demanderas|demandera|demanderons|demanderez|demanderont|ouvrirai|ouvriras|ouvrira|ouvrirons|ouvrirez|ouvriront|finirai|finiras|finira|finirons|finirez|finiront|resterai|resteras|restera|resterons|resterez|resteront|partirai|partiras|partira|partirons|partirez|partiront|voyagerai|voyageras|voyagera|voyagerons|voyagerez|voyageront|acheterai|acheteras|achetera|acheterons|acheterez|acheteront|apprendrai|apprendras|apprendra|apprendrons|apprendrez|apprendront|parlerai|parleras|parlera|parlerons|parlerez|parleront|visiterai|visiteras|visitera|visiterons|visiterez|visiteront|mangerai|mangeras|mangera|mangerons|mangerez|mangeront|jouerai|joueras|jouera|jouerons|jouerez|joueront|aimerai|aimeras|aimera|aimerons|aimerez|aimeront|essayerai|essayeras|essayera|essayerons|essayerez|essayeront|commencerai|commenceras|commencera|commencerons|commencerez|commenceront|arrêterai|arrêteras|arrêtera|arrêterons|arrêterez|arrêteront"
          ],
          [
            "j'aurai|j'irai|j'étudierai|j'économiserai|j'ouvrirai|j'acheterai|j'apprendrai|j'aimerai|j'essayerai|j'arrêterai"
          ]
        ],
        "optional": true
      },
      {
        "id": "quand",
        "label": "Suggerimento: di’ che cosa farai quando succederà qualcosa (quand j'aurai…)",
        "kind": "pattern",
        "patterns": [
          [
            "quand|dès",
            "j'aurai|j'irai|j'étudierai|j'économiserai|j'ouvrirai|j'acheterai|j'apprendrai|j'aimerai|j'essayerai|j'arrêterai"
          ],
          [
            "quand|dès",
            "je|tu|il|elle|on|nous|vous|ils|elles",
            "aurai|auras|aura|aurons|aurez|auront|pourrai|pourras|pourra|pourrons|pourrez|pourront|saurai|sauras|saura|saurons|saurez|sauront|verrai|verras|verra|verrons|verrez|verront|devrai|devras|devra|devrons|devrez|devront|irai|iras|ira|irons|irez|iront|ferai|feras|fera|ferons|ferez|feront|serai|seras|sera|serons|serez|seront|viendrai|viendras|viendra|viendrons|viendrez|viendront|prendrai|prendras|prendra|prendrons|prendrez|prendront|travaillerai|travailleras|travaillera|travaillerons|travaillerez|travailleront|habiterai|habiteras|habitera|habiterons|habiterez|habiteront|étudierai|étudieras|étudiera|étudierons|étudierez|étudieront|économiserai|économiseras|économisera|économiserons|économiserez|économiseront|déménagerai|déménageras|déménagera|déménagerons|déménagerez|déménageront|changerai|changeras|changera|changerons|changerez|changeront|chercherai|chercheras|cherchera|chercherons|chercherez|chercheront|demanderai|demanderas|demandera|demanderons|demanderez|demanderont|ouvrirai|ouvriras|ouvrira|ouvrirons|ouvrirez|ouvriront|finirai|finiras|finira|finirons|finirez|finiront|resterai|resteras|restera|resterons|resterez|resteront|partirai|partiras|partira|partirons|partirez|partiront|voyagerai|voyageras|voyagera|voyagerons|voyagerez|voyageront|acheterai|acheteras|achetera|acheterons|acheterez|acheteront|apprendrai|apprendras|apprendra|apprendrons|apprendrez|apprendront|parlerai|parleras|parlera|parlerons|parlerez|parleront|visiterai|visiteras|visitera|visiterons|visiterez|visiteront|mangerai|mangeras|mangera|mangerons|mangerez|mangeront|jouerai|joueras|jouera|jouerons|jouerez|joueront|aimerai|aimeras|aimera|aimerons|aimerez|aimeront|essayerai|essayeras|essayera|essayerons|essayerez|essayeront|commencerai|commenceras|commencera|commencerons|commencerez|commenceront|arrêterai|arrêteras|arrêtera|arrêterons|arrêterez|arrêteront"
          ]
        ],
        "optional": true
      },
      {
        "id": "time",
        "label": "Suggerimento: di’ quando (dans dix ans, un jour…)",
        "kind": "pattern",
        "patterns": [
          [
            "dans",
            "<NUMBER>|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|quelques"
          ],
          [
            "un",
            "jour"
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
    "model": "Dans dix ans, j'aurai trente-cinq ans. Je pense que j'habiterai à Montpellier, dans une maison avec un petit jardin, parce que la vie y est plus calme. Je travaillerai dans une grande entreprise et je pourrai parler français tous les jours. Quand j'aurai des enfants, je resterai plus souvent à la maison le soir, mais on fera des voyages à la mer tous les étés. Le dimanche, je ferai un grand déjeuner pour toute la famille. Je ne sais pas si je vais tout réussir, mais j'ai un but: un jour, j'aurai la vie que je veux.",
    "checklist": [
      "Uso il futur per parlare della mia vita (j'habiterai, je travaillerai, je ferai).",
      "Dopo quand uso il futur: quand j'aurai des enfants.",
      "Dico quando con dans dix ans o un jour."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.candidature",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-b1-u05-l05",
    "title": "Un’email formale per candidarti a un lavoro",
    "instructions": "Scrivi un’email formale per candidarti a un lavoro (con dati veri o inventati). Comincia con Madame, Monsieur, di’ perché scrivi (je vous écris pour…), che cosa hai studiato e che esperienza hai, di’ che cosa è importante per te o che cosa desideri con il est important que, il faut que o je souhaite que + congiuntivo, e chiudi con Cordialement. Usa vous e non mettere recapiti reali.",
    "prompts": [
      "Quel poste est-ce que vous voulez?",
      "Qu'est-ce que vous avez fait comme études?",
      "Qu'est-ce qui est important pour vous?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Cominci con Madame, Monsieur (o Madame / Monsieur + cognome)",
        "kind": "pattern",
        "patterns": [
          [
            "madame|monsieur"
          ]
        ]
      },
      {
        "id": "purpose",
        "label": "Dici perché scrivi (je vous écris pour…)",
        "kind": "pattern",
        "patterns": [
          [
            "je",
            "vous",
            "écris",
            "pour"
          ]
        ]
      },
      {
        "id": "subjunctive",
        "label": "Usi un’espressione di volontà o necessità + que (il faut que, il est important que, je souhaite que, je veux que…)",
        "kind": "pattern",
        "patterns": [
          [
            "faut",
            "que|qu'il|qu'elle|qu'on"
          ],
          [
            "important",
            "que|qu'il|qu'elle|qu'on"
          ],
          [
            "souhaite",
            "que|qu'il|qu'elle|qu'on"
          ],
          [
            "veux",
            "que|qu'il|qu'elle|qu'on"
          ]
        ]
      },
      {
        "id": "closing",
        "label": "Chiudi con Cordialement",
        "kind": "pattern",
        "patterns": [
          [
            "cordialement"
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
    "model": "Madame, Monsieur, je vous écris pour postuler au poste de vendeur dans votre magasin. J'ai fini mes études l'année dernière et j'ai une expérience de deux ans avec les clients. Je parle anglais et je peux travailler le week-end. Pour moi, il est important que le client soit content. J'aimerais avoir un entretien avec vous. Merci pour votre temps. Cordialement, Mehdi.",
    "checklist": [
      "Comincio con Madame, Monsieur, e chiudo con Cordialement e il mio nome.",
      "Uso sempre vous: votre magasin, je vous écris.",
      "Dopo il faut que, il est important que o je souhaite que, il verbo va al congiuntivo (soit, aies, parliez)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.conseils",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-b1-u06-l05",
    "title": "Consigli per un visitatore",
    "instructions": "Un amico viene a visitare la tua città o un posto che conosci. Scrivigli dei consigli: quali posti visitare (je te conseille de…, je te recommande…), che cosa è meglio fare (il vaut mieux que + congiuntivo), che cosa fare a seconda della situazione (si + presente) e che cosa è educato o maleducato lì. Puoi inventare i dati.",
    "prompts": [
      "Quelle destination est-ce que tu recommandes?",
      "Qu'est-ce qu'il vaut mieux faire?",
      "Qu'est-ce qui est poli ou impoli dans ton pays?"
    ],
    "requirements": [
      {
        "id": "conseil",
        "label": "Consigli o raccomandi con je te conseille de… o je te recommande…",
        "kind": "pattern",
        "patterns": [
          [
            "je",
            "te|vous",
            "conseille"
          ],
          [
            "je",
            "te|vous",
            "recommande"
          ]
        ]
      },
      {
        "id": "mieux",
        "label": "Usi il vaut mieux (que)…",
        "kind": "pattern",
        "patterns": [
          [
            "vaut",
            "mieux"
          ]
        ]
      },
      {
        "id": "si",
        "label": "Dai un consiglio per una situazione con si + presente (si tu vas…, si tu as…)",
        "kind": "pattern",
        "patterns": [
          [
            "si",
            "tu|vous"
          ],
          [
            "s'il"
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
    "model": "Si tu vas en Provence, je te conseille de visiter Avignon et son pont. Je te recommande aussi le marché d'Aix le samedi: goûte le fromage! Pour l'hébergement, il vaut mieux que tu réserves avant l'été. Si tu as le temps, visite un village dans la montagne. N'oublie pas de saluer le vendeur dans les magasins: c'est très poli.",
    "checklist": [
      "Uso je te conseille de + infinito (non «je te conseille que»).",
      "Dopo il vaut mieux que, il verbo va al congiuntivo (que tu réserves, que tu ailles).",
      "Dopo si va il presente, mai il futuro (si tu vas…, si tu as…)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.conseils-stress",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-b1-u07-l05",
    "title": "Consigli per un amico stressato",
    "instructions": "Un amico ti racconta che è esausto e stressato. Scrivigli un messaggio: reagisci a quello che ti racconta, digli che cosa ti preoccupa e dagli dei consigli con il condizionale.",
    "prompts": [
      "Je suis épuisé et j'ai beaucoup de stress. Qu'est-ce que je fais?"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "Dai un consiglio con il condizionale (à ta place…, tu ferais mieux de…, ce serait mieux de…, tu devrais…)",
        "kind": "pattern",
        "patterns": [
          [
            "à",
            "ta",
            "place"
          ],
          [
            "ferais",
            "mieux"
          ],
          [
            "serait",
            "mieux"
          ],
          [
            "devrais"
          ]
        ]
      },
      {
        "id": "emotion",
        "label": "Reagisci con j'ai peur que o je suis content(e) que + subjonctif",
        "kind": "pattern",
        "patterns": [
          [
            "j'ai",
            "peur",
            "que"
          ],
          [
            "content|contente",
            "que"
          ]
        ]
      },
      {
        "id": "health",
        "label": "Nomini un’abitudine sana (l'exercice, dormir, méditer, le régime, prendre soin de toi…)",
        "kind": "pattern",
        "patterns": [
          [
            "l'exercice|dormir|dormirais|méditer|médites|régime|soin|sport|marcher|nager|sain|saine"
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
    "model": "Salut, Hugo! Je suis désolé que tu sois épuisé. J'ai peur que tu travailles trop et que tu ne dormes pas assez. À ta place, je parlerais avec ton patron. Ce serait mieux de marcher un peu le matin, avant le travail. Et le soir, tu ferais mieux de ne pas prendre ton portable au lit. Pourquoi tu ne médites pas? Plus on est calme, mieux on dort. Prends soin de toi! Bises, Léa.",
    "checklist": [
      "Dopo à ta place uso un verbo al condizionale (je parlerais, je dormirais).",
      "Dopo tu ferais mieux de e ce serait mieux de uso un infinito (marcher, rester).",
      "Dopo j'ai peur que / je suis content que, il verbo dell’altra persona va al subjonctif (sois, dormes, ailles)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.recommander-appli",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-b1-u08-l05",
    "title": "Consiglia un’app",
    "instructions": "Scrivi a un amico una breve recensione di un’app che usi (vera o inventata): a che cosa serve, che cosa ti piace di più, che cosa non è così buono e a chi la consigli. Usa i relativi (qui, que, où, dont, ce que…).",
    "prompts": [
      "Quelle appli tu utilises tous les jours?",
      "Qu'est-ce que tu aimes le plus?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Usi una frase relativa (l'appli que…, qui…, où…, dont…, ce que…, celui qui…)",
        "kind": "pattern",
        "patterns": [
          [
            "appli|applis|utilisateurs|portable|ordinateur",
            "qui|que|qu'on|où|dont"
          ],
          [
            "ce",
            "que|qui"
          ],
          [
            "celui|celle",
            "qui|que"
          ],
          [
            "dont"
          ],
          [
            "où"
          ]
        ]
      },
      {
        "id": "tech",
        "label": "Usi una parola della tecnologia (enregistrer, partager, publier, l'appel vidéo, le fichier, le lien…)",
        "kind": "pattern",
        "patterns": [
          [
            "enregistrer|partager|publier|supprimer|recharger|appel|appels|fichier|fichiers|lien|liens|utilisateurs|batterie|réseaux|commentaires|chargeur"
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
    "model": "Je te recommande Lingo, une appli que j'utilise tous les jours. C'est l'appli dont je t'ai parlé: on fait des appels vidéo avec des utilisateurs qui habitent au Québec ou en Belgique. Ce que j'aime le plus, c'est qu'on peut enregistrer les mots et les écouter dans le métro. L'inconvénient, c'est la batterie: il faut recharger le portable tous les soirs. L'appli est gratuite, mais il faut la mettre à jour tous les mois. Tu devrais la télécharger aujourd'hui!",
    "checklist": [
      "Uso qui davanti a un verbo e que davanti a un soggetto (une appli qui marche, l'appli que j'utilise).",
      "Uso dont con parler de (l'appli dont je t'ai parlé) e où per il luogo e il tempo (le jour où).",
      "Uso ce que / ce qui per dire “ciò che”."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.libre-technologie",
    "kind": "free",
    "codes": [],
    "lesson": "fri-b1-u08-final",
    "block": 1,
    "title": "Scrittura libera: la tecnologia nella tua vita",
    "instructions": "Scrivi del posto che ha la tecnologia nella tua vita: quali dispositivi e app usi, come parli con la tua famiglia e i tuoi amici, che cosa pubblichi o condividi sui social e che cosa ti preoccupa. Non c’è una risposta giusta: confronta il tuo testo con il modello e ripassa la lista.",
    "prompts": [
      "Quelles applis tu utilises tous les jours?",
      "Comment tu parles avec ta famille et tes amis?",
      "Qu'est-ce qui t'inquiète sur les réseaux sociaux?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Suggerimento: descrivi con qui, que, où, dont o ce que (l'appli que j'utilise…, ce que j'aime…)",
        "kind": "pattern",
        "patterns": [
          [
            "ce",
            "que|qui"
          ],
          [
            "où"
          ],
          [
            "dont"
          ],
          [
            "appli|applis|portable|ordinateur|réseaux|amis",
            "qui|que|qu'on"
          ]
        ],
        "optional": true
      },
      {
        "id": "opinion",
        "label": "Suggerimento: dai la tua opinione o di’ che cosa ti preoccupa (à mon avis…, ça m'inquiète, j'ai peur que…)",
        "kind": "pattern",
        "patterns": [
          [
            "à",
            "mon",
            "avis"
          ],
          [
            "je",
            "pense",
            "que"
          ],
          [
            "m'inquiète"
          ],
          [
            "j'ai",
            "peur",
            "que"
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
    "model": "J'utilise mon portable toute la journée. Ce que j'utilise le plus, ce sont les réseaux sociaux et une appli où je parle avec ma famille. Tous les dimanches, je fais un appel vidéo avec mes grands-parents, qui habitent à Lyon. J'utilise aussi l'ordinateur pour le travail: tous mes fichiers sont en ligne et je partage les liens avec mes collègues. J'aime publier les photos de mes voyages, mais pas toutes. Ce qui m'inquiète, c'est le temps: à mon avis, je passe trop de temps sur mon portable, et plus je l'utilise, moins je dors. Donc le soir, je recharge mon portable dans la cuisine, loin de mon lit.",
    "checklist": [
      "Uso qui, que, où e ce que per collegare le mie idee.",
      "Uso plus…, moins… o de plus en plus per parlare delle mie abitudini.",
      "Do la mia opinione o dico che cosa mi preoccupa (à mon avis…, ce qui m'inquiète, c'est…)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.quartier-environnement",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-b1-u09-l05",
    "title": "Il tuo quartiere e l’ambiente",
    "instructions": "Scrivi del tuo quartiere (vero o inventato) e dell’ambiente: quali problemi ci sono, che cosa si fa per risolverli (on recycle, on trie…), qualcosa che è stato fatto (a été créé / nettoyé par…) e che cosa ne pensi. Includi qualcosa che non pensi o di cui dubiti (je ne pense pas que / je doute que + subjonctif).",
    "prompts": [
      "Qu'est-ce qu'on fait dans ton quartier pour protéger l'environnement?",
      "Tu penses que c'est assez?"
    ],
    "glossary": [
      {
        "term": "agir",
        "meaning": "agire"
      }
    ],
    "requirements": [
      {
        "id": "on",
        "label": "Dici che cosa si fa con on + verbo (on recycle, on trie, on utilise…)",
        "kind": "pattern",
        "patterns": [
          [
            "on",
            "recycle|trie|utilise|nettoie|protège|gaspille|vend|fait|organise|plante|parle|mange|prend|va"
          ],
          [
            "on",
            "ne",
            "recycle|trie|utilise|nettoie|protège|gaspille|vend|fait|organise|plante|parle|mange|prend|va"
          ],
          [
            "on",
            "n'utilise|n'a|n'organise"
          ]
        ]
      },
      {
        "id": "passive",
        "label": "Usi la forma passiva (a été créé, ont été plantés, est recyclé…)",
        "kind": "pattern",
        "patterns": [
          [
            "a|ont|est|sont",
            "été",
            "<WORD>"
          ],
          [
            "a|ont",
            "aussi",
            "été",
            "<WORD>"
          ],
          [
            "est|sont",
            "recyclé|recyclée|recyclés|recyclées|vendu|vendus|vendue|vendues|trié|triés"
          ]
        ]
      },
      {
        "id": "doubt",
        "label": "Dici quello che non pensi o di cui dubiti (je ne pense pas que… / je doute que…)",
        "kind": "pattern",
        "patterns": [
          [
            "ne",
            "pense",
            "pas"
          ],
          [
            "doute",
            "que"
          ],
          [
            "doute",
            "qu'on|qu'il|qu'elle|qu'ils|qu'elles"
          ]
        ]
      },
      {
        "id": "subjunctive",
        "label": "Usi un subjonctif dopo (soit, fasse, recycle, protège…)",
        "kind": "pattern",
        "patterns": [
          [
            "que",
            "ce|ça",
            "soit|soient|fasse|fassent|puisse|ait|aient|recycle|recyclent|protège|change|pollue"
          ],
          [
            "que",
            "<WORD>",
            "soit|soient|fasse|fassent|puisse|ait|aient|recycle|recyclent|protège|change|pollue"
          ],
          [
            "que",
            "la|le|les",
            "<WORD>",
            "soit|soient|fasse|fassent|puisse|ait|aient|recycle|recyclent|protège|change|pollue"
          ],
          [
            "qu'on|qu'il|qu'elle|qu'ils|qu'elles",
            "soit|soient|fasse|fassent|puisse|ait|aient|recycle|recyclent|protège|change|pollue"
          ]
        ]
      },
      {
        "id": "environment",
        "label": "Usi parole dell’ambiente (les déchets, le recyclage, la pollution, le plastique…)",
        "kind": "pattern",
        "patterns": [
          [
            "déchets|recyclage|pollution|plastique|énergie|forêt|nature|recycler|environnement|polluer|gaspiller"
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
    "model": "J'habite dans un quartier de Lille. Le plus grand problème, ce sont les déchets: il y en a beaucoup dans les rues. Chez moi, on trie les déchets et le samedi, on recycle le papier et le plastique. L'année dernière, la forêt près du quartier a été nettoyée par des bénévoles. Je pense que c'est une bonne idée. Pourtant, je ne pense pas que ce soit assez, parce qu'on utilise encore trop de plastique. Je doute que la mairie fasse quelque chose bientôt, donc il faut agir ensemble.",
    "checklist": [
      "Uso on + verbo alla terza persona singolare: on recycle, on trie (anche se si riciclano più cose).",
      "Nel passivo, il participio si accorda: le marché a été créé, la forêt a été nettoyée.",
      "Dopo je pense que uso l’indicativo (c'est); dopo je ne pense pas que / je doute que, il subjonctif (soit, fasse)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.ce-qu-on-t-a-dit",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-b1-u10-l05",
    "title": "Quello che ti hanno detto",
    "instructions": "Racconta una conversazione o una notizia recente (vera o inventata): che cosa ti ha detto o spiegato qualcuno, che cosa ti ha chiesto e che cosa ti ha chiesto di fare. Usa il discorso indiretto con il verbo un passo indietro nel tempo (était, avait, serait…).",
    "prompts": [
      "Qu'est-ce qu'on t'a raconté cette semaine?",
      "Qu'est-ce qu'on t'a demandé?"
    ],
    "requirements": [
      {
        "id": "reported",
        "label": "Riferisci quello che qualcuno ha detto (il a dit que, elle a expliqué que, il a raconté que…)",
        "kind": "pattern",
        "patterns": [
          [
            "dit|expliqué|raconté|annoncé",
            "que|qu'il|qu'elle|qu'on|qu'ils|qu'elles|qu'ils"
          ]
        ]
      },
      {
        "id": "tense",
        "label": "Porti il verbo indietro nel tempo (était, avait, allait, serait…)",
        "kind": "pattern",
        "patterns": [
          [
            "que|qu'il|qu'elle|qu'on|qu'ils|qu'elles|qu'ils",
            "était|étaient|avait|avaient|allait|allaient|pouvait|faisait|habitait|aimait|voulait|serait|seraient|aurait|pourrait|viendrait|ferait|irait|devait|étais|avais"
          ],
          [
            "que|qu'il|qu'elle|qu'on|qu'ils|qu'elles|qu'ils",
            "<WORD>",
            "était|étaient|avait|avaient|allait|allaient|pouvait|faisait|habitait|aimait|voulait|serait|seraient|aurait|pourrait|viendrait|ferait|irait|devait|étais|avais"
          ],
          [
            "que|qu'il|qu'elle|qu'on|qu'ils|qu'elles|qu'ils",
            "<WORD>",
            "<WORD>",
            "était|étaient|avait|avaient|allait|allaient|pouvait|faisait|habitait|aimait|voulait|serait|seraient|aurait|pourrait|viendrait|ferait|irait|devait|étais|avais"
          ]
        ]
      },
      {
        "id": "question",
        "label": "Riferisci una domanda (il m'a demandé si… / où…)",
        "kind": "pattern",
        "patterns": [
          [
            "demandé",
            "si|s'il|s'ils|où|quand|comment|pourquoi"
          ]
        ]
      },
      {
        "id": "request",
        "label": "Riferisci una richiesta (il m'a demandé de + infinito)",
        "kind": "pattern",
        "patterns": [
          [
            "demandé",
            "de"
          ],
          [
            "demandé",
            "d'aller|d'appeler|d'écrire|d'acheter|d'aider|d'envoyer|d'informer"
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
    "model": "Hier, j'ai parlé avec ma voisine, Léa. Elle m'a raconté qu'il y avait eu un incendie dans une boulangerie du quartier. Elle m'a expliqué que le boulanger était déjà sorti, donc personne n'était blessé. Selon elle, les pompiers sont arrivés très vite. Elle m'a demandé si j'avais lu l'article dans le journal. Ensuite, elle m'a demandé de l'aider avec ses courses samedi. Je lui ai dit que j'étais libre.",
    "checklist": [
      "Dopo il a dit que / il a expliqué que porto il verbo indietro: est → était, sera → serait, a vu → avait vu.",
      "Riferisco le domande con si (s'il davanti a il) o con où, quand…, senza est-ce que.",
      "Riferisco le richieste con demander de + infinito (elle m'a demandé de l'aider), non con que."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.opinion",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-b1-u11-l05",
    "title": "La tua opinione",
    "instructions": "Dai la tua opinione su un argomento (il telelavoro, vivere in città o in campagna, i cellulari a tavola…). Dai un argomento per ciascun lato con d'un côté / de l'autre côté, prendi posizione e di’ che cosa faresti se le cose fossero diverse (si j'avais…, si je pouvais…).",
    "prompts": [
      "Le télétravail: tu es pour ou contre?",
      "Qu'est-ce que tu ferais si tu pouvais?"
    ],
    "requirements": [
      {
        "id": "one-hand",
        "label": "Dai un primo argomento con d'un côté",
        "kind": "pattern",
        "patterns": [
          [
            "d'un",
            "côté"
          ]
        ]
      },
      {
        "id": "other-hand",
        "label": "Dai un secondo argomento con de l'autre côté o en revanche",
        "kind": "pattern",
        "patterns": [
          [
            "de",
            "l'autre",
            "côté"
          ],
          [
            "d'un",
            "autre",
            "côté"
          ],
          [
            "en",
            "revanche"
          ]
        ]
      },
      {
        "id": "hypothesis",
        "label": "Immagini una situazione irreale con si + imparfait (si j'avais, si je pouvais, si j'étais…)",
        "kind": "pattern",
        "patterns": [
          [
            "si",
            "j'avais|j'étais|j'habitais"
          ],
          [
            "si",
            "je|tu|on",
            "pouvais|pouvait|avais|avait|étais|était|habitais|travaillais"
          ],
          [
            "s'il|s'ils",
            "avait|était|pouvait|avaient|étaient"
          ]
        ]
      },
      {
        "id": "conditional",
        "label": "Dici che cosa faresti con il conditionnel (j'irais, je ferais, je serais, je travaillerais…)",
        "kind": "pattern",
        "patterns": [
          [
            "j'irais|j'aurais|j'habiterais|j'achèterais|j'aimerais|j'arrêterais"
          ],
          [
            "je|tu|on|il|elle",
            "ferais|serais|pourrais|devrais|voudrais|parlerais|dirais|travaillerais|dormirais|partirais|irais|ferait|serait|pourrait|irait|travaillerait"
          ],
          [
            "je|tu|on|il|elle",
            "n'irais|n'aurais|n'irait|n'habiterais"
          ],
          [
            "ne",
            "ferais|serais|pourrais|travaillerais|partirais|ferait|serait"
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
    "model": "À mon avis, le télétravail est une bonne solution. D'un côté, on ne prend pas le bus et on a plus de temps pour sa famille. De l'autre côté, on ne parle pas avec ses collègues et on est seul à la maison. Ma sœur, en revanche, préfère le bureau. Je ne suis pas contre le bureau, mais si je pouvais, je travaillerais trois jours à la maison. Si j'avais plus de temps, je ferais du sport tous les matins.",
    "checklist": [
      "Apro il primo argomento con d'un côté e il secondo con de l'autre côté.",
      "Dopo si uso l’imparfait (si j'avais, si je pouvais), mai il condizionale né il congiuntivo.",
      "Dico che cosa farei con il conditionnel: j'irais, je ferais, je travaillerais."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.reclamation",
    "kind": "guided",
    "codes": [],
    "lesson": "fri-b1-u12-l05",
    "title": "Un reclamo formale",
    "instructions": "Scrivi un reclamo formale a un negozio o a un hotel. Aprilo con Madame, Monsieur, spiega il problema e la sua causa, collega le idee con puisque, c'est pourquoi, malgré, même si o bien que, chiedi una soluzione con il conditionnel di cortesia e chiudilo con una formula formale.",
    "prompts": [
      "Quel est le problème?",
      "Qu'est-ce que vous voulez?"
    ],
    "requirements": [
      {
        "id": "opening",
        "label": "Apri con Madame, Monsieur",
        "kind": "pattern",
        "patterns": [
          [
            "madame",
            "monsieur"
          ]
        ]
      },
      {
        "id": "complain",
        "label": "Spieghi il reclamo con me plaindre o une réclamation",
        "kind": "pattern",
        "patterns": [
          [
            "me",
            "plaindre"
          ],
          [
            "réclamation"
          ]
        ]
      },
      {
        "id": "connectors",
        "label": "Colleghi le idee con puisque, c'est pourquoi, malgré, même si o bien que",
        "kind": "pattern",
        "patterns": [
          [
            "puisque"
          ],
          [
            "puisqu'il|puisqu'elle|puisqu'on|puisqu'ils|puisqu'elles"
          ],
          [
            "c'est",
            "pourquoi"
          ],
          [
            "malgré"
          ],
          [
            "même",
            "si|s'il|s'ils"
          ],
          [
            "bien",
            "que|qu'il|qu'elle|qu'on|qu'ils"
          ]
        ]
      },
      {
        "id": "request",
        "label": "Chiedi una soluzione con cortesia (je souhaiterais, je voudrais, j'aimerais)",
        "kind": "pattern",
        "patterns": [
          [
            "souhaiterais"
          ],
          [
            "je",
            "voudrais"
          ],
          [
            "j'aimerais"
          ]
        ]
      },
      {
        "id": "closing",
        "label": "Chiudi con una formula formale (Cordialement o mes salutations distinguées)",
        "kind": "pattern",
        "patterns": [
          [
            "cordialement"
          ],
          [
            "salutations",
            "distinguées"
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
    "model": "Madame, Monsieur, je vous écris pour me plaindre d'un ordinateur acheté dans votre magasin le 3 mars. Bien qu'il soit nouveau, l'écran est déjà en panne. J'ai appelé le service client trois fois, mais personne n'a résolu le problème. Puisque l'ordinateur est encore sous garantie, je souhaiterais être remboursé. Malgré ce problème, j'aime beaucoup votre magasin. Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.",
    "checklist": [
      "Uso vous in tutto il testo (je vous écris, votre magasin).",
      "Apro con Madame, Monsieur, e chiudo con Cordialement o con la formula di salutations distinguées.",
      "Uso même si con l’indicativo, bien que con il subjonctif (soit, aie) e malgré con un sostantivo."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fri.b1.wt.libre-probleme",
    "kind": "free",
    "codes": [],
    "lesson": "fri-b1-u12-final",
    "block": 1,
    "title": "Scrittura libera: un problema che hai risolto",
    "instructions": "Scrivi di un problema che hai avuto (con un acquisto, un viaggio, un vicino, al lavoro…): che cosa è successo, perché, che cosa hai fatto e come si è risolto alla fine. Non c’è una risposta giusta: confronta il tuo testo con il modello e ripassa la lista di controllo.",
    "prompts": [
      "Qu'est-ce qui s'est passé?",
      "Comment est-ce que tu as résolu le problème?"
    ],
    "requirements": [
      {
        "id": "connectors",
        "label": "Suggerimento: collega le idee (puisque, c'est pourquoi, malgré, même si, bien que)",
        "kind": "pattern",
        "patterns": [
          [
            "puisque"
          ],
          [
            "puisqu'il|puisqu'elle|puisqu'on|puisqu'ils|puisqu'elles"
          ],
          [
            "c'est",
            "pourquoi"
          ],
          [
            "malgré"
          ],
          [
            "même",
            "si|s'il|s'ils"
          ],
          [
            "bien",
            "que|qu'il|qu'elle|qu'on|qu'ils"
          ]
        ],
        "optional": true
      },
      {
        "id": "guess",
        "label": "Suggerimento: ipotizza una causa (peut-être, sans doute)",
        "kind": "pattern",
        "patterns": [
          [
            "peut-être"
          ],
          [
            "sans",
            "doute"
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
    "model": "L'année dernière, j'ai eu un problème avec un vol pour Montréal. Je suis arrivé à l'aéroport très tôt, mais le vol n'est pas parti. C'était peut-être la tempête, mais personne ne nous a rien dit. Bien que je sois resté cinq heures à l'aéroport, il n'y avait pas d'autre vol. C'est pourquoi j'ai appelé le service client pour me plaindre. Puisque j'avais mon billet, on m'a remboursé en une semaine. Malgré la frayeur, finalement, tout s'est bien passé. À mon avis, il est important de se plaindre avec respect.",
    "checklist": [
      "Racconto i fatti al passé composé e descrivo la situazione all’imparfait.",
      "Spiego cause e conseguenze con puisque e c'est pourquoi.",
      "Finisco dicendo come si è risolto il problema e che cosa ho imparato."
    ]
  }
];
