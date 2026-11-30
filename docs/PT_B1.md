# Portugués de Brasil B1 (pt-from-es: portugués para hispanohablantes)

Estado (2026-11-30, publicado): **en producción**. Carga `supabase/migrations/20270129120000_pt_b1.sql` y publicación `supabase/migrations/20270129120100_publish_pt_b1.sql`, aplicadas por psql (Session Pooler) con su fila de historial (`pt_b1`, `publish_pt_b1`). Audios subidos al bucket `tts`. La app ofrece A1–B1 (shared/languages.ts). Sin revisión de hablantes nativos (ver `review.notes`). Lo que sigue es el estado al terminar el contenido:

Estado (2026-11-30): **redactado y validado en local, sin publicar**. Carga
`supabase/migrations/20270129120000_pt_b1.sql` (unidades, palabras, lecciones y ejercicios sin publicar,
ítems en `draft`) y publicación `supabase/pending/20270129120100_publish_pt_b1.sql` (fuera de
`migrations/`: se mueve el día de publicar). Nada aplicado en producción, sin audios generados. Sin
revisión de hablantes nativos: las dudas están en el `review.notes` de cada unidad. Sigue al A1 y al A2
([PT_A1_A2.md](PT_A1_A2.md)); copia la estructura del español B1 ([ES_B1.md](ES_B1.md)).

Enfoque: el del español B1 y el del inglés B1 ([B1_EN.md](B1_EN.md)). PolyGo enseña, no certifica; el
MCER es una guía de nivel.

## 1. Reglas editoriales (no negociables)

- **Variante: portugués de Brasil** (ortografía del Acuerdo de 1990, léxico y registro brasileños):
  _você_ / _vocês_, _a gente_ (muy frecuente en el habla; _nós_ en lo formal), pronombre antes del
  verbo en el habla (_me formei_, _te mando_, _se cuida_), gerundio (_estou fazendo_, nunca _estou a
  fazer_), _o senhor / a senhora_ para lo formal. Nada de formas sólo europeas: _tu_ con verbo de segunda
  persona (_tu fazes_), _vós_, _estar a + infinitivo_, _autocarro, comboio, telemóvel, pequeno-almoço,
  casa de banho, ecrã, rapariga, propina (= matrícula), registo, facto, contacto, acção_. Léxico de Brasil:
  _ônibus, trem, celular, café da manhã, banheiro, tela, garota, time, academia, geladeira, cardápio_.
- **Idioma de apoyo: español neutro con tuteo** ([NEUTRAL_SPANISH.md](NEUTRAL_SPANISH.md)), igual que el
  A1/A2 de portugués en esta rama: títulos, objetivos, explicaciones, consignas, traducciones, preguntas
  de comprensión y tareas de escritura en español (puedes, tienes, elige; nada de voseo ni de _vosotros_;
  léxico latinoamericano general: celular, computadora, auto, autobús, apartamento). Las respuestas
  aceptadas pueden incluir variantes regionales (_remera, colectivo_) para no castigar a nadie.
- **Falsos amigos para hispanohablantes**: el eje del curso. Cada unidad trabaja los suyos en
  explicaciones y distractores (lista en §3). Ejemplos: _o sonho_ (sueño, lo que sueñas) / _o sono_
  (sueño, ganas de dormir); _mudar_ (cambiar) / _mudar de casa_ (mudarse); _o cargo_ (puesto); _a bolsa_
  (beca); _a promoção_ (ascenso u oferta); _a feira_ (mercado al aire libre); _cumprimentar_ (saludar);
  _o lixo_ (basura ≠ lujo); _o jornal_ (periódico); _a matéria_ (artículo); _salvar_ (guardar un
  archivo); _o prejuízo_ (pérdida ≠ prejuicio = _preconceito_); _desenhar_ (dibujar); _o time_ (equipo).
