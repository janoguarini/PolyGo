# Chino mandarín B1 (para hispanohablantes)

Estado (2026-11-30, publicado): **en producción**. Carga `supabase/migrations/20270130120000_zh_b1.sql` y publicación `supabase/migrations/20270130120100_publish_zh_b1.sql`, aplicadas por psql (Session Pooler) con su fila de historial (`zh_b1`, `publish_zh_b1`). Audios subidos al bucket `tts`. La app ofrece A1–B1 (shared/languages.ts). Sin revisión de hablantes nativos (ver `review.notes`). Lo que sigue es el estado al terminar el contenido:

Estado (2026-11-30): **implementado y validado en local** (rama `content/b1-zh`), sin commits en `main` ni push. Nada se aplicó en
producción. Carga `supabase/migrations/20270130120000_zh_b1.sql` (sin publicar, ítems en `draft`) y
publicación preparada en `supabase/pending/20270130120100_publish_zh_b1.sql`. Sin revisión de hablantes
nativos: las dudas están en el `review.notes` de cada unidad. Sigue al A1 (piloto U1–U12 + U13–U16) y al
A2 ([ZH_A1_A2.md](ZH_A1_A2.md)).

Enfoque: el del español B1 ([ES_B1.md](ES_B1.md)) y el del chino A1/A2. PolyGo enseña, no certifica:
«B1» es el B1 del MCER, aproximadamente el territorio de HSK 3–4, que sirvió de referencia orientativa
para el vocabulario y la gramática sin reproducir sus listas ni sus exámenes.

## 1. Reglas editoriales (no negociables)

- **Variante**: mandarín estándar de China continental, **caracteres simplificados** y **pinyin oficial
  con marcas de tono**, como el A1/A2.
- **Idioma de apoyo: español neutro de Latinoamérica con tú y ustedes** (el de todo el curso después de la
  conversión; [ES_NEUTRAL_GUIDE.md](ES_NEUTRAL_GUIDE.md)): títulos, objetivos, explicaciones, consignas,
  traducciones, preguntas de comprensión y tareas de escritura. Nada de voseo ni de vosotros; léxico
  panhispánico (celular, boleto, maleta, computadora, departamento/apartamento).
- **Cultura china en el centro**: ciudades (Pekín, Shanghái, Xi'an, Chengdú, Cantón, Hangzhou, Guilin,
  Yunnan, Harbin, Shenzhen), el Año Nuevo, el Medio Otoño, el té, la caligrafía, el taichí, el baile en las
  plazas (广场舞), los trenes de alta velocidad, WeChat y el pago con el celular, la medicina china, los
  envíos a domicilio. Personajes ficticios con nombre (los del A2: 王明, 李华, 张丽, 安娜, el profesor 陈; y
  nuevos: 刘洋, 赵静, 马克, 林小雨); ningún dato de contacto. Cifras en 块 / 元, sin inflación.
- **Nivel B1**: textos más largos y naturales que en A2 (diálogos de 6–8 líneas, lecturas de 5–7
  oraciones), conectores, opinión y argumentación simple, registro formal en correos y quejas (您, 尊敬的,
  麻烦您, 此致). Audio a velocidad **0.9** (A1 0.8, A2 0.85).
- **Lo que se escribe es pinyin** (con marcas o números de tono; también se aceptan los caracteres y el
  pinyin sin espacios), como en el A1/A2. 不 y 一 con su cambio de tono (bú shì, yí ge) y se acepta el tono
  de diccionario. El pinyin escrito coincide con el que la app muestra encima de los caracteres.

## 2. Estructura (igual que el A1/A2 y que el español B1)

- 12 unidades (`content/zh/b1/unit01…12-*.ts`), 17–19 palabras cada una (validador: 14–20), ids
  `zh-b1-…` (nunca chocan con los del piloto ni del A2).
- 5 lecciones escritas por unidad + 5 repasos generados (`content/path.ts`) = 10 lecciones por unidad,
  ids `zh-b1-u01-l01…`.
- Cada lección: objetivo, introducción con explicación y 2 ejemplos, 2 cierres, 8–10 ejercicios, al menos
  un `listen_choice`, los dos últimos de producción (`translate_write` o `short_answer`, en pinyin). Al
  menos dos ejercicios de tonos («Escucha y elige el tono correcto») por unidad.
- Cada unidad: 4–5 estímulos (`dialogue` / `reading`, al menos uno de cada) con 2–3 preguntas
  `context_choice` cada uno (ids `zh.stim.b1-uN-…`), gramática con 3 ejemplos, `review.status: 'draft'`
  y notas de revisión.
