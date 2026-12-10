// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const DE_FROM_IT_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.erlebnis",
    "kind": "guided",
    "codes": [],
    "lesson": "dei-b1-u01-l05",
    "title": "Un’esperienza indimenticabile",
    "instructions": "Scrivi un breve racconto (vero o inventato) su un’esperienza indimenticabile: quando e dove è successo, che cosa hai fatto per la prima volta e come ti sei sentito. Visto che è un testo scritto, usa il Präteritum (ging, kam, sah, fand, blieb, war, hatte), un’espressione di esperienza (zum ersten Mal, noch nie, schon einmal, mehrmals) e un’indicazione di tempo (vor drei Jahren, letzten Sommer, im Juli…).",
    "prompts": [
      "Was war dein schönstes Erlebnis?",
      "Wann und wo war das? Was hast du dort erlebt?"
    ],
    "requirements": [
      {
        "id": "prateritum",
        "label": "Usi il Präteritum di un verbo forte (ging, kam, sah, fand, blieb…)",
        "kind": "pattern",
        "patterns": [
          [
            "ging|kam|sah|fand|blieb|gingen|kamen|sahen|fanden|blieben"
          ]
        ]
      },
      {
        "id": "experience",
        "label": "Usi zum ersten Mal, noch nie, schon einmal o mehrmals",
        "kind": "pattern",
        "patterns": [
          [
            "zum",
            "ersten",
            "mal"
          ],
          [
            "noch",
            "nie"
          ],
          [
            "schon",
            "einmal"
          ],
          [
            "mehrmals"
          ]
        ]
      },
      {
        "id": "when",
        "label": "Dici quando è successo (vor drei Jahren, letzten Sommer, im Juli, damals…)",
        "kind": "pattern",
        "patterns": [
          [
            "vor",
            "<NUMBER>|einem|einer|zwei|drei|vier|fünf|sechs|zehn|vielen"
          ],
          [
            "letzten|letztes|letzte"
          ],
          [
            "im",
            "<NUMBER>|januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember|sommer|winter|herbst|frühling|urlaub"
          ],
          [
            "damals"
          ],
          [
            "gestern"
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
    "model": "Vor drei Jahren ging ich zum ersten Mal allein ins Ausland. Ich hatte ein bisschen Angst, aber ich war mutig. Im Juli kam ich nach Wien und blieb zwei Monate. Dort lernte ich Deutsch und fand viele neue Freunde. Diese Reise war mein schönstes Erlebnis. Ich erinnere mich noch oft an den Sommer: Er war unvergesslich!",
    "checklist": [
      "Scrivo il racconto al Präteritum (ging, kam, sah, fand, blieb, war, hatte), come un testo scritto.",
      "Dico quando è successo (vor drei Jahren, letzten Sommer) e se era la prima volta (zum ersten Mal, noch nie).",
      "Racconto come mi sono sentito (mutig, Angst, unvergesslich)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.freizeit",
    "kind": "guided",
    "codes": [],
    "lesson": "dei-b1-u02-l05",
    "title": "Il mio tempo libero",
    "instructions": "Racconta che cosa fai nel tempo libero (vero o inventato): un hobby, un’associazione o un volontariato. Di’ quanto spesso lo fai, da quando e perché (um … zu), e qualcosa che ti piacerebbe provare. Usa almeno una volta l’infinito con zu (ich versuche, … zu …; es macht mir Spaß, … zu …; ich habe Lust, … zu …).",
    "prompts": [
      "Was machst du in deiner Freizeit?",
      "Warum machst du das? Was möchtest du gern versuchen?"
    ],
    "requirements": [
      {
        "id": "zu-infinitive",
        "label": "Usi versuchen, Spaß, Lust o un verbo separabile con zu (anzufangen…) + infinito",
        "kind": "pattern",
        "patterns": [
          [
            "versuche|versuchst|versucht|versuchen",
            "<WORD>"
          ],
          [
            "spaß|spass",
            "<WORD>"
          ],
          [
            "lust",
            "<WORD>"
          ],
          [
            "anzufangen|aufzuhören|kennenzulernen|anzumelden"
          ]
        ]
      },
      {
        "id": "um-zu",
        "label": "Dici perché lo fai con um … zu",
        "kind": "pattern",
        "patterns": [
          [
            "um",
            "<WORD>",
            "zu"
          ],
          [
            "um",
            "<WORD>",
            "<WORD>",
            "zu"
          ],
          [
            "um",
            "<WORD>",
            "<WORD>",
            "<WORD>",
            "zu"
          ],
          [
            "um",
            "<WORD>",
            "<WORD>",
            "<WORD>",
            "<WORD>",
            "zu"
          ],
          [
            "um",
            "<WORD>",
            "kennenzulernen|anzufangen|anzumelden"
          ],
          [
            "um",
            "<WORD>",
            "<WORD>",
            "kennenzulernen|anzufangen|anzumelden"
          ]
        ]
      },
      {
        "id": "frequency",
        "label": "Dici quanto spesso (regelmäßig, jeden Samstag, zweimal in der Woche…)",
        "kind": "pattern",
        "patterns": [
          [
            "regelmäßig|regelmaessig"
          ],
          [
            "jeden|jede|jedes"
          ],
          [
            "einmal|zweimal|dreimal"
          ],
          [
            "montags|samstags|sonntags|abends|morgens|mittags"
          ],
          [
            "oft|immer"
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
    "model": "In meiner Freizeit spiele ich Fußball in einem Verein. Ich habe vor drei Jahren angefangen, um neue Leute kennenzulernen. Wir trainieren regelmäßig, zweimal in der Woche, und am Samstag spielen wir gemeinsam gegen andere Mannschaften. Außerdem mache ich ein Ehrenamt: Ich helfe Kindern beim Lesen. Es macht mir viel Spaß, mit ihnen zu arbeiten. Nächstes Jahr möchte ich versuchen, auch zu malen.",
    "checklist": [
      "Uso l’infinito con zu alla fine della frase (… zu machen) e, nei verbi separabili, in mezzo (anzufangen).",
      "Spiego perché faccio qualcosa con um … zu.",
      "Dico quanto spesso e da quando (regelmäßig, zweimal in der Woche, vor drei Jahren)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.anekdote",
    "kind": "guided",
    "codes": [],
    "lesson": "dei-b1-u03-l05",
    "title": "Un aneddoto",
    "instructions": "Scrivi un aneddoto (vero o inventato): qualcosa di divertente, imbarazzante o una coincidenza. Visto che è un racconto scritto, usa il Präteritum (ging, kam, sah, war…), almeno una volta il Plusquamperfekt (nachdem ich … angekommen war / … gegessen hatte) e connettivi come bevor, während, als, auf einmal, sofort o inzwischen. Finisci dicendo come ti sei sentito (überrascht, erschrocken, peinlich…).",
    "prompts": [
      "Was ist dir einmal Lustiges oder Peinliches passiert?",
      "Wann und wo war das? Was ist dann passiert?"
    ],
    "requirements": [
      {
        "id": "plusquamperfekt",
        "label": "Usi il Plusquamperfekt (… angekommen war, … gegessen hatte)",
        "kind": "pattern",
        "patterns": [
          [
            "gegessen|gemacht|gegangen|gekommen|angekommen|gesehen|gefunden|verloren|vergessen|verlaufen|verpasst|gekauft|getrunken|gefahren|geflogen|gearbeitet|gelernt|erlebt|kennengelernt|gewartet|genommen|getroffen|bekommen|geschlafen|gelesen|gespielt|gekocht|organisiert|erzählt|gewohnt|besucht|gerufen|passiert|geblieben|gereist|gebracht|bestellt|angefangen|aufgehört|gesammelt",
            "hatte|hatten|hattest|war|waren|warst"
          ]
        ]
      },
      {
        "id": "nachdem",
        "label": "Usi nachdem",
        "kind": "pattern",
        "patterns": [
          [
            "nachdem"
          ]
        ]
      },
      {
        "id": "connectors",
        "label": "Usi bevor, während, als, auf einmal, sofort o inzwischen",
        "kind": "pattern",
        "patterns": [
          [
            "bevor"
          ],
          [
            "während|waehrend"
          ],
          [
            "als"
          ],
          [
            "auf",
            "einmal"
          ],
          [
            "sofort"
          ],
          [
            "inzwischen"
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
    "model": "Letzten Sommer war ich zum ersten Mal in Berlin. Nachdem ich am Bahnhof angekommen war, wollte ich sofort ins Hotel gehen. Aber ich hatte mich verlaufen, und auf einmal war ich in einem großen Park. Während ich mein Handy suchte, kam ein Mann zu mir. Es war zufällig mein alter Lehrer aus Spanien! So ein Zufall! Wir gingen zusammen essen, und er erzählte mir viele Geschichten. Ich war sehr überrascht.",
    "checklist": [
      "Scrivo il racconto al Präteritum e uso il Plusquamperfekt per quello che era successo prima (nachdem ich … war / hatte).",
      "Metto in ordine la storia con bevor, während, als, auf einmal, sofort o inzwischen, con il verbo alla fine dopo nachdem, bevor, während e als.",
      "Dico come mi sono sentito (überrascht, erschrocken, peinlich)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.traeume",
    "kind": "guided",
    "codes": [],
    "lesson": "dei-b1-u04-l05",
    "title": "I tuoi sogni e i tuoi progetti",
    "instructions": "Racconta i tuoi sogni e i tuoi progetti (veri o inventati): che cosa faresti se avessi più tempo o più soldi, qual è il tuo desiderio più grande e che cosa hai in programma. Usa il Konjunktiv II (wäre, hätte, könnte, würde + infinito), una condizione con wenn e una parola di desiderio o di obiettivo (der Wunsch, das Ziel, ich wünsche mir…).",
    "prompts": [
      "Was würdest du machen, wenn du mehr Zeit hättest?",
      "Was ist dein größter Wunsch?",
      "Was hast du vor?"
    ],
    "requirements": [
      {
        "id": "konjunktiv",
        "label": "Usi il Konjunktiv II (ich wäre, ich hätte, ich könnte, ich würde…)",
        "kind": "pattern",
        "patterns": [
          [
            "wäre|wärst|wären|wärt|waere|waerst|waeren|hätte|hättest|hätten|hättet|haette|haettest|haetten|könnte|könntest|könnten|koennte|koenntest|koennten|würde|würdest|würden|würdet|wuerde|wuerdest|wuerden"
          ]
        ]
      },
      {
        "id": "wenn",
        "label": "Immagini una condizione con wenn (Wenn ich Zeit hätte, …)",
        "kind": "pattern",
        "patterns": [
          [
            "wenn",
            "ich|du|er|sie|wir|man|mein|meine"
          ]
        ]
      },
      {
        "id": "wish",
        "label": "Parli di un desiderio o di un obiettivo (Wunsch, Ziel, ich wünsche mir, eines Tages…)",
        "kind": "pattern",
        "patterns": [
          [
            "wunsch|wünsche|ziel|ziele|traum"
          ],
          [
            "wünsche",
            "mir"
          ],
          [
            "eines",
            "tages"
          ],
          [
            "irgendwann"
          ],
          [
            "habe|hast|hat|haben",
            "vor"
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
    "model": "Mein größter Wunsch ist eine Weltreise. Wenn ich mehr Geld hätte, würde ich zuerst nach Japan fliegen. Deshalb spare ich jeden Monat 100 Euro. Wenn ich mehr Zeit hätte, könnte ich auch Japanisch lernen. Mein Ziel ist, im Sommer nach Wien zu fahren. Und eines Tages wäre ich gern selbstständig!",
    "glossary": [
      {
        "term": "Japanisch",
        "meaning": "giapponese (la lingua)"
      }
    ],
    "checklist": [
      "Uso wäre e hätte per sein e haben, e würde + infinito per gli altri verbi.",
      "Nella parte con wenn, il verbo va alla fine; l’altra parte comincia con il verbo (…, würde ich…).",
      "Racconto un desiderio o un obiettivo con der Wunsch, das Ziel o ich wünsche mir."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.libre-zehn-jahre",
    "kind": "free",
    "codes": [],
    "lesson": "dei-b1-u04-final",
    "block": 1,
    "title": "Scrittura libera: la tua vita fra dieci anni",
    "instructions": "Immagina la tua vita fra dieci anni: dove abiterai, che lavoro farai, con chi starai e quali obiettivi avrai raggiunto. Puoi dire anche che cosa faresti se potessi scegliere. Non c’è una risposta giusta: confronta il tuo testo con il modello e ripassa la lista di controllo.",
    "prompts": [
      "Wo wohnst du in zehn Jahren?",
      "Was ist dein Ziel für die Zukunft?",
      "Was würdest du machen, wenn du reich wärst?"
    ],
    "requirements": [
      {
        "id": "time",
        "label": "Suggerimento: di’ quando (in zehn Jahren, eines Tages, irgendwann…)",
        "kind": "pattern",
        "patterns": [
          [
            "in",
            "<NUMBER>|zehn|zwanzig",
            "jahren"
          ],
          [
            "eines",
            "tages"
          ],
          [
            "irgendwann"
          ]
        ],
        "optional": true
      },
      {
        "id": "future",
        "label": "Suggerimento: parla del futuro con werden (ich werde … wohnen) o con il presente",
        "kind": "pattern",
        "patterns": [
          [
            "werde|wirst|wird|werden"
          ]
        ],
        "optional": true
      },
      {
        "id": "konjunktiv",
        "label": "Suggerimento: immagina con il Konjunktiv II (wenn ich … hätte, würde ich…)",
        "kind": "pattern",
        "patterns": [
          [
            "wäre|wärst|wären|wärt|waere|waerst|waeren|hätte|hättest|hätten|hättet|haette|haettest|haetten|könnte|könntest|könnten|koennte|koenntest|koennten|würde|würdest|würden|würdet|wuerde|wuerdest|wuerden"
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
    "model": "In zehn Jahren bin ich 35 Jahre alt. Ich glaube, ich werde in Salzburg wohnen, in einer kleinen Wohnung mit Garten, weil die Stadt sehr schön ist. Ich werde selbstständig arbeiten, vielleicht als Lehrerin für Spanisch. Mein Ziel ist, gut Deutsch zu sprechen, und ich glaube, ich werde es erreichen. Ich habe vor, jedes Jahr meine Familie in Argentinien zu besuchen. Wenn ich mehr Geld hätte, würde ich auch eine Weltreise machen. Das ist mein größter Wunsch, und irgendwann mache ich das bestimmt!",
    "glossary": [
      {
        "term": "bestimmt",
        "meaning": "sicuramente, di sicuro"
      }
    ],
    "checklist": [
      "Dico quando: in zehn Jahren, eines Tages, irgendwann.",
      "Parlo del futuro con ich werde + infinito (o con il presente e un’indicazione di tempo).",
      "Immagino con wenn + hätte / wäre e würde + infinito, con il verbo alla fine dopo wenn."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.arbeit",
    "kind": "guided",
    "codes": [],
    "lesson": "dei-b1-u05-l05",
    "title": "Il tuo lavoro",
    "instructions": "Descrivi il tuo lavoro (vero o inventato) o il lavoro che ti piacerebbe fare: l’azienda, il tuo orario, i tuoi compiti e i tuoi colleghi. Usa almeno una frase relativa (eine Kollegin, die…; ein Unternehmen, das…) e una domanda indiretta (ich weiß nicht, ob…; können Sie mir sagen, wann…?).",
    "prompts": [
      "Wo arbeitest du?",
      "Wie ist deine Arbeitszeit?",
      "Was sind deine Aufgaben?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Descrivi qualcuno o qualcosa con una frase relativa (eine Kollegin, die…)",
        "kind": "pattern",
        "patterns": [
          [
            "kollege|kollegen|kollegin|kolleginnen|chef|chefin|unternehmen|firma|mitarbeiter|mitarbeiterin|kunde|kunden|kundin|abteilung|aufgabe|aufgaben|arbeit|büro",
            "der|die|das|den|dem|mit|für"
          ]
        ]
      },
      {
        "id": "indirect",
        "label": "Fai una domanda indiretta (ich weiß nicht, ob…; sagen, wann…)",
        "kind": "pattern",
        "patterns": [
          [
            "ob"
          ],
          [
            "sagen",
            "wann|wo|wie|was|wer|warum|wohin|woher"
          ]
        ]
      },
      {
        "id": "work",
        "label": "Parli del tuo orario o dei tuoi compiti (Arbeitszeit, Teilzeit, Überstunden, Aufgabe…)",
        "kind": "pattern",
        "patterns": [
          [
            "arbeitszeit|teilzeit|vollzeit|überstunden|ueberstunden|aufgabe|aufgaben|besprechung|besprechungen"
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
    "model": "Ich arbeite in einem Unternehmen in Basel, das Fahrräder baut. Ich bin in der Abteilung für Kunden und arbeite in Teilzeit, von acht bis eins. Meine Aufgaben sind interessant: Ich spreche mit Kunden, die aus vielen Ländern kommen. Ich habe eine Kollegin, die sehr nett ist und mir oft hilft. Manchmal machen wir Überstunden, aber nicht oft. Ich weiß noch nicht, ob ich nächstes Jahr in Vollzeit arbeite.",
    "glossary": [
      {
        "term": "interessant",
        "meaning": "interessante"
      },
      {
        "term": "Ländern",
        "meaning": "paesi (das Land, die Länder)"
      },
      {
        "term": "manchmal",
        "meaning": "a volte"
      },
      {
        "term": "nächstes",
        "meaning": "prossimo (nächstes Jahr = l’anno prossimo)"
      },
      {
        "term": "eins",
        "meaning": "l’una (von acht bis eins = dalle otto all’una)"
      }
    ],
    "checklist": [
      "Nella frase relativa, il relativo ha il genere della parola (der, die, das) e il verbo va alla fine.",
      "Dopo ob o una parola interrogativa in una domanda indiretta, il verbo va alla fine.",
      "Parlo del mio orario e dei miei compiti con il lessico dell’unità."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.reise",
    "kind": "guided",
    "codes": [],
    "lesson": "dei-b1-u06-l05",
    "title": "Un messaggio da un viaggio",
    "instructions": "Scrivi a un amico un messaggio da un viaggio (vero o inventato) in Germania, Austria o Svizzera: dove sei, dove dormi, quali luoghi d’interesse hai visitato e che cosa è successo. Usa wegen, trotz o während con il genitivo (wegen des Regens, trotz der Verspätung…) e il lessico dei viaggi dell’unità.",
    "prompts": [
      "Wo bist du jetzt?",
      "Welche Sehenswürdigkeiten hast du besichtigt?",
      "Wie ist die Landschaft?"
    ],
    "requirements": [
      {
        "id": "genitive",
        "label": "Usi wegen, trotz o während con il genitivo (wegen des Regens, trotz der Verspätung…)",
        "kind": "pattern",
        "patterns": [
          [
            "wegen|trotz|während",
            "des|der|meines|meiner|unseres|unserer|eines|einer"
          ]
        ]
      },
      {
        "id": "places",
        "label": "Parli di luoghi d’interesse o del paesaggio (Altstadt, Schloss, Burg, Landschaft…)",
        "kind": "pattern",
        "patterns": [
          [
            "sehenswürdigkeit|sehenswürdigkeiten|altstadt|schloss|burg|denkmal|landschaft|gegend|führung"
          ]
        ]
      },
      {
        "id": "stay",
        "label": "Dici dove dormi o come viaggi (Unterkunft, Jugendherberge, Zug, umsteigen…)",
        "kind": "pattern",
        "patterns": [
          [
            "unterkunft|jugendherberge|hotel|zug|umsteigen|verspätung|reiseführer|bus|auto"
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
    "model": "Hallo Ana! Ich bin seit drei Tagen in Salzburg. Ich schlafe in einer Jugendherberge, die nicht weit von der Altstadt ist. Gestern habe ich eine Führung durch die Altstadt gemacht, und dann bin ich zur Burg gegangen. Trotz des Regens war die Landschaft sehr schön. Morgen fahre ich mit dem Zug nach Wien, aber wegen der Verspätung muss ich in Linz umsteigen. Bis bald!",
    "glossary": [
      {
        "term": "Linz",
        "meaning": "Linz, città dell’Austria"
      }
    ],
    "checklist": [
      "Dopo wegen, trotz e während uso il genitivo: des + -s (maschile e neutro) o der (femminile).",
      "Racconto che cosa ho visitato e com’è il paesaggio con il lessico dell’unità.",
      "Uso il Perfekt per quello che ho già fatto (ich habe … gemacht, ich bin … gegangen), come il passato prossimo."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.gesundheit",
    "kind": "guided",
    "codes": [],
    "lesson": "dei-b1-u07-l05",
    "title": "Consigli per dormire meglio",
    "instructions": "Un’amica ti racconta che dorme male ed è sempre stanca. Scrivile un messaggio con dei consigli: che cosa dovrebbe fare (du solltest…, man sollte…), un rapporto con je … desto e una tua abitudine che ti fa bene (ich bewege mich…, ich entspanne mich…).",
    "prompts": [
      "Was sollte man für einen guten Schlaf machen?",
      "Welche gesunde Gewohnheit hast du?"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "Dai un consiglio con du solltest o man sollte",
        "kind": "pattern",
        "patterns": [
          [
            "solltest"
          ],
          [
            "sollte"
          ],
          [
            "solltet"
          ]
        ]
      },
      {
        "id": "je-desto",
        "label": "Usi je … desto (je später…, desto schlechter…)",
        "kind": "pattern",
        "patterns": [
          [
            "desto",
            "<WORD>"
          ]
        ]
      },
      {
        "id": "habit",
        "label": "Parli di un’abitudine (die Gewohnheit, ich bewege mich, ich entspanne mich, ich ernähre mich…)",
        "kind": "pattern",
        "patterns": [
          [
            "gewohnheit|gewohnheiten"
          ],
          [
            "bewege|entspanne|ernähre",
            "ich|mich"
          ],
          [
            "ich",
            "bewege|entspanne|ernähre"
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
    "model": "Hallo Nina, du schläfst schlecht? Ich habe drei Tipps für dich. Je später du Kaffee trinkst, desto schlechter schläfst du. Deshalb solltest du nach vier Uhr keinen Kaffee mehr trinken. Abends sollte das Handy nicht im Schlafzimmer liegen. Außerdem solltest du dich mehr bewegen: Ich fahre jeden Tag mit dem Fahrrad zur Arbeit, das ist eine gute Gewohnheit. Und am Wochenende entspanne ich mich im Park. Bis bald! Dein Ben.",
    "checklist": [
      "Do consigli con du solltest / man sollte + infinito alla fine.",
      "Uso je … desto con il verbo alla fine dopo je e subito dopo desto + comparativo.",
      "Racconto una mia abitudine con un verbo riflessivo (ich bewege mich, ich entspanne mich)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.medien",
    "kind": "guided",
    "codes": [],
    "lesson": "dei-b1-u08-l05",
    "title": "I tuoi apparecchi e i tuoi dati",
    "instructions": "Racconta quali apparecchi hai e che cosa ci fai (salvare, cancellare, caricare o condividere foto…), qualcosa che è successo ai tuoi dati o alle tue foto (usa il passivo al passato: wurde gelöscht, wurden gespeichert) e di che cosa ti occupi o che cosa aspetti (sich beschäftigen mit, warten auf).",
    "prompts": [
      "Welche Geräte hast du?",
      "Was machst du mit deinen Fotos?"
    ],
    "requirements": [
      {
        "id": "passive",
        "label": "Usi il passivo al passato (wurde gelöscht, wurden gespeichert…)",
        "kind": "pattern",
        "patterns": [
          [
            "wurde|wurden",
            "gelöscht|gespeichert|hochgeladen|geteilt|gezeigt|gebaut|gemacht|gekauft|geschrieben|gefunden|gesehen|gelesen|untersucht|bezahlt"
          ],
          [
            "wurde|wurden",
            "<WORD>",
            "gelöscht|gespeichert|hochgeladen|geteilt|gezeigt|gebaut|gemacht|gekauft|geschrieben|gefunden|gesehen|gelesen|untersucht|bezahlt"
          ],
          [
            "wurde|wurden",
            "<WORD>",
            "<WORD>",
            "gelöscht|gespeichert|hochgeladen|geteilt|gezeigt|gebaut|gemacht|gekauft|geschrieben|gefunden|gesehen|gelesen|untersucht|bezahlt"
          ]
        ]
      },
      {
        "id": "preposition",
        "label": "Usi un verbo con preposizione (warten auf, sich beschäftigen mit) o darüber / worüber",
        "kind": "pattern",
        "patterns": [
          [
            "warte|wartest|wartet|warten",
            "auf|ich|du|wir|nicht"
          ],
          [
            "beschäftige|beschäftigst|beschäftigt|beschäftigen",
            "mich|dich|sich|uns|ich"
          ],
          [
            "darüber|worüber|darauf|worauf"
          ]
        ]
      },
      {
        "id": "tech",
        "label": "Usi una parola dell’unità (das Gerät, speichern, löschen, hochladen, teilen…)",
        "kind": "pattern",
        "patterns": [
          [
            "gerät|geräte|bildschirm|daten|speichere|speichern|lösche|löschen|lade|hochladen|teile|teilen|erreichbar|abhängig"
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
    "model": "Ich habe zwei Geräte: ein Handy und einen Computer. Auf dem Handy speichere ich viele Fotos, und manchmal teile ich sie mit meiner Familie. Letzte Woche wurden viele Fotos gelöscht! Das war ein großes Problem. Jetzt lade ich meine Fotos jeden Sonntag ins Internet hoch. Abends beschäftige ich mich mit Musik und lese eine Zeitschrift. Und am Wochenende warte ich nicht auf Nachrichten: Dann bin ich nicht erreichbar.",
    "checklist": [
      "Uso il passivo al passato con wurde / wurden + participio alla fine.",
      "Uso i verbi con la loro preposizione: warten auf, sich beschäftigen mit, sprechen über.",
      "Uso hochladen come separabile (ich lade … hoch)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.libre-handy",
    "kind": "free",
    "codes": [],
    "lesson": "dei-b1-u08-final",
    "block": 1,
    "title": "Scrittura libera: potremmo vivere senza cellulare?",
    "instructions": "Scrivi la tua opinione: potresti vivere senza cellulare? Racconta per che cosa lo usi, quanto tempo passi davanti allo schermo, che cosa faresti se non lo avessi per una settimana e se pensi di dipenderne. Non c’è una risposta giusta: confronta il tuo testo con il modello e ripassa la lista.",
    "prompts": [
      "Könntest du eine Woche ohne Handy sein?",
      "Was machst du jeden Tag mit deinem Handy?",
      "Bist du abhängig von deinem Handy?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Suggerimento: di’ la tua opinione (ich glaube, ich finde, meiner Meinung nach…)",
        "kind": "pattern",
        "patterns": [
          [
            "ich",
            "glaube|finde"
          ],
          [
            "meiner",
            "meinung",
            "nach"
          ]
        ],
        "optional": true
      },
      {
        "id": "unreal",
        "label": "Suggerimento: di’ che cosa faresti senza cellulare (ich würde…, ich könnte…, wenn ich … hätte)",
        "kind": "pattern",
        "patterns": [
          [
            "würde|könnte|hätte|wäre"
          ]
        ],
        "optional": true
      },
      {
        "id": "unit",
        "label": "Suggerimento: usa parole dell’unità (abhängig, erreichbar, der Bildschirm, speichern…)",
        "kind": "pattern",
        "patterns": [
          [
            "abhängig|erreichbar|bildschirm|speichere|gespeichert|teile|warte"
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
    "model": "Ich glaube, ich könnte nicht ohne Handy sein. Ich brauche es jeden Tag: Ich schreibe Nachrichten, ich höre Musik und ich lese eine Zeitschrift auf dem Bildschirm. Meine Fotos werden auf dem Handy gespeichert, und ich teile sie mit meiner Familie. Aber ich bin ein bisschen abhängig: Jeden Tag sehe ich vier Stunden auf den Bildschirm. Wenn ich eine Woche kein Handy hätte, würde ich mehr lesen und besser schlafen. Meiner Meinung nach sollte man abends nicht erreichbar sein. Deshalb ist mein Handy ab zehn Uhr aus. Je weniger ich auf den Bildschirm sehe, desto besser geht es mir.",
    "checklist": [
      "Do la mia opinione (ich glaube, meiner Meinung nach) e la motivo con un esempio.",
      "Dico che cosa farei senza cellulare con il Konjunktiv II (≈ condizionale: ich würde…, wenn ich … hätte).",
      "Uso parole dell’unità: abhängig, erreichbar, der Bildschirm, speichern, teilen."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.umwelt",
    "kind": "guided",
    "codes": [],
    "lesson": "dei-b1-u09-l05",
    "title": "Quello che fai per l’ambiente",
    "instructions": "Racconta che cosa fai (o potresti fare) per l’ambiente: come fai la raccolta differenziata, come ti sposti in città e come risparmi elettricità o acqua. Usa almeno una congiunzione doppia (sowohl … als auch, weder … noch, entweder … oder) e di’ a che scopo lo fai con damit.",
    "prompts": [
      "Was machst du für die Umwelt?",
      "Wie fährst du zur Arbeit oder zur Universität?"
    ],
    "requirements": [
      {
        "id": "double",
        "label": "Usi una congiunzione doppia (sowohl … als auch, weder … noch, entweder … oder)",
        "kind": "pattern",
        "patterns": [
          [
            "sowohl"
          ],
          [
            "weder"
          ],
          [
            "entweder"
          ]
        ]
      },
      {
        "id": "damit",
        "label": "Dici lo scopo con damit (…, damit die Luft sauber bleibt)",
        "kind": "pattern",
        "patterns": [
          [
            "damit"
          ]
        ]
      },
      {
        "id": "environment",
        "label": "Usi parole dell’unità (der Müll, trennen, der Strom, verbrauchen, die Umwelt…)",
        "kind": "pattern",
        "patterns": [
          [
            "müll|umwelt|strom|luft|verpackung|verpackungen|pfandflasche|pfandflaschen|klimawandel|trenne|trennen|verbrauche|verbrauchen|verschwende|verschwenden|umweltfreundlich|nachhaltig"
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
    "model": "Ich versuche, die Umwelt zu schützen. Zu Hause trenne ich den Müll: Papier kommt in die blaue Tonne und Verpackungen in die gelbe Tonne. Die Pfandflaschen bringe ich in den Supermarkt. Zur Arbeit fahre ich entweder mit dem Fahrrad oder mit dem Bus, damit die Luft sauber bleibt. Ich habe weder ein Auto noch einen Fernseher. Abends mache ich den Computer aus, damit ich weniger Strom verbrauche. Das ist sowohl gut für die Umwelt als auch für mein Geld.",
    "checklist": [
      "Uso una congiunzione doppia completa: sowohl … als auch, weder … noch o entweder … oder.",
      "Dopo damit metto il verbo alla fine (…, damit die Luft sauber bleibt).",
      "Con weder … noch non aggiungo nicht né kein."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.nachricht",
    "kind": "guided",
    "codes": [],
    "lesson": "dei-b1-u10-l05",
    "title": "Una notizia della tua città",
    "instructions": "Racconta una notizia della tua città (vera o inventata): che cosa è successo, dove e quando, e che cosa dicono la gente, il giornale o la polizia. Usa il Präteritum delle notizie (war, gab, kam, fand … statt), laut + dativo (laut der Zeitung, laut einer Umfrage) e almeno un “sagt, dass …”.",
    "prompts": [
      "Was ist passiert? Wo und wann?",
      "Was sagen die Leute oder die Zeitung?"
    ],
    "requirements": [
      {
        "id": "praeteritum",
        "label": "Usi il Präteritum delle notizie (war, gab, kam, fand … statt…)",
        "kind": "pattern",
        "patterns": [
          [
            "war|waren|gab|kam|kamen|fand|fanden|wählte|wählten|ging|sah|blieb"
          ]
        ]
      },
      {
        "id": "laut",
        "label": "Dici secondo chi con laut + dativo (laut der Zeitung, laut einer Umfrage…)",
        "kind": "pattern",
        "patterns": [
          [
            "laut",
            "der|dem|einer|einem|den"
          ]
        ]
      },
      {
        "id": "dass",
        "label": "Riferisci quello che ha detto qualcuno con sagt, dass … (o berichtet, dass …)",
        "kind": "pattern",
        "patterns": [
          [
            "sagt|sagen|berichtet|berichten|schreibt|glaubt",
            "dass"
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
    "model": "Letzte Woche fand in meiner Stadt ein großes Fest statt. Laut der Zeitung kamen sehr viele Leute in den Park. Es gab Musik, Essen und ein Feuerwerk. Meine Nachbarin sagt, dass es das beste Fest seit Jahren war. Aber es gab auch ein Problem: Die Züge kamen zu spät. Die Stadt sagt, dass es bald mehr Züge gibt.",
    "checklist": [
      "Racconto i fatti al Präteritum (war, gab, kam, fand … statt).",
      "Dico secondo chi con laut + dativo (laut der Zeitung, laut der Polizei).",
      "Dopo sagt, dass … metto il verbo alla fine."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.meinung",
    "kind": "guided",
    "codes": [],
    "lesson": "dei-b1-u11-l05",
    "title": "La tua opinione in un forum",
    "instructions": "Un forum chiede: “Lavorare solo quattro giorni a settimana?” (oppure scegli un altro tema: niente macchine in centro, cellulari a scuola…). Scrivi la tua opinione: indica un vantaggio e uno svantaggio con einerseits … andererseits, concedi qualcosa con zwar … aber o obwohl e di’ se sei a favore o contro.",
    "prompts": [
      "Soll man nur vier Tage arbeiten?",
      "Bist du dafür oder dagegen? Warum?"
    ],
    "requirements": [
      {
        "id": "einerseits",
        "label": "Confronti due lati con einerseits … andererseits",
        "kind": "pattern",
        "patterns": [
          [
            "einerseits"
          ],
          [
            "andererseits"
          ]
        ]
      },
      {
        "id": "concession",
        "label": "Concedi qualcosa con zwar … aber o obwohl",
        "kind": "pattern",
        "patterns": [
          [
            "zwar"
          ],
          [
            "obwohl"
          ]
        ]
      },
      {
        "id": "position",
        "label": "Dici la tua posizione (ich bin dafür / dagegen, meiner Ansicht nach…)",
        "kind": "pattern",
        "patterns": [
          [
            "bin",
            "dafür|dagegen|dafuer"
          ],
          [
            "meiner",
            "ansicht|meinung",
            "nach"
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
    "model": "Soll man nur vier Tage arbeiten? Einerseits hat man dann mehr Freizeit, und das ist ein großer Vorteil. Andererseits muss man an vier Tagen sehr lange arbeiten. Das ist zwar ein Nachteil, aber ich finde die Vier-Tage-Woche trotzdem sinnvoll. Meiner Ansicht nach ist die Familie wichtiger als die Arbeit. Deshalb bin ich dafür.",
    "checklist": [
      "Indico almeno un vantaggio e uno svantaggio (einerseits … andererseits, der Vorteil, der Nachteil).",
      "Concedo qualcosa con zwar … aber o obwohl (con il verbo alla fine dopo obwohl).",
      "Dico chiaramente se sono a favore o contro e perché."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.antwort-reklamation",
    "kind": "guided",
    "codes": [],
    "lesson": "dei-b1-u12-l05",
    "title": "Rispondere a un reclamo",
    "instructions": "Lavori in un negozio online. Un cliente si lamenta perché il suo tavolo è arrivato in ritardo e danneggiato. Rispondigli con un’e-mail formale: saluta con Sehr geehrter Herr … o Sehr geehrte Frau …, scusati (wir entschuldigen uns für …), offri una soluzione (Ersatz, umtauschen o erstatten) con una condizione con falls e congedati con Mit freundlichen Grüßen e il tuo nome.",
    "prompts": [
      "Welches Problem hat der Kunde?",
      "Welche Lösung haben Sie für ihn?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Saluti con Sehr geehrte … / Sehr geehrter …",
        "kind": "pattern",
        "patterns": [
          [
            "sehr",
            "geehrte|geehrter"
          ]
        ]
      },
      {
        "id": "apology",
        "label": "Ti scusi (wir entschuldigen uns, ich entschuldige mich…)",
        "kind": "pattern",
        "patterns": [
          [
            "entschuldigen",
            "uns|mich"
          ],
          [
            "entschuldige",
            "mich"
          ]
        ]
      },
      {
        "id": "falls",
        "label": "Poni una condizione con falls",
        "kind": "pattern",
        "patterns": [
          [
            "falls"
          ]
        ]
      },
      {
        "id": "closing",
        "label": "Ti congedi con Mit freundlichen Grüßen",
        "kind": "pattern",
        "patterns": [
          [
            "mit",
            "freundlichen",
            "grüßen|grüssen|gruessen"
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
      }
    ],
    "model": "Sehr geehrter Herr Müller, vielen Dank für Ihre E-Mail. Wir entschuldigen uns für die späte Lieferung und für den beschädigten Tisch. Wir schicken Ihnen in drei Tagen einen neuen Tisch als Ersatz. Falls Sie keinen neuen Tisch möchten, können wir Ihnen den Preis auch erstatten. Bitte schicken Sie uns dann die Quittung. Mit freundlichen Grüßen, Petra Schulz",
    "checklist": [
      "Saluto con Sehr geehrter Herr … / Sehr geehrte Frau … e continuo in minuscolo dopo la virgola.",
      "Uso Sie, Ihnen e Ihr con la maiuscola in tutta l’e-mail.",
      "Mi scuso, offro una soluzione chiara e chiudo con Mit freundlichen Grüßen e il mio nome."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dei.b1.wt.libre-beschwerde",
    "kind": "free",
    "codes": [],
    "lesson": "dei-b1-u12-final",
    "block": 1,
    "title": "Scrittura libera: un’e-mail formale di reclamo",
    "instructions": "Scrivi un’e-mail formale di reclamo a un negozio, un hotel o un’azienda (vera o inventata): che cosa hai comprato o prenotato e quando, che problema c’è stato e che conseguenze ha avuto, e quale soluzione chiedi (cambio, rimborso, sostituzione). Non c’è una risposta giusta: confronta il tuo testo con il modello e ripassa la lista di controllo.",
    "prompts": [
      "Was ist passiert?",
      "Was soll die Firma jetzt machen?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Suggerimento: saluta con Sehr geehrte Damen und Herren,",
        "kind": "pattern",
        "patterns": [
          [
            "sehr",
            "geehrte|geehrter"
          ]
        ],
        "optional": true
      },
      {
        "id": "connectors",
        "label": "Suggerimento: collega le idee con sodass, falls, obwohl o weil",
        "kind": "pattern",
        "patterns": [
          [
            "sodass"
          ],
          [
            "falls"
          ],
          [
            "obwohl"
          ],
          [
            "weil"
          ]
        ],
        "optional": true
      },
      {
        "id": "closing",
        "label": "Suggerimento: congedati con Mit freundlichen Grüßen",
        "kind": "pattern",
        "patterns": [
          [
            "mit",
            "freundlichen",
            "grüßen|grüssen|gruessen"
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
    "model": "Sehr geehrte Damen und Herren, im März habe ich bei Ihnen einen Koffer bestellt. Leider kam die Lieferung zehn Tage zu spät, sodass ich ohne den Koffer in den Urlaub gefahren bin. Außerdem war der Koffer beschädigt. Ich bin sehr enttäuscht, weil ich den Koffer für meine Reise nach Wien gekauft habe. Mit Ihrer Firma bin ich sehr unzufrieden. Ich möchte Sie deshalb bitten, mir den Preis zu erstatten. Falls das nicht geht, möchte ich den Koffer umtauschen. Die Quittung schicke ich Ihnen mit dieser E-Mail. Mit freundlichen Grüßen, Laura",
    "checklist": [
      "Comincio con Sehr geehrte Damen und Herren, e chiudo con Mit freundlichen Grüßen e il mio nome.",
      "Racconto che cosa è successo e che conseguenza ha avuto (sodass, weil) e uso Sie, Ihnen, Ihr.",
      "Chiedo una soluzione concreta con gentilezza (Ich möchte Sie bitten, … zu …; falls …)."
    ]
  }
];