- **Contrastes de gramática con el español** (explicados, no sólo practicados):
  - Experiencia sin fecha: el portugués usa el **perfeito simple** (_Você já foi a Salvador?_, _Nunca
    comi acarajé_), no un tiempo compuesto. El **perfeito composto** (_tenho trabalhado muito_) es una
    acción repetida hasta ahora: equivale a «he estado trabajando / vengo trabajando», no a «he
    trabajado».
  - **Mais-que-perfeito composto** con _ter_ (_eu tinha saído_ = yo había salido); _haver_ sólo escrito.
  - **Futuro do subjuntivo** (sin equivalente vivo en español): _quando eu tiver_ (cuando tenga), _se
    você puder_ (si puedes), _assim que terminar_. Después de _quando / se / assim que / enquanto_ con
    valor futuro.
  - **Infinitivo pessoal** (_para a gente conversar_, _é importante vocês lerem_, _antes de saírem_).
  - _Se_ + imperfeito do subjuntivo + futuro do pretérito (_se eu tivesse, iria_), como en español.
  - _Pedir para_ + infinitivo en el habla (_ela pediu para eu ligar_) frente a _pediu que eu ligasse_.
- **Lugares variados de Brasil**: São Paulo, Rio de Janeiro, Salvador, Recife, Fortaleza, Belo Horizonte,
  Porto Alegre, Curitiba, Florianópolis, Manaus, Belém, Brasília, Ouro Preto, Paraty, Chapada Diamantina,
  Bonito, Lençóis Maranhenses. Cultura: Carnaval, Festa Junina, samba, forró, capoeira, feijoada, acarajé,
  pão de queijo, açaí, brigadeiro, o cafezinho, Pix, o «zap». Personajes ficticios con nombre de pila;
  ningún dato de contacto. Cifras en reales, sin inflación.
- **Nivel B1**: textos más largos y naturales que en A2 (diálogos de 6–9 líneas, lecturas de 5–8
  oraciones), conectores, opinión y argumentación simple, registro formal en correos y reclamos. Audio
  a velocidad 0.95 (`PT_B1_RATE`; A2: 0.9). El validador admite hasta 1.0 en el B1.

## 2. Estructura (igual que el español B1)

- 12 unidades (`content/pt/b1/unit01…12-*.ts`), 16–17 palabras cada una (validador: 14–20).
- 5 lecciones escritas por unidad + 5 repasos generados (`content/path.ts`) = 10 lecciones por unidad.
- Cada lección: objetivo, introducción con explicación y 2 ejemplos, 2 cierres, 8–10 ejercicios, al menos
  un `listen_choice`, los dos últimos de producción (`translate_write` o `short_answer`).
- Cada unidad: 4–5 estímulos (`dialogue` / `reading`, ids `pt.stim.b1-uN-…`) con 2–3 preguntas
  `context_choice` cada uno, gramática con 3 ejemplos, `review.status: 'draft'` y notas de revisión.
- Una tarea de escritura guiada por unidad (`pt.b1.wt.…`) al terminar la L5 (`pt-b1-uNN-l05`), y tres
  libres al terminar el repaso final de U4, U8 y U12 (`pt-b1-u04-final`, `-u08-final`, `-u12-final`).
- Vocabulario: todo el portugués usa lo enseñado antes (piloto A1, A1 U13–U16, A2 y las unidades B1
  anteriores), las palabras ya introducidas en la unidad, los nombres declarados o el **apoyo** de la
  unidad (`support`, máximo 90 formas: conjugaciones nuevas del subjuntivo, del futuro, etc. que se
  muestran sin ser palabras objetivo). Lo comprueba `content/pt-checks.ts`.

Camino propio, como el español B1: `content/pt-course.ts` → `PT_B1`, `PT_LEVELS` y `PT_B1_PATH`, fuera
de `PT_PATH` (la carga y la publicación del A1/A2 no cambian; la nivelación, el onboarding, Ranked y
`shared/languages.ts` siguen con A1/A2: la app no muestra el B1 hasta publicarlo).

## 3. Unidades

