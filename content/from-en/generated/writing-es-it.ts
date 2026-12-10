// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const ES_FROM_IT_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esi.a1.wt.presentacion",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a1-u02-l05",
    "title": "Presentati",
    "instructions": "Presentati in spagnolo (con dati veri o inventati): saluta, di’ come ti chiami, la tua nazionalità, dove vivi e che lingua parli.",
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
        "meaning": "Città del Messico"
      }
    ],
    "requirements": [
      {
        "id": "name",
        "label": "Dici come ti chiami (me llamo…)",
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
        "label": "Dici di dove sei o dove vivi (soy de… / vivo en…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola! Me llamo Emma. Soy estadounidense, de Chicago. Vivo en Ciudad de México y soy estudiante. Hablo inglés y también un poco de español.",
    "checklist": [
      "Comincio con un saluto.",
      "Uso soy per la nazionalità e vivo en per la città.",
      "Le nazionalità cambiano al femminile: italiano → italiana."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esi.a1.wt.familia",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a1-u04-l05",
    "title": "La tua famiglia",
    "instructions": "Presenta la tua famiglia: chi sono, come si chiamano e quanti anni hanno. Usa mi e mis.",
    "prompts": [
      "¿Cómo se llama tu mamá?",
      "¿Tienes hermanos?"
    ],
    "requirements": [
      {
        "id": "possessive",
        "label": "Usi mi o mis (mi papá, mis hermanos…)",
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
        "label": "Dici come si chiama qualcuno (se llama…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi papá se llama Juan y mi mamá se llama Ana. Tengo un hermano y una hermana. Mi hermana se llama Sofía y tiene doce años. También tengo un perro.",
    "checklist": [
      "Uso mi con una persona e mis con più di una.",
      "Per l’età uso tener: tiene doce años."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esi.a1.wt.casa",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a1-u06-l05",
    "title": "La tua casa",
    "instructions": "Descrivi la tua casa o il tuo appartamento: che stanze ha, che cosa c’è dentro e dove si trovano le cose.",
    "prompts": [
      "¿Qué hay en tu dormitorio?",
      "¿Dónde está la cama?"
    ],
    "requirements": [
      {
        "id": "there-is",
        "label": "Dici che cosa c’è con hay (o no hay)",
        "kind": "pattern",
        "patterns": [
          [
            "hay"
          ]
        ]
      },
      {
        "id": "location",
        "label": "Dici dove si trova qualcosa con está (está al lado de…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Vivo en un apartamento. Hay una sala, una cocina y dos dormitorios. En mi dormitorio hay una cama y una mesa. La mesa está al lado de la ventana.",
    "checklist": [
      "Uso hay per dire che cosa c’è (hay una cama).",
      "Uso está per dire dove si trova qualcosa (la mesa está…)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esi.a1.wt.dia",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a1-u08-l05",
    "title": "La tua giornata",
    "instructions": "Descrivi una giornata normale: che cosa fai la mattina, il pomeriggio e la sera. Metti le azioni in ordine con primero e después.",
    "prompts": [
      "¿Qué haces por la mañana?",
      "¿Y por la noche?"
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "Usi un verbo con me (me levanto, me acuesto)",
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
        "label": "Metti le cose in ordine con primero o después",
        "kind": "pattern",
        "patterns": [
          [
            "primero|después"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Todos los días me levanto por la mañana. Primero tomo un café con leche. Después trabajo. Por la noche miro la tele y me acuesto.",
    "checklist": [
      "Uso yo + verbi al presente (trabajo, miro).",
      "Metto in ordine la mia giornata con primero, después, por la mañana e por la noche."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esi.a1.wt.gustos",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a1-u11-l05",
    "title": "Il tuo tempo libero",
    "instructions": "Di’ cosa ti piace e cosa non ti piace fare nel tempo libero. Ricorda: me gusta el fútbol (con l’articolo), me gustan los libros (plurale).",
    "prompts": [
      "¿Te gusta el fútbol?",
      "¿Qué haces en tu tiempo libre?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Dici cosa ti piace (me gusta, me encanta, prefiero…)",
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
        "label": "Nomini un’attività (jugar al fútbol, leer, bailar, viajar…)",
        "kind": "pattern",
        "patterns": [
          [
            "jugar|juego|leer|bailar|viajar|cocinar|salir"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Me gusta mucho el fútbol. Los sábados juego con mis amigos. También me encanta la música. No me gusta para nada cocinar.",
    "checklist": [
      "Uso me gusta con una cosa o un verbo, e me gustan con le cose al plurale.",
      "Tengo l’articolo: me gusta el fútbol."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esi.a1.wt.compras",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a1-u12-l05",
    "title": "In un negozio",
    "instructions": "Scrivi cosa dici a un commesso: di’ cosa cerchi, chiedi il prezzo e reagisci.",
    "prompts": [
      "¿Qué busca?",
      "¿Cuánto cuesta?"
    ],
    "requirements": [
      {
        "id": "looking",
        "label": "Dici cosa cerchi (busco…)",
        "kind": "pattern",
        "patterns": [
          [
            "busco"
          ]
        ]
      },
      {
        "id": "question",
        "label": "Fai una domanda (¿cuánto cuesta?, ¿cuál…?, ¿por qué…?)",
        "kind": "pattern",
        "patterns": [
          [
            "cuánto|cuál|qué|por|cómo|quién"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buenas tardes, señora. Busco una mochila azul. ¿Cuánto cuesta? ¡Es muy cara! ¿Hay una mochila barata?",
    "checklist": [
      "Saluto il commesso con gentilezza.",
      "Apro e chiudo le domande: ¿cuánto cuesta?"
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esi.a1.wt.trabajo",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a1-u13-l05",
    "title": "Il tuo lavoro",
    "instructions": "Di’ cosa fai (lavoro o studi), dove, e quando cominci e finisci. Aggiungi una persona della tua famiglia.",
    "prompts": [
      "¿A qué te dedicas?"
    ],
    "requirements": [
      {
        "id": "job",
        "label": "Dici un lavoro senza articolo (soy profesor, es médica…)",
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
        "label": "Dici dove lavori o studi (trabajo en… / estudio en…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Soy profesora y trabajo en una escuela. Empiezo a las ocho y termino a las dos. Mi hermano es médico. Él trabaja en un hospital.",
    "checklist": [
      "Dico il mio lavoro senza un o una: soy profesora.",
      "Uso la forma femminile quando serve: médica, ingeniera."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esi.a1.wt.persona",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a1-u14-l05",
    "title": "Descrivi una persona",
    "instructions": "Descrivi un amico o una persona della tua famiglia: che aspetto ha e com’è di carattere. Di’ come sta oggi con estar.",
    "prompts": [
      "¿Cómo es?"
    ],
    "requirements": [
      {
        "id": "ser",
        "label": "Descrivi con es + aggettivo (es alto, es simpática…)",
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
        "label": "Nomini i capelli o gli occhi (tiene el pelo… / los ojos…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi amigo Diego es alto y flaco. Tiene el pelo corto y los ojos verdes. Es muy simpático y divertido. Hoy está cansado.",
    "checklist": [
      "Uso ser per com’è una persona ed estar per come sta adesso.",
      "Gli aggettivi si accordano: alto, alta, altos."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esi.a1.wt.planes",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a1-u17-l05",
    "title": "I tuoi progetti",
    "instructions": "Scrivi i tuoi progetti per il fine settimana o le vacanze: dove vai, con chi e come viaggerai.",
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
        "label": "Usi ir a + infinito (voy a viajar, vamos a tomar…)",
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
        "label": "Nomini un mezzo di trasporto (en tren, en autobús, a pie…)",
        "kind": "pattern",
        "patterns": [
          [
            "tren|autobús|carro|auto|coche|metro|avión|bicicleta|pie|colectivo|camión|subte"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Este fin de semana voy a visitar Guadalajara con mi familia. Vamos a tomar el tren. La semana que viene voy a viajar a la playa en autobús.",
    "checklist": [
      "Uso ir (voy, vamos) + a + infinito per i progetti.",
      "Uso en con i mezzi (en tren, en autobús) ma a pie."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esi.a1.wt.libre-yo",
    "kind": "free",
    "codes": [],
    "lesson": "esi-a1-u17-final",
    "block": 1,
    "title": "Scrittura libera: parlo di me",
    "instructions": "Scrivi liberamente di te: chi sei, la tua famiglia, la tua giornata, che cosa ti piace e i tuoi progetti. Non c’è una risposta giusta: confronta il tuo testo con il modello e controlla la lista.",
    "prompts": [
      "¿Cómo te llamas?",
      "¿Qué te gusta?",
      "¿Qué vas a hacer este fin de semana?"
    ],
    "glossary": [
      {
        "term": "Londres",
        "meaning": "Londra"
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
        "label": "Consiglio: di’ qualcosa che ti piace (me gusta…, me encanta…)",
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
        "label": "Consiglio: di’ che cosa farai (voy a + infinito)",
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
        "label": "Consiglio: circa 40 parole",
        "kind": "min_words",
        "min": 40,
        "optional": true
      }
    ],
    "model": "¡Hola! Me llamo Ana y soy inglesa, de Londres. Ahora vivo en Bogotá. Soy estudiante y por la tarde trabajo en un negocio. Tengo dos hermanas. Me gusta mucho la música y me encanta bailar. Este fin de semana voy a visitar Cartagena con mis amigos. ¡Vamos a tomar el autobús!",
    "checklist": [
      "Mi presento e parlo della mia famiglia.",
      "Parlo di quello che mi piace con me gusta / me encanta.",
      "Parlo di un progetto con voy a + infinito."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.finde",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a2-u01-l05",
    "title": "Il tuo fine settimana",
    "instructions": "Scrivi dello scorso fine settimana: che cosa hai fatto ogni giorno e con chi. Usa il pretérito indefinido (comí, hice, fui…).",
    "prompts": [
      "¿Qué hiciste el sábado?",
      "¿Y el domingo?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Usi il pretérito indefinido (comí, hice, fui, vi…)",
        "kind": "pattern",
        "patterns": [
          [
            "comí|comió|hablé|habló|miré|miró|terminé|terminó|dormí|durmió|hice|hizo|vi|vio|tomé|tomó|leí|leyó|fui|fue|estuve|estuvo|tuve|tuvo|vine|vino|salí|salió|llegué|llegó|volví|volvió|quedé|quedó|ordené|limpié"
          ]
        ]
      },
      {
        "id": "time",
        "label": "Dici quando (ayer, el sábado, anoche, el fin de semana pasado…)",
        "kind": "pattern",
        "patterns": [
          [
            "ayer|anoche|sábado|domingo|viernes|pasado"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "El sábado por la mañana hice las compras y limpié la casa. Por la noche fui al cine con Martín y vi una película muy divertida. El domingo dormí mucho y comí con mi familia. Todavía no terminé mi libro.",
    "checklist": [
      "Uso il pretérito indefinido: hice, fui, vi, comí.",
      "In America Latina ya / todavía no vanno di solito con il pretérito indefinido: todavía no terminé (in Spagna sentirai anche todavía no he terminado)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.viaje",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a2-u02-l05",
    "title": "Un viaggio",
    "instructions": "Scrivi di un viaggio che hai fatto: dove sei andato, quando sei partito e arrivato, quanto tempo sei rimasto e quando sei tornato.",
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
        "label": "Usi il pretérito indefinido (fui, llegué, me quedé, volví…)",
        "kind": "pattern",
        "patterns": [
          [
            "comí|comió|hablé|habló|miré|miró|terminé|terminó|dormí|durmió|hice|hizo|vi|vio|tomé|tomó|leí|leyó|fui|fue|estuve|estuvo|tuve|tuvo|vine|vino|salí|salió|llegué|llegó|volví|volvió|quedé|quedó|ordené|limpié"
          ]
        ]
      },
      {
        "id": "ago",
        "label": "Dici quando è stato (hace dos años, el año pasado, en julio…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Hace dos años fui a Cusco con mi hermana. Salimos de Lima en avión y llegué al hotel por la noche. Me quedé una semana. Volví en autobús y llegué muy cansado.",
    "checklist": [
      "Racconto i fatti al pretérito indefinido.",
      "Uso hace + tempo per dire quanto tempo fa: hace dos años."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.reserva",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a2-u03-l05",
    "title": "Prenota una camera d’albergo",
    "instructions": "Scrivi a un hotel per prenotare una camera: per quante notti, che tipo di camera e una domanda gentile. Usa usted (il “Lei”).",
    "prompts": [
      "¿Para cuántas noches?"
    ],
    "requirements": [
      {
        "id": "polite",
        "label": "Chiedi con gentilezza (me gustaría, quisiera, ¿podría…?)",
        "kind": "pattern",
        "patterns": [
          [
            "gustaría|quisiera|podría"
          ]
        ]
      },
      {
        "id": "book",
        "label": "Dici che cosa vuoi prenotare (reservar una habitación…)",
        "kind": "pattern",
        "patterns": [
          [
            "reservar"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buenas tardes. Me gustaría reservar una habitación doble para tres noches. ¿El desayuno está incluido? ¿Hay una habitación en el piso cinco? Muchas gracias.",
    "checklist": [
      "Uso le forme di usted: ¿podría…?",
      "Uso me gustaría o quisiera per chiedere con gentilezza."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.infancia",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a2-u04-l05",
    "title": "Quando eri piccolo",
    "instructions": "Descrivi la tua vita da bambino: dove vivevi, com’era il posto e che cosa facevi. Usa l’imperfetto.",
    "prompts": [
      "¿Dónde vivías de chico?",
      "¿Qué hacías generalmente?"
    ],
    "requirements": [
      {
        "id": "imperfect",
        "label": "Usi l’imperfetto (era, tenía, vivía, jugaba, había…)",
        "kind": "pattern",
        "patterns": [
          [
            "era|tenía|vivía|jugaba|había|iba|veía|eran|teníamos|vivíamos|jugábamos"
          ]
        ]
      },
      {
        "id": "habit",
        "label": "Indichi le abitudini (de chico, cuando era chico, generalmente, cada…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Cuando era chica, vivía en un pueblo en el campo. Había una escuela primaria muy chica. Generalmente jugaba con mis amigos en la calle. Cada verano íbamos a la playa con mis abuelos.",
    "checklist": [
      "Descrivo il passato e le mie abitudini con l’imperfetto.",
      "Uso cuando era chico / de chica, generalmente e cada."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.hecho",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a2-u05-l05",
    "title": "Che cos’è successo?",
    "instructions": "Racconta una cosa che ti è successa: descrivi la scena con l’imperfetto e i fatti con il pretérito indefinido. Usa un connettivo come de repente.",
    "prompts": [
      "¿Qué pasó?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Descrivi la scena con l’imperfetto (llovía, estaba…)",
        "kind": "pattern",
        "patterns": [
          [
            "llovía|estaba|había|era|tenía"
          ]
        ]
      },
      {
        "id": "event",
        "label": "Racconti il fatto al pretérito indefinido (alguien me robó…, perdí…)",
        "kind": "pattern",
        "patterns": [
          [
            "comí|comió|hablé|habló|miré|miró|terminé|terminó|dormí|durmió|hice|hizo|vi|vio|tomé|tomó|leí|leyó|fui|fue|estuve|estuvo|tuve|tuvo|vine|vino|salí|salió|llegué|llegó|volví|volvió|quedé|quedó|ordené|limpié|robó|perdí|perdió|llamé"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "Usi un connettivo (de repente, mientras, entonces, por suerte…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ayer por la noche volvía a casa en autobús. Llovía mucho. De repente, alguien me robó la billetera. Tuve mucho miedo. Entonces llamé a la policía. Por suerte, la policía llegó a tiempo.",
    "checklist": [
      "La scena va all’imperfetto e i fatti al pretérito indefinido.",
      "Collego la storia con de repente, entonces e por suerte."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.invitacion",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a2-u06-l05",
    "title": "Un invito",
    "instructions": "Scrivi a un amico per invitarlo a una festa: quando sarà, che cosa ci sarà e dove vi incontrerete.",
    "prompts": [
      "¿Quieres venir el sábado?"
    ],
    "requirements": [
      {
        "id": "invite",
        "label": "Inviti (¿quieres venir…?, te invito a…)",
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
        "label": "Parli del programma (habrá, será, voy a…, vamos a…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola, Lucía! El sábado que viene hago una fiesta en mi casa. ¿Quieres venir? Habrá música y mucha comida. Nos encontramos en la estación a las nueve. ¡Será muy divertido!",
    "checklist": [
      "Invito un amico dandogli del tu: ¿quieres venir…?",
      "Dico che cosa ci sarà con habrá e ir a + infinito."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.pasantia",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a2-u07-l05",
    "title": "Chiedi un tirocinio",
    "instructions": "Scrivi a un’azienda per chiedere un tirocinio: presentati, di’ che cosa studi e da quanto tempo, e che cosa sai fare. Dai del usted.",
    "prompts": [
      "¿Hace cuánto que estudia?"
    ],
    "requirements": [
      {
        "id": "modal",
        "label": "Usi tener que, poder o hay que (tengo que, puedo…)",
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
        "label": "Dici da quanto tempo o da quando (desde hace…, desde…, durante…)",
        "kind": "pattern",
        "patterns": [
          [
            "desde|durante"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buenos días, señora. Me llamo Martín y estudio en la universidad desde hace tres años. Me gustaría hacer una pasantía en su empresa. Puedo trabajar por la tarde. Muchas gracias.",
    "checklist": [
      "Con un’azienda uso usted: su empresa, le mando.",
      "Uso desde hace + tempo per qualcosa che continua ancora."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.salud",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a2-u08-l05",
    "title": "Sei malato",
    "instructions": "Scrivi a un collega per dirgli che non puoi venire al lavoro: che cosa ti fa male, come ti senti e che cosa farai.",
    "prompts": [
      "¿Cómo te sientes?"
    ],
    "requirements": [
      {
        "id": "pain",
        "label": "Dici che cosa ti fa male (me duele la cabeza, me duelen…)",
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
        "label": "Dici come ti senti (me siento…, estoy enfermo…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Hola, Diego. Hoy no puedo ir a la oficina. Me duele mucho la cabeza y tengo fiebre. Me siento muy mal. Voy a tomar un remedio y voy a descansar.",
    "checklist": [
      "Uso me duele + singolare e me duelen + plurale, con el / la (non mi).",
      "Gli aggettivi si accordano: enfermo, enferma."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.comparar",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a2-u09-l05",
    "title": "Confronta prima di comprare",
    "instructions": "Scrivi di quando compri vestiti: confronta due capi (prezzo, qualità), di’ quale scegli e come paghi.",
    "prompts": [
      "¿Cuál es más barata?"
    ],
    "requirements": [
      {
        "id": "compare",
        "label": "Fai confronti (más… que, menos… que, mejor, peor, el más…)",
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
        "label": "Usi una parola degli acquisti (la talla, probarse, con tarjeta, en efectivo…)",
        "kind": "pattern",
        "patterns": [
          [
            "talla|talle|número|probador|tarjeta|efectivo|liquidación"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Busco una chaqueta para el invierno. La chaqueta negra es más cara que la chaqueta azul, pero es mejor. ¡Me la llevo! Pago con tarjeta.",
    "checklist": [
      "Confronto con más / menos + aggettivo + que.",
      "Uso mejor e peor, non más bueno o más malo."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.tecnologia",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a2-u10-l05",
    "title": "Un problema con la tecnologia",
    "instructions": "Scrivi a un amico: di’ che problema ha il tuo computer o il tuo telefono e come vi metterete in contatto. Usa un pronome diretto o indiretto (lo, la, le, les).",
    "prompts": [
      "¿Te funciona la computadora?"
    ],
    "requirements": [
      {
        "id": "pronoun",
        "label": "Usi un pronome prima del verbo (lo llamo, la veo, le escribo, se lo mando…)",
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
        "label": "Parli di tecnologia (la computadora, el celular, la contraseña…)",
        "kind": "pattern",
        "patterns": [
          [
            "computadora|compu|celular|contraseña|mail|mensaje|app|pantalla"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola, Mateo! Mi computadora no funciona. Te escribo desde el celular. No puedo descargar la app de la universidad. ¿Me mandas la contraseña por mensaje, por favor? Te llamo por la noche.",
    "checklist": [
      "Il pronome va prima del verbo coniugato: te llamo, lo mando.",
      "Dico no funciona per “non funziona” (in Argentina sentirai anche no anda)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.pareja",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a2-u11-l05",
    "title": "Una coppia",
    "instructions": "Scrivi come si sono conosciute due persone (tu e il tuo compagno o la tua compagna, i tuoi genitori, degli amici) e com’è la loro relazione adesso. Usa una parola negativa (nunca, nadie, nada, ya no).",
    "prompts": [
      "¿Cómo se conocieron?"
    ],
    "glossary": [
      {
        "term": "Santiago",
        "meaning": "Santiago (Cile)"
      }
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "Usi un verbo riflessivo (nos conocimos, se casaron, nos llevamos bien…)",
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
        "label": "Usi una parola negativa (nunca, nadie, nada, ya no…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mis padres se conocieron en la universidad. Se casaron hace treinta años. Ahora viven juntos en Santiago y se llevan muy bien. Nunca se pelean. ¡Ya no trabajan!",
    "checklist": [
      "Uso se / nos con i verbi riflessivi e reciproci.",
      "Uso bene la doppia negazione: no viene nadie / nadie viene."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.opinion",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-a2-u12-l05",
    "title": "La tua opinione",
    "instructions": "Descrivi un problema nella tua città, al lavoro o a casa, dai la tua opinione e proponi una soluzione.",
    "prompts": [
      "¿Qué te parece?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Dai la tua opinione (creo que, me parece que, para mí…)",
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
        "label": "Proponi una soluzione (deberías, podríamos, si…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Para mí, el problema de mi barrio son los carros. Creo que hay muchos carros en la calle. Sin embargo, hay una solución: podríamos ir en bicicleta. Si llueve, podemos tomar el autobús.",
    "checklist": [
      "Do la mia opinione con creo que, me parece que o para mí.",
      "Faccio proposte con il condizionale: podríamos, deberías."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.libre-finde",
    "kind": "free",
    "codes": [],
    "lesson": "esi-a2-u06-final",
    "block": 1,
    "title": "Scrittura libera: un fine settimana speciale",
    "instructions": "Scrivi di un fine settimana passato (che cosa hai fatto, dove sei andato) e di un programma per il prossimo. Non c’è una risposta giusta: confronta il tuo testo con il modello e ripassa la lista di controllo.",
    "prompts": [
      "¿Qué hiciste el fin de semana pasado?",
      "¿Y el próximo?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Consiglio: racconta il passato (fui, comí, vi…)",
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
        "label": "Consiglio: racconta un programma (voy a…, habrá…, será…)",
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
        "label": "Consiglio: circa 60 parole",
        "kind": "min_words",
        "min": 60,
        "optional": true
      }
    ],
    "model": "El fin de semana pasado fui al campo con mi familia. El sábado comimos con mis abuelos y por la noche miré una película. Mi abuela cocina muy bien y siempre hay mucha comida. El domingo volvimos en tren. El próximo fin de semana es el cumpleaños de mi hermana. Vamos a hacer una fiesta en casa. Habrá mucha música y vamos a bailar. ¡Será muy divertido!",
    "checklist": [
      "Racconto il passato con il pretérito indefinido.",
      "Racconto i programmi con ir a + infinito o con il futuro.",
      "Uso parole di tempo: el fin de semana pasado, el próximo fin de semana."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esi.a2.wt.libre-recuerdo",
    "kind": "free",
    "codes": [],
    "lesson": "esi-a2-u12-final",
    "block": 1,
    "title": "Scrittura libera: un giorno che non dimenticherai",
    "instructions": "Scrivi di un giorno speciale della tua vita: dove eri, com’era, che cosa è successo e che cosa pensi oggi di quel giorno. Non c’è una risposta giusta: confronta il tuo testo con il modello e controlla la lista.",
    "prompts": [
      "¿Dónde estabas?",
      "¿Qué pasó?",
      "¿Qué te parece hoy?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Consiglio: descrivi la scena con l’imperfetto (era, había, llovía…)",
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
        "label": "Consiglio: dai la tua opinione di oggi (creo que, para mí…)",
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
        "label": "Consiglio: circa 70 parole",
        "kind": "min_words",
        "min": 70,
        "optional": true
      }
    ],
    "model": "Mi primer día en Buenos Aires fue hace cinco años. Era verano y había mucho sol. Llegué al aeropuerto por la mañana y estaba muy cansado. De repente, perdí mi billetera. ¡Tuve mucho miedo! Por suerte, estaba en mi maleta. Por la noche, comí con una familia muy simpática en su casa. Después escuché música con sus hijos. Para mí, fue el mejor día de mi viaje. Creo que fue un día muy lindo.",
    "checklist": [
      "Descrivo la scena con l’imperfetto e racconto i fatti con il pretérito indefinido.",
      "Uso dei connettivi: de repente, por suerte.",
      "Finisco con la mia opinione di oggi."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.experiencia",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-b1-u01-l05",
    "title": "Un’esperienza indimenticabile",
    "instructions": "Scrivi di un’esperienza indimenticabile (vera o inventata). Usa il pretérito perfecto per le tue esperienze senza data (he estado, nunca he visto…), poi racconta quando è successa e com’è stata con l’indefinido e un’espressione di tempo (en 2022, el año pasado…).",
    "prompts": [
      "¿Alguna vez has cumplido un sueño?",
      "¿Cuándo fue y qué te sorprendió?"
    ],
    "glossary": [
      {
        "term": "cuy",
        "meaning": "porcellino d’India (piatto tipico del Perù)"
      }
    ],
    "requirements": [
      {
        "id": "perfect",
        "label": "Usi il pretérito perfecto (he visto, he hecho, he estado…)",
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
        "label": "Usi l’indefinido per raccontare che cosa è successo (fui, vi, comí…)",
        "kind": "pattern",
        "patterns": [
          [
            "fui|fue|vi|vio|hice|hizo|comí|comió|conocí|estuve|estuvo|llegué|llegó|volví|cumplí|tuve|sorprendió|sorprendieron|gustó|encantó|salí|viajamos|vimos"
          ]
        ]
      },
      {
        "id": "when",
        "label": "Dici quando è successo (en 2022, el año pasado, hace dos años, en julio…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi sueño siempre fue viajar a Perú. En 2022 fui allá con mi hermana y cumplí mi sueño. Llegué a Cusco en julio y una semana después vimos Machu Picchu al amanecer. Me sorprendió mucho: nunca he visto nada tan bonito en mi vida. También comí cuy por primera vez, pero no me gustó. He hecho muchos viajes, pero este es el mejor de todos.",
    "checklist": [
      "Uso il pretérito perfecto (he visto, he hecho, nunca he…) per le esperienze senza data.",
      "Quando dico quando (en 2022, el año pasado), passo all’indefinido: fui, vi, comí.",
      "Dico come mi sono sentito: me sorprendió, fue inolvidable, me encantó."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.pasatiempo",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-b1-u02-l05",
    "title": "Il mio passatempo",
    "instructions": "Scrivi di uno dei tuoi passatempi (vero o inventato): che cos’è, da quanto tempo lo fai (llevo + tempo + gerundio), che cosa fai di solito (suelo + infinito) e qualcosa che hai smesso, cominciato o ripreso a fare (dejé de, empecé a, volví a).",
    "prompts": [
      "¿Cuál es tu pasatiempo?",
      "¿Desde cuándo lo haces?"
    ],
    "requirements": [
      {
        "id": "llevo",
        "label": "Dici da quanto tempo con llevo + tempo + gerundio (llevo dos años pintando…)",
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
        "label": "Dici che cosa fai di solito con suelo + infinito (suelo entrenar…)",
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
        "label": "Usi desde hace o hace… que (pinto desde hace un año…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi pasatiempo favorito es nadar. Llevo cuatro años nadando en un equipo de Guadalajara. Suelo entrenar tres veces por semana, antes del trabajo. El año pasado dejé de entrenar dos meses por una lesión, pero después volví a nadar. También pinto desde hace un año: cuando pinto, me relajo mucho. ¡Nunca me aburro los fines de semana!",
    "checklist": [
      "Uso llevo + tempo + gerundio (llevo cuatro años nadando) per qualcosa che faccio ancora.",
      "Uso suelo + infinito per le mie abitudini, e desde hace con il presente.",
      "Uso l’indefinido per i cambiamenti: dejé de, volví a, empecé a."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.anecdota",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-b1-u03-l05",
    "title": "Un aneddoto divertente",
    "instructions": "Racconta un aneddoto divertente o sorprendente (vero o inventato): descrivi la scena con l’imperfetto, racconta i fatti con l’indefinido, di’ che cosa era già successo con había + participio e collega la storia con i connettivi. Finisci dicendo com’è andata a finire.",
    "prompts": [
      "¿Qué te pasó?",
      "¿Qué había pasado antes?",
      "¿Qué pasó al final?"
    ],
    "requirements": [
      {
        "id": "pluperfect",
        "label": "Usi il trapassato: había + participio (había olvidado, ya había salido…)",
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
        "label": "Usi un connettivo della narrazione (en ese momento, en cuanto, por fin, al final, de repente…)",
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
        "label": "Usi un verbo della narrazione con il pronome (me di cuenta, me equivoqué, nos reímos…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Hace dos años fui a Bogotá para una entrevista de trabajo. Era muy temprano y yo estaba cansada. En cuanto llegué a la oficina, me di cuenta de que había olvidado el currículum en el hotel. ¡Qué susto! Entonces le dije todo a la señora de la entrevista. Por suerte, ella fue muy simpática y nos reímos mucho. Al final, la entrevista salió muy bien.",
    "checklist": [
      "La scena va all’imperfetto (era, estaba) e i fatti all’indefinido (llegué, dije).",
      "Uso había + participio per qualcosa che era successo prima (había olvidado).",
      "Collego la storia con i connettivi (en cuanto, entonces, al final)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.metas",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-b1-u04-l05",
    "title": "I tuoi obiettivi",
    "instructions": "Scrivi dei tuoi obiettivi per i prossimi anni: che cosa vuoi raggiungere, che cosa farai quando succederà qualcosa (cuando + congiuntivo) e quando succederà (dentro de, algún día). Usa il futuro.",
    "prompts": [
      "¿Cuáles son tus metas?",
      "¿Qué harás cuando termines la universidad?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Usi il futuro semplice (tendré, podré, saldré, viajaré…)",
        "kind": "pattern",
        "patterns": [
          [
            "tendré|tendrá|tendremos|podré|podrá|podremos|saldré|saldremos|sabré|sabremos|pondré|pondremos|haré|haremos|diré|vendré|habrá|será|seré|estaré|iré|iremos|viviré|viviremos|trabajaré|estudiaré|viajaré|viajaremos|ahorraré|buscaré|aprenderé|compraré|lograré|conseguiré|tendrás|podrás"
          ]
        ]
      },
      {
        "id": "cuando",
        "label": "Usi cuando + congiuntivo (cuando tenga…, cuando termine…)",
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
        "label": "Dici quando con dentro de o algún día",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Tengo tres metas para el futuro. Este año ahorraré dinero para un viaje a Cusco. Cuando termine la universidad, buscaré trabajo en una empresa de Lima. Dentro de cinco años tendré mi propio apartamento. Cuando tenga más tiempo, podré aprender a cocinar. ¡Algún día lo voy a lograr todo!",
    "checklist": [
      "Uso il futuro per obiettivi e propositi (ahorraré, tendré, podré).",
      "Dopo cuando uso il congiuntivo, mai il futuro: cuando tenga, cuando termine.",
      "Dico quando con dentro de + tempo o algún día."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.libre-diez-anos",
    "kind": "free",
    "codes": [],
    "lesson": "esi-b1-u04-final",
    "block": 1,
    "title": "Scrittura libera: la tua vita tra dieci anni",
    "instructions": "Immagina la tua vita tra dieci anni: dove vivrai, che cosa farai, con chi sarai e che cosa sarà diverso. Di’ che cosa farai quando succederanno certe cose. Non c’è una risposta giusta: confronta il tuo testo con il modello e ripassa la lista di controllo.",
    "prompts": [
      "¿Dónde vas a vivir dentro de diez años?",
      "¿Qué harás cuando tengas más tiempo?",
      "¿Cuál es tu meta más grande?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Consiglio: usa il futuro (tendré, viviré, podré…)",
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
        "label": "Consiglio: di’ che cosa farai quando succederà qualcosa (cuando tenga…)",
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
        "label": "Consiglio: di’ quando (dentro de…, algún día)",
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
        "label": "Consiglio: circa 80 parole",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Dentro de diez años tendré treinta y cinco años. Creo que viviré en Querétaro, en una casa cerca de un parque, porque allá la vida es más tranquila. Trabajaré en un proyecto grande en mi empresa y podré hablar inglés muy bien. Cuando tenga hijos, saldré menos por la noche, pero viajaré con ellos a la playa todos los veranos. Los domingos haré una comida grande para toda la familia. No sé si voy a lograr todo, pero mi meta es clara: algún día tendré la vida que quiero.",
    "checklist": [
      "Uso il futuro per le previsioni (viviré, trabajaré, tendré).",
      "Uso cuando + congiuntivo per quello che dipende da qualcos’altro (cuando tenga hijos…).",
      "Dico quando (dentro de diez años, algún día) e do un motivo con porque."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.solicitud",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-b1-u05-l05",
    "title": "Un’email formale per candidarti a un lavoro",
    "instructions": "Scrivi un’email formale per candidarti a un lavoro (dati reali o inventati). Comincia con estimado / estimada, di’ perché scrivi (le escribo para…), che cosa hai studiato e che esperienza hai, di’ che cosa speri con espero que + congiuntivo e chiudi con atentamente. Usa usted (il Lei) e non mettere nessun recapito reale.",
    "prompts": [
      "¿Qué puesto quiere solicitar?",
      "¿Qué carrera estudió?",
      "¿Qué espera?"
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
        "label": "Cominci con Estimado o Estimada (Estimada señora:…)",
        "kind": "pattern",
        "patterns": [
          [
            "estimado|estimada|estimados|estimadas"
          ]
        ]
      },
      {
        "id": "purpose",
        "label": "Dici perché scrivi (le escribo para…)",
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
        "label": "Usi un desiderio o una necessità + que (espero que, quiero que, es importante que, es necesario que…)",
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
        "label": "Chiudi con Atentamente",
        "kind": "pattern",
        "patterns": [
          [
            "atentamente"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Estimada señora: Le escribo para solicitar el puesto de recepcionista en su hotel. Estudié la carrera de turismo en Guadalajara y tengo dos años de experiencia con clientes. Hablo inglés y puedo trabajar en el turno de la tarde. Espero que me llame para una entrevista. Muchas gracias por su tiempo. Atentamente, Valeria.",
    "checklist": [
      "Comincio con Estimado / Estimada + i due punti e chiudo con Atentamente.",
      "Uso sempre usted: su hotel, le escribo.",
      "Dopo espero que o es importante que, il verbo è al congiuntivo (llame, pueda, tenga)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.consejos",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-b1-u06-l05",
    "title": "Consigli per chi viene a trovarti",
    "instructions": "Un amico sta per visitare la tua città o il tuo paese (reale o inventato). Scrivi un messaggio con dei consigli: quali posti visitare, che cosa mangiare, dove alloggiare e come comportarsi con educazione. Usa te recomiendo que o te aconsejo que + congiuntivo, e almeno una frase con si + presente.",
    "prompts": [
      "¿Qué lugares me recomiendas?",
      "¿Qué es grosero en tu país?"
    ],
    "requirements": [
      {
        "id": "recommend",
        "label": "Consigli con que + congiuntivo (te recomiendo que, te aconsejo que, es mejor que…)",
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
        "label": "Usi si + presente (si vas…, si te gusta…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola, Emma! ¡Qué bueno: vienes a Oaxaca en noviembre! Te recomiendo que vayas al mercado y que pruebes el mole. Si te gustan las artesanías, puedes regatear un poco, pero es mejor que no pidas precios muy bajos. Para el alojamiento, te aconsejo que hagas la reserva con tiempo, porque hay muchos visitantes por el Día de Muertos. Y es importante saludar cuando entras a una tienda: aquí es muy grosero no saludar. ¡Nos vemos en noviembre!",
    "checklist": [
      "Dopo te recomiendo que, te aconsejo que ed es mejor que, il verbo è al congiuntivo (vayas, pruebes, hagas).",
      "Dopo si, uso il presente, mai il futuro.",
      "Do del tu al mio amico (tú) e chiudo il messaggio in modo amichevole."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.consejos-estres",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-b1-u07-l05",
    "title": "Consigli per un amico stressato",
    "instructions": "Un amico ti racconta che è sfinito e stressato. Scrivigli un messaggio: reagisci a quello che ti racconta, di’ che cosa ti preoccupa e dagli dei consigli con il condizionale.",
    "prompts": [
      "Estoy agotado y tengo mucho estrés. ¿Qué hago?"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "Dai consigli con il condizionale (yo que tú…, yo en tu lugar…, sería mejor…, deberías…)",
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
        "label": "Reagisci con me preocupa que o me alegra que + congiuntivo",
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
        "label": "Parli di un’abitudine sana (el ejercicio, dormir, meditar, la dieta, cuidarte…)",
        "kind": "pattern",
        "patterns": [
          [
            "ejercicio|dormir|duermas|meditar|dieta|cuidarte|caminar|descansar"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola, Luis! Siento mucho que estés agotado. Me preocupa que trabajes tantas horas y que no duermas bien. Yo que tú, hablaría con tu jefe. También sería mejor caminar un poco por la mañana. Y antes de dormir, ¡apaga el celular! ¿Por qué no empiezas a meditar? Cuanto más descansas, mejor te sientes. Un abrazo, Carmen.",
    "checklist": [
      "Dopo yo que tú / yo en tu lugar uso un verbo in -ía (hablaría, descansaría).",
      "Dopo sería mejor uso l’infinito (sería mejor caminar).",
      "Dopo me preocupa que / me alegra que il verbo dell’altra persona è al congiuntivo (trabajes, duermas, estés)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.recomendar-app",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-b1-u08-l05",
    "title": "Consiglia un’app",
    "instructions": "Scrivi per un amico una breve recensione di un’app che usi (reale o inventata): a che cosa serve, che cosa ti piace di più, che cosa non va tanto bene e a chi la consigli. Usa i relativi (que, donde, lo que…).",
    "prompts": [
      "¿Qué app usas todos los días?",
      "¿Qué es lo que más te gusta?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Usi una frase relativa (la app que…, donde…, lo que…, el que / la que…)",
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
        "label": "Usi una parola della tecnologia (descargar, guardar, compartir, la videollamada, el archivo…)",
        "kind": "pattern",
        "patterns": [
          [
            "descargar|descargué|guardar|guarda|compartir|publicar|actualizar|videollamada|videollamadas|archivo|archivos|enlace|usuarios|batería|redes"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Te recomiendo Lingua, una app que uso todos los días. Es una app para aprender idiomas donde hablas por videollamada con usuarios de otros países. Lo que más me gusta es que puedes guardar las lecciones. Lo malo es que no funciona sin internet. Es gratis, pero para tener todas las lecciones pagas cinco dólares al mes. Yo que tú, la descargaría hoy.",
    "checklist": [
      "Non ometto mai que: la app que uso.",
      "Uso donde (senza accento) per i luoghi e lo que per “quello che”.",
      "Se descrivo un’app che sto ancora cercando, uso il congiuntivo: busco una app que sea gratis."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.libre-tecnologia",
    "kind": "free",
    "codes": [],
    "lesson": "esi-b1-u08-final",
    "block": 1,
    "title": "Scrittura libera: la tecnologia nella tua vita",
    "instructions": "Scrivi del ruolo della tecnologia nella tua vita: quali dispositivi e app usi, come resti in contatto con le persone, che cosa pubblichi o condividi sui social e che cosa ti preoccupa della tecnologia. Non c’è una risposta giusta: confronta il tuo testo con il modello e ripassa la lista di controllo.",
    "prompts": [
      "¿Qué apps usas todos los días?",
      "¿Cómo hablas con tu familia y tus amigos?",
      "¿Qué te preocupa de las redes sociales?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Consiglio: descrivi le cose con que, donde o lo que (la app que uso…, lo que más me gusta…)",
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
        "label": "Consiglio: reagisci o da’ la tua opinione (me preocupa que…, me alegra que…, creo que…)",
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
        "label": "Consiglio: circa 90 parole",
        "kind": "min_words",
        "min": 90,
        "optional": true
      }
    ],
    "model": "Uso el celular todo el día. Lo que más uso son las redes sociales y una app donde hablo con mi familia. Todos los domingos hago una videollamada con mis abuelos, que viven en Oaxaca. También uso la computadora para el trabajo: guardo todos mis archivos en la nube y comparto los enlaces con mis compañeros. Me gusta publicar fotos de mis viajes, pero no publico todo. Lo que me preocupa es el tiempo: creo que paso mucho tiempo con el celular, y cuanto más lo uso, peor duermo. Por eso, por la noche lo apago una hora antes de dormir. Ahora busco una app que me ayude a usar menos el celular.",
    "checklist": [
      "Uso que, donde e lo que per unire le mie idee.",
      "Uso il congiuntivo dopo busco una app que… (que me ayude).",
      "Do la mia opinione o dico che cosa mi preoccupa (me preocupa que…, lo que me preocupa es…)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.barrio-ambiente",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-b1-u09-l05",
    "title": "Il tuo quartiere e l’ambiente",
    "instructions": "Scrivi del tuo quartiere (vero o inventato) e dell’ambiente: quali problemi ci sono, che cosa si fa per risolverli (se recicla, se separa…) e che cosa ne pensi. Includi una cosa che pensi e una cosa che non pensi o di cui dubiti (no creo que / dudo que + congiuntivo).",
    "prompts": [
      "¿Qué se hace en tu barrio para proteger el medio ambiente?",
      "¿Crees que es suficiente?"
    ],
    "requirements": [
      {
        "id": "se",
        "label": "Dici che cosa si fa con se + verbo (se recicla, se separa, se venden…)",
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
        "label": "Dici che cosa non pensi o di che cosa dubiti (no creo que… / dudo que…)",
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
        "label": "Dopo usi un congiuntivo (sea, haya, cambie, recicle, haga…)",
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
        "label": "Usi parole sull’ambiente (la basura, el reciclaje, la contaminación, el plástico…)",
        "kind": "pattern",
        "patterns": [
          [
            "basura|reciclaje|contaminación|plástico|energía|bosque|naturaleza|reciclar|ambiente"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Vivo en un barrio de Monterrey. El problema más grande es la basura: hay mucha en las calles. En mi casa se separa la basura y los sábados se reciclan el papel y el plástico. El año pasado, el bosque del barrio también fue limpiado por los voluntarios. Creo que la comunidad está haciendo mucho. Sin embargo, no creo que sea suficiente, porque se usa mucho plástico. Dudo que la ciudad haga algo pronto, por eso los vecinos tenemos que hacer algo.",
    "checklist": [
      "Uso se + verbo, e il verbo si accorda con il nome: se recicla el papel, se reciclan las botellas.",
      "Dopo creo que uso l’indicativo (es); dopo no creo que / dudo que, il congiuntivo (sea, haga).",
      "Collego le mie idee con también, sin embargo e por eso."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.lo-que-te-dijeron",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-b1-u10-l05",
    "title": "Che cosa ti hanno detto",
    "instructions": "Pensa a una conversazione recente (vera o inventata) con un amico, un parente o qualcuno del lavoro. Riferisci che cosa ti ha detto la persona, che cosa ti ha chiesto e che cosa ti ha chiesto di fare. Sposta i verbi indietro nel tempo (es → era, va a → iba a).",
    "prompts": [
      "¿Qué te contó?",
      "¿Qué te preguntó y qué te pidió?"
    ],
    "requirements": [
      {
        "id": "reported",
        "label": "Riferisci che cosa ha detto qualcuno (dijo que, explicó que, contó que…)",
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
        "label": "Sposti un verbo indietro nel tempo (era, estaba, tenía, iba a, vendría…)",
        "kind": "pattern",
        "patterns": [
          [
            "era|estaba|tenía|iba|iban|vendría|podía|podías|había"
          ]
        ]
      },
      {
        "id": "question",
        "label": "Riferisci una domanda (me preguntó si… / me preguntó dónde…)",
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
        "label": "Riferisci una richiesta con pidió que + congiuntivo (me pidió que la llame…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ayer hablé con mi amiga Sofía por teléfono. Me contó que estaba muy contenta porque tenía un trabajo nuevo. Explicó que el trabajo era en un periódico de Guadalajara y que iba a ser periodista. Me preguntó si iba a ir a Guadalajara en diciembre. Le dije que sí. También me pidió que la llame el domingo. Según ella, Guadalajara es muy bonita en diciembre.",
    "checklist": [
      "Uso dijo que, explicó que o contó que, e sposto il verbo indietro (es → era, va a → iba a).",
      "Riferisco una domanda con preguntó si (sì / no) o con dónde, cuándo… (con l’accento).",
      "Dopo pidió que uso il congiuntivo (que la llame, que le mande…)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.opinion",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-b1-u11-l05",
    "title": "La tua opinione",
    "instructions": "Dai la tua opinione su un tema (lavorare da casa, vivere in città o in campagna, i cellulari a tavola…). Dai un argomento per ciascun lato con por un lado / por otro lado, prendi posizione e di’ che cosa faresti se le cose fossero diverse (si tuviera…, si pudiera…).",
    "prompts": [
      "¿Trabajar desde casa o en la oficina?",
      "¿Qué harías tú si pudieras?"
    ],
    "requirements": [
      {
        "id": "one-hand",
        "label": "Dai un primo argomento con por un lado",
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
        "label": "Dai un secondo argomento con por otro lado o en cambio",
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
        "label": "Immagini una situazione irreale con si + tuviera, pudiera, fuera, estuviera…",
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
        "label": "Dici che cosa faresti con il condizionale (iría, haría, sería, trabajaría…)",
        "kind": "pattern",
        "patterns": [
          [
            "iría|haría|sería|tendría|podría|viviría|trabajaría|hablaría|diría|dormiría|iríamos|haríamos|trabajaríamos|podríamos|preferiría"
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Para mí, trabajar desde casa es una buena solución. Por un lado, no tienes que tomar el autobús y tienes más tiempo para tu familia. Por otro lado, casi no hablas con tu equipo y te sientes muy solo. Mi hermana, en cambio, prefiere la oficina. Yo no estoy en contra de la oficina, pero si pudiera, trabajaría tres días en casa. Si tuviera más tiempo, iría al gimnasio todas las mañanas.",
    "checklist": [
      "Apro il primo argomento con por un lado e il secondo con por otro lado.",
      "Dopo si uso il congiuntivo imperfetto (tuviera, pudiera, fuera), mai il condizionale.",
      "Dico che cosa farei con il condizionale: iría, haría, trabajaría."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.queja-formal",
    "kind": "guided",
    "codes": [],
    "lesson": "esi-b1-u12-l05",
    "title": "Un reclamo formale",
    "instructions": "Scrivi un reclamo formale a un negozio, un hotel o un’azienda (inventa i dettagli; niente nomi, indirizzi o contatti reali). Usa usted / ustedes, spiega il problema e perché è successo, ammetti un fatto con aunque o a pesar de, e di’ che cosa vuoi.",
    "prompts": [
      "¿Qué problema tuvo?",
      "¿Qué solicita?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Apri in modo formale (Estimados señores:, Estimada señora…)",
        "kind": "pattern",
        "patterns": [
          [
            "estimado|estimada|estimados|estimadas"
          ]
        ]
      },
      {
        "id": "complaint",
        "label": "Dici perché scrivi (les escribo para quejarme de…, una queja…)",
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
        "label": "Dai una causa o una conseguenza (ya que, por lo tanto)",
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
        "label": "Ammetti un fatto con aunque o a pesar de",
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
        "label": "Dici che cosa vuoi (solicito un reembolso, prefiero…, quisiera…)",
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
        "label": "Chiudi con un punto, un punto esclamativo o un punto interrogativo",
        "kind": "end_punctuation"
      }
    ],
    "model": "Estimados señores: Les escribo para quejarme de una computadora que compré en su tienda el mes pasado. Aunque es nueva, la pantalla llegó dañada y no funciona. Ya que tiene un año de garantía, llamé al servicio al cliente dos veces, pero nadie resolvió el problema. Por lo tanto, solicito un reembolso de todo el dinero. Muchas gracias.",
    "checklist": [
      "Uso usted / ustedes dall’inizio alla fine (les escribo, su tienda).",
      "Comincio con Estimados señores: e posso chiudere con Atentamente prima del mio nome.",
      "Uso aunque + un verbo coniugato, e a pesar de + un nome o un infinito."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esi.b1.wt.libre-problema",
    "kind": "free",
    "codes": [],
    "lesson": "esi-b1-u12-final",
    "block": 1,
    "title": "Scrittura libera: un problema che hai risolto",
    "instructions": "Scrivi di un problema che hai avuto (con un acquisto, un viaggio, un vicino, al lavoro…): che cosa è successo, perché, che cosa hai fatto e come si è risolto alla fine. Non c’è una risposta giusta: confronta il tuo testo con il modello e ripassa la lista di controllo.",
    "prompts": [
      "¿Qué pasó?",
      "¿Cómo se resolvió el problema?"
    ],
    "requirements": [
      {
        "id": "connectors",
        "label": "Consiglio: collega le tue idee (ya que, por lo tanto, aunque, a pesar de)",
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
        "label": "Consiglio: ipotizza una causa (a lo mejor, quizás, seguramente)",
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
        "label": "Consiglio: circa 80 parole",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "El año pasado tuve un problema con un vuelo a Bogotá. Llegué al aeropuerto muy temprano, pero el vuelo no salió. A lo mejor fue por la tormenta, pero nadie nos dijo nada. Aunque estuve cinco horas en el aeropuerto, no había otro vuelo. Por lo tanto, llamé al servicio al cliente para reclamar un reembolso. Ya que tenía mi boleto, la empresa me devolvió todo el dinero en una semana. A pesar del susto, al final todo salió bien. Para mí, es importante reclamar con respeto.",
    "checklist": [
      "Racconto i fatti al pretérito indefinido e descrivo la situazione all’imperfetto.",
      "Spiego cause e conseguenze con ya que e por lo tanto.",
      "Finisco dicendo come si è risolto il problema e che cosa ho imparato."
    ]
  }
];
