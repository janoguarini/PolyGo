// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const ZH_FROM_FR_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhf.a1.wt.jieshao",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a1-u02-l05",
    "title": "Présente-toi",
    "instructions": "Présente-toi en chinois (avec des infos vraies ou inventées) : salue, dis comment tu t’appelles, d’où tu viens et ce que tu es. Tu peux écrire en caractères ou en pinyin séparé par mots (avec accents de ton, avec chiffres ou sans tons).",
    "prompts": [
      "你叫什么名字？ (Nǐ jiào shénme míngzi?)",
      "你是哪国人？ (Nǐ shì nǎ guó rén?)"
    ],
    "glossary": [
      {
        "term": "安娜",
        "meaning": "Anna (prénom)"
      }
    ],
    "requirements": [
      {
        "id": "name",
        "label": "Tu dis comment tu t’appelles (我叫…)",
        "kind": "pattern",
        "patterns": [
          [
            "我",
            "叫"
          ],
          [
            "wǒ|wo|wo3",
            "jiào|jiao|jiao4"
          ]
        ]
      },
      {
        "id": "be",
        "label": "Tu dis ce que tu es ou d’où tu viens (我是…)",
        "kind": "pattern",
        "patterns": [
          [
            "我",
            "是"
          ],
          [
            "wǒ|wo|wo3",
            "shì|shi|shi4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "你好！我叫安娜。我是阿根廷人。我是学生。",
    "modelReading": "Nǐ hǎo! Wǒ jiào Ānnà. Wǒ shì Āgēntíng rén. Wǒ shì xuésheng.",
    "checklist": [
      "Je salue avec 你好.",
      "Je dis mon nom avec 我叫 et d’où je viens avec 我是…人."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhf.a1.wt.jiating",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a1-u04-l05",
    "title": "Ta famille",
    "instructions": "Raconte comment est ta famille : combien vous êtes, quels frères et sœurs tu as et lesquels tu n’as pas. Tu peux écrire en caractères ou en pinyin séparé par mots (avec accents de ton, avec chiffres ou sans tons).",
    "prompts": [
      "你有哥哥吗？ (Nǐ yǒu gēge ma?)",
      "你爸爸是老师吗？ (Nǐ bàba shì lǎoshī ma?)"
    ],
    "requirements": [
      {
        "id": "have",
        "label": "Tu dis ce que tu as avec 有 + nombre + 个",
        "kind": "pattern",
        "patterns": [
          [
            "有",
            "一",
            "个"
          ],
          [
            "yǒu|you|you3",
            "yí|yi|yi2",
            "ge"
          ],
          [
            "有",
            "两",
            "个"
          ],
          [
            "yǒu|you|you3",
            "liǎng|liang|liang3",
            "ge"
          ],
          [
            "有",
            "三",
            "个"
          ],
          [
            "yǒu|you|you3",
            "sān|san|san1",
            "ge"
          ],
          [
            "有",
            "四",
            "个"
          ],
          [
            "yǒu|you|you3",
            "sì|si|si4",
            "ge"
          ],
          [
            "有",
            "五",
            "个"
          ],
          [
            "yǒu|you|you3",
            "wǔ|wu|wu3",
            "ge"
          ]
        ]
      },
      {
        "id": "nothave",
        "label": "Tu dis quelque chose que tu n’as pas (没有)",
        "kind": "pattern",
        "patterns": [
          [
            "没",
            "有"
          ],
          [
            "méiyǒu|meiyou|mei2you3"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我家有四个人。我有一个哥哥，没有姐姐。我爸爸是老师。",
    "modelReading": "Wǒ jiā yǒu sì ge rén. Wǒ yǒu yí ge gēge, méiyǒu jiějie. Wǒ bàba shì lǎoshī.",
    "checklist": [
      "J’utilise 个 après le nombre.",
      "Je fais la négation de 有 avec 没有 (jamais 不有)."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhf.a1.wt.fangjian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a1-u06-l05",
    "title": "Ta chambre",
    "instructions": "Décris ta chambre : ce qu’il y a et où sont les choses. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents de ton, avec chiffres ou sans tons).",
    "prompts": [
      "房间里有什么？ (Fángjiān li yǒu shénme?)"
    ],
    "requirements": [
      {
        "id": "there",
        "label": "Tu dis ce qu’il y a (…里有 / …上有)",
        "kind": "pattern",
        "patterns": [
          [
            "里",
            "有"
          ],
          [
            "li",
            "yǒu|you|you3"
          ],
          [
            "上",
            "有"
          ],
          [
            "shang",
            "yǒu|you|you3"
          ]
        ]
      },
      {
        "id": "where",
        "label": "Tu dis où se trouve une chose avec 在",
        "kind": "pattern",
        "patterns": [
          [
            "在"
          ],
          [
            "zài|zai|zai4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "这是我的房间。房间里有床，也有桌子。桌子上有电脑。我的猫在床下。",
    "modelReading": "Zhè shì wǒ de fángjiān. Fángjiān li yǒu chuáng, yě yǒu zhuōzi. Zhuōzi shang yǒu diànnǎo. Wǒ de māo zài chuáng xià.",
    "checklist": [
      "J’utilise 里, 上 ou 下 après le lieu.",
      "J’utilise 有 pour « il y a » et 在 pour « est / se trouve »."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhf.a1.wt.meitian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a1-u08-l05",
    "title": "Ta journée",
    "instructions": "Raconte ce que tu fais tous les jours, le matin, l’après-midi et le soir. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents de ton, avec chiffres ou sans tons).",
    "prompts": [
      "你早上吃早饭吗？ (Nǐ zǎoshang chī zǎofàn ma?)",
      "晚上你看电视吗？ (Wǎnshang nǐ kàn diànshì ma?)"
    ],
    "requirements": [
      {
        "id": "morning",
        "label": "Tu dis ce que tu fais le matin (早上)",
        "kind": "pattern",
        "patterns": [
          [
            "早",
            "上"
          ],
          [
            "zǎoshang|zaoshang|zao3shang"
          ]
        ]
      },
      {
        "id": "then",
        "label": "Tu mets de l’ordre avec 然后",
        "kind": "pattern",
        "patterns": [
          [
            "然",
            "后"
          ],
          [
            "ránhòu|ranhou|ran2hou4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我每天早上起床，然后吃早饭。下午我工作。晚上我在家看电视，然后睡觉。",
    "modelReading": "Wǒ měitiān zǎoshang qǐchuáng, ránhòu chī zǎofàn. Xiàwǔ wǒ gōngzuò. Wǎnshang wǒ zài jiā kàn diànshì, ránhòu shuìjiào.",
    "checklist": [
      "Le moment de la journée se place avant le verbe.",
      "J’utilise 然后 pour dire ce que je fais ensuite."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhf.a1.wt.xihuan",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a1-u11-l05",
    "title": "Ce que tu aimes",
    "instructions": "Raconte ce que tu aimes faire et ce que tu sais faire (et ce que tu ne sais pas faire). Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你喜欢什么？ (Nǐ xǐhuan shénme?)",
      "你会游泳吗？ (Nǐ huì yóuyǒng ma?)"
    ],
    "requirements": [
      {
        "id": "like",
        "label": "Tu dis ce que tu aimes (喜欢)",
        "kind": "pattern",
        "patterns": [
          [
            "喜",
            "欢"
          ],
          [
            "xǐhuan|xihuan|xi3huan"
          ]
        ]
      },
      {
        "id": "can",
        "label": "Tu dis ce que tu sais faire (会)",
        "kind": "pattern",
        "patterns": [
          [
            "会"
          ],
          [
            "huì|hui|hui4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我喜欢听音乐，也喜欢看电影。我会游泳。我不会唱歌。周末我常常踢足球。",
    "modelReading": "Wǒ xǐhuan tīng yīnyuè, yě xǐhuan kàn diànyǐng. Wǒ huì yóuyǒng. Wǒ bú huì chànggē. Zhōumò wǒ chángcháng tī zúqiú.",
    "checklist": [
      "J’utilise 喜欢 + verbe ou chose.",
      "J’utilise 会 / 不会 pour ce que je sais faire."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhf.a1.wt.gongzuo",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a1-u13-l05",
    "title": "Travail et langues",
    "instructions": "Raconte ce que tu fais (toi ou quelqu’un de ta famille), où, et quelles langues tu parles. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你做什么工作？ (Nǐ zuò shénme gōngzuò?)",
      "你会说英语吗？ (Nǐ huì shuō Yīngyǔ ma?)"
    ],
    "glossary": [
      {
        "term": "安娜",
        "meaning": "Anna (prénom)"
      }
    ],
    "requirements": [
      {
        "id": "job",
        "label": "Tu dis quel métier fait ou ce qu’étudie quelqu’un (是…)",
        "kind": "pattern",
        "patterns": [
          [
            "是"
          ],
          [
            "shì|shi|shi4"
          ]
        ]
      },
      {
        "id": "place",
        "label": "Tu dis où avec 在 + lieu + 工作 / 学习",
        "kind": "pattern",
        "patterns": [
          [
            "工",
            "作"
          ],
          [
            "gōngzuò|gongzuo|gong1zuo4"
          ],
          [
            "学",
            "习"
          ],
          [
            "xuéxí|xuexi|xue2xi2"
          ]
        ]
      },
      {
        "id": "speak",
        "label": "Tu dis quelles langues tu parles (会说)",
        "kind": "pattern",
        "patterns": [
          [
            "会",
            "说"
          ],
          [
            "huì|hui|hui4",
            "shuō|shuo|shuo1"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我叫安娜。我是学生，在北京学习中文。我爸爸是医生，在医院工作。我会说西班牙语，也会说一点儿英语。",
    "modelReading": "Wǒ jiào Ānnà. Wǒ shì xuésheng, zài Běijīng xuéxí Zhōngwén. Wǒ bàba shì yīshēng, zài yīyuàn gōngzuò. Wǒ huì shuō Xībānyáyǔ, yě huì shuō yìdiǎnr Yīngyǔ.",
    "checklist": [
      "Le lieu se construit avec 在, devant le verbe.",
      "J’utilise 会说 + langue."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhf.a1.wt.miaoshu",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a1-u14-l05",
    "title": "Décris quelqu’un",
    "instructions": "Décris une personne que tu connais et compare-la avec toi. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "他高吗？ (Tā gāo ma?)",
      "她头发长吗？ (Tā tóufa cháng ma?)"
    ],
    "requirements": [
      {
        "id": "looks",
        "label": "Tu décris les cheveux ou les yeux",
        "kind": "pattern",
        "patterns": [
          [
            "头",
            "发"
          ],
          [
            "tóufa|toufa|tou2fa"
          ],
          [
            "眼",
            "睛"
          ],
          [
            "yǎnjing|yanjing|yan3jing"
          ]
        ]
      },
      {
        "id": "compare",
        "label": "Tu compares avec 比",
        "kind": "pattern",
        "patterns": [
          [
            "比"
          ],
          [
            "bǐ|bi|bi3"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我姐姐很高，头发很长。她的眼睛很大。她比我高，可是我比她大。",
    "modelReading": "Wǒ jiějie hěn gāo, tóufa hěn cháng. Tā de yǎnjing hěn dà. Tā bǐ wǒ gāo, kěshì wǒ bǐ tā dà.",
    "checklist": [
      "Avec 比, je n’utilise pas 很.",
      "Je décris avec 很 + adjectif."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhf.a1.wt.yaoqing",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a1-u16-l05",
    "title": "Un message pour sortir",
    "instructions": "Écris un message à un ami pour lui proposer un projet : quel jour, où vous allez et où vous pouvez manger. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "我们一起去公园吧！ (Wǒmen yìqǐ qù gōngyuán ba!)"
    ],
    "requirements": [
      {
        "id": "together",
        "label": "Tu proposes de faire quelque chose ensemble (一起)",
        "kind": "pattern",
        "patterns": [
          [
            "一",
            "起"
          ],
          [
            "yìqǐ|yiqi|yi4qi3"
          ]
        ]
      },
      {
        "id": "ba",
        "label": "Tu termines la proposition par 吧",
        "kind": "pattern",
        "patterns": [
          [
            "吧"
          ],
          [
            "ba"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "王明，明天是星期六。我们一起去公园吧！中午我们可以在饭馆吃饭。你可以来吗？",
    "modelReading": "Wáng Míng, míngtiān shì xīngqīliù. Wǒmen yìqǐ qù gōngyuán ba! Zhōngwǔ wǒmen kěyǐ zài fànguǎn chīfàn. Nǐ kěyǐ lái ma?",
    "checklist": [
      "Je propose avec 一起…吧.",
      "Je demande s’il peut venir avec 可以…吗？"
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a1.wt.ziyou",
    "kind": "free",
    "codes": [],
    "lesson": "zhf-a1-u16-final",
    "title": "Parle de toi",
    "instructions": "Tu as terminé le niveau A1 : écris un texte sur toi avec tout ce que tu as appris (qui tu es, ta famille, ce que tu aimes et ce que tu as fait hier). Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你是哪国人？",
      "你喜欢做什么？",
      "你昨天做什么了？"
    ],
    "glossary": [
      {
        "term": "安娜",
        "meaning": "Anna (prénom)"
      }
    ],
    "requirements": [
      {
        "id": "name",
        "label": "Indice : dis comment tu t’appelles (我叫…)",
        "kind": "pattern",
        "patterns": [
          [
            "我",
            "叫"
          ],
          [
            "wǒ|wo|wo3",
            "jiào|jiao|jiao4"
          ]
        ],
        "optional": true
      },
      {
        "id": "like",
        "label": "Indice : raconte ce que tu aimes (喜欢)",
        "kind": "pattern",
        "patterns": [
          [
            "喜",
            "欢"
          ],
          [
            "xǐhuan|xihuan|xi3huan"
          ]
        ],
        "optional": true
      },
      {
        "id": "past",
        "label": "Indice : raconte quelque chose que tu as fait (…了)",
        "kind": "pattern",
        "patterns": [
          [
            "了"
          ],
          [
            "le"
          ]
        ],
        "optional": true
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5,
        "optional": true
      },
      {
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation",
        "optional": true
      }
    ],
    "model": "你好！我叫安娜，是阿根廷人。我是学生，在北京学习中文。我家有四个人。我喜欢听音乐，也喜欢游泳。昨天我去了公园。",
    "modelReading": "Nǐ hǎo! Wǒ jiào Ānnà, shì Āgēntíng rén. Wǒ shì xuésheng, zài Běijīng xuéxí Zhōngwén. Wǒ jiā yǒu sì ge rén. Wǒ xǐhuan tīng yīnyuè, yě xǐhuan yóuyǒng. Zuótiān wǒ qù le gōngyuán.",
    "checklist": [
      "Je me présente et je dis d’où je viens.",
      "Je parle un peu de ma famille et de ce que j’aime.",
      "Je raconte quelque chose que j’ai fait avec 了."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.zhoumo",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a2-u01-l05",
    "title": "Ton week-end",
    "instructions": "Raconte ce que tu as fait le week-end et ce que tu n’as pas encore fait. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "周末你做什么了？ (Zhōumò nǐ zuò shénme le?)"
    ],
    "requirements": [
      {
        "id": "le",
        "label": "Tu racontes ce que tu as fait avec 了",
        "kind": "pattern",
        "patterns": [
          [
            "了"
          ],
          [
            "le"
          ]
        ]
      },
      {
        "id": "notyet",
        "label": "Tu dis ce que tu as déjà fait ou pas encore fait (已经 / 还没)",
        "kind": "pattern",
        "patterns": [
          [
            "已",
            "经"
          ],
          [
            "yǐjīng|yijing|yi3jing1"
          ],
          [
            "还",
            "没"
          ],
          [
            "hái|hai|hai2",
            "méi|mei|mei2"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "周末我很忙。星期六我打扫了房间，也洗了衣服。星期天我跟朋友去爬山了，很好玩！我还没写作业呢。",
    "modelReading": "Zhōumò wǒ hěn máng. Xīngqīliù wǒ dǎsǎo le fángjiān, yě xǐ le yīfu. Xīngqītiān wǒ gēn péngyou qù páshān le, hěn hǎowán! Wǒ hái méi xiě zuòyè ne.",
    "checklist": [
      "J’utilise 了 pour ce que j’ai terminé.",
      "Avec 还没, je n’utilise pas 了."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.lvyou",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a2-u02-l05",
    "title": "Un voyage",
    "instructions": "Raconte un voyage (vrai ou inventé) : où tu es allé, combien de fois, comment tu as voyagé et ce que tu as encore envie de découvrir. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你去过中国吗？ (Nǐ qù guo Zhōngguó ma?)",
      "你是怎么去的？ (Nǐ shì zěnme qù de?)"
    ],
    "requirements": [
      {
        "id": "guo",
        "label": "Tu racontes une expérience avec 过",
        "kind": "pattern",
        "patterns": [
          [
            "过"
          ],
          [
            "guo"
          ]
        ]
      },
      {
        "id": "how",
        "label": "Tu dis comment tu as voyagé avec 是坐…的",
        "kind": "pattern",
        "patterns": [
          [
            "是",
            "坐"
          ],
          [
            "shì|shi|shi4",
            "zuò|zuo|zuo4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我去过中国两次。去年我是坐飞机去的。我去了北京和上海，从北京到上海坐火车五个小时。我还没去过长城。",
    "modelReading": "Wǒ qù guo Zhōngguó liǎng cì. Qùnián wǒ shì zuò fēijī qù de. Wǒ qù le Běijīng hé Shànghǎi, cóng Běijīng dào Shànghǎi zuò huǒchē wǔ ge xiǎoshí. Wǒ hái méi qù guo Chángchéng.",
    "checklist": [
      "J’utilise 过 pour les expériences et 次 pour le nombre de fois.",
      "J’utilise 是…的 pour dire comment j’ai voyagé."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.yuding",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a2-u03-l05",
    "title": "Un message pour réserver",
    "instructions": "Écris à l’hôtel pour réserver une chambre : combien vous êtes, quels jours et combien ça coûte. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "请问，一个房间多少钱？ (Qǐngwèn, yí ge fángjiān duōshao qián?)"
    ],
    "requirements": [
      {
        "id": "book",
        "label": "Tu dis que tu veux réserver (预订)",
        "kind": "pattern",
        "patterns": [
          [
            "预",
            "订"
          ],
          [
            "yùdìng|yuding|yu4ding4"
          ]
        ]
      },
      {
        "id": "polite",
        "label": "Tu demandes poliment (请问 / 请)",
        "kind": "pattern",
        "patterns": [
          [
            "请",
            "问"
          ],
          [
            "qǐngwèn|qingwen|qing3wen4"
          ],
          [
            "请"
          ],
          [
            "qǐng|qing|qing3"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "你好！我想预订一个房间。我们是两个人，星期五到。请问，一个房间多少钱？",
    "modelReading": "Nǐ hǎo! Wǒ xiǎng yùdìng yí ge fángjiān. Wǒmen shì liǎng ge rén, xīngqīwǔ dào. Qǐngwèn, yí ge fángjiān duōshao qián?",
    "checklist": [
      "Je salue et je dis ce que je veux.",
      "Je demande le prix avec 请问."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.zhengzai",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a2-u04-l05",
    "title": "Qu’est-ce qu’ils font ?",
    "instructions": "Raconte à un ami ce que chacun est en train de faire chez toi en ce moment. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你在做什么呢？ (Nǐ zài zuò shénme ne?)"
    ],
    "requirements": [
      {
        "id": "progressive",
        "label": "Tu racontes ce que quelqu’un est en train de faire (正在 / 在 + verbe)",
        "kind": "pattern",
        "patterns": [
          [
            "正",
            "在"
          ],
          [
            "zhèngzài|zhengzai|zheng4zai4"
          ],
          [
            "在",
            "做"
          ],
          [
            "zài|zai|zai4",
            "zuò|zuo|zuo4"
          ],
          [
            "在",
            "看"
          ],
          [
            "zài|zai|zai4",
            "kàn|kan|kan4"
          ],
          [
            "在",
            "写"
          ],
          [
            "zài|zai|zai4",
            "xiě|xie|xie3"
          ]
        ]
      },
      {
        "id": "ne",
        "label": "Tu lui demandes ce qu’il fait (…呢？)",
        "kind": "pattern",
        "patterns": [
          [
            "呢"
          ],
          [
            "ne"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我在家呢。妈妈正在做饭，爸爸在看电视。我在写作业。你在做什么呢？",
    "modelReading": "Wǒ zài jiā ne. Māma zhèngzài zuò fàn, bàba zài kàn diànshì. Wǒ zài xiě zuòyè. Nǐ zài zuò shénme ne?",
    "checklist": [
      "J’utilise 在 / 正在 avant le verbe.",
      "Je pose la question avec 呢 à la fin."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.jianyi",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a2-u05-l05",
    "title": "Des conseils pour un ami",
    "instructions": "Un ami s’est enrhumé. Écris-lui des conseils : ce qu’il devrait faire et ce qu’il ne doit pas faire. Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec les accents de ton, avec des chiffres ou sans les tons).",
    "prompts": [
      "你哪儿不舒服？ (Nǐ nǎr bù shūfu?)"
    ],
    "requirements": [
      {
        "id": "should",
        "label": "Tu conseilles avec 应该",
        "kind": "pattern",
        "patterns": [
          [
            "应",
            "该"
          ],
          [
            "yīnggāi|yinggai|ying1gai1"
          ]
        ]
      },
      {
        "id": "dont",
        "label": "Tu demandes de ne pas faire quelque chose avec 别",
        "kind": "pattern",
        "patterns": [
          [
            "别"
          ],
          [
            "bié|bie|bie2"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "你感冒了，应该多休息，多喝水。别吃辣的。你也应该去医院看病。",
    "modelReading": "Nǐ gǎnmào le, yīnggāi duō xiūxi, duō hē shuǐ. Bié chī là de. Nǐ yě yīnggāi qù yīyuàn kànbìng.",
    "checklist": [
      "J’utilise 应该 + verbe pour conseiller.",
      "J’utilise 别 + verbe pour ce qu’il ne doit pas faire."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.yaoqing",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a2-u06-l05",
    "title": "Invite quelqu’un",
    "instructions": "Invite un ami à une fête : demande-lui s’il a du temps, s’il veut venir, et dis-lui à quelle heure. Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec les accents de ton, avec des chiffres ou sans les tons).",
    "prompts": [
      "你有没有空？ (Nǐ yǒu méiyǒu kòng?)"
    ],
    "glossary": [
      {
        "term": "张丽",
        "meaning": "Zhang Li (nom propre)"
      }
    ],
    "requirements": [
      {
        "id": "anotA",
        "label": "Tu poses des questions A-不-A (有没有 / 想不想 / 来不来)",
        "kind": "pattern",
        "patterns": [
          [
            "有",
            "没",
            "有"
          ],
          [
            "yǒu|you|you3",
            "méiyǒu|meiyou|mei2you3"
          ],
          [
            "想",
            "不",
            "想"
          ],
          [
            "xiǎng|xiang|xiang3",
            "bù|bu|bu4",
            "xiǎng|xiang|xiang3"
          ],
          [
            "来",
            "不",
            "来"
          ],
          [
            "lái|lai|lai2",
            "bù|bu|bu4",
            "lái|lai|lai2"
          ]
        ]
      },
      {
        "id": "party",
        "label": "Tu nommes la fête (聚会)",
        "kind": "pattern",
        "patterns": [
          [
            "聚",
            "会"
          ],
          [
            "jùhuì|juhui|ju4hui4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "张丽，星期六你有没有空？我家有个聚会，你想不想来？晚上七点，欢迎你来！",
    "modelReading": "Zhāng Lì, xīngqīliù nǐ yǒu méiyǒu kòng? Wǒ jiā yǒu ge jùhuì, nǐ xiǎng bù xiǎng lái? Wǎnshang qī diǎn, huānyíng nǐ lái!",
    "checklist": [
      "Les questions A-不-A ne prennent pas 吗.",
      "Je dis le jour et l’heure."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.gongzuo",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a2-u07-l05",
    "title": "Ton travail ou tes études",
    "instructions": "Raconte où tu travailles ou étudies, tes horaires, comment sont tes collègues et depuis combien de temps tu étudies le chinois. Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec les accents de ton, avec des chiffres ou sans les tons).",
    "prompts": [
      "你几点上班？ (Nǐ jǐ diǎn shàngbān?)",
      "你学了几年中文？ (Nǐ xué le jǐ nián Zhōngwén?)"
    ],
    "requirements": [
      {
        "id": "schedule",
        "label": "Tu dis tes horaires (上班 / 下班)",
        "kind": "pattern",
        "patterns": [
          [
            "上",
            "班"
          ],
          [
            "shàngbān|shangban|shang4ban1"
          ],
          [
            "下",
            "班"
          ],
          [
            "xiàbān|xiaban|xia4ban1"
          ]
        ]
      },
      {
        "id": "de",
        "label": "Tu dis comment tu fais quelque chose avec 得",
        "kind": "pattern",
        "patterns": [
          [
            "得"
          ],
          [
            "de"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我在一个公司工作了两年。我九点上班，六点下班。我的同事都很好，有问题他们都帮我。我学了一年中文，说得不太好。",
    "modelReading": "Wǒ zài yí ge gōngsī gōngzuò le liǎng nián. Wǒ jiǔ diǎn shàngbān, liù diǎn xiàbān. Wǒ de tóngshì dōu hěn hǎo, yǒu wèntí tāmen dōu bāng wǒ. Wǒ xué le yì nián Zhōngwén, shuō de bú tài hǎo.",
    "checklist": [
      "Je raconte combien de temps quelque chose a duré avec verbe + 了 + durée.",
      "J’utilise 得 pour dire comment je fais quelque chose."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.tuijian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a2-u08-l05",
    "title": "Recommande un magasin",
    "instructions": "Recommande un endroit pour acheter des vêtements et compare-le avec d’autres. Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec les accents de ton, avec des chiffres ou sans les tons).",
    "prompts": [
      "你常常在哪儿买衣服？ (Nǐ chángcháng zài nǎr mǎi yīfu?)"
    ],
    "requirements": [
      {
        "id": "bi",
        "label": "Tu compares avec 比",
        "kind": "pattern",
        "patterns": [
          [
            "比"
          ],
          [
            "bǐ|bi|bi3"
          ]
        ]
      },
      {
        "id": "zui",
        "label": "Tu dis lequel est le meilleur ou le plus… (最)",
        "kind": "pattern",
        "patterns": [
          [
            "最"
          ],
          [
            "zuì|zui|zui4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我常常在网上买衣服。网上比商店便宜多了。我最喜欢一个网上的商店：那儿的裤子很合适，周末还打折！",
    "modelReading": "Wǒ chángcháng zài wǎngshang mǎi yīfu. Wǎngshang bǐ shāngdiàn piányi duō le. Wǒ zuì xǐhuan yí ge wǎngshang de shāngdiàn: nàr de kùzi hěn héshì, zhōumò hái dǎzhé!",
    "checklist": [
      "J’utilise 比 + adjectif sans 很.",
      "J’utilise 最 pour ce que je préfère."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.yiqian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a2-u10-l05",
    "title": "Avant et maintenant",
    "instructions": "Raconte comment tu étais avant (ou quand tu étais petit) et ce qui a changé. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你小的时候喜欢做什么？ (Nǐ xiǎo de shíhou xǐhuan zuò shénme?)"
    ],
    "requirements": [
      {
        "id": "before",
        "label": "Tu parles du passé (以前 / …的时候)",
        "kind": "pattern",
        "patterns": [
          [
            "以",
            "前"
          ],
          [
            "yǐqián|yiqian|yi3qian2"
          ],
          [
            "的",
            "时",
            "候"
          ],
          [
            "de",
            "shíhou|shihou|shi2hou"
          ]
        ]
      },
      {
        "id": "change",
        "label": "Tu racontes un changement (了 / 越来越)",
        "kind": "pattern",
        "patterns": [
          [
            "了"
          ],
          [
            "le"
          ],
          [
            "越",
            "来",
            "越"
          ],
          [
            "yuèláiyuè|yuelaiyue|yue4lai2yue4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我小的时候很喜欢玩游戏。以前我不喝咖啡，现在每天都喝了。我的中文越来越好。",
    "modelReading": "Wǒ xiǎo de shíhou hěn xǐhuan wán yóuxì. Yǐqián wǒ bù hē kāfēi, xiànzài měitiān dōu hē le. Wǒ de Zhōngwén yuèláiyuè hǎo.",
    "checklist": [
      "J’oppose 以前 et 现在.",
      "Je marque le changement avec 了."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.jieri",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a2-u11-l05",
    "title": "Une fête",
    "instructions": "Raconte comment on fête une fête (chinoise ou de ton pays) : ce qu’on fait d’abord, ce qu’on mange et pourquoi tu l’aimes. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你最喜欢什么节日？ (Nǐ zuì xǐhuan shénme jiérì?)",
      "为什么？ (Wèishénme?)"
    ],
    "requirements": [
      {
        "id": "why",
        "label": "Tu expliques pourquoi (因为 / 所以)",
        "kind": "pattern",
        "patterns": [
          [
            "因",
            "为"
          ],
          [
            "yīnwèi|yinwei|yin1wei4"
          ],
          [
            "所",
            "以"
          ],
          [
            "suǒyǐ|suoyi|suo3yi3"
          ]
        ]
      },
      {
        "id": "order",
        "label": "Tu mets dans l’ordre avec 先… (然后 / 再)",
        "kind": "pattern",
        "patterns": [
          [
            "先"
          ],
          [
            "xiān|xian|xian1"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我最喜欢春节。春节的时候我们放假，先回老家，然后一起吃饺子。孩子都有红包。因为家人都在一起，所以我很高兴。",
    "modelReading": "Wǒ zuì xǐhuan Chūnjié. Chūnjié de shíhou wǒmen fàngjià, xiān huí lǎojiā, ránhòu yìqǐ chī jiǎozi. Háizi dōu yǒu hóngbāo. Yīnwèi jiārén dōu zài yìqǐ, suǒyǐ wǒ hěn gāoxìng.",
    "checklist": [
      "J’utilise 先…然后 pour l’ordre.",
      "J’explique avec 因为…所以."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.yijian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-a2-u12-l05",
    "title": "Ton avis",
    "instructions": "Donne ton avis sur les achats en ligne (ou sur un autre sujet) : ce que tu en penses, un problème et ce qu’on peut faire. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你觉得在网上买东西怎么样？ (Nǐ juéde zài wǎngshang mǎi dōngxi zěnmeyàng?)"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Tu donnes ton avis avec 我觉得",
        "kind": "pattern",
        "patterns": [
          [
            "觉",
            "得"
          ],
          [
            "juéde|juede|jue2de"
          ]
        ]
      },
      {
        "id": "but",
        "label": "Tu nuances avec 但是",
        "kind": "pattern",
        "patterns": [
          [
            "但",
            "是"
          ],
          [
            "dànshì|danshi|dan4shi4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我觉得在网上买东西很方便。但是有的时候东西是坏的。如果东西坏了，就可以换。",
    "modelReading": "Wǒ juéde zài wǎngshang mǎi dōngxi hěn fāngbiàn. Dànshì yǒu de shíhou dōngxi shì huài de. Rúguǒ dōngxi huài le, jiù kěyǐ huàn.",
    "checklist": [
      "Je commence par 我觉得.",
      "J’utilise 但是 et, si je peux, 如果…就."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.lvxing",
    "kind": "free",
    "codes": [],
    "lesson": "zhf-a2-u06-final",
    "title": "Organise un voyage",
    "instructions": "Raconte un voyage que tu prévois : où tu vas, comment, combien de temps dure le trajet, où tu dors et ce que tu veux faire. Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec les accents de ton, avec des chiffres ou sans les tons).",
    "prompts": [
      "你打算去哪儿？",
      "你怎么去？"
    ],
    "requirements": [
      {
        "id": "plan",
        "label": "Astuce : raconte ton projet avec 打算",
        "kind": "pattern",
        "patterns": [
          [
            "打",
            "算"
          ],
          [
            "dǎsuan|dasuan|da3suan"
          ]
        ],
        "optional": true
      },
      {
        "id": "route",
        "label": "Astuce : dis d’où à où (从…到…)",
        "kind": "pattern",
        "patterns": [
          [
            "从"
          ],
          [
            "cóng|cong|cong2"
          ]
        ],
        "optional": true
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4,
        "optional": true
      },
      {
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation",
        "optional": true
      }
    ],
    "model": "下个星期我打算去上海旅游。我坐火车去，从北京到上海五个小时。我预订了一个宾馆。我想吃很多好吃的菜，也想去很多地方。",
    "modelReading": "Xià ge xīngqī wǒ dǎsuan qù Shànghǎi lǚyóu. Wǒ zuò huǒchē qù, cóng Běijīng dào Shànghǎi wǔ ge xiǎoshí. Wǒ yùdìng le yí ge bīnguǎn. Wǒ xiǎng chī hěn duō hǎochī de cài, yě xiǎng qù hěn duō dìfang.",
    "checklist": [
      "Je dis où et quand je pars.",
      "Je raconte comment je voyage et où je dors.",
      "Je raconte ce que je veux faire."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhf.a2.wt.wenti",
    "kind": "free",
    "codes": [],
    "lesson": "zhf-a2-u12-final",
    "title": "Un problème que tu as eu",
    "instructions": "Tu as terminé le niveau A2 : raconte un problème que tu as eu (une chose que tu as perdue, qui s’est cassée ou qu’on t’a volée), ce que tu as fait et comment ça s’est terminé. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你怎么了？",
      "你怎么办？"
    ],
    "requirements": [
      {
        "id": "problem",
        "label": "Indice : raconte ce qui s’est passé (丢了 / 坏了 / 被…了)",
        "kind": "pattern",
        "patterns": [
          [
            "丢",
            "了"
          ],
          [
            "diū|diu|diu1",
            "le"
          ],
          [
            "坏",
            "了"
          ],
          [
            "huài|huai|huai4",
            "le"
          ],
          [
            "被"
          ],
          [
            "bèi|bei|bei4"
          ]
        ],
        "optional": true
      },
      {
        "id": "solution",
        "label": "Indice : raconte la solution (办法)",
        "kind": "pattern",
        "patterns": [
          [
            "办",
            "法"
          ],
          [
            "bànfǎ|banfa|ban4fa3"
          ]
        ],
        "optional": true
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4,
        "optional": true
      },
      {
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation",
        "optional": true
      }
    ],
    "model": "上个星期我的手机被偷了！我不知道怎么办。我的朋友说：别担心，我有办法。我们去了商店，买了一个新手机。现在我有新手机了，但是我还没习惯。",
    "modelReading": "Shàng ge xīngqī wǒ de shǒujī bèi tōu le! Wǒ bù zhīdao zěnme bàn. Wǒ de péngyou shuō: bié dānxīn, wǒ yǒu bànfǎ. Wǒmen qù le shāngdiàn, mǎi le yí ge xīn shǒujī. Xiànzài wǒ yǒu xīn shǒujī le, dànshì wǒ hái méi xíguàn.",
    "checklist": [
      "Je raconte ce qui s’est passé avec 了 ou 被.",
      "Je raconte ce que j’ai fait et comment ça s’est terminé.",
      "J’utilise 但是 ou 因为 pour relier les idées."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.jingli",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-b1-u01-l05",
    "title": "Une expérience inoubliable",
    "instructions": "Raconte une expérience inoubliable (vraie ou inventée) : ce que tu as déjà fait (曾经…过 ou 从来没…过), quand c’était (了 ou 是…的) et quelle impression ça t’a laissé. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你最难忘的经历是什么？ (Nǐ zuì nánwàng de jīnglì shì shénme?)",
      "你是什么时候去的？ (Nǐ shì shénme shíhou qù de?)"
    ],
    "requirements": [
      {
        "id": "experience",
        "label": "Tu racontes une expérience avec 过 (曾经…过 ou 从来没…过)",
        "kind": "pattern",
        "patterns": [
          [
            "过"
          ],
          [
            "guo"
          ]
        ]
      },
      {
        "id": "when",
        "label": "Tu dis quand c’était (去年, 是…的, 的时候…)",
        "kind": "pattern",
        "patterns": [
          [
            "去",
            "年"
          ],
          [
            "qùnián|qunian|qu4nian2"
          ],
          [
            "是"
          ],
          [
            "shì|shi|shi4"
          ],
          [
            "的",
            "时",
            "候"
          ],
          [
            "de",
            "shíhou|shihou|shi2hou"
          ]
        ]
      },
      {
        "id": "impression",
        "label": "Tu donnes ton impression (难忘, 印象, 特别)",
        "kind": "pattern",
        "patterns": [
          [
            "难",
            "忘"
          ],
          [
            "nánwàng|nanwang|nan2wang4"
          ],
          [
            "印",
            "象"
          ],
          [
            "yìnxiàng|yinxiang|yin4xiang4"
          ],
          [
            "特",
            "别"
          ],
          [
            "tèbié|tebie|te4bie2"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我曾经去过云南。我是去年去的，跟我的朋友一起。我们在那儿第一次吃了很辣的菜。云南给我的印象特别好，那次经历非常难忘。我很想再去一次。",
    "modelReading": "Wǒ céngjīng qù guo Yúnnán. Wǒ shì qùnián qù de, gēn wǒ de péngyou yìqǐ. Wǒmen zài nàr dì yī cì chī le hěn là de cài. Yúnnán gěi wǒ de yìnxiàng tèbié hǎo, nà cì jīnglì fēicháng nánwàng. Wǒ hěn xiǎng zài qù yí cì.",
    "checklist": [
      "Je raconte l’expérience avec 过 (曾经…过 ou 从来没…过).",
      "Je dis quand c’était avec 了 ou 是…的.",
      "Je raconte l’impression que ça m’a laissée (难忘, 印象, 特别)."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.aihao",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-b1-u02-l05",
    "title": "Mon loisir",
    "instructions": "Raconte ton loisir (réel ou inventé) : ce que c’est, depuis combien de temps tu le pratiques (了…了), pourquoi il t’intéresse et comment tu le fais (着). Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你的爱好是什么？ (Nǐ de àihào shì shénme?)",
      "你学了多长时间了？ (Nǐ xué le duō cháng shíjiān le?)"
    ],
    "requirements": [
      {
        "id": "hobby",
        "label": "Tu dis ton loisir (爱好 ou 对…感兴趣)",
        "kind": "pattern",
        "patterns": [
          [
            "爱",
            "好"
          ],
          [
            "àihào|aihao|ai4hao4"
          ],
          [
            "感",
            "兴",
            "趣"
          ],
          [
            "gǎn|gan|gan3",
            "xìngqù|xingqu|xing4qu4"
          ]
        ]
      },
      {
        "id": "duration",
        "label": "Tu dis depuis combien de temps (…年了, …个月了)",
        "kind": "pattern",
        "patterns": [
          [
            "年",
            "了"
          ],
          [
            "nián|nian|nian2",
            "le"
          ],
          [
            "月",
            "了"
          ],
          [
            "yuè|yue|yue4",
            "le"
          ]
        ]
      },
      {
        "id": "zhe",
        "label": "Tu utilises 着 (听着, 笑着…)",
        "kind": "pattern",
        "patterns": [
          [
            "着"
          ],
          [
            "zhe"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我的爱好是弹钢琴。我对音乐很感兴趣。我弹钢琴弹了三年了，每天晚上都弹。弹钢琴的时候，我很放松。有的时候我的猫在旁边听着。",
    "modelReading": "Wǒ de àihào shì tán gāngqín. Wǒ duì yīnyuè hěn gǎn xìngqù. Wǒ tán gāngqín tán le sān nián le, měitiān wǎnshang dōu tán. Tán gāngqín de shíhou, wǒ hěn fàngsōng. Yǒu de shíhou wǒ de māo zài pángbiān tīng zhe.",
    "checklist": [
      "Je dis quel est mon loisir et pourquoi il m’intéresse.",
      "Je dis depuis combien de temps je le pratique avec 了…了.",
      "J’utilise 着 pour décrire comment je le fais."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.gushi",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-b1-u03-l05",
    "title": "Une anecdote",
    "instructions": "Raconte une anecdote (réelle ou inventée) dans l’ordre : où tu étais, ce qui s’est passé tout à coup, ce que tu as fait ensuite et comment ça s’est terminé. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "那天发生了什么事？ (Nà tiān fāshēng le shénme shì?)",
      "后来呢？结果怎么样？ (Hòulái ne? Jiéguǒ zěnmeyàng?)"
    ],
    "requirements": [
      {
        "id": "sequence",
        "label": "Tu mets le récit en ordre (突然, 后来, 终于, 结果)",
        "kind": "pattern",
        "patterns": [
          [
            "突",
            "然"
          ],
          [
            "tūrán|turan|tu1ran2"
          ],
          [
            "后",
            "来"
          ],
          [
            "hòulái|houlai|hou4lai2"
          ],
          [
            "终",
            "于"
          ],
          [
            "zhōngyú|zhongyu|zhong1yu2"
          ],
          [
            "结",
            "果"
          ],
          [
            "jiéguǒ|jieguo|jie2guo3"
          ]
        ]
      },
      {
        "id": "past",
        "label": "Tu racontes ce qui s’est passé avec 了",
        "kind": "pattern",
        "patterns": [
          [
            "了"
          ],
          [
            "le"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "上个星期我去上海旅游。我到上海的时候迷路了，不知道往哪儿走。突然下雨了，可是我没带雨伞。后来我问了一个服务员，她带我回了宾馆。结果我终于到了，可是我太累了。那天很糟糕，可是很难忘。",
    "modelReading": "Shàng ge xīngqī wǒ qù Shànghǎi lǚyóu. Wǒ dào Shànghǎi de shíhou mílù le, bù zhīdao wǎng nǎr zǒu. Tūrán xià yǔ le, kěshì wǒ méi dài yǔsǎn. Hòulái wǒ wèn le yí ge fúwùyuán, tā dài wǒ huí le bīnguǎn. Jiéguǒ wǒ zhōngyú dào le, kěshì wǒ tài lèi le. Nà tiān hěn zāogāo, kěshì hěn nánwàng.",
    "checklist": [
      "Je commence par la scène (那天, …的时候).",
      "Je mets le récit en ordre avec 突然, 后来, 终于 ou 结果.",
      "Je dis ce que j’ai ressenti ou comment ça s’est terminé."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.mubiao",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-b1-u04-l05",
    "title": "Tes objectifs",
    "instructions": "Raconte un de tes objectifs : ce que tu veux atteindre, dans quel but, ce que tu fais pour y arriver et ce que tu feras quand quelque chose arrivera (…以后就). Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你的目标是什么？ (Nǐ de mùbiāo shì shénme?)",
      "为了这个目标，你做什么？ (Wèile zhège mùbiāo, nǐ zuò shénme?)"
    ],
    "requirements": [
      {
        "id": "plan",
        "label": "Tu racontes tes projets (计划, 打算, 希望)",
        "kind": "pattern",
        "patterns": [
          [
            "计",
            "划"
          ],
          [
            "jìhuà|jihua|ji4hua4"
          ],
          [
            "打",
            "算"
          ],
          [
            "dǎsuan|dasuan|da3suan"
          ],
          [
            "希",
            "望"
          ],
          [
            "xīwàng|xiwang|xi1wang4"
          ]
        ]
      },
      {
        "id": "purpose",
        "label": "Tu dis dans quel but avec 为了",
        "kind": "pattern",
        "patterns": [
          [
            "为",
            "了"
          ],
          [
            "wèile|weile|wei4le"
          ]
        ]
      },
      {
        "id": "when",
        "label": "Tu dis ce que tu feras quand quelque chose arrivera (…以后 ou 一…就)",
        "kind": "pattern",
        "patterns": [
          [
            "以",
            "后"
          ],
          [
            "yǐhòu|yihou|yi3hou4"
          ],
          [
            "就"
          ],
          [
            "jiù|jiu|jiu4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我的目标是去中国工作。为了这个目标，我每天都努力学中文。我计划明年去北京留学。等我毕业以后，我就在中国找工作。我希望我能成功！",
    "modelReading": "Wǒ de mùbiāo shì qù Zhōngguó gōngzuò. Wèile zhège mùbiāo, wǒ měitiān dōu nǔlì xué Zhōngwén. Wǒ jìhuà míngnián qù Běijīng liúxué. Děng wǒ bìyè yǐhòu, wǒ jiù zài Zhōngguó zhǎo gōngzuò. Wǒ xīwàng wǒ néng chénggōng!",
    "checklist": [
      "Je dis quel est mon objectif et dans quel but (为了).",
      "Je raconte ce que je fais maintenant pour l’atteindre.",
      "J’utilise …以后就 ou 一…就 pour ce que je ferai ensuite."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.shinian",
    "kind": "free",
    "codes": [],
    "lesson": "zhf-b1-u04-final",
    "title": "Ta vie dans dix ans",
    "instructions": "Imagine ta vie dans dix ans : où tu vis, ce que tu fais, ce qui a changé et quels rêves tu as réalisés. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "十年以后，你在哪儿？",
      "你希望做什么？"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Indice : parle de l’avenir (将来, 希望, 计划)",
        "kind": "pattern",
        "patterns": [
          [
            "将",
            "来"
          ],
          [
            "jiānglái|jianglai|jiang1lai2"
          ],
          [
            "希",
            "望"
          ],
          [
            "xīwàng|xiwang|xi1wang4"
          ],
          [
            "计",
            "划"
          ],
          [
            "jìhuà|jihua|ji4hua4"
          ]
        ],
        "optional": true
      },
      {
        "id": "change",
        "label": "Indice : dis ce qui a changé (改变, 搬家, 退休)",
        "kind": "pattern",
        "patterns": [
          [
            "改",
            "变"
          ],
          [
            "gǎibiàn|gaibian|gai3bian4"
          ],
          [
            "搬",
            "家"
          ],
          [
            "bānjiā|banjia|ban1jia1"
          ],
          [
            "退",
            "休"
          ],
          [
            "tuìxiū|tuixiu|tui4xiu1"
          ]
        ],
        "optional": true
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4,
        "optional": true
      },
      {
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation",
        "optional": true
      }
    ],
    "model": "十年以后，我希望有自己的房子和一家小咖啡馆。我会说很好的中文，也会常常去中国旅游。我的家人都很健康。我爸爸妈妈退休了，我们常常一起吃饭。我希望我的梦想都能实现！",
    "modelReading": "Shí nián yǐhòu, wǒ xīwàng yǒu zìjǐ de fángzi hé yì jiā xiǎo kāfēiguǎn. Wǒ huì shuō hěn hǎo de Zhōngwén, yě huì chángcháng qù Zhōngguó lǚyóu. Wǒ de jiārén dōu hěn jiànkāng. Wǒ bàba māma tuìxiū le, wǒmen chángcháng yìqǐ chīfàn. Wǒ xīwàng wǒ de mèngxiǎng dōu néng shíxiàn!",
    "checklist": [
      "Je raconte où je suis et ce que je fais dans dix ans.",
      "Je dis ce qui a changé dans ma vie.",
      "Je termine par un souhait (我希望…)."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.qiuzhi",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-b1-u05-l05",
    "title": "Un e-mail formel pour postuler à un emploi",
    "instructions": "Écris un e-mail formel pour postuler à un emploi : salue (尊敬的…, 您好), dis à quel poste tu postules, parle de ta spécialité et de ton expérience, dis ce que tu as envoyé (把…发给您) et prends congé. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你想申请什么工作？ (Nǐ xiǎng shēnqǐng shénme gōngzuò?)",
      "你有什么经验？ (Nǐ yǒu shénme jīngyàn?)"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Tu commences par 尊敬的…",
        "kind": "pattern",
        "patterns": [
          [
            "尊",
            "敬"
          ],
          [
            "zūnjìng|zunjing|zun1jing4"
          ]
        ]
      },
      {
        "id": "apply",
        "label": "Tu dis à quoi tu postules (申请)",
        "kind": "pattern",
        "patterns": [
          [
            "申",
            "请"
          ],
          [
            "shēnqǐng|shenqing|shen1qing3"
          ]
        ]
      },
      {
        "id": "ba",
        "label": "Tu utilises 把 (把简历发给…)",
        "kind": "pattern",
        "patterns": [
          [
            "把"
          ],
          [
            "bǎ|ba|ba3"
          ]
        ]
      },
      {
        "id": "formal",
        "label": "Tu vouvoies ton lecteur avec 您",
        "kind": "pattern",
        "patterns": [
          [
            "您"
          ],
          [
            "nín|nin|nin2"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "尊敬的张经理：您好！我叫马克，我想申请你们公司的工作。我的专业是中文，有两年工作经验。我已经把简历发给您了。如果有问题，请跟我联系。谢谢您！",
    "modelReading": "Zūnjìng de Zhāng jīnglǐ: nín hǎo! Wǒ jiào Mǎkè, wǒ xiǎng shēnqǐng nǐmen gōngsī de gōngzuò. Wǒ de zhuānyè shì Zhōngwén, yǒu liǎng nián gōngzuò jīngyàn. Wǒ yǐjīng bǎ jiǎnlì fā gěi nín le. Rúguǒ yǒu wèntí, qǐng gēn wǒ liánxì. Xièxie nín!",
    "checklist": [
      "Je commence par 尊敬的… et 您好.",
      "Je dis à quoi je postule et je parle de ma spécialité et de mon expérience.",
      "J’utilise 把 et je vouvoie avec 您 ; je termine par 谢谢您."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.lvxing-jianyi",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-b1-u06-l05",
    "title": "Conseils pour un visiteur",
    "instructions": "Donne des conseils à quelqu’un qui va visiter ta ville ou un endroit en Chine : quoi voir, comment se déplacer, quels problèmes il peut avoir (买不到, 来不及…) et quelles coutumes respecter. Tu peux écrire en caractères chinois ou en pinyin séparé par mots (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你有什么建议？ (Nǐ yǒu shénme jiànyì?)",
      "你最好做什么？ (Nǐ zuìhǎo zuò shénme?)"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "Tu donnes des conseils (建议 ou 最好)",
        "kind": "pattern",
        "patterns": [
          [
            "建",
            "议"
          ],
          [
            "jiànyì|jianyi|jian4yi4"
          ],
          [
            "最",
            "好"
          ],
          [
            "zuìhǎo|zuihao|zui4hao3"
          ]
        ]
      },
      {
        "id": "potential",
        "label": "Tu utilises un complément de potentiel (买不到, 听不懂, 来不及…)",
        "kind": "pattern",
        "patterns": [
          [
            "不",
            "到"
          ],
          [
            "bu",
            "dào|dao|dao4"
          ],
          [
            "不",
            "懂"
          ],
          [
            "bu",
            "dǒng|dong|dong3"
          ],
          [
            "得",
            "懂"
          ],
          [
            "de",
            "dǒng|dong|dong3"
          ],
          [
            "来",
            "不",
            "及"
          ],
          [
            "láibují|laibuji|lai2buji2"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "如果你来桂林，我建议你请一个当地的导游。夏天人很多，你最好早一点儿买门票，晚了就买不到了。别忘了带雨伞，桂林常常下雨。吃饭的时候，别把筷子放在米饭里，不礼貌。",
    "modelReading": "Rúguǒ nǐ lái Guìlín, wǒ jiànyì nǐ qǐng yí ge dāngdì de dǎoyóu. Xiàtiān rén hěn duō, nǐ zuìhǎo zǎo yìdiǎnr mǎi ménpiào, wǎn le jiù mǎi bu dào le. Bié wàng le dài yǔsǎn, Guìlín chángcháng xià yǔ. Chīfàn de shíhou, bié bǎ kuàizi fàng zài mǐfàn li, bù lǐmào.",
    "checklist": [
      "Je donne des conseils avec 我建议你 ou 你最好.",
      "Je préviens d’un problème avec 买不到, 听不懂 ou 来不及.",
      "Je raconte une coutume à respecter."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.jiankang",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-b1-u07-l05",
    "title": "Des conseils pour un ami stressé",
    "instructions": "Écris à un ami très stressé qui dort mal : donne-lui des conseils santé et pose des conditions (只要…就, 只有…才, 要是…就). Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你的朋友最近压力很大。你有什么建议？ (Nǐ de péngyou zuìjìn yālì hěn dà. Nǐ yǒu shénme jiànyì?)"
    ],
    "requirements": [
      {
        "id": "condition",
        "label": "Tu poses une condition (只要…就, 只有…才, 要是…就)",
        "kind": "pattern",
        "patterns": [
          [
            "只",
            "要"
          ],
          [
            "zhǐyào|zhiyao|zhi3yao4"
          ],
          [
            "只",
            "有"
          ],
          [
            "zhǐyǒu|zhiyou|zhi3you3"
          ],
          [
            "要",
            "是"
          ],
          [
            "yàoshi|yaoshi|yao4shi"
          ]
        ]
      },
      {
        "id": "advice",
        "label": "Tu donnes un conseil (最好, 应该, 千万别)",
        "kind": "pattern",
        "patterns": [
          [
            "最",
            "好"
          ],
          [
            "zuìhǎo|zuihao|zui4hao3"
          ],
          [
            "应",
            "该"
          ],
          [
            "yīnggāi|yinggai|ying1gai1"
          ],
          [
            "千",
            "万"
          ],
          [
            "qiānwàn|qianwan|qian1wan4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "刘洋，我知道你最近压力很大。你千万别熬夜，最好每天按时睡觉。只要每天散步半个小时，心情就会好一点儿。你也应该多吃蔬菜和水果。要是你想跟我说说，就给我打电话吧！",
    "modelReading": "Liú Yáng, wǒ zhīdao nǐ zuìjìn yālì hěn dà. Nǐ qiānwàn bié áoyè, zuìhǎo měitiān ànshí shuìjiào. Zhǐyào měitiān sànbù bàn ge xiǎoshí, xīnqíng jiù huì hǎo yìdiǎnr. Nǐ yě yīnggāi duō chī shūcài hé shuǐguǒ. Yàoshi nǐ xiǎng gēn wǒ shuōshuo, jiù gěi wǒ dǎ diànhuà ba!",
    "checklist": [
      "Je dis à mon ami que je comprends son problème.",
      "Je pose une condition avec 只要…就, 只有…才 ou 要是…就.",
      "Je donne des conseils avec 最好, 应该 ou 千万别."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.ruanjian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-b1-u08-l05",
    "title": "Recommande une appli",
    "instructions": "Recommande une appli que tu utilises : à quoi elle sert, comment on l’utilise, ce que tu as appris ou réussi grâce à elle (学会, 找到…) et quel problème elle a. Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你常常用什么软件？ (Nǐ chángcháng yòng shénme ruǎnjiàn?)",
      "你学会了什么？ (Nǐ xuéhuì le shénme?)"
    ],
    "requirements": [
      {
        "id": "app",
        "label": "Tu parles de l’appli (软件)",
        "kind": "pattern",
        "patterns": [
          [
            "软",
            "件"
          ],
          [
            "ruǎnjiàn|ruanjian|ruan3jian4"
          ]
        ]
      },
      {
        "id": "result",
        "label": "Tu utilises un complément de résultat (学会, 找到, 打开, 修好…)",
        "kind": "pattern",
        "patterns": [
          [
            "学",
            "会"
          ],
          [
            "xuéhuì|xuehui|xue2hui4"
          ],
          [
            "找",
            "到"
          ],
          [
            "zhǎodào|zhaodao|zhao3dao4"
          ],
          [
            "打",
            "开"
          ],
          [
            "dǎkāi|dakai|da3kai1"
          ],
          [
            "修",
            "好"
          ],
          [
            "xiū|xiu|xiu1",
            "hǎo|hao|hao3"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我觉得这个软件很好。我用这个软件学中文学了一年了。打开软件，每天学十分钟就可以。我学会了很多新的字，也可以跟中国朋友聊天。要是你也想学中文，我把链接发给你！",
    "modelReading": "Wǒ juéde zhège ruǎnjiàn hěn hǎo. Wǒ yòng zhège ruǎnjiàn xué Zhōngwén xué le yì nián le. Dǎkāi ruǎnjiàn, měitiān xué shí fēnzhōng jiù kěyǐ. Wǒ xuéhuì le hěn duō xīn de zì, yě kěyǐ gēn Zhōngguó péngyou liáotiān. Yàoshi nǐ yě xiǎng xué Zhōngwén, wǒ bǎ liànjiē fā gěi nǐ!",
    "checklist": [
      "Je dis quelle appli c’est et à quoi elle me sert.",
      "J’utilise un complément de résultat (学会, 找到, 打开).",
      "Je termine par une recommandation."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.keji-shenghuo",
    "kind": "free",
    "codes": [],
    "lesson": "zhf-b1-u08-final",
    "title": "La technologie dans ta vie",
    "instructions": "Raconte comment tu utilises la technologie pendant une journée normale (portable, ordinateur, WeChat, réseaux sociaux) et ce que tu en penses : elle t’aide ou tu l’utilises trop ? Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你每天怎么用手机？",
      "你觉得怎么样？"
    ],
    "requirements": [
      {
        "id": "tech",
        "label": "Astuce : utilise des mots de la technologie (手机, 微信, 软件, 网络)",
        "kind": "pattern",
        "patterns": [
          [
            "手",
            "机"
          ],
          [
            "shǒujī|shouji|shou3ji1"
          ],
          [
            "微",
            "信"
          ],
          [
            "wēixìn|weixin|wei1xin4"
          ],
          [
            "软",
            "件"
          ],
          [
            "ruǎnjiàn|ruanjian|ruan3jian4"
          ],
          [
            "网",
            "络"
          ],
          [
            "wǎngluò|wangluo|wang3luo4"
          ]
        ],
        "optional": true
      },
      {
        "id": "opinion",
        "label": "Astuce : donne ton avis (我觉得, 但是)",
        "kind": "pattern",
        "patterns": [
          [
            "觉",
            "得"
          ],
          [
            "juéde|juede|jue2de"
          ],
          [
            "但",
            "是"
          ],
          [
            "dànshì|danshi|dan4shi4"
          ]
        ],
        "optional": true
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 4 phrases",
        "kind": "min_sentences",
        "min": 4,
        "optional": true
      },
      {
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation",
        "optional": true
      }
    ],
    "model": "我每天都用手机。早上我用微信跟家人聊天。上班的时候，我用电脑写报告，把文件发给同事。晚上我常常看社交媒体，有的时候看两个小时。我觉得手机很方便，但是用得太多，眼睛会很累。",
    "modelReading": "Wǒ měitiān dōu yòng shǒujī. Zǎoshang wǒ yòng Wēixìn gēn jiārén liáotiān. Shàngbān de shíhou, wǒ yòng diànnǎo xiě bàogào, bǎ wénjiàn fā gěi tóngshì. Wǎnshang wǒ chángcháng kàn shèjiāo méitǐ, yǒu de shíhou kàn liǎng ge xiǎoshí. Wǒ juéde shǒujī hěn fāngbiàn, dànshì yòng de tài duō, yǎnjing huì hěn lèi.",
    "checklist": [
      "Je raconte comment j’utilise la technologie pendant la journée.",
      "Je donne mon avis avec 我觉得.",
      "Je cite un avantage et un problème."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.huanjing",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-b1-u09-l05",
    "title": "Ta ville et l’environnement",
    "instructions": "Raconte comment est l’environnement dans ta ville ou ton quartier : quels problèmes il y a (被污染了…), ce que tu fais avec tes voisins, et ce que tu en penses (虽然…但是, 不但…而且). Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你的城市环境怎么样？ (Nǐ de chéngshì huánjìng zěnmeyàng?)",
      "你做什么保护环境？ (Nǐ zuò shénme bǎohù huánjìng?)"
    ],
    "requirements": [
      {
        "id": "bei",
        "label": "Tu utilises 被",
        "kind": "pattern",
        "patterns": [
          [
            "被"
          ],
          [
            "bèi|bei|bei4"
          ]
        ]
      },
      {
        "id": "connector",
        "label": "Tu relies des idées avec 虽然…但是 ou 不但…而且",
        "kind": "pattern",
        "patterns": [
          [
            "虽",
            "然"
          ],
          [
            "suīrán|suiran|sui1ran2"
          ],
          [
            "不",
            "但"
          ],
          [
            "búdàn|budan|bu2dan4"
          ],
          [
            "而",
            "且"
          ],
          [
            "érqiě|erqie|er2qie3"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我们的城市越来越大，人也越来越多。有的时候有雾霾，空气被污染了。虽然很多人觉得分垃圾很累，但是我们每天都回收塑料。我每天骑自行车上班，不但对身体好，而且不污染空气。我希望大家都能保护环境。",
    "modelReading": "Wǒmen de chéngshì yuèláiyuè dà, rén yě yuèláiyuè duō. Yǒu de shíhou yǒu wùmái, kōngqì bèi wūrǎn le. Suīrán hěn duō rén juéde fēn lājī hěn lèi, dànshì wǒmen měitiān dōu huíshōu sùliào. Wǒ měitiān qí zìxíngchē shàngbān, búdàn duì shēntǐ hǎo, érqiě bù wūrǎn kōngqì. Wǒ xīwàng dàjiā dōu néng bǎohù huánjìng.",
    "checklist": [
      "Je raconte un problème d’environnement avec 被.",
      "Je nuance avec 虽然…但是 ou j’ajoute avec 不但…而且.",
      "Je dis ce que je fais pour protéger l’environnement."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.xinwen",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-b1-u10-l05",
    "title": "Ce qu’on t’a raconté",
    "instructions": "Raconte une nouvelle que tu as entendue ou lue, et ce que d’autres personnes t’ont dit, demandé ou exigé (听说, 告诉, 问, 让). Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你听说了什么新闻？ (Nǐ tīngshuō le shénme xīnwén?)",
      "别人告诉你什么？ (Biérén gàosu nǐ shénme?)"
    ],
    "requirements": [
      {
        "id": "report",
        "label": "Tu racontes ce que tu as entendu ou ce qu’on t’a dit (听说, 告诉, 据说)",
        "kind": "pattern",
        "patterns": [
          [
            "听",
            "说"
          ],
          [
            "tīngshuō|tingshuo|ting1shuo1"
          ],
          [
            "告",
            "诉"
          ],
          [
            "gàosu|gaosu|gao4su"
          ],
          [
            "据",
            "说"
          ],
          [
            "jùshuō|jushuo|ju4shuo1"
          ]
        ]
      },
      {
        "id": "ask",
        "label": "Tu racontes ce qu’on t’a demandé (问 ou 让)",
        "kind": "pattern",
        "patterns": [
          [
            "问"
          ],
          [
            "wèn|wen|wen4"
          ],
          [
            "让"
          ],
          [
            "ràng|rang|rang4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "昨天我看了新闻。听说明天有台风，政府通知大家别出去。我的经理也告诉我们明天不用上班。我妈妈给我打电话，问我有没有吃的东西。她让我今天去超市买水和面条。",
    "modelReading": "Zuótiān wǒ kàn le xīnwén. Tīngshuō míngtiān yǒu táifēng, zhèngfǔ tōngzhī dàjiā bié chūqù. Wǒ de jīnglǐ yě gàosu wǒmen míngtiān bú yòng shàngbān. Wǒ māma gěi wǒ dǎ diànhuà, wèn wǒ yǒu méiyǒu chī de dōngxi. Tā ràng wǒ jīntiān qù chāoshì mǎi shuǐ hé miàntiáo.",
    "checklist": [
      "Je raconte la nouvelle avec 听说 ou 据说.",
      "Je rapporte ce qu’on m’a dit avec 告诉.",
      "Je raconte une question (问我…) ou une demande (让我…)."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.guandian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-b1-u11-l05",
    "title": "Ton avis",
    "instructions": "Ville ou campagne ? (ou choisis un autre thème : travailler à la maison ou au bureau). Donne ton avis, compare les deux options avec leurs avantages et leurs inconvénients, et montre du respect pour l’avis contraire. Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你认为住在城市好还是住在农村好？ (Nǐ rènwéi zhù zài chéngshì hǎo háishi zhù zài nóngcūn hǎo?)"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Tu donnes ton avis (我认为 ou 对我来说)",
        "kind": "pattern",
        "patterns": [
          [
            "认",
            "为"
          ],
          [
            "rènwéi|renwei|ren4wei2"
          ],
          [
            "来",
            "说"
          ],
          [
            "láishuō|laishuo|lai2shuo1"
          ]
        ]
      },
      {
        "id": "compare",
        "label": "Tu compares (比, 没有…那么 ou 不如)",
        "kind": "pattern",
        "patterns": [
          [
            "比"
          ],
          [
            "bǐ|bi|bi3"
          ],
          [
            "那",
            "么"
          ],
          [
            "nàme|name|na4me"
          ],
          [
            "不",
            "如"
          ],
          [
            "bùrú|buru|bu4ru2"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我认为在农村住比在城市住好。农村没有城市那么热闹，可是安静多了，空气也好得多。城市的工作机会比农村多，这是城市的优点。可是对我来说，安静比热闹好。我理解喜欢城市的人，也尊重他们的观点。",
    "modelReading": "Wǒ rènwéi zài nóngcūn zhù bǐ zài chéngshì zhù hǎo. Nóngcūn méiyǒu chéngshì nàme rènao, kěshì ānjìng duō le, kōngqì yě hǎo de duō. Chéngshì de gōngzuò jīhuì bǐ nóngcūn duō, zhè shì chéngshì de yōudiǎn. Kěshì duì wǒ lái shuō, ānjìng bǐ rènao hǎo. Wǒ lǐjiě xǐhuan chéngshì de rén, yě zūnzhòng tāmen de guāndiǎn.",
    "checklist": [
      "Je donne mon avis avec 我认为 ou 对我来说.",
      "Je compare avec 比, 没有…那么 ou 不如.",
      "Je termine en montrant du respect (理解, 尊重)."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.tousu",
    "kind": "guided",
    "codes": [],
    "lesson": "zhf-b1-u12-l05",
    "title": "Une réclamation officielle",
    "instructions": "Écris une réclamation officielle à une boutique ou à un hôtel : salue (尊敬的…), explique le problème et sa cause (由于…因此), dis ce que tu as fait et demande une solution (希望您尽快…, 否则…). Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你买的东西有什么问题？ (Nǐ mǎi de dōngxi yǒu shénme wèntí?)",
      "你希望他们怎么解决？ (Nǐ xīwàng tāmen zěnme jiějué?)"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Tu commences par 尊敬的…",
        "kind": "pattern",
        "patterns": [
          [
            "尊",
            "敬"
          ],
          [
            "zūnjìng|zunjing|zun1jing4"
          ]
        ]
      },
      {
        "id": "cause",
        "label": "Tu expliques la cause (由于…因此 ou 因为…所以)",
        "kind": "pattern",
        "patterns": [
          [
            "由",
            "于"
          ],
          [
            "yóuyú|youyu|you2yu2"
          ],
          [
            "因",
            "此"
          ],
          [
            "yīncǐ|yinci|yin1ci3"
          ],
          [
            "因",
            "为"
          ],
          [
            "yīnwèi|yinwei|yin1wei4"
          ]
        ]
      },
      {
        "id": "request",
        "label": "Tu demandes une solution (希望, 麻烦您, 尽快)",
        "kind": "pattern",
        "patterns": [
          [
            "希",
            "望"
          ],
          [
            "xīwàng|xiwang|xi1wang4"
          ],
          [
            "麻",
            "烦"
          ],
          [
            "máfan|mafan|ma2fan"
          ],
          [
            "尽",
            "快"
          ],
          [
            "jǐnkuài|jinkuai|jin3kuai4"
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
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation"
      }
    ],
    "model": "尊敬的经理：您好！我上个星期在网上买了一个洗衣机。由于洗衣机的质量有问题，因此用了三天就坏了。我给客服打电话了，可是问题还没有解决。我对你们很不满意。希望您尽快给我退款，否则我会投诉。谢谢！",
    "modelReading": "Zūnjìng de jīnglǐ: nín hǎo! Wǒ shàng ge xīngqī zài wǎngshang mǎi le yí ge xǐyījī. Yóuyú xǐyījī de zhìliàng yǒu wèntí, yīncǐ yòng le sān tiān jiù huài le. Wǒ gěi kèfú dǎ diànhuà le, kěshì wèntí hái méiyǒu jiějué. Wǒ duì nǐmen hěn bù mǎnyì. Xīwàng nín jǐnkuài gěi wǒ tuìkuǎn, fǒuzé wǒ huì tóusù. Xièxie!",
    "checklist": [
      "Je commence par 尊敬的… et 您好.",
      "J’explique le problème avec 由于…因此.",
      "Je demande une solution avec 希望您尽快… et, si besoin, 否则."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhf.b1.wt.jiejue",
    "kind": "free",
    "codes": [],
    "lesson": "zhf-b1-u12-final",
    "title": "Un problème que tu as résolu",
    "instructions": "Tu as terminé le B1 : raconte un problème que tu as eu (un produit, un service, un voisin…), ce que tu as fait et comment ça s’est réglé. Tu peux écrire en caractères chinois ou en pinyin, mot par mot (avec accents, avec chiffres ou sans tons).",
    "prompts": [
      "你有过什么问题？",
      "后来怎么解决的？"
    ],
    "requirements": [
      {
        "id": "problem",
        "label": "Astuce : raconte le problème (坏了, 损坏, 质量, 噪音)",
        "kind": "pattern",
        "patterns": [
          [
            "坏",
            "了"
          ],
          [
            "huài|huai|huai4",
            "le"
          ],
          [
            "损",
            "坏"
          ],
          [
            "sǔnhuài|sunhuai|sun3huai4"
          ],
          [
            "质",
            "量"
          ],
          [
            "zhìliàng|zhiliang|zhi4liang4"
          ],
          [
            "噪",
            "音"
          ],
          [
            "zàoyīn|zaoyin|zao4yin1"
          ]
        ],
        "optional": true
      },
      {
        "id": "solution",
        "label": "Astuce : raconte comment ça s’est réglé (解决, 退货, 维修)",
        "kind": "pattern",
        "patterns": [
          [
            "解",
            "决"
          ],
          [
            "jiějué|jiejue|jie3jue2"
          ],
          [
            "退",
            "货"
          ],
          [
            "tuìhuò|tuihuo|tui4huo4"
          ],
          [
            "维",
            "修"
          ],
          [
            "wéixiū|weixiu|wei2xiu1"
          ]
        ],
        "optional": true
      },
      {
        "id": "sentences",
        "label": "Tu écris au moins 5 phrases",
        "kind": "min_sentences",
        "min": 5,
        "optional": true
      },
      {
        "id": "punctuation",
        "label": "Tu termines par 。, ！ ou ？ (ou par un point)",
        "kind": "end_punctuation",
        "optional": true
      }
    ],
    "model": "去年我买了一个新手机。用了一个月，屏幕就坏了。我给客服打电话，他们说手机还在保修，可以维修。可是我等了两个星期，手机还没修好。我很不满意，就投诉了。后来他们给我换了一个新手机。问题终于解决了！",
    "modelReading": "Qùnián wǒ mǎi le yí ge xīn shǒujī. Yòng le yí ge yuè, píngmù jiù huài le. Wǒ gěi kèfú dǎ diànhuà, tāmen shuō shǒujī hái zài bǎoxiū, kěyǐ wéixiū. Kěshì wǒ děng le liǎng ge xīngqī, shǒujī hái méi xiū hǎo. Wǒ hěn bù mǎnyì, jiù tóusù le. Hòulái tāmen gěi wǒ huàn le yí ge xīn shǒujī. Wèntí zhōngyú jiějué le!",
    "checklist": [
      "Je raconte le problème que j’ai eu.",
      "Je raconte ce que j’ai fait (j’ai appelé, je me suis plaint, j’ai renvoyé l’article…).",
      "Je raconte comment ça s’est terminé, avec 后来, 终于 ou 结果."
    ]
  }
];