Formato de cada palabra: texto · traducción. Lo ya enseñado en A1/A2 (_já, ainda não, acho que,
concordo, vale a pena, se der, a reunião, o chefe, a vaga, o currículo, a entrevista, consertar,
resolver, a reclamação, baixar, o aplicativo, a senha, apagar, a tela, me formei, pretendo, costumava,
de repente, enquanto, então, no final…_) no se repite: se usa libremente.

### U1 · Experiencias de vida («Experiências de vida») 🌍

- **Gramática**: el perfeito para la experiencia (_Você já foi a Salvador? Já comi acarajé várias
  vezes. Nunca andei de avião._); _já, nunca, ainda não, alguma vez_; perfeito (hecho con fecha) e
  imperfeito (escena, costumbre) en repaso; **perfeito composto** (_tenho feito, tenho estudado_) =
  acción repetida hasta ahora, falso amigo del «he hecho» español.
- **Objetivo**: hablar de experiencias de vida, preguntar si alguien alguna vez hizo algo, contar cuándo
  pasó y decir qué vienes haciendo últimamente.
- **Palabras**: a experiência · la experiencia; pela primeira vez · por primera vez; várias vezes ·
  varias veces; alguma vez · alguna vez; na vida · en la vida; inesquecível · inolvidable; o sonho · el
  sueño (lo que sueñas, una ilusión); realizar um sonho · cumplir un sueño; experimentar · probar
  (comida, ropa, algo nuevo); o exterior · el extranjero; a língua · la lengua, el idioma; tenho feito ·
  he estado haciendo; tenho estudado · he estado estudiando; me surpreendeu · me sorprendió;
  emocionante · emocionante (cognado: va con traducción ampliada «emocionante, que da emoción»);
  nunca mais · nunca más.
- **Falsos amigos**: _experimentar_ (probar), _o sonho / o sono_, _tenho feito_ ≠ «he hecho», _a
  língua_ (también lengua del cuerpo).
- **Estímulos**: entrevista de radio a una viajera de Recife (audio); publicación «Coisas que fiz antes
  dos 30» (lectura); conversación en una fiesta en Belo Horizonte (audio); correo a una amiga desde
  Salvador (lectura).
- **Escritura**: `pt.b1.wt.experiencia` «Una experiencia inolvidable» (perfeito + já / nunca / pela
  primeira vez).

### U2 · Hábitos y pasatiempos («Hábitos e passatempos») 🎨

- **Gramática**: _costumar_ en presente (_costumo correr de manhã_); _estar + gerúndio_ (Brasil);
  _andar + gerúndio_ (últimamente: _ando dormindo pouco_); _continuar + gerúndio_; _parar de, voltar a,
  começar a_ + infinitivo; _faz / há + tiempo + que_ (repaso: _faz dois anos que toco violão_).
- **Objetivo**: hablar de costumbres y pasatiempos, decir desde cuándo haces algo y qué dejaste o
  volviste a hacer.
- **Palabras**: o passatempo · el pasatiempo; costumo · suelo; ando · últimamente estoy (+ gerundio);
  continuo · sigo; parei de · dejé de; voltei a · volví a; comecei a · empecé a; treinar · entrenar; a
  corrida · la carrera (correr); a natação · la natación; desenhar · dibujar; o costume · la costumbre;
  o time · el equipo; entediado · aburrido; relaxar · relajarse; me inscrevi · me inscribí; o violão ·
  la guitarra (criolla).
- **Falsos amigos**: _desenhar_ (dibujar ≠ diseñar), _o violão_ (≠ violín), _o time_ (equipo),
  _ando + gerúndio_, _a corrida_ (también «viaje en taxi/app»), _relaxar_ sin «se».
- **Estímulos**: dos amigos en Porto Alegre hablan de la academia (audio); anuncio de un centro cultural
  en Curitiba (lectura); entrevista a una corredora de Florianópolis (audio); foro «Que passatempo você
  começou este ano?» (lectura).