- Una tarea de escritura guiada por unidad (`zh.b1.wt.…`) al terminar la L5, y tres libres al terminar el
  repaso final de U4, U8 y U12. Cada modelo con su pinyin (`modelReading`).
- **Vocabulario**: todo el chino usa lo enseñado antes (piloto, A1 U13–U16, A2, las unidades B1 anteriores
  y su apoyo), las palabras ya presentadas en la unidad, los nombres declarados o el **apoyo** de la unidad
  (`support`, máximo 90 formas). El pinyin del apoyo y de los nombres nuevos está en
  `shared/zh-b1-readings.ts` (se suma a `EXTRA_READINGS` para que la app lo muestre). Lo comprueba
  `content/zh-checks.ts`, que además exige:
  - que los ejercicios del B1 enlacen **sólo palabras propias del B1** (publicarlo no depende de otra
    publicación);
  - que ni las palabras ni las lecturas del B1 cambien el pinyin que la app muestra en el A1 y el A2
    (`zhB1SegmentationChanges`), ni sus conjuntos de opciones ya cargados;
  - coherencia carácter–pinyin en todo el curso (polifónicos nuevos declarados: 好 hǎo/hào, 为 wèi/wéi,
    空 kōng/kòng).

Camino propio, como el español B1: `content/zh-course.ts` → `ZH_B1` y `ZH_B1_PATH`, fuera de `ZH_PATH`
(la carga y la publicación del A1/A2 no cambian; la nivelación, el nivel inicial y Ranked siguen igual).
`shared/languages.ts` no cambia: la app no ofrece el B1 de chino hasta publicarlo.

## 3. Unidades

Formato de cada palabra: caracteres · pinyin · traducción (id). Lo ya enseñado en A1/A2 (过, 次, 比, 一样,
没有…那么, 越来越, 一边, 因为…所以, 如果…就, 被, 把, 觉得, 但是, 已经, 还没, 以前, 以后, 的时候…) no se
repite: se usa libremente y se amplía.

### U1 · Experiencias de vida («经历») 🌍

- **Gramática**: 过 ampliado: 曾经 + verbo + 过 (曾经去过), 从来没(有) + verbo + 过 (从来没吃过), 还没…过;
  过 (experiencia, sin fecha) frente a 了 (hecho concreto, con fecha): 我去过西安 / 我去年去了西安; 第一次;
  verbo + 过 + número + 次.
- **Objetivo**: hablar de experiencias de vida, preguntar si alguien alguna vez hizo algo y contar cuándo
  pasó.
- **Palabras**: 经历 jīnglì experiencia (vivida) (zh-b1-jingli); 曾经 céngjīng alguna vez (antes)
  (zh-b1-cengjing); 从来 cónglái nunca (从来没…过) (zh-b1-conglai); 第一次 dì yī cì la primera vez
  (zh-b1-di-yi-ci); 难忘 nánwàng inolvidable (zh-b1-nanwang); 机会 jīhuì oportunidad (zh-b1-jihui); 梦想
  mèngxiǎng sueño (meta) (zh-b1-mengxiang); 实现 shíxiàn cumplir, hacer realidad (zh-b1-shixian); 国家
  guójiā país (zh-b1-guojia); 城市 chéngshì ciudad (zh-b1-chengshi); 文化 wénhuà cultura (zh-b1-wenhua);
  印象 yìnxiàng impresión (zh-b1-yinxiang); 特别 tèbié especial, especialmente (zh-b1-tebie); 世界 shìjiè
  mundo (zh-b1-shijie); 留学 liúxué estudiar en el extranjero (zh-b1-liuxue); 尝试 chángshì intentar,
  probar algo nuevo (zh-b1-changshi); 熊猫 xióngmāo panda (zh-b1-xiongmao); 故宫 Gùgōng la Ciudad Prohibida
  (zh-b1-gugong).
- **Estímulos**: entrevista de radio a una viajera (audio); publicación «Cosas que hice antes de los 30»
  (lectura); conversación en una fiesta en Chengdú con un estudiante extranjero (audio); correo a una
  amiga desde Xi'an (lectura).
- **Escritura**: «Una experiencia inolvidable» (曾经…过 / 从来没…过 + 了 con fecha).

### U2 · Hábitos y pasatiempos («爱好») 🎨

- **Gramática**: 着 de estado y de acción que acompaña (门开着, 听着音乐跑步, 笑着说); duración hasta hoy con
  了…了 (我学书法学了两年了); 一直 (todo el tiempo, sin parar); 对…感兴趣 (对 se presenta acá); 每…都;
  一边…一边 (repaso).
