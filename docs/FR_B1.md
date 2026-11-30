# Francés B1 (francés para hispanohablantes)

Estado (2026-11-30, publicado): **en producción**. Carga `supabase/migrations/20270127120000_fr_b1.sql` y publicación `supabase/migrations/20270127120100_publish_fr_b1.sql`, aplicadas por psql (Session Pooler) con su fila de historial (`fr_b1`, `publish_fr_b1`). Audios subidos al bucket `tts`. La app ofrece A1–B1 (shared/languages.ts). Sin revisión de hablantes nativos (ver `review.notes`). Lo que sigue es el estado al terminar el contenido:

Estado (2026-11-30): **implementado y validado en local**, rama `content/b1-fr`. Nada se aplicó en
producción. Carga sin publicar `supabase/migrations/20270127120000_fr_b1.sql` (ítems en `draft`) y
publicación aparte `supabase/pending/20270127120100_publish_fr_b1.sql`. Sin revisión de hablantes
nativos: las dudas están en el `review.notes` de cada unidad. Sigue al A1 y al A2 completos y publicados
([FR_A1_A2.md](FR_A1_A2.md)). La app no muestra el B1 hasta que se publique y se agregue el nivel en
`shared/languages.ts` (decisión aparte).

Enfoque: el del español B1 ([ES_B1.md](ES_B1.md)) y el del francés A1/A2. PolyGo enseña, no certifica;
el MCER (y los referenciales del DELF B1) son una guía de nivel.

## 1. Reglas editoriales (no negociables)

