// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const FR_FROM_EN_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fre.a1.wt.presentation",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a1-u02-l05",
    "title": "Introduce yourself",
    "instructions": "Introduce yourself in French (real or made-up details): say hello, say your name, where you're from or where you live, and what language you speak.",
    "prompts": [
      "Tu t'appelles comment?",
      "Tu es d'où?"
    ],
    "glossary": [
      {
        "term": "Rosario",
        "meaning": "Rosario (a city in Argentina)"
      }
    ],
    "requirements": [
      {
        "id": "name",
        "label": "You say your name (je m'appelle…)",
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
        "label": "You say where you're from or where you live (je suis de… / j'habite à…)",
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
    "model": "Bonjour! Je m'appelle Ana. Je suis argentine. J'habite à Rosario et je parle espagnol.",
    "checklist": [
      "I say hello at the beginning.",
      "I use je suis for my nationality and j'habite à for my city.",
      "In the feminine, I add an e: argentine, française."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fre.a1.wt.famille",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a1-u04-l05",
    "title": "Your family",
    "instructions": "Introduce your family: who they are and what their names are. Use mon, ma and mes.",
    "prompts": [
      "Ta mère s'appelle comment?",
      "Tu as des frères?"
    ],
    "requirements": [
      {
        "id": "possessive",
        "label": "You use mon, ma or mes (mon père, ma sœur…)",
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
        "label": "You say what someone's name is (il s'appelle… / elle s'appelle…)",
        "kind": "pattern",
        "patterns": [
          [
            "s'appelle"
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
    "model": "Voici ma famille. Mon père s'appelle Paul et ma mère s'appelle Marie. J'ai un frère et une sœur. Ma sœur a douze ans. J'ai aussi un chat.",
    "checklist": [
      "I use ma with feminine words, mon with masculine words and mes with plurals.",
      "For age I use avoir: elle a douze ans."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fre.a1.wt.maison",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a1-u06-l05",
    "title": "Your home",
    "instructions": "Describe your house or apartment: what rooms it has and what's in each one.",
    "prompts": [
      "Qu'est-ce qu'il y a dans la cuisine?",
      "Où est le lit?"
    ],
    "requirements": [
      {
        "id": "there-is",
        "label": "You say what there is with il y a (or il n'y a pas de)",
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
        "label": "You name a room with dans (dans la cuisine, dans ma chambre…)",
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
    "model": "J'habite dans un appartement. Dans la cuisine, il y a une table et quatre chaises. Dans ma chambre, il y a un lit. Il n'y a pas de salon.",
    "checklist": [
      "I use il y a for one thing and for several.",
      "In the negative, I write il n'y a pas de (without un or une)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fre.a1.wt.journee",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a1-u08-l05",
    "title": "Your day",
    "instructions": "Describe a normal day: what you do in the morning, in the afternoon and in the evening. Put the actions in order with d'abord and ensuite.",
    "prompts": [
      "Le matin, tu bois un café?",
      "Le soir, tu regardes la télé?"
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "You use a verb with me (je me lève, je me couche)",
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
        "label": "You put things in order with d'abord or ensuite",
        "kind": "pattern",
        "patterns": [
          [
            "d'abord|ensuite"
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
    "model": "Le matin, je me lève et je bois un café. D'abord, je mange du pain. Ensuite, je travaille. Le soir, je regarde la télé et je me couche.",
    "checklist": [
      "I use je + a verb in the present.",
      "I put my day in order with le matin, le soir, d'abord and ensuite."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fre.a1.wt.loisirs",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a1-u11-l05",
    "title": "Your free time",
    "instructions": "Say what you like and don't like doing in your free time. Remember: j'aime le sport (with the article, unlike English “I like sports”).",
    "prompts": [
      "Tu aimes le sport?",
      "Qu'est-ce que tu fais le week-end?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "You say what you like (j'aime, j'adore, je préfère, je déteste…)",
        "kind": "pattern",
        "patterns": [
          [
            "j'aime|j'adore|aime|adore|préfère|déteste"
          ]
        ]
      },
      {
        "id": "activity",
        "label": "You describe an activity with faire or jouer (je fais du sport, je joue au foot…)",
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
    "model": "J'aime le sport et j'adore la musique. Le samedi, je fais du foot. Je joue de la guitare avec ma sœur. Je déteste cuisiner!",
    "checklist": [
      "After j'aime and j'adore I use the article: le sport, la musique.",
      "With a verb I use the infinitive: je déteste cuisiner."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fre.a1.wt.achats",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a1-u12-l05",
    "title": "In a store",
    "instructions": "Write what you say to a salesperson: what you're looking for, ask the price and react.",
    "prompts": [
      "Vous cherchez un sac?",
      "C'est combien?"
    ],
    "requirements": [
      {
        "id": "looking",
        "label": "You say what you're looking for (je cherche…)",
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
        "label": "You ask a question (combien, pourquoi, comment, quel…)",
        "kind": "pattern",
        "patterns": [
          [
            "combien|pourquoi|comment|quel|quelle|qui"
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
    "model": "Bonjour monsieur! Je cherche un sac noir pour mon fils. C'est combien? Cinquante euros? C'est cher! Merci, au revoir.",
    "checklist": [
      "I greet with monsieur or madame.",
      "I ask the price with c'est combien?"
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fre.a1.wt.travail",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a1-u13-l05",
    "title": "Your work",
    "instructions": "Say what you do (work or study), where, and when you start and finish. Add someone from your family.",
    "prompts": [
      "Qu'est-ce que tu fais dans la vie?"
    ],
    "requirements": [
      {
        "id": "job",
        "label": "You give a job with no article (je suis professeur…)",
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
        "label": "You say where you work or study (je travaille dans… / à…)",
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
    "model": "Je suis professeur. Je travaille dans une école. Je commence le matin et je finis le soir. Ma sœur est médecin. Elle travaille à l'hôpital.",
    "checklist": [
      "I give my job without un or une: je suis médecin.",
      "I use dans une école, à l'hôpital, au bureau."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fre.a1.wt.portrait",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a1-u14-l05",
    "title": "Describe someone",
    "instructions": "Describe a friend or someone in your family: what they look like and what their personality is like.",
    "prompts": [
      "Comment est-il?"
    ],
    "requirements": [
      {
        "id": "description",
        "label": "You describe with il est / elle est + adjective",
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
        "label": "You mention hair or eyes (il a les cheveux… / les yeux…)",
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
    "model": "Mon ami s'appelle Hugo. Il est grand et mince. Il a les cheveux courts et les yeux bleus. Il est très sympa et assez drôle.",
    "checklist": [
      "I make the adjective agree: il est grand, elle est grande.",
      "For hair and eyes I use avoir: il a les yeux bleus."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fre.a1.wt.projets",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a1-u17-l05",
    "title": "Your plans",
    "instructions": "Describe your plans for the weekend or your vacation: where you're going, who with and how you'll get there.",
    "prompts": [
      "Tu vas où ce week-end?",
      "Tu prends le train?"
    ],
    "requirements": [
      {
        "id": "near-future",
        "label": "You use aller + infinitive (je vais visiter…, on va prendre…)",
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
        "label": "You name a means of transportation (le train, en voiture, à pied…)",
        "kind": "pattern",
        "patterns": [
          [
            "train|bus|voiture|avion|métro|vélo|pied"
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
    "model": "Ce week-end, je vais visiter Paris avec ma famille. On va prendre le train. Nous allons rester deux jours. La semaine prochaine, je vais partir à la mer.",
    "checklist": [
      "I use a form of aller + infinitive for the near future.",
      "I use prendre with transportation: prendre le train."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 900,
    "id": "fre.a1.wt.libre-moi",
    "kind": "free",
    "codes": [],
    "lesson": "fre-a1-u17-final",
    "block": 1,
    "title": "Free writing: about me",
    "instructions": "Write freely about yourself: who you are, your family, your day, what you like and your plans. There's no single right answer: compare with the model and check the list.",
    "prompts": [
      "Tu t'appelles comment?",
      "Qu'est-ce que tu aimes?",
      "Tu vas où ce week-end?"
    ],
    "glossary": [
      {
        "term": "Rosario",
        "meaning": "Rosario (a city in Argentina)"
      }
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Tip: say something you like (j'aime…, j'adore…)",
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
        "label": "Tip: describe a plan (je vais + infinitive)",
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
        "label": "Tip: about 40 words",
        "kind": "min_words",
        "min": 40,
        "optional": true
      }
    ],
    "model": "Bonjour! Je m'appelle Lucas et je suis argentin. J'habite à Rosario. Je suis étudiant et le soir je travaille dans un supermarché. Ma famille est petite: mon père, ma mère et une sœur. J'aime la musique et j'adore le foot. Ce week-end, je vais visiter Paris avec ma sœur. On va prendre le train!",
    "checklist": [
      "I introduce myself and talk about my family.",
      "I say what I like with the article (le foot, la musique).",
      "I describe a plan with je vais + infinitive."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.week-end",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u01-l05",
    "title": "Your weekend",
    "instructions": "Tell what you did last weekend: what you did each day and who you were with. Use the passé composé with avoir.",
    "prompts": [
      "Qu'est-ce que tu as fait samedi?",
      "Et dimanche?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "You use the passé composé with avoir (j'ai mangé, j'ai vu…)",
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
        "label": "You place events in time (samedi, dimanche, hier, le soir…)",
        "kind": "pattern",
        "patterns": [
          [
            "samedi|dimanche|hier|soir|matin|après-midi|week-end"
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
    "model": "Samedi, j'ai fait les courses et j'ai rangé la maison. Le soir, j'ai vu un film avec Paul. Dimanche, j'ai dormi et j'ai lu un livre. Je n'ai pas encore fini mon livre!",
    "checklist": [
      "I use avoir + participle: j'ai fait, j'ai vu, j'ai lu.",
      "In the negative, ne… pas goes around avoir: je n'ai pas fini."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.voyage",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u02-l05",
    "title": "A trip",
    "instructions": "Tell about a trip you took: where you went, when you left and arrived, how long you stayed. Use être with movement verbs.",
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
        "label": "You use être + participle (je suis allé, je suis arrivée…)",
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
        "label": "You say when it happened (il y a…, hier, le week-end dernier…)",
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
    "model": "Il y a deux ans, je suis allé en France. Je suis parti de Buenos Aires en avion. Je suis arrivé à Paris le matin. Je suis resté dix jours à l'hôtel. Ensuite, je suis rentré en Argentine.",
    "checklist": [
      "With aller, partir, arriver, rester, rentrer and venir I use être.",
      "If I'm a woman, the participle takes an e: je suis allée."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.reservation",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u03-l05",
    "title": "Booking a hotel",
    "instructions": "Write to the hotel to book a room: for how many nights, what kind of room you want, and a polite question.",
    "prompts": [
      "Pour combien de nuits?"
    ],
    "requirements": [
      {
        "id": "polite",
        "label": "You ask politely (je voudrais, j'aimerais, pourriez-vous…)",
        "kind": "pattern",
        "patterns": [
          [
            "voudrais|j'aimerais|pourrais|pourriez-vous|pourriez"
          ]
        ]
      },
      {
        "id": "book",
        "label": "You say what you want to book (réserver une chambre…)",
        "kind": "pattern",
        "patterns": [
          [
            "réserver"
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
    "model": "Bonjour! Je voudrais réserver une chambre double pour deux nuits. J'aimerais une chambre au troisième étage. Le petit-déjeuner est compris? Merci beaucoup!",
    "checklist": [
      "I use je voudrais or j'aimerais to ask.",
      "I end with merci and a polite closing."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.enfance",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u04-l05",
    "title": "When you were little",
    "instructions": "Describe your life when you were little: where you lived, what the place was like and what you always used to do. Use the imparfait.",
    "prompts": [
      "Quand tu étais petit, tu habitais où?",
      "Qu'est-ce que tu faisais d'habitude?"
    ],
    "requirements": [
      {
        "id": "imparfait",
        "label": "You use the imparfait (j'étais, j'habitais, il y avait, je jouais…)",
        "kind": "pattern",
        "patterns": [
          [
            "j'étais|j'avais|j'habitais|jouais|jouait|c'était|avait|étais|allais|faisais|adorais|habitait"
          ]
        ]
      },
      {
        "id": "habit",
        "label": "You show habits (d'habitude, quand, avant, chaque…)",
        "kind": "pattern",
        "patterns": [
          [
            "d'habitude|quand|avant|chaque"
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
    "model": "Quand j'étais petit, j'habitais dans un village. Il y avait une église et beaucoup de vaches. D'habitude, je jouais dehors avec mon cousin. Chaque été, nous allions à la mer. C'était un bon souvenir.",
    "checklist": [
      "I describe and tell habits with the imparfait.",
      "I use d'habitude, chaque and quand j'étais petit."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.histoire",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u05-l05",
    "title": "What happened?",
    "instructions": "Tell about something that happened to you: describe the scene with the imparfait and the events with the passé composé. Use a connector like soudain.",
    "prompts": [
      "Qu'est-ce qui s'est passé?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "You describe the scene in the imparfait (il pleuvait, je rentrais…)",
        "kind": "pattern",
        "patterns": [
          [
            "pleuvait|rentrais|dormais|regardais|faisait|était|étais|avait"
          ]
        ]
      },
      {
        "id": "event",
        "label": "You tell the event in the passé composé (quelqu'un a volé…, j'ai perdu…)",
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
        "label": "You use a connector (soudain, tout à coup, alors, heureusement…)",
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
    "model": "Hier soir, je rentrais à la maison. Il pleuvait. Soudain, quelqu'un a volé mon portefeuille. J'ai eu peur! Alors j'ai appelé la police. Heureusement, la police est arrivée.",
    "checklist": [
      "The scene is in the imparfait and the events in the passé composé.",
      "I put the story in order with connectors."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.invitation",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u06-l05",
    "title": "An invitation",
    "instructions": "Write to a friend to invite them to a party: when it is, what there will be and where you'll meet.",
    "prompts": [
      "Ça te dit de venir samedi?"
    ],
    "requirements": [
      {
        "id": "invite",
        "label": "You invite (ça te dit de…? / je t'invite…)",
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
        "label": "You use the future (je ferai, il y aura, ce sera…)",
        "kind": "pattern",
        "patterns": [
          [
            "ferai|serai|viendrai|irai|aura|sera|viendra"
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
    "model": "Salut Léa! Samedi prochain, je ferai une fête chez moi. Ça te dit de venir? Il y aura de la musique et un apéro. On se retrouve à huit heures? Bises!",
    "checklist": [
      "I invite with ça te dit de + infinitive.",
      "I use the futur simple: je ferai, il y aura, ce sera."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.candidature",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u07-l05",
    "title": "Applying for an internship",
    "instructions": "Write to a company to ask for an internship: introduce yourself, say what you study and since when, and what you want to do.",
    "prompts": [
      "Tu fais un stage depuis quand?"
    ],
    "requirements": [
      {
        "id": "modal",
        "label": "You use devoir, pouvoir or vouloir (je veux, je peux, je dois…)",
        "kind": "pattern",
        "patterns": [
          [
            "dois|peux|veux|faut"
          ]
        ]
      },
      {
        "id": "since",
        "label": "You say since when or for how long (depuis…, pendant…)",
        "kind": "pattern",
        "patterns": [
          [
            "depuis|pendant"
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
    "model": "Bonjour madame, je m'appelle Lucas. J'étudie à l'université depuis trois ans. Je veux faire un stage dans votre entreprise. Je peux venir pour un entretien lundi. Voici mon CV. Merci!",
    "checklist": [
      "I use depuis + time for something still going on today.",
      "After je veux, je peux and je dois comes an infinitive."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.malade",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u08-l05",
    "title": "You're sick",
    "instructions": "Write to a coworker to say you're not coming in: what hurts, how you feel and what you're going to do.",
    "prompts": [
      "Ça va? Tu es malade?"
    ],
    "requirements": [
      {
        "id": "pain",
        "label": "You say what hurts (j'ai mal à la tête, au dos…)",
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
        "label": "You say how you feel (je me sens…)",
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
    "model": "Bonjour Paul, aujourd'hui je ne peux pas venir au bureau. J'ai mal à la tête et j'ai de la fièvre. Je me sens très fatigué. Ce soir, je vais chez le médecin.",
    "checklist": [
      "I use j'ai mal à la / au / aux depending on the body part.",
      "I make the adjective agree: fatigué, fatiguée."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.comparer",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u09-l05",
    "title": "Compare before you buy",
    "instructions": "Describe a purchase: compare two items of clothing (price, quality) and say which one you choose and how you pay.",
    "prompts": [
      "Quelle robe est la plus chère?"
    ],
    "requirements": [
      {
        "id": "compare",
        "label": "You compare (plus… que, moins… que, aussi… que, meilleur…)",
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
        "label": "You use a shopping word (la taille, la pointure, payer par carte…)",
        "kind": "pattern",
        "patterns": [
          [
            "taille|pointure|carte|soldes|cabine"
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
    "model": "Je cherche une veste pour l'hiver. La veste noire est plus chère que la veste bleue. Mais elle est de meilleure qualité! Je prends la taille M et je paie par carte.",
    "checklist": [
      "I compare with plus / moins / aussi + adjective + que.",
      "For “better” I use meilleur, not plus bon."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.message",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u10-l05",
    "title": "A tech problem",
    "instructions": "Write to a friend: tell them what problem you have with your computer or phone and how you're going to contact them. Use a pronoun (le, la, les, lui, leur, te).",
    "prompts": [
      "Ton ordinateur marche?"
    ],
    "requirements": [
      {
        "id": "pronoun",
        "label": "You use a pronoun before the verb (je t'appelle, je lui écris, je les vois…)",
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
        "label": "You name something tech-related (l'ordinateur, le portable, le mot de passe…)",
        "kind": "pattern",
        "patterns": [
          [
            "l'ordinateur|portable|mail|message|l'appli|l'écran|ordinateur|passe"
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
    "model": "Salut Hugo! Mon ordinateur ne marche pas. J'ai oublié mon mot de passe. Je t'écris avec mon portable. Je t'appelle ce soir? Bises!",
    "checklist": [
      "The pronoun goes before the verb: je t'appelle, je lui écris.",
      "I use lui and leur with verbs like parler à, écrire à."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.couple",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u11-l05",
    "title": "A couple",
    "instructions": "Tell how two people met (you and your partner, your parents, some friends) and what their relationship is like today. Use a negative (ne… jamais, ne… plus…).",
    "prompts": [
      "Ils se sont rencontrés où?"
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "You use a reflexive verb (on s'est rencontrés, on s'entend bien…)",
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
        "label": "You use a negative (ne… jamais, ne… plus, ne… rien, ne… personne)",
        "kind": "pattern",
        "patterns": [
          [
            "jamais|plus|rien|personne"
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
    "model": "Je m'appelle Claire et mon copain s'appelle Thomas. On s'est rencontrés il y a deux ans à Lyon. On s'entend bien, mais parfois on se dispute. Il ne fait jamais le ménage!",
    "checklist": [
      "With reflexive verbs, the past uses être: on s'est rencontrés.",
      "The negative goes around the verb: il ne range jamais."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.avis",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u12-l05",
    "title": "Your opinion",
    "instructions": "Describe a problem in your city, at work or at home, give your opinion and suggest a solution.",
    "prompts": [
      "Quel est le problème?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "You give your opinion (à mon avis, je pense que…)",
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
        "label": "You suggest a solution (on pourrait…, tu devrais…)",
        "kind": "pattern",
        "patterns": [
          [
            "pourrait|devrais|devrait|devriez"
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
    "model": "À mon avis, le bus est un problème dans ma ville. Il est souvent en retard. Pourtant, il y a une solution: on pourrait prendre le vélo. Je pense que c'est une bonne idée.",
    "checklist": [
      "I give my opinion with à mon avis or je pense que.",
      "I make suggestions with the conditional: on pourrait, tu devrais."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.consignes",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-a2-u13-l05",
    "title": "A note with instructions",
    "instructions": "A friend is staying at your place for a few days. Leave them a note: what to do and what not to do (with the tu imperative), and use at least one stressed pronoun (chez moi, avec moi, pour toi…).",
    "prompts": [
      "Qu'est-ce qu'il faut faire chez toi?"
    ],
    "requirements": [
      {
        "id": "imperative",
        "label": "You use the imperative with tu (prends, regarde, attends, dépêche-toi…)",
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
        "label": "You use a stressed pronoun after a preposition (chez moi, avec toi, sans eux…)",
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
    "model": "Salut Hugo! Cette semaine, tu restes chez moi. Prends les clés sur la table. Le chat dort avec moi: ne ferme pas la porte de ma chambre. Ne regarde pas la télé toute la nuit et n'oublie pas de manger! Bisous, Léa.",
    "checklist": [
      "In the tu imperative of -er verbs there's no s: regarde, mange.",
      "After chez, avec, pour and sans I use moi, toi, lui, elle, eux…"
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.libre-fete",
    "kind": "free",
    "codes": [],
    "lesson": "fre-a2-u06-final",
    "block": 1,
    "title": "Free writing: a special weekend",
    "instructions": "Tell about a weekend that's already happened (what you did, where you went) and one that's coming up (what you'll do). There's no single right answer: compare with the model and check the list.",
    "prompts": [
      "Qu'est-ce que tu as fait le week-end dernier?",
      "Et le week-end prochain?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Tip: talk about the past (j'ai fait…, je suis allé…)",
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
        "label": "Tip: use the future (je ferai, il y aura…)",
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
        "label": "Tip: about 60 words",
        "kind": "min_words",
        "min": 60,
        "optional": true
      }
    ],
    "model": "Le week-end dernier, je suis allé à la campagne avec ma famille. Samedi, j'ai mangé chez ma grand-mère et j'ai dormi chez elle. Dimanche, nous sommes rentrés en train. Le week-end prochain, je ferai une fête pour l'anniversaire de ma sœur. Il y aura de la musique et beaucoup de gens. Je vais inviter toute la famille et mes amis. Ce sera une belle fête!",
    "checklist": [
      "I tell the past with avoir or être + participle.",
      "I tell my plans with the futur simple.",
      "I use time markers: le week-end dernier, samedi, le week-end prochain."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "fre.a2.wt.libre-souvenir",
    "kind": "free",
    "codes": [],
    "lesson": "fre-a2-u12-final",
    "block": 1,
    "title": "Free writing: a day you'll never forget",
    "instructions": "Tell about a special day in your life: where you were, what everything was like, what happened and what you think of that day now. There's no right answer: compare with the model and go over the checklist.",
    "prompts": [
      "Tu étais où?",
      "Qu'est-ce qui s'est passé?",
      "Qu'est-ce que tu en penses?"
    ],
    "glossary": [
      {
        "term": "la tour Eiffel",
        "meaning": "the Eiffel Tower"
      }
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Tip: set the scene in the imparfait (il pleuvait, j'étais…)",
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
        "label": "Tip: your opinion today (à mon avis, je pense que…)",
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
        "label": "Tip: about 70 words",
        "kind": "min_words",
        "min": 70,
        "optional": true
      }
    ],
    "model": "Le plus beau jour de ma vie? Mon premier jour en France, il y a cinq ans. Je suis arrivé à Paris le matin. Il pleuvait et il faisait froid, mais j'étais très content. Soudain, j'ai vu la tour Eiffel. Ensuite, j'ai perdu mon portefeuille, mais heureusement, un voisin très gentil a appelé la police. Le soir, nous avons mangé ensemble chez lui. Je pense que les gens à Paris sont sympas. À mon avis, c'était le meilleur jour de ma vie!",
    "checklist": [
      "I describe the scene in the imparfait and tell the events in the passé composé.",
      "I use connectors (soudain, ensuite, heureusement).",
      "I end with my opinion today."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.experience",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-b1-u01-l05",
    "title": "An unforgettable experience",
    "instructions": "Tell about an unforgettable experience (real or made up): where and when it happened, what you did for the first time and what surprised you. Use the passé composé with participles like vécu, appris or goûté, an experience word (déjà, jamais, une fois, plusieurs fois…) and a time expression (en 2022, il y a deux ans, l'année dernière…).",
    "prompts": [
      "Tu as déjà réalisé un rêve?",
      "C'était quand? Qu'est-ce qui t'a surpris?"
    ],
    "glossary": [
      {
        "term": "le désert",
        "meaning": "the desert"
      },
      {
        "term": "le mafé",
        "meaning": "Senegalese stew with peanut sauce"
      },
      {
        "term": "le wolof",
        "meaning": "a language of Senegal"
      }
    ],
    "requirements": [
      {
        "id": "passe-compose",
        "label": "You use the passé composé (j'ai vécu, j'ai appris, je suis allé…)",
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
        "label": "You use déjà, jamais, pas encore, une fois, plusieurs fois or pour la première fois",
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
        "label": "You say when it happened (en 2022, il y a deux ans, l'année dernière, en juillet…)",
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
    "model": "Mon rêve, c'était de voir le désert. En 2022, je suis allée au Sénégal avec ma sœur et j'ai réalisé mon rêve. Nous avons dormi une nuit dans le désert: c'était inoubliable! J'ai goûté le mafé pour la première fois et j'ai appris quelques mots de wolof. Ça m'a surpris: les gens ont été très gentils avec nous. J'ai déjà fait plusieurs voyages, mais c'est la plus belle expérience de ma vie.",
    "checklist": [
      "I use the passé composé with irregular participles (j'ai vécu, j'ai appris, j'ai été…).",
      "I say when it happened (en 2022, il y a deux ans) still in the passé composé, without switching tenses like English does.",
      "I say how many times and how I felt: pour la première fois, ça m'a surpris, c'était inoubliable."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.loisir",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-b1-u02-l05",
    "title": "My hobby",
    "instructions": "Write about your hobby (real or made up): what you do, how long you've been doing it and when you usually do it. Use ça fait… que (or depuis), avoir l'habitude de and at least one change: something you stopped, started, still do or have just done (arrêter de, se mettre à, continuer à, venir de).",
    "prompts": [
      "Quel est ton loisir préféré?",
      "Ça fait combien de temps que tu en fais? Tu as l'habitude d'en faire quand?"
    ],
    "glossary": [
      {
        "term": "les Pyrénées",
        "meaning": "the Pyrenees"
      }
    ],
    "requirements": [
      {
        "id": "duration",
        "label": "You say how long with ça fait… que or with depuis",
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
        "label": "You use avoir l'habitude de (j'ai l'habitude de…)",
        "kind": "pattern",
        "patterns": [
          [
            "l'habitude"
          ]
        ]
      },
      {
        "id": "change",
        "label": "You use arrêter de, se mettre à, continuer à or venir de",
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
    "model": "Mon loisir préféré, c'est la randonnée. Ça fait cinq ans que j'en fais avec mon équipe de Toulouse. J'ai l'habitude de partir le samedi matin, à la montagne. Avant, je jouais au foot, mais j'ai arrêté: j'avais mal au dos. L'année dernière, je me suis mise à peindre aussi: je peins les montagnes que je vois. Je ne m'ennuie jamais le week-end! Je viens de m'inscrire à une randonnée de trois jours dans les Pyrénées.",
    "checklist": [
      "I say how long I've been doing my hobby (ça fait… que, depuis) with the verb in the present.",
      "I describe my habits with j'ai l'habitude de + infinitive.",
      "I describe a change: j'ai arrêté de, je me suis mis(e) à, je continue à or je viens de."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.anecdote",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-b1-u03-l05",
    "title": "A funny anecdote",
    "instructions": "Tell a funny or surprising anecdote (real or made up): set the scene with the imparfait, tell the events with the passé composé, say what had already happened with the plus-que-parfait, and link the story with linking words. End by telling how it turned out.",
    "prompts": [
      "Qu'est-ce qui t'est arrivé?",
      "Qu'est-ce qui s'était passé avant?",
      "Qu'est-ce qui s'est passé finalement?"
    ],
    "requirements": [
      {
        "id": "pluperfect",
        "label": "You use the plus-que-parfait: avais / étais + participle (j'avais oublié, il était parti…)",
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
        "label": "You use a storytelling linking word (à ce moment-là, dès que, finalement, enfin, soudain…)",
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
        "label": "You use a storytelling expression (je me suis rendu compte, je me suis trompé, on a ri, j'avais honte, gêné…)",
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
    "model": "L'année dernière, je suis allée à Lyon pour un entretien. Il faisait froid et j'étais très fatiguée. Dès que je suis arrivée au bureau, je me suis rendu compte que j'avais oublié mon CV à l'hôtel. Quelle frayeur! Alors, j'ai tout dit à la dame de l'entretien. Heureusement, elle était très sympa et on a beaucoup ri. Finalement, l'entretien s'est très bien passé.",
    "checklist": [
      "The scene is in the imparfait (il faisait, j'étais) and the events in the passé composé (je suis arrivée, j'ai dit).",
      "I use the plus-que-parfait for something that had happened before (j'avais oublié).",
      "I link the story with linking words (dès que, alors, finalement)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.objectifs",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-b1-u04-l05",
    "title": "Your goals",
    "instructions": "Tell about your goals and your plans for the next few years: what you want to achieve, what you'll do to get there, and what you'll do when something happens. Use the futur simple and quand + future.",
    "prompts": [
      "Quels sont tes objectifs?",
      "Qu'est-ce que tu feras quand tu auras de l'argent?",
      "Où est-ce que tu seras dans cinq ans?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "You use the futur simple (j'aurai, je pourrai, je travaillerai…)",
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
        "label": "You say what you'll do when something happens with quand + future (quand j'aurai…, quand je finirai…)",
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
        "label": "You say when (dans deux ans, un jour…)",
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
    "model": "Cette année, j'ai trois objectifs. D'abord, je finirai mon stage en juin. Quand je finirai mon stage, je chercherai un emploi à Lyon. Ensuite, je vais économiser de l'argent, parce que mon but est de voyager au Québec. Quand j'aurai assez d'argent, j'irai à Montréal pour un mois. Et un jour, j'aurai aussi mon permis de conduire!",
    "checklist": [
      "I use the futur simple for my goals (je finirai, j'irai, j'aurai).",
      "After quand I use the futur, not the present (quand j'aurai, not quand j'ai).",
      "I say when with dans + time or un jour."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.libre-dix-ans",
    "kind": "free",
    "codes": [],
    "lesson": "fre-b1-u04-final",
    "block": 1,
    "title": "Free writing: your life in ten years",
    "instructions": "Imagine your life in ten years: where you'll live, what you'll do, who you'll be with and what will be different. Say what you'll do when certain things happen. There's no single right answer: compare your text with the model and go over the checklist.",
    "prompts": [
      "Où est-ce que tu seras dans dix ans?",
      "Qu'est-ce que tu feras quand tu auras plus de temps?",
      "Quel est ton plus grand but?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Tip: use the futur (j'aurai, j'habiterai, je pourrai…)",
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
        "label": "Tip: say what you'll do when something happens (quand j'aurai…)",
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
        "label": "Tip: say when (dans dix ans, un jour…)",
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
        "label": "Tip: about 80 words",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Dans dix ans, j'aurai trente-cinq ans. Je pense que j'habiterai à Montpellier, dans une maison avec un petit jardin, parce que la vie y est plus calme. Je travaillerai dans une grande entreprise et je pourrai parler français tous les jours. Quand j'aurai des enfants, je resterai plus souvent à la maison le soir, mais on fera des voyages à la mer tous les étés. Le dimanche, je ferai un grand déjeuner pour toute la famille. Je ne sais pas si je vais tout réussir, mais j'ai un but: un jour, j'aurai la vie que je veux.",
    "checklist": [
      "I use the futur to talk about my life (j'habiterai, je travaillerai, je ferai).",
      "After quand I use the futur: quand j'aurai des enfants.",
      "I say when with dans dix ans or un jour."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.candidature",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-b1-u05-l05",
    "title": "A formal email to apply for a job",
    "instructions": "Write a formal email to apply for a job (with real or made-up details). Start with Madame, Monsieur, say why you're writing (je vous écris pour…), what you studied and what experience you have, say what is important to you or what you hope for with il est important que, il faut que or je souhaite que + subjunctive, and end with Cordialement. Use vous, and don't include real contact details.",
    "prompts": [
      "Quel poste est-ce que vous voulez?",
      "Qu'est-ce que vous avez fait comme études?",
      "Qu'est-ce qui est important pour vous?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "You start with Madame, Monsieur (or Madame / Monsieur + last name)",
        "kind": "pattern",
        "patterns": [
          [
            "madame|monsieur"
          ]
        ]
      },
      {
        "id": "purpose",
        "label": "You say why you're writing (je vous écris pour…)",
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
        "label": "You use an expression of wanting or necessity + que (il faut que, il est important que, je souhaite que, je veux que…)",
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
        "label": "You end with Cordialement",
        "kind": "pattern",
        "patterns": [
          [
            "cordialement"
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
    "model": "Madame, Monsieur, je vous écris pour postuler au poste de vendeur dans votre magasin. J'ai fini mes études l'année dernière et j'ai une expérience de deux ans avec les clients. Je parle anglais et je peux travailler le week-end. Pour moi, il est important que le client soit content. J'aimerais avoir un entretien avec vous. Merci pour votre temps. Cordialement, Mehdi.",
    "checklist": [
      "I start with Madame, Monsieur, and end with Cordialement and my name.",
      "I use vous the whole time: votre magasin, je vous écris.",
      "After il faut que, il est important que or je souhaite que, the verb is in the subjunctive (soit, aies, parliez)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.conseils",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-b1-u06-l05",
    "title": "Tips for a visitor",
    "instructions": "A friend is going to visit your city or a place you know. Write them some tips: which places to visit (je te conseille de…, je te recommande…), what it's better to do (il vaut mieux que + subjunctive), what to do depending on the situation (si + present), and what is polite or rude there. You can make up the details.",
    "prompts": [
      "Quelle destination est-ce que tu recommandes?",
      "Qu'est-ce qu'il vaut mieux faire?",
      "Qu'est-ce qui est poli ou impoli dans ton pays?"
    ],
    "requirements": [
      {
        "id": "conseil",
        "label": "You give advice or recommendations with je te conseille de… or je te recommande…",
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
        "label": "You use il vaut mieux (que)…",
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
        "label": "You give advice for a situation with si + present (si tu vas…, si tu as…)",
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
    "model": "Si tu vas en Provence, je te conseille de visiter Avignon et son pont. Je te recommande aussi le marché d'Aix le samedi: goûte le fromage! Pour l'hébergement, il vaut mieux que tu réserves avant l'été. Si tu as le temps, visite un village dans la montagne. N'oublie pas de saluer le vendeur dans les magasins: c'est très poli.",
    "checklist": [
      "I use je te conseille de + infinitive (not «je te conseille que»).",
      "After il vaut mieux que, the verb is in the subjunctive (que tu réserves, que tu ailles).",
      "After si I use the present, never the future (si tu vas…, si tu as…)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.conseils-stress",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-b1-u07-l05",
    "title": "Advice for a stressed-out friend",
    "instructions": "A friend tells you they're exhausted and stressed. Write them a message: react to what they told you, say what worries you, and give advice with the conditional.",
    "prompts": [
      "Je suis épuisé et j'ai beaucoup de stress. Qu'est-ce que je fais?"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "You give advice with the conditional (à ta place…, tu ferais mieux de…, ce serait mieux de…, tu devrais…)",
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
        "label": "You react with j'ai peur que or je suis content(e) que + subjonctif",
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
        "label": "You name a healthy habit (l'exercice, dormir, méditer, le régime, prendre soin de toi…)",
        "kind": "pattern",
        "patterns": [
          [
            "l'exercice|dormir|dormirais|méditer|médites|régime|soin|sport|marcher|nager|sain|saine"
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
    "model": "Salut, Hugo! Je suis désolé que tu sois épuisé. J'ai peur que tu travailles trop et que tu ne dormes pas assez. À ta place, je parlerais avec ton patron. Ce serait mieux de marcher un peu le matin, avant le travail. Et le soir, tu ferais mieux de ne pas prendre ton portable au lit. Pourquoi tu ne médites pas? Plus on est calme, mieux on dort. Prends soin de toi! Bises, Léa.",
    "checklist": [
      "After à ta place I use a verb in the conditional (je parlerais, je dormirais).",
      "After tu ferais mieux de and ce serait mieux de I use an infinitive (marcher, rester).",
      "After j'ai peur que / je suis content que, the other person's verb goes in the subjonctif (sois, dormes, ailles)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.recommander-appli",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-b1-u08-l05",
    "title": "Recommend an app",
    "instructions": "Write a friend a short review of an app you use (real or made-up): what it's for, what you like most about it, what's not so good, and who you'd recommend it to. Use relative pronouns (qui, que, où, dont, ce que…).",
    "prompts": [
      "Quelle appli tu utilises tous les jours?",
      "Qu'est-ce que tu aimes le plus?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "You use a relative clause (l'appli que…, qui…, où…, dont…, ce que…, celui qui…)",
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
        "label": "You use a tech word (enregistrer, partager, publier, l'appel vidéo, le fichier, le lien…)",
        "kind": "pattern",
        "patterns": [
          [
            "enregistrer|partager|publier|supprimer|recharger|appel|appels|fichier|fichiers|lien|liens|utilisateurs|batterie|réseaux|commentaires|chargeur"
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
    "model": "Je te recommande Lingo, une appli que j'utilise tous les jours. C'est l'appli dont je t'ai parlé: on fait des appels vidéo avec des utilisateurs qui habitent au Québec ou en Belgique. Ce que j'aime le plus, c'est qu'on peut enregistrer les mots et les écouter dans le métro. L'inconvénient, c'est la batterie: il faut recharger le portable tous les soirs. L'appli est gratuite, mais il faut la mettre à jour tous les mois. Tu devrais la télécharger aujourd'hui!",
    "checklist": [
      "I use qui before a verb and que before a subject (une appli qui marche, l'appli que j'utilise).",
      "I use dont with parler de (l'appli dont je t'ai parlé) and où for place and time (le jour où).",
      "I use ce que / ce qui to say “what”."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.libre-technologie",
    "kind": "free",
    "codes": [],
    "lesson": "fre-b1-u08-final",
    "block": 1,
    "title": "Free writing: technology in your life",
    "instructions": "Write about the place technology has in your life: which devices and apps you use, how you keep in touch with your family and friends, what you post or share on social media, and what worries you. There's no single right answer: compare your text with the model and go over the checklist.",
    "prompts": [
      "Quelles applis tu utilises tous les jours?",
      "Comment tu parles avec ta famille et tes amis?",
      "Qu'est-ce qui t'inquiète sur les réseaux sociaux?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Tip: describe with qui, que, où, dont or ce que (l'appli que j'utilise…, ce que j'aime…)",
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
        "label": "Tip: give your opinion or say what worries you (à mon avis…, ça m'inquiète, j'ai peur que…)",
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
        "label": "Tip: about 90 words",
        "kind": "min_words",
        "min": 90,
        "optional": true
      }
    ],
    "model": "J'utilise mon portable toute la journée. Ce que j'utilise le plus, ce sont les réseaux sociaux et une appli où je parle avec ma famille. Tous les dimanches, je fais un appel vidéo avec mes grands-parents, qui habitent à Lyon. J'utilise aussi l'ordinateur pour le travail: tous mes fichiers sont en ligne et je partage les liens avec mes collègues. J'aime publier les photos de mes voyages, mais pas toutes. Ce qui m'inquiète, c'est le temps: à mon avis, je passe trop de temps sur mon portable, et plus je l'utilise, moins je dors. Donc le soir, je recharge mon portable dans la cuisine, loin de mon lit.",
    "checklist": [
      "I use qui, que, où and ce que to connect my ideas.",
      "I use plus…, moins… or de plus en plus to talk about my habits.",
      "I give my opinion or say what worries me (à mon avis…, ce qui m'inquiète, c'est…)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.quartier-environnement",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-b1-u09-l05",
    "title": "Your neighborhood and the environment",
    "instructions": "Write about your neighborhood (real or made-up) and the environment: what problems there are, what's being done to solve them (on recycle, on trie…), something that was done (a été créé / nettoyé par…) and what you think. Include something you don't think or that you doubt (je ne pense pas que / je doute que + subjunctive).",
    "prompts": [
      "Qu'est-ce qu'on fait dans ton quartier pour protéger l'environnement?",
      "Tu penses que c'est assez?"
    ],
    "glossary": [
      {
        "term": "agir",
        "meaning": "to act"
      }
    ],
    "requirements": [
      {
        "id": "on",
        "label": "You say what's done with on + verb (on recycle, on trie, on utilise…)",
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
        "label": "You use the passive voice (a été créé, ont été plantés, est recyclé…)",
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
        "label": "You say what you don't think or what you doubt (je ne pense pas que… / je doute que…)",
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
        "label": "You use a subjunctive afterward (soit, fasse, recycle, protège…)",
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
        "label": "You use environment words (les déchets, le recyclage, la pollution, le plastique…)",
        "kind": "pattern",
        "patterns": [
          [
            "déchets|recyclage|pollution|plastique|énergie|forêt|nature|recycler|environnement|polluer|gaspiller"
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
    "model": "J'habite dans un quartier de Lille. Le plus grand problème, ce sont les déchets: il y en a beaucoup dans les rues. Chez moi, on trie les déchets et le samedi, on recycle le papier et le plastique. L'année dernière, la forêt près du quartier a été nettoyée par des bénévoles. Je pense que c'est une bonne idée. Pourtant, je ne pense pas que ce soit assez, parce qu'on utilise encore trop de plastique. Je doute que la mairie fasse quelque chose bientôt, donc il faut agir ensemble.",
    "checklist": [
      "I use on + verb in the third person singular: on recycle, on trie (even if several things are recycled).",
      "In the passive, the participle agrees: le marché a été créé, la forêt a été nettoyée.",
      "After je pense que I use the indicative (c'est); after je ne pense pas que / je doute que, the subjunctive (soit, fasse)."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.ce-qu-on-t-a-dit",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-b1-u10-l05",
    "title": "What they told you",
    "instructions": "Tell about a recent conversation or news story (real or made-up): what someone told or explained to you, what they asked you and what they asked you to do. Use reported speech with the verb one step back in time (était, avait, serait…).",
    "prompts": [
      "Qu'est-ce qu'on t'a raconté cette semaine?",
      "Qu'est-ce qu'on t'a demandé?"
    ],
    "requirements": [
      {
        "id": "reported",
        "label": "You report what someone said (il a dit que, elle a expliqué que, il a raconté que…)",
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
        "label": "You move the verb back in time (était, avait, allait, serait…)",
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
        "label": "You report a question (il m'a demandé si… / où…)",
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
        "label": "You report a request (il m'a demandé de + infinitive)",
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
    "model": "Hier, j'ai parlé avec ma voisine, Léa. Elle m'a raconté qu'il y avait eu un incendie dans une boulangerie du quartier. Elle m'a expliqué que le boulanger était déjà sorti, donc personne n'était blessé. Selon elle, les pompiers sont arrivés très vite. Elle m'a demandé si j'avais lu l'article dans le journal. Ensuite, elle m'a demandé de l'aider avec ses courses samedi. Je lui ai dit que j'étais libre.",
    "checklist": [
      "After il a dit que / il a expliqué que, I move the verb back: est → était, sera → serait, a vu → avait vu.",
      "I report questions with si (s'il before il) or with où, quand…, without est-ce que.",
      "I report requests with demander de + infinitive (elle m'a demandé de l'aider), not with que."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.opinion",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-b1-u11-l05",
    "title": "Your opinion",
    "instructions": "Give your opinion on a topic (remote work, living in the city or the countryside, phones at the table…). Give an argument for each side with d'un côté / de l'autre côté, take a position, and say what you would do if things were different (si j'avais…, si je pouvais…).",
    "prompts": [
      "Le télétravail: tu es pour ou contre?",
      "Qu'est-ce que tu ferais si tu pouvais?"
    ],
    "requirements": [
      {
        "id": "one-hand",
        "label": "You give a first argument with d'un côté",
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
        "label": "You give a second argument with de l'autre côté or en revanche",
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
        "label": "You imagine an unreal situation with si + imparfait (si j'avais, si je pouvais, si j'étais…)",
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
        "label": "You say what you would do with the conditional (j'irais, je ferais, je serais, je travaillerais…)",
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
    "model": "À mon avis, le télétravail est une bonne solution. D'un côté, on ne prend pas le bus et on a plus de temps pour sa famille. De l'autre côté, on ne parle pas avec ses collègues et on est seul à la maison. Ma sœur, en revanche, préfère le bureau. Je ne suis pas contre le bureau, mais si je pouvais, je travaillerais trois jours à la maison. Si j'avais plus de temps, je ferais du sport tous les matins.",
    "checklist": [
      "I open the first argument with d'un côté and the second with de l'autre côté.",
      "After si I use the imparfait (si j'avais, si je pouvais), never the conditional.",
      "I say what I would do with the conditional: j'irais, je ferais, je travaillerais."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.reclamation",
    "kind": "guided",
    "codes": [],
    "lesson": "fre-b1-u12-l05",
    "title": "A formal complaint",
    "instructions": "Write a formal complaint to a store or a hotel. Start with Madame, Monsieur, explain the problem and its cause, link your ideas with puisque, c'est pourquoi, malgré, même si or bien que, ask for a solution with the polite conditional, and end with a formal closing.",
    "prompts": [
      "Quel est le problème?",
      "Qu'est-ce que vous voulez?"
    ],
    "requirements": [
      {
        "id": "opening",
        "label": "You start with Madame, Monsieur",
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
        "label": "You explain the complaint with me plaindre or une réclamation",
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
        "label": "You link ideas with puisque, c'est pourquoi, malgré, même si or bien que",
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
        "label": "You ask politely for a solution (je souhaiterais, je voudrais, j'aimerais)",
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
        "label": "You end with a formal closing (Cordialement or mes salutations distinguées)",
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
    "model": "Madame, Monsieur, je vous écris pour me plaindre d'un ordinateur acheté dans votre magasin le 3 mars. Bien qu'il soit nouveau, l'écran est déjà en panne. J'ai appelé le service client trois fois, mais personne n'a résolu le problème. Puisque l'ordinateur est encore sous garantie, je souhaiterais être remboursé. Malgré ce problème, j'aime beaucoup votre magasin. Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.",
    "checklist": [
      "I use vous throughout the text (je vous écris, votre magasin).",
      "I start with Madame, Monsieur, and end with Cordialement or the salutations distinguées formula.",
      "I use même si with the indicative, bien que with the subjunctive (soit, aie) and malgré with a noun."
    ]
  },
  {
    "language": "fr",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "fre.b1.wt.libre-probleme",
    "kind": "free",
    "codes": [],
    "lesson": "fre-b1-u12-final",
    "block": 1,
    "title": "Free writing: a problem you solved",
    "instructions": "Write about a problem you had (with a purchase, a trip, a neighbor, at work…): what happened, why, what you did and how it was solved in the end. There's no single right answer: compare your text with the model and go over the checklist.",
    "prompts": [
      "Qu'est-ce qui s'est passé?",
      "Comment est-ce que tu as résolu le problème?"
    ],
    "requirements": [
      {
        "id": "connectors",
        "label": "Hint: link your ideas (puisque, c'est pourquoi, malgré, même si, bien que)",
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
        "label": "Hint: guess a cause (peut-être, sans doute)",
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
        "label": "Tip: about 80 words",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "L'année dernière, j'ai eu un problème avec un vol pour Montréal. Je suis arrivé à l'aéroport très tôt, mais le vol n'est pas parti. C'était peut-être la tempête, mais personne ne nous a rien dit. Bien que je sois resté cinq heures à l'aéroport, il n'y avait pas d'autre vol. C'est pourquoi j'ai appelé le service client pour me plaindre. Puisque j'avais mon billet, on m'a remboursé en une semaine. Malgré la frayeur, finalement, tout s'est bien passé. À mon avis, il est important de se plaindre avec respect.",
    "checklist": [
      "I tell the events in the passé composé and describe the situation in the imparfait.",
      "I explain causes and consequences with puisque and c'est pourquoi.",
      "I end by saying how the problem was solved and what I learned."
    ]
  }
];