- **Escritura**: `pt.b1.wt.passatempo` «Tu pasatiempo» (costumo, faz … que, estar / andar + gerúndio).

### U3 · Anécdotas («Histórias») 😅

- **Gramática**: **mais-que-perfeito composto** (_tinha + particípio_: _quando cheguei, o ônibus já
  tinha saído_); narración con perfeito (hechos) e imperfeito (escena); conectores de relato: _naquele
  momento, finalmente, assim que, logo depois_ (+ repaso de _de repente, então, no final_); _aí_
  coloquial.
- **Objetivo**: contar una anécdota en orden, decir qué ya había pasado antes y reaccionar a la historia
  de otra persona.
- **Palabras**: a história · la historia; esquecer · olvidar; tinha esquecido · había olvidado; tinha
  saído · había salido; me dei conta · me di cuenta; naquele momento · en ese momento; finalmente · por
  fin; assim que · en cuanto, apenas; logo depois · justo después; errar · equivocarse; o susto · el
  susto; rir · reírse; a surpresa · la sorpresa; com vergonha · avergonzado, con vergüenza; pagar mico ·
  hacer el ridículo; engraçado · gracioso, chistoso; aconteceu comigo · me pasó.
- **Falsos amigos**: _engraçado_ (gracioso), _esquecer_ sin «se» (_esqueci a chave_), _rir_ sin «se»,
  _errar_ (equivocarse, no sólo errar el tiro), _logo_ (enseguida, no «luego» = _depois_).
- **Estímulos**: anécdota en el metrô de São Paulo (audio); mensaje «Você não vai acreditar no que
  aconteceu» (lectura); dos colegas en Fortaleza se cuentan un susto (audio); relato de una boda en
  Ouro Preto (lectura).
- **Escritura**: `pt.b1.wt.historia` «Una anécdota graciosa» (tinha + particípio + conectores).

### U4 · Planes y metas («Planos e metas») 🎯

- **Gramática**: **futuro do presente** (regular: _terei, poderei_; irregulares _farei, trarei_; _direi_
  en apoyo) frente a _ir + infinitivo_ (el futuro del habla); **futuro do subjuntivo** en oraciones de
  tiempo y condición: _quando eu tiver, quando terminar, assim que puder, se eu conseguir_; _daqui a_ +
  tiempo.
- **Objetivo**: hablar de metas y planes, decir qué harás cuando algo pase y en cuánto tiempo.
- **Palabras**: o objetivo · el objetivo; a meta · la meta; conseguir · lograr; economizar · ahorrar;
  mudar de casa · mudarse; planejar · planear; farei · haré; trarei · traeré; terei · tendré; poderei ·
  podré; quando eu tiver · cuando tenga; quando terminar · cuando termine; se eu conseguir · si logro;
  daqui a · dentro de (tiempo); algum dia · algún día; o projeto · el proyecto; o futuro · el futuro.
- **Falsos amigos**: _mudar_ (cambiar) / _mudar de casa_ (mudarse); _conseguir_ + infinitivo (lograr:
  _consegui terminar_); el futuro do subjuntivo donde el español pone presente de subjuntivo o
  indicativo (_quando eu tiver_ = cuando tenga; _se você puder_ = si puedes).
- **Estímulos**: una pareja de Brasília planea mudarse (audio); lista de propósitos de año nuevo
  (lectura); orientadora y estudiante hablan de metas (audio); publicación «Daqui a cinco anos…»
  (lectura).
- **Escritura**: `pt.b1.wt.metas` «Tus metas» (futuro + quando / se + futuro do subjuntivo). Libre al
  final de la unidad: `pt.b1.wt.daqui-a-dez-anos` «Tu vida dentro de diez años».

### U5 · Trabajo y estudios («Trabalho e estudos») 💼

- **Gramática**: **presente do subjuntivo** (desde la forma de _eu_: _falo → fale, faço → faça, tenho →
  tenha_; irregulares _seja, esteja, vá, saiba, queira, dê, haja_) con deseo y necesidad: _quero que,
  espero que, é importante que, é preciso que_; un solo sujeto → infinitivo (_quero trabalhar_, _é
  importante chegar cedo_). Correo formal: _Prezado(a)…, venho por meio deste e-mail…, Atenciosamente_;
  _o senhor / a senhora_.