- **Objetivo**: hablar de pasatiempos y costumbres, decir desde hace cuánto haces algo y qué te interesa.
- **Palabras**: 爱好 àihào pasatiempo, afición (zh-b1-aihao); 感兴趣 gǎn xìngqù interesarse
  (zh-b1-gan-xingqu); 对 duì a, por, hacia (对…感兴趣) (zh-b1-dui); 着 zhe partícula de estado (着) (zh-b1-zhe); 坚持 jiānchí seguir con, perseverar
  (zh-b1-jianchi); 锻炼 duànliàn hacer ejercicio, entrenar (zh-b1-duanlian); 健身房 jiànshēnfáng gimnasio
  (zh-b1-jianshenfang); 画画 huàhuà dibujar, pintar (zh-b1-huahua); 弹钢琴 tán gāngqín tocar el piano
  (zh-b1-tan-gangqin); 书法 shūfǎ caligrafía (zh-b1-shufa); 太极拳 tàijíquán taichí (zh-b1-taijiquan); 下棋
  xiàqí jugar al ajedrez (zh-b1-xiaqi); 放松 fàngsōng relajarse (zh-b1-fangsong); 无聊 wúliáo aburrido
  (zh-b1-wuliao); 业余 yèyú tiempo libre (业余时间) (zh-b1-yeyu); 报名 bàomíng inscribirse (zh-b1-baoming);
  广场舞 guǎngchǎngwǔ baile en la plaza (zh-b1-guangchangwu); 笑 xiào reír, sonreír (zh-b1-xiao).
- **Estímulos**: dos amigos hablan del gimnasio (audio); cartel de un centro cultural en Hangzhou
  (lectura); entrevista a una abuela que baila 广场舞 (audio); foro «¿Qué pasatiempo empezaste este año?»
  (lectura).
- **Escritura**: «Mi pasatiempo» (着, 了…了, 对…感兴趣).

### U3 · Anécdotas («故事») 😅

- **Gramática**: narración en orden: …的时候 / 正在…的时候, 突然, 后来, 终于, 结果, 原来 (resulta que);
  contraste de 了 (pasó), 过 (experiencia) y 着 (estado de fondo); 是…的 (repaso) para el detalle.
- **Objetivo**: contar una anécdota en orden, describir la escena y reaccionar a la historia de otra
  persona.
- **Palabras**: 故事 gùshi historia, cuento (zh-b1-gushi); 突然 tūrán de repente (zh-b1-turan); 后来 hòulái
  después, más tarde (zh-b1-houlai); 终于 zhōngyú por fin (zh-b1-zhongyu); 结果 jiéguǒ al final, como
  resultado (zh-b1-jieguo); 原来 yuánlái resulta que (zh-b1-yuanlai); 发生 fāshēng pasar, ocurrir
  (zh-b1-fasheng); 记得 jìde recordar (zh-b1-jide); 害怕 hàipà tener miedo (zh-b1-haipa); 吓 xià asustar
  (zh-b1-xia); 尴尬 gāngà incómodo, vergonzoso (zh-b1-ganga); 哭 kū llorar (zh-b1-ku); 迷路 mílù perderse
  (zh-b1-milu); 钥匙 yàoshi llave (zh-b1-yaoshi); 雨伞 yǔsǎn paraguas (zh-b1-yusan); 当时 dāngshí en ese
  momento (zh-b1-dangshi); 糟糕 zāogāo ¡qué mal!, terrible (zh-b1-zaogao).
- **Estímulos**: anécdota en el metro de Pekín (audio); mensaje «No vas a creer lo que me pasó»
  (lectura); dos colegas se cuentan un susto (audio); relato de una boda en el pueblo (lectura).
- **Escritura**: «Una anécdota» (突然, 后来, 终于, 结果).

### U4 · Planes y metas («计划») 🎯

- **Gramática**: 计划 / 打算 / 希望 + verbo; 将来; 为了 + meta (para); 等…以后 / …以后就 (cuando…); 一…就
  (en cuanto); 要…了 / 快…了 (está por pasar).
