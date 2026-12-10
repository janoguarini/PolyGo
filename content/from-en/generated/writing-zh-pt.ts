// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const ZH_FROM_PT_WRITING_TASKS: readonly WritingTaskDef[] = [
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhp.a1.wt.jieshao",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a1-u02-l05",
    "title": "Apresente-se",
    "instructions": "Apresente-se em chinês (com dados reais ou inventados): cumprimente, diga como você se chama, de onde é e o que você é. Você pode escrever em caracteres ou em pinyin separado por palavras (com marcas, com números ou sem tons).",
    "prompts": [
      "你叫什么名字？ (Nǐ jiào shénme míngzi?)",
      "你是哪国人？ (Nǐ shì nǎ guó rén?)"
    ],
    "glossary": [
      {
        "term": "安娜",
        "meaning": "Anna (nome)"
      }
    ],
    "requirements": [
      {
        "id": "name",
        "label": "Você diz como se chama (我叫…)",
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
        "label": "Você diz o que é ou de onde é (我是…)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "你好！我叫安娜。我是阿根廷人。我是学生。",
    "modelReading": "Nǐ hǎo! Wǒ jiào Ānnà. Wǒ shì Āgēntíng rén. Wǒ shì xuésheng.",
    "checklist": [
      "Cumprimento com 你好.",
      "Digo meu nome com 我叫 e de onde sou com 我是…人."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhp.a1.wt.jiating",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a1-u04-l05",
    "title": "Sua família",
    "instructions": "Conte como é a sua família: quantos vocês são, que irmãos você tem e quais não tem. Você pode escrever em caracteres ou em pinyin separado por palavras (com marcas, com números ou sem tons).",
    "prompts": [
      "你有哥哥吗？ (Nǐ yǒu gēge ma?)",
      "你爸爸是老师吗？ (Nǐ bàba shì lǎoshī ma?)"
    ],
    "requirements": [
      {
        "id": "have",
        "label": "Você diz o que tem com 有 + número + 个",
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
        "label": "Você diz algo que não tem (没有)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我家有四个人。我有一个哥哥，没有姐姐。我爸爸是老师。",
    "modelReading": "Wǒ jiā yǒu sì ge rén. Wǒ yǒu yí ge gēge, méiyǒu jiějie. Wǒ bàba shì lǎoshī.",
    "checklist": [
      "Uso 个 depois do número.",
      "Nego 有 com 没有 (nunca 不有)."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhp.a1.wt.fangjian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a1-u06-l05",
    "title": "Seu quarto",
    "instructions": "Descreva o seu quarto: o que tem nele e onde as coisas estão. Você pode escrever em caracteres ou em pinyin separado por palavras (com marcas, com números ou sem tons).",
    "prompts": [
      "房间里有什么？ (Fángjiān li yǒu shénme?)"
    ],
    "requirements": [
      {
        "id": "there",
        "label": "Você diz o que tem (…里有 / …上有)",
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
        "label": "Você diz onde está uma coisa com 在",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "这是我的房间。房间里有床，也有桌子。桌子上有电脑。我的猫在床下。",
    "modelReading": "Zhè shì wǒ de fángjiān. Fángjiān li yǒu chuáng, yě yǒu zhuōzi. Zhuōzi shang yǒu diànnǎo. Wǒ de māo zài chuáng xià.",
    "checklist": [
      "Uso 里, 上 ou 下 depois do lugar.",
      "Uso 有 para “tem / há” e 在 para “está”."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhp.a1.wt.meitian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a1-u08-l05",
    "title": "Seu dia",
    "instructions": "Conte o que você faz todos os dias, de manhã, à tarde e à noite. Você pode escrever em caracteres ou em pinyin separado por palavras (com marcas, com números ou sem tons).",
    "prompts": [
      "你早上吃早饭吗？ (Nǐ zǎoshang chī zǎofàn ma?)",
      "晚上你看电视吗？ (Wǎnshang nǐ kàn diànshì ma?)"
    ],
    "requirements": [
      {
        "id": "morning",
        "label": "Você diz o que faz de manhã (早上)",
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
        "label": "Você ordena com 然后",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我每天早上起床，然后吃早饭。下午我工作。晚上我在家看电视，然后睡觉。",
    "modelReading": "Wǒ měitiān zǎoshang qǐchuáng, ránhòu chī zǎofàn. Xiàwǔ wǒ gōngzuò. Wǎnshang wǒ zài jiā kàn diànshì, ránhòu shuìjiào.",
    "checklist": [
      "O momento do dia vem antes do verbo.",
      "Uso 然后 para dizer o que faço depois."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhp.a1.wt.xihuan",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a1-u11-l05",
    "title": "Do que você gosta",
    "instructions": "Conte o que você gosta de fazer e o que sabe fazer (e o que não sabe). Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "你喜欢什么？ (Nǐ xǐhuan shénme?)",
      "你会游泳吗？ (Nǐ huì yóuyǒng ma?)"
    ],
    "requirements": [
      {
        "id": "like",
        "label": "Você diz do que gosta (喜欢)",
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
        "label": "Você diz o que sabe fazer (会)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我喜欢听音乐，也喜欢看电影。我会游泳。我不会唱歌。周末我常常踢足球。",
    "modelReading": "Wǒ xǐhuan tīng yīnyuè, yě xǐhuan kàn diànyǐng. Wǒ huì yóuyǒng. Wǒ bú huì chànggē. Zhōumò wǒ chángcháng tī zúqiú.",
    "checklist": [
      "Uso 喜欢 + verbo ou coisa.",
      "Uso 会 / 不会 para o que sei fazer."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhp.a1.wt.gongzuo",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a1-u13-l05",
    "title": "Trabalho e idiomas",
    "instructions": "Conte o que você (ou alguém da sua família) faz, onde, e que idiomas fala. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "你做什么工作？ (Nǐ zuò shénme gōngzuò?)",
      "你会说英语吗？ (Nǐ huì shuō Yīngyǔ ma?)"
    ],
    "glossary": [
      {
        "term": "安娜",
        "meaning": "Anna (nome)"
      }
    ],
    "requirements": [
      {
        "id": "job",
        "label": "Você diz com o que alguém trabalha ou o que estuda (是…)",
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
        "label": "Você diz onde com 在 + lugar + 工作 / 学习",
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
        "label": "Você diz que idiomas fala (会说)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我叫安娜。我是学生，在北京学习中文。我爸爸是医生，在医院工作。我会说西班牙语，也会说一点儿英语。",
    "modelReading": "Wǒ jiào Ānnà. Wǒ shì xuésheng, zài Běijīng xuéxí Zhōngwén. Wǒ bàba shì yīshēng, zài yīyuàn gōngzuò. Wǒ huì shuō Xībānyáyǔ, yě huì shuō yìdiǎnr Yīngyǔ.",
    "checklist": [
      "O lugar vai com 在 antes do verbo.",
      "Uso 会说 + idioma."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhp.a1.wt.miaoshu",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a1-u14-l05",
    "title": "Descreva alguém",
    "instructions": "Descreva uma pessoa que você conhece e compare com você. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "他高吗？ (Tā gāo ma?)",
      "她头发长吗？ (Tā tóufa cháng ma?)"
    ],
    "requirements": [
      {
        "id": "looks",
        "label": "Você descreve o cabelo ou os olhos",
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
        "label": "Você compara com 比",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我姐姐很高，头发很长。她的眼睛很大。她比我高，可是我比她大。",
    "modelReading": "Wǒ jiějie hěn gāo, tóufa hěn cháng. Tā de yǎnjing hěn dà. Tā bǐ wǒ gāo, kěshì wǒ bǐ tā dà.",
    "checklist": [
      "Com 比 não uso 很.",
      "Descrevo com 很 + adjetivo."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 400,
    "id": "zhp.a1.wt.yaoqing",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a1-u16-l05",
    "title": "Uma mensagem para sair",
    "instructions": "Escreva uma mensagem para um amigo propondo um plano: que dia, aonde vocês vão e onde podem comer. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "我们一起去公园吧！ (Wǒmen yìqǐ qù gōngyuán ba!)"
    ],
    "requirements": [
      {
        "id": "together",
        "label": "Você propõe fazer algo juntos (一起)",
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
        "label": "Você fecha a proposta com 吧",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "王明，明天是星期六。我们一起去公园吧！中午我们可以在饭馆吃饭。你可以来吗？",
    "modelReading": "Wáng Míng, míngtiān shì xīngqīliù. Wǒmen yìqǐ qù gōngyuán ba! Zhōngwǔ wǒmen kěyǐ zài fànguǎn chīfàn. Nǐ kěyǐ lái ma?",
    "checklist": [
      "Faço a proposta com 一起…吧.",
      "Pergunto se ele pode vir com 可以…吗？"
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a1.wt.ziyou",
    "kind": "free",
    "codes": [],
    "lesson": "zhp-a1-u16-final",
    "title": "Escreva sobre você",
    "instructions": "Você terminou o A1: escreva um texto sobre você com tudo o que aprendeu (quem você é, sua família, do que você gosta e o que fez ontem). Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "你是哪国人？",
      "你喜欢做什么？",
      "你昨天做什么了？"
    ],
    "glossary": [
      {
        "term": "安娜",
        "meaning": "Anna (nome)"
      }
    ],
    "requirements": [
      {
        "id": "name",
        "label": "Dica: diga como você se chama (我叫…)",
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
        "label": "Dica: conte do que você gosta (喜欢)",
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
        "label": "Dica: conte algo que você fez (…了)",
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
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5,
        "optional": true
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation",
        "optional": true
      }
    ],
    "model": "你好！我叫安娜，是阿根廷人。我是学生，在北京学习中文。我家有四个人。我喜欢听音乐，也喜欢游泳。昨天我去了公园。",
    "modelReading": "Nǐ hǎo! Wǒ jiào Ānnà, shì Āgēntíng rén. Wǒ shì xuésheng, zài Běijīng xuéxí Zhōngwén. Wǒ jiā yǒu sì ge rén. Wǒ xǐhuan tīng yīnyuè, yě xǐhuan yóuyǒng. Zuótiān wǒ qù le gōngyuán.",
    "checklist": [
      "Eu me apresento e digo de onde sou.",
      "Conto algo sobre a minha família e do que eu gosto.",
      "Conto algo que fiz com 了."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.zhoumo",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a2-u01-l05",
    "title": "O seu fim de semana",
    "instructions": "Conte o que você fez no fim de semana e o que ainda não fez. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "周末你做什么了？ (Zhōumò nǐ zuò shénme le?)"
    ],
    "requirements": [
      {
        "id": "le",
        "label": "Você conta o que fez com 了",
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
        "label": "Você diz o que já fez ou o que ainda não fez (已经 / 还没)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "周末我很忙。星期六我打扫了房间，也洗了衣服。星期天我跟朋友去爬山了，很好玩！我还没写作业呢。",
    "modelReading": "Zhōumò wǒ hěn máng. Xīngqīliù wǒ dǎsǎo le fángjiān, yě xǐ le yīfu. Xīngqītiān wǒ gēn péngyou qù páshān le, hěn hǎowán! Wǒ hái méi xiě zuòyè ne.",
    "checklist": [
      "Uso 了 para o que terminei.",
      "Com 还没 não uso 了."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.lvyou",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a2-u02-l05",
    "title": "Uma viagem",
    "instructions": "Conte uma viagem (real ou inventada): aonde você foi, quantas vezes, como viajou e o que ainda falta conhecer. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "你去过中国吗？ (Nǐ qù guo Zhōngguó ma?)",
      "你是怎么去的？ (Nǐ shì zěnme qù de?)"
    ],
    "requirements": [
      {
        "id": "guo",
        "label": "Você conta uma experiência com 过",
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
        "label": "Você diz como viajou com 是坐…的",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我去过中国两次。去年我是坐飞机去的。我去了北京和上海，从北京到上海坐火车五个小时。我还没去过长城。",
    "modelReading": "Wǒ qù guo Zhōngguó liǎng cì. Qùnián wǒ shì zuò fēijī qù de. Wǒ qù le Běijīng hé Shànghǎi, cóng Běijīng dào Shànghǎi zuò huǒchē wǔ ge xiǎoshí. Wǒ hái méi qù guo Chángchéng.",
    "checklist": [
      "Uso 过 para experiências e 次 para as vezes.",
      "Uso 是…的 para dizer como viajei."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.yuding",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a2-u03-l05",
    "title": "Uma mensagem para reservar",
    "instructions": "Escreva para o hotel para reservar um quarto: quantas pessoas são, que dias e quanto custa. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "请问，一个房间多少钱？ (Qǐngwèn, yí ge fángjiān duōshao qián?)"
    ],
    "requirements": [
      {
        "id": "book",
        "label": "Você diz que quer reservar (预订)",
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
        "label": "Você pergunta com educação (请问 / 请)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "你好！我想预订一个房间。我们是两个人，星期五到。请问，一个房间多少钱？",
    "modelReading": "Nǐ hǎo! Wǒ xiǎng yùdìng yí ge fángjiān. Wǒmen shì liǎng ge rén, xīngqīwǔ dào. Qǐngwèn, yí ge fángjiān duōshao qián?",
    "checklist": [
      "Cumprimento e digo o que quero.",
      "Pergunto o preço com 请问."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.zhengzai",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a2-u04-l05",
    "title": "O que eles estão fazendo?",
    "instructions": "Conte para um amigo o que cada pessoa da sua casa está fazendo agora. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "你在做什么呢？ (Nǐ zài zuò shénme ne?)"
    ],
    "requirements": [
      {
        "id": "progressive",
        "label": "Você conta o que alguém está fazendo (正在 / 在 + verbo)",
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
        "label": "Você pergunta o que ele está fazendo (…呢？)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我在家呢。妈妈正在做饭，爸爸在看电视。我在写作业。你在做什么呢？",
    "modelReading": "Wǒ zài jiā ne. Māma zhèngzài zuò fàn, bàba zài kàn diànshì. Wǒ zài xiě zuòyè. Nǐ zài zuò shénme ne?",
    "checklist": [
      "Uso 在 / 正在 antes do verbo.",
      "Pergunto com 呢 no final."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.jianyi",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a2-u05-l05",
    "title": "Conselhos para um amigo",
    "instructions": "Um amigo ficou resfriado. Escreva conselhos para ele: o que ele deveria fazer e o que não. Você pode escrever em caracteres ou em pinyin com as palavras separadas (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "你哪儿不舒服？ (Nǐ nǎr bù shūfu?)"
    ],
    "requirements": [
      {
        "id": "should",
        "label": "Você aconselha com 应该",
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
        "label": "Você pede que ele não faça algo com 别",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "你感冒了，应该多休息，多喝水。别吃辣的。你也应该去医院看病。",
    "modelReading": "Nǐ gǎnmào le, yīnggāi duō xiūxi, duō hē shuǐ. Bié chī là de. Nǐ yě yīnggāi qù yīyuàn kànbìng.",
    "checklist": [
      "Uso 应该 + verbo para aconselhar.",
      "Uso 别 + verbo para o que ele não deve fazer."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.yaoqing",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a2-u06-l05",
    "title": "Convide alguém",
    "instructions": "Convide um amigo para uma reunião: pergunte se ele tem tempo, se quer vir e diga a que horas. Você pode escrever em caracteres ou em pinyin com as palavras separadas (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "你有没有空？ (Nǐ yǒu méiyǒu kòng?)"
    ],
    "glossary": [
      {
        "term": "张丽",
        "meaning": "Zhang Li (nome)"
      }
    ],
    "requirements": [
      {
        "id": "anotA",
        "label": "Você pergunta com A-不-A (有没有 / 想不想 / 来不来)",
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
        "label": "Você menciona a reunião (聚会)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "张丽，星期六你有没有空？我家有个聚会，你想不想来？晚上七点，欢迎你来！",
    "modelReading": "Zhāng Lì, xīngqīliù nǐ yǒu méiyǒu kòng? Wǒ jiā yǒu ge jùhuì, nǐ xiǎng bù xiǎng lái? Wǎnshang qī diǎn, huānyíng nǐ lái!",
    "checklist": [
      "As perguntas A-不-A não levam 吗.",
      "Digo o dia e a hora."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.gongzuo",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a2-u07-l05",
    "title": "Seu trabalho ou seus estudos",
    "instructions": "Conte onde você trabalha ou estuda, seu horário, como são seus colegas e há quanto tempo estuda chinês. Você pode escrever em caracteres ou em pinyin com as palavras separadas (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "你几点上班？ (Nǐ jǐ diǎn shàngbān?)",
      "你学了几年中文？ (Nǐ xué le jǐ nián Zhōngwén?)"
    ],
    "requirements": [
      {
        "id": "schedule",
        "label": "Você diz seu horário (上班 / 下班)",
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
        "label": "Você diz como faz algo com 得",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我在一个公司工作了两年。我九点上班，六点下班。我的同事都很好，有问题他们都帮我。我学了一年中文，说得不太好。",
    "modelReading": "Wǒ zài yí ge gōngsī gōngzuò le liǎng nián. Wǒ jiǔ diǎn shàngbān, liù diǎn xiàbān. Wǒ de tóngshì dōu hěn hǎo, yǒu wèntí tāmen dōu bāng wǒ. Wǒ xué le yì nián Zhōngwén, shuō de bú tài hǎo.",
    "checklist": [
      "Conto quanto tempo algo durou com verbo + 了 + tempo.",
      "Uso 得 para dizer como faço algo."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.tuijian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a2-u08-l05",
    "title": "Recomende uma loja",
    "instructions": "Recomende um lugar para comprar roupa e compare com outros. Você pode escrever em caracteres ou em pinyin com as palavras separadas (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "你常常在哪儿买衣服？ (Nǐ chángcháng zài nǎr mǎi yīfu?)"
    ],
    "requirements": [
      {
        "id": "bi",
        "label": "Você compara com 比",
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
        "label": "Você diz qual é o melhor ou o mais… (最)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我常常在网上买衣服。网上比商店便宜多了。我最喜欢一个网上的商店：那儿的裤子很合适，周末还打折！",
    "modelReading": "Wǒ chángcháng zài wǎngshang mǎi yīfu. Wǎngshang bǐ shāngdiàn piányi duō le. Wǒ zuì xǐhuan yí ge wǎngshang de shāngdiàn: nàr de kùzi hěn héshì, zhōumò hái dǎzhé!",
    "checklist": [
      "Uso 比 + adjetivo sem 很.",
      "Uso 最 para o que eu mais gosto."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.yiqian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a2-u10-l05",
    "title": "Antes e agora",
    "instructions": "Conte como você era antes (ou quando criança) e o que mudou. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "你小的时候喜欢做什么？ (Nǐ xiǎo de shíhou xǐhuan zuò shénme?)"
    ],
    "requirements": [
      {
        "id": "before",
        "label": "Você fala do passado (以前 / …的时候)",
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
        "label": "Você conta uma mudança (了 / 越来越)",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我小的时候很喜欢玩游戏。以前我不喝咖啡，现在每天都喝了。我的中文越来越好。",
    "modelReading": "Wǒ xiǎo de shíhou hěn xǐhuan wán yóuxì. Yǐqián wǒ bù hē kāfēi, xiànzài měitiān dōu hē le. Wǒ de Zhōngwén yuèláiyuè hǎo.",
    "checklist": [
      "Contrasto 以前 com 现在.",
      "Marco a mudança com 了."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.jieri",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a2-u11-l05",
    "title": "Uma festa",
    "instructions": "Conte como se comemora uma festa (chinesa ou do seu país): o que fazem primeiro, o que comem e por que você gosta. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "你最喜欢什么节日？ (Nǐ zuì xǐhuan shénme jiérì?)",
      "为什么？ (Wèishénme?)"
    ],
    "requirements": [
      {
        "id": "why",
        "label": "Você explica por quê (因为 / 所以)",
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
        "label": "Você ordena com 先… (然后 / 再)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我最喜欢春节。春节的时候我们放假，先回老家，然后一起吃饺子。孩子都有红包。因为家人都在一起，所以我很高兴。",
    "modelReading": "Wǒ zuì xǐhuan Chūnjié. Chūnjié de shíhou wǒmen fàngjià, xiān huí lǎojiā, ránhòu yìqǐ chī jiǎozi. Háizi dōu yǒu hóngbāo. Yīnwèi jiārén dōu zài yìqǐ, suǒyǐ wǒ hěn gāoxìng.",
    "checklist": [
      "Uso 先…然后 para a ordem.",
      "Explico com 因为…所以."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.yijian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-a2-u12-l05",
    "title": "Sua opinião",
    "instructions": "Dê sua opinião sobre comprar pela internet (ou sobre outro tema): o que você acha, um problema e o que dá para fazer. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "你觉得在网上买东西怎么样？ (Nǐ juéde zài wǎngshang mǎi dōngxi zěnmeyàng?)"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Você dá sua opinião com 我觉得",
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
        "label": "Você pondera com 但是",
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
        "label": "Você escreve pelo menos 3 frases",
        "kind": "min_sentences",
        "min": 3
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我觉得在网上买东西很方便。但是有的时候东西是坏的。如果东西坏了，就可以换。",
    "modelReading": "Wǒ juéde zài wǎngshang mǎi dōngxi hěn fāngbiàn. Dànshì yǒu de shíhou dōngxi shì huài de. Rúguǒ dōngxi huài le, jiù kěyǐ huàn.",
    "checklist": [
      "Começo com 我觉得.",
      "Uso 但是 e, se puder, 如果…就."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.lvxing",
    "kind": "free",
    "codes": [],
    "lesson": "zhp-a2-u06-final",
    "title": "Organize uma viagem",
    "instructions": "Conte uma viagem que você está planejando: para onde, como vai, quanto tempo leva, onde vai dormir e o que quer fazer. Você pode escrever em caracteres ou em pinyin com as palavras separadas (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "你打算去哪儿？",
      "你怎么去？"
    ],
    "requirements": [
      {
        "id": "plan",
        "label": "Dica: conte seu plano com 打算",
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
        "label": "Dica: diga de onde até onde (从…到…)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4,
        "optional": true
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation",
        "optional": true
      }
    ],
    "model": "下个星期我打算去上海旅游。我坐火车去，从北京到上海五个小时。我预订了一个宾馆。我想吃很多好吃的菜，也想去很多地方。",
    "modelReading": "Xià ge xīngqī wǒ dǎsuan qù Shànghǎi lǚyóu. Wǒ zuò huǒchē qù, cóng Běijīng dào Shànghǎi wǔ ge xiǎoshí. Wǒ yùdìng le yí ge bīnguǎn. Wǒ xiǎng chī hěn duō hǎochī de cài, yě xiǎng qù hěn duō dìfang.",
    "checklist": [
      "Digo para onde e quando vou.",
      "Conto como viajo e onde durmo.",
      "Conto o que quero fazer."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 600,
    "id": "zhp.a2.wt.wenti",
    "kind": "free",
    "codes": [],
    "lesson": "zhp-a2-u12-final",
    "title": "Um problema que você teve",
    "instructions": "Você terminou o A2: conte um problema que você teve (algo que perdeu, que quebrou ou que foi roubado), o que fez e como terminou. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "你怎么了？",
      "你怎么办？"
    ],
    "requirements": [
      {
        "id": "problem",
        "label": "Dica: conte o que aconteceu (丢了 / 坏了 / 被…了)",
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
        "label": "Dica: conte a solução (办法)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4,
        "optional": true
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation",
        "optional": true
      }
    ],
    "model": "上个星期我的手机被偷了！我不知道怎么办。我的朋友说：别担心，我有办法。我们去了商店，买了一个新手机。现在我有新手机了，但是我还没习惯。",
    "modelReading": "Shàng ge xīngqī wǒ de shǒujī bèi tōu le! Wǒ bù zhīdao zěnme bàn. Wǒ de péngyou shuō: bié dānxīn, wǒ yǒu bànfǎ. Wǒmen qù le shāngdiàn, mǎi le yí ge xīn shǒujī. Xiànzài wǒ yǒu xīn shǒujī le, dànshì wǒ hái méi xíguàn.",
    "checklist": [
      "Conto o que aconteceu com 了 ou 被.",
      "Conto o que fiz e como terminou.",
      "Uso 但是 ou 因为 para ligar as ideias."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.jingli",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-b1-u01-l05",
    "title": "Uma experiência inesquecível",
    "instructions": "Conte uma experiência inesquecível (real ou inventada): o que você já fez alguma vez (曾经…过 ou 从来没…过), quando foi (了 ou 是…的) e que impressão deixou em você. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "你最难忘的经历是什么？ (Nǐ zuì nánwàng de jīnglì shì shénme?)",
      "你是什么时候去的？ (Nǐ shì shénme shíhou qù de?)"
    ],
    "requirements": [
      {
        "id": "experience",
        "label": "Você conta uma experiência com 过 (曾经…过 ou 从来没…过)",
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
        "label": "Você diz quando foi (去年, 是…的, 的时候…)",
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
        "label": "Você dá sua impressão (难忘, 印象, 特别)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我曾经去过云南。我是去年去的，跟我的朋友一起。我们在那儿第一次吃了很辣的菜。云南给我的印象特别好，那次经历非常难忘。我很想再去一次。",
    "modelReading": "Wǒ céngjīng qù guo Yúnnán. Wǒ shì qùnián qù de, gēn wǒ de péngyou yìqǐ. Wǒmen zài nàr dì yī cì chī le hěn là de cài. Yúnnán gěi wǒ de yìnxiàng tèbié hǎo, nà cì jīnglì fēicháng nánwàng. Wǒ hěn xiǎng zài qù yí cì.",
    "checklist": [
      "Conto a experiência com 过 (曾经…过 ou 从来没…过).",
      "Digo quando foi com 了 ou 是…的.",
      "Conto que impressão me deixou (难忘, 印象, 特别)."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.aihao",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-b1-u02-l05",
    "title": "Meu hobby",
    "instructions": "Conte sobre o seu hobby (real ou inventado): o que é, há quanto tempo você faz (了…了), por que te interessa e como você faz (着). Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "你的爱好是什么？ (Nǐ de àihào shì shénme?)",
      "你学了多长时间了？ (Nǐ xué le duō cháng shíjiān le?)"
    ],
    "requirements": [
      {
        "id": "hobby",
        "label": "Você diz o seu hobby (爱好 ou 对…感兴趣)",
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
        "label": "Você diz há quanto tempo (…年了, …个月了)",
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
        "label": "Você usa 着 (听着, 笑着…)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我的爱好是弹钢琴。我对音乐很感兴趣。我弹钢琴弹了三年了，每天晚上都弹。弹钢琴的时候，我很放松。有的时候我的猫在旁边听着。",
    "modelReading": "Wǒ de àihào shì tán gāngqín. Wǒ duì yīnyuè hěn gǎn xìngqù. Wǒ tán gāngqín tán le sān nián le, měitiān wǎnshang dōu tán. Tán gāngqín de shíhou, wǒ hěn fàngsōng. Yǒu de shíhou wǒ de māo zài pángbiān tīng zhe.",
    "checklist": [
      "Digo qual é o meu hobby e por que me interessa.",
      "Digo há quanto tempo faço isso com 了…了.",
      "Uso 着 para descrever como faço."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.gushi",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-b1-u03-l05",
    "title": "Uma história",
    "instructions": "Conte uma história (real ou inventada) em ordem: onde você estava, o que aconteceu de repente, o que você fez depois e como terminou. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "那天发生了什么事？ (Nà tiān fāshēng le shénme shì?)",
      "后来呢？结果怎么样？ (Hòulái ne? Jiéguǒ zěnmeyàng?)"
    ],
    "requirements": [
      {
        "id": "sequence",
        "label": "Você organiza o relato (突然, 后来, 终于, 结果)",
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
        "label": "Você conta o que aconteceu com 了",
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
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "上个星期我去上海旅游。我到上海的时候迷路了，不知道往哪儿走。突然下雨了，可是我没带雨伞。后来我问了一个服务员，她带我回了宾馆。结果我终于到了，可是我太累了。那天很糟糕，可是很难忘。",
    "modelReading": "Shàng ge xīngqī wǒ qù Shànghǎi lǚyóu. Wǒ dào Shànghǎi de shíhou mílù le, bù zhīdao wǎng nǎr zǒu. Tūrán xià yǔ le, kěshì wǒ méi dài yǔsǎn. Hòulái wǒ wèn le yí ge fúwùyuán, tā dài wǒ huí le bīnguǎn. Jiéguǒ wǒ zhōngyú dào le, kěshì wǒ tài lèi le. Nà tiān hěn zāogāo, kěshì hěn nánwàng.",
    "checklist": [
      "Começo com a cena (那天, …的时候).",
      "Organizo o relato com 突然, 后来, 终于 ou 结果.",
      "Digo como me senti ou como terminou."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.mubiao",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-b1-u04-l05",
    "title": "Suas metas",
    "instructions": "Conte sobre uma meta sua: o que você quer alcançar, para quê, o que faz para conseguir e o que vai fazer quando algo acontecer (…以后就). Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "你的目标是什么？ (Nǐ de mùbiāo shì shénme?)",
      "为了这个目标，你做什么？ (Wèile zhège mùbiāo, nǐ zuò shénme?)"
    ],
    "requirements": [
      {
        "id": "plan",
        "label": "Você conta os seus planos (计划, 打算, 希望)",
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
        "label": "Você diz para quê com 为了",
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
        "label": "Você diz o que vai fazer quando algo acontecer (…以后 ou 一…就)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我的目标是去中国工作。为了这个目标，我每天都努力学中文。我计划明年去北京留学。等我毕业以后，我就在中国找工作。我希望我能成功！",
    "modelReading": "Wǒ de mùbiāo shì qù Zhōngguó gōngzuò. Wèile zhège mùbiāo, wǒ měitiān dōu nǔlì xué Zhōngwén. Wǒ jìhuà míngnián qù Běijīng liúxué. Děng wǒ bìyè yǐhòu, wǒ jiù zài Zhōngguó zhǎo gōngzuò. Wǒ xīwàng wǒ néng chénggōng!",
    "checklist": [
      "Digo qual é a minha meta e para quê (为了).",
      "Conto o que faço agora para alcançá-la.",
      "Uso …以后就 ou 一…就 para o que vou fazer depois."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.shinian",
    "kind": "free",
    "codes": [],
    "lesson": "zhp-b1-u04-final",
    "title": "Sua vida daqui a dez anos",
    "instructions": "Imagine a sua vida daqui a dez anos: onde você mora, o que faz, o que mudou e que sonhos realizou. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "十年以后，你在哪儿？",
      "你希望做什么？"
    ],
    "requirements": [
      {
        "id": "future",
        "label": "Dica: fale do futuro (将来, 希望, 计划)",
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
        "label": "Dica: diga o que mudou (改变, 搬家, 退休)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4,
        "optional": true
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation",
        "optional": true
      }
    ],
    "model": "十年以后，我希望有自己的房子和一家小咖啡馆。我会说很好的中文，也会常常去中国旅游。我的家人都很健康。我爸爸妈妈退休了，我们常常一起吃饭。我希望我的梦想都能实现！",
    "modelReading": "Shí nián yǐhòu, wǒ xīwàng yǒu zìjǐ de fángzi hé yì jiā xiǎo kāfēiguǎn. Wǒ huì shuō hěn hǎo de Zhōngwén, yě huì chángcháng qù Zhōngguó lǚyóu. Wǒ de jiārén dōu hěn jiànkāng. Wǒ bàba māma tuìxiū le, wǒmen chángcháng yìqǐ chīfàn. Wǒ xīwàng wǒ de mèngxiǎng dōu néng shíxiàn!",
    "checklist": [
      "Conto onde estou e o que faço daqui a dez anos.",
      "Digo o que mudou na minha vida.",
      "Termino com um desejo (我希望…)."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.qiuzhi",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-b1-u05-l05",
    "title": "Um e-mail formal para se candidatar a uma vaga",
    "instructions": "Escreva um e-mail formal para se candidatar a uma vaga: cumprimente (尊敬的…, 您好), diga a que vaga você se candidata, conte sobre o seu curso e a sua experiência, diga o que enviou (把…发给您) e se despeça. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos de tom, com números ou sem tons).",
    "prompts": [
      "你想申请什么工作？ (Nǐ xiǎng shēnqǐng shénme gōngzuò?)",
      "你有什么经验？ (Nǐ yǒu shénme jīngyàn?)"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Você começa com 尊敬的…",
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
        "label": "Você diz a que vaga se candidata (申请)",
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
        "label": "Você usa 把 (把简历发给…)",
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
        "label": "Você trata quem lê por 您",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "尊敬的张经理：您好！我叫马克，我想申请你们公司的工作。我的专业是中文，有两年工作经验。我已经把简历发给您了。如果有问题，请跟我联系。谢谢您！",
    "modelReading": "Zūnjìng de Zhāng jīnglǐ: nín hǎo! Wǒ jiào Mǎkè, wǒ xiǎng shēnqǐng nǐmen gōngsī de gōngzuò. Wǒ de zhuānyè shì Zhōngwén, yǒu liǎng nián gōngzuò jīngyàn. Wǒ yǐjīng bǎ jiǎnlì fā gěi nín le. Rúguǒ yǒu wèntí, qǐng gēn wǒ liánxì. Xièxie nín!",
    "checklist": [
      "Começo com 尊敬的… e 您好.",
      "Digo a que vaga me candidato e conto sobre o meu curso e a minha experiência.",
      "Uso 把 e trato por 您; termino com 谢谢您."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.lvxing-jianyi",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-b1-u06-l05",
    "title": "Dicas para um visitante",
    "instructions": "Dê dicas a alguém que vai visitar a sua cidade ou um lugar da China: o que ver, como se locomover, que problemas pode ter (买不到, 来不及…) e que costumes respeitar. Você pode escrever em caracteres ou em pinyin separado por palavras (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "你有什么建议？ (Nǐ yǒu shénme jiànyì?)",
      "你最好做什么？ (Nǐ zuìhǎo zuò shénme?)"
    ],
    "requirements": [
      {
        "id": "advice",
        "label": "Você dá dicas (建议 ou 最好)",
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
        "label": "Você usa um complemento potencial (买不到, 听不懂, 来不及…)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "如果你来桂林，我建议你请一个当地的导游。夏天人很多，你最好早一点儿买门票，晚了就买不到了。别忘了带雨伞，桂林常常下雨。吃饭的时候，别把筷子放在米饭里，不礼貌。",
    "modelReading": "Rúguǒ nǐ lái Guìlín, wǒ jiànyì nǐ qǐng yí ge dāngdì de dǎoyóu. Xiàtiān rén hěn duō, nǐ zuìhǎo zǎo yìdiǎnr mǎi ménpiào, wǎn le jiù mǎi bu dào le. Bié wàng le dài yǔsǎn, Guìlín chángcháng xià yǔ. Chīfàn de shíhou, bié bǎ kuàizi fàng zài mǐfàn li, bù lǐmào.",
    "checklist": [
      "Dou dicas com 我建议你 ou 你最好.",
      "Aviso de um problema com 买不到, 听不懂 ou 来不及.",
      "Conto um costume que deve ser respeitado."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.jiankang",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-b1-u07-l05",
    "title": "Dicas para um amigo estressado",
    "instructions": "Escreva para um amigo que está muito estressado e dorme mal: dê dicas de saúde e ponha condições (只要…就, 只有…才, 要是…就). Você pode escrever em caracteres ou em pinyin separado por palavras (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "你的朋友最近压力很大。你有什么建议？ (Nǐ de péngyou zuìjìn yālì hěn dà. Nǐ yǒu shénme jiànyì?)"
    ],
    "requirements": [
      {
        "id": "condition",
        "label": "Você põe uma condição (只要…就, 只有…才, 要是…就)",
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
        "label": "Você dá um conselho (最好, 应该, 千万别)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "刘洋，我知道你最近压力很大。你千万别熬夜，最好每天按时睡觉。只要每天散步半个小时，心情就会好一点儿。你也应该多吃蔬菜和水果。要是你想跟我说说，就给我打电话吧！",
    "modelReading": "Liú Yáng, wǒ zhīdao nǐ zuìjìn yālì hěn dà. Nǐ qiānwàn bié áoyè, zuìhǎo měitiān ànshí shuìjiào. Zhǐyào měitiān sànbù bàn ge xiǎoshí, xīnqíng jiù huì hǎo yìdiǎnr. Nǐ yě yīnggāi duō chī shūcài hé shuǐguǒ. Yàoshi nǐ xiǎng gēn wǒ shuōshuo, jiù gěi wǒ dǎ diànhuà ba!",
    "checklist": [
      "Digo ao meu amigo que entendo o problema dele.",
      "Ponho uma condição com 只要…就, 只有…才 ou 要是…就.",
      "Dou conselhos com 最好, 应该 ou 千万别."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.ruanjian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-b1-u08-l05",
    "title": "Recomende um app",
    "instructions": "Recomende um app que você usa: para que serve, como se usa, o que você aprendeu ou conseguiu com ele (学会, 找到…) e que problema ele tem. Você pode escrever em caracteres ou em pinyin separado por palavras (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "你常常用什么软件？ (Nǐ chángcháng yòng shénme ruǎnjiàn?)",
      "你学会了什么？ (Nǐ xuéhuì le shénme?)"
    ],
    "requirements": [
      {
        "id": "app",
        "label": "Você fala do app (软件)",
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
        "label": "Você usa um complemento de resultado (学会, 找到, 打开, 修好…)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我觉得这个软件很好。我用这个软件学中文学了一年了。打开软件，每天学十分钟就可以。我学会了很多新的字，也可以跟中国朋友聊天。要是你也想学中文，我把链接发给你！",
    "modelReading": "Wǒ juéde zhège ruǎnjiàn hěn hǎo. Wǒ yòng zhège ruǎnjiàn xué Zhōngwén xué le yì nián le. Dǎkāi ruǎnjiàn, měitiān xué shí fēnzhōng jiù kěyǐ. Wǒ xuéhuì le hěn duō xīn de zì, yě kěyǐ gēn Zhōngguó péngyou liáotiān. Yàoshi nǐ yě xiǎng xué Zhōngwén, wǒ bǎ liànjiē fā gěi nǐ!",
    "checklist": [
      "Digo que app é e para que eu uso.",
      "Uso um complemento de resultado (学会, 找到, 打开).",
      "Termino com uma recomendação."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.keji-shenghuo",
    "kind": "free",
    "codes": [],
    "lesson": "zhp-b1-u08-final",
    "title": "A tecnologia na sua vida",
    "instructions": "Conte como você usa a tecnologia num dia normal (celular, computador, WeChat, redes sociais) e o que você acha: ela te ajuda ou você usa demais? Você pode escrever em caracteres ou em pinyin separado por palavras (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "你每天怎么用手机？",
      "你觉得怎么样？"
    ],
    "requirements": [
      {
        "id": "tech",
        "label": "Dica: use palavras de tecnologia (手机, 微信, 软件, 网络)",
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
        "label": "Dica: dê a sua opinião (我觉得, 但是)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4,
        "optional": true
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation",
        "optional": true
      }
    ],
    "model": "我每天都用手机。早上我用微信跟家人聊天。上班的时候，我用电脑写报告，把文件发给同事。晚上我常常看社交媒体，有的时候看两个小时。我觉得手机很方便，但是用得太多，眼睛会很累。",
    "modelReading": "Wǒ měitiān dōu yòng shǒujī. Zǎoshang wǒ yòng Wēixìn gēn jiārén liáotiān. Shàngbān de shíhou, wǒ yòng diànnǎo xiě bàogào, bǎ wénjiàn fā gěi tóngshì. Wǎnshang wǒ chángcháng kàn shèjiāo méitǐ, yǒu de shíhou kàn liǎng ge xiǎoshí. Wǒ juéde shǒujī hěn fāngbiàn, dànshì yòng de tài duō, yǎnjing huì hěn lèi.",
    "checklist": [
      "Conto como uso a tecnologia durante o dia.",
      "Dou a minha opinião com 我觉得.",
      "Digo uma vantagem e um problema."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.huanjing",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-b1-u09-l05",
    "title": "A sua cidade e o meio ambiente",
    "instructions": "Conte como é o meio ambiente na sua cidade ou no seu bairro: que problemas existem (被污染了…), o que você e os seus vizinhos fazem, e o que você acha (虽然…但是, 不但…而且). Você pode escrever em caracteres ou em pinyin separado por palavras (com marcas de tom, com números ou sem tons).",
    "prompts": [
      "你的城市环境怎么样？ (Nǐ de chéngshì huánjìng zěnmeyàng?)",
      "你做什么保护环境？ (Nǐ zuò shénme bǎohù huánjìng?)"
    ],
    "requirements": [
      {
        "id": "bei",
        "label": "Você usa 被",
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
        "label": "Você liga ideias com 虽然…但是 ou 不但…而且",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我们的城市越来越大，人也越来越多。有的时候有雾霾，空气被污染了。虽然很多人觉得分垃圾很累，但是我们每天都回收塑料。我每天骑自行车上班，不但对身体好，而且不污染空气。我希望大家都能保护环境。",
    "modelReading": "Wǒmen de chéngshì yuèláiyuè dà, rén yě yuèláiyuè duō. Yǒu de shíhou yǒu wùmái, kōngqì bèi wūrǎn le. Suīrán hěn duō rén juéde fēn lājī hěn lèi, dànshì wǒmen měitiān dōu huíshōu sùliào. Wǒ měitiān qí zìxíngchē shàngbān, búdàn duì shēntǐ hǎo, érqiě bù wūrǎn kōngqì. Wǒ xīwàng dàjiā dōu néng bǎohù huánjìng.",
    "checklist": [
      "Conto um problema do meio ambiente com 被.",
      "Pondero com 虽然…但是 ou somo com 不但…而且.",
      "Digo o que eu faço para cuidar do meio ambiente."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.xinwen",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-b1-u10-l05",
    "title": "O que te contaram",
    "instructions": "Conte uma notícia que você ouviu ou leu e o que outras pessoas te disseram, perguntaram ou pediram (听说, 告诉, 问, 让). Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos, com números ou sem tons).",
    "prompts": [
      "你听说了什么新闻？ (Nǐ tīngshuō le shénme xīnwén?)",
      "别人告诉你什么？ (Biérén gàosu nǐ shénme?)"
    ],
    "requirements": [
      {
        "id": "report",
        "label": "Você conta o que ouviu ou o que te disseram (听说, 告诉, 据说)",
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
        "label": "Você conta o que te perguntaram ou pediram (问 ou 让)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "昨天我看了新闻。听说明天有台风，政府通知大家别出去。我的经理也告诉我们明天不用上班。我妈妈给我打电话，问我有没有吃的东西。她让我今天去超市买水和面条。",
    "modelReading": "Zuótiān wǒ kàn le xīnwén. Tīngshuō míngtiān yǒu táifēng, zhèngfǔ tōngzhī dàjiā bié chūqù. Wǒ de jīnglǐ yě gàosu wǒmen míngtiān bú yòng shàngbān. Wǒ māma gěi wǒ dǎ diànhuà, wèn wǒ yǒu méiyǒu chī de dōngxi. Tā ràng wǒ jīntiān qù chāoshì mǎi shuǐ hé miàntiáo.",
    "checklist": [
      "Conto a notícia com 听说 ou 据说.",
      "Transmito o que me disseram com 告诉.",
      "Conto uma pergunta (问我…) ou um pedido (让我…)."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.guandian",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-b1-u11-l05",
    "title": "Sua opinião",
    "instructions": "Cidade ou campo? (ou escolha outro tema: trabalhar em casa ou no escritório). Dê sua opinião, compare as duas opções com vantagens e desvantagens e mostre respeito pela opinião contrária. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos, com números ou sem tons).",
    "prompts": [
      "你认为住在城市好还是住在农村好？ (Nǐ rènwéi zhù zài chéngshì hǎo háishi zhù zài nóngcūn hǎo?)"
    ],
    "requirements": [
      {
        "id": "opinion",
        "label": "Você dá sua opinião (我认为 ou 对我来说)",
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
        "label": "Você compara (比, 没有…那么 ou 不如)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "我认为在农村住比在城市住好。农村没有城市那么热闹，可是安静多了，空气也好得多。城市的工作机会比农村多，这是城市的优点。可是对我来说，安静比热闹好。我理解喜欢城市的人，也尊重他们的观点。",
    "modelReading": "Wǒ rènwéi zài nóngcūn zhù bǐ zài chéngshì zhù hǎo. Nóngcūn méiyǒu chéngshì nàme rènao, kěshì ānjìng duō le, kōngqì yě hǎo de duō. Chéngshì de gōngzuò jīhuì bǐ nóngcūn duō, zhè shì chéngshì de yōudiǎn. Kěshì duì wǒ lái shuō, ānjìng bǐ rènao hǎo. Wǒ lǐjiě xǐhuan chéngshì de rén, yě zūnzhòng tāmen de guāndiǎn.",
    "checklist": [
      "Dou minha opinião com 我认为 ou 对我来说.",
      "Comparo com 比, 没有…那么 ou 不如.",
      "Termino mostrando respeito (理解, 尊重)."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.tousu",
    "kind": "guided",
    "codes": [],
    "lesson": "zhp-b1-u12-l05",
    "title": "Uma reclamação formal",
    "instructions": "Escreva uma reclamação formal para uma loja ou um hotel: cumprimente (尊敬的…), explique o problema e a causa (由于…因此), diga o que você fez e peça uma solução (希望您尽快…, 否则…). Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos, com números ou sem tons).",
    "prompts": [
      "你买的东西有什么问题？ (Nǐ mǎi de dōngxi yǒu shénme wèntí?)",
      "你希望他们怎么解决？ (Nǐ xīwàng tāmen zěnme jiějué?)"
    ],
    "requirements": [
      {
        "id": "greeting",
        "label": "Você começa com 尊敬的…",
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
        "label": "Você explica a causa (由于…因此 ou 因为…所以)",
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
        "label": "Você pede uma solução (希望, 麻烦您, 尽快)",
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
        "label": "Você escreve pelo menos 4 frases",
        "kind": "min_sentences",
        "min": 4
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation"
      }
    ],
    "model": "尊敬的经理：您好！我上个星期在网上买了一个洗衣机。由于洗衣机的质量有问题，因此用了三天就坏了。我给客服打电话了，可是问题还没有解决。我对你们很不满意。希望您尽快给我退款，否则我会投诉。谢谢！",
    "modelReading": "Zūnjìng de jīnglǐ: nín hǎo! Wǒ shàng ge xīngqī zài wǎngshang mǎi le yí ge xǐyījī. Yóuyú xǐyījī de zhìliàng yǒu wèntí, yīncǐ yòng le sān tiān jiù huài le. Wǒ gěi kèfú dǎ diànhuà le, kěshì wèntí hái méiyǒu jiějué. Wǒ duì nǐmen hěn bù mǎnyì. Xīwàng nín jǐnkuài gěi wǒ tuìkuǎn, fǒuzé wǒ huì tóusù. Xièxie!",
    "checklist": [
      "Começo com 尊敬的… e 您好.",
      "Explico o problema com 由于…因此.",
      "Peço uma solução com 希望您尽快… e, se precisar, 否则."
    ]
  },
  {
    "language": "zh",
    "allowInvented": true,
    "maxChars": 800,
    "id": "zhp.b1.wt.jiejue",
    "kind": "free",
    "codes": [],
    "lesson": "zhp-b1-u12-final",
    "title": "Um problema que você resolveu",
    "instructions": "Você terminou o B1: conte um problema que você teve (um produto, um serviço, um vizinho…), o que você fez e como foi resolvido. Você pode escrever em caracteres chineses ou em pinyin separado por palavras (com acentos, com números ou sem tons).",
    "prompts": [
      "你有过什么问题？",
      "后来怎么解决的？"
    ],
    "requirements": [
      {
        "id": "problem",
        "label": "Dica: conte o problema (坏了, 损坏, 质量, 噪音)",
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
        "label": "Dica: conte como foi resolvido (解决, 退货, 维修)",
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
        "label": "Você escreve pelo menos 5 frases",
        "kind": "min_sentences",
        "min": 5,
        "optional": true
      },
      {
        "id": "punctuation",
        "label": "Você termina com 。, ！ ou ？ (ou com ponto)",
        "kind": "end_punctuation",
        "optional": true
      }
    ],
    "model": "去年我买了一个新手机。用了一个月，屏幕就坏了。我给客服打电话，他们说手机还在保修，可以维修。可是我等了两个星期，手机还没修好。我很不满意，就投诉了。后来他们给我换了一个新手机。问题终于解决了！",
    "modelReading": "Qùnián wǒ mǎi le yí ge xīn shǒujī. Yòng le yí ge yuè, píngmù jiù huài le. Wǒ gěi kèfú dǎ diànhuà, tāmen shuō shǒujī hái zài bǎoxiū, kěyǐ wéixiū. Kěshì wǒ děng le liǎng ge xīngqī, shǒujī hái méi xiū hǎo. Wǒ hěn bù mǎnyì, jiù tóusù le. Hòulái tāmen gěi wǒ huàn le yí ge xīn shǒujī. Wèntí zhōngyú jiějué le!",
    "checklist": [
      "Conto que problema eu tive.",
      "Conto o que fiz (liguei, reclamei, devolvi…).",
      "Conto como terminou, com 后来, 终于 ou 结果."
    ]
  }
];
