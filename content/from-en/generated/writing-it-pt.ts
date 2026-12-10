// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const IT_FROM_PT_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itp.a1.wt.presentazione",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a1-u02-l05",
    "title": "Apresente-se",
    "instructions": "Apresente-se em italiano (com dados reais ou inventados): cumprimente, diga como você se chama, de onde você é e o que você é (studente, studentessa…).",
    "prompts": [
      "Come ti chiami?",
      "Di dove sei?"
    ],
    "requirements": [
      {
        "id": "name",
        "label": "Você diz como se chama (mi chiamo…)",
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
        "label": "Você diz de onde é (sono di…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ciao! Mi chiamo Marta. Sono di Córdoba. Sono argentina e sono studentessa.",
    "checklist": [
      "Cumprimento no começo.",
      "Uso sono para dizer de onde sou e o que sou."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itp.a1.wt.famiglia",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a1-u04-l05",
    "title": "A sua família",
    "instructions": "Descreva a sua família: quem são e como se chamam. Use mio e mia.",
    "prompts": [
      "Come si chiama tua madre?",
      "Hai fratelli?"
    ],
    "requirements": [
      {
        "id": "possessive",
        "label": "Você usa mio ou mia (mio padre, mia sorella…)",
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
        "label": "Você diz como alguém se chama (si chiama…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "La mia famiglia è piccola. Mia madre si chiama Anna e mio padre si chiama Marco. Ho un fratello e una sorella. Mia sorella ha dieci anni.",
    "checklist": [
      "Uso mia com mulheres e mio com homens.",
      "Digo como cada um se chama."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itp.a1.wt.casa",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a1-u06-l05",
    "title": "A sua casa",
    "instructions": "Descreva a sua casa ou o seu apartamento: que cômodos tem e o que há em cada um.",
    "prompts": [
      "Cosa c’è in cucina?",
      "Dov'è il letto?"
    ],
    "requirements": [
      {
        "id": "there-is",
        "label": "Você diz o que tem com c'è ou ci sono",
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
        "label": "Você nomeia um cômodo com nel / nella (nel soggiorno, nella cucina…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Nel soggiorno c'è un divano grande. Nella cucina c'è un tavolo e ci sono quattro sedie. Nella mia camera c'è un letto.",
    "checklist": [
      "Uso c'è com uma coisa e ci sono com várias.",
      "Uso nel e nella com os cômodos."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itp.a1.wt.routine",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a1-u08-l05",
    "title": "A sua rotina",
    "instructions": "Conte o que você faz num dia normal: de manhã, depois e à noite.",
    "prompts": [
      "Ti svegli presto?",
      "Lavori o studi?"
    ],
    "requirements": [
      {
        "id": "reflexive",
        "label": "Você usa um verbo pronominal (mi sveglio, mi alzo)",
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
        "label": "Você diz quando (la mattina, la sera)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "La mattina mi sveglio e mi alzo. Faccio colazione a casa. Poi studio e lavoro. La sera leggo un libro e dormo.",
    "checklist": [
      "Uso mi sveglio e mi alzo.",
      "Organizo o dia com la mattina, poi e la sera."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itp.a1.wt.gusti",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a1-u11-l05",
    "title": "Do que você gosta",
    "instructions": "Conte do que você gosta e do que não gosta: comidas, atividades, animais…",
    "prompts": [
      "Cosa ti piace?",
      "Ti piace cucinare?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Você diz do que gosta (mi piace / mi piacciono)",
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
        "label": "Você diz do que não gosta (non mi piace…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi piace il calcio e mi piace cucinare. Mi piacciono i gatti. Non mi piace ballare. E a te, cosa ti piace?",
    "checklist": [
      "Uso mi piace com uma coisa e mi piacciono com várias.",
      "Digo algo de que não gosto com non."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itp.a1.wt.lavoro",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a1-u13-l05",
    "title": "O seu trabalho e o da sua família",
    "instructions": "Conte com o que você trabalha (ou o que você estuda) e com o que outras pessoas da sua família trabalham, e onde.",
    "prompts": [
      "Che lavoro fai?",
      "Dove lavorano i tuoi genitori?"
    ],
    "requirements": [
      {
        "id": "job",
        "label": "Você diz uma profissão (sono infermiere, faccio il cuoco…)",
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
        "label": "Você diz onde alguém trabalha (lavoro in…, lavorano in…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Mi chiamo Luca e sono infermiere. Lavoro in ospedale, la sera. Mia sorella è insegnante. I miei genitori lavorano in un negozio.",
    "checklist": [
      "Digo a profissão sem artigo com sono.",
      "Uso lavoriamo / lavorano no plural."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itp.a1.wt.uscita",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a1-u16-l05",
    "title": "Uma mensagem para sair",
    "instructions": "Escreva para um amigo para sair no fim de semana: aonde vocês vão, como vão e o que fazem depois.",
    "prompts": [
      "Dove andiamo sabato?",
      "Come andiamo?"
    ],
    "requirements": [
      {
        "id": "place",
        "label": "Você diz aonde (al mare, alla stazione, in montagna…)",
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
        "label": "Você diz como vão (in treno, a piedi…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ciao Sara! Sabato andiamo al mare? Andiamo in treno, alle nove. La sera andiamo al cinema. Va bene?",
    "checklist": [
      "Uso al / alla para dizer aonde.",
      "Uso in com o transporte (ou a piedi)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 900,
    "id": "itp.a1.wt.libero-io",
    "kind": "free",
    "codes": [],
    "lesson": "itp-a1-u16-final",
    "block": 1,
    "title": "Texto livre: eu",
    "instructions": "Escreva um texto livre sobre você: quem você é, a sua família, a sua rotina, do que você gosta e algo que você fez ontem. Não existe resposta certa: compare com o modelo e revise a lista.",
    "prompts": [
      "Chi sei?",
      "Cosa ti piace?",
      "Cosa hai fatto ieri?"
    ],
    "requirements": [
      {
        "id": "likes",
        "label": "Dica: conte algo de que você gosta (mi piace…)",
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
        "label": "Dica: conte algo de ontem (ieri ho… / ieri sono andato…)",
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
        "label": "Dica: umas 40 palavras",
        "kind": "min_words",
        "min": 40,
        "optional": true
      }
    ],
    "model": "Ciao! Mi chiamo Luca e sono di Rosario. Sono studente e la sera faccio il cameriere in un ristorante. La mia famiglia è piccola: mio padre, mia madre e una sorella. La mattina studio e la sera lavoro. Mi piace il calcio e mi piace viaggiare. Ieri sono andato al cinema con i miei amici e ho visto un film italiano. Oggi sono un po’ stanco, ma sono felice!",
    "checklist": [
      "Eu me apresento e falo da minha família.",
      "Conto a minha rotina com verbos no presente.",
      "Conto algo de ontem com ho / sono + particípio."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.fine-settimana",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a2-u01-l05",
    "title": "O seu fim de semana",
    "instructions": "Conte o que você fez no fim de semana passado: o que fez em cada dia e com quem.",
    "prompts": [
      "Cosa hai fatto sabato?",
      "E domenica?"
    ],
    "requirements": [
      {
        "id": "past",
        "label": "Você usa o passato prossimo com avere (ho dormito, ho fatto…)",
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
        "label": "Você diz quando (ieri, stamattina, sabato scorso…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Sabato scorso ho dormito fino alle dieci. Poi ho fatto la spesa al supermercato. La sera ho visto un film con Sara. Domenica ho letto un libro e ho pulito la casa.",
    "checklist": [
      "Uso ho + particípio (dormito, fatto, letto).",
      "Situo cada coisa no tempo."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.viaggio",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a2-u02-l05",
    "title": "Uma viagem",
    "instructions": "Conte uma viagem: para onde você foi, quando, quanto tempo ficou e quando voltou.",
    "prompts": [
      "Dove sei andato?",
      "Quando sei tornato?"
    ],
    "requirements": [
      {
        "id": "essere",
        "label": "Você usa o passato prossimo com essere (sono andata, siamo partiti…)",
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
        "label": "Você diz há quanto tempo com fa (due anni fa…)",
        "kind": "pattern",
        "patterns": [
          [
            "fa"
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Due anni fa sono andata in Sicilia con mia sorella. Siamo partite da Roma in aereo. Siamo state a Palermo una settimana. Siamo andate al mare tutti i giorni e una sera siamo uscite con amici italiani. Sono tornata a casa molto felice.",
    "checklist": [
      "Uso essere com andare, partire, tornare.",
      "Faço o particípio concordar (andata, partite)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.prenotazione",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a2-u03-l05",
    "title": "Um e-mail para reservar",
    "instructions": "Escreva para um hotel para reservar um quarto: que quarto você quer, para quais dias, e pergunte algo com educação.",
    "prompts": [
      "Che camera desidera?",
      "Per quante notti?"
    ],
    "requirements": [
      {
        "id": "book",
        "label": "Você pede a reserva com vorrei prenotare…",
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
        "label": "Você diz que quarto quer (camera doppia / singola)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buongiorno, vorrei prenotare una camera doppia per venerdì e sabato. La colazione è compresa? Posso pagare con la carta? Grazie.",
    "checklist": [
      "Cumprimento e peço com educação (vorrei, posso…?).",
      "Digo que quarto quero e para quais dias."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.infanzia",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a2-u04-l05",
    "title": "Quando você era pequeno",
    "instructions": "Conte como era a sua vida quando você era criança: onde morava, o que costumava fazer e do que gostava.",
    "prompts": [
      "Dove abitavi da piccolo?",
      "Cosa facevi d’estate?"
    ],
    "requirements": [
      {
        "id": "imperfetto",
        "label": "Você usa o imperfetto (abitavo, giocavo, avevo, ero…)",
        "kind": "pattern",
        "patterns": [
          [
            "ero|era|eravamo|avevo|aveva|abitavo|giocavo|andavo|facevo"
          ]
        ]
      },
      {
        "id": "when",
        "label": "Você situa a lembrança (quando ero piccolo, da piccola…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Quando ero piccola, abitavo in un paese in campagna. Avevo un cane e giocavo sempre in piazza con i miei amici. Di solito d’estate andavo al mare con i nonni. Ero molto felice.",
    "checklist": [
      "Uso o imperfetto para o que eu fazia sempre.",
      "Digo o que havia e do que eu gostava."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.fatto",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a2-u05-l05",
    "title": "Algo que aconteceu com você",
    "instructions": "Conte algo que aconteceu com você: como era a cena, o que aconteceu de repente e como terminou.",
    "prompts": [
      "Cos’è successo?",
      "Che tempo faceva?"
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Você descreve a cena no imperfetto (pioveva, ero, stavo…)",
        "kind": "pattern",
        "patterns": [
          [
            "pioveva|ero|era|stavo|c'era"
          ]
        ]
      },
      {
        "id": "event",
        "label": "Você conta o fato no passato prossimo (è caduto, ho perso…)",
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
        "label": "Você usa um conector (mentre, all'improvviso, per fortuna, quindi)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ieri pioveva e io ero in autobus. Mentre stavo leggendo, all'improvviso una signora è caduta. Ho aiutato la signora e ho chiamato subito il medico. Per fortuna non è successo niente.",
    "checklist": [
      "A cena no imperfetto, o fato no passato prossimo.",
      "Uso conectores para organizar o relato."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.invito",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a2-u06-l05",
    "title": "Convidar e responder",
    "instructions": "Escreva duas mensagens: em uma você convida um amigo para alguma coisa (festa, cinema, aperitivo) e na outra seu amigo responde que sim ou que não pode.",
    "prompts": [
      "Ti va di venire?",
      "Che ne dici di sabato?"
    ],
    "requirements": [
      {
        "id": "invite",
        "label": "Você convida com ti va di…? ou che ne dici di…?",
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
        "label": "Você responde com volentieri, d'accordo ou mi dispiace",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ciao Marco! Sabato prossimo faccio una festa per il mio compleanno. Ti va di venire? Sarà a casa mia, alle nove. Ciao Chiara! Volentieri, verrò con Sara. Porto il dolce?",
    "checklist": [
      "Convido com dia, hora e lugar.",
      "Respondo com educação, mesmo se não puder."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.candidatura",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a2-u07-l05",
    "title": "Um e-mail para um emprego",
    "instructions": "Escreva um e-mail formal para pedir uma entrevista: quem você é, o que faz atualmente e há quanto tempo, e o que estudou.",
    "prompts": [
      "Cosa fa attualmente?",
      "Da quanto tempo?"
    ],
    "requirements": [
      {
        "id": "now",
        "label": "Você diz o que faz agora (attualmente…)",
        "kind": "pattern",
        "patterns": [
          [
            "attualmente"
          ]
        ]
      },
      {
        "id": "since",
        "label": "Você diz há quanto tempo com da (da due anni…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Buongiorno, mi chiamo Tommaso. Attualmente lavoro in un negozio di scarpe, da due anni. Mi sono laureato in economia l’anno scorso. Vorrei un colloquio con voi. Posso venire lunedì o martedì. Grazie.",
    "checklist": [
      "Uso um registro formal e gentil.",
      "Digo o que faço, há quanto tempo e o que estudei."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.consigli",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a2-u08-l05",
    "title": "Conselhos para um amigo doente",
    "instructions": "Um amigo está doente. Escreva uma mensagem para ele com conselhos: o que ele tem que fazer e o que não.",
    "prompts": [
      "Cosa ti fa male?",
      "Hai la febbre?"
    ],
    "requirements": [
      {
        "id": "imperative",
        "label": "Você dá conselhos com o imperativo (riposati, bevi, prendi…)",
        "kind": "pattern",
        "patterns": [
          [
            "riposati|bevi|prendi|dormi|mangia|cammina"
          ]
        ]
      },
      {
        "id": "negative",
        "label": "Você diz o que ele não deve fazer (non uscire, non mangiare…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Povero Luca! Riposati e bevi tanta acqua. Prendi un tè caldo. Non uscire stasera e non lavorare troppo. Se domani hai ancora la febbre, vai dal medico!",
    "checklist": [
      "Uso o imperativo com tu.",
      "Uso non + infinitivo para o que ele não deve fazer."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.negozio",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a2-u09-l05",
    "title": "Recomendar uma loja",
    "instructions": "Recomende a um amigo uma loja ou uma feira: compare com outro lugar e diga por que é a melhor.",
    "prompts": [
      "Dove fai la spesa?",
      "Perché è il migliore?"
    ],
    "requirements": [
      {
        "id": "compare",
        "label": "Você compara com più / meno (più buona, meno cara…)",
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
        "label": "Você diz qual é o melhor (il migliore, la più…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Al mercato la frutta è più buona e meno cara del supermercato. Il negozio di Marco è il migliore del quartiere: le giacche sono bellissime. A luglio ci sono anche i saldi!",
    "checklist": [
      "Comparo com più / meno … di.",
      "Digo qual é o melhor e por quê."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.messaggio",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a2-u10-l05",
    "title": "Uma mensagem com pronomes",
    "instructions": "Escreva para uma amiga: conte um problema com o celular, diga quando você vai ligar para ela e o que vai fazer com outras pessoas ou coisas.",
    "prompts": [
      "Quando mi chiami?",
      "Hai sentito Marco?"
    ],
    "requirements": [
      {
        "id": "you",
        "label": "Você usa ti (ti chiamo, ti scrivo…)",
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
        "label": "Você usa lo, la, gli ou le antes do verbo",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ciao Giulia! Il mio cellulare non ha batteria, quindi ti scrivo dal portatile. Stasera lo carico e ti chiamo. Hai sentito Marco? Io lo vedo domani e gli porto il libro. Un abbraccio!",
    "checklist": [
      "Uso os pronomes antes do verbo.",
      "Uso gli para ele e le para ela."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.opinione",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-a2-u12-l05",
    "title": "A sua opinião",
    "instructions": "Opine sobre um costume italiano (o cappuccino depois do almoço, o aperitivo…): o que você pensa e o que outra pessoa pensa.",
    "prompts": [
      "Cosa ne pensi?",
      "Sei d’accordo?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Você dá a sua opinião (secondo me, penso di…, per me)",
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
        "label": "Você usa um conector (invece, comunque, purtroppo, ma)",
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
        "label": "Você usa o condizionale (sarebbe, dovresti, preferirei…)",
        "kind": "pattern",
        "patterns": [
          [
            "sarebbe|dovresti|preferirei|piacerebbe|vorrei|potrei"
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Secondo me il cappuccino dopo pranzo va bene: se mi piace, lo prendo! Mia sorella, invece, non è d'accordo. Per lei sarebbe meglio prendere un espresso. Comunque al bar nessuno dice niente.",
    "checklist": [
      "Dou a minha opinião e a de outra pessoa.",
      "Uso um conector e o condizionale."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.libero-viaggio",
    "kind": "free",
    "codes": [],
    "lesson": "itp-a2-u06-final",
    "block": 1,
    "title": "Texto livre: organizar uma viagem",
    "instructions": "Escreva para um amigo para organizar uma viagem juntos: para onde vocês vão, como, onde vão ficar e o que vão fazer. Não existe resposta certa: compare com o modelo e revise a lista.",
    "prompts": [
      "Dove andiamo?",
      "Come andiamo?",
      "Cosa facciamo?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Dica: use o futuro (andremo, partiremo, sarà…)",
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
        "label": "Dica: diga onde vocês vão ficar (albergo, camera…)",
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
        "label": "Dica: umas 60 palavras",
        "kind": "min_words",
        "min": 60,
        "optional": true
      }
    ],
    "model": "Ciao Sara! L’estate prossima andremo in Puglia, va bene? Partiremo da Roma in treno il primo agosto. Ho trovato un albergo vicino al mare: ho già prenotato una camera doppia, con la colazione compresa. Andremo al mare tutti i giorni e la sera mangeremo il pesce in trattoria. Il giorno prima facciamo la spesa insieme. Sarà una vacanza bellissima! Che ne dici?",
    "checklist": [
      "Uso o futuro para os planos.",
      "Digo como vamos, onde ficamos e o que fazemos.",
      "Termino com uma pergunta para o meu amigo."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1200,
    "id": "itp.a2.wt.libero-giorno",
    "kind": "free",
    "codes": [],
    "lesson": "itp-a2-u12-final",
    "block": 1,
    "title": "Texto livre: um dia que você não esquece",
    "instructions": "Conte um dia especial da sua vida: onde você estava, como era tudo, o que aconteceu e o que você pensa hoje desse dia. Não existe resposta certa: compare com o modelo e confira a lista.",
    "prompts": [
      "Dove eri?",
      "Cos’è successo?",
      "Cosa ne pensi oggi?"
    ],
    "glossary": [
      {
        "term": "Colosseo",
        "meaning": "o Coliseu"
      }
    ],
    "requirements": [
      {
        "id": "scene",
        "label": "Dica: a cena no imperfetto (pioveva, ero…)",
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
        "label": "Dica: a sua opinião de hoje (secondo me…)",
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
        "label": "Dica: umas 70 palavras",
        "kind": "min_words",
        "min": 70,
        "optional": true
      }
    ],
    "model": "Il giorno più bello della mia vita? Il mio primo giorno in Italia, cinque anni fa. Sono arrivato a Roma la mattina presto. Pioveva e faceva freddo, ma ero molto felice. Mentre ero in autobus, all’improvviso ho visto il Colosseo. Poi ho perso il portafoglio, ma per fortuna un signore molto simpatico l’ha trovato. La sera abbiamo mangiato una pizza insieme. Secondo me, è stato il giorno migliore della mia vita!",
    "checklist": [
      "Descrevo a cena no imperfetto e conto os fatos no passato prossimo.",
      "Uso conectores (mentre, all’improvviso, per fortuna).",
      "Termino com a minha opinião de hoje."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.esperienza",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-b1-u01-l05",
    "title": "Uma experiência inesquecível",
    "instructions": "Escreva sobre uma experiência inesquecível (real ou inventada). Use o passato prossimo com particípios irregulares (ho vissuto, ho scelto, sono nato…), diga se foi a primeira vez ou quantas vezes você fez isso e o que surpreendeu você.",
    "prompts": [
      "Ti è mai capitato di realizzare un sogno?",
      "Quando è stato e cosa ti ha sorpreso?"
    ],
    "requirements": [
      {
        "id": "perfect",
        "label": "Você usa o passato prossimo (ho scelto, sono stata, ho visto…)",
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
        "label": "Você diz quantas vezes ou se foi a primeira (per la prima volta, più volte, mai…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Il mio sogno è sempre stato andare sulle Dolomiti. Nel 2022 ho scelto di andare in montagna con mia sorella e ho realizzato il mio sogno. Sono stata in montagna per la prima volta nella mia vita. Mi ha sorpreso il freddo: a luglio! Non ho mai visto niente di così bello. È stata un’esperienza indimenticabile.",
    "checklist": [
      "Uso o passato prossimo, também com data (nel 2022 ho scelto…).",
      "Uso particípios irregulares: vissuto, scelto, detto, messo, vinto.",
      "Digo como me senti: mi ha sorpreso, è stata indimenticabile."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.passatempo",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-b1-u02-l05",
    "title": "Meu passatempo",
    "instructions": "Escreva sobre o seu passatempo favorito (real ou inventado): há quanto tempo você o pratica (da + tempo), como começou, com que frequência o faz e quanto tempo ou o que é preciso (ci vuole / ci vogliono).",
    "prompts": [
      "Qual è il tuo passatempo preferito?",
      "Da quanto tempo lo fai?"
    ],
    "requirements": [
      {
        "id": "since",
        "label": "Você diz há quanto tempo com da + tempo (da due anni, da sei mesi…)",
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
        "label": "Você usa cominciare a, smettere di ou continuare a",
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
        "label": "Você diz o que é preciso com ci vuole ou ci vogliono",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Il mio passatempo preferito è nuotare. Nuoto da tre anni. Ho cominciato a nuotare dopo l’università, perché in palestra mi annoiavo. Adesso vado in piscina il martedì e il giovedì e mi rilasso moltissimo. Per nuotare bene ci vuole pazienza. Continuo a farlo anche d’inverno!",
    "checklist": [
      "Uso da + tempo com o presente para o que ainda faço.",
      "Uso cominciare a, smettere di ou continuare a + infinitivo.",
      "Digo o que é preciso com ci vuole / ci vogliono."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.aneddoto",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-b1-u03-l05",
    "title": "Uma anedota divertida",
    "instructions": "Conte uma anedota divertida ou um susto (real ou inventado). Diga o que tinha acontecido antes com o trapassato (avevo dimenticato, ero già uscito), conte os fatos no passato prossimo e organize o relato com conectores (appena, in quel momento, alla fine…).",
    "prompts": [
      "Cosa ti è successo?",
      "Cosa avevi dimenticato?"
    ],
    "requirements": [
      {
        "id": "pluperfect",
        "label": "Você usa o trapassato prossimo (avevo dimenticato, ero già uscito…)",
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
        "label": "Você conta os fatos no passato prossimo (sono arrivato, ho visto…)",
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
        "label": "Você usa um conector (appena, in quel momento, finalmente, alla fine…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "L’anno scorso sono andata a Roma per un colloquio di lavoro. Appena sono arrivata alla stazione, mi sono accorta che avevo dimenticato i documenti a casa! In quel momento ho preso un grande spavento. Per fortuna ho chiamato mia sorella e lei mi ha mandato tutto per email. Al colloquio, per sbaglio, ho chiamato il capo «Marco»: che figuraccia! Alla fine abbiamo riso tutti e adesso lavoro a Roma.",
    "checklist": [
      "Uso o trapassato (avevo dimenticato, ero già uscito) para o que aconteceu antes.",
      "Conto os fatos no passato prossimo e a cena no imperfetto.",
      "Organizo o relato com appena, in quel momento e alla fine, e termino com uma reação."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.obiettivi",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-b1-u04-l05",
    "title": "Suas metas",
    "instructions": "Escreva sobre uma meta importante para você (real ou inventada). Diga o que vai fazer para alcançá-la usando o futuro (avrò, dovrò, potrò…), o que vai fazer quando algo acontecer (quando avrò…) e até quando (tra due anni, entro dicembre, un giorno…).",
    "prompts": [
      "Qual è il tuo obiettivo più grande?",
      "Cosa farai quando avrai tempo?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Você usa o futuro (avrò, dovrò, potrò, vivrò…)",
        "kind": "pattern",
        "patterns": [
          [
            "avrò|potrò|dovrò|saprò|vivrò|andrò|farò|sarò|sarà|verrò|lavorerò|studierò|cercherò|viaggerò|cambierò|riuscirò|trasferirò|parlerò|finirò|chiamerò|scriverò|avremo|dovremo|andremo|compreremo|riusciremo"
          ]
        ]
      },
      {
        "id": "quando",
        "label": "Você diz o que vai fazer quando algo acontecer (quando avrò…, appena…)",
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
        "label": "Você diz quando (tra due anni, entro…, un giorno, in futuro)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Il mio obiettivo più grande è cambiare vita. Adesso lavoro in un ufficio a Milano, ma tra due anni mi trasferirò al mare. Prima dovrò risparmiare un po’ di soldi. Quando avrò i soldi, vivrò in una piccola casa vicino a Lecce. Spero di aprire un bar e di lavorare con mia sorella. Un giorno, chissà, riuscirò a vivere sempre al sole!",
    "checklist": [
      "Uso o futuro (avrò, dovrò, potrò, vivrò) para os meus planos.",
      "Depois de quando uso o futuro, não o presente: quando avrò…",
      "Digo até quando: tra due anni, entro…, un giorno."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.libero-dieci-anni",
    "kind": "free",
    "codes": [],
    "lesson": "itp-b1-u04-final",
    "block": 1,
    "title": "Texto livre: a sua vida daqui a dez anos",
    "instructions": "Imagine a sua vida daqui a dez anos: onde você vai morar, o que vai fazer, com quem vai estar e o que vai ser diferente. Diga o que vai fazer quando certas coisas acontecerem. Não existe resposta certa: compare o seu texto com o modelo e revise a lista.",
    "prompts": [
      "Dove vivrai tra dieci anni?",
      "Cosa farai quando avrai tempo?",
      "Qual è il tuo obiettivo?"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Dica: use o futuro (avrò, vivrò, potrò…)",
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
        "label": "Dica: diga o que vai fazer quando algo acontecer (quando avrò…)",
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
        "label": "Dica: diga quando (tra dieci anni, un giorno, in futuro)",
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
        "label": "Dica: umas 80 palavras",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Tra dieci anni la mia vita sarà molto diversa. Spero di vivere in Italia, magari a Bologna, in un appartamento vicino al centro. Avrò un lavoro nuovo e potrò parlare italiano ogni giorno con i miei colleghi. Quando avrò un po’ di tempo libero, viaggerò in tutta Europa con la mia famiglia. Il fine settimana andrò al mare con i miei amici e la sera andremo a mangiare la pizza insieme. Non so se riuscirò a fare tutto, ma il mio obiettivo è questo: un giorno cambierò vita!",
    "checklist": [
      "Uso o futuro para os meus planos (vivrò, avrò, potrò, andrò).",
      "Depois de quando uso o futuro: quando avrò tempo…",
      "Digo quando e como vai ser a minha vida: tra dieci anni, un giorno."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.candidatura",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-b1-u05-l05",
    "title": "Um e-mail formal para se candidatar",
    "instructions": "Escreva um e-mail formal para se candidatar a uma vaga ou a um estágio (dados reais ou inventados, sem dados de contato). Comece com Gentile…, diga o motivo com Le scrivo per…, conte o que você estudou e que experiência tem, use spero che ou è importante che + congiuntivo e termine com Cordiali saluti. Use Lei o tempo todo.",
    "prompts": [
      "Per quale posto si candida?",
      "Che esperienza ha?",
      "Cosa spera?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Você começa com Gentile… (Gentile signora, Gentile dottore…)",
        "kind": "pattern",
        "patterns": [
          [
            "gentile|gentili"
          ]
        ]
      },
      {
        "id": "purpose",
        "label": "Você diz o motivo (Le scrivo per…)",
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
        "label": "Você usa um desejo ou uma necessidade + che (spero che, è importante che, voglio che…)",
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
        "label": "Você termina com Cordiali saluti",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Gentile signora Ricci, Le scrivo per candidarmi al posto di assistente nella Sua azienda. Ho finito il corso di laurea in economia a Firenze e ho fatto un tirocinio di sei mesi in un albergo. Parlo bene l’inglese e lo spagnolo. Spero che il mio curriculum sia interessante per Lei. Grazie per il Suo tempo. Cordiali saluti, Elena.",
    "checklist": [
      "Começo com Gentile… e termino com Cordiali saluti e o meu nome.",
      "Uso Lei o tempo todo: Le scrivo, la Sua azienda, per Lei.",
      "Depois de spero che ou è importante che, o verbo vai no congiuntivo (sia, abbia, possa)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.consigli-visitatore",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-b1-u06-l05",
    "title": "Dicas para um visitante",
    "instructions": "Um amigo vai visitar uma cidade que você conhece (na Itália ou onde você mora). Escreva uma mensagem para ele com dicas: o que ver, onde dormir, quando ir e um costume do lugar. Use ti consiglio di + infinitivo, è meglio che + congiuntivo e uma frase com se + presente.",
    "prompts": [
      "Cosa consigli di visitare?",
      "Dove è meglio dormire?",
      "Cosa è educato fare?"
    ],
    "requirements": [
      {
        "id": "advise",
        "label": "Você aconselha com ti consiglio di… (ou Le consiglio di…)",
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
        "label": "Você usa è meglio che + congiuntivo (è meglio che tu prenoti…)",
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
        "label": "Você recomenda com se + presente (se vai…, se hai tempo…)",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ciao Marco! Se vai a Bologna a maggio, ti consiglio di fare un giro a piedi nel centro. È meglio che tu prenoti l’alloggio in anticipo, perché la città è spesso affollata. Se hai tempo, visita anche i negozi di artigianato. Prova le tagliatelle: sono buonissime! E ricorda: nei negozi è educato salutare con «buongiorno».",
    "glossary": [
      {
        "term": "tagliatelle",
        "meaning": "talharim (massa típica de Bolonha)"
      },
      {
        "term": "ricorda",
        "meaning": "lembre-se"
      }
    ],
    "checklist": [
      "Aconselho com ti consiglio di + infinitivo e è meglio che + congiuntivo (prenoti, vada, parta).",
      "Uso se + presente para recomendar: se vai…, se hai tempo…",
      "Conto um costume do lugar: o que é educato e o que é maleducato."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.consigli-salute",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-b1-u07-l05",
    "title": "Conselhos para um amigo estressado",
    "instructions": "Um amigo escreve para você dizendo que está exausto e muito estressado. Responda: reaja com uma emoção (mi dispiace che…, mi preoccupa che…, sono contento che…) e dê pelo menos dois conselhos com o condicional (al posto tuo, io farei…, potresti…, dovresti…).",
    "prompts": [
      "Come sta il tuo amico?",
      "Cosa faresti al posto suo?"
    ],
    "requirements": [
      {
        "id": "emotion",
        "label": "Você reage com uma emoção + che (mi dispiace che, mi preoccupa che, sono contento che…)",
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
        "label": "Você dá um conselho com o condicional (al posto tuo, farei, potresti, dovresti…)",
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
        "label": "Você termina com ponto final, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ciao Paolo! Mi dispiace che tu sia così stanco e che tu abbia tanto stress. Mi preoccupa che tu lavori sempre fino a mezzanotte. Al posto tuo, io farei una pausa di qualche giorno al mare. Potresti anche fare movimento: più cammini, più dormi bene. E dovresti mangiare meglio, con più frutta e verdura. Sono contento che tu mi abbia scritto. Un abbraccio!",
    "checklist": [
      "Reajo com uma emoção + congiuntivo (mi dispiace che tu sia…, mi preoccupa che tu lavori…).",
      "Dou pelo menos dois conselhos com o condicional (al posto tuo, io farei…, potresti…, dovresti…).",
      "Uso vocabulário de saúde: stress, sonno, fare movimento, alimentazione."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.app",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-b1-u08-l05",
    "title": "Recomende um app",
    "instructions": "Escreva para um amigo recomendando um app que você usa. Explique para que serve e do que você gosta (quello che mi piace…), use pelo menos um relativo com preposição (con cui, in cui, di cui) e ofereça algo com um pronome combinado (te lo mando…).",
    "prompts": [
      "Qual è l’app che usi di più?",
      "Che cosa ti piace di questa app?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Você usa um relativo (con cui, in cui, di cui ou quello che)",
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
        "label": "Você usa um pronome combinado (te lo, me lo, glielo…)",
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
        "label": "Você termina com ponto final, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ciao Giulia! Ti consiglio un’app per imparare le lingue: si chiama Parlami. È l’app con cui studio inglese ogni giorno, anche in autobus. Quello che mi piace di più sono le lezioni brevi. Gli utenti sono molto gentili e puoi parlare con persone di tutto il mondo. Se vuoi, ti mando il collegamento: te lo mando stasera. A presto!",
    "checklist": [
      "Explico o que é o app e uso che, quello che ou um relativo com cui.",
      "Ofereço algo com um pronome combinado (te lo mando, glielo dico).",
      "Uso vocabulário da tecnologia: utenti, collegamento, salvare, aggiornare."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.libera-tecnologia",
    "kind": "free",
    "codes": [],
    "lesson": "itp-b1-u08-final",
    "block": 1,
    "title": "Escrita livre: a tecnologia na sua vida",
    "instructions": "Escreva sobre o lugar que a tecnologia ocupa na sua vida: que aparelhos e apps você usa, como fala com a família e os amigos, o que publica ou compartilha nas redes e o que te preocupa. Não existe uma resposta certa: compare o seu texto com o modelo e revise a lista.",
    "prompts": [
      "Quali app usi ogni giorno?",
      "Come parli con la tua famiglia e con i tuoi amici?",
      "Che cosa ti preoccupa dei social?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Sugestão: descreva com che, quello che ou cui (l’app che uso, la persona con cui…)",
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
        "label": "Sugestão: reaja ou dê a sua opinião (mi preoccupa che…, sono contento che…, secondo me…)",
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
        "label": "Sugestão: umas 80 palavras",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Uso il cellulare tutto il giorno. Quello che uso di più sono i social e un’app con cui parlo con la mia famiglia. Ogni domenica faccio una videochiamata con i miei nonni in Sicilia. Uso anche il computer per il lavoro: devo salvare tutti i documenti e condivido i collegamenti con i colleghi. Mi piace pubblicare le foto dei miei viaggi, ma non pubblico tutto. Quello che mi preoccupa è il tempo: secondo me sto troppo al cellulare, e più lo uso, meno dormo. Per questo la sera non lo guardo dopo le dieci.",
    "checklist": [
      "Uso che, quello che e cui para unir as minhas ideias.",
      "Falo do que publico e compartilho (pubblicare, condividere, i social).",
      "Dou a minha opinião ou digo o que me preocupa (secondo me…, quello che mi preoccupa…)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.quartiere",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-b1-u09-l05",
    "title": "O seu bairro e o meio ambiente",
    "instructions": "Escreva sobre o seu bairro ou a sua cidade e o meio ambiente (com dados reais ou inventados): o que se faz com o lixo (si ricicla, si mette…), que problemas existem e o que você acha que precisa mudar (penso che / non credo che + congiuntivo).",
    "prompts": [
      "Cosa si fa nel tuo quartiere per l’ambiente?",
      "Secondo te, cosa bisogna cambiare?"
    ],
    "requirements": [
      {
        "id": "si",
        "label": "Você usa si + verbo para dizer o que se faz (si ricicla, si mette, si vendono…)",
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
        "label": "Você dá a sua opinião com penso che / credo che / non credo che",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Nel mio quartiere si ricicla abbastanza: la carta, la plastica e il vetro si mettono in bidoni diversi. Purtroppo c’è ancora molto traffico e l’aria è inquinata. Penso che sia importante chiudere il centro alle macchine. Non credo che sia difficile: a Bologna lo fanno già. Il sabato faccio volontariato e puliamo il parco con altri vicini.",
    "checklist": [
      "Explico o que se faz com si + verbo (si ricicla, si mettono).",
      "Dou a minha opinião com penso che / non credo che + congiuntivo (sia, faccia, possa).",
      "Proponho uma solução para o meu bairro."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.racconto",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-b1-u10-l05",
    "title": "O que te contaram",
    "instructions": "Conte uma conversa recente com um amigo ou uma amiga (real ou inventada): o que ele ou ela te contou ou explicou (ha detto che, ha raccontato che + imperfetto), o que te perguntou (mi ha chiesto se) e o que te pediu (mi ha chiesto di + infinitivo).",
    "prompts": [
      "Chi ti ha raccontato una notizia?",
      "Cosa ti ha detto? Cosa ti ha chiesto?"
    ],
    "requirements": [
      {
        "id": "reported",
        "label": "Você conta o que a pessoa disse com ha detto / ha spiegato / ha raccontato che",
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
        "label": "Você conta uma pergunta ou um pedido com chiesto se / chiesto di",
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
        "label": "Você termina com ponto, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Ieri ho parlato con la mia amica Sara. Mi ha raccontato che il suo capo le ha offerto un nuovo lavoro a Milano. Ha detto che era molto contenta, ma anche un po’ stanca della sua città. Mi ha chiesto se volevo andare con lei a Milano sabato. Mi ha chiesto anche di scrivere un’email al suo capo. Le ho detto di sì!",
    "checklist": [
      "Uso ha detto / ha raccontato che e passo o presente para o imperfetto (era, aveva).",
      "Conto as perguntas com mi ha chiesto se e os pedidos com mi ha chiesto di + infinitivo.",
      "Digo quem me contou e quando."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.opinione",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-b1-u11-l05",
    "title": "A sua opinião",
    "instructions": "Dê a sua opinião sobre um tema (trabalhar em casa, morar na cidade ou no campo…). Apresente uma vantagem e uma desvantagem com da un lato… dall’altro, e diga o que você faria se pudesse escolher (se potessi…, se avessi…, + andrei, comprerei…).",
    "prompts": [
      "Qual è la tua opinione sul lavoro da casa?",
      "Cosa faresti se potessi?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Você dá a sua opinião (secondo me, per me, sono contrario…)",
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
        "label": "Você compara dois aspectos com da un lato… dall'altro",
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
        "label": "Você imagina com se + avessi / potessi / fossi",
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
        "label": "Você termina com ponto final, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Secondo me il lavoro da casa ha molti vantaggi. Da un lato non perdo tempo sul treno, dall'altro posso organizzare meglio la giornata. Però c'è anche uno svantaggio: a casa sono sempre solo. Se potessi, andrei in ufficio solo due volte alla settimana. Se fossi il capo, farei così per tutti!",
    "checklist": [
      "Dou a minha opinião com secondo me ou sono contrario / contraria.",
      "Comparo com da un lato… dall’altro e falo de vantaggi e svantaggi.",
      "Depois de se uso avessi, potessi ou fossi, e na outra parte o condizionale (andrei, farei)."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.reclamo",
    "kind": "guided",
    "codes": [],
    "lesson": "itp-b1-u12-l05",
    "title": "Uma reclamação formal",
    "instructions": "Escreva uma reclamação formal (real ou inventada) sobre um aparelho com defeito, um hotel ou um serviço. Use Lei: comece com Gentile… e Le scrivo per segnalare…, explique o problema com conectivos (dato che, anche se, nonostante, perciò) e peça uma solução (o reembolso, o conserto…). Termine com Cordiali saluti.",
    "prompts": [
      "Che problema vuoi segnalare?",
      "Che cosa chiedi?"
    ],
    "requirements": [
      {
        "id": "formal",
        "label": "Você escreve em registro formal (Le scrivo per…)",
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
        "label": "Você usa pelo menos um conectivo (dato che, anche se, nonostante, perciò)",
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
        "label": "Você pede uma solução (il rimborso, riparare, cambiare…)",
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
        "label": "Você termina com ponto final, ponto de exclamação ou de interrogação",
        "kind": "end_punctuation"
      }
    ],
    "model": "Gentile Direzione, Le scrivo per segnalare un problema con la lavatrice che ho comprato il mese scorso. Dato che è ancora in garanzia, ho chiamato l'assistenza clienti tre volte. Nonostante le mie chiamate, nessuno è venuto a riparare il guasto. Anche se capisco che avete molto lavoro, aspetto da due settimane. Perciò chiedo una lavatrice nuova o il rimborso. Cordiali saluti.",
    "checklist": [
      "Uso Lei e as fórmulas Gentile…, Le scrivo per segnalare…, Cordiali saluti.",
      "Explico o problema com dato che, anche se (com indicativo), nonostante ou perciò.",
      "Peço uma solução concreta: il rimborso, riparare, cambiare."
    ]
  },
  {
    "language": "it",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "itp.b1.wt.libero-problema",
    "kind": "free",
    "codes": [],
    "lesson": "itp-b1-u12-final",
    "block": 1,
    "title": "Escrita livre: um problema que você resolveu",
    "instructions": "Conte um problema que você teve (em casa, numa viagem, no trabalho ou com algo que comprou) e como resolveu. Explique as causas e as consequências com conectivos e diga o que você aprendeu. Não existe uma resposta certa: compare o seu texto com o modelo e revise a lista.",
    "prompts": [
      "Che problema hai avuto?",
      "Come l’hai risolto?",
      "Che cosa hai imparato?"
    ],
    "requirements": [
      {
        "id": "connectors",
        "label": "Dica: una as ideias com dato che, anche se, nonostante, perciò",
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
        "label": "Dica: diga como foi resolvido (risolto, riparato, alla fine…)",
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
        "label": "Dica: umas 80 palavras",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "L'anno scorso ho avuto un problema con il mio portatile. Dato che era guasto, per una settimana sono andata a lavorare in ufficio. Ho chiamato l'assistenza clienti, ma all'inizio non c'era nessuno. Anche se ero molto stanca, ho scritto una lamentela gentile e ho spiegato tutto. Nonostante le feste, il giorno dopo è venuto un tecnico e ha risolto il problema in un'ora. Alla fine il negozio mi ha chiesto scusa. Perciò adesso penso che con calma si può risolvere quasi tutto. E se c'è un problema, è meglio chiamare subito l'assistenza clienti!",
    "checklist": [
      "Conto o problema em ordem com o passato prossimo e o imperfetto.",
      "Uno as ideias com dato che, anche se, nonostante e perciò.",
      "Digo como foi resolvido e o que aprendi."
    ]
  }
];