- **Objetivo**: hablar de metas y planes, decir qué harás cuando algo pase y para qué lo haces.
- **Palabras**: 计划 jìhuà plan, planear (zh-b1-jihua); 将来 jiānglái futuro (zh-b1-jianglai); 希望 xīwàng
  esperar, desear (zh-b1-xiwang); 目标 mùbiāo meta, objetivo (zh-b1-mubiao); 为了 wèile para (con el fin de)
  (zh-b1-weile); 存钱 cún qián ahorrar dinero (zh-b1-cun-qian); 搬家 bānjiā mudarse (zh-b1-banjia); 房子
  fángzi casa (zh-b1-fangzi); 成功 chénggōng tener éxito (zh-b1-chenggong); 努力 nǔlì esforzarse
  (zh-b1-nuli); 决定 juédìng decidir (zh-b1-jueding); 退休 tuìxiū jubilarse (zh-b1-tuixiu); 自己 zìjǐ uno
  mismo, propio (zh-b1-ziji); 咖啡馆 kāfēiguǎn cafetería (zh-b1-kafeiguan); 年底 niándǐ fin de año
  (zh-b1-niandi); 选择 xuǎnzé elegir, elección (zh-b1-xuanze); 改变 gǎibiàn cambiar (zh-b1-gaibian).
- **Estímulos**: una pareja de Shenzhen planea mudarse (audio); propósitos de Año Nuevo (lectura); un
  profesor y una estudiante hablan de metas (audio); publicación «Dentro de cinco años…» (lectura).
- **Escritura**: «Tus metas» (打算 / 希望, 为了, …以后就). Libre al final de la unidad: «Tu vida dentro de
  diez años».

### U5 · Trabajo y estudios («工作和学习») 💼

- **Gramática**: oraciones con 把 (把 + objeto + verbo + resultado / destino: 把报告写完, 把文件发给经理,
  把简历放在桌子上); el correo formal (尊敬的…, 您好, 关于…, 请您…, 谢谢您, 此致敬礼); 您 en el trabajo.
- **Objetivo**: postularse a un puesto, presentarse en una entrevista y escribir un correo formal.
- **Palabras**: 申请 shēnqǐng solicitar, postularse (zh-b1-shenqing); 面试 miànshì entrevista de trabajo
  (zh-b1-mianshi); 经验 jīngyàn experiencia (práctica) (zh-b1-jingyan); 简历 jiǎnlì currículum
  (zh-b1-jianli); 负责 fùzé encargarse de (zh-b1-fuze); 工资 gōngzī sueldo (zh-b1-gongzi); 报告 bàogào
  informe (zh-b1-baogao); 文件 wénjiàn documento, archivo (zh-b1-wenjian); 老板 lǎobǎn jefe, dueño
  (zh-b1-laoban); 尊敬 zūnjìng estimado, respetar (zh-b1-zunjing); 关于 guānyú sobre, acerca de
  (zh-b1-guanyu); 加班 jiābān hacer horas extra (zh-b1-jiaban); 辞职 cízhí renunciar (zh-b1-cizhi); 专业
  zhuānyè carrera, especialidad (zh-b1-zhuanye); 奖学金 jiǎngxuéjīn beca (zh-b1-jiangxuejin); 客户 kèhù
  cliente (zh-b1-kehu); 联系 liánxì contactar (zh-b1-lianxi); 安排 ānpái organizar (zh-b1-anpai).
- **Estímulos**: aviso de trabajo en Cantón (lectura); entrevista de trabajo (audio); correo de una jefa
  al equipo (lectura); dos estudiantes hablan de una beca (audio).
- **Escritura**: «Un correo formal para postularte a un puesto».

### U6 · Viajes y cultura («旅行») 🧳

- **Gramática**: complemento potencial: verbo + 得 / 不 + resultado o dirección (买得到 / 买不到, 找不到,
  听得懂 / 听不懂, 看得见, 来得及 / 来不及, 吃不了); 建议 + verbo; 最好 + verbo (es mejor que).
- **Objetivo**: recomendar lugares y costumbres a un visitante, resolver un retraso o un problema con los
  boletos y comportarse con cortesía en otra cultura.
- **Palabras**: 风景 fēngjǐng paisaje (zh-b1-fengjing); 酒店 jiǔdiàn hotel (zh-b1-jiudian); 导游 dǎoyóu guía
  turístico (zh-b1-daoyou); 建议 jiànyì sugerir, sugerencia (zh-b1-jianyi); 最好 zuìhǎo es mejor (que)
  (zh-b1-zuihao); 来不及 láibují no llegar a tiempo (zh-b1-laibuji); 签证 qiānzhèng visa
  (zh-b1-qianzheng); 景点 jǐngdiǎn lugar turístico (zh-b1-jingdian); 门票 ménpiào entrada (zh-b1-menpiao);
  高铁 gāotiě tren de alta velocidad (zh-b1-gaotie); 博物馆 bówùguǎn museo (zh-b1-bowuguan); 推迟 tuīchí
  retrasar, posponer (zh-b1-tuichi); 取消 qǔxiāo cancelar (zh-b1-quxiao); 习俗 xísú costumbre (local)
  (zh-b1-xisu); 礼貌 lǐmào cortesía, educado (zh-b1-limao); 地图 dìtú mapa (zh-b1-ditu); 当地 dāngdì local, del
  lugar (zh-b1-dangdi); 排队 páiduì hacer fila (zh-b1-paidui); 拿 ná tomar, llevar (en la mano) (zh-b1-na).
