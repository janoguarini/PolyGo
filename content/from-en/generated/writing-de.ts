// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const DE_FROM_EN_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.erlebnis",
    "kind": "guided",
    "codes": [],
    "lesson": "dee-b1-u01-l05",
    "title": "An unforgettable experience",
    "instructions": "Write a short story (real or made up) about an unforgettable experience: when and where it happened, what you did for the first time and how you felt. Since it's a written text, use the Präteritum (ging, kam, sah, fand, blieb, war, hatte), an experience marker (zum ersten Mal, noch nie, schon einmal, mehrmals) and a time marker (vor drei Jahren, letzten Sommer, im Juli…).",
    "prompts": [
      "Was war dein schönstes Erlebnis?",
      "Wann und wo war das? Was hast du dort erlebt?"
    ],
    "requirements": [
      {
        "id": "prateritum",
        "label": "You use the Präteritum of a strong verb (ging, kam, sah, fand, blieb…)",
        "kind": "pattern",
        "patterns": [
          [
            "ging|kam|sah|fand|blieb|gingen|kamen|sahen|fanden|blieben"
          ]
        ]
      },
      {
        "id": "experience",
        "label": "You use zum ersten Mal, noch nie, schon einmal or mehrmals",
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
        "label": "You say when it happened (vor drei Jahren, letzten Sommer, im Juli, damals…)",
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
    "model": "Vor drei Jahren ging ich zum ersten Mal allein ins Ausland. Ich hatte ein bisschen Angst, aber ich war mutig. Im Juli kam ich nach Wien und blieb zwei Monate. Dort lernte ich Deutsch und fand viele neue Freunde. Diese Reise war mein schönstes Erlebnis. Ich erinnere mich noch oft an den Sommer: Er war unvergesslich!",
    "checklist": [
      "I write the story in the Präteritum (ging, kam, sah, fand, blieb, war, hatte), as a written text.",
      "I say when it happened (vor drei Jahren, letzten Sommer) and if it was the first time (zum ersten Mal, noch nie).",
      "I say how I felt (mutig, Angst, unvergesslich)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.freizeit",
    "kind": "guided",
    "codes": [],
    "lesson": "dee-b1-u02-l05",
    "title": "My free time",
    "instructions": "Write about what you do in your free time (real or made up): a hobby, a club or volunteer work. Say how often you do it, since when and why (um … zu), and something you'd like to try. Use the infinitive with zu at least once (ich versuche, … zu …; es macht mir Spaß, … zu …; ich habe Lust, … zu …).",
    "prompts": [
      "Was machst du in deiner Freizeit?",
      "Warum machst du das? Was möchtest du gern versuchen?"
    ],
    "requirements": [
      {
        "id": "zu-infinitive",
        "label": "You use versuchen, Spaß, Lust or a separable verb with zu (anzufangen…) + infinitive",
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
        "label": "You say why you do it with um … zu",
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
        "label": "You say how often (regelmäßig, jeden Samstag, zweimal in der Woche…)",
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
    "model": "In meiner Freizeit spiele ich Fußball in einem Verein. Ich habe vor drei Jahren angefangen, um neue Leute kennenzulernen. Wir trainieren regelmäßig, zweimal in der Woche, und am Samstag spielen wir gemeinsam gegen andere Mannschaften. Außerdem mache ich ein Ehrenamt: Ich helfe Kindern beim Lesen. Es macht mir viel Spaß, mit ihnen zu arbeiten. Nächstes Jahr möchte ich versuchen, auch zu malen.",
    "checklist": [
      "I put the infinitive with zu at the end of the sentence (… zu machen) and, in separable verbs, in the middle (anzufangen).",
      "I explain why I do something with um … zu.",
      "I say how often and since when (regelmäßig, zweimal in der Woche, vor drei Jahren)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.anekdote",
    "kind": "guided",
    "codes": [],
    "lesson": "dee-b1-u03-l05",
    "title": "An anecdote",
    "instructions": "Write an anecdote (real or made up): something funny, embarrassing or a coincidence. Since it's a written story, use the Präteritum (ging, kam, sah, war…), the Plusquamperfekt at least once (nachdem ich … angekommen war / … gegessen hatte) and connectors like bevor, während, als, auf einmal, sofort or inzwischen. End by saying how you felt (überrascht, erschrocken, peinlich…).",
    "prompts": [
      "Was ist dir einmal Lustiges oder Peinliches passiert?",
      "Wann und wo war das? Was ist dann passiert?"
    ],
    "requirements": [
      {
        "id": "plusquamperfekt",
        "label": "You use the Plusquamperfekt (… angekommen war, … gegessen hatte)",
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
        "label": "You use nachdem",
        "kind": "pattern",
        "patterns": [
          [
            "nachdem"
          ]
        ]
      },
      {
        "id": "connectors",
        "label": "You use bevor, während, als, auf einmal, sofort or inzwischen",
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
    "model": "Letzten Sommer war ich zum ersten Mal in Berlin. Nachdem ich am Bahnhof angekommen war, wollte ich sofort ins Hotel gehen. Aber ich hatte mich verlaufen, und auf einmal war ich in einem großen Park. Während ich mein Handy suchte, kam ein Mann zu mir. Es war zufällig mein alter Lehrer aus Spanien! So ein Zufall! Wir gingen zusammen essen, und er erzählte mir viele Geschichten. Ich war sehr überrascht.",
    "checklist": [
      "I write the story in the Präteritum and use the Plusquamperfekt for what had happened before (nachdem ich … war / hatte).",
      "I put the story in order with bevor, während, als, auf einmal, sofort or inzwischen, with the verb at the end after nachdem, bevor, während and als.",
      "I say how I felt (überrascht, erschrocken, peinlich)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.traeume",
    "kind": "guided",
    "codes": [],
    "lesson": "dee-b1-u04-l05",
    "title": "Your dreams and plans",
    "instructions": "Write about your dreams and plans (real or made up): what you would do if you had more time or more money, what your biggest wish is and what you're planning to do. Use the Konjunktiv II (wäre, hätte, könnte, würde + infinitive), a condition with wenn and a word for a wish or a goal (der Wunsch, das Ziel, ich wünsche mir…).",
    "prompts": [
      "Was würdest du machen, wenn du mehr Zeit hättest?",
      "Was ist dein größter Wunsch?",
      "Was hast du vor?"
    ],
    "requirements": [
      {
        "id": "konjunktiv",
        "label": "You use the Konjunktiv II (ich wäre, ich hätte, ich könnte, ich würde…)",
        "kind": "pattern",
        "patterns": [
          [
            "wäre|wärst|wären|wärt|waere|waerst|waeren|hätte|hättest|hätten|hättet|haette|haettest|haetten|könnte|könntest|könnten|koennte|koenntest|koennten|würde|würdest|würden|würdet|wuerde|wuerdest|wuerden"
          ]
        ]
      },
      {
        "id": "wenn",
        "label": "You imagine a condition with wenn (Wenn ich Zeit hätte, …)",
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
        "label": "You talk about a wish or a goal (Wunsch, Ziel, ich wünsche mir, eines Tages…)",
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
    "model": "Mein größter Wunsch ist eine Weltreise. Wenn ich mehr Geld hätte, würde ich zuerst nach Japan fliegen. Deshalb spare ich jeden Monat 100 Euro. Wenn ich mehr Zeit hätte, könnte ich auch Japanisch lernen. Mein Ziel ist, im Sommer nach Wien zu fahren. Und eines Tages wäre ich gern selbstständig!",
    "glossary": [
      {
        "term": "Japanisch",
        "meaning": "Japanese (the language)"
      }
    ],
    "checklist": [
      "I use wäre and hätte for sein and haben, and würde + infinitive for the other verbs.",
      "In the wenn part, the verb goes at the end; the other part starts with the verb (…, würde ich…).",
      "I talk about a wish or a goal with der Wunsch, das Ziel or ich wünsche mir."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.libre-zehn-jahre",
    "kind": "free",
    "codes": [],
    "lesson": "dee-b1-u04-final",
    "block": 1,
    "title": "Free writing: your life ten years from now",
    "instructions": "Imagine your life ten years from now: where you'll live, what you'll do for work, who you'll be with and what goals you'll have achieved. You can also say what you would do if you could choose. There's no right answer: compare your text with the model and go over the checklist.",
    "prompts": [
      "Wo wohnst du in zehn Jahren?",
      "Was ist dein Ziel für die Zukunft?",
      "Was würdest du machen, wenn du reich wärst?"
    ],
    "requirements": [
      {
        "id": "time",
        "label": "Tip: say when (in zehn Jahren, eines Tages, irgendwann…)",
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
        "label": "Tip: talk about the future with werden (ich werde … wohnen), like English “will”, or with the present",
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
        "label": "Tip: imagine with the Konjunktiv II (wenn ich … hätte, würde ich…)",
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
        "label": "Tip: about 80 words",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "In zehn Jahren bin ich 35 Jahre alt. Ich glaube, ich werde in Salzburg wohnen, in einer kleinen Wohnung mit Garten, weil die Stadt sehr schön ist. Ich werde selbstständig arbeiten, vielleicht als Lehrerin für Spanisch. Mein Ziel ist, gut Deutsch zu sprechen, und ich glaube, ich werde es erreichen. Ich habe vor, jedes Jahr meine Familie in Argentinien zu besuchen. Wenn ich mehr Geld hätte, würde ich auch eine Weltreise machen. Das ist mein größter Wunsch, und irgendwann mache ich das bestimmt!",
    "glossary": [
      {
        "term": "bestimmt",
        "meaning": "surely, definitely"
      }
    ],
    "checklist": [
      "I say when: in zehn Jahren, eines Tages, irgendwann.",
      "I talk about the future with ich werde + infinitive (or with the present and a time word).",
      "I imagine with wenn + hätte / wäre and würde + infinitive, with the verb at the end after wenn."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.arbeit",
    "kind": "guided",
    "codes": [],
    "lesson": "dee-b1-u05-l05",
    "title": "Your job",
    "instructions": "Describe your job (real or made up) or the job you'd like to have: the company, your hours, your tasks, and your coworkers. Use at least one relative clause (eine Kollegin, die…; ein Unternehmen, das…) and one indirect question (ich weiß nicht, ob…; können Sie mir sagen, wann…?).",
    "prompts": [
      "Wo arbeitest du?",
      "Wie ist deine Arbeitszeit?",
      "Was sind deine Aufgaben?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "You describe someone or something with a relative clause (eine Kollegin, die…)",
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
        "label": "You ask an indirect question (ich weiß nicht, ob…; sagen, wann…)",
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
        "label": "You talk about your hours or your tasks (Arbeitszeit, Teilzeit, Überstunden, Aufgabe…)",
        "kind": "pattern",
        "patterns": [
          [
            "arbeitszeit|teilzeit|vollzeit|überstunden|ueberstunden|aufgabe|aufgaben|besprechung|besprechungen"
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
    "model": "Ich arbeite in einem Unternehmen in Basel, das Fahrräder baut. Ich bin in der Abteilung für Kunden und arbeite in Teilzeit, von acht bis eins. Meine Aufgaben sind interessant: Ich spreche mit Kunden, die aus vielen Ländern kommen. Ich habe eine Kollegin, die sehr nett ist und mir oft hilft. Manchmal machen wir Überstunden, aber nicht oft. Ich weiß noch nicht, ob ich nächstes Jahr in Vollzeit arbeite.",
    "glossary": [
      {
        "term": "interessant",
        "meaning": "interesting"
      },
      {
        "term": "Ländern",
        "meaning": "countries (das Land, die Länder)"
      },
      {
        "term": "manchmal",
        "meaning": "sometimes"
      },
      {
        "term": "nächstes",
        "meaning": "next (nächstes Jahr = next year)"
      },
      {
        "term": "eins",
        "meaning": "one o'clock (von acht bis eins = from eight to one)"
      }
    ],
    "checklist": [
      "In the relative clause, the pronoun has the gender of the word (der, die, das) and the verb goes at the end.",
      "After ob or a question word in an indirect question, the verb goes at the end.",
      "I talk about my hours and my tasks with the vocabulary from this unit."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.reise",
    "kind": "guided",
    "codes": [],
    "lesson": "dee-b1-u06-l05",
    "title": "A message from a trip",
    "instructions": "Write a friend a message from a trip (real or made up) through Germany, Austria, or Switzerland: where you are, where you're staying, which sights you visited, and what happened. Use wegen, trotz, or während with the genitive (wegen des Regens, trotz der Verspätung…) and the travel vocabulary from this unit.",
    "prompts": [
      "Wo bist du jetzt?",
      "Welche Sehenswürdigkeiten hast du besichtigt?",
      "Wie ist die Landschaft?"
    ],
    "requirements": [
      {
        "id": "genitive",
        "label": "You use wegen, trotz, or während with the genitive (wegen des Regens, trotz der Verspätung…)",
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
        "label": "You talk about sights or the landscape (Altstadt, Schloss, Burg, Landschaft…)",
        "kind": "pattern",
        "patterns": [
          [
            "sehenswürdigkeit|sehenswürdigkeiten|altstadt|schloss|burg|denkmal|landschaft|gegend|führung"
          ]
        ]
      },
      {
        "id": "stay",
        "label": "You say where you're staying or how you're traveling (Unterkunft, Jugendherberge, Zug, umsteigen…)",
        "kind": "pattern",
        "patterns": [
          [
            "unterkunft|jugendherberge|hotel|zug|umsteigen|verspätung|reiseführer|bus|auto"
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
    "model": "Hallo Ana! Ich bin seit drei Tagen in Salzburg. Ich schlafe in einer Jugendherberge, die nicht weit von der Altstadt ist. Gestern habe ich eine Führung durch die Altstadt gemacht, und dann bin ich zur Burg gegangen. Trotz des Regens war die Landschaft sehr schön. Morgen fahre ich mit dem Zug nach Wien, aber wegen der Verspätung muss ich in Linz umsteigen. Bis bald!",
    "glossary": [
      {
        "term": "Linz",
        "meaning": "Linz, a city in Austria"
      }
    ],
    "checklist": [
      "After wegen, trotz, and während I use the genitive: des + -s (masculine and neuter) or der (feminine).",
      "I say what I visited and what the landscape is like with the vocabulary from this unit.",
      "I use the Perfekt for what I've already done (ich habe … gemacht, ich bin … gegangen)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.gesundheit",
    "kind": "guided",
    "codes": [],
    "lesson": "dee-b1-u07-l05",
    "title": "Tips for sleeping better",
    "instructions": "A friend tells you she sleeps badly and is always tired. Write her a message with advice: what she should do (du solltest…, man sollte…), one link with je … desto, and a habit of yours that's good for you (ich bewege mich…, ich entspanne mich…).",
    "prompts": [
      "Was sollte man für einen guten Schlaf machen?",
      "Welche gesunde Gewohnheit hast du?"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "You give advice with du solltest or man sollte",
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
        "label": "You use je … desto (je später…, desto schlechter…)",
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
        "label": "You talk about a habit (die Gewohnheit, ich bewege mich, ich entspanne mich, ich ernähre mich…)",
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
    "model": "Hallo Nina, du schläfst schlecht? Ich habe drei Tipps für dich. Je später du Kaffee trinkst, desto schlechter schläfst du. Deshalb solltest du nach vier Uhr keinen Kaffee mehr trinken. Abends sollte das Handy nicht im Schlafzimmer liegen. Außerdem solltest du dich mehr bewegen: Ich fahre jeden Tag mit dem Fahrrad zur Arbeit, das ist eine gute Gewohnheit. Und am Wochenende entspanne ich mich im Park. Bis bald! Dein Ben.",
    "checklist": [
      "I give advice with du solltest / man sollte + infinitive at the end.",
      "I use je … desto with the verb at the end after je and right after desto + comparative.",
      "I describe a habit of mine with a reflexive verb (ich bewege mich, ich entspanne mich)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.medien",
    "kind": "guided",
    "codes": [],
    "lesson": "dee-b1-u08-l05",
    "title": "Your devices and your data",
    "instructions": "Say which devices you have and what you do with them (saving, deleting, uploading, or sharing photos…), something that happened to your data or photos (use the past passive: wurde gelöscht, wurden gespeichert), and what you spend time on or what you're waiting for (sich beschäftigen mit, warten auf).",
    "prompts": [
      "Welche Geräte hast du?",
      "Was machst du mit deinen Fotos?"
    ],
    "requirements": [
      {
        "id": "passive",
        "label": "You use the past passive (wurde gelöscht, wurden gespeichert…)",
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
        "label": "You use a verb with a preposition (warten auf, sich beschäftigen mit) or darüber / worüber",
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
        "label": "You use a word from this unit (das Gerät, speichern, löschen, hochladen, teilen…)",
        "kind": "pattern",
        "patterns": [
          [
            "gerät|geräte|bildschirm|daten|speichere|speichern|lösche|löschen|lade|hochladen|teile|teilen|erreichbar|abhängig"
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
    "model": "Ich habe zwei Geräte: ein Handy und einen Computer. Auf dem Handy speichere ich viele Fotos, und manchmal teile ich sie mit meiner Familie. Letzte Woche wurden viele Fotos gelöscht! Das war ein großes Problem. Jetzt lade ich meine Fotos jeden Sonntag ins Internet hoch. Abends beschäftige ich mich mit Musik und lese eine Zeitschrift. Und am Wochenende warte ich nicht auf Nachrichten: Dann bin ich nicht erreichbar.",
    "checklist": [
      "I use the past passive with wurde / wurden + participle at the end.",
      "I use verbs with their preposition: warten auf, sich beschäftigen mit, sprechen über.",
      "I use hochladen as a separable verb (ich lade … hoch)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.libre-handy",
    "kind": "free",
    "codes": [],
    "lesson": "dee-b1-u08-final",
    "block": 1,
    "title": "Free writing: could we live without our phones?",
    "instructions": "Give your opinion: could you live without your phone? Say what you use it for, how much time you spend looking at the screen, what you'd do without it for a week, and whether you think you depend on it. There's no right answer: compare your text with the model and go through the checklist.",
    "prompts": [
      "Könntest du eine Woche ohne Handy sein?",
      "Was machst du jeden Tag mit deinem Handy?",
      "Bist du abhängig von deinem Handy?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Tip: give your opinion (ich glaube, ich finde, meiner Meinung nach…)",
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
        "label": "Tip: say what you'd do without a phone (ich würde…, ich könnte…, wenn ich … hätte)",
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
        "label": "Tip: use words from this unit (abhängig, erreichbar, der Bildschirm, speichern…)",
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
        "label": "Tip: about 90 words",
        "kind": "min_words",
        "min": 90,
        "optional": true
      }
    ],
    "model": "Ich glaube, ich könnte nicht ohne Handy sein. Ich brauche es jeden Tag: Ich schreibe Nachrichten, ich höre Musik und ich lese eine Zeitschrift auf dem Bildschirm. Meine Fotos werden auf dem Handy gespeichert, und ich teile sie mit meiner Familie. Aber ich bin ein bisschen abhängig: Jeden Tag sehe ich vier Stunden auf den Bildschirm. Wenn ich eine Woche kein Handy hätte, würde ich mehr lesen und besser schlafen. Meiner Meinung nach sollte man abends nicht erreichbar sein. Deshalb ist mein Handy ab zehn Uhr aus. Je weniger ich auf den Bildschirm sehe, desto besser geht es mir.",
    "checklist": [
      "I give my opinion (ich glaube, meiner Meinung nach) and back it up with an example.",
      "I say what I'd do without a phone with the Konjunktiv II (ich würde…, wenn ich … hätte).",
      "I use words from this unit: abhängig, erreichbar, der Bildschirm, speichern, teilen."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.umwelt",
    "kind": "guided",
    "codes": [],
    "lesson": "dee-b1-u09-l05",
    "title": "What you do for the environment",
    "instructions": "Write about what you do (or could do) for the environment: how you sort your trash, how you get around town, and how you save electricity or water. Use at least one paired connector (sowohl … als auch, weder … noch, entweder … oder) and say why you do it with damit.",
    "prompts": [
      "Was machst du für die Umwelt?",
      "Wie fährst du zur Arbeit oder zur Universität?"
    ],
    "requirements": [
      {
        "id": "double",
        "label": "You use a paired connector (sowohl … als auch, weder … noch, entweder … oder)",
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
        "label": "You say why with damit (…, damit die Luft sauber bleibt)",
        "kind": "pattern",
        "patterns": [
          [
            "damit"
          ]
        ]
      },
      {
        "id": "environment",
        "label": "You use words from the unit (der Müll, trennen, der Strom, verbrauchen, die Umwelt…)",
        "kind": "pattern",
        "patterns": [
          [
            "müll|umwelt|strom|luft|verpackung|verpackungen|pfandflasche|pfandflaschen|klimawandel|trenne|trennen|verbrauche|verbrauchen|verschwende|verschwenden|umweltfreundlich|nachhaltig"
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
    "model": "Ich versuche, die Umwelt zu schützen. Zu Hause trenne ich den Müll: Papier kommt in die blaue Tonne und Verpackungen in die gelbe Tonne. Die Pfandflaschen bringe ich in den Supermarkt. Zur Arbeit fahre ich entweder mit dem Fahrrad oder mit dem Bus, damit die Luft sauber bleibt. Ich habe weder ein Auto noch einen Fernseher. Abends mache ich den Computer aus, damit ich weniger Strom verbrauche. Das ist sowohl gut für die Umwelt als auch für mein Geld.",
    "checklist": [
      "I use a complete paired connector: sowohl … als auch, weder … noch or entweder … oder.",
      "After damit, I put the verb at the end (…, damit die Luft sauber bleibt).",
      "With weder … noch, I don’t add nicht or kein."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.nachricht",
    "kind": "guided",
    "codes": [],
    "lesson": "dee-b1-u10-l05",
    "title": "A news story from your city",
    "instructions": "Tell a news story from your city (real or made up): what happened, where and when, and what people, the newspaper or the police say. Use the Präteritum of the news (war, gab, kam, fand … statt), laut + dative (laut der Zeitung, laut einer Umfrage) and at least one “sagt, dass …”.",
    "prompts": [
      "Was ist passiert? Wo und wann?",
      "Was sagen die Leute oder die Zeitung?"
    ],
    "requirements": [
      {
        "id": "praeteritum",
        "label": "You use the Präteritum of the news (war, gab, kam, fand … statt…)",
        "kind": "pattern",
        "patterns": [
          [
            "war|waren|gab|kam|kamen|fand|fanden|wählte|wählten|ging|sah|blieb"
          ]
        ]
      },
      {
        "id": "laut",
        "label": "You say who reports it with laut + dative (laut der Zeitung, laut einer Umfrage…)",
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
        "label": "You report what someone said with sagt, dass … (or berichtet, dass …)",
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
    "model": "Letzte Woche fand in meiner Stadt ein großes Fest statt. Laut der Zeitung kamen sehr viele Leute in den Park. Es gab Musik, Essen und ein Feuerwerk. Meine Nachbarin sagt, dass es das beste Fest seit Jahren war. Aber es gab auch ein Problem: Die Züge kamen zu spät. Die Stadt sagt, dass es bald mehr Züge gibt.",
    "checklist": [
      "I tell what happened in the Präteritum (war, gab, kam, fand … statt).",
      "I say who reports it with laut + dative (laut der Zeitung, laut der Polizei).",
      "After sagt, dass …, I put the verb at the end."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.meinung",
    "kind": "guided",
    "codes": [],
    "lesson": "dee-b1-u11-l05",
    "title": "Your opinion on a forum",
    "instructions": "A forum asks: “Working only four days a week?” (or choose another topic: no cars downtown, phones at school…). Write your opinion: give one advantage and one disadvantage with einerseits … andererseits, admit a point with zwar … aber or obwohl, and say whether you’re for or against it.",
    "prompts": [
      "Soll man nur vier Tage arbeiten?",
      "Bist du dafür oder dagegen? Warum?"
    ],
    "requirements": [
      {
        "id": "einerseits",
        "label": "You compare two sides with einerseits … andererseits",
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
        "label": "You admit a point with zwar … aber or obwohl",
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
        "label": "You state your position (ich bin dafür / dagegen, meiner Ansicht nach…)",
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
    "model": "Soll man nur vier Tage arbeiten? Einerseits hat man dann mehr Freizeit, und das ist ein großer Vorteil. Andererseits muss man an vier Tagen sehr lange arbeiten. Das ist zwar ein Nachteil, aber ich finde die Vier-Tage-Woche trotzdem sinnvoll. Meiner Ansicht nach ist die Familie wichtiger als die Arbeit. Deshalb bin ich dafür.",
    "checklist": [
      "I give at least one advantage and one disadvantage (einerseits … andererseits, der Vorteil, der Nachteil).",
      "I admit a point with zwar … aber or obwohl (with the verb at the end after obwohl).",
      "I say clearly whether I’m for or against it and why."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.antwort-reklamation",
    "kind": "guided",
    "codes": [],
    "lesson": "dee-b1-u12-l05",
    "title": "Answering a complaint",
    "instructions": "You work for an online store. A customer is complaining because their table arrived late and damaged. Reply with a formal email: greet them with Sehr geehrter Herr … or Sehr geehrte Frau …, apologize (wir entschuldigen uns für …), offer a solution (Ersatz, umtauschen or erstatten) with a condition using falls, and sign off with Mit freundlichen Grüßen and your name.",
    "prompts": [
      "Welches Problem hat der Kunde?",
      "Welche Lösung haben Sie für ihn?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "You greet them with Sehr geehrte … / Sehr geehrter …",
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
        "label": "You apologize (wir entschuldigen uns, ich entschuldige mich…)",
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
        "label": "You set a condition with falls",
        "kind": "pattern",
        "patterns": [
          [
            "falls"
          ]
        ]
      },
      {
        "id": "closing",
        "label": "You sign off with Mit freundlichen Grüßen",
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
        "label": "You write at least 5 sentences",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Each sentence starts with a capital letter",
        "kind": "capital_start"
      }
    ],
    "model": "Sehr geehrter Herr Müller, vielen Dank für Ihre E-Mail. Wir entschuldigen uns für die späte Lieferung und für den beschädigten Tisch. Wir schicken Ihnen in drei Tagen einen neuen Tisch als Ersatz. Falls Sie keinen neuen Tisch möchten, können wir Ihnen den Preis auch erstatten. Bitte schicken Sie uns dann die Quittung. Mit freundlichen Grüßen, Petra Schulz",
    "checklist": [
      "I greet with Sehr geehrter Herr … / Sehr geehrte Frau … and continue in lowercase after the comma.",
      "I write Sie, Ihnen and Ihr with a capital letter throughout the email.",
      "I apologize, offer a clear solution and end with Mit freundlichen Grüßen and my name."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dee.b1.wt.libre-beschwerde",
    "kind": "free",
    "codes": [],
    "lesson": "dee-b1-u12-final",
    "block": 1,
    "title": "Free writing: a formal complaint email",
    "instructions": "Write a formal complaint email to a store, a hotel or a company (real or made up): what you bought or booked and when, what went wrong and what happened as a result, and what solution you’re asking for (an exchange, a refund, a replacement). There’s no single right answer: compare your text with the model and go through the checklist.",
    "prompts": [
      "Was ist passiert?",
      "Was soll die Firma jetzt machen?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Hint: start with Sehr geehrte Damen und Herren,",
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
        "label": "Hint: link your ideas with sodass, falls, obwohl or weil",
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
        "label": "Hint: sign off with Mit freundlichen Grüßen",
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
        "label": "Tip: about 80 words",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Sehr geehrte Damen und Herren, im März habe ich bei Ihnen einen Koffer bestellt. Leider kam die Lieferung zehn Tage zu spät, sodass ich ohne den Koffer in den Urlaub gefahren bin. Außerdem war der Koffer beschädigt. Ich bin sehr enttäuscht, weil ich den Koffer für meine Reise nach Wien gekauft habe. Mit Ihrer Firma bin ich sehr unzufrieden. Ich möchte Sie deshalb bitten, mir den Preis zu erstatten. Falls das nicht geht, möchte ich den Koffer umtauschen. Die Quittung schicke ich Ihnen mit dieser E-Mail. Mit freundlichen Grüßen, Laura",
    "checklist": [
      "I start with Sehr geehrte Damen und Herren, and end with Mit freundlichen Grüßen and my name.",
      "I say what happened and what the result was (sodass, weil), and I use Sie, Ihnen, Ihr.",
      "I politely ask for a specific solution (Ich möchte Sie bitten, … zu …; falls …)."
    ]
  }
];
