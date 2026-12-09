// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const DE_FROM_FR_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.erlebnis",
    "kind": "guided",
    "codes": [],
    "lesson": "def-b1-u01-l05",
    "title": "Une expérience inoubliable",
    "instructions": "Écris un petit récit (vrai ou inventé) sur une expérience inoubliable : quand et où ça s’est passé, ce que tu as fait pour la première fois et comment tu t’es senti. Comme c’est un texte écrit, utilise le Präteritum (ging, kam, sah, fand, blieb, war, hatte), un marqueur d’expérience (zum ersten Mal, noch nie, schon einmal, mehrmals) et un marqueur de temps (vor drei Jahren, letzten Sommer, im Juli…).",
    "prompts": [
      "Was war dein schönstes Erlebnis?",
      "Wann und wo war das? Was hast du dort erlebt?"
    ],
    "requirements": [
      {
        "id": "prateritum",
        "label": "Tu utilises le Präteritum d’un verbe fort (ging, kam, sah, fand, blieb…)",
        "kind": "pattern",
        "patterns": [
          [
            "ging|kam|sah|fand|blieb|gingen|kamen|sahen|fanden|blieben"
          ]
        ]
      },
      {
        "id": "experience",
        "label": "Tu utilises zum ersten Mal, noch nie, schon einmal ou mehrmals",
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
        "label": "Tu dis quand ça s’est passé (vor drei Jahren, letzten Sommer, im Juli, damals…)",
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
    "model": "Vor drei Jahren ging ich zum ersten Mal allein ins Ausland. Ich hatte ein bisschen Angst, aber ich war mutig. Im Juli kam ich nach Wien und blieb zwei Monate. Dort lernte ich Deutsch und fand viele neue Freunde. Diese Reise war mein schönstes Erlebnis. Ich erinnere mich noch oft an den Sommer: Er war unvergesslich!",
    "checklist": [
      "J’écris le récit au Präteritum (ging, kam, sah, fand, blieb, war, hatte), comme un texte écrit.",
      "Je dis quand ça s’est passé (vor drei Jahren, letzten Sommer) et si c’était la première fois (zum ersten Mal, noch nie).",
      "Je raconte comment je me suis senti (mutig, Angst, unvergesslich)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.freizeit",
    "kind": "guided",
    "codes": [],
    "lesson": "def-b1-u02-l05",
    "title": "Mon temps libre",
    "instructions": "Raconte ce que tu fais pendant ton temps libre (vrai ou inventé) : un loisir, un club ou du bénévolat. Dis à quelle fréquence tu le fais, depuis quand et dans quel but (um … zu), et quelque chose que tu aimerais essayer. Utilise au moins une fois l’infinitif avec zu (ich versuche, … zu … ; es macht mir Spaß, … zu … ; ich habe Lust, … zu …).",
    "prompts": [
      "Was machst du in deiner Freizeit?",
      "Warum machst du das? Was möchtest du gern versuchen?"
    ],
    "requirements": [
      {
        "id": "zu-infinitive",
        "label": "Tu utilises versuchen, Spaß, Lust ou un verbe à particule séparable avec zu (anzufangen…) + infinitif",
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
        "label": "Tu dis dans quel but tu le fais avec um … zu",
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
        "label": "Tu dis à quelle fréquence (regelmäßig, jeden Samstag, zweimal in der Woche…)",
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
    "model": "In meiner Freizeit spiele ich Fußball in einem Verein. Ich habe vor drei Jahren angefangen, um neue Leute kennenzulernen. Wir trainieren regelmäßig, zweimal in der Woche, und am Samstag spielen wir gemeinsam gegen andere Mannschaften. Außerdem mache ich ein Ehrenamt: Ich helfe Kindern beim Lesen. Es macht mir viel Spaß, mit ihnen zu arbeiten. Nächstes Jahr möchte ich versuchen, auch zu malen.",
    "checklist": [
      "J’utilise l’infinitif avec zu à la fin de la phrase (… zu machen) et, dans les verbes à particule séparable, au milieu (anzufangen).",
      "J’explique dans quel but je fais quelque chose avec um … zu.",
      "Je dis à quelle fréquence et depuis quand (regelmäßig, zweimal in der Woche, vor drei Jahren)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.anekdote",
    "kind": "guided",
    "codes": [],
    "lesson": "def-b1-u03-l05",
    "title": "Une anecdote",
    "instructions": "Écris une anecdote (vraie ou inventée) : quelque chose de drôle, de gênant ou un hasard. Comme c’est un récit écrit, utilise le Präteritum (ging, kam, sah, war…), au moins une fois le Plusquamperfekt (nachdem ich … angekommen war / … gegessen hatte) et des connecteurs comme bevor, während, als, auf einmal, sofort ou inzwischen. Termine en disant comment tu t’es senti (überrascht, erschrocken, peinlich…).",
    "prompts": [
      "Was ist dir einmal Lustiges oder Peinliches passiert?",
      "Wann und wo war das? Was ist dann passiert?"
    ],
    "requirements": [
      {
        "id": "plusquamperfekt",
        "label": "Tu utilises le Plusquamperfekt (… angekommen war, … gegessen hatte)",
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
        "label": "Tu utilises nachdem",
        "kind": "pattern",
        "patterns": [
          [
            "nachdem"
          ]
        ]
      },
      {
        "id": "connectors",
        "label": "Tu utilises bevor, während, als, auf einmal, sofort ou inzwischen",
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
    "model": "Letzten Sommer war ich zum ersten Mal in Berlin. Nachdem ich am Bahnhof angekommen war, wollte ich sofort ins Hotel gehen. Aber ich hatte mich verlaufen, und auf einmal war ich in einem großen Park. Während ich mein Handy suchte, kam ein Mann zu mir. Es war zufällig mein alter Lehrer aus Spanien! So ein Zufall! Wir gingen zusammen essen, und er erzählte mir viele Geschichten. Ich war sehr überrascht.",
    "checklist": [
      "J’écris le récit au Präteritum et j’utilise le Plusquamperfekt pour ce qui s’était passé avant (nachdem ich … war / hatte).",
      "Je mets l’histoire en ordre avec bevor, während, als, auf einmal, sofort ou inzwischen, avec le verbe à la fin après nachdem, bevor, während et als.",
      "Je dis comment je me suis senti (überrascht, erschrocken, peinlich)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.traeume",
    "kind": "guided",
    "codes": [],
    "lesson": "def-b1-u04-l05",
    "title": "Tes rêves et tes projets",
    "instructions": "Parle de tes rêves et de tes projets (vrais ou inventés) : ce que tu ferais si tu avais plus de temps ou plus d’argent, quel est ton plus grand souhait et ce que tu as prévu de faire. Utilise le Konjunktiv II (wäre, hätte, könnte, würde + infinitif), une condition avec wenn et un mot de souhait ou d’objectif (der Wunsch, das Ziel, ich wünsche mir…).",
    "prompts": [
      "Was würdest du machen, wenn du mehr Zeit hättest?",
      "Was ist dein größter Wunsch?",
      "Was hast du vor?"
    ],
    "requirements": [
      {
        "id": "konjunktiv",
        "label": "Tu utilises le Konjunktiv II (ich wäre, ich hätte, ich könnte, ich würde…)",
        "kind": "pattern",
        "patterns": [
          [
            "wäre|wärst|wären|wärt|waere|waerst|waeren|hätte|hättest|hätten|hättet|haette|haettest|haetten|könnte|könntest|könnten|koennte|koenntest|koennten|würde|würdest|würden|würdet|wuerde|wuerdest|wuerden"
          ]
        ]
      },
      {
        "id": "wenn",
        "label": "Tu imagines une condition avec wenn (Wenn ich Zeit hätte, …)",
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
        "label": "Tu parles d’un souhait ou d’un objectif (Wunsch, Ziel, ich wünsche mir, eines Tages…)",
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
    "model": "Mein größter Wunsch ist eine Weltreise. Wenn ich mehr Geld hätte, würde ich zuerst nach Japan fliegen. Deshalb spare ich jeden Monat 100 Euro. Wenn ich mehr Zeit hätte, könnte ich auch Japanisch lernen. Mein Ziel ist, im Sommer nach Wien zu fahren. Und eines Tages wäre ich gern selbstständig!",
    "glossary": [
      {
        "term": "Japanisch",
        "meaning": "le japonais (la langue)"
      }
    ],
    "checklist": [
      "J’utilise wäre et hätte pour sein et haben, et würde + infinitif pour les autres verbes.",
      "Dans la partie avec wenn, le verbe va à la fin ; l’autre partie commence par le verbe (…, würde ich…).",
      "Je parle d’un souhait ou d’un objectif avec der Wunsch, das Ziel ou ich wünsche mir."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.libre-zehn-jahre",
    "kind": "free",
    "codes": [],
    "lesson": "def-b1-u04-final",
    "block": 1,
    "title": "Écriture libre : ta vie dans dix ans",
    "instructions": "Imagine ta vie dans dix ans : où tu habiteras, ce que tu feras comme travail, avec qui tu seras et quels objectifs tu auras atteints. Tu peux aussi dire ce que tu ferais si tu pouvais choisir. Il n’y a pas de bonne réponse : compare ton texte avec le modèle et relis la liste de contrôle.",
    "prompts": [
      "Wo wohnst du in zehn Jahren?",
      "Was ist dein Ziel für die Zukunft?",
      "Was würdest du machen, wenn du reich wärst?"
    ],
    "requirements": [
      {
        "id": "time",
        "label": "Astuce : dis quand (in zehn Jahren, eines Tages, irgendwann…)",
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
        "label": "Astuce : parle du futur avec werden (ich werde … wohnen) ou avec le présent",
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
        "label": "Astuce : imagine avec le Konjunktiv II (wenn ich … hätte, würde ich…)",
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
        "label": "Astuce : environ 80 mots",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "In zehn Jahren bin ich 35 Jahre alt. Ich glaube, ich werde in Salzburg wohnen, in einer kleinen Wohnung mit Garten, weil die Stadt sehr schön ist. Ich werde selbstständig arbeiten, vielleicht als Lehrerin für Spanisch. Mein Ziel ist, gut Deutsch zu sprechen, und ich glaube, ich werde es erreichen. Ich habe vor, jedes Jahr meine Familie in Argentinien zu besuchen. Wenn ich mehr Geld hätte, würde ich auch eine Weltreise machen. Das ist mein größter Wunsch, und irgendwann mache ich das bestimmt!",
    "glossary": [
      {
        "term": "bestimmt",
        "meaning": "sûrement, sans doute"
      }
    ],
    "checklist": [
      "Je dis quand : in zehn Jahren, eines Tages, irgendwann.",
      "Je parle du futur avec ich werde + infinitif (ou avec le présent et un marqueur de temps).",
      "J’imagine avec wenn + hätte / wäre et würde + infinitif, avec le verbe à la fin après wenn."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.arbeit",
    "kind": "guided",
    "codes": [],
    "lesson": "def-b1-u05-l05",
    "title": "Ton travail",
    "instructions": "Décris ton travail (vrai ou inventé) ou le travail que tu aimerais avoir : l’entreprise, tes horaires, tes tâches et tes collègues. Utilise au moins une proposition relative (eine Kollegin, die… ; ein Unternehmen, das…) et une question indirecte (ich weiß nicht, ob… ; können Sie mir sagen, wann…?).",
    "prompts": [
      "Wo arbeitest du?",
      "Wie ist deine Arbeitszeit?",
      "Was sind deine Aufgaben?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Tu décris quelqu’un ou quelque chose avec une proposition relative (eine Kollegin, die…)",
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
        "label": "Tu poses une question indirecte (ich weiß nicht, ob… ; sagen, wann…)",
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
        "label": "Tu parles de tes horaires ou de tes tâches (Arbeitszeit, Teilzeit, Überstunden, Aufgabe…)",
        "kind": "pattern",
        "patterns": [
          [
            "arbeitszeit|teilzeit|vollzeit|überstunden|ueberstunden|aufgabe|aufgaben|besprechung|besprechungen"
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
    "model": "Ich arbeite in einem Unternehmen in Basel, das Fahrräder baut. Ich bin in der Abteilung für Kunden und arbeite in Teilzeit, von acht bis eins. Meine Aufgaben sind interessant: Ich spreche mit Kunden, die aus vielen Ländern kommen. Ich habe eine Kollegin, die sehr nett ist und mir oft hilft. Manchmal machen wir Überstunden, aber nicht oft. Ich weiß noch nicht, ob ich nächstes Jahr in Vollzeit arbeite.",
    "glossary": [
      {
        "term": "interessant",
        "meaning": "intéressant"
      },
      {
        "term": "Ländern",
        "meaning": "pays (das Land, die Länder)"
      },
      {
        "term": "manchmal",
        "meaning": "parfois"
      },
      {
        "term": "nächstes",
        "meaning": "prochain (nächstes Jahr = l’année prochaine)"
      },
      {
        "term": "eins",
        "meaning": "une heure (von acht bis eins = de huit heures à une heure)"
      }
    ],
    "checklist": [
      "Dans la proposition relative, le pronom relatif prend le genre du mot (der, die, das) et le verbe va à la fin.",
      "Après ob ou un mot interrogatif dans une question indirecte, le verbe va à la fin.",
      "Je parle de mes horaires et de mes tâches avec le vocabulaire de l’unité."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.reise",
    "kind": "guided",
    "codes": [],
    "lesson": "def-b1-u06-l05",
    "title": "Un message de voyage",
    "instructions": "Écris à un ami un message depuis un voyage (vrai ou inventé) en Allemagne, en Autriche ou en Suisse : où tu es, où tu dors, quels sites touristiques tu as visités et ce qui s’est passé. Utilise wegen, trotz ou während avec le génitif (wegen des Regens, trotz der Verspätung…) et le vocabulaire du voyage de l’unité.",
    "prompts": [
      "Wo bist du jetzt?",
      "Welche Sehenswürdigkeiten hast du besichtigt?",
      "Wie ist die Landschaft?"
    ],
    "requirements": [
      {
        "id": "genitive",
        "label": "Tu utilises wegen, trotz ou während avec le génitif (wegen des Regens, trotz der Verspätung…)",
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
        "label": "Tu parles des sites touristiques ou du paysage (Altstadt, Schloss, Burg, Landschaft…)",
        "kind": "pattern",
        "patterns": [
          [
            "sehenswürdigkeit|sehenswürdigkeiten|altstadt|schloss|burg|denkmal|landschaft|gegend|führung"
          ]
        ]
      },
      {
        "id": "stay",
        "label": "Tu dis où tu dors ou comment tu voyages (Unterkunft, Jugendherberge, Zug, umsteigen…)",
        "kind": "pattern",
        "patterns": [
          [
            "unterkunft|jugendherberge|hotel|zug|umsteigen|verspätung|reiseführer|bus|auto"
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
    "model": "Hallo Ana! Ich bin seit drei Tagen in Salzburg. Ich schlafe in einer Jugendherberge, die nicht weit von der Altstadt ist. Gestern habe ich eine Führung durch die Altstadt gemacht, und dann bin ich zur Burg gegangen. Trotz des Regens war die Landschaft sehr schön. Morgen fahre ich mit dem Zug nach Wien, aber wegen der Verspätung muss ich in Linz umsteigen. Bis bald!",
    "glossary": [
      {
        "term": "Linz",
        "meaning": "Linz, ville d’Autriche"
      }
    ],
    "checklist": [
      "Après wegen, trotz et während, j’utilise le génitif : des + -s (masculin et neutre) ou der (féminin).",
      "Je raconte ce que j’ai visité et comment est le paysage avec le vocabulaire de l’unité.",
      "J’utilise le Perfekt pour ce que j’ai déjà fait (ich habe … gemacht, ich bin … gegangen)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.gesundheit",
    "kind": "guided",
    "codes": [],
    "lesson": "def-b1-u07-l05",
    "title": "Des conseils pour mieux dormir",
    "instructions": "Une amie te raconte qu’elle dort mal et qu’elle est toujours fatiguée. Écris-lui un message avec des conseils : ce qu’elle devrait faire (du solltest…, man sollte…), un lien avec je … desto et une de tes habitudes qui te fait du bien (ich bewege mich…, ich entspanne mich…).",
    "prompts": [
      "Was sollte man für einen guten Schlaf machen?",
      "Welche gesunde Gewohnheit hast du?"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "Tu donnes un conseil avec du solltest ou man sollte",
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
        "label": "Tu utilises je … desto (je später…, desto schlechter…)",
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
        "label": "Tu parles d’une habitude (die Gewohnheit, ich bewege mich, ich entspanne mich, ich ernähre mich…)",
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
    "model": "Hallo Nina, du schläfst schlecht? Ich habe drei Tipps für dich. Je später du Kaffee trinkst, desto schlechter schläfst du. Deshalb solltest du nach vier Uhr keinen Kaffee mehr trinken. Abends sollte das Handy nicht im Schlafzimmer liegen. Außerdem solltest du dich mehr bewegen: Ich fahre jeden Tag mit dem Fahrrad zur Arbeit, das ist eine gute Gewohnheit. Und am Wochenende entspanne ich mich im Park. Bis bald! Dein Ben.",
    "checklist": [
      "Je donne des conseils avec du solltest / man sollte + infinitif à la fin.",
      "J’utilise je … desto avec le verbe à la fin après je et juste après desto + comparatif.",
      "Je raconte une de mes habitudes avec un verbe pronominal (ich bewege mich, ich entspanne mich)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.medien",
    "kind": "guided",
    "codes": [],
    "lesson": "def-b1-u08-l05",
    "title": "Tes appareils et tes données",
    "instructions": "Raconte quels appareils tu as et ce que tu fais avec (enregistrer, supprimer, mettre en ligne ou partager des photos…), quelque chose qui est arrivé à tes données ou à tes photos (utilise le passif au passé : wurde gelöscht, wurden gespeichert) et de quoi tu t’occupes ou ce que tu attends (sich beschäftigen mit, warten auf).",
    "prompts": [
      "Welche Geräte hast du?",
      "Was machst du mit deinen Fotos?"
    ],
    "requirements": [
      {
        "id": "passive",
        "label": "Tu utilises le passif au passé (wurde gelöscht, wurden gespeichert…)",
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
        "label": "Tu utilises un verbe à préposition (warten auf, sich beschäftigen mit) ou darüber / worüber",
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
        "label": "Tu utilises un mot de l’unité (das Gerät, speichern, löschen, hochladen, teilen…)",
        "kind": "pattern",
        "patterns": [
          [
            "gerät|geräte|bildschirm|daten|speichere|speichern|lösche|löschen|lade|hochladen|teile|teilen|erreichbar|abhängig"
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
    "model": "Ich habe zwei Geräte: ein Handy und einen Computer. Auf dem Handy speichere ich viele Fotos, und manchmal teile ich sie mit meiner Familie. Letzte Woche wurden viele Fotos gelöscht! Das war ein großes Problem. Jetzt lade ich meine Fotos jeden Sonntag ins Internet hoch. Abends beschäftige ich mich mit Musik und lese eine Zeitschrift. Und am Wochenende warte ich nicht auf Nachrichten: Dann bin ich nicht erreichbar.",
    "checklist": [
      "J’utilise le passif au passé avec wurde / wurden + participe à la fin.",
      "J’utilise les verbes avec leur préposition : warten auf, sich beschäftigen mit, sprechen über.",
      "J’utilise hochladen comme verbe séparable (ich lade … hoch)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.libre-handy",
    "kind": "free",
    "codes": [],
    "lesson": "def-b1-u08-final",
    "block": 1,
    "title": "Écriture libre : pourrait-on vivre sans portable ?",
    "instructions": "Donne ton avis : pourrais-tu vivre sans portable ? Raconte à quoi il te sert, combien de temps tu passes devant l’écran, ce que tu ferais si tu ne l’avais pas pendant une semaine et si tu penses en être dépendant. Il n’y a pas de bonne réponse : compare ton texte avec le modèle et relis la liste.",
    "prompts": [
      "Könntest du eine Woche ohne Handy sein?",
      "Was machst du jeden Tag mit deinem Handy?",
      "Bist du abhängig von deinem Handy?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Astuce : donne ton avis (ich glaube, ich finde, meiner Meinung nach…)",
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
        "label": "Astuce : dis ce que tu ferais sans portable (ich würde…, ich könnte…, wenn ich … hätte)",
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
        "label": "Astuce : utilise des mots de l’unité (abhängig, erreichbar, der Bildschirm, speichern…)",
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
        "label": "Astuce : environ 90 mots",
        "kind": "min_words",
        "min": 90,
        "optional": true
      }
    ],
    "model": "Ich glaube, ich könnte nicht ohne Handy sein. Ich brauche es jeden Tag: Ich schreibe Nachrichten, ich höre Musik und ich lese eine Zeitschrift auf dem Bildschirm. Meine Fotos werden auf dem Handy gespeichert, und ich teile sie mit meiner Familie. Aber ich bin ein bisschen abhängig: Jeden Tag sehe ich vier Stunden auf den Bildschirm. Wenn ich eine Woche kein Handy hätte, würde ich mehr lesen und besser schlafen. Meiner Meinung nach sollte man abends nicht erreichbar sein. Deshalb ist mein Handy ab zehn Uhr aus. Je weniger ich auf den Bildschirm sehe, desto besser geht es mir.",
    "checklist": [
      "Je donne mon avis (ich glaube, meiner Meinung nach) et je le justifie avec un exemple.",
      "Je dis ce que je ferais sans portable avec le subjonctif II (ich würde…, wenn ich … hätte), comme le conditionnel français.",
      "J’utilise des mots de l’unité : abhängig, erreichbar, der Bildschirm, speichern, teilen."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.umwelt",
    "kind": "guided",
    "codes": [],
    "lesson": "def-b1-u09-l05",
    "title": "Ce que tu fais pour l’environnement",
    "instructions": "Raconte ce que tu fais (ou pourrais faire) pour l’environnement : comment tu tries tes déchets, comment tu te déplaces en ville et comment tu économises l’électricité ou l’eau. Utilise au moins une conjonction double (sowohl … als auch, weder … noch, entweder … oder) et dis dans quel but tu le fais avec damit.",
    "prompts": [
      "Was machst du für die Umwelt?",
      "Wie fährst du zur Arbeit oder zur Universität?"
    ],
    "requirements": [
      {
        "id": "double",
        "label": "Tu utilises une conjonction double (sowohl … als auch, weder … noch, entweder … oder)",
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
        "label": "Tu dis dans quel but avec damit (…, damit die Luft sauber bleibt)",
        "kind": "pattern",
        "patterns": [
          [
            "damit"
          ]
        ]
      },
      {
        "id": "environment",
        "label": "Tu utilises des mots de l’unité (der Müll, trennen, der Strom, verbrauchen, die Umwelt…)",
        "kind": "pattern",
        "patterns": [
          [
            "müll|umwelt|strom|luft|verpackung|verpackungen|pfandflasche|pfandflaschen|klimawandel|trenne|trennen|verbrauche|verbrauchen|verschwende|verschwenden|umweltfreundlich|nachhaltig"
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
    "model": "Ich versuche, die Umwelt zu schützen. Zu Hause trenne ich den Müll: Papier kommt in die blaue Tonne und Verpackungen in die gelbe Tonne. Die Pfandflaschen bringe ich in den Supermarkt. Zur Arbeit fahre ich entweder mit dem Fahrrad oder mit dem Bus, damit die Luft sauber bleibt. Ich habe weder ein Auto noch einen Fernseher. Abends mache ich den Computer aus, damit ich weniger Strom verbrauche. Das ist sowohl gut für die Umwelt als auch für mein Geld.",
    "checklist": [
      "J’utilise une conjonction double complète : sowohl … als auch, weder … noch ou entweder … oder.",
      "Après damit, je mets le verbe à la fin (…, damit die Luft sauber bleibt).",
      "Avec weder … noch, je n’ajoute ni nicht ni kein."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.nachricht",
    "kind": "guided",
    "codes": [],
    "lesson": "def-b1-u10-l05",
    "title": "Une actualité de ta ville",
    "instructions": "Raconte une actualité de ta ville (vraie ou inventée) : ce qui s’est passé, où et quand, et ce que disent les gens, le journal ou la police. Utilise le Präteritum des actualités (war, gab, kam, fand … statt), laut + datif (laut der Zeitung, laut einer Umfrage) et au moins un « sagt, dass … ».",
    "prompts": [
      "Was ist passiert? Wo und wann?",
      "Was sagen die Leute oder die Zeitung?"
    ],
    "requirements": [
      {
        "id": "praeteritum",
        "label": "Tu utilises le Präteritum des actualités (war, gab, kam, fand … statt…)",
        "kind": "pattern",
        "patterns": [
          [
            "war|waren|gab|kam|kamen|fand|fanden|wählte|wählten|ging|sah|blieb"
          ]
        ]
      },
      {
        "id": "laut",
        "label": "Tu dis selon qui avec laut + datif (laut der Zeitung, laut einer Umfrage…)",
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
        "label": "Tu rapportes ce que quelqu’un a dit avec sagt, dass … (ou berichtet, dass …)",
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
    "model": "Letzte Woche fand in meiner Stadt ein großes Fest statt. Laut der Zeitung kamen sehr viele Leute in den Park. Es gab Musik, Essen und ein Feuerwerk. Meine Nachbarin sagt, dass es das beste Fest seit Jahren war. Aber es gab auch ein Problem: Die Züge kamen zu spät. Die Stadt sagt, dass es bald mehr Züge gibt.",
    "checklist": [
      "Je raconte les faits au Präteritum (war, gab, kam, fand … statt).",
      "Je dis selon qui avec laut + datif (laut der Zeitung, laut der Polizei).",
      "Après sagt, dass …, je mets le verbe à la fin."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.meinung",
    "kind": "guided",
    "codes": [],
    "lesson": "def-b1-u11-l05",
    "title": "Ton avis sur un forum",
    "instructions": "Un forum demande : « Travailler seulement quatre jours par semaine ? » (ou choisis un autre sujet : les voitures hors du centre-ville, les portables à l’école…). Écris ton avis : donne un avantage et un inconvénient avec einerseits … andererseits, concède quelque chose avec zwar … aber ou obwohl et dis si tu es pour ou contre.",
    "prompts": [
      "Soll man nur vier Tage arbeiten?",
      "Bist du dafür oder dagegen? Warum?"
    ],
    "requirements": [
      {
        "id": "einerseits",
        "label": "Tu compares deux aspects avec einerseits … andererseits",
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
        "label": "Tu concèdes quelque chose avec zwar … aber ou obwohl",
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
        "label": "Tu donnes ta position (ich bin dafür / dagegen, meiner Ansicht nach…)",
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
    "model": "Soll man nur vier Tage arbeiten? Einerseits hat man dann mehr Freizeit, und das ist ein großer Vorteil. Andererseits muss man an vier Tagen sehr lange arbeiten. Das ist zwar ein Nachteil, aber ich finde die Vier-Tage-Woche trotzdem sinnvoll. Meiner Ansicht nach ist die Familie wichtiger als die Arbeit. Deshalb bin ich dafür.",
    "checklist": [
      "Je donne au moins un avantage et un inconvénient (einerseits … andererseits, der Vorteil, der Nachteil).",
      "Je concède quelque chose avec zwar … aber ou obwohl (avec le verbe à la fin après obwohl).",
      "Je dis clairement si je suis pour ou contre, et pourquoi."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.antwort-reklamation",
    "kind": "guided",
    "codes": [],
    "lesson": "def-b1-u12-l05",
    "title": "Répondre à une réclamation",
    "instructions": "Tu travailles dans une boutique en ligne. Un client se plaint parce que sa table est arrivée en retard et endommagée. Réponds-lui par un e-mail formel : commence par Sehr geehrter Herr … ou Sehr geehrte Frau …, excuse-toi (wir entschuldigen uns für …), propose une solution (Ersatz, umtauschen ou erstatten) avec une condition avec falls et termine par Mit freundlichen Grüßen et ton nom.",
    "prompts": [
      "Welches Problem hat der Kunde?",
      "Welche Lösung haben Sie für ihn?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Tu commences par Sehr geehrte … / Sehr geehrter …",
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
        "label": "Tu t’excuses (wir entschuldigen uns, ich entschuldige mich…)",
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
        "label": "Tu poses une condition avec falls",
        "kind": "pattern",
        "patterns": [
          [
            "falls"
          ]
        ]
      },
      {
        "id": "closing",
        "label": "Tu termines par Mit freundlichen Grüßen",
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
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Chaque phrase commence par une majuscule",
        "kind": "capital_start"
      }
    ],
    "model": "Sehr geehrter Herr Müller, vielen Dank für Ihre E-Mail. Wir entschuldigen uns für die späte Lieferung und für den beschädigten Tisch. Wir schicken Ihnen in drei Tagen einen neuen Tisch als Ersatz. Falls Sie keinen neuen Tisch möchten, können wir Ihnen den Preis auch erstatten. Bitte schicken Sie uns dann die Quittung. Mit freundlichen Grüßen, Petra Schulz",
    "checklist": [
      "Je commence par Sehr geehrter Herr … / Sehr geehrte Frau … et je continue avec une minuscule après la virgule.",
      "J’écris Sie, Ihnen et Ihr avec une majuscule dans tout l’e-mail.",
      "Je m’excuse, je propose une solution claire et je termine par Mit freundlichen Grüßen et mon nom."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "def.b1.wt.libre-beschwerde",
    "kind": "free",
    "codes": [],
    "lesson": "def-b1-u12-final",
    "block": 1,
    "title": "Écriture libre : un e-mail de réclamation formel",
    "instructions": "Écris un e-mail de réclamation formel à un magasin, un hôtel ou une entreprise (réel ou inventé) : ce que tu as acheté ou réservé et quand, quel problème il y a eu et quelles conséquences il a eues, et quelle solution tu demandes (échange, remboursement, remplacement). Il n’y a pas de bonne réponse : compare ton texte avec le modèle et relis la liste de contrôle.",
    "prompts": [
      "Was ist passiert?",
      "Was soll die Firma jetzt machen?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Astuce : commence par Sehr geehrte Damen und Herren,",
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
        "label": "Astuce : relie les idées avec sodass, falls, obwohl ou weil",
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
        "label": "Astuce : termine par Mit freundlichen Grüßen",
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
        "label": "Astuce : environ 80 mots",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Sehr geehrte Damen und Herren, im März habe ich bei Ihnen einen Koffer bestellt. Leider kam die Lieferung zehn Tage zu spät, sodass ich ohne den Koffer in den Urlaub gefahren bin. Außerdem war der Koffer beschädigt. Ich bin sehr enttäuscht, weil ich den Koffer für meine Reise nach Wien gekauft habe. Mit Ihrer Firma bin ich sehr unzufrieden. Ich möchte Sie deshalb bitten, mir den Preis zu erstatten. Falls das nicht geht, möchte ich den Koffer umtauschen. Die Quittung schicke ich Ihnen mit dieser E-Mail. Mit freundlichen Grüßen, Laura",
    "checklist": [
      "Je commence par Sehr geehrte Damen und Herren, et je termine par Mit freundlichen Grüßen et mon nom.",
      "Je raconte ce qui s’est passé et quelle conséquence ça a eu (sodass, weil) et j’utilise Sie, Ihnen, Ihr.",
      "Je demande poliment une solution concrète (Ich möchte Sie bitten, … zu … ; falls …)."
    ]
  }
];