- **Estímulos**: guía de Guilin para visitantes (lectura); en la estación: el tren de alta velocidad se
  retrasa (audio); dos amigos comparan costumbres de la mesa (audio); publicación «Cinco cosas que no
  debes hacer en China» (lectura).
- **Escritura**: «Consejos para un visitante» (建议 / 最好 + complemento potencial).

### U7 · Salud y bienestar («健康») 🧘

- **Gramática**: 只要…就 (con tal de que), 只有…才 (sólo si); 越…越 (cuanto más…, más…); 要是…(的话)就
  (si, coloquial); consejos con 最好 / 应该 / 千万别.
- **Objetivo**: dar y pedir consejos de salud, hablar del estrés y de hábitos sanos, y poner condiciones.
- **Palabras**: 只要 zhǐyào con tal de que (zh-b1-zhiyao); 只有 zhǐyǒu sólo si (zh-b1-zhiyou); 才 cái recién,
  sólo entonces (zh-b1-cai); 越 yuè cuanto más (越…越) (zh-b1-yue); 要是 yàoshi si (coloquial)
  (zh-b1-yaoshi-si); 压力 yālì estrés, presión (zh-b1-yali); 减肥 jiǎnféi bajar de peso (zh-b1-jianfei); 抽烟
  chōuyān fumar (zh-b1-chouyan); 熬夜 áoyè desvelarse (zh-b1-aoye); 心情 xīnqíng estado de ánimo
  (zh-b1-xinqing); 营养 yíngyǎng nutrición (zh-b1-yingyang); 蔬菜 shūcài verduras (zh-b1-shucai); 水果
  shuǐguǒ fruta (zh-b1-shuiguo); 散步 sànbù pasear, caminar (zh-b1-sanbu); 千万 qiānwàn sin falta (千万别: de
  ninguna manera) (zh-b1-qianwan); 中医 Zhōngyī medicina china (zh-b1-zhongyi); 按时 ànshí a tiempo, a la
  hora (zh-b1-anshi).
- **Estímulos**: consulta con una doctora de medicina china (audio); artículo «Cómo dormir mejor»
  (lectura); amigas hablan del estrés en el trabajo (audio); mensaje de ánimo a un amigo (lectura).
- **Escritura**: «Consejos para un amigo con estrés» (只要…就, 最好, 千万别).

### U8 · Tecnología y comunicación («科技») 📱

- **Gramática**: complementos de resultado (修好, 找到, 打开, 弄坏, 看见, 听见, 学会; 写完 / 听懂 de repaso);
  complementos de dirección compuestos (拿出来, 放进去, 发过去, 走过来, 传上去); 把 + complemento.
- **Objetivo**: describir apps y aparatos, pedir ayuda técnica y hablar de las redes sociales.
- **Palabras**: 弄 nòng hacer, manipular (弄坏: romper) (zh-b1-nong); 找到 zhǎodào encontrar
  (zh-b1-zhaodao); 打开 dǎkāi abrir (zh-b1-dakai); 看见 kànjiàn ver (zh-b1-kanjian); 听见 tīngjiàn oír
  (zh-b1-tingjian); 学会 xuéhuì aprender (a hacer) (zh-b1-xuehui); 软件 ruǎnjiàn programa, app
  (zh-b1-ruanjian); 屏幕 píngmù pantalla (zh-b1-pingmu); 电池 diànchí batería (zh-b1-dianchi); 网络 wǎngluò
  red, internet (zh-b1-wangluo); 信号 xìnhào señal (zh-b1-xinhao); 聊天 liáotiān chatear, charlar
  (zh-b1-liaotian); 微信 Wēixìn WeChat (zh-b1-weixin); 社交媒体 shèjiāo méitǐ redes sociales
  (zh-b1-shejiao-meiti); 删除 shānchú borrar (zh-b1-shanchu); 保存 bǎocún guardar (zh-b1-baocun); 链接
  liànjiē enlace (zh-b1-lianjie); 出来 chūlai (salir) hacia afuera (complemento) (zh-b1-chulai).