- **Objetivo**: postularse a un puesto o a una beca, presentarse en una entrevista y escribir un correo
  formal.
- **Palabras**: quero que · quiero que; espero que · ojalá que, espero que; é importante que · es
  importante que; é preciso que · es necesario que; o cargo · el puesto; se candidatar · postularse; o
  cliente · el cliente; demitir · despedir; pedir demissão · renunciar; a bolsa de estudos · la beca; o
  prazo · el plazo, la fecha límite; o turno · el turno; a promoção · el ascenso; o expediente · el
  horario de trabajo; prezado · estimado; atenciosamente · atentamente.
- **Falsos amigos**: _o cargo_ (puesto), _a bolsa_ (beca; también cartera), _a promoção_ (ascenso u
  oferta), _o expediente_ (horario laboral), _demitir_ (despedir ≠ dimitir: _pedir demissão_), _o
  prazo_ (plazo), _a vaga_ (repaso).
- **Estímulos**: anuncio de trabajo en un hotel de Salvador (lectura); entrevista de trabajo en São Paulo
  (audio); correo de una jefa al equipo en Recife (lectura); dos estudiantes hablan de una beca (audio).
- **Escritura**: `pt.b1.wt.candidatura` «Un correo formal para postularte» (prezado, venho por meio
  deste, espero que, atenciosamente).

### U6 · Viajes y cultura («Viagens e cultura») 🧳

- **Gramática**: subjuntivo para recomendar (_recomendo que, sugiro que, é melhor que_ + presente do
  subjuntivo); **se / quando + futuro do subjuntivo** con imperativo (_se você for a Salvador, prove o
  acarajé_; _se puder, leve protetor_); imperativo con _você_ (_leve, experimente, não deixe_).
- **Objetivo**: recomendar lugares y costumbres a un visitante, resolver un retraso o una cancelación y
  comportarse con cortesía en otra cultura.
- **Palabras**: recomendo que · te recomiendo que; sugiro que · sugiero que; é melhor que · es mejor
  que; a tradição · la tradición; o destino · el destino; a hospedagem · el alojamiento; o passeio · el
  paseo, la excursión; o atraso · el retraso; a reserva · la reserva; a feira · el mercado (al aire
  libre); o artesanato · las artesanías; pechinchar · regatear; educado · cortés, amable; grosseiro ·
  grosero; cumprimentar · saludar; se você for · si vas; se puder · si puedes.
- **Falsos amigos**: _a feira_ (mercado; _segunda-feira_), _cumprimentar_ (saludar ≠ cumplimentar),
  _educado_ (cortés), _o passeio_ (excursión), _se você for_ (si vas: futuro do subjuntivo de _ir_ y
  _ser_).
- **Estímulos**: guía de Salvador para visitantes (lectura); en el mostrador del aeropuerto de Manaus:
  vuelo con retraso (audio); amigos de Belém y de Porto Alegre comparan costumbres (audio); publicación
  «Cinco coisas que você não deve fazer no Brasil» (lectura).
- **Escritura**: `pt.b1.wt.conselhos-viagem` «Consejos para un visitante» (recomendo que + subjuntivo,
  se você for…).

### U7 · Salud y bienestar («Saúde e bem-estar») 🧘

- **Gramática**: **futuro do pretérito** para aconsejar (_deveria, seria melhor, no seu lugar eu
  faria…_; en el habla también _eu ia_); subjuntivo con sentimientos (_fico feliz que, tenho medo que,
  me preocupa que_ + subjuntivo); _quanto mais… mais_, _cada vez mais_.
- **Objetivo**: dar y pedir consejos de salud, hablar del estrés y de hábitos sanos y reaccionar con
  emoción a lo que cuenta otra persona.