- **Variante: francés estándar de Francia (FR-FR)**, registro neutro. Lo coloquial (_on_ por _nous_,
  la caída del _ne_ en lo oral, _ça_ por _cela_, _sympa_, _bises_) se marca como tal en las
  explicaciones. Registro formal (_vous_, _Madame, Monsieur_, _Cordialement_, _Je vous prie d'agréer…_)
  en correos y reclamos.
- **Idioma de apoyo: español neutro con tú** ([NEUTRAL_SPANISH.md](NEUTRAL_SPANISH.md)), como el resto
  del curso de francés en esta rama: títulos, objetivos, explicaciones, consignas, traducciones,
  preguntas de comprensión y tareas de escritura. Nada de voseo (vos, tenés, sos, mirá) ni de vosotros.
  Léxico latinoamericano general que ya usa el curso: computadora, celular, auto, apartamento,
  autobús, manejar, lindo, mesero, boleto.
- **Ortografía del francés**: apóstrofo recto (`'`), sin espacio antes de `?` y `!` (convención de la
  app, como el A1/A2), mayúsculas acentuadas cuando corresponde (_À mon avis_, _Était-ce…_).
- **Lugares francófonos variados**, con Francia muy presente: París, Lyon, Marsella, Burdeos, Toulouse,
  Lille, Nantes, Estrasburgo, Niza, Montpellier, Bretaña, Provenza, Alsacia; y Bruselas, Ginebra,
  Montreal, Quebec, Dakar, la Martinica. Personajes ficticios con nombre de pila; ningún dato de
  contacto. Cifras en euros, sin inflación.
- **Nivel B1**: textos más largos y naturales que A2 (diálogos de 6–9 líneas, lecturas de 5–8
  oraciones), conectores, opinión y argumentación simple, registro formal en correos y reclamos. Audio a
  velocidad 0.95 (A2: 0.9).

## 2. Estructura (igual que el A1/A2 y que el español B1)

- 12 unidades (`content/fr/b1/unit01…12-*.ts`), 17 palabras cada una (validador: 14–20).
- 5 lecciones escritas por unidad + 5 repasos generados (`content/path.ts`) = 10 lecciones por unidad.
- Cada lección: objetivo, introducción con explicación y 2 ejemplos, 2 cierres («Puedes…»),
  8–10 ejercicios, al menos un `listen_choice`, los dos últimos de producción (`translate_write` o
  `short_answer`).
- Cada unidad: 4–5 estímulos (`dialogue` / `reading`) con 2–3 preguntas `context_choice` cada uno
  (ids `fr.stim.b1-uN-…`), gramática con 3 ejemplos, `review.status: 'draft'` y notas de revisión.
- Una tarea de escritura guiada por unidad (`fr.b1.wt.…`) al terminar la L5, y tres libres al terminar
  el repaso final de U4, U8 y U12.
- Vocabulario: todo el francés usa lo enseñado antes (A1, A2 y las unidades B1 anteriores), las palabras
  ya introducidas en la unidad, los nombres declarados o el **apoyo** de la unidad (`support`, máximo
  90 formas: las conjugaciones nuevas del subjuntivo, del futuro, etc. que se muestran sin ser palabras
  objetivo). Lo comprueba `content/fr-checks.ts`, que además exige para el B1 8–10 ejercicios por
  lección y 4–5 estímulos por unidad con 2–3 preguntas cada uno.

Camino propio, como el español B1: `content/fr-course.ts` → `FR_B1`, `FR_LEVELS` y `FR_B1_PATH`, fuera
de `FR_PATH` (la carga y la publicación del A1/A2 no cambian; la nivelación y Ranked siguen con A1/A2).

## 3. Unidades

Formato de cada palabra: texto · traducción. Lo ya enseñado en A1/A2 (_à mon avis, je pense que, donc,
pourtant, enfin, il dit que, elle m'a dit que, le problème, la solution, rembourser, l'avantage,
l'inconvénient, je dois, il faut, depuis, j'irai, je ferai, il y aura, j'étais, il y avait, déjà, pas
encore, ne… jamais_…) no se repite como palabra: se usa libremente.

### U1 · Experiencias de vida («Expériences de vie») 🌍

- **Gramática**: passé composé ampliado: participios irregulares (_vécu, connu, écrit, appris, mis,
  ouvert, été, eu_); _déjà_ / _jamais_ / _pas encore_ con el passé composé para la experiencia
  (_Tu es déjà allé au Québec? — Non, je n'y suis jamais allé._); diferencia con el español: el francés
  usa el passé composé tanto para «¿alguna vez has…?» como para «fui en 2023»; _une fois, plusieurs
  fois_.
- **Objetivo**: hablar de experiencias de vida, preguntar a alguien si alguna vez hizo algo y contar
  cuándo pasó.
- **Palabras**: l'expérience · la experiencia; pour la première fois · por primera vez; une fois · una
  vez; plusieurs fois · varias veces; de ma vie · en mi vida; j'ai vécu · viví; j'ai connu · conocí;
  j'ai écrit · escribí; j'ai appris · aprendí; j'ai goûté · probé (comida); j'ai ouvert · abrí; j'ai
  mis · puse; inoubliable · inolvidable; la langue · el idioma; le rêve · el sueño; réaliser un rêve ·
  cumplir un sueño; ça m'a surpris · me sorprendió.
- **Estímulos**: entrevista de radio a una viajera de Lyon (audio); publicación «Ce que j'ai fait avant
  30 ans» (lectura); conversación en una fiesta en Montreal (audio); correo a una amiga desde
  Marsella (lectura).
- **Escritura**: «Una experiencia inolvidable» (passé composé + marcas de tiempo).

### U2 · Hábitos y pasatiempos («Habitudes et loisirs») 🎨

- **Gramática**: _avoir l'habitude de_ + infinitivo; _ça fait_ + tiempo + _que_ (= _depuis_);
  _arrêter de, se mettre à, continuer à_ + infinitivo; _venir de_ + infinitivo (pasado reciente);
  el pronombre _en_ con actividades (_du sport? J'en fais tous les jours_).
- **Objetivo**: hablar de costumbres y pasatiempos, decir cuánto tiempo hace que haces algo y qué
  dejaste o empezaste a hacer.
- **Palabras**: le loisir · el pasatiempo; avoir l'habitude de · acostumbrar; ça fait… que · hace…
  que; j'ai arrêté de · dejé de; je me suis mis à · empecé a; je continue à · sigo; je viens de ·
  acabo de; s'entraîner · entrenar; la salle de sport · el gimnasio; courir · correr; nager · nadar;
  peindre · pintar; la randonnée · el senderismo; s'ennuyer · aburrirse; se détendre · relajarse;
  l'équipe · el equipo; s'inscrire · inscribirse.
- **Estímulos**: dos amigos en Toulouse hablan del gimnasio (audio); anuncio de una casa de la cultura
  en Nantes (lectura); entrevista a una corredora de Burdeos (audio); foro «Quel loisir as-tu commencé
  cette année?» (lectura).
- **Escritura**: «Mi pasatiempo» (ça fait… que, avoir l'habitude de).

### U3 · Anécdotas («Anecdotes») 😅

- **Gramática**: plus-que-parfait (_j'avais oublié, il était déjà parti_); narración con passé composé
  (hechos) e imparfait (escena), repaso y ampliación; conectores de relato: _à ce moment-là,
  finalement, dès que_, _soudain_ y _alors_ (repaso).
- **Objetivo**: contar una anécdota en orden, decir qué ya había pasado antes y reaccionar a la
  historia de otra persona.
- **Palabras**: l'anecdote · la anécdota; raconter · contar; l'histoire · la historia; oublier ·
  olvidar; j'avais oublié · había olvidado; il était parti · se había ido; se rendre compte · darse
  cuenta; à ce moment-là · en ese momento; finalement · al final; dès que · en cuanto; se tromper ·
  equivocarse; la frayeur · el susto; rire · reírse; la surprise · la sorpresa; il m'est arrivé · me
  pasó; avoir honte · tener vergüenza; gêné · incómodo.
- **Estímulos**: anécdota en el metro de París (audio); mensaje «Tu ne vas pas croire ce qui m'est
  arrivé» (lectura); dos colegas en Lille se cuentan un susto (audio); relato de una boda en Bretaña
  (lectura).
- **Escritura**: «Una anécdota graciosa» (plus-que-parfait + conectores).

### U4 · Planes y metas («Projets et objectifs») 🎯

- **Gramática**: futur simple con irregulares (_j'aurai, je pourrai, je saurai, je verrai, je devrai_;
  repaso de _j'irai, je ferai, je serai, je viendrai_); _quand_ + futur (_quand j'aurai de l'argent_):
  diferencia con el español, que usa subjuntivo (cuando tenga); _dans_ + tiempo; _aller_ +
  infinitivo (repaso).
- **Objetivo**: hablar de metas y planes a futuro, decir qué harás cuando algo pase y en cuánto tiempo.
- **Palabras**: l'objectif · el objetivo; le but · la meta; atteindre · alcanzar; économiser · ahorrar;
  déménager · mudarse; j'aurai · tendré; je pourrai · podré; je saurai · sabré; je verrai · veré; je
  devrai · deberé; quand j'aurai · cuando tenga; quand je finirai · cuando termine; un jour · algún
  día; le projet · el proyecto; l'avenir · el futuro; changer de vie · cambiar de vida; le permis de
  conduire · la licencia de conducir.
- **Estímulos**: una pareja de Estrasburgo planea mudarse (audio); lista de propósitos de año nuevo
  (lectura); orientadora y estudiante hablan de metas (audio); publicación «Dans cinq ans…» (lectura).
- **Escritura**: «Tus metas» (futur + quand + futur). Libre al final de la unidad: «Tu vida dentro de
  diez años».

### U5 · Trabajo y estudios («Travail et études») 💼

- **Gramática**: subjonctif présent (formación: raíz de _ils_ + _-e, -es, -e, -ions, -iez, -ent_;
  irregulares frecuentes _sois, aie, fasse, aille, puisse, sache_) con voluntad y necesidad: _je veux
  que, il faut que, il est important que, je souhaite que_; _je veux_ + infinitivo cuando el sujeto es
  el mismo; correo formal (_Madame, Monsieur, Je vous écris pour…, Cordialement_); _vous_ en el
  trabajo.
- **Objetivo**: postularse a un puesto, presentarse en una entrevista y escribir un correo formal.
- **Palabras**: je veux que · quiero que; il faut que · es necesario que; il est important que · es
  importante que; je souhaite que · deseo que; le patron · el jefe; le poste · el puesto; postuler ·
  postularse; embaucher · contratar; la candidature · la candidatura; la bourse · la beca; le client ·
  el cliente; je vous écris pour · le escribo para; cordialement · saludos cordiales; la date limite ·
  la fecha límite; démissionner · renunciar; la promotion · el ascenso; les études · los estudios.
- **Estímulos**: oferta de trabajo en Lyon (lectura); entrevista de trabajo (audio); correo de una jefa
  al equipo (lectura); dos estudiantes hablan de una beca (audio).
- **Escritura**: «Un correo formal para postularte a un trabajo».

### U6 · Viajes y cultura («Voyages et culture») 🧳

- **Gramática**: aconsejar y recomendar: _je te conseille de_ + infinitivo, _il vaut mieux que_ +
  subjonctif (_il vaut mieux que tu réserves_); _si_ + presente + imperativo o futuro (repaso y
  ampliación); imperativo con pronombres (_goûte-le, vas-y, n'y va pas_).
- **Objetivo**: recomendar lugares y costumbres a un visitante, resolver un retraso o una cancelación y
  comportarte con cortesía en otra cultura.
- **Palabras**: je te conseille de · te aconsejo; je te recommande · te recomiendo; il vaut mieux que ·
  es mejor que; la tradition · la tradición; la destination · el destino; l'hébergement · el
  alojamiento; la visite guidée · la visita guiada; le retard · el retraso; annuler · cancelar; la
  réservation · la reserva; le marché · el mercado; l'artisanat · la artesanía; le monument · el
  monumento; poli · educado; impoli · maleducado; saluer · saludar; la bise · el beso en la mejilla.
- **Estímulos**: guía de Provenza para visitantes (lectura); en el mostrador del aeropuerto de Niza:
  vuelo con retraso (audio); amigos de Dakar y de París comparan costumbres (audio); publicación «Cinq
  choses à ne pas faire en France» (lectura).
- **Escritura**: «Consejos para un visitante» (je te conseille de, il vaut mieux que, si + presente).

### U7 · Salud y bienestar («Santé et bien-être») 🧘

- **Gramática**: el condicional para aconsejar (_à ta place, je…; tu ferais mieux de; ce serait
  mieux_); subjonctif con sentimientos (_je suis content que, j'ai peur que_ + subjonctif);
  _plus… plus_ (cuanto más… más), _de plus en plus_.
- **Objetivo**: dar y pedir consejos de salud, hablar del estrés y de hábitos sanos y reaccionar con
  emoción a lo que cuenta otra persona.
- **Palabras**: à ta place · en tu lugar; tu ferais mieux de · más te vale; je suis content que · me
  alegra que; j'ai peur que · temo que; ça m'inquiète · me preocupa; la santé · la salud; le stress ·
  el estrés; le régime · la dieta; sain · sano; l'exercice · el ejercicio; prendre soin de soi ·
  cuidarse; maigrir · adelgazar; fumer · fumar; épuisé · agotado; le bien-être · el bienestar; plus…
  plus · cuanto más… más; méditer · meditar.
- **Estímulos**: consulta con una nutricionista (audio); artículo «Comment mieux dormir» (lectura);
  amigas hablan del estrés en el trabajo (audio); mensaje de ánimo a un amigo (lectura).
- **Escritura**: «Consejos para un amigo estresado» (condicional + subjonctif).

### U8 · Tecnología y comunicación («Technologie et communication») 📱

- **Gramática**: pronombres relativos: _qui, que_ (repaso), _où_ (lugar y tiempo: _le jour où_),
  _dont_ (_l'appli dont je te parle_), _ce qui / ce que_ (lo que), _celui qui / celle que_ (el que, la
  que); pronombres de objeto (repaso: _je le lui envoie_ se nombra).
- **Objetivo**: describir apps y aparatos, pedir ayuda técnica y hablar de las redes sociales.
- **Palabras**: ce que · lo que; dont · del que; celui qui · el que; l'utilisateur · el usuario; les
  réseaux sociaux · las redes sociales; publier · publicar; partager · compartir; l'appel vidéo · la
  videollamada; le fichier · el archivo; la batterie · la batería; recharger · cargar; mettre à jour ·
  actualizar; supprimer · borrar; le lien · el enlace; le commentaire · el comentario; enregistrer ·
  guardar; le chargeur · el cargador.
- **Estímulos**: soporte técnico por teléfono (audio); reseña de una app para aprender idiomas
  (lectura); dos hermanos discuten sobre las redes (audio); instrucciones para una videollamada
  (lectura).
- **Escritura**: «Recomienda una app» (relativos). Libre al final de la unidad: «La tecnología en tu
  vida».

### U9 · Medio ambiente y sociedad («Environnement et société») ♻️

- **Gramática**: voz pasiva (_être_ + participio: _le verre est recyclé, le parc a été créé par…_);
  _on_ impersonal (_on recycle le papier_); opinión negada con subjonctif (_je ne pense pas que, je
  doute que_ + subjonctif) frente a _je pense que_ + indicativo.
- **Objetivo**: hablar de problemas del medio ambiente y de la comunidad, explicar qué se hace para
  resolverlos y dar una opinión matizada.
- **Palabras**: l'environnement · el medio ambiente; la nature · la naturaleza; recycler · reciclar;
  les déchets · los residuos; la pollution · la contaminación; polluer · contaminar; protéger ·
  proteger; l'énergie · la energía; le plastique · el plástico; la forêt · el bosque; le changement
  climatique · el cambio climático; gaspiller · desperdiciar; le bénévole · el voluntario; le quartier
  · el barrio; je ne pense pas que · no creo que; je doute que · dudo que; le recyclage · el reciclaje.
- **Estímulos**: programa de radio sobre el reciclaje en Lille (audio); cartel de una jornada de
  voluntarios en un bosque de los Vosgos (lectura); vecinos discuten la contaminación (audio);
  artículo sobre un mercado sin plástico en Montpellier (lectura).
- **Escritura**: «Tu barrio y el medio ambiente» (pasiva, on, je ne pense pas que).

### U10 · Noticias y medios («Actualités et médias») 📰

- **Gramática**: discurso indirecto en pasado: _il a dit que / il a expliqué que_ + concordancia de
  tiempos (presente → imparfait, futur → conditionnel, passé composé → plus-que-parfait); _il m'a
  demandé si / où…_; _il m'a demandé de_ + infinitivo (español: me pidió que + subjuntivo); _selon_.
- **Objetivo**: contar una noticia, transmitir lo que dijo o preguntó otra persona y hablar de los
  medios que consultas.
- **Palabras**: les informations · las noticias; le journal · el diario; l'article · el artículo; le
  journaliste · el periodista; le titre · el titular; il a expliqué que · explicó que; il a raconté que
  · contó que; il m'a demandé si · me preguntó si; il m'a demandé de · me pidió que; selon · según; se
  produire · ocurrir; annoncer · anunciar; l'incendie · el incendio; la tempête · la tormenta; le
  gouvernement · el gobierno; le témoin · el testigo; informer · informar.
- **Estímulos**: noticia de radio sobre una tormenta en la costa atlántica (audio); titulares del día
  (lectura); una testigo habla con un periodista (audio); mensaje que resume una reunión (lectura).
- **Escritura**: «Lo que te dijeron» (discurso indirecto).

### U11 · Opiniones y relaciones («Opinions et relations») 💬

- **Gramática**: hipótesis: _si_ + imparfait → conditionnel (_si j'avais, si je pouvais, si j'étais_ +
  _j'irais, je ferais, je serais_), con las formas más frecuentes (en español: si tuviera, iría);
  opinar, acordar y discrepar: _je trouve que, d'un côté… de l'autre côté, en revanche, être contre_.
- **Objetivo**: dar una opinión con argumentos, aceptar o rechazar la de otro con cortesía e imaginar
  situaciones hipotéticas.
- **Palabras**: donner son avis · dar su opinión; discuter · conversar; convaincre · convencer; être
  contre · estar en contra; d'un côté · por un lado; de l'autre côté · por otro lado; en revanche · en
  cambio; je trouve que · me parece que; si j'avais · si tuviera; si je pouvais · si pudiera; si
  j'étais · si fuera; j'irais · iría; je ferais · haría; l'amitié · la amistad; faire confiance ·
  confiar; le respect · el respeto; le débat · el debate.
- **Estímulos**: debate en clase sobre el teletrabajo (audio); carta a una columna de consejos
  (lectura); amigos imaginan qué harían con un premio (audio); foro «Vivre en ville ou à la
  campagne?» (lectura).
- **Escritura**: «Tu opinión» (d'un côté / de l'autre côté, si + imparfait).

### U12 · Problemas y soluciones («Problèmes et solutions») 🛠️

- **Gramática**: conectores de causa, consecuencia y concesión (_puisque, c'est pourquoi, malgré,
  même si_ + indicativo, _bien que_ + subjonctif); probabilidad (_peut-être, sans doute_ = seguramente,
  _probablement_); el reclamo formal (_je vous écris pour me plaindre de…, je souhaiterais être
  remboursé, je vous prie d'agréer…_).
- **Objetivo**: explicar un problema, presentar un reclamo formal y negociar una solución.
- **Palabras**: bien que · aunque; même si · aun si; c'est pourquoi · por eso; puisque · ya que;
  malgré · a pesar de; peut-être · quizás; sans doute · seguramente; la réclamation · el reclamo; se
  plaindre · quejarse; le remboursement · el reembolso; la garantie · la garantía; réparer · reparar;
  résoudre · resolver; le technicien · el técnico; abîmé · dañado; le service client · el servicio al
  cliente; en panne · descompuesto.
- **Estímulos**: llamada al servicio al cliente por una lavadora descompuesta (audio); correo de
  reclamo a un hotel (lectura); vecinos buscan una solución al ruido (audio); respuesta de una tienda
  con un reembolso (lectura).
- **Escritura**: «Un reclamo formal» (conectores + reclamo formal). Libre al final de la unidad: «Un
  problema que resolviste».

## 4. Resultado

- 12 unidades, 120 lecciones (60 escritas + 60 generadas), 204 palabras, 1200 ejercicios (600 escritos),
  50 estímulos (24 audios y 26 lecturas; U9 y U11 tienen 5) con 138 preguntas de comprensión, 15 tareas
  de escritura (12 guiadas + 3 libres). Apoyo: 244 formas en total (10–35 por unidad).
- Registro de ids: 960 ítems nuevos (`npm run content:ids`). Publicación: 822 ítems activos y 138
  `context_choice` en draft (D4).
- Validación: `content/fr-checks.ts` da 0 problemas en A1, A2 y B1 y en la escritura;
  `content/__tests__/frB1.test.ts` (también: sólo enlaza palabras propias del B1, audio 0.95, apóstrofo
  recto, español sin voseo, corrección del servidor de todas las respuestas aceptadas);
  `supabase/tests/frB1Content.test.mjs` (PGlite): add-only, reaplicable, nada visible antes de publicar,
  publicación idempotente y las 120 lecciones jugadas con la corrección del servidor.
- Redacción en paralelo (2 unidades por redactor). Sin revisión nativa: las dudas de cada unidad están en
  su `review.notes`.
- Pendiente (sesión principal): aplicar la carga, publicar, agregar B1 a `shared/languages.ts`, audios
  neurales (`npm run tts`) y build. Ranked, la nivelación y el nivel de inicio siguen en A1/A2.