- **Estímulos**: soporte técnico por teléfono (audio); reseña de una app para aprender idiomas (lectura);
  dos hermanos discuten sobre las redes (audio); instrucciones para una videollamada (lectura).
- **Escritura**: «Recomienda una app» (complementos de resultado). Libre al final de la unidad: «La
  tecnología en tu vida».

### U9 · Medio ambiente y sociedad («环境») ♻️

- **Gramática**: 被 ampliado (被 + quien lo hace + verbo + complemento: 河水被污染了, 垃圾被扔在…, 被 sin
  agente); 虽然…但是 / 可是; 不但…而且; 越来越 (repaso) para los cambios.
- **Objetivo**: hablar de problemas del medio ambiente y de la ciudad, explicar qué se hace para
  resolverlos y dar una opinión matizada.
- **Palabras**: 环境 huánjìng medio ambiente (zh-b1-huanjing); 保护 bǎohù proteger (zh-b1-baohu); 污染
  wūrǎn contaminación, contaminar (zh-b1-wuran); 垃圾 lājī basura (zh-b1-laji); 回收 huíshōu reciclar
  (zh-b1-huishou); 塑料 sùliào plástico (zh-b1-suliao); 节约 jiéyuē ahorrar (recursos) (zh-b1-jieyue); 浪费
  làngfèi desperdiciar (zh-b1-langfei); 空气 kōngqì aire (zh-b1-kongqi); 虽然 suīrán aunque (zh-b1-suiran);
  不但 búdàn no sólo (zh-b1-budan); 而且 érqiě además, sino también (zh-b1-erqie); 树 shù árbol
  (zh-b1-shu); 社会 shèhuì sociedad (zh-b1-shehui); 志愿者 zhìyuànzhě voluntario (zh-b1-zhiyuanzhe); 雾霾
  wùmái smog (zh-b1-wumai); 自行车 zìxíngchē bicicleta (zh-b1-zixingche).
- **Estímulos**: programa de radio sobre la separación de la basura en Shanghái (audio); cartel de una
  jornada de voluntarios para plantar árboles (lectura); vecinos discuten la contaminación (audio);
  artículo sobre las bicicletas compartidas (lectura).
- **Escritura**: «Tu barrio y el medio ambiente» (被, 虽然…但是, 不但…而且).

### U10 · Noticias y medios («新闻») 📰

- **Gramática**: estilo indirecto: 说 / 听说 / 据说 / 告诉 + persona + que…; preguntas indirectas (问我是不是
  / 有没有 / 能不能); 让 / 叫 + persona + verbo (me pidió que); 根据.
- **Objetivo**: contar una noticia, transmitir lo que dijo o preguntó otra persona y hablar de los medios
  que consultas.
- **Palabras**: 新闻 xīnwén noticias (zh-b1-xinwen); 报纸 bàozhǐ periódico (zh-b1-baozhi); 记者 jìzhě
  periodista (zh-b1-jizhe); 听说 tīngshuō dicen que, oí que (zh-b1-tingshuo); 据说 jùshuō según dicen
  (zh-b1-jushuo); 告诉 gàosu decirle a alguien, contar (zh-b1-gaosu); 通知 tōngzhī avisar, aviso
  (zh-b1-tongzhi); 让 ràng hacer que, pedir que (zh-b1-rang); 事故 shìgù accidente (zh-b1-shigu); 警察
  jǐngchá policía (zh-b1-jingcha); 地震 dìzhèn terremoto (zh-b1-dizhen); 台风 táifēng tifón
  (zh-b1-taifeng); 受伤 shòushāng herirse, resultar herido (zh-b1-shoushang); 政府 zhèngfǔ gobierno
  (zh-b1-zhengfu); 宣布 xuānbù anunciar (zh-b1-xuanbu); 节目 jiémù programa (de radio o TV) (zh-b1-jiemu);
  根据 gēnjù según (zh-b1-genju).
- **Estímulos**: noticia de radio sobre un tifón en Cantón (audio); titulares del día (lectura); un testigo
  habla con una periodista (audio); mensaje que resume una reunión (lectura).
- **Escritura**: «Lo que te contaron» (听说, 告诉我, 让我).

### U11 · Opiniones y relaciones («观点») 💬

- **Gramática**: comparación ampliada: A 比 B + adjetivo + 得多 / 多了 / 一点儿, A 比 B 更…, A 跟 B 一样 / 不一样,
  A 没有 B 那么…, A 不如 B; 连…都 / 也 (incluso); 我认为 / 对…来说 (para mí).
- **Objetivo**: dar una opinión con argumentos, comparar dos opciones, aceptar o rechazar la opinión de
  otro con cortesía y hablar de amistad.