- **Palabras**: deveria · deberías, debería; no seu lugar · en tu lugar; seria melhor · sería mejor;
  fico feliz que · me alegra que; tenho medo que · tengo miedo de que; a saúde · la salud; o estresse ·
  el estrés; saudável · sano, saludable; o exercício · el ejercicio; se cuidar · cuidarse; emagrecer ·
  adelgazar, bajar de peso; esgotado · agotado; o bem-estar · el bienestar; quanto mais · cuanto más; o
  sono · el sueño (ganas de dormir, descanso); a alimentação · la alimentación; o hábito · el hábito.
- **Falsos amigos**: _o sono / o sonho_ (U1), _esgotado_ (agotado; también «agotado» de stock), _a
  academia_ (gimnasio, repaso), _engordar / emagrecer_, _exquisito_ ≠ _esquisito_ (repaso).
- **Estímulos**: consulta con una nutricionista en Belo Horizonte (audio); artículo «Como dormir melhor»
  (lectura); amigas hablan del estrés en el trabajo (audio); mensaje de ánimo a un amigo (lectura).
- **Escritura**: `pt.b1.wt.conselhos-saude` «Consejos para un amigo estresado» (deveria, no seu lugar,
  fico feliz que…).

### U8 · Tecnología y comunicación («Tecnologia e comunicação») 📱

- **Gramática**: relativos (_que, quem_ con preposición, _onde, o que, o qual / a qual_); subjuntivo en
  la relativa de algo que no se conoce (_procuro um aplicativo que seja simples_) frente a indicativo
  (_tenho um aplicativo que é ótimo_); **infinitivo pessoal** (_é importante vocês atualizarem; para a
  gente conversar; antes de vocês saírem_).
- **Objetivo**: describir apps y aparatos, pedir ayuda técnica y hablar de las redes sociales.
- **Palabras**: tudo o que · todo lo que; o qual · el cual; o usuário · el usuario; as redes sociais ·
  las redes sociales; postar · publicar (en redes); compartilhar · compartir; a curtida · el «me
  gusta»; o seguidor · el seguidor; a videochamada · la videollamada; o arquivo · el archivo; a bateria ·
  la batería; carregar · cargar; atualizar · actualizar; salvar · guardar (un archivo); o link · el
  enlace; o comentário · el comentario; o aparelho · el aparato, el dispositivo.
- **Falsos amigos**: _salvar_ (guardar ≠ rescatar sólo), _carregar_ (cargar y llevar), _o aparelho_,
  _curtir_ (disfrutar y dar «me gusta»), _o celular / a tela_ (repaso).
- **Estímulos**: soporte técnico por teléfono (audio); reseña de una app para aprender idiomas (lectura);
  dos hermanos discuten sobre las redes en Campinas (audio); instrucciones para una videollamada
  (lectura).
- **Escritura**: `pt.b1.wt.aplicativo` «Recomienda una app» (relativos + infinitivo pessoal). Libre al
  final de la unidad: `pt.b1.wt.tecnologia` «La tecnología en tu vida».

### U9 · Medio ambiente y sociedad («Meio ambiente e sociedade») ♻️

- **Gramática**: **voz pasiva** con _ser_ + participio (_o parque foi criado em 1990_); _se_ pasivo e
  impersonal (_aqui se recicla tudo; vendem-se_ en carteles, _se vende_ / _vende-se_ en el habla); opinión
  negada con subjuntivo (_não acho que seja, duvido que, não acredito que_ + subjuntivo) frente a _acho
  que_ + indicativo.
- **Objetivo**: hablar de problemas del medio ambiente y de la comunidad, explicar qué se hace para
  resolverlos y dar una opinión matizada.
