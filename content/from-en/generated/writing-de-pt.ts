// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const DE_FROM_PT_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.erlebnis",
    "kind": "guided",
    "codes": [],
    "lesson": "dep-b1-u01-l05",
    "title": "Uma vivência inesquecível",
    "instructions": "Escreva um relato curto (real ou inventado) sobre uma vivência inesquecível: quando e onde aconteceu, o que você fez pela primeira vez e como se sentiu. Como é um texto escrito, use o Präteritum (ging, kam, sah, fand, blieb, war, hatte), uma marca de experiência (zum ersten Mal, noch nie, schon einmal, mehrmals) e uma marca de tempo (vor drei Jahren, letzten Sommer, im Juli…).",
    "prompts": [
      "Was war dein schönstes Erlebnis?",
      "Wann und wo war das? Was hast du dort erlebt?"
    ],
    "requirements": [
      {
        "id": "prateritum",
        "label": "Você usa o Präteritum de um verbo forte (ging, kam, sah, fand, blieb…)",
        "kind": "pattern",
        "patterns": [
          [
            "ging|kam|sah|fand|blieb|gingen|kamen|sahen|fanden|blieben"
          ]
        ]
      },
      {
        "id": "experience",
        "label": "Você usa zum ersten Mal, noch nie, schon einmal ou mehrmals",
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
        "label": "Você diz quando aconteceu (vor drei Jahren, letzten Sommer, im Juli, damals…)",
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
    "model": "Vor drei Jahren ging ich zum ersten Mal allein ins Ausland. Ich hatte ein bisschen Angst, aber ich war mutig. Im Juli kam ich nach Wien und blieb zwei Monate. Dort lernte ich Deutsch und fand viele neue Freunde. Diese Reise war mein schönstes Erlebnis. Ich erinnere mich noch oft an den Sommer: Er war unvergesslich!",
    "checklist": [
      "Escrevo o relato no Präteritum (ging, kam, sah, fand, blieb, war, hatte), como um texto escrito.",
      "Digo quando aconteceu (vor drei Jahren, letzten Sommer) e se foi a primeira vez (zum ersten Mal, noch nie).",
      "Conto como me senti (mutig, Angst, unvergesslich)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.freizeit",
    "kind": "guided",
    "codes": [],
    "lesson": "dep-b1-u02-l05",
    "title": "Meu tempo livre",
    "instructions": "Conte o que você faz no seu tempo livre (real ou inventado): um hobby, um clube ou um trabalho voluntário. Diga com que frequência você faz isso, desde quando e para quê (um … zu), e algo que você gostaria de experimentar. Use pelo menos uma vez o infinitivo com zu (ich versuche, … zu …; es macht mir Spaß, … zu …; ich habe Lust, … zu …).",
    "prompts": [
      "Was machst du in deiner Freizeit?",
      "Warum machst du das? Was möchtest du gern versuchen?"
    ],
    "requirements": [
      {
        "id": "zu-infinitive",
        "label": "Você usa versuchen, Spaß, Lust ou um separável com zu (anzufangen…) + infinitivo",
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
        "label": "Você diz para que faz isso com um … zu",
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
        "label": "Você diz com que frequência (regelmäßig, jeden Samstag, zweimal in der Woche…)",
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
    "model": "In meiner Freizeit spiele ich Fußball in einem Verein. Ich habe vor drei Jahren angefangen, um neue Leute kennenzulernen. Wir trainieren regelmäßig, zweimal in der Woche, und am Samstag spielen wir gemeinsam gegen andere Mannschaften. Außerdem mache ich ein Ehrenamt: Ich helfe Kindern beim Lesen. Es macht mir viel Spaß, mit ihnen zu arbeiten. Nächstes Jahr möchte ich versuchen, auch zu malen.",
    "checklist": [
      "Uso o infinitivo com zu no final da frase (… zu machen) e, nos separáveis, no meio (anzufangen).",
      "Explico para que faço algo com um … zu.",
      "Digo com que frequência e desde quando (regelmäßig, zweimal in der Woche, vor drei Jahren)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.anekdote",
    "kind": "guided",
    "codes": [],
    "lesson": "dep-b1-u03-l05",
    "title": "Uma história",
    "instructions": "Escreva uma história (real ou inventada): algo engraçado, constrangedor ou uma coincidência. Como é um relato escrito, use o Präteritum (ging, kam, sah, war…), pelo menos uma vez o Plusquamperfekt (nachdem ich … angekommen war / … gegessen hatte) e conectores como bevor, während, als, auf einmal, sofort ou inzwischen. Termine dizendo como você se sentiu (überrascht, erschrocken, peinlich…).",
    "prompts": [
      "Was ist dir einmal Lustiges oder Peinliches passiert?",
      "Wann und wo war das? Was ist dann passiert?"
    ],
    "requirements": [
      {
        "id": "plusquamperfekt",
        "label": "Você usa o Plusquamperfekt (… angekommen war, … gegessen hatte)",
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
        "label": "Você usa nachdem",
        "kind": "pattern",
        "patterns": [
          [
            "nachdem"
          ]
        ]
      },
      {
        "id": "connectors",
        "label": "Você usa bevor, während, als, auf einmal, sofort ou inzwischen",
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
    "model": "Letzten Sommer war ich zum ersten Mal in Berlin. Nachdem ich am Bahnhof angekommen war, wollte ich sofort ins Hotel gehen. Aber ich hatte mich verlaufen, und auf einmal war ich in einem großen Park. Während ich mein Handy suchte, kam ein Mann zu mir. Es war zufällig mein alter Lehrer aus Spanien! So ein Zufall! Wir gingen zusammen essen, und er erzählte mir viele Geschichten. Ich war sehr überrascht.",
    "checklist": [
      "Escrevo o relato no Präteritum e uso o Plusquamperfekt para o que tinha acontecido antes (nachdem ich … war / hatte).",
      "Ordeno a história com bevor, während, als, auf einmal, sofort ou inzwischen, com o verbo no final depois de nachdem, bevor, während e als.",
      "Digo como me senti (überrascht, erschrocken, peinlich)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.traeume",
    "kind": "guided",
    "codes": [],
    "lesson": "dep-b1-u04-l05",
    "title": "Seus sonhos e seus planos",
    "instructions": "Conte seus sonhos e seus planos (reais ou inventados): o que você faria se tivesse mais tempo ou mais dinheiro, qual é o seu maior desejo e o que você pretende fazer. Use o Konjunktiv II (wäre, hätte, könnte, würde + infinitivo), uma condição com wenn e uma palavra de desejo ou de meta (der Wunsch, das Ziel, ich wünsche mir…).",
    "prompts": [
      "Was würdest du machen, wenn du mehr Zeit hättest?",
      "Was ist dein größter Wunsch?",
      "Was hast du vor?"
    ],
    "requirements": [
      {
        "id": "konjunktiv",
        "label": "Você usa o Konjunktiv II (ich wäre, ich hätte, ich könnte, ich würde…)",
        "kind": "pattern",
        "patterns": [
          [
            "wäre|wärst|wären|wärt|waere|waerst|waeren|hätte|hättest|hätten|hättet|haette|haettest|haetten|könnte|könntest|könnten|koennte|koenntest|koennten|würde|würdest|würden|würdet|wuerde|wuerdest|wuerden"
          ]
        ]
      },
      {
        "id": "wenn",
        "label": "Você imagina uma condição com wenn (Wenn ich Zeit hätte, …)",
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
        "label": "Você fala de um desejo ou de uma meta (Wunsch, Ziel, ich wünsche mir, eines Tages…)",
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
    "model": "Mein größter Wunsch ist eine Weltreise. Wenn ich mehr Geld hätte, würde ich zuerst nach Japan fliegen. Deshalb spare ich jeden Monat 100 Euro. Wenn ich mehr Zeit hätte, könnte ich auch Japanisch lernen. Mein Ziel ist, im Sommer nach Wien zu fahren. Und eines Tages wäre ich gern selbstständig!",
    "glossary": [
      {
        "term": "Japanisch",
        "meaning": "japonês (a língua)"
      }
    ],
    "checklist": [
      "Uso wäre e hätte para sein e haben, e würde + infinitivo para os outros verbos.",
      "Na parte com wenn, o verbo vai no final; a outra parte começa com o verbo (…, würde ich…).",
      "Conto um desejo ou uma meta com der Wunsch, das Ziel ou ich wünsche mir."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.libre-zehn-jahre",
    "kind": "free",
    "codes": [],
    "lesson": "dep-b1-u04-final",
    "block": 1,
    "title": "Escrita livre: a sua vida daqui a dez anos",
    "instructions": "Imagine a sua vida daqui a dez anos: onde você vai morar, em que vai trabalhar, com quem vai estar e que metas terá alcançado. Você também pode dizer o que faria se pudesse escolher. Não existe uma resposta certa: compare o seu texto com o modelo e revise a lista de verificação.",
    "prompts": [
      "Wo wohnst du in zehn Jahren?",
      "Was ist dein Ziel für die Zukunft?",
      "Was würdest du machen, wenn du reich wärst?"
    ],
    "requirements": [
      {
        "id": "time",
        "label": "Dica: diga quando (in zehn Jahren, eines Tages, irgendwann…)",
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
        "label": "Dica: fale do futuro com werden (ich werde … wohnen) ou com o presente",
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
        "label": "Dica: imagine com o Konjunktiv II (wenn ich … hätte, würde ich…)",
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
        "label": "Dica: umas 80 palavras",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "In zehn Jahren bin ich 35 Jahre alt. Ich glaube, ich werde in Salzburg wohnen, in einer kleinen Wohnung mit Garten, weil die Stadt sehr schön ist. Ich werde selbstständig arbeiten, vielleicht als Lehrerin für Spanisch. Mein Ziel ist, gut Deutsch zu sprechen, und ich glaube, ich werde es erreichen. Ich habe vor, jedes Jahr meine Familie in Argentinien zu besuchen. Wenn ich mehr Geld hätte, würde ich auch eine Weltreise machen. Das ist mein größter Wunsch, und irgendwann mache ich das bestimmt!",
    "glossary": [
      {
        "term": "bestimmt",
        "meaning": "com certeza, sem dúvida"
      }
    ],
    "checklist": [
      "Digo quando: in zehn Jahren, eines Tages, irgendwann.",
      "Falo do futuro com ich werde + infinitivo (ou com o presente e uma marca de tempo).",
      "Imagino com wenn + hätte / wäre e würde + infinitivo, com o verbo no final depois de wenn."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.arbeit",
    "kind": "guided",
    "codes": [],
    "lesson": "dep-b1-u05-l05",
    "title": "O seu trabalho",
    "instructions": "Descreva o seu trabalho (real ou inventado) ou o trabalho que você gostaria de ter: a empresa, o seu horário, as suas tarefas e os seus colegas. Use pelo menos uma oração relativa (eine Kollegin, die…; ein Unternehmen, das…) e uma pergunta indireta (ich weiß nicht, ob…; können Sie mir sagen, wann…?).",
    "prompts": [
      "Wo arbeitest du?",
      "Wie ist deine Arbeitszeit?",
      "Was sind deine Aufgaben?"
    ],
    "requirements": [
      {
        "id": "relative",
        "label": "Você descreve alguém ou algo com uma oração relativa (eine Kollegin, die…)",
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
        "label": "Você faz uma pergunta indireta (ich weiß nicht, ob…; sagen, wann…)",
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
        "label": "Você fala do seu horário ou das suas tarefas (Arbeitszeit, Teilzeit, Überstunden, Aufgabe…)",
        "kind": "pattern",
        "patterns": [
          [
            "arbeitszeit|teilzeit|vollzeit|überstunden|ueberstunden|aufgabe|aufgaben|besprechung|besprechungen"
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
    "model": "Ich arbeite in einem Unternehmen in Basel, das Fahrräder baut. Ich bin in der Abteilung für Kunden und arbeite in Teilzeit, von acht bis eins. Meine Aufgaben sind interessant: Ich spreche mit Kunden, die aus vielen Ländern kommen. Ich habe eine Kollegin, die sehr nett ist und mir oft hilft. Manchmal machen wir Überstunden, aber nicht oft. Ich weiß noch nicht, ob ich nächstes Jahr in Vollzeit arbeite.",
    "glossary": [
      {
        "term": "interessant",
        "meaning": "interessante"
      },
      {
        "term": "Ländern",
        "meaning": "países (das Land, die Länder)"
      },
      {
        "term": "manchmal",
        "meaning": "às vezes"
      },
      {
        "term": "nächstes",
        "meaning": "próximo (nächstes Jahr = o ano que vem)"
      },
      {
        "term": "eins",
        "meaning": "uma hora (von acht bis eins = das oito à uma)"
      }
    ],
    "checklist": [
      "Na oração relativa, o relativo tem o gênero da palavra (der, die, das) e o verbo vai no final.",
      "Depois de ob ou de uma palavra interrogativa numa pergunta indireta, o verbo vai no final.",
      "Falo do meu horário e das minhas tarefas com o vocabulário da unidade."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.reise",
    "kind": "guided",
    "codes": [],
    "lesson": "dep-b1-u06-l05",
    "title": "Uma mensagem de viagem",
    "instructions": "Escreva para um amigo uma mensagem de uma viagem (real ou inventada) pela Alemanha, Áustria ou Suíça: onde você está, onde está dormindo, que pontos turísticos visitou e o que aconteceu. Use wegen, trotz ou während com genitivo (wegen des Regens, trotz der Verspätung…) e o vocabulário de viagem da unidade.",
    "prompts": [
      "Wo bist du jetzt?",
      "Welche Sehenswürdigkeiten hast du besichtigt?",
      "Wie ist die Landschaft?"
    ],
    "requirements": [
      {
        "id": "genitive",
        "label": "Você usa wegen, trotz ou während com genitivo (wegen des Regens, trotz der Verspätung…)",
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
        "label": "Você fala de pontos turísticos ou da paisagem (Altstadt, Schloss, Burg, Landschaft…)",
        "kind": "pattern",
        "patterns": [
          [
            "sehenswürdigkeit|sehenswürdigkeiten|altstadt|schloss|burg|denkmal|landschaft|gegend|führung"
          ]
        ]
      },
      {
        "id": "stay",
        "label": "Você diz onde dorme ou como viaja (Unterkunft, Jugendherberge, Zug, umsteigen…)",
        "kind": "pattern",
        "patterns": [
          [
            "unterkunft|jugendherberge|hotel|zug|umsteigen|verspätung|reiseführer|bus|auto"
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
    "model": "Hallo Ana! Ich bin seit drei Tagen in Salzburg. Ich schlafe in einer Jugendherberge, die nicht weit von der Altstadt ist. Gestern habe ich eine Führung durch die Altstadt gemacht, und dann bin ich zur Burg gegangen. Trotz des Regens war die Landschaft sehr schön. Morgen fahre ich mit dem Zug nach Wien, aber wegen der Verspätung muss ich in Linz umsteigen. Bis bald!",
    "glossary": [
      {
        "term": "Linz",
        "meaning": "Linz, cidade da Áustria"
      }
    ],
    "checklist": [
      "Depois de wegen, trotz e während uso o genitivo: des + -s (masculino e neutro) ou der (feminino).",
      "Conto o que visitei e como é a paisagem com o vocabulário da unidade.",
      "Uso o Perfekt para o que já fiz (ich habe … gemacht, ich bin … gegangen)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.gesundheit",
    "kind": "guided",
    "codes": [],
    "lesson": "dep-b1-u07-l05",
    "title": "Dicas para dormir melhor",
    "instructions": "Uma amiga conta que dorme mal e está sempre cansada. Escreva uma mensagem para ela com dicas: o que ela deveria fazer (du solltest…, man sollte…), uma relação com je … desto e um hábito seu que faz bem a você (ich bewege mich…, ich entspanne mich…).",
    "prompts": [
      "Was sollte man für einen guten Schlaf machen?",
      "Welche gesunde Gewohnheit hast du?"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "Você dá um conselho com du solltest ou man sollte",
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
        "label": "Você usa je … desto (je später…, desto schlechter…)",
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
        "label": "Você fala de um hábito (die Gewohnheit, ich bewege mich, ich entspanne mich, ich ernähre mich…)",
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
    "model": "Hallo Nina, du schläfst schlecht? Ich habe drei Tipps für dich. Je später du Kaffee trinkst, desto schlechter schläfst du. Deshalb solltest du nach vier Uhr keinen Kaffee mehr trinken. Abends sollte das Handy nicht im Schlafzimmer liegen. Außerdem solltest du dich mehr bewegen: Ich fahre jeden Tag mit dem Fahrrad zur Arbeit, das ist eine gute Gewohnheit. Und am Wochenende entspanne ich mich im Park. Bis bald! Dein Ben.",
    "checklist": [
      "Dou conselhos com du solltest / man sollte + infinitivo no final.",
      "Uso je … desto com o verbo no final depois de je e logo em seguida depois de desto + comparativo.",
      "Conto um hábito meu com um verbo reflexivo (ich bewege mich, ich entspanne mich)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.medien",
    "kind": "guided",
    "codes": [],
    "lesson": "dep-b1-u08-l05",
    "title": "Seus aparelhos e seus dados",
    "instructions": "Conte que aparelhos você tem e o que faz com eles (salvar, apagar, postar ou compartilhar fotos…), algo que aconteceu com seus dados ou suas fotos (use a passiva no passado: wurde gelöscht, wurden gespeichert) e a que você se dedica ou o que você espera (sich beschäftigen mit, warten auf).",
    "prompts": [
      "Welche Geräte hast du?",
      "Was machst du mit deinen Fotos?"
    ],
    "requirements": [
      {
        "id": "passive",
        "label": "Você usa a passiva no passado (wurde gelöscht, wurden gespeichert…)",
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
        "label": "Você usa um verbo com preposição (warten auf, sich beschäftigen mit) ou darüber / worüber",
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
        "label": "Você usa uma palavra da unidade (das Gerät, speichern, löschen, hochladen, teilen…)",
        "kind": "pattern",
        "patterns": [
          [
            "gerät|geräte|bildschirm|daten|speichere|speichern|lösche|löschen|lade|hochladen|teile|teilen|erreichbar|abhängig"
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
    "model": "Ich habe zwei Geräte: ein Handy und einen Computer. Auf dem Handy speichere ich viele Fotos, und manchmal teile ich sie mit meiner Familie. Letzte Woche wurden viele Fotos gelöscht! Das war ein großes Problem. Jetzt lade ich meine Fotos jeden Sonntag ins Internet hoch. Abends beschäftige ich mich mit Musik und lese eine Zeitschrift. Und am Wochenende warte ich nicht auf Nachrichten: Dann bin ich nicht erreichbar.",
    "checklist": [
      "Uso a passiva no passado com wurde / wurden + particípio no final.",
      "Uso os verbos com a sua preposição: warten auf, sich beschäftigen mit, sprechen über.",
      "Uso hochladen como separável (ich lade … hoch)."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.libre-handy",
    "kind": "free",
    "codes": [],
    "lesson": "dep-b1-u08-final",
    "block": 1,
    "title": "Escrita livre: daria para viver sem celular?",
    "instructions": "Escreva a sua opinião: você conseguiria viver sem celular? Conte para que você o usa, quanto tempo passa na frente da tela, o que faria se ficasse uma semana sem ele e se acha que é dependente dele. Não existe resposta certa: compare o seu texto com o modelo e revise a lista.",
    "prompts": [
      "Könntest du eine Woche ohne Handy sein?",
      "Was machst du jeden Tag mit deinem Handy?",
      "Bist du abhängig von deinem Handy?"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Dica: dê a sua opinião (ich glaube, ich finde, meiner Meinung nach…)",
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
        "label": "Dica: diga o que você faria sem celular (ich würde…, ich könnte…, wenn ich … hätte)",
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
        "label": "Dica: use palavras da unidade (abhängig, erreichbar, der Bildschirm, speichern…)",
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
        "label": "Dica: umas 90 palavras",
        "kind": "min_words",
        "min": 90,
        "optional": true
      }
    ],
    "model": "Ich glaube, ich könnte nicht ohne Handy sein. Ich brauche es jeden Tag: Ich schreibe Nachrichten, ich höre Musik und ich lese eine Zeitschrift auf dem Bildschirm. Meine Fotos werden auf dem Handy gespeichert, und ich teile sie mit meiner Familie. Aber ich bin ein bisschen abhängig: Jeden Tag sehe ich vier Stunden auf den Bildschirm. Wenn ich eine Woche kein Handy hätte, würde ich mehr lesen und besser schlafen. Meiner Meinung nach sollte man abends nicht erreichbar sein. Deshalb ist mein Handy ab zehn Uhr aus. Je weniger ich auf den Bildschirm sehe, desto besser geht es mir.",
    "checklist": [
      "Dou a minha opinião (ich glaube, meiner Meinung nach) e a justifico com um exemplo.",
      "Digo o que faria sem celular com o Konjunktiv II (ich würde…, wenn ich … hätte).",
      "Uso palavras da unidade: abhängig, erreichbar, der Bildschirm, speichern, teilen."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.umwelt",
    "kind": "guided",
    "codes": [],
    "lesson": "dep-b1-u09-l05",
    "title": "O que você faz pelo meio ambiente",
    "instructions": "Conte o que você faz (ou poderia fazer) pelo meio ambiente: como separa o lixo, como se locomove pela cidade e como economiza energia ou água. Use pelo menos um conector duplo (sowohl … als auch, weder … noch, entweder … oder) e diga para que faz isso com damit.",
    "prompts": [
      "Was machst du für die Umwelt?",
      "Wie fährst du zur Arbeit oder zur Universität?"
    ],
    "requirements": [
      {
        "id": "double",
        "label": "Você usa um conector duplo (sowohl … als auch, weder … noch, entweder … oder)",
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
        "label": "Você diz para quê com damit (…, damit die Luft sauber bleibt)",
        "kind": "pattern",
        "patterns": [
          [
            "damit"
          ]
        ]
      },
      {
        "id": "environment",
        "label": "Você usa palavras da unidade (der Müll, trennen, der Strom, verbrauchen, die Umwelt…)",
        "kind": "pattern",
        "patterns": [
          [
            "müll|umwelt|strom|luft|verpackung|verpackungen|pfandflasche|pfandflaschen|klimawandel|trenne|trennen|verbrauche|verbrauchen|verschwende|verschwenden|umweltfreundlich|nachhaltig"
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
    "model": "Ich versuche, die Umwelt zu schützen. Zu Hause trenne ich den Müll: Papier kommt in die blaue Tonne und Verpackungen in die gelbe Tonne. Die Pfandflaschen bringe ich in den Supermarkt. Zur Arbeit fahre ich entweder mit dem Fahrrad oder mit dem Bus, damit die Luft sauber bleibt. Ich habe weder ein Auto noch einen Fernseher. Abends mache ich den Computer aus, damit ich weniger Strom verbrauche. Das ist sowohl gut für die Umwelt als auch für mein Geld.",
    "checklist": [
      "Uso um conector duplo completo: sowohl … als auch, weder … noch ou entweder … oder.",
      "Depois de damit, coloco o verbo no final (…, damit die Luft sauber bleibt).",
      "Com weder … noch, não acrescento nicht nem kein."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.nachricht",
    "kind": "guided",
    "codes": [],
    "lesson": "dep-b1-u10-l05",
    "title": "Uma notícia da sua cidade",
    "instructions": "Conte uma notícia da sua cidade (real ou inventada): o que aconteceu, onde e quando, e o que dizem as pessoas, o jornal ou a polícia. Use o Präteritum das notícias (war, gab, kam, fand … statt), laut + dativo (laut der Zeitung, laut einer Umfrage) e pelo menos um “sagt, dass …”.",
    "prompts": [
      "Was ist passiert? Wo und wann?",
      "Was sagen die Leute oder die Zeitung?"
    ],
    "requirements": [
      {
        "id": "praeteritum",
        "label": "Você usa o Präteritum das notícias (war, gab, kam, fand … statt…)",
        "kind": "pattern",
        "patterns": [
          [
            "war|waren|gab|kam|kamen|fand|fanden|wählte|wählten|ging|sah|blieb"
          ]
        ]
      },
      {
        "id": "laut",
        "label": "Você diz segundo quem com laut + dativo (laut der Zeitung, laut einer Umfrage…)",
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
        "label": "Você conta o que alguém disse com sagt, dass … (ou berichtet, dass …)",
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
    "model": "Letzte Woche fand in meiner Stadt ein großes Fest statt. Laut der Zeitung kamen sehr viele Leute in den Park. Es gab Musik, Essen und ein Feuerwerk. Meine Nachbarin sagt, dass es das beste Fest seit Jahren war. Aber es gab auch ein Problem: Die Züge kamen zu spät. Die Stadt sagt, dass es bald mehr Züge gibt.",
    "checklist": [
      "Conto os fatos no Präteritum (war, gab, kam, fand … statt).",
      "Digo segundo quem com laut + dativo (laut der Zeitung, laut der Polizei).",
      "Depois de sagt, dass …, coloco o verbo no final."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.meinung",
    "kind": "guided",
    "codes": [],
    "lesson": "dep-b1-u11-l05",
    "title": "Sua opinião num fórum",
    "instructions": "Um fórum pergunta: “Trabalhar só quatro dias por semana?” (ou escolha outro tema: carros fora do centro, celulares na escola…). Escreva sua opinião: dê uma vantagem e uma desvantagem com einerseits … andererseits, admita algo com zwar … aber ou obwohl e diga se você é a favor ou contra.",
    "prompts": [
      "Soll man nur vier Tage arbeiten?",
      "Bist du dafür oder dagegen? Warum?"
    ],
    "requirements": [
      {
        "id": "einerseits",
        "label": "Você compara dois lados com einerseits … andererseits",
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
        "label": "Você admite algo com zwar … aber ou obwohl",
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
        "label": "Você diz sua posição (ich bin dafür / dagegen, meiner Ansicht nach…)",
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
    "model": "Soll man nur vier Tage arbeiten? Einerseits hat man dann mehr Freizeit, und das ist ein großer Vorteil. Andererseits muss man an vier Tagen sehr lange arbeiten. Das ist zwar ein Nachteil, aber ich finde die Vier-Tage-Woche trotzdem sinnvoll. Meiner Ansicht nach ist die Familie wichtiger als die Arbeit. Deshalb bin ich dafür.",
    "checklist": [
      "Dou pelo menos uma vantagem e uma desvantagem (einerseits … andererseits, der Vorteil, der Nachteil).",
      "Admito algo com zwar … aber ou obwohl (com o verbo no final depois de obwohl).",
      "Digo claramente se sou a favor ou contra e por quê."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.antwort-reklamation",
    "kind": "guided",
    "codes": [],
    "lesson": "dep-b1-u12-l05",
    "title": "Responder a uma reclamação",
    "instructions": "Você trabalha numa loja on-line. Um cliente reclama porque a mesa dele chegou atrasada e danificada. Responda com um e-mail formal: cumprimente com Sehr geehrter Herr … ou Sehr geehrte Frau …, peça desculpas (wir entschuldigen uns für …), ofereça uma solução (Ersatz, umtauschen ou erstatten) com uma condição com falls e se despeça com Mit freundlichen Grüßen e o seu nome.",
    "prompts": [
      "Welches Problem hat der Kunde?",
      "Welche Lösung haben Sie für ihn?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Você cumprimenta com Sehr geehrte … / Sehr geehrter …",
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
        "label": "Você pede desculpas (wir entschuldigen uns, ich entschuldige mich…)",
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
        "label": "Você coloca uma condição com falls",
        "kind": "pattern",
        "patterns": [
          [
            "falls"
          ]
        ]
      },
      {
        "id": "closing",
        "label": "Você se despede com Mit freundlichen Grüßen",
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
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "capital",
        "label": "Cada frase começa com letra maiúscula",
        "kind": "capital_start"
      }
    ],
    "model": "Sehr geehrter Herr Müller, vielen Dank für Ihre E-Mail. Wir entschuldigen uns für die späte Lieferung und für den beschädigten Tisch. Wir schicken Ihnen in drei Tagen einen neuen Tisch als Ersatz. Falls Sie keinen neuen Tisch möchten, können wir Ihnen den Preis auch erstatten. Bitte schicken Sie uns dann die Quittung. Mit freundlichen Grüßen, Petra Schulz",
    "checklist": [
      "Cumprimento com Sehr geehrter Herr … / Sehr geehrte Frau … e continuo com minúscula depois da vírgula.",
      "Uso Sie, Ihnen e Ihr com maiúscula em todo o e-mail.",
      "Peço desculpas, ofereço uma solução clara e termino com Mit freundlichen Grüßen e o meu nome."
    ]
  },
  {
    "language": "de",
    "allowInvented": true,
    "maxChars": 1500,
    "id": "dep.b1.wt.libre-beschwerde",
    "kind": "free",
    "codes": [],
    "lesson": "dep-b1-u12-final",
    "block": 1,
    "title": "Escrita livre: um e-mail formal de reclamação",
    "instructions": "Escreva um e-mail formal de reclamação para uma loja, um hotel ou uma empresa (real ou inventada): o que você comprou ou reservou e quando, que problema houve e que consequências teve, e que solução você pede (trocar, reembolsar, uma substituição). Não existe uma resposta certa: compare seu texto com o modelo e revise a lista de verificação.",
    "prompts": [
      "Was ist passiert?",
      "Was soll die Firma jetzt machen?"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Dica: cumprimente com Sehr geehrte Damen und Herren,",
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
        "label": "Dica: ligue as ideias com sodass, falls, obwohl ou weil",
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
        "label": "Dica: despeça-se com Mit freundlichen Grüßen",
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
        "label": "Dica: umas 80 palavras",
        "kind": "min_words",
        "min": 80,
        "optional": true
      }
    ],
    "model": "Sehr geehrte Damen und Herren, im März habe ich bei Ihnen einen Koffer bestellt. Leider kam die Lieferung zehn Tage zu spät, sodass ich ohne den Koffer in den Urlaub gefahren bin. Außerdem war der Koffer beschädigt. Ich bin sehr enttäuscht, weil ich den Koffer für meine Reise nach Wien gekauft habe. Mit Ihrer Firma bin ich sehr unzufrieden. Ich möchte Sie deshalb bitten, mir den Preis zu erstatten. Falls das nicht geht, möchte ich den Koffer umtauschen. Die Quittung schicke ich Ihnen mit dieser E-Mail. Mit freundlichen Grüßen, Laura",
    "checklist": [
      "Começo com Sehr geehrte Damen und Herren, e termino com Mit freundlichen Grüßen e o meu nome.",
      "Conto o que aconteceu e que consequência teve (sodass, weil) e uso Sie, Ihnen, Ihr.",
      "Peço uma solução concreta com educação (Ich möchte Sie bitten, … zu …; falls …)."
    ]
  }
];