- **Palabras**: 认为 rènwéi opinar, considerar (zh-b1-renwei); 不如 bùrú no ser tan bueno como
  (zh-b1-buru); 连 lián incluso (连…都) (zh-b1-lian); 观点 guāndiǎn punto de vista (zh-b1-guandian); 优点
  yōudiǎn ventaja, punto fuerte (zh-b1-youdian); 缺点 quēdiǎn desventaja, defecto (zh-b1-quedian); 支持
  zhīchí apoyar (zh-b1-zhichi); 反对 fǎnduì estar en contra (zh-b1-fandui); 讨论 tǎolùn debatir
  (zh-b1-taolun); 友谊 yǒuyì amistad (zh-b1-youyi); 信任 xìnrèn confiar (zh-b1-xinren); 尊重 zūnzhòng
  respetar (zh-b1-zunzhong); 吵架 chǎojià pelearse (zh-b1-chaojia); 理解 lǐjiě comprender (zh-b1-lijie);
  农村 nóngcūn el campo (zona rural) (zh-b1-nongcun); 安静 ānjìng tranquilo (zh-b1-anjing); 热闹 rènao
  animado, bullicioso (zh-b1-renao).
- **Estímulos**: debate en clase sobre trabajar desde casa (audio); carta a una columna de consejos
  (lectura); amigos comparan vivir en la ciudad o en el campo (audio); foro «¿Ciudad o campo?» (lectura).
- **Escritura**: «Tu opinión» (我认为, 对…来说, comparación con 比 / 没有…那么 / 不如).

### U12 · Problemas y soluciones («解决问题») 🛠️

- **Gramática**: la queja formal (我想投诉…, 麻烦您…, 希望您尽快…, 非常抱歉); causa y consecuencia formales:
  由于…因此 (frente a 因为…所以); 否则 (si no, de lo contrario); 如果…就 y 只要…就 (repaso).
- **Objetivo**: explicar un problema, presentar una queja formal y negociar una solución.
- **Palabras**: 投诉 tóusù presentar una queja (zh-b1-tousu); 质量 zhìliàng calidad (zh-b1-zhiliang); 退款
  tuìkuǎn reembolso, devolver el dinero (zh-b1-tuikuan); 退货 tuìhuò devolver un producto (zh-b1-tuihuo);
  解决 jiějué resolver (zh-b1-jiejue); 抱歉 bàoqiàn lo siento, disculpas (zh-b1-baoqian); 麻烦 máfan
  molestar, molestia (zh-b1-mafan); 由于 yóuyú debido a (zh-b1-youyu); 因此 yīncǐ por lo tanto
  (zh-b1-yinci); 否则 fǒuzé de lo contrario (zh-b1-fouze); 尽快 jǐnkuài lo antes posible (zh-b1-jinkuai);
  满意 mǎnyì satisfecho (zh-b1-manyi); 维修 wéixiū reparación (zh-b1-weixiu); 保修 bǎoxiū garantía
  (zh-b1-baoxiu); 快递 kuàidì envío, paquete (mensajería) (zh-b1-kuaidi); 损坏 sǔnhuài dañar(se), dañado
  (zh-b1-sunhuai); 客服 kèfú servicio al cliente (zh-b1-kefu); 噪音 zàoyīn ruido (zh-b1-zaoyin).
- **Estímulos**: llamada al servicio al cliente por una lavadora dañada (audio); correo de queja a un
  hotel (lectura); vecinos buscan una solución al ruido (audio); respuesta de una tienda en línea con un
  reembolso (lectura).
- **Escritura**: «Una queja formal» (麻烦您, 由于…因此, 希望…尽快). Libre al final de la unidad: «Un
  problema que resolviste».

## 4. Resultado

- 12 unidades, 120 lecciones (60 escritas + 60 generadas), **211 palabras** (17–19 por unidad), 1188
  ejercicios (588 escritos + 600 en los repasos generados).
- Escritos por tipo: `fill_blank` 129, `context_choice` 96, `translation_choice` 63, `listen_choice` 60,
  tonos («Escucha y elige el tono correcto») 59, `translate_write` 60 y `short_answer` 60 (en pinyin),
  `match_pairs` 34, `order_words` 27. Sin tipos nuevos.
- **50 estímulos** (26 audios y 24 textos, ~85 caracteres de media frente a ~36 en A2) con 96 preguntas de
  comprensión; audio a 0.9.
- **15 tareas de escritura** (12 guiadas al terminar la L5 + 3 libres al terminar el repaso final de U4, U8
  y U12), cada modelo con su pinyin.