- **Palabras**: o meio ambiente · el medio ambiente; a natureza · la naturaleza; a reciclagem · el
  reciclaje; o lixo · la basura; jogar fora · tirar (a la basura); a coleta seletiva · la recolección
  selectiva, la separación de residuos; a poluição · la contaminación; poluir · contaminar; a energia ·
  la energía; o plástico · el plástico; a floresta · el bosque, la selva; as mudanças climáticas · el
  cambio climático; desperdiçar · desperdiciar; o voluntário · el voluntario; a comunidade · la
  comunidad; não acho que · no creo que; duvido que · dudo que.
- **Falsos amigos**: _o lixo_ (basura ≠ lujo = _luxo_), _jogar fora_ (tirar ≠ jugar), _a poluição_
  (contaminación), _contaminar_ (en portugués es sobre todo infectar).
- **Estímulos**: programa de radio sobre reciclaje en Curitiba (audio); cartel de una jornada de
  voluntarios en una playa de Florianópolis (lectura); vecinos discuten la contaminación de un río
  (audio); artículo sobre una feria sin plástico en São Paulo (lectura).
- **Escritura**: `pt.b1.wt.bairro` «Tu barrio y el medio ambiente» (se + verbo, voz pasiva, não acho
  que).

### U10 · Noticias y medios («Notícias e mídia») 📰

- **Gramática**: **discurso indireto**: _disse que / explicou que / contou que_ + cambio de tiempo (_é →
  era, vai → ia, vai fazer → ia fazer, fará → faria_); _perguntou se / onde…_; _pediu para_ + infinitivo
  (pessoal) en el habla (_pediu para eu ligar_) y _pediu que_ + subjuntivo en lo formal (sólo
  reconocer); _segundo, de acordo com_.
- **Objetivo**: contar una noticia, transmitir lo que dijo o preguntó otra persona y hablar de los
  medios que consultas.
- **Palabras**: as notícias · las noticias; o jornal · el periódico, el noticiero; a matéria · el
  artículo, la nota; o jornalista · el periodista; a manchete · el titular; a reportagem · el reportaje;
  explicou que · explicó que; contou que · contó que; perguntou se · preguntó si; pediu para · pidió que;
  segundo · según; de acordo com · de acuerdo con; ocorrer · ocurrir; o incêndio · el incendio; a
  tempestade · la tormenta; o governo · el gobierno; a testemunha · el testigo, la testigo.
- **Falsos amigos**: _o jornal_ (periódico ≠ jornal), _a matéria_ (artículo; también asignatura),
  _segundo_ (según y segundo), _a testemunha_ (siempre femenino).
- **Estímulos**: noticia de radio sobre una tormenta en Recife (audio); titulares del día (lectura); una
  testigo habla con un periodista en Belém (audio); mensaje que resume una reunión (lectura).
- **Escritura**: `pt.b1.wt.recado` «Lo que te dijeron» (discurso indireto).

### U11 · Opiniones y relaciones («Opiniões e relações») 💬

- **Gramática**: hipótesis irreal: _se_ + **imperfeito do subjuntivo** + futuro do pretérito (_se eu
  tivesse, se eu pudesse, se fosse_ + _iria, faria, seria_), con las formas más frecuentes; argumentar,
  acordar y discrepar (_ser contra, por um lado / por outro lado, em compensação_).
- **Objetivo**: dar una opinión con argumentos, aceptar o rechazar la de otro con cortesía e imaginar
  situaciones hipotéticas.
- **Palabras**: a discussão · la discusión; a vantagem · la ventaja; a desvantagem · la desventaja; ser
  contra · estar en contra; por um lado · por un lado; por outro lado · por otro lado; em compensação ·
  en cambio; se eu tivesse · si tuviera; se eu pudesse · si pudiera; se fosse · si fuera; iria · iría;
  faria · haría; a amizade · la amistad; a confiança · la confianza; o respeito · el respeto; o namoro ·
  el noviazgo; brigar · pelear.
- **Falsos amigos**: _ser contra_ (≠ «estar en contra»), _brigar_ (pelear), _o namoro / namorar_, _a
  discussão_ (discusión y debate), _em compensação_ (en cambio ≠ compensación).
