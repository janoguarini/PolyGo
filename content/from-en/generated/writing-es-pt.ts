// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const ES_FROM_PT_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esp.a1.wt.presentacion",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a1-u02-l05",
    "title": "Apresente-se",
    "instructions": "Apresente-se em espanhol (com dados reais ou inventados): cumprimente, diga o seu nome, a sua nacionalidade, onde mora e que língua fala.",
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
        "meaning": "Cidade do México"
      }
    ],
    "requirements": [
      {
        "id": "name",
        "label": "Você diz o seu nome (me llamo…)",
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
        "label": "Você diz de onde é ou onde mora (soy de… / vivo en…)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola! Me llamo Emma. Soy estadounidense, de Chicago. Vivo en Ciudad de México y soy estudiante. Hablo inglés y también un poco de español.",
    "checklist": [
      "Começo com um cumprimento.",
      "Uso soy para a minha nacionalidade e vivo en para a minha cidade.",
      "As nacionalidades mudam no feminino: italiano → italiana."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esp.a1.wt.familia",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a1-u04-l05",
    "title": "A sua família",
    "instructions": "Apresente a sua família: quem são, como se chamam e quantos anos têm. Use mi e mis.",
    "prompts": [
      "¿Cómo se llama tu mamá?",
      "¿Tienes hermanos?"
    ],
    "requirements": [
      {
        "id": "possessive",
        "label": "Você usa mi ou mis (mi papá, mis hermanos…)",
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
        "label": "Você diz como alguém se chama (se llama…)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi papá se llama Juan y mi mamá se llama Ana. Tengo un hermano y una hermana. Mi hermana se llama Sofía y tiene doce años. También tengo un perro.",
    "checklist": [
      "Uso mi com uma pessoa e mis com mais de uma, sem artigo antes.",
      "Para a idade uso tener: tiene doce años."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esp.a1.wt.casa",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a1-u06-l05",
    "title": "Sua casa",
    "instructions": "Descreva sua casa ou apartamento: que cômodos tem, o que tem neles e onde as coisas estão.",
    "prompts": [
      "¿Qué hay en tu dormitorio?",
      "¿Dónde está la cama?"
    ],
    "requirements": [
      {
        "id": "there-is",
        "label": "Você diz o que tem com hay (ou no hay)",
        "kind": "pattern",
        "patterns": [
          [
            "hay"
          ]
        ]
      },
      {
        "id": "location",
        "label": "Você diz onde algo está com está (está al lado de…)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Vivo en un apartamento. Hay una sala, una cocina y dos dormitorios. En mi dormitorio hay una cama y una mesa. La mesa está al lado de la ventana.",
    "checklist": [
      "Uso hay para dizer o que tem (hay una cama).",
      "Uso está para dizer onde algo está (la mesa está…)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esp.a1.wt.dia",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a1-u08-l05",
    "title": "Seu dia",
    "instructions": "Descreva um dia normal: o que você faz de manhã, à tarde e à noite. Ponha as ações em ordem com primero e después.",
    "prompts": [
      "¿Qué haces por la mañana?",
      "¿Y por la noche?"
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "Você usa um verbo com me (me levanto, me acuesto)",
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
        "label": "Você põe as coisas em ordem com primero ou después",
        "kind": "pattern",
        "patterns": [
          [
            "primero|después"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Todos los días me levanto por la mañana. Primero tomo un café con leche. Después trabajo. Por la noche miro la tele y me acuesto.",
    "checklist": [
      "Uso yo + verbos no presente (trabajo, miro).",
      "Organizo o meu dia com primero, después, por la mañana e por la noche."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esp.a1.wt.gustos",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a1-u11-l05",
    "title": "Seu tempo livre",
    "instructions": "Diga o que você gosta e o que não gosta de fazer no seu tempo livre. Lembre-se: me gusta el fútbol (com artigo e sem “de”), me gustan los libros (plural).",
    "prompts": [
      "¿Te gusta el fútbol?",
      "¿Qué haces en tu tiempo libre?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Você diz do que gosta (me gusta, me encanta, prefiero…)",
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
        "label": "Você menciona uma atividade (jugar al fútbol, leer, bailar, viajar…)",
        "kind": "pattern",
        "patterns": [
          [
            "jugar|juego|leer|bailar|viajar|cocinar|salir"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Me gusta mucho el fútbol. Los sábados juego con mis amigos. También me encanta la música. No me gusta para nada cocinar.",
    "checklist": [
      "Uso me gusta com uma coisa ou um verbo, e me gustan com coisas no plural.",
      "Mantenho o artigo: me gusta el fútbol."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esp.a1.wt.compras",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a1-u12-l05",
    "title": "Numa loja",
    "instructions": "Escreva o que você diz a um vendedor: diga o que está procurando, pergunte o preço e reaja.",
    "prompts": [
      "¿Qué busca?",
      "¿Cuánto cuesta?"
    ],
    "requirements": [
      {
        "id": "looking",
        "label": "Você diz o que está procurando (busco…)",
        "kind": "pattern",
        "patterns": [
          [
            "busco"
          ]
        ]
      },
      {
        "id": "question",
        "label": "Você faz uma pergunta (¿cuánto cuesta?, ¿cuál…?, ¿por qué…?)",
        "kind": "pattern",
        "patterns": [
          [
            "cuánto|cuál|qué|por|cómo|quién"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buenas tardes, señora. Busco una mochila azul. ¿Cuánto cuesta? ¡Es muy cara! ¿Hay una mochila barata?",
    "checklist": [
      "Cumprimento o vendedor com educação.",
      "Abro e fecho as minhas perguntas: ¿cuánto cuesta?"
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esp.a1.wt.trabajo",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a1-u13-l05",
    "title": "Seu trabalho",
    "instructions": "Diga o que você faz (trabalho ou estudos), onde, e a que horas começa e termina. Fale também de alguém da sua família.",
    "prompts": [
      "¿A qué te dedicas?"
    ],
    "requirements": [
      {
        "id": "job",
        "label": "Você diz uma profissão sem artigo (soy profesor, es médica…)",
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
        "label": "Você diz onde trabalha ou estuda (trabajo en… / estudio en…)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Soy profesora y trabajo en una escuela. Empiezo a las ocho y termino a las dos. Mi hermano es médico. Él trabaja en un hospital.",
    "checklist": [
      "Digo a minha profissão sem un nem una: soy profesora.",
      "Uso a forma feminina quando for o caso: médica, ingeniera."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esp.a1.wt.persona",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a1-u14-l05",
    "title": "Descreva alguém",
    "instructions": "Descreva um amigo ou alguém da sua família: a aparência e como ele é. Diga como ele está hoje com estar.",
    "prompts": [
      "¿Cómo es?"
    ],
    "requirements": [
      {
        "id": "ser",
        "label": "Você descreve com es + adjetivo (es alto, es simpática…)",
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
        "label": "Você menciona o cabelo ou os olhos (tiene el pelo… / los ojos…)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi amigo Diego es alto y flaco. Tiene el pelo corto y los ojos verdes. Es muy simpático y divertido. Hoy está cansado.",
    "checklist": [
      "Uso ser para como alguém é e estar para como está agora.",
      "Os adjetivos concordam: alto, alta, altos."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esp.a1.wt.planes",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a1-u17-l05",
    "title": "Seus planos",
    "instructions": "Escreva sobre os seus planos para o fim de semana ou as férias: aonde você vai, com quem e como vai viajar.",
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
        "label": "Você usa ir a + infinitivo (voy a viajar, vamos a tomar…)",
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
        "label": "Você menciona um meio de transporte (en tren, en autobús, a pie…)",
        "kind": "pattern",
        "patterns": [
          [
            "tren|autobús|carro|auto|coche|metro|avión|bicicleta|pie|colectivo|camión|subte"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Este fin de semana voy a visitar Guadalajara con mi familia. Vamos a tomar el tren. La semana que viene voy a viajar a la playa en autobús.",
    "checklist": [
      "Eu uso ir (voy, vamos) + a + infinitivo para os planos.",
      "Eu uso en com veículos (en tren, en autobús), mas a pie."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 900,
    "id": "esp.a1.wt.libre-yo",
    "kind": "free",
    "codes": [],
    "lesson": "esp-a1-u17-final",
    "block": 1,
    "title": "Escrita livre: sobre mim",
    "instructions": "Escreva livremente sobre você: quem você é, sua família, seu dia, do que você gosta e seus planos. Não existe resposta certa: compare o seu texto com o modelo e confira a lista.",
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
        "label": "Dica: diga algo de que você gosta (me gusta…, me encanta…)",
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
        "label": "Dica: diga o que você vai fazer (voy a + infinitivo)",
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
        "label": "Dica: umas 40 palavras",
        "kind": "min_words",
        "min": 40,
        "optional": true
      }
    ],
    "model": "¡Hola! Me llamo Ana y soy inglesa, de Londres. Ahora vivo en Bogotá. Soy estudiante y por la tarde trabajo en un negocio. Tengo dos hermanas. Me gusta mucho la música y me encanta bailar. Este fin de semana voy a visitar Cartagena con mis amigos. ¡Vamos a tomar el autobús!",
    "checklist": [
      "Eu me apresento e falo da minha família.",
      "Eu falo do que gosto com me gusta / me encanta.",
      "Eu falo de um plano com voy a + infinitivo."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.finde",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a2-u01-l05",
    "title": "Seu fim de semana",
    "instructions": "Escreva sobre o fim de semana passado: o que você fez em cada dia e com quem. Use o pretérito indefinido (comí, hice, fui…).",
    "prompts": [
      "¿Qué hiciste el sábado?",
      "¿Y el domingo?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Você usa o pretérito indefinido (comí, hice, fui, vi…)",
        "kind": "pattern",
        "patterns": [
          [
            "comí|comió|hablé|habló|miré|miró|terminé|terminó|dormí|durmió|hice|hizo|vi|vio|tomé|tomó|leí|leyó|fui|fue|estuve|estuvo|tuve|tuvo|vine|vino|salí|salió|llegué|llegó|volví|volvió|quedé|quedó|ordené|limpié"
          ]
        ]
      },
      {
        "id": "time",
        "label": "Você diz quando (ayer, el sábado, anoche, el fin de semana pasado…)",
        "kind": "pattern",
        "patterns": [
          [
            "ayer|anoche|sábado|domingo|viernes|pasado"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "El sábado por la mañana hice las compras y limpié la casa. Por la noche fui al cine con Martín y vi una película muy divertida. El domingo dormí mucho y comí con mi familia. Todavía no terminé mi libro.",
    "checklist": [
      "Eu uso o pretérito indefinido: hice, fui, vi, comí.",
      "Na América Latina, ya / todavía no costumam ir com o pretérito indefinido: todavía no terminé (na Espanha você também vai ouvir todavía no he terminado)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.viaje",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a2-u02-l05",
    "title": "Uma viagem",
    "instructions": "Escreva sobre uma viagem que você fez: aonde foi, quando saiu e chegou, quanto tempo ficou e quando voltou.",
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
        "label": "Você usa o pretérito indefinido (fui, llegué, me quedé, volví…)",
        "kind": "pattern",
        "patterns": [
          [
            "comí|comió|hablé|habló|miré|miró|terminé|terminó|dormí|durmió|hice|hizo|vi|vio|tomé|tomó|leí|leyó|fui|fue|estuve|estuvo|tuve|tuvo|vine|vino|salí|salió|llegué|llegó|volví|volvió|quedé|quedó|ordené|limpié"
          ]
        ]
      },
      {
        "id": "ago",
        "label": "Você diz quando foi (hace dos años, el año pasado, en julio…)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Hace dos años fui a Cusco con mi hermana. Salimos de Lima en avión y llegué al hotel por la noche. Me quedé una semana. Volví en autobús y llegué muy cansado.",
    "checklist": [
      "Eu conto os acontecimentos no pretérito indefinido.",
      "Eu uso hace + tempo para dizer há quanto tempo: hace dos años."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.reserva",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a2-u03-l05",
    "title": "Reserve um quarto de hotel",
    "instructions": "Escreva para um hotel para reservar um quarto: quantas noites, que tipo de quarto e uma pergunta educada. Use usted.",
    "prompts": [
      "¿Para cuántas noches?"
    ],
    "requirements": [
      {
        "id": "polite",
        "label": "Você pede com educação (me gustaría, quisiera, ¿podría…?)",
        "kind": "pattern",
        "patterns": [
          [
            "gustaría|quisiera|podría"
          ]
        ]
      },
      {
        "id": "book",
        "label": "Você diz o que quer reservar (reservar una habitación…)",
        "kind": "pattern",
        "patterns": [
          [
            "reservar"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buenas tardes. Me gustaría reservar una habitación doble para tres noches. ¿El desayuno está incluido? ¿Hay una habitación en el piso cinco? Muchas gracias.",
    "checklist": [
      "Eu uso as formas de usted: ¿podría…?",
      "Eu uso me gustaría ou quisiera para pedir com educação."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.infancia",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a2-u04-l05",
    "title": "Quando você era criança",
    "instructions": "Descreva sua vida quando você era criança: onde morava, como era o lugar e o que costumava fazer. Use o imperfeito.",
    "prompts": [
      "¿Dónde vivías de chico?",
      "¿Qué hacías generalmente?"
    ],
    "requirements": [
      {
        "id": "imperfect",
        "label": "Você usa o imperfeito (era, tenía, vivía, jugaba, había…)",
        "kind": "pattern",
        "patterns": [
          [
            "era|tenía|vivía|jugaba|había|iba|veía|eran|teníamos|vivíamos|jugábamos"
          ]
        ]
      },
      {
        "id": "habit",
        "label": "Você marca os hábitos (de chico, cuando era chico, generalmente, cada…)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Cuando era chica, vivía en un pueblo en el campo. Había una escuela primaria muy chica. Generalmente jugaba con mis amigos en la calle. Cada verano íbamos a la playa con mis abuelos.",
    "checklist": [
      "Descrevo o passado e meus hábitos com o imperfeito.",
      "Uso cuando era chico / de chica, generalmente e cada."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.hecho",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a2-u05-l05",
    "title": "O que aconteceu?",
    "instructions": "Conte algo que aconteceu com você: descreva o cenário com o imperfeito e os fatos com o pretérito indefinido. Use um conector como de repente.",
    "prompts": [
      "¿Qué pasó?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Você descreve o cenário com o imperfeito (llovía, estaba…)",
        "kind": "pattern",
        "patterns": [
          [
            "llovía|estaba|había|era|tenía"
          ]
        ]
      },
      {
        "id": "event",
        "label": "Você conta o fato no pretérito indefinido (alguien me robó…, perdí…)",
        "kind": "pattern",
        "patterns": [
          [
            "comí|comió|hablé|habló|miré|miró|terminé|terminó|dormí|durmió|hice|hizo|vi|vio|tomé|tomó|leí|leyó|fui|fue|estuve|estuvo|tuve|tuvo|vine|vino|salí|salió|llegué|llegó|volví|volvió|quedé|quedó|ordené|limpié|robó|perdí|perdió|llamé"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "Você usa um conector (de repente, mientras, entonces, por suerte…)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ayer por la noche volvía a casa en autobús. Llovía mucho. De repente, alguien me robó la billetera. Tuve mucho miedo. Entonces llamé a la policía. Por suerte, la policía llegó a tiempo.",
    "checklist": [
      "O cenário vai no imperfeito e os fatos no pretérito indefinido.",
      "Ligo a história com de repente, entonces e por suerte."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.invitacion",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a2-u06-l05",
    "title": "Um convite",
    "instructions": "Escreva para um amigo convidando-o para uma festa: quando é, o que vai ter e onde vocês vão se encontrar.",
    "prompts": [
      "¿Quieres venir el sábado?"
    ],
    "requirements": [
      {
        "id": "invite",
        "label": "Você convida (¿quieres venir…?, te invito a…)",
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
        "label": "Você fala do plano (habrá, será, voy a…, vamos a…)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola, Lucía! El sábado que viene hago una fiesta en mi casa. ¿Quieres venir? Habrá música y mucha comida. Nos encontramos en la estación a las nueve. ¡Será muy divertido!",
    "checklist": [
      "Convido um amigo com tú: ¿quieres venir…?",
      "Digo o que vai ter com habrá e ir a + infinitivo."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.pasantia",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a2-u07-l05",
    "title": "Pedir um estágio",
    "instructions": "Escreva para uma empresa pedindo um estágio: apresente-se, diga o que estuda e há quanto tempo, e o que você pode fazer. Use usted.",
    "prompts": [
      "¿Hace cuánto que estudia?"
    ],
    "requirements": [
      {
        "id": "modal",
        "label": "Você usa tener que, poder ou hay que (tengo que, puedo…)",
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
        "label": "Você diz há quanto tempo ou desde quando (desde hace…, desde…, durante…)",
        "kind": "pattern",
        "patterns": [
          [
            "desde|durante"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buenos días, señora. Me llamo Martín y estudio en la universidad desde hace tres años. Me gustaría hacer una pasantía en su empresa. Puedo trabajar por la tarde. Muchas gracias.",
    "checklist": [
      "Uso usted com uma empresa: su empresa, le mando.",
      "Uso desde hace + tempo para algo que ainda continua."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.salud",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a2-u08-l05",
    "title": "Você está doente",
    "instructions": "Escreva para um colega de trabalho dizendo que você não pode ir trabalhar: o que dói, como você se sente e o que vai fazer.",
    "prompts": [
      "¿Cómo te sientes?"
    ],
    "requirements": [
      {
        "id": "pain",
        "label": "Você diz o que dói (me duele la cabeza, me duelen…)",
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
        "label": "Você diz como se sente (me siento…, estoy enfermo…)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Hola, Diego. Hoy no puedo ir a la oficina. Me duele mucho la cabeza y tengo fiebre. Me siento muy mal. Voy a tomar un remedio y voy a descansar.",
    "checklist": [
      "Uso me duele + singular e me duelen + plural, com el / la (não mi).",
      "Os adjetivos concordam: enfermo, enferma."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.comparar",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a2-u09-l05",
    "title": "Compare antes de comprar",
    "instructions": "Escreva sobre comprar roupas: compare duas peças (preço, qualidade), diga qual você escolhe e como paga.",
    "prompts": [
      "¿Cuál es más barata?"
    ],
    "requirements": [
      {
        "id": "compare",
        "label": "Você compara (más… que, menos… que, mejor, peor, el más…)",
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
        "label": "Você usa uma palavra de compras (la talla, probarse, con tarjeta, en efectivo…)",
        "kind": "pattern",
        "patterns": [
          [
            "talla|talle|número|probador|tarjeta|efectivo|liquidación"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Busco una chaqueta para el invierno. La chaqueta negra es más cara que la chaqueta azul, pero es mejor. ¡Me la llevo! Pago con tarjeta.",
    "checklist": [
      "Comparo com más / menos + adjetivo + que.",
      "Uso mejor e peor, não más bueno nem más malo."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.tecnologia",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a2-u10-l05",
    "title": "Um problema com a tecnologia",
    "instructions": "Escreva para um amigo: diga qual é o problema do seu computador ou celular e como vocês vão se falar. Use um pronome objeto (lo, la, le, les).",
    "prompts": [
      "¿Te funciona la computadora?"
    ],
    "requirements": [
      {
        "id": "pronoun",
        "label": "Você usa um pronome antes do verbo (lo llamo, la veo, le escribo, se lo mando…)",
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
        "label": "Você menciona tecnologia (la computadora, el celular, la contraseña…)",
        "kind": "pattern",
        "patterns": [
          [
            "computadora|compu|celular|contraseña|mail|mensaje|app|pantalla"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola, Mateo! Mi computadora no funciona. Te escribo desde el celular. No puedo descargar la app de la universidad. ¿Me mandas la contraseña por mensaje, por favor? Te llamo por la noche.",
    "checklist": [
      "O pronome vai antes do verbo conjugado: te llamo, lo mando.",
      "Digo no funciona para “não funciona” (na Argentina você também vai ouvir no anda)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.pareja",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a2-u11-l05",
    "title": "Um casal",
    "instructions": "Escreva como duas pessoas se conheceram (você e seu parceiro ou parceira, seus pais, uns amigos) e como é a relação delas agora. Use uma palavra negativa (nunca, nadie, nada, ya no).",
    "prompts": [
      "¿Cómo se conocieron?"
    ],
    "glossary": [
      {
        "term": "Santiago",
        "meaning": "Santiago (Chile)"
      }
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "Você usa um verbo pronominal (nos conocimos, se casaron, nos llevamos bien…)",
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
        "label": "Você usa uma palavra negativa (nunca, nadie, nada, ya no…)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mis padres se conocieron en la universidad. Se casaron hace treinta años. Ahora viven juntos en Santiago y se llevan muy bien. Nunca se pelean. ¡Ya no trabajan!",
    "checklist": [
      "Uso se / nos com os verbos pronominais e recíprocos.",
      "Uso bem a dupla negação: no viene nadie / nadie viene."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.opinion",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-a2-u12-l05",
    "title": "A sua opinião",
    "instructions": "Descreva um problema da sua cidade, do trabalho ou de casa, dê a sua opinião e sugira uma solução.",
    "prompts": [
      "¿Qué te parece?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Você dá a sua opinião (creo que, me parece que, para mí…)",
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
        "label": "Você sugere uma solução (deberías, podríamos, si…)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Para mí, el problema de mi barrio son los carros. Creo que hay muchos carros en la calle. Sin embargo, hay una solución: podríamos ir en bicicleta. Si llueve, podemos tomar el autobús.",
    "checklist": [
      "Dou a minha opinião com creo que, me parece que ou para mí.",
      "Faço sugestões com o condicional: podríamos, deberías."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.libre-finde",
    "kind": "free",
    "codes": [],
    "lesson": "esp-a2-u06-final",
    "block": 1,
    "title": "Escrita livre: um fim de semana especial",
    "instructions": "Escreva sobre um fim de semana no passado (o que você fez, aonde foi) e um plano para o próximo. Não existe resposta certa: compare seu texto com o modelo e confira a lista.",
    "prompts": [
      "¿Qué hiciste el fin de semana pasado?",
      "¿Y el próximo?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Dica: conte o passado (fui, comí, vi…)",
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
        "label": "Dica: conte um plano (voy a…, habrá…, será…)",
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
        "label": "Dica: umas 60 palavras",
        "kind": "min_words",
        "min": 60,
        "optional": true
      }
    ],
    "model": "El fin de semana pasado fui al campo con mi familia. El sábado comimos con mis abuelos y por la noche miré una película. Mi abuela cocina muy bien y siempre hay mucha comida. El domingo volvimos en tren. El próximo fin de semana es el cumpleaños de mi hermana. Vamos a hacer una fiesta en casa. Habrá mucha música y vamos a bailar. ¡Será muy divertido!",
    "checklist": [
      "Conto o passado com o pretérito indefinido.",
      "Conto os planos com ir a + infinitivo ou o futuro.",
      "Uso palavras de tempo: el fin de semana pasado, el próximo fin de semana."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "esp.a2.wt.libre-recuerdo",
    "kind": "free",
    "codes": [],
    "lesson": "esp-a2-u12-final",
    "block": 1,
    "title": "Escrita livre: um dia inesquecível",
    "instructions": "Escreva sobre um dia especial da sua vida: onde você estava, como foi, o que aconteceu e o que você pensa desse dia hoje. Não tem resposta certa: compare o seu texto com o modelo e confira a lista.",
    "prompts": [
      "¿Dónde estabas?",
      "¿Qué pasó?",
      "¿Qué te parece hoy?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Dica: descreva a cena com o pretérito imperfeito (era, había, llovía…)",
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
        "label": "Dica: dê a sua opinião de hoje (creo que, para mí…)",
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
        "label": "Dica: umas 70 palavras",
        "kind": "min_words",
        "min": 70,
        "optional": true
      }
    ],
    "model": "Mi primer día en Buenos Aires fue hace cinco años. Era verano y había mucho sol. Llegué al aeropuerto por la mañana y estaba muy cansado. De repente, perdí mi billetera. ¡Tuve mucho miedo! Por suerte, estaba en mi maleta. Por la noche, comí con una familia muy simpática en su casa. Después escuché música con sus hijos. Para mí, fue el mejor día de mi viaje. Creo que fue un día muy lindo.",
    "checklist": [
      "Descrevo a cena com o pretérito imperfeito e conto os fatos com o pretérito indefinido.",
      "Uso conectores: de repente, por suerte.",
      "Termino com a minha opinião de hoje."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.experiencia",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-b1-u01-l05",
    "title": "Uma experiência inesquecível",
    "instructions": "Escreva sobre uma experiência inesquecível (real ou inventada). Use o perfeito composto para as suas experiências sem data (he estado, nunca he visto…) e depois conte quando aconteceu e como foi com o pretérito indefinido e uma expressão de tempo (en 2022, el año pasado…).",
    "prompts": [
      "¿Alguna vez has cumplido un sueño?",
      "¿Cuándo fue y qué te sorprendió?"
    ],
    "glossary": [
      {
        "term": "cuy",
        "meaning": "porquinho-da-índia (prato típico do Peru)"
      }
    ],
    "requirements": [
      {
        "id": "perfect",
        "label": "Você usa o perfeito composto (he visto, he hecho, he estado…)",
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
        "label": "Você usa o pretérito indefinido para contar o que aconteceu (fui, vi, comí…)",
        "kind": "pattern",
        "patterns": [
          [
            "fui|fue|vi|vio|hice|hizo|comí|comió|conocí|estuve|estuvo|llegué|llegó|volví|cumplí|tuve|sorprendió|sorprendieron|gustó|encantó|salí|viajamos|vimos"
          ]
        ]
      },
      {
        "id": "when",
        "label": "Você diz quando aconteceu (en 2022, el año pasado, hace dos años, en julio…)",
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
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi sueño siempre fue viajar a Perú. En 2022 fui allá con mi hermana y cumplí mi sueño. Llegué a Cusco en julio y una semana después vimos Machu Picchu al amanecer. Me sorprendió mucho: nunca he visto nada tan bonito en mi vida. También comí cuy por primera vez, pero no me gustó. He hecho muchos viajes, pero este es el mejor de todos.",
    "checklist": [
      "Uso o perfeito composto (he visto, he hecho, nunca he…) para experiências sem data.",
      "Quando digo quando (en 2022, el año pasado), passo para o indefinido: fui, vi, comí.",
      "Digo como me senti: me sorprendió, fue inolvidable, me encantó."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.pasatiempo",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-b1-u02-l05",
    "title": "Meu passatempo",
    "instructions": "Escreva sobre um dos seus passatempos (real ou inventado): o que é, há quanto tempo você faz isso (llevo + tempo + gerúndio), o que você costuma fazer (suelo + infinitivo) e algo que você parou, começou ou voltou a fazer (dejé de, empecé a, volví a).",
    "prompts": [
      "¿Cuál es tu pasatiempo?",
      "¿Desde cuándo lo haces?"
    ],
    "requirements": [
      {
        "id": "llevo",
        "label": "Você diz há quanto tempo com llevo + tempo + gerúndio (llevo dos años pintando…)",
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
        "label": "Você diz o que costuma fazer com suelo + infinitivo (suelo entrenar…)",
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
        "label": "Você usa desde hace ou hace… que (pinto desde hace un año…)",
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
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi pasatiempo favorito es nadar. Llevo cuatro años nadando en un equipo de Guadalajara. Suelo entrenar tres veces por semana, antes del trabajo. El año pasado dejé de entrenar dos meses por una lesión, pero después volví a nadar. También pinto desde hace un año: cuando pinto, me relajo mucho. ¡Nunca me aburro los fines de semana!",
    "checklist": [
      "Uso llevo + tempo + gerúndio (llevo cuatro años nadando) para algo que ainda faço.",
      "Uso suelo + infinitivo para os meus hábitos, e desde hace com o presente.",
      "Uso o pretérito indefinido para as mudanças: dejé de, volví a, empecé a."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.anecdota",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-b1-u03-l05",
    "title": "Um caso engraçado",
    "instructions": "Conte um caso engraçado ou surpreendente (real ou inventado): monte a cena com o imperfeito, conte os fatos com o indefinido, diga o que já tinha acontecido com había + particípio e ligue a história com conectores. Termine contando como tudo acabou.",
    "prompts": [
      "¿Qué te pasó?",
      "¿Qué había pasado antes?",
      "¿Qué pasó al final?"
    ],
    "requirements": [
      {
        "id": "pluperfect",
        "label": "Você usa o mais-que-perfeito: había + particípio (había olvidado, ya había salido…)",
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
        "label": "Você usa um conector de história (en ese momento, en cuanto, por fin, al final, de repente…)",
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
        "label": "Você usa um verbo de história com pronome (me di cuenta, me equivoqué, nos reímos…)",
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
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Hace dos años fui a Bogotá para una entrevista de trabajo. Era muy temprano y yo estaba cansada. En cuanto llegué a la oficina, me di cuenta de que había olvidado el currículum en el hotel. ¡Qué susto! Entonces le dije todo a la señora de la entrevista. Por suerte, ella fue muy simpática y nos reímos mucho. Al final, la entrevista salió muy bien.",
    "checklist": [
      "A cena vai no imperfeito (era, estaba) e os fatos no indefinido (llegué, dije).",
      "Uso había + particípio para algo que tinha acontecido antes (había olvidado).",
      "Ligo a história com conectores (en cuanto, entonces, al final)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.metas",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-b1-u04-l05",
    "title": "Suas metas",
    "instructions": "Escreva sobre as suas metas para os próximos anos: o que você quer alcançar, o que vai fazer quando algo acontecer (cuando + subjuntivo) e quando isso vai acontecer (dentro de, algún día). Use o futuro.",
    "prompts": [
      "¿Cuáles son tus metas?",
      "¿Qué harás cuando termines la universidad?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Você usa o futuro simples (tendré, podré, saldré, viajaré…)",
        "kind": "pattern",
        "patterns": [
          [
            "tendré|tendrá|tendremos|podré|podrá|podremos|saldré|saldremos|sabré|sabremos|pondré|pondremos|haré|haremos|diré|vendré|habrá|será|seré|estaré|iré|iremos|viviré|viviremos|trabajaré|estudiaré|viajaré|viajaremos|ahorraré|buscaré|aprenderé|compraré|lograré|conseguiré|tendrás|podrás"
          ]
        ]
      },
      {
        "id": "cuando",
        "label": "Você usa cuando + subjuntivo (cuando tenga…, cuando termine…)",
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
        "label": "Você diz quando com dentro de ou algún día",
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
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Tengo tres metas para el futuro. Este año ahorraré dinero para un viaje a Cusco. Cuando termine la universidad, buscaré trabajo en una empresa de Lima. Dentro de cinco años tendré mi propio apartamento. Cuando tenga más tiempo, podré aprender a cocinar. ¡Algún día lo voy a lograr todo!",
    "checklist": [
      "Uso o futuro para metas e resoluções (ahorraré, tendré, podré).",
      "Depois de cuando uso o subjuntivo, nunca o futuro: cuando tenga, cuando termine.",
      "Digo quando com dentro de + tempo ou algún día."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.libre-diez-anos",
    "kind": "free",
    "codes": [],
    "lesson": "esp-b1-u04-final",
    "block": 1,
    "title": "Escrita livre: sua vida daqui a dez anos",
    "instructions": "Imagine a sua vida daqui a dez anos: onde você vai morar, o que vai fazer, com quem vai estar e o que vai ser diferente. Diga o que vai fazer quando certas coisas acontecerem. Não existe resposta certa: compare o seu texto com o modelo e confira a lista.",
    "prompts": [
      "¿Dónde vas a vivir dentro de diez años?",
      "¿Qué harás cuando tengas más tiempo?",
      "¿Cuál es tu meta más grande?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Dica: use o futuro (tendré, viviré, podré…)",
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
        "label": "Dica: diga o que vai fazer quando algo acontecer (cuando tenga…)",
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
        "label": "Dica: diga quando (dentro de…, algún día)",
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
        "label": "Dica: umas 80 palavras",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Dentro de diez años tendré treinta y cinco años. Creo que viviré en Querétaro, en una casa cerca de un parque, porque allá la vida es más tranquila. Trabajaré en un proyecto grande en mi empresa y podré hablar inglés muy bien. Cuando tenga hijos, saldré menos por la noche, pero viajaré con ellos a la playa todos los veranos. Los domingos haré una comida grande para toda la familia. No sé si voy a lograr todo, pero mi meta es clara: algún día tendré la vida que quiero.",
    "checklist": [
      "Uso o futuro para previsões (viviré, trabajaré, tendré).",
      "Uso cuando + subjuntivo para o que depende de outra coisa (cuando tenga hijos…).",
      "Digo quando (dentro de diez años, algún día) e dou um motivo com porque."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.solicitud",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-b1-u05-l05",
    "title": "Um e-mail formal para se candidatar a uma vaga",
    "instructions": "Escreva um e-mail formal para se candidatar a uma vaga (com dados reais ou inventados). Comece com estimado / estimada, diga por que está escrevendo (le escribo para…), o que você estudou e que experiência tem, diga o que espera com espero que + subjuntivo e termine com atentamente. Use usted e não coloque nenhum dado de contato real.",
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
        "label": "Você começa com Estimado ou Estimada (Estimada señora:…)",
        "kind": "pattern",
        "patterns": [
          [
            "estimado|estimada|estimados|estimadas"
          ]
        ]
      },
      {
        "id": "purpose",
        "label": "Você diz por que está escrevendo (le escribo para…)",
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
        "label": "Você usa um desejo ou uma necessidade + que (espero que, quiero que, es importante que, es necesario que…)",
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
        "label": "Você termina com Atentamente",
        "kind": "pattern",
        "patterns": [
          [
            "atentamente"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Estimada señora: Le escribo para solicitar el puesto de recepcionista en su hotel. Estudié la carrera de turismo en Guadalajara y tengo dos años de experiencia con clientes. Hablo inglés y puedo trabajar en el turno de la tarde. Espero que me llame para una entrevista. Muchas gracias por su tiempo. Atentamente, Valeria.",
    "checklist": [
      "Começo com Estimado / Estimada + dois-pontos e termino com Atentamente.",
      "Uso usted o tempo todo: su hotel, le escribo.",
      "Depois de espero que ou es importante que, o verbo vai no subjuntivo (llame, pueda, tenga)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.consejos",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-b1-u06-l05",
    "title": "Conselhos para um visitante",
    "instructions": "Um amigo vai visitar a sua cidade ou o seu país (real ou inventado). Escreva uma mensagem com conselhos: que lugares visitar, o que comer, onde ficar e como ser educado. Use te recomiendo que ou te aconsejo que + subjuntivo, e pelo menos uma frase com si + presente.",
    "prompts": [
      "¿Qué lugares me recomiendas?",
      "¿Qué es grosero en tu país?"
    ],
    "requirements": [
      {
        "id": "recommend",
        "label": "Você recomenda ou aconselha com que + subjuntivo (te recomiendo que, te aconsejo que, es mejor que…)",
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
        "label": "Você usa si + presente (si vas…, si te gusta…)",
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
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola, Emma! ¡Qué bueno: vienes a Oaxaca en noviembre! Te recomiendo que vayas al mercado y que pruebes el mole. Si te gustan las artesanías, puedes regatear un poco, pero es mejor que no pidas precios muy bajos. Para el alojamiento, te aconsejo que hagas la reserva con tiempo, porque hay muchos visitantes por el Día de Muertos. Y es importante saludar cuando entras a una tienda: aquí es muy grosero no saludar. ¡Nos vemos en noviembre!",
    "checklist": [
      "Depois de te recomiendo que, te aconsejo que e es mejor que, o verbo vai no subjuntivo (vayas, pruebes, hagas).",
      "Depois de si, uso o presente, nunca o futuro (nem o “se você for” do português).",
      "Uso tú com o meu amigo e termino a mensagem de um jeito simpático."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.consejos-estres",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-b1-u07-l05",
    "title": "Conselhos para um amigo estressado",
    "instructions": "Um amigo conta que está esgotado e estressado. Escreva uma mensagem para ele: reaja ao que ele conta, diga o que te preocupa e dê conselhos com o condicional.",
    "prompts": [
      "Estoy agotado y tengo mucho estrés. ¿Qué hago?"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "Você dá conselhos com o condicional (yo que tú…, yo en tu lugar…, sería mejor…, deberías…)",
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
        "label": "Você reage com me preocupa que ou me alegra que + subjuntivo",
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
        "label": "Você menciona um hábito saudável (el ejercicio, dormir, meditar, la dieta, cuidarte…)",
        "kind": "pattern",
        "patterns": [
          [
            "ejercicio|dormir|duermas|meditar|dieta|cuidarte|caminar|descansar"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "¡Hola, Luis! Siento mucho que estés agotado. Me preocupa que trabajes tantas horas y que no duermas bien. Yo que tú, hablaría con tu jefe. También sería mejor caminar un poco por la mañana. Y antes de dormir, ¡apaga el celular! ¿Por qué no empiezas a meditar? Cuanto más descansas, mejor te sientes. Un abrazo, Carmen.",
    "checklist": [
      "Depois de yo que tú / yo en tu lugar uso um verbo em -ía (hablaría, descansaría).",
      "Depois de sería mejor uso um infinitivo (sería mejor caminar).",
      "Depois de me preocupa que / me alegra que o verbo da outra pessoa vai no subjuntivo (trabajes, duermas, estés)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.recomendar-app",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-b1-u08-l05",
    "title": "Recomende um app",
    "instructions": "Escreva para um amigo uma avaliação curta de um app que você usa (real ou inventado): para que serve, do que você mais gosta, o que não é tão bom e para quem você recomenda. Use relativos (que, donde, lo que…).",
    "prompts": [
      "¿Qué app usas todos los días?",
      "¿Qué es lo que más te gusta?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Você usa uma oração relativa (la app que…, donde…, lo que…, el que / la que…)",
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
        "label": "Você usa uma palavra de tecnologia (descargar, guardar, compartir, la videollamada, el archivo…)",
        "kind": "pattern",
        "patterns": [
          [
            "descargar|descargué|guardar|guarda|compartir|publicar|actualizar|videollamada|videollamadas|archivo|archivos|enlace|usuarios|batería|redes"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Te recomiendo Lingua, una app que uso todos los días. Es una app para aprender idiomas donde hablas por videollamada con usuarios de otros países. Lo que más me gusta es que puedes guardar las lecciones. Lo malo es que no funciona sin internet. Es gratis, pero para tener todas las lecciones pagas cinco dólares al mes. Yo que tú, la descargaría hoy.",
    "checklist": [
      "Nunca omito o que: la app que uso.",
      "Uso donde (sem acento) para lugares e lo que para “o que” (a coisa que).",
      "Se descrevo um app que ainda estou procurando, uso o subjuntivo: busco una app que sea gratis."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.libre-tecnologia",
    "kind": "free",
    "codes": [],
    "lesson": "esp-b1-u08-final",
    "block": 1,
    "title": "Escrita livre: a tecnologia na sua vida",
    "instructions": "Escreva sobre o papel da tecnologia na sua vida: que aparelhos e apps você usa, como você mantém contato com as pessoas, o que você posta ou compartilha nas redes sociais e o que te preocupa na tecnologia. Não existe resposta certa: compare seu texto com o modelo e revise a lista de verificação.",
    "prompts": [
      "¿Qué apps usas todos los días?",
      "¿Cómo hablas con tu familia y tus amigos?",
      "¿Qué te preocupa de las redes sociales?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Dica: descreva coisas com que, donde ou lo que (la app que uso…, lo que más me gusta…)",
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
        "label": "Dica: reaja ou dê sua opinião (me preocupa que…, me alegra que…, creo que…)",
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
        "label": "Dica: umas 90 palavras",
        "kind": "min_words",
        "min": 90,
        "optional": true
      }
    ],
    "model": "Uso el celular todo el día. Lo que más uso son las redes sociales y una app donde hablo con mi familia. Todos los domingos hago una videollamada con mis abuelos, que viven en Oaxaca. También uso la computadora para el trabajo: guardo todos mis archivos en la nube y comparto los enlaces con mis compañeros. Me gusta publicar fotos de mis viajes, pero no publico todo. Lo que me preocupa es el tiempo: creo que paso mucho tiempo con el celular, y cuanto más lo uso, peor duermo. Por eso, por la noche lo apago una hora antes de dormir. Ahora busco una app que me ayude a usar menos el celular.",
    "checklist": [
      "Uso que, donde e lo que para juntar minhas ideias.",
      "Uso o subjuntivo depois de busco una app que… (que me ayude).",
      "Dou minha opinião ou digo o que me preocupa (me preocupa que…, lo que me preocupa es…)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.barrio-ambiente",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-b1-u09-l05",
    "title": "Seu bairro e o meio ambiente",
    "instructions": "Escreva sobre o seu bairro (real ou inventado) e o meio ambiente: que problemas existem, o que se faz para resolvê-los (se recicla, se separa…) e o que você acha disso. Inclua uma coisa que você acha e uma coisa que você não acha ou de que duvida (no creo que / dudo que + subjuntivo).",
    "prompts": [
      "¿Qué se hace en tu barrio para proteger el medio ambiente?",
      "¿Crees que es suficiente?"
    ],
    "requirements": [
      {
        "id": "se",
        "label": "Você diz o que se faz com se + verbo (se recicla, se separa, se venden…)",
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
        "label": "Você diz o que não acha ou do que duvida (no creo que… / dudo que…)",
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
        "label": "Você usa um subjuntivo depois (sea, haya, cambie, recicle, haga…)",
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
        "label": "Você usa palavras do meio ambiente (la basura, el reciclaje, la contaminación, el plástico…)",
        "kind": "pattern",
        "patterns": [
          [
            "basura|reciclaje|contaminación|plástico|energía|bosque|naturaleza|reciclar|ambiente"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Vivo en un barrio de Monterrey. El problema más grande es la basura: hay mucha en las calles. En mi casa se separa la basura y los sábados se reciclan el papel y el plástico. El año pasado, el bosque del barrio también fue limpiado por los voluntarios. Creo que la comunidad está haciendo mucho. Sin embargo, no creo que sea suficiente, porque se usa mucho plástico. Dudo que la ciudad haga algo pronto, por eso los vecinos tenemos que hacer algo.",
    "checklist": [
      "Uso se + verbo, e o verbo concorda com o substantivo: se recicla el papel, se reciclan las botellas.",
      "Depois de creo que uso o indicativo (es); depois de no creo que / dudo que, o subjuntivo (sea, haga).",
      "Ligo minhas ideias com también, sin embargo e por eso."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.lo-que-te-dijeron",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-b1-u10-l05",
    "title": "O que te disseram",
    "instructions": "Pense numa conversa recente (real ou inventada) com um amigo, um parente ou alguém do trabalho. Relate o que a pessoa te disse, o que te perguntou e o que te pediu que fizesse. Recue os verbos no tempo (es → era, va a → iba a).",
    "prompts": [
      "¿Qué te contó?",
      "¿Qué te preguntó y qué te pidió?"
    ],
    "requirements": [
      {
        "id": "reported",
        "label": "Você relata o que alguém disse (dijo que, explicó que, contó que…)",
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
        "label": "Você recua um verbo no tempo (era, estaba, tenía, iba a, vendría…)",
        "kind": "pattern",
        "patterns": [
          [
            "era|estaba|tenía|iba|iban|vendría|podía|podías|había"
          ]
        ]
      },
      {
        "id": "question",
        "label": "Você relata uma pergunta (me preguntó si… / me preguntó dónde…)",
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
        "label": "Você relata um pedido com pidió que + subjuntivo (me pidió que la llame…)",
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
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ayer hablé con mi amiga Sofía por teléfono. Me contó que estaba muy contenta porque tenía un trabajo nuevo. Explicó que el trabajo era en un periódico de Guadalajara y que iba a ser periodista. Me preguntó si iba a ir a Guadalajara en diciembre. Le dije que sí. También me pidió que la llame el domingo. Según ella, Guadalajara es muy bonita en diciembre.",
    "checklist": [
      "Uso dijo que, explicó que ou contó que, e recuo o verbo (es → era, va a → iba a).",
      "Relato uma pergunta com preguntó si (sim / não) ou com dónde, cuándo… (com acento).",
      "Depois de pidió que uso o subjuntivo (que la llame, que le mande…)."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.opinion",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-b1-u11-l05",
    "title": "A sua opinião",
    "instructions": "Dê sua opinião sobre um tema (trabalhar de casa, morar na cidade ou no campo, celular na mesa…). Dê um argumento de cada lado com por un lado / por otro lado, tome uma posição e diga o que você faria se as coisas fossem diferentes (si tuviera…, si pudiera…).",
    "prompts": [
      "¿Trabajar desde casa o en la oficina?",
      "¿Qué harías tú si pudieras?"
    ],
    "requirements": [
      {
        "id": "one-hand",
        "label": "Você dá um primeiro argumento com por un lado",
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
        "label": "Você dá um segundo argumento com por otro lado ou en cambio",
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
        "label": "Você imagina uma situação irreal com si + tuviera, pudiera, fuera, estuviera…",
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
        "label": "Você diz o que faria com o condicional (iría, haría, sería, trabajaría…)",
        "kind": "pattern",
        "patterns": [
          [
            "iría|haría|sería|tendría|podría|viviría|trabajaría|hablaría|diría|dormiría|iríamos|haríamos|trabajaríamos|podríamos|preferiría"
          ]
        ]
      },
      {
        "id": "sentences",
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Para mí, trabajar desde casa es una buena solución. Por un lado, no tienes que tomar el autobús y tienes más tiempo para tu familia. Por otro lado, casi no hablas con tu equipo y te sientes muy solo. Mi hermana, en cambio, prefiere la oficina. Yo no estoy en contra de la oficina, pero si pudiera, trabajaría tres días en casa. Si tuviera más tiempo, iría al gimnasio todas las mañanas.",
    "checklist": [
      "Abro meu primeiro argumento com por un lado e o segundo com por otro lado.",
      "Depois de si uso o imperfeito do subjuntivo (tuviera, pudiera, fuera), nunca o condicional.",
      "Digo o que faria com o condicional: iría, haría, trabajaría."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.queja-formal",
    "kind": "guided",
    "codes": [],
    "lesson": "esp-b1-u12-l05",
    "title": "Uma reclamação formal",
    "instructions": "Escreva uma reclamação formal para uma loja, um hotel ou uma empresa (invente os detalhes; nada de nomes, endereços ou contatos reais). Use usted / ustedes, explique o problema e por que ele aconteceu, admita um fato com aunque ou a pesar de, e diga o que você quer.",
    "prompts": [
      "¿Qué problema tuvo?",
      "¿Qué solicita?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Você abre de forma formal (Estimados señores:, Estimada señora…)",
        "kind": "pattern",
        "patterns": [
          [
            "estimado|estimada|estimados|estimadas"
          ]
        ]
      },
      {
        "id": "complaint",
        "label": "Você diz por que está escrevendo (les escribo para quejarme de…, una queja…)",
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
        "label": "Você dá uma causa ou uma consequência (ya que, por lo tanto)",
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
        "label": "Você admite um fato com aunque ou a pesar de",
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
        "label": "Você diz o que quer (solicito un reembolso, prefiero…, quisiera…)",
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
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      },
      {
        "id": "punctuation",
        "label": "Você termina com ponto final, ponto de exclamação ou ponto de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Estimados señores: Les escribo para quejarme de una computadora que compré en su tienda el mes pasado. Aunque es nueva, la pantalla llegó dañada y no funciona. Ya que tiene un año de garantía, llamé al servicio al cliente dos veces, pero nadie resolvió el problema. Por lo tanto, solicito un reembolso de todo el dinero. Muchas gracias.",
    "checklist": [
      "Uso usted / ustedes o tempo todo (les escribo, su tienda).",
      "Abro com Estimados señores: e posso fechar com Atentamente antes do meu nome.",
      "Uso aunque + um verbo conjugado, e a pesar de + um substantivo ou um infinitivo."
    ]
  },
  {
    "language": "es",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "esp.b1.wt.libre-problema",
    "kind": "free",
    "codes": [],
    "lesson": "esp-b1-u12-final",
    "block": 1,
    "title": "Escrita livre: um problema que você resolveu",
    "instructions": "Escreva sobre um problema que você teve (com uma compra, uma viagem, um vizinho, no trabalho…): o que aconteceu, por quê, o que você fez e como ele se resolveu no fim. Não existe resposta certa: compare seu texto com o modelo e revise a lista de verificação.",
    "prompts": [
      "¿Qué pasó?",
      "¿Cómo se resolvió el problema?"
    ],
    "requirements": [
      {
        "id": "connectors",
        "label": "Dica: ligue suas ideias (ya que, por lo tanto, aunque, a pesar de)",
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
        "label": "Dica: suponha uma causa (a lo mejor, quizás, seguramente)",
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
        "label": "Dica: umas 80 palavras",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "El año pasado tuve un problema con un vuelo a Bogotá. Llegué al aeropuerto muy temprano, pero el vuelo no salió. A lo mejor fue por la tormenta, pero nadie nos dijo nada. Aunque estuve cinco horas en el aeropuerto, no había otro vuelo. Por lo tanto, llamé al servicio al cliente para reclamar un reembolso. Ya que tenía mi boleto, la empresa me devolvió todo el dinero en una semana. A pesar del susto, al final todo salió bien. Para mí, es importante reclamar con respeto.",
    "checklist": [
      "Conto os acontecimentos no pretérito indefinido e descrevo a situação no imperfeito.",
      "Explico causas e consequências com ya que e por lo tanto.",
      "Termino dizendo como o problema se resolveu e o que aprendi."
    ]
  }
];
