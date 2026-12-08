// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const ES_FROM_FR_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esf.a1.wt.presentacion",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a1-u02-l05",
    "title": "Présente-toi",
    "instructions": "Présente-toi en espagnol (infos vraies ou inventées) : salue, dis ton prénom, ta nationalité, où tu habites et quelle langue tu parles.",
    "prompts": [
      "¿Cómo te llamas?",
      "¿De dónde eres?"
    ],
    "glossary": [
      {
        "term": "Chicago",
        "meaning": "Chicago"
      },
      {
        "term": "Ciudad de México",
        "meaning": "Mexico"
      }
    ],
    "requirements": [
      {
        "id": "name",
        "label": "Tu dis ton prénom (me llamo…)",
        "kind": "pattern",
        "patterns": [
          [
            "me",
            "llamo"
          ]
        ]
      },
      {
        "id": "origin",
        "label": "Tu dis d’où tu viens ou où tu habites (soy de… / vivo en…)",
        "kind": "pattern",
        "patterns": [
          [
            "soy",
            "de"
          ],
          [
            "vivo",
            "en"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola! Me llamo Emma. Soy estadounidense, de Chicago. Vivo en Ciudad de México y soy estudiante. Hablo inglés y también un poco de español.",
    "checklist": [
      "Je commence par une salutation.",
      "J’utilise soy pour ma nationalité et vivo en pour ma ville.",
      "Les nationalités changent au féminin : italiano → italiana."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esf.a1.wt.familia",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a1-u04-l05",
    "title": "Ta famille",
    "instructions": "Présente ta famille : qui ils sont, comment ils s’appellent et quel âge ils ont. Utilise mi et mis.",
    "prompts": [
      "¿Cómo se llama tu mamá?",
      "¿Tienes hermanos?"
    ],
    "requirements": [
      {
        "id": "possessive",
        "label": "Tu utilises mi ou mis (mi papá, mis hermanos…)",
        "kind": "pattern",
        "patterns": [
          [
            "mi|mis",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "name",
        "label": "Tu dis comment quelqu’un s’appelle (se llama…)",
        "kind": "pattern",
        "patterns": [
          [
            "se",
            "llama|llaman"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi papá se llama Juan y mi mamá se llama Ana. Tengo un hermano y una hermana. Mi hermana se llama Sofía y tiene doce años. También tengo un perro.",
    "checklist": [
      "J’utilise mi pour une personne et mis pour plusieurs.",
      "Pour l’âge, j’utilise tener : tiene doce años."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esf.a1.wt.casa",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a1-u06-l05",
    "title": "Ton logement",
    "instructions": "Décris ta maison ou ton appartement : quelles pièces il y a, ce qu’il y a dedans et où sont les choses.",
    "prompts": [
      "¿Qué hay en tu dormitorio?",
      "¿Dónde está la cama?"
    ],
    "requirements": [
      {
        "id": "there-is",
        "label": "Tu dis ce qu’il y a avec hay (ou no hay)",
        "kind": "pattern",
        "patterns": [
          [
            "hay"
          ]
        ]
      },
      {
        "id": "location",
        "label": "Tu dis où se trouve une chose avec está (está al lado de…)",
        "kind": "pattern",
        "patterns": [
          [
            "está|están",
            "en|arriba|debajo|al|enfrente|detrás"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Vivo en un apartamento. Hay una sala, una cocina y dos dormitorios. En mi dormitorio hay una cama y una mesa. La mesa está al lado de la ventana.",
    "checklist": [
      "J’utilise hay pour dire ce qu’il y a (hay una cama).",
      "J’utilise está pour dire où se trouve une chose (la mesa está…)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esf.a1.wt.dia",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a1-u08-l05",
    "title": "Ta journée",
    "instructions": "Décris une journée normale : ce que tu fais le matin, l’après-midi et le soir. Mets les actions dans l’ordre avec primero et después.",
    "prompts": [
      "¿Qué haces por la mañana?",
      "¿Y por la noche?"
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "Tu utilises un verbe avec me (me levanto, me acuesto)",
        "kind": "pattern",
        "patterns": [
          [
            "me",
            "levanto|acuesto|ducho"
          ]
        ]
      },
      {
        "id": "order",
        "label": "Tu mets les choses dans l’ordre avec primero ou después",
        "kind": "pattern",
        "patterns": [
          [
            "primero|después"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Todos los días me levanto por la mañana. Primero tomo un café con leche. Después trabajo. Por la noche miro la tele y me acuesto.",
    "checklist": [
      "J’utilise yo + des verbes au présent (trabajo, miro).",
      "J’organise ma journée avec primero, después, por la mañana et por la noche."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esf.a1.wt.gustos",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a1-u11-l05",
    "title": "Ton temps libre",
    "instructions": "Dis ce que tu aimes et ce que tu n’aimes pas faire pendant ton temps libre. N’oublie pas : me gusta el fútbol (avec l’article), me gustan los libros (pluriel).",
    "prompts": [
      "¿Te gusta el fútbol?",
      "¿Qué haces en tu tiempo libre?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Tu dis ce que tu aimes (me gusta, me encanta, prefiero…)",
        "kind": "pattern",
        "patterns": [
          [
            "me",
            "gusta|gustan|encanta|encantan"
          ],
          [
            "prefiero"
          ],
          [
            "odio"
          ]
        ]
      },
      {
        "id": "activity",
        "label": "Tu cites une activité (jugar al fútbol, leer, bailar, viajar…)",
        "kind": "pattern",
        "patterns": [
          [
            "jugar|juego|leer|bailar|viajar|cocinar|salir"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Me gusta mucho el fútbol. Los sábados juego con mis amigos. También me encanta la música. No me gusta para nada cocinar.",
    "checklist": [
      "J’utilise me gusta avec une seule chose ou un verbe, et me gustan avec des choses au pluriel.",
      "Je garde l’article : me gusta el fútbol."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esf.a1.wt.compras",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a1-u12-l05",
    "title": "Dans un magasin",
    "instructions": "Écris ce que tu dis à un vendeur : dis ce que tu cherches, demande le prix et réagis.",
    "prompts": [
      "¿Qué busca?",
      "¿Cuánto cuesta?"
    ],
    "requirements": [
      {
        "id": "looking",
        "label": "Tu dis ce que tu cherches (busco…)",
        "kind": "pattern",
        "patterns": [
          [
            "busco"
          ]
        ]
      },
      {
        "id": "question",
        "label": "Tu poses une question (¿cuánto cuesta?, ¿cuál…?, ¿por qué…?)",
        "kind": "pattern",
        "patterns": [
          [
            "cuánto|cuál|qué|por|cómo|quién"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buenas tardes, señora. Busco una mochila azul. ¿Cuánto cuesta? ¡Es muy cara! ¿Hay una mochila barata?",
    "checklist": [
      "Je salue poliment le vendeur.",
      "J’ouvre et je ferme mes questions : ¿cuánto cuesta?"
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esf.a1.wt.trabajo",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a1-u13-l05",
    "title": "Ton travail",
    "instructions": "Dis ce que tu fais (métier ou études), où, et à quelle heure tu commences et tu finis. Ajoute une personne de ta famille.",
    "prompts": [
      "¿A qué te dedicas?"
    ],
    "requirements": [
      {
        "id": "job",
        "label": "Tu dis un métier sans article (soy profesor, es médica…)",
        "kind": "pattern",
        "patterns": [
          [
            "soy|es|somos|son",
            "médico|médica|enfermero|enfermera|mesero|mesera|mozo|moza|camarero|camarera|vendedor|vendedora|profesor|profesora|ingeniero|ingeniera|abogado|abogada|estudiante|estudiantes|médicos|profesores"
          ]
        ]
      },
      {
        "id": "place",
        "label": "Tu dis où tu travailles ou étudies (trabajo en… / estudio en…)",
        "kind": "pattern",
        "patterns": [
          [
            "trabajo|estudio|trabaja|estudia",
            "en"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Soy profesora y trabajo en una escuela. Empiezo a las ocho y termino a las dos. Mi hermano es médico. Él trabaja en un hospital.",
    "checklist": [
      "Je dis mon métier sans un ni una : soy profesora.",
      "J’utilise la forme féminine quand il le faut : médica, ingeniera."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esf.a1.wt.persona",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a1-u14-l05",
    "title": "Décris quelqu’un",
    "instructions": "Décris un ami ou une personne de ta famille : son apparence et son caractère. Dis comment il ou elle va aujourd’hui avec estar.",
    "prompts": [
      "¿Cómo es?"
    ],
    "requirements": [
      {
        "id": "ser",
        "label": "Tu décris avec es + adjectif (es alto, es simpática…)",
        "kind": "pattern",
        "patterns": [
          [
            "es",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "hair-eyes",
        "label": "Tu parles des cheveux ou des yeux (tiene el pelo… / los ojos…)",
        "kind": "pattern",
        "patterns": [
          [
            "el",
            "pelo"
          ],
          [
            "los",
            "ojos"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi amigo Diego es alto y flaco. Tiene el pelo corto y los ojos verdes. Es muy simpático y divertido. Hoy está cansado.",
    "checklist": [
      "J’utilise ser pour le caractère et estar pour l’état du moment.",
      "Les adjectifs s’accordent : alto, alta, altos."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esf.a1.wt.planes",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a1-u17-l05",
    "title": "Tes projets",
    "instructions": "Écris sur tes projets pour le week-end ou les vacances : où tu vas, avec qui et comment tu vas voyager.",
    "prompts": [
      "¿Qué vas a hacer este fin de semana?",
      "¿Vas a tomar el tren?"
    ],
    "glossary": [
      {
        "term": "Guadalajara",
        "meaning": "Guadalajara"
      }
    ],
    "requirements": [
      {
        "id": "ir-a",
        "label": "Tu utilises ir a + infinitif (voy a viajar, vamos a tomar…)",
        "kind": "pattern",
        "patterns": [
          [
            "voy|vas|va|vamos|van",
            "a",
            "viajar|visitar|tomar|quedarme|salir|bailar|cocinar|leer|jugar|comer|ir|hacer|trabajar"
          ]
        ]
      },
      {
        "id": "transport",
        "label": "Tu mentionnes un moyen de transport (en tren, en autobús, a pie…)",
        "kind": "pattern",
        "patterns": [
          [
            "tren|autobús|carro|auto|coche|metro|avión|bicicleta|pie|colectivo|camión|subte"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Este fin de semana voy a visitar Guadalajara con mi familia. Vamos a tomar el tren. La semana que viene voy a viajar a la playa en autobús.",
    "checklist": [
      "J’utilise ir (voy, vamos) + a + infinitif pour les projets.",
      "J’utilise en avec les véhicules (en tren, en autobús), mais a pie."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esf.a1.wt.libre-yo",
    "kind": "free",
    "codes": [],
    "lesson": "esf-a1-u17-final",
    "block": 1,
    "title": "Écriture libre : moi",
    "instructions": "Écris librement sur toi : qui tu es, ta famille, ta journée, ce que tu aimes et tes projets. Il n’y a pas de bonne réponse : compare ton texte avec le modèle et passe la liste de vérification en revue.",
    "prompts": [
      "¿Cómo te llamas?",
      "¿Qué te gusta?",
      "¿Qué vas a hacer este fin de semana?"
    ],
    "glossary": [
      {
        "term": "Londres",
        "meaning": "Londres"
      },
      {
        "term": "Bogotá",
        "meaning": "Bogotá"
      },
      {
        "term": "Cartagena",
        "meaning": "Cartagena"
      }
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Conseil : dis quelque chose que tu aimes (me gusta…, me encanta…)",
        "kind": "pattern",
        "patterns": [
          [
            "me",
            "gusta|gustan|encanta"
          ]
        ],
        "optional": true
      },
      {
        "id": "plans",
        "label": "Conseil : dis ce que tu vas faire (voy a + infinitif)",
        "kind": "pattern",
        "patterns": [
          [
            "voy|vamos",
            "a",
            "viajar|visitar|tomar|quedarme|salir|bailar|cocinar|leer|jugar|comer|ir|hacer|trabajar"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Conseil : environ 40 mots",
        "kind": "min_words",
        "min": 40,
        "optional": true
      }
    ],
    "model": "¡Hola! Me llamo Ana y soy inglesa, de Londres. Ahora vivo en Bogotá. Soy estudiante y por la tarde trabajo en un negocio. Tengo dos hermanas. Me gusta mucho la música y me encanta bailar. Este fin de semana voy a visitar Cartagena con mis amigos. ¡Vamos a tomar el autobús!",
    "checklist": [
      "Je me présente et je parle de ma famille.",
      "Je parle de ce que j’aime avec me gusta / me encanta.",
      "Je parle d’un projet avec voy a + infinitif."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.finde",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a2-u01-l05",
    "title": "Ton week-end",
    "instructions": "Écris sur le week-end dernier : ce que tu as fait chaque jour et avec qui. Utilise le passé simple espagnol (comí, hice, fui…).",
    "prompts": [
      "¿Qué hiciste el sábado?",
      "¿Y el domingo?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Tu utilises le passé simple espagnol (comí, hice, fui, vi…)",
        "kind": "pattern",
        "patterns": [
          [
            "comí|comió|hablé|habló|miré|miró|terminé|terminó|dormí|durmió|hice|hizo|vi|vio|tomé|tomó|leí|leyó|fui|fue|estuve|estuvo|tuve|tuvo|vine|vino|salí|salió|llegué|llegó|volví|volvió|quedé|quedó|ordené|limpié"
          ]
        ]
      },
      {
        "id": "time",
        "label": "Tu dis quand (ayer, el sábado, anoche, el fin de semana pasado…)",
        "kind": "pattern",
        "patterns": [
          [
            "ayer|anoche|sábado|domingo|viernes|pasado"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "El sábado por la mañana hice las compras y limpié la casa. Por la noche fui al cine con Martín y vi una película muy divertida. El domingo dormí mucho y comí con mi familia. Todavía no terminé mi libro.",
    "checklist": [
      "J’utilise le passé simple espagnol : hice, fui, vi, comí.",
      "En Amérique latine, ya / todavía no vont en général avec le passé simple espagnol : todavía no terminé (en Espagne, tu entendras aussi todavía no he terminado)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.viaje",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a2-u02-l05",
    "title": "Un voyage",
    "instructions": "Écris sur un voyage que tu as fait : où tu es allé, quand tu es parti et arrivé, combien de temps tu es resté et quand tu es revenu.",
    "prompts": [
      "¿Adónde fuiste?",
      "¿Cuánto tiempo te quedaste?"
    ],
    "glossary": [
      {
        "term": "Cusco",
        "meaning": "Cusco"
      },
      {
        "term": "Lima",
        "meaning": "Lima"
      }
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Tu utilises le passé simple espagnol (fui, llegué, me quedé, volví…)",
        "kind": "pattern",
        "patterns": [
          [
            "comí|comió|hablé|habló|miré|miró|terminé|terminó|dormí|durmió|hice|hizo|vi|vio|tomé|tomó|leí|leyó|fui|fue|estuve|estuvo|tuve|tuvo|vine|vino|salí|salió|llegué|llegó|volví|volvió|quedé|quedó|ordené|limpié"
          ]
        ]
      },
      {
        "id": "ago",
        "label": "Tu dis quand c’était (hace dos años, el año pasado, en julio…)",
        "kind": "pattern",
        "patterns": [
          [
            "hace",
            "<WORD>"
          ],
          [
            "pasado"
          ],
          [
            "en",
            "enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Hace dos años fui a Cusco con mi hermana. Salimos de Lima en avión y llegué al hotel por la noche. Me quedé una semana. Volví en autobús y llegué muy cansado.",
    "checklist": [
      "Je raconte les événements au passé simple espagnol.",
      "J’utilise hace + durée pour dire il y a combien de temps : hace dos años."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.reserva",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a2-u03-l05",
    "title": "Réserver une chambre d’hôtel",
    "instructions": "Écris à un hôtel pour réserver une chambre : pour combien de nuits, quel type de chambre et une question polie. Utilise usted.",
    "prompts": [
      "¿Para cuántas noches?"
    ],
    "requirements": [
      {
        "id": "polite",
        "label": "Tu demandes poliment (me gustaría, quisiera, ¿podría…?)",
        "kind": "pattern",
        "patterns": [
          [
            "gustaría|quisiera|podría"
          ]
        ]
      },
      {
        "id": "book",
        "label": "Tu dis ce que tu veux réserver (reservar una habitación…)",
        "kind": "pattern",
        "patterns": [
          [
            "reservar"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buenas tardes. Me gustaría reservar una habitación doble para tres noches. ¿El desayuno está incluido? ¿Hay una habitación en el piso cinco? Muchas gracias.",
    "checklist": [
      "J’utilise les formes de usted : ¿podría…?",
      "J’utilise me gustaría ou quisiera pour demander poliment."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.infancia",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a2-u04-l05",
    "title": "Quand tu étais petit",
    "instructions": "Décris ta vie quand tu étais enfant : où tu vivais, comment était l’endroit et ce que tu faisais d’habitude. Utilise l’imparfait.",
    "prompts": [
      "¿Dónde vivías de chico?",
      "¿Qué hacías generalmente?"
    ],
    "requirements": [
      {
        "id": "imperfect",
        "label": "Tu utilises l’imparfait (era, tenía, vivía, jugaba, había…)",
        "kind": "pattern",
        "patterns": [
          [
            "era|tenía|vivía|jugaba|había|iba|veía|eran|teníamos|vivíamos|jugábamos"
          ]
        ]
      },
      {
        "id": "habit",
        "label": "Tu marques les habitudes (de chico, cuando era chico, generalmente, cada…)",
        "kind": "pattern",
        "patterns": [
          [
            "generalmente|cada|antes|siempre"
          ],
          [
            "de",
            "chico|chica|niño|niña|pequeño|pequeña"
          ],
          [
            "cuando",
            "era"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Cuando era chica, vivía en un pueblo en el campo. Había una escuela primaria muy chica. Generalmente jugaba con mis amigos en la calle. Cada verano íbamos a la playa con mis abuelos.",
    "checklist": [
      "Je décris le passé et mes habitudes avec l’imparfait.",
      "J’utilise cuando era chico / de chica, generalmente et cada."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.hecho",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a2-u05-l05",
    "title": "Qu’est-ce qui s’est passé ?",
    "instructions": "Raconte quelque chose qui t’est arrivé : décris le décor à l’imparfait et les événements au passé simple espagnol. Utilise un connecteur comme de repente.",
    "prompts": [
      "¿Qué pasó?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Tu décris le décor à l’imparfait (llovía, estaba…)",
        "kind": "pattern",
        "patterns": [
          [
            "llovía|estaba|había|era|tenía"
          ]
        ]
      },
      {
        "id": "event",
        "label": "Tu racontes l’événement au passé simple espagnol (alguien me robó…, perdí…)",
        "kind": "pattern",
        "patterns": [
          [
            "comí|comió|hablé|habló|miré|miró|terminé|terminó|dormí|durmió|hice|hizo|vi|vio|tomé|tomó|leí|leyó|fui|fue|estuve|estuvo|tuve|tuvo|vine|vino|salí|salió|llegué|llegó|volví|volvió|quedé|quedó|ordené|limpié|robó|perdí|perdió|llamé"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "Tu utilises un connecteur (de repente, mientras, entonces, por suerte…)",
        "kind": "pattern",
        "patterns": [
          [
            "mientras|entonces|lamentablemente"
          ],
          [
            "de",
            "repente"
          ],
          [
            "por",
            "suerte"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ayer por la noche volvía a casa en autobús. Llovía mucho. De repente, alguien me robó la billetera. Tuve mucho miedo. Entonces llamé a la policía. Por suerte, la policía llegó a tiempo.",
    "checklist": [
      "Le décor est à l’imparfait et les événements au passé simple espagnol.",
      "Je relie l’histoire avec de repente, entonces et por suerte."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.invitacion",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a2-u06-l05",
    "title": "Une invitation",
    "instructions": "Écris à un ami pour l’inviter à une fête : quand elle a lieu, ce qu’il y aura et où vous vous retrouverez.",
    "prompts": [
      "¿Quieres venir el sábado?"
    ],
    "requirements": [
      {
        "id": "invite",
        "label": "Tu invites (¿quieres venir…?, te invito a…)",
        "kind": "pattern",
        "patterns": [
          [
            "quieres",
            "venir"
          ],
          [
            "invito"
          ],
          [
            "invitar"
          ]
        ]
      },
      {
        "id": "future",
        "label": "Tu parles du plan (habrá, será, voy a…, vamos a…)",
        "kind": "pattern",
        "patterns": [
          [
            "habrá|será|haré|iré|vendré"
          ],
          [
            "voy|vamos|va",
            "a",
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola, Lucía! El sábado que viene hago una fiesta en mi casa. ¿Quieres venir? Habrá música y mucha comida. Nos encontramos en la estación a las nueve. ¡Será muy divertido!",
    "checklist": [
      "J’invite un ami avec tú : ¿quieres venir…?",
      "Je dis ce qu’il y aura avec habrá et ir a + infinitif."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.pasantia",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a2-u07-l05",
    "title": "Demander un stage",
    "instructions": "Écris à une entreprise pour demander un stage : présente-toi, dis ce que tu étudies et depuis combien de temps, et ce que tu sais faire. Utilise usted.",
    "prompts": [
      "¿Hace cuánto que estudia?"
    ],
    "requirements": [
      {
        "id": "modal",
        "label": "Tu utilises tener que, poder ou hay que (tengo que, puedo…)",
        "kind": "pattern",
        "patterns": [
          [
            "tengo",
            "que"
          ],
          [
            "puedo|podría"
          ],
          [
            "hay",
            "que"
          ]
        ]
      },
      {
        "id": "since",
        "label": "Tu dis depuis combien de temps ou depuis quand (desde hace…, desde…, durante…)",
        "kind": "pattern",
        "patterns": [
          [
            "desde|durante"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buenos días, señora. Me llamo Martín y estudio en la universidad desde hace tres años. Me gustaría hacer una pasantía en su empresa. Puedo trabajar por la tarde. Muchas gracias.",
    "checklist": [
      "J’utilise usted avec une entreprise : su empresa, le mando.",
      "J’utilise desde hace + durée pour quelque chose qui dure encore."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.salud",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a2-u08-l05",
    "title": "Tu es malade",
    "instructions": "Écris à un collègue pour dire que tu ne peux pas venir travailler : où tu as mal, comment tu te sens et ce que tu vas faire.",
    "prompts": [
      "¿Cómo te sientes?"
    ],
    "requirements": [
      {
        "id": "pain",
        "label": "Tu dis où tu as mal (me duele la cabeza, me duelen…)",
        "kind": "pattern",
        "patterns": [
          [
            "me",
            "duele|duelen"
          ]
        ]
      },
      {
        "id": "feel",
        "label": "Tu dis comment tu te sens (me siento…, estoy enfermo…)",
        "kind": "pattern",
        "patterns": [
          [
            "me",
            "siento"
          ],
          [
            "estoy",
            "enfermo|enferma|cansado|cansada"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Hola, Diego. Hoy no puedo ir a la oficina. Me duele mucho la cabeza y tengo fiebre. Me siento muy mal. Voy a tomar un remedio y voy a descansar.",
    "checklist": [
      "J’utilise me duele + singulier et me duelen + pluriel, avec el / la (pas mi).",
      "Les adjectifs s’accordent : enfermo, enferma."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.comparar",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a2-u09-l05",
    "title": "Compare avant d’acheter",
    "instructions": "Écris sur un achat de vêtements : compare deux articles (prix, qualité), dis lequel tu choisis et comment tu paies.",
    "prompts": [
      "¿Cuál es más barata?"
    ],
    "requirements": [
      {
        "id": "compare",
        "label": "Tu compares (más… que, menos… que, mejor, peor, el más…)",
        "kind": "pattern",
        "patterns": [
          [
            "más|menos",
            "<WORD>",
            "que"
          ],
          [
            "mejor|peor|mejores|peores"
          ],
          [
            "el|la|los|las",
            "más"
          ]
        ]
      },
      {
        "id": "shop",
        "label": "Tu utilises un mot du shopping (la talla, probarse, con tarjeta, en efectivo…)",
        "kind": "pattern",
        "patterns": [
          [
            "talla|talle|número|probador|tarjeta|efectivo|liquidación"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Busco una chaqueta para el invierno. La chaqueta negra es más cara que la chaqueta azul, pero es mejor. ¡Me la llevo! Pago con tarjeta.",
    "checklist": [
      "Je compare avec más / menos + adjectif + que.",
      "J’utilise mejor et peor, pas más bueno ou más malo."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.tecnologia",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a2-u10-l05",
    "title": "Un problème de technologie",
    "instructions": "Écris à un ami : dis ce qui ne va pas avec ton ordinateur ou ton téléphone et comment tu vas le contacter. Utilise un pronom COD ou COI (lo, la, le, les).",
    "prompts": [
      "¿Te funciona la computadora?"
    ],
    "requirements": [
      {
        "id": "pronoun",
        "label": "Tu utilises un pronom devant le verbe (lo llamo, la veo, le escribo, se lo mando…)",
        "kind": "pattern",
        "patterns": [
          [
            "lo|la|los|las|le|les|se|te",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "tech",
        "label": "Tu parles de technologie (la computadora, el celular, la contraseña…)",
        "kind": "pattern",
        "patterns": [
          [
            "computadora|compu|celular|contraseña|mail|mensaje|app|pantalla"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola, Mateo! Mi computadora no funciona. Te escribo desde el celular. No puedo descargar la app de la universidad. ¿Me mandas la contraseña por mensaje, por favor? Te llamo por la noche.",
    "checklist": [
      "Le pronom se place devant le verbe conjugué : te llamo, lo mando.",
      "Je dis no funciona pour « ça ne marche pas » (en Argentine, tu entendras aussi no anda)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.pareja",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a2-u11-l05",
    "title": "Un couple",
    "instructions": "Raconte comment deux personnes se sont rencontrées (toi et ton ou ta partenaire, tes parents, des amis) et comment est leur relation maintenant. Utilise un mot négatif (nunca, nadie, nada, ya no).",
    "prompts": [
      "¿Cómo se conocieron?"
    ],
    "glossary": [
      {
        "term": "Santiago",
        "meaning": "Santiago (Chili)"
      }
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "Tu utilises un verbe pronominal (nos conocimos, se casaron, nos llevamos bien…)",
        "kind": "pattern",
        "patterns": [
          [
            "nos|se|me",
            "conocimos|conocieron|casamos|casaron|llevamos|llevan|peleamos|pelean|desperté"
          ]
        ]
      },
      {
        "id": "negation",
        "label": "Tu utilises un mot négatif (nunca, nadie, nada, ya no…)",
        "kind": "pattern",
        "patterns": [
          [
            "nunca|nadie|nada"
          ],
          [
            "ya",
            "no"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mis padres se conocieron en la universidad. Se casaron hace treinta años. Ahora viven juntos en Santiago y se llevan muy bien. Nunca se pelean. ¡Ya no trabajan!",
    "checklist": [
      "J’utilise se / nos avec les verbes pronominaux et réciproques.",
      "J’utilise bien la double négation : no viene nadie / nadie viene."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.opinion",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-a2-u12-l05",
    "title": "Ton avis",
    "instructions": "Décris un problème dans ta ville, au travail ou à la maison, donne ton avis et propose une solution.",
    "prompts": [
      "¿Qué te parece?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Tu donnes ton avis (creo que, me parece que, para mí…)",
        "kind": "pattern",
        "patterns": [
          [
            "creo",
            "que"
          ],
          [
            "parece",
            "que"
          ],
          [
            "para",
            "mí"
          ]
        ]
      },
      {
        "id": "advice",
        "label": "Tu proposes une solution (deberías, podríamos, si…)",
        "kind": "pattern",
        "patterns": [
          [
            "deberías|podríamos|deberíamos|podrías"
          ],
          [
            "si",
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Para mí, el problema de mi barrio son los carros. Creo que hay muchos carros en la calle. Sin embargo, hay una solución: podríamos ir en bicicleta. Si llueve, podemos tomar el autobús.",
    "checklist": [
      "Je donne mon avis avec creo que, me parece que ou para mí.",
      "Je fais des suggestions avec le conditionnel : podríamos, deberías."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.libre-finde",
    "kind": "free",
    "codes": [],
    "lesson": "esf-a2-u06-final",
    "block": 1,
    "title": "Écriture libre : un week-end spécial",
    "instructions": "Écris sur un week-end passé (ce que tu as fait, où tu es allé) et un projet pour le prochain. Il n’y a pas de bonne réponse unique : compare ton texte avec le modèle et vérifie la liste.",
    "prompts": [
      "¿Qué hiciste el fin de semana pasado?",
      "¿Y el próximo?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Conseil : raconte le passé (fui, comí, vi…)",
        "kind": "pattern",
        "patterns": [
          [
            "comí|comió|hablé|habló|miré|miró|terminé|terminó|dormí|durmió|hice|hizo|vi|vio|tomé|tomó|leí|leyó|fui|fue|estuve|estuvo|tuve|tuvo|vine|vino|salí|salió|llegué|llegó|volví|volvió|quedé|quedó|ordené|limpié"
          ]
        ],
        "optional": true
      },
      {
        "id": "plans",
        "label": "Conseil : raconte un projet (voy a…, habrá…, será…)",
        "kind": "pattern",
        "patterns": [
          [
            "voy|vamos",
            "a",
            "<WORD>"
          ],
          [
            "habrá|será|iré|haré"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Conseil : environ 60 mots",
        "kind": "min_words",
        "min": 60,
        "optional": true
      }
    ],
    "model": "El fin de semana pasado fui al campo con mi familia. El sábado comimos con mis abuelos y por la noche miré una película. Mi abuela cocina muy bien y siempre hay mucha comida. El domingo volvimos en tren. El próximo fin de semana es el cumpleaños de mi hermana. Vamos a hacer una fiesta en casa. Habrá mucha música y vamos a bailar. ¡Será muy divertido!",
    "checklist": [
      "Je raconte le passé avec le passé simple espagnol.",
      "Je raconte les projets avec ir a + infinitif ou le futur.",
      "J’utilise des mots de temps : el fin de semana pasado, el próximo fin de semana."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esf.a2.wt.libre-recuerdo",
    "kind": "free",
    "codes": [],
    "lesson": "esf-a2-u12-final",
    "block": 1,
    "title": "Écriture libre : un jour inoubliable",
    "instructions": "Écris sur un jour spécial de ta vie : où tu étais, comment c’était, ce qui s’est passé et ce que tu penses de ce jour aujourd’hui. Il n’y a pas de bonne réponse : compare ton texte avec le modèle et vérifie la liste.",
    "prompts": [
      "¿Dónde estabas?",
      "¿Qué pasó?",
      "¿Qué te parece hoy?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Astuce : décris la scène à l’imparfait (pretérito imperfecto : era, había, llovía…)",
        "kind": "pattern",
        "patterns": [
          [
            "era|había|llovía|estaba|tenía"
          ]
        ],
        "optional": true
      },
      {
        "id": "opinion",
        "label": "Astuce : donne ton avis d’aujourd’hui (creo que, para mí…)",
        "kind": "pattern",
        "patterns": [
          [
            "creo",
            "que"
          ],
          [
            "para",
            "mí"
          ]
        ],
        "optional": true
      },
      {
        "id": "words",
        "label": "Astuce : environ 70 mots",
        "kind": "min_words",
        "min": 70,
        "optional": true
      }
    ],
    "model": "Mi primer día en Buenos Aires fue hace cinco años. Era verano y había mucho sol. Llegué al aeropuerto por la mañana y estaba muy cansado. De repente, perdí mi billetera. ¡Tuve mucho miedo! Por suerte, estaba en mi maleta. Por la noche, comí con una familia muy simpática en su casa. Después escuché música con sus hijos. Para mí, fue el mejor día de mi viaje. Creo que fue un día muy lindo.",
    "checklist": [
      "Je décris la scène à l’imparfait (pretérito imperfecto) et je raconte les événements au passé simple espagnol (pretérito indefinido).",
      "J’utilise des connecteurs : de repente, por suerte.",
      "Je termine par mon avis d’aujourd’hui."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.experiencia",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-b1-u01-l05",
    "title": "Une expérience inoubliable",
    "instructions": "Écris sur une expérience inoubliable (vraie ou inventée). Utilise le passé composé espagnol pour tes expériences sans date (he estado, nunca he visto…), puis raconte quand ça s’est passé et comment c’était avec le passé simple espagnol et une expression de temps (en 2022, el año pasado…).",
    "prompts": [
      "¿Alguna vez has cumplido un sueño?",
      "¿Cuándo fue y qué te sorprendió?"
    ],
    "glossary": [
      {
        "term": "cuy",
        "meaning": "cochon d’Inde (plat traditionnel au Pérou)"
      }
    ],
    "requirements": [
      {
        "id": "perfect",
        "label": "Tu utilises le passé composé espagnol (he visto, he hecho, he estado…)",
        "kind": "pattern",
        "patterns": [
          [
            "he|has|ha|hemos|han",
            "visto|hecho|dicho|escrito|vuelto|probado|conocido|estado|sido|vivido|visitado|venido|ido|aprendido|cumplido|abierto|roto|puesto"
          ]
        ]
      },
      {
        "id": "preterite",
        "label": "Tu utilises le passé simple espagnol pour raconter ce qui s’est passé (fui, vi, comí…)",
        "kind": "pattern",
        "patterns": [
          [
            "fui|fue|vi|vio|hice|hizo|comí|comió|conocí|estuve|estuvo|llegué|llegó|volví|cumplí|tuve|sorprendió|sorprendieron|gustó|encantó|salí|viajamos|vimos"
          ]
        ]
      },
      {
        "id": "when",
        "label": "Tu dis quand ça s’est passé (en 2022, el año pasado, hace dos años, en julio…)",
        "kind": "pattern",
        "patterns": [
          [
            "en",
            "<NUMBER>"
          ],
          [
            "hace",
            "<WORD>"
          ],
          [
            "pasado"
          ],
          [
            "en",
            "enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi sueño siempre fue viajar a Perú. En 2022 fui allá con mi hermana y cumplí mi sueño. Llegué a Cusco en julio y una semana después vimos Machu Picchu al amanecer. Me sorprendió mucho: nunca he visto nada tan bonito en mi vida. También comí cuy por primera vez, pero no me gustó. He hecho muchos viajes, pero este es el mejor de todos.",
    "checklist": [
      "J’utilise le passé composé espagnol (he visto, he hecho, nunca he…) pour les expériences sans date.",
      "Quand je dis quand (en 2022, el año pasado), je passe au passé simple espagnol : fui, vi, comí.",
      "Je dis ce que j’ai ressenti : me sorprendió, fue inolvidable, me encantó."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.pasatiempo",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-b1-u02-l05",
    "title": "Mon passe-temps",
    "instructions": "Écris sur un de tes passe-temps (vrai ou inventé) : ce que c’est, depuis combien de temps tu le pratiques (llevo + durée + gérondif), ce que tu fais d’habitude (suelo + infinitif), et quelque chose que tu as arrêté, commencé ou recommencé (dejé de, empecé a, volví a).",
    "prompts": [
      "¿Cuál es tu pasatiempo?",
      "¿Desde cuándo lo haces?"
    ],
    "requirements": [
      {
        "id": "llevo",
        "label": "Tu dis depuis combien de temps avec llevo + durée + gérondif (llevo dos años pintando…)",
        "kind": "pattern",
        "patterns": [
          [
            "llevo|llevas|lleva|llevamos|llevan",
            "<WORD>",
            "<WORD>",
            "pintando|corriendo|nadando|entrenando|jugando|estudiando|tocando|bailando|cocinando|leyendo|viviendo|trabajando|haciendo|caminando|aprendiendo|tomando|soñando"
          ]
        ]
      },
      {
        "id": "soler",
        "label": "Tu dis ce que tu fais d’habitude avec suelo + infinitif (suelo entrenar…)",
        "kind": "pattern",
        "patterns": [
          [
            "suelo|sueles|suele|solemos|suelen",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "since",
        "label": "Tu utilises desde hace ou hace… que (pinto desde hace un año…)",
        "kind": "pattern",
        "patterns": [
          [
            "desde",
            "hace"
          ],
          [
            "hace",
            "<WORD>",
            "<WORD>",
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi pasatiempo favorito es nadar. Llevo cuatro años nadando en un equipo de Guadalajara. Suelo entrenar tres veces por semana, antes del trabajo. El año pasado dejé de entrenar dos meses por una lesión, pero después volví a nadar. También pinto desde hace un año: cuando pinto, me relajo mucho. ¡Nunca me aburro los fines de semana!",
    "checklist": [
      "J’utilise llevo + durée + gérondif (llevo cuatro años nadando) pour quelque chose que je fais encore.",
      "J’utilise suelo + infinitif pour mes habitudes, et desde hace avec le présent.",
      "J’utilise le passé simple espagnol pour les changements : dejé de, volví a, empecé a."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.anecdota",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-b1-u03-l05",
    "title": "Une anecdote drôle",
    "instructions": "Raconte une anecdote drôle ou surprenante (vraie ou inventée) : plante le décor avec l’imparfait, raconte les événements avec le passé simple espagnol, dis ce qui s’était déjà passé avec había + participe et relie l’histoire avec des connecteurs. Termine en disant comment ça a fini.",
    "prompts": [
      "¿Qué te pasó?",
      "¿Qué había pasado antes?",
      "¿Qué pasó al final?"
    ],
    "requirements": [
      {
        "id": "pluperfect",
        "label": "Tu utilises le plus-que-parfait : había + participe (había olvidado, ya había salido…)",
        "kind": "pattern",
        "patterns": [
          [
            "había|habías|habíamos|habían",
            "olvidado|salido|dejado|hecho|visto|dicho|escrito|vuelto|puesto|abierto|roto|perdido|llegado|terminado|empezado|cerrado|comprado|ido|estado|sido|conocido|probado|equivocado|entrado|tomado|comido|llamado|pasado|encontrado|subido|bajado"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "Tu utilises un connecteur du récit (en ese momento, en cuanto, por fin, al final, de repente…)",
        "kind": "pattern",
        "patterns": [
          [
            "en",
            "ese",
            "momento"
          ],
          [
            "en",
            "cuanto"
          ],
          [
            "por",
            "fin"
          ],
          [
            "al",
            "final"
          ],
          [
            "de",
            "repente"
          ]
        ]
      },
      {
        "id": "pronominal",
        "label": "Tu utilises un verbe pronominal du récit (me di cuenta, me equivoqué, nos reímos…)",
        "kind": "pattern",
        "patterns": [
          [
            "di|dio|diste|dimos|dieron",
            "cuenta"
          ],
          [
            "equivoqué|equivocó|equivocaste|equivocamos|equivocaron|equivocado"
          ],
          [
            "reí|reímos|rio|rió|reíste|rieron"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Hace dos años fui a Bogotá para una entrevista de trabajo. Era muy temprano y yo estaba cansada. En cuanto llegué a la oficina, me di cuenta de que había olvidado el currículum en el hotel. ¡Qué susto! Entonces le dije todo a la señora de la entrevista. Por suerte, ella fue muy simpática y nos reímos mucho. Al final, la entrevista salió muy bien.",
    "checklist": [
      "Le décor est à l’imparfait (era, estaba) et les événements au passé simple espagnol (llegué, dije).",
      "J’utilise había + participe pour quelque chose qui s’était passé avant (había olvidado).",
      "Je relie l’histoire avec des connecteurs (en cuanto, entonces, al final)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.metas",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-b1-u04-l05",
    "title": "Tes objectifs",
    "instructions": "Écris sur tes objectifs pour les prochaines années : ce que tu veux réussir, ce que tu feras quand quelque chose arrivera (cuando + subjonctif) et quand ça se passera (dentro de, algún día). Utilise le futur.",
    "prompts": [
      "¿Cuáles son tus metas?",
      "¿Qué harás cuando termines la universidad?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Tu utilises le futur simple (tendré, podré, saldré, viajaré…)",
        "kind": "pattern",
        "patterns": [
          [
            "tendré|tendrá|tendremos|podré|podrá|podremos|saldré|saldremos|sabré|sabremos|pondré|pondremos|haré|haremos|diré|vendré|habrá|será|seré|estaré|iré|iremos|viviré|viviremos|trabajaré|estudiaré|viajaré|viajaremos|ahorraré|buscaré|aprenderé|compraré|lograré|conseguiré|tendrás|podrás"
          ]
        ]
      },
      {
        "id": "cuando",
        "label": "Tu utilises cuando + subjonctif (cuando tenga…, cuando termine…)",
        "kind": "pattern",
        "patterns": [
          [
            "cuando",
            "tenga|tengas|tengamos|termine|termines|terminemos|llegue|lleguemos|pueda|podamos|sea|seamos|viva|vivamos|ahorre|consiga|vuelva"
          ]
        ]
      },
      {
        "id": "time",
        "label": "Tu dis quand avec dentro de ou algún día",
        "kind": "pattern",
        "patterns": [
          [
            "dentro",
            "de"
          ],
          [
            "algún",
            "día"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Tengo tres metas para el futuro. Este año ahorraré dinero para un viaje a Cusco. Cuando termine la universidad, buscaré trabajo en una empresa de Lima. Dentro de cinco años tendré mi propio apartamento. Cuando tenga más tiempo, podré aprender a cocinar. ¡Algún día lo voy a lograr todo!",
    "checklist": [
      "J’utilise le futur pour les objectifs et les résolutions (ahorraré, tendré, podré).",
      "Après cuando, j’utilise le subjonctif, jamais le futur : cuando tenga, cuando termine.",
      "Je dis quand avec dentro de + durée ou algún día."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.libre-diez-anos",
    "kind": "free",
    "codes": [],
    "lesson": "esf-b1-u04-final",
    "block": 1,
    "title": "Écriture libre : ta vie dans dix ans",
    "instructions": "Imagine ta vie dans dix ans : où tu vivras, ce que tu feras, avec qui tu seras et ce qui aura changé. Dis ce que tu feras quand certaines choses arriveront. Il n’y a pas de bonne réponse : compare ton texte avec le modèle et passe la liste de vérification en revue.",
    "prompts": [
      "¿Dónde vas a vivir dentro de diez años?",
      "¿Qué harás cuando tengas más tiempo?",
      "¿Cuál es tu meta más grande?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Astuce : utilise le futur (tendré, viviré, podré…)",
        "kind": "pattern",
        "patterns": [
          [
            "tendré|tendrá|tendremos|podré|podrá|podremos|saldré|saldremos|sabré|sabremos|pondré|pondremos|haré|haremos|diré|vendré|habrá|será|seré|estaré|iré|iremos|viviré|viviremos|trabajaré|estudiaré|viajaré|viajaremos|ahorraré|buscaré|aprenderé|compraré|lograré|conseguiré|tendrás|podrás"
          ]
        ],
        "optional": true
      },
      {
        "id": "cuando",
        "label": "Astuce : dis ce que tu feras quand quelque chose arrivera (cuando tenga…)",
        "kind": "pattern",
        "patterns": [
          [
            "cuando",
            "tenga|tengas|tengamos|termine|termines|terminemos|llegue|lleguemos|pueda|podamos|sea|seamos|viva|vivamos|ahorre|consiga|vuelva"
          ]
        ],
        "optional": true
      },
      {
        "id": "time",
        "label": "Astuce : dis quand (dentro de…, algún día)",
        "kind": "pattern",
        "patterns": [
          [
            "dentro",
            "de"
          ],
          [
            "algún",
            "día"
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
    "model": "Dentro de diez años tendré treinta y cinco años. Creo que viviré en Querétaro, en una casa cerca de un parque, porque allá la vida es más tranquila. Trabajaré en un proyecto grande en mi empresa y podré hablar inglés muy bien. Cuando tenga hijos, saldré menos por la noche, pero viajaré con ellos a la playa todos los veranos. Los domingos haré una comida grande para toda la familia. No sé si voy a lograr todo, pero mi meta es clara: algún día tendré la vida que quiero.",
    "checklist": [
      "J’utilise le futur pour les prédictions (viviré, trabajaré, tendré).",
      "J’utilise cuando + subjonctif pour ce qui dépend d’autre chose (cuando tenga hijos…).",
      "Je dis quand (dentro de diez años, algún día) et je donne une raison avec porque."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.solicitud",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-b1-u05-l05",
    "title": "Un e-mail formel pour postuler à un emploi",
    "instructions": "Écris un e-mail formel pour postuler à un emploi (détails réels ou inventés). Commence par estimado / estimada, dis pourquoi tu écris (le escribo para…), ce que tu as étudié et quelle expérience tu as, ce que tu espères avec espero que + subjonctif, et termine par atentamente. Vouvoie avec usted et ne donne aucune coordonnée réelle.",
    "prompts": [
      "¿Qué puesto quiere solicitar?",
      "¿Qué carrera estudió?",
      "¿Qué espera?"
    ],
    "glossary": [
      {
        "term": "turismo",
        "meaning": "tourisme"
      }
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Tu commences par Estimado ou Estimada (Estimada señora:…)",
        "kind": "pattern",
        "patterns": [
          [
            "estimado|estimada|estimados|estimadas"
          ]
        ]
      },
      {
        "id": "purpose",
        "label": "Tu dis pourquoi tu écris (le escribo para…)",
        "kind": "pattern",
        "patterns": [
          [
            "le|les",
            "escribo",
            "para"
          ]
        ]
      },
      {
        "id": "subjunctive",
        "label": "Tu utilises un souhait ou une nécessité + que (espero que, quiero que, es importante que, es necesario que…)",
        "kind": "pattern",
        "patterns": [
          [
            "espero",
            "que"
          ],
          [
            "quiero",
            "que"
          ],
          [
            "importante",
            "que"
          ],
          [
            "necesario",
            "que"
          ]
        ]
      },
      {
        "id": "closing",
        "label": "Tu termines par Atentamente",
        "kind": "pattern",
        "patterns": [
          [
            "atentamente"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Estimada señora: Le escribo para solicitar el puesto de recepcionista en su hotel. Estudié la carrera de turismo en Guadalajara y tengo dos años de experiencia con clientes. Hablo inglés y puedo trabajar en el turno de la tarde. Espero que me llame para una entrevista. Muchas gracias por su tiempo. Atentamente, Valeria.",
    "checklist": [
      "Je commence par Estimado / Estimada + deux-points et je termine par Atentamente.",
      "Je vouvoie avec usted du début à la fin : su hotel, le escribo.",
      "Après espero que ou es importante que, le verbe est au subjonctif (llame, pueda, tenga)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.consejos",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-b1-u06-l05",
    "title": "Des conseils pour un visiteur",
    "instructions": "Un ami va visiter ta ville ou ton pays (réel ou inventé). Écris-lui un message avec des conseils : quels lieux visiter, quoi manger, où dormir et comment être poli. Utilise te recomiendo que ou te aconsejo que + subjonctif, et au moins une phrase avec si + présent.",
    "prompts": [
      "¿Qué lugares me recomiendas?",
      "¿Qué es grosero en tu país?"
    ],
    "requirements": [
      {
        "id": "recommend",
        "label": "Tu recommandes ou conseilles avec que + subjonctif (te recomiendo que, te aconsejo que, es mejor que…)",
        "kind": "pattern",
        "patterns": [
          [
            "recomiendo",
            "que"
          ],
          [
            "aconsejo",
            "que"
          ],
          [
            "mejor",
            "que"
          ]
        ]
      },
      {
        "id": "condition",
        "label": "Tu utilises si + présent (si vas…, si te gusta…)",
        "kind": "pattern",
        "patterns": [
          [
            "si",
            "<WORD>"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola, Emma! ¡Qué bueno: vienes a Oaxaca en noviembre! Te recomiendo que vayas al mercado y que pruebes el mole. Si te gustan las artesanías, puedes regatear un poco, pero es mejor que no pidas precios muy bajos. Para el alojamiento, te aconsejo que hagas la reserva con tiempo, porque hay muchos visitantes por el Día de Muertos. Y es importante saludar cuando entras a una tienda: aquí es muy grosero no saludar. ¡Nos vemos en noviembre!",
    "checklist": [
      "Après te recomiendo que, te aconsejo que et es mejor que, le verbe est au subjonctif (vayas, pruebes, hagas).",
      "Après si, j’utilise le présent, jamais le futur.",
      "Je tutoie mon ami avec tú et je termine le message de façon amicale."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.consejos-estres",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-b1-u07-l05",
    "title": "Des conseils pour un ami stressé",
    "instructions": "Un ami te dit qu’il est épuisé et stressé. Écris-lui un message : réagis à ce qu’il te raconte, dis ce qui t’inquiète et donne-lui des conseils au conditionnel.",
    "prompts": [
      "Estoy agotado y tengo mucho estrés. ¿Qué hago?"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "Tu donnes des conseils au conditionnel (yo que tú…, yo en tu lugar…, sería mejor…, deberías…)",
        "kind": "pattern",
        "patterns": [
          [
            "yo",
            "que",
            "tú"
          ],
          [
            "en",
            "tu",
            "lugar"
          ],
          [
            "sería",
            "mejor"
          ],
          [
            "deberías"
          ]
        ]
      },
      {
        "id": "emotion",
        "label": "Tu réagis avec me preocupa que ou me alegra que + subjonctif",
        "kind": "pattern",
        "patterns": [
          [
            "me",
            "preocupa|alegra",
            "que"
          ]
        ]
      },
      {
        "id": "health",
        "label": "Tu parles d’une bonne habitude (el ejercicio, dormir, meditar, la dieta, cuidarte…)",
        "kind": "pattern",
        "patterns": [
          [
            "ejercicio|dormir|duermas|meditar|dieta|cuidarte|caminar|descansar"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola, Luis! Siento mucho que estés agotado. Me preocupa que trabajes tantas horas y que no duermas bien. Yo que tú, hablaría con tu jefe. También sería mejor caminar un poco por la mañana. Y antes de dormir, ¡apaga el celular! ¿Por qué no empiezas a meditar? Cuanto más descansas, mejor te sientes. Un abrazo, Carmen.",
    "checklist": [
      "Après yo que tú / yo en tu lugar, j’utilise un verbe en -ía (hablaría, descansaría).",
      "Après sería mejor, j’utilise un infinitif (sería mejor caminar).",
      "Après me preocupa que / me alegra que, le verbe de l’autre personne est au subjonctif (trabajes, duermas, estés)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.recomendar-app",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-b1-u08-l05",
    "title": "Recommande une appli",
    "instructions": "Écris un court avis sur une appli que tu utilises (réelle ou inventée) pour un ami : à quoi elle sert, ce que tu préfères, ce qui est moins bien et à qui tu la recommandes. Utilise des relatifs (que, donde, lo que…).",
    "prompts": [
      "¿Qué app usas todos los días?",
      "¿Qué es lo que más te gusta?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Tu utilises une relative (la app que…, donde…, lo que…, el que / la que…)",
        "kind": "pattern",
        "patterns": [
          [
            "app|apps|aplicación|usuarios|personas|página",
            "que|donde"
          ],
          [
            "lo",
            "que"
          ],
          [
            "el|la|los|las",
            "que"
          ],
          [
            "donde"
          ]
        ]
      },
      {
        "id": "tech",
        "label": "Tu utilises un mot de la technologie (descargar, guardar, compartir, la videollamada, el archivo…)",
        "kind": "pattern",
        "patterns": [
          [
            "descargar|descargué|guardar|guarda|compartir|publicar|actualizar|videollamada|videollamadas|archivo|archivos|enlace|usuarios|batería|redes"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Te recomiendo Lingua, una app que uso todos los días. Es una app para aprender idiomas donde hablas por videollamada con usuarios de otros países. Lo que más me gusta es que puedes guardar las lecciones. Lo malo es que no funciona sin internet. Es gratis, pero para tener todas las lecciones pagas cinco dólares al mes. Yo que tú, la descargaría hoy.",
    "checklist": [
      "Je n’oublie jamais que : la app que uso.",
      "J’utilise donde (sans accent) pour les lieux et lo que pour « ce que ».",
      "Si je décris une appli que je cherche encore, j’utilise le subjonctif : busco una app que sea gratis."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.libre-tecnologia",
    "kind": "free",
    "codes": [],
    "lesson": "esf-b1-u08-final",
    "block": 1,
    "title": "Écriture libre : la technologie dans ta vie",
    "instructions": "Écris sur la place de la technologie dans ta vie : quels appareils et quelles applis tu utilises, comment tu restes en contact avec les gens, ce que tu publies ou partages sur les réseaux sociaux et ce qui t’inquiète dans la technologie. Il n’y a pas de bonne réponse : compare ton texte avec le modèle et passe en revue la liste de vérification.",
    "prompts": [
      "¿Qué apps usas todos los días?",
      "¿Cómo hablas con tu familia y tus amigos?",
      "¿Qué te preocupa de las redes sociales?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Astuce : décris les choses avec que, donde ou lo que (la app que uso…, lo que más me gusta…)",
        "kind": "pattern",
        "patterns": [
          [
            "lo",
            "que"
          ],
          [
            "donde"
          ],
          [
            "app|apps|celular|computadora|redes|personas",
            "que"
          ]
        ],
        "optional": true
      },
      {
        "id": "opinion",
        "label": "Astuce : réagis ou donne ton avis (me preocupa que…, me alegra que…, creo que…)",
        "kind": "pattern",
        "patterns": [
          [
            "me",
            "preocupa|alegra",
            "que"
          ],
          [
            "creo",
            "que"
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
    "model": "Uso el celular todo el día. Lo que más uso son las redes sociales y una app donde hablo con mi familia. Todos los domingos hago una videollamada con mis abuelos, que viven en Oaxaca. También uso la computadora para el trabajo: guardo todos mis archivos en la nube y comparto los enlaces con mis compañeros. Me gusta publicar fotos de mis viajes, pero no publico todo. Lo que me preocupa es el tiempo: creo que paso mucho tiempo con el celular, y cuanto más lo uso, peor duermo. Por eso, por la noche lo apago una hora antes de dormir. Ahora busco una app que me ayude a usar menos el celular.",
    "checklist": [
      "J’utilise que, donde et lo que pour relier mes idées.",
      "J’utilise le subjonctif après busco una app que… (que me ayude).",
      "Je donne mon avis ou je dis ce qui m’inquiète (me preocupa que…, lo que me preocupa es…)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.barrio-ambiente",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-b1-u09-l05",
    "title": "Ton quartier et l’environnement",
    "instructions": "Écris sur ton quartier (réel ou inventé) et l’environnement : quels problèmes il y a, ce qui se fait pour les résoudre (se recicla, se separa…) et ce que tu en penses. Ajoute une chose que tu crois et une chose que tu ne crois pas ou dont tu doutes (no creo que / dudo que + subjonctif).",
    "prompts": [
      "¿Qué se hace en tu barrio para proteger el medio ambiente?",
      "¿Crees que es suficiente?"
    ],
    "requirements": [
      {
        "id": "se",
        "label": "Tu dis ce qui se fait avec se + verbe (se recicla, se separa, se venden…)",
        "kind": "pattern",
        "patterns": [
          [
            "se",
            "recicla|reciclan|separa|separan|usa|usan|vende|venden|plantan|plantaron|limpia|hace|gasta"
          ]
        ]
      },
      {
        "id": "doubt",
        "label": "Tu dis ce que tu ne crois pas ou ce dont tu doutes (no creo que… / dudo que…)",
        "kind": "pattern",
        "patterns": [
          [
            "no",
            "creo",
            "que"
          ],
          [
            "dudo",
            "que"
          ]
        ]
      },
      {
        "id": "subjunctive",
        "label": "Tu utilises ensuite un subjonctif (sea, haya, cambie, recicle, haga…)",
        "kind": "pattern",
        "patterns": [
          [
            "que",
            "sea|sean|haya|cambie|recicle|reciclen|haga|hagan|pueda|puedan|tenga|esté|proteja"
          ],
          [
            "que",
            "<WORD>",
            "sea|sean|haya|cambie|recicle|reciclen|haga|hagan|pueda|puedan|tenga|esté|proteja"
          ],
          [
            "que",
            "la",
            "<WORD>",
            "sea|haya|cambie|recicle|haga|pueda|tenga|esté|proteja"
          ]
        ]
      },
      {
        "id": "environment",
        "label": "Tu utilises des mots de l’environnement (la basura, el reciclaje, la contaminación, el plástico…)",
        "kind": "pattern",
        "patterns": [
          [
            "basura|reciclaje|contaminación|plástico|energía|bosque|naturaleza|reciclar|ambiente"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Vivo en un barrio de Monterrey. El problema más grande es la basura: hay mucha en las calles. En mi casa se separa la basura y los sábados se reciclan el papel y el plástico. El año pasado, el bosque del barrio también fue limpiado por los voluntarios. Creo que la comunidad está haciendo mucho. Sin embargo, no creo que sea suficiente, porque se usa mucho plástico. Dudo que la ciudad haga algo pronto, por eso los vecinos tenemos que hacer algo.",
    "checklist": [
      "J’utilise se + verbe, et le verbe s’accorde avec le nom : se recicla el papel, se reciclan las botellas.",
      "Après creo que, j’utilise l’indicatif (es) ; après no creo que / dudo que, le subjonctif (sea, haga).",
      "Je relie mes idées avec también, sin embargo et por eso."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.lo-que-te-dijeron",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-b1-u10-l05",
    "title": "Ce qu’on t’a dit",
    "instructions": "Pense à une conversation récente (réelle ou inventée) avec un ami, quelqu’un de ta famille ou un collègue. Rapporte ce que la personne t’a dit, ce qu’elle t’a demandé et ce qu’elle t’a demandé de faire. Fais reculer les verbes dans le temps (es → era, va a → iba a).",
    "prompts": [
      "¿Qué te contó?",
      "¿Qué te preguntó y qué te pidió?"
    ],
    "requirements": [
      {
        "id": "reported",
        "label": "Tu rapportes ce que quelqu’un a dit (dijo que, explicó que, contó que…)",
        "kind": "pattern",
        "patterns": [
          [
            "dijo|explicó|contó|anunció",
            "que"
          ]
        ]
      },
      {
        "id": "backshift",
        "label": "Tu fais reculer un verbe dans le temps (era, estaba, tenía, iba a, vendría…)",
        "kind": "pattern",
        "patterns": [
          [
            "era|estaba|tenía|iba|iban|vendría|podía|podías|había"
          ]
        ]
      },
      {
        "id": "question",
        "label": "Tu rapportes une question (me preguntó si… / me preguntó dónde…)",
        "kind": "pattern",
        "patterns": [
          [
            "preguntó",
            "si|dónde|cuándo|qué|cómo|por|quién"
          ]
        ]
      },
      {
        "id": "request",
        "label": "Tu rapportes une demande avec pidió que + subjonctif (me pidió que la llame…)",
        "kind": "pattern",
        "patterns": [
          [
            "pidió",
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ayer hablé con mi amiga Sofía por teléfono. Me contó que estaba muy contenta porque tenía un trabajo nuevo. Explicó que el trabajo era en un periódico de Guadalajara y que iba a ser periodista. Me preguntó si iba a ir a Guadalajara en diciembre. Le dije que sí. También me pidió que la llame el domingo. Según ella, Guadalajara es muy bonita en diciembre.",
    "checklist": [
      "J’utilise dijo que, explicó que ou contó que, et je fais reculer le verbe (es → era, va a → iba a).",
      "Je rapporte une question avec preguntó si (oui / non) ou avec dónde, cuándo… (avec l’accent).",
      "Après pidió que, j’utilise le subjonctif (que la llame, que le mande…)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.opinion",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-b1-u11-l05",
    "title": "Ton avis",
    "instructions": "Donne ton avis sur un sujet (le télétravail, vivre en ville ou à la campagne, les portables à table…). Donne un argument de chaque côté avec por un lado / por otro lado, prends position et dis ce que tu ferais si les choses étaient différentes (si tuviera…, si pudiera…).",
    "prompts": [
      "¿Trabajar desde casa o en la oficina?",
      "¿Qué harías tú si pudieras?"
    ],
    "requirements": [
      {
        "id": "one-hand",
        "label": "Tu donnes un premier argument avec por un lado",
        "kind": "pattern",
        "patterns": [
          [
            "por",
            "un",
            "lado"
          ]
        ]
      },
      {
        "id": "other-hand",
        "label": "Tu donnes un second argument avec por otro lado ou en cambio",
        "kind": "pattern",
        "patterns": [
          [
            "por",
            "otro",
            "lado"
          ],
          [
            "en",
            "cambio"
          ]
        ]
      },
      {
        "id": "hypothesis",
        "label": "Tu imagines une situation irréelle avec si + tuviera, pudiera, fuera, estuviera…",
        "kind": "pattern",
        "patterns": [
          [
            "si",
            "tuviera|pudiera|fuera|estuviera|viviera|tuviéramos|pudiéramos|fuéramos|tuvieran|pudieran"
          ],
          [
            "si",
            "<WORD>",
            "tuviera|pudiera|fuera|estuviera|viviera|tuviéramos|pudiéramos|fuéramos|tuvieran|pudieran"
          ]
        ]
      },
      {
        "id": "conditional",
        "label": "Tu dis ce que tu ferais avec le conditionnel (iría, haría, sería, trabajaría…)",
        "kind": "pattern",
        "patterns": [
          [
            "iría|haría|sería|tendría|podría|viviría|trabajaría|hablaría|diría|dormiría|iríamos|haríamos|trabajaríamos|podríamos|preferiría"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Para mí, trabajar desde casa es una buena solución. Por un lado, no tienes que tomar el autobús y tienes más tiempo para tu familia. Por otro lado, casi no hablas con tu equipo y te sientes muy solo. Mi hermana, en cambio, prefiere la oficina. Yo no estoy en contra de la oficina, pero si pudiera, trabajaría tres días en casa. Si tuviera más tiempo, iría al gimnasio todas las mañanas.",
    "checklist": [
      "J’ouvre mon premier argument avec por un lado et le second avec por otro lado.",
      "Après si, j’utilise le subjonctif imparfait (tuviera, pudiera, fuera), jamais le conditionnel ni l’imparfait.",
      "Je dis ce que je ferais avec le conditionnel : iría, haría, trabajaría."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.queja-formal",
    "kind": "guided",
    "codes": [],
    "lesson": "esf-b1-u12-l05",
    "title": "Une réclamation formelle",
    "instructions": "Écris une réclamation formelle à un magasin, un hôtel ou une entreprise (invente les détails : pas de vrais noms, adresses ou coordonnées). Utilise usted / ustedes, explique le problème et pourquoi il s’est produit, admets un fait avec aunque ou a pesar de, et dis ce que tu veux.",
    "prompts": [
      "¿Qué problema tuvo?",
      "¿Qué solicita?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Tu commences de façon formelle (Estimados señores:, Estimada señora…)",
        "kind": "pattern",
        "patterns": [
          [
            "estimado|estimada|estimados|estimadas"
          ]
        ]
      },
      {
        "id": "complaint",
        "label": "Tu dis pourquoi tu écris (les escribo para quejarme de…, una queja…)",
        "kind": "pattern",
        "patterns": [
          [
            "quejarme"
          ],
          [
            "queja"
          ],
          [
            "reclamar"
          ]
        ]
      },
      {
        "id": "cause-consequence",
        "label": "Tu donnes une cause ou une conséquence (ya que, por lo tanto)",
        "kind": "pattern",
        "patterns": [
          [
            "ya",
            "que"
          ],
          [
            "por",
            "lo",
            "tanto"
          ]
        ]
      },
      {
        "id": "concession",
        "label": "Tu admets un fait avec aunque ou a pesar de",
        "kind": "pattern",
        "patterns": [
          [
            "aunque"
          ],
          [
            "a",
            "pesar",
            "de|del"
          ]
        ]
      },
      {
        "id": "request",
        "label": "Tu dis ce que tu veux (solicito un reembolso, prefiero…, quisiera…)",
        "kind": "pattern",
        "patterns": [
          [
            "solicito"
          ],
          [
            "reembolso"
          ],
          [
            "prefiero"
          ],
          [
            "quisiera"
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
        "label": "Tu finis par un point, un point d’exclamation ou un point d’interrogation",
        "kind": "end_punctuation"
      }
    ],
    "model": "Estimados señores: Les escribo para quejarme de una computadora que compré en su tienda el mes pasado. Aunque es nueva, la pantalla llegó dañada y no funciona. Ya que tiene un año de garantía, llamé al servicio al cliente dos veces, pero nadie resolvió el problema. Por lo tanto, solicito un reembolso de todo el dinero. Muchas gracias.",
    "checklist": [
      "J’utilise usted / ustedes du début à la fin (les escribo, su tienda).",
      "Je commence par Estimados señores: et je peux terminer par Atentamente avant mon nom.",
      "J’utilise aunque + un verbe conjugué, et a pesar de + un nom ou un infinitif."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esf.b1.wt.libre-problema",
    "kind": "free",
    "codes": [],
    "lesson": "esf-b1-u12-final",
    "block": 1,
    "title": "Écriture libre : un problème que tu as résolu",
    "instructions": "Écris sur un problème que tu as eu (avec un achat, un voyage, un voisin, au travail…) : ce qui s’est passé, pourquoi, ce que tu as fait et comment ça s’est finalement réglé. Il n’y a pas de bonne réponse : compare ton texte avec le modèle et passe la liste en revue.",
    "prompts": [
      "¿Qué pasó?",
      "¿Cómo se resolvió el problema?"
    ],
    "requirements": [
      {
        "id": "connectors",
        "label": "Astuce : relie tes idées (ya que, por lo tanto, aunque, a pesar de)",
        "kind": "pattern",
        "patterns": [
          [
            "ya",
            "que"
          ],
          [
            "por",
            "lo",
            "tanto"
          ],
          [
            "aunque"
          ],
          [
            "a",
            "pesar",
            "de|del"
          ]
        ],
        "optional": true
      },
      {
        "id": "guess",
        "label": "Astuce : fais une hypothèse sur une cause (a lo mejor, quizás, seguramente)",
        "kind": "pattern",
        "patterns": [
          [
            "a",
            "lo",
            "mejor"
          ],
          [
            "quizás|quizá"
          ],
          [
            "seguramente"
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
    "model": "El año pasado tuve un problema con un vuelo a Bogotá. Llegué al aeropuerto muy temprano, pero el vuelo no salió. A lo mejor fue por la tormenta, pero nadie nos dijo nada. Aunque estuve cinco horas en el aeropuerto, no había otro vuelo. Por lo tanto, llamé al servicio al cliente para reclamar un reembolso. Ya que tenía mi boleto, la empresa me devolvió todo el dinero en una semana. A pesar del susto, al final todo salió bien. Para mí, es importante reclamar con respeto.",
    "checklist": [
      "Je raconte les faits au passé simple espagnol (pretérito indefinido) et je décris la situation à l’imparfait.",
      "J’explique les causes et les conséquences avec ya que et por lo tanto.",
      "Je termine en disant comment le problème s’est réglé et ce que j’ai appris."
    ]
  }
];