- **Estímulos**: debate en clase sobre trabajar desde casa (audio); carta a una columna de consejos
  (lectura); amigos imaginan qué harían con un premio (audio); foro «Morar na cidade ou no interior?»
  (lectura).
- **Escritura**: `pt.b1.wt.opiniao` «Tu opinión» (por um lado / por outro lado, se eu tivesse…).

### U12 · Problemas y soluciones («Problemas e soluções») 🛠️

- **Gramática**: conectores de causa, consecuencia y concesión: _já que, portanto, apesar de_;
  **embora + subjuntivo** (≠ «aunque» + indicativo: _embora seja caro_ = aunque es caro); _mesmo que_ +
  subjuntivo; probabilidad (_talvez + subjuntivo, provavelmente, pode ser que_ + subjuntivo); la
  reclamación formal (_venho por meio desta reclamar…, solicito o reembolso_).
- **Objetivo**: explicar un problema, presentar una reclamación formal y negociar una solución.
- **Palabras**: embora · aunque; já que · ya que; portanto · por lo tanto; apesar de · a pesar de;
  mesmo que · aun si, aunque sea; talvez · tal vez, quizás; provavelmente · probablemente; pode ser que
  · puede ser que; a solução · la solución; o reembolso · el reembolso; a garantia · la garantía; o
  técnico · el técnico; danificado · dañado; o defeito · el defecto, la falla; o atendimento ao cliente
  · el servicio al cliente; o prejuízo · la pérdida, el perjuicio; o barulho · el ruido.
- **Falsos amigos**: _embora_ (aunque; _ir embora_ = irse), _o prejuízo_ (pérdida ≠ prejuicio =
  _preconceito_), _o defeito_, _o barulho_ (ruido ≠ barullo).
- **Estímulos**: llamada al servicio al cliente por una lavadora dañada (audio); correo de reclamo a una
  pousada (lectura); vecinos buscan una solución al ruido (audio); respuesta de una tienda con un
  reembolso (lectura).
- **Escritura**: `pt.b1.wt.reclamacao` «Una reclamación formal» (conectores + reclamo formal). Libre al
  final de la unidad: `pt.b1.wt.problema-resolvido` «Un problema que resolviste».

## 4. Resultado

- 12 unidades, 120 lecciones (60 escritas + 60 generadas), 202 palabras, 1200 ejercicios (600 escritos:
  129 `fill_blank`, 141 `context_choice`, 102 `translation_choice`, 60 `listen_choice`, 60
  `translate_write`, 60 `short_answer`, 30 `match_pairs`, 18 `order_words`), 48 estímulos (24 audios y
  24 textos), 15 tareas de escritura (12 guiadas + 3 libres) y 267 formas de apoyo.
- Cambio respecto del plan: en U3, _finalmente_ ya era la traducción de _no final_ (A2): se enseña
  _até que enfim_ · ¡por fin! (los conectores de la escritura siguen aceptando _finalmente_). En U10, _de
  acordo com_ se traduce sólo «de acuerdo con» (para no repetir «según» de _segundo_); en U12, _mesmo que_
  · «aun si».
- Registro de ids: 953 ítems nuevos (`npm run content:ids`). Publicación: 812 ítems activos y 141
  `context_choice` en draft (D4).
- Validación: `content/pt-checks.ts` da 0 problemas en A1 U13–U16, A2 y B1 y en la escritura;
  `content/__tests__/ptB1.test.ts` (incluye el español neutro sin voseo del apoyo);
  `supabase/tests/ptB1Content.test.mjs` (PGlite): add-only, reaplicable, nada visible antes de publicar,
  publicación idempotente y las 120 lecciones jugadas con la corrección del servidor.
- Redacción en paralelo (2 unidades por redactor). Cada unidad lleva en `review.notes` 11–13 dudas
  numeradas para la revisión nativa.
- Pendiente (sesión principal): aplicar la carga y la publicación en producción, generar los audios
  (`npm run tts`), abrir el B1 de portugués en `shared/languages.ts` y build de la app (escritura B1).