- Vocabulario de apoyo: 34 entradas (máx. 5 por unidad) y 47 lecturas nuevas en `shared/zh-b1-readings.ts`
  (apoyo + nombres: 刘洋, 赵静, 马克, 林小雨, ciudades). **237 caracteres nuevos**, todos simplificados.
- Registro de ids: **936 ítems nuevos** (`npm run content:ids`: 588 sorteados + 348 generados). Publicación:
  840 ítems activos y 96 `context_choice` en `draft` (D4).

## 5. Cómo se integra (sin tocar lo publicado)

- `content/zh-course.ts`: `ZH_B1`, `ZH_LEVELS` (A1 U13–U16, A2, B1), `ZH_B1_PATH` y `zhB1KnownWords`.
  `ZH_COURSE` y `ZH_PATH` no cambian.
- `content/zh/helpers.ts`: `ZH_B1_RATE = 0.9`. `content/zh/b1/writing-helpers.ts`: atajos de escritura.
- `content/zh-checks.ts`: recorre `ZH_LEVELS`; reglas propias del B1 (sólo palabras propias, audio hasta
  1.0, ≥ 2 ejercicios de tonos por unidad, `zhB1SegmentationChanges`), polifónicos 好 / 为 / 空 declarados,
  escritura `zh.b1.wt.…`. `zhProblems('B1 U5')` informa una sola unidad.
- `shared/readings.ts` suma `ZH_B1_READINGS` a `EXTRA_READINGS`: viajan con la app pero no cambian el
  pinyin de ningún texto del A1/A2 (prueba) y no muestran nada nuevo hasta publicar.
- Registros compartidos (una línea cada uno, como el español B1): `content/comprehension.ts`
  (`ITEM_REGISTRY_PATH`, `registryCatalog`), `content/writing.ts`, `content/__tests__/comprehension.test.ts`
  y `planned.test.ts`, `content/ids.lock.json`, `package.json` (`content:zh-b1`, `content:zh-b1-publish`).
- **No cambian**: `shared/languages.ts` (la app sigue ofreciendo A1/A2 de chino), la nivelación, el
  onboarding, Ranked y `supabase/functions`.

## 6. Carga, publicación y pruebas

- Carga `supabase/migrations/20270130120000_zh_b1.sql` (`npm run content:zh-b1 -- <archivo>`): plantilla
  add-only de la fase C.3, sin cambios de esquema, todo `is_published = false` e ítems en `draft`.
- Publicación `supabase/pending/20270130120100_publish_zh_b1.sql` (`npm run content:zh-b1-publish -- <archivo>`):
  comprueba que las filas sean exactamente las de la carga y de chino B1, publica, activa conceptos e
  ítems salvo los `context_choice`. Idempotente. Vive en `pending/`.
- `content/__tests__/zhB1.test.ts` (13): estructura, validador sin problemas, densidad, velocidad, sólo
  palabras propias, escritura, camino propio y `languages.ts` sin B1, lecturas sin efecto en el A1/A2,
  pinyin para todo, corrección del servidor (y sin tonos = incorrecto), gramática por unidad, ids, SQL
  exactos.
- `supabase/tests/zhB1Content.test.mjs` (PGlite, 8): carga exacta, sin cambios de esquema, add-only,
  reaplicable, aborta si una fila difiere, invisible para la app, ítems fuera de los repasos y, en la base
  desechable, publicación idempotente que sólo cambia filas propias y las 120 lecciones jugadas con la
  corrección del servidor.

Para publicar (sesión principal): aplicar la carga, mover la publicación a `migrations/` y aplicarla, y
recién entonces sumar `'B1'` a los niveles del chino en `shared/languages.ts` (con build que traiga
`shared/zh-b1-readings.ts` y las tareas de escritura) y generar los audios.

## 7. Limitaciones y dudas para la revisión nativa

- Sin revisión nativa: tonos, naturalidad, registro y cultura (cada unidad lista sus dudas en `review.notes`).
- El pinyin encima se segmenta por palabra: en formas armadas como 听不懂 o 买不到 la app muestra 不 con su
  tono de diccionario (bù); el que se escribe acepta el átono. Sólo 来不及 / 来得及 vienen como unidad.
- Polifónicos nuevos declarados: 好 (爱好 hào), 为 (认为 wéi), 空 (空气 kōng); 种 (zhòng) y 着 (zhe)
  sólo con una lectura en el curso.
- Para no depender de caracteres no enseñados se evitaron algunas formas más naturales (辆 → 一个出租车,
  贵公司 → 你们公司, 此致敬礼 sólo mencionado).
