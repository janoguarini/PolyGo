# Italiano B1 (italiano para hispanohablantes)

Estado (2026-11-30, publicado): **en producción**. Carga `supabase/migrations/20270128120000_it_b1.sql` y publicación `supabase/migrations/20270128120100_publish_it_b1.sql`, aplicadas por psql (Session Pooler) con su fila de historial (`it_b1`, `publish_it_b1`). Audios subidos al bucket `tts`. La app ofrece A1–B1 (shared/languages.ts). Sin revisión de hablantes nativos (ver `review.notes`). Lo que sigue es el estado al terminar el contenido:

Estado (2026-11-30): **escrito y validado en local, sin publicar**. Carga
`supabase/migrations/20270128120000_it_b1.sql` (todo sin publicar, ítems en `draft`) y publicación
`supabase/pending/20270128120100_publish_it_b1.sql`. Nada se aplicó en producción. Sin revisión de
hablantes nativos: las dudas están en el `review.notes` de cada unidad. Sigue al A1 y al A2 del italiano
([IT_A1_A2.md](IT_A1_A2.md)). Curso `it-from-es`: italiano enseñado a quien habla español.

Enfoque: el del español B1 ([ES_B1.md](ES_B1.md)) y el del italiano A1/A2. PolyGo enseña, no
certifica; el MCER (y el sillabo B1 de las certificaciones italianas: CELI 2, CILS Uno, PLIDA B1) es
una guía de nivel.

## 1. Reglas editoriales (no negociables)

- **Variante enseñada: italiano estándar contemporáneo (IT-IT)**, sin dialectos ni regionalismos como
  forma enseñada. Registro neutro y cotidiano; _Lei_ para lo formal (oficina, tiendas, correos, reclamos).
- **Idioma de apoyo: español neutro con tú** ([NEUTRAL_SPANISH.md](NEUTRAL_SPANISH.md),
  [ES_NEUTRAL_GUIDE.md](ES_NEUTRAL_GUIDE.md)), igual que el italiano A1/A2 de esta rama: títulos,
  objetivos, explicaciones, consignas, traducciones, preguntas de comprensión y tareas de escritura en
  español. Nada de voseo (podés, tenés, sos) ni vosotros. Léxico general: celular, computadora, auto,
  autobús, apartamento, mesero, boleto, jugo, lindo… Las respuestas aceptadas pueden sumar variantes
  (_notebook_, _carro_) pero la forma canónica es la general.
- **Contraste con el español, a propósito**: falsos amigos (_meta_ = destino, _educato_ = educado
  pero «cortés», _sonno_ / _sogno_, _guasto_, _salire_…), el futuro después de _quando_ (en español va
  subjuntivo: _cuando tenga_ → _quando avrò_), _penso che_ + congiuntivo (en español, _creo que_ +
  indicativo), el passato prossimo como pasado de todos los días (_ieri ho visto_ = «ayer vi»), el
  periodo ipotetico (_se avessi_ = «si tuviera»), los pronombres combinados (_glielo_ = «se lo»).
- **Lugares italianos variados**: Roma, Milano, Napoli, Torino, Bologna, Firenze, Venezia, Genova,
  Palermo, Bari, Verona, Trieste, Perugia, Cagliari, Lecce, Matera, la costa amalfitana, las Cinque
  Terre, las Dolomitas. Personajes ficticios con nombre de pila; ningún dato de contacto. Cifras en
  euros, sin inflación.
- **Cultura**: la raccolta differenziata, el aperitivo, el telegiornale, el treno regionale y el
  Frecciarossa, la sagra, la passeggiata, la burocracia (il codice fiscale, l'ufficio postale), la
  maturità, el Erasmus, il bar sotto casa, la pausa pranzo, Ferragosto, el Palio di Siena.
- **Nivel B1**: textos más largos y naturales que A2 (diálogos de 6–9 líneas, lecturas de 5–8
  oraciones), conectores, opinión y argumentación simple, registro formal en correos y reclamos. Audio a
  velocidad 0.95 (A2: 0.9).

## 2. Estructura (igual que el español B1 y que el italiano A1/A2)

- 12 unidades (`content/it/b1/unit01…12-*.ts`), 17 palabras cada una (validador: 14–20).
- 5 lecciones escritas por unidad + 5 repasos generados (`content/path.ts`) = 10 lecciones por unidad.
- Cada lección: objetivo, introducción con explicación y 2 ejemplos, 2 cierres, 8–10 ejercicios, al
  menos un `listen_choice`, los dos últimos de producción (`translate_write` o `short_answer`).
- Cada unidad: 4–5 estímulos (`dialogue` / `reading`) con 2–3 preguntas `context_choice` cada uno
  (ids `it.stim.b1-uN-…`), gramática con 3 ejemplos, `review.status: 'draft'` y notas de revisión.
- Una tarea de escritura guiada por unidad (`it.b1.wt.…`) al terminar la L5, y tres libres al terminar el
  repaso final de U4, U8 y U12.
- Vocabulario: todo el italiano usa lo enseñado antes (piloto A1, A1 U13–U16, A2 y las unidades B1
  anteriores, con su apoyo), las palabras ya introducidas en la unidad, los nombres declarados o el
  **apoyo** de la unidad (`support`, máximo 90 formas: conjugaciones nuevas del congiuntivo, del futuro,
  etc. que se muestran sin ser palabras objetivo). Lo comprueba `content/it-checks.ts`.

Camino propio, como el español B1: `content/it-course.ts` → `IT_B1` y `IT_B1_PATH`, fuera de `IT_PATH`
(la carga y la publicación del A1/A2 no cambian; la nivelación, el nivel de inicio y Ranked siguen igual).

## 3. Unidades

Formato de cada palabra: texto · traducción. Lo ya enseñado en A1/A2 (secondo me, invece, comunque,
purtroppo, dovresti, mi piacerebbe, già, ancora, mentre, all'improvviso, quindi, magari, ne, ci vado,
andrò, farò, sarà, verrò…) no se repite como palabra: se usa libremente.

### U1 · Experiencias de vida («Esperienze di vita») 🌍

- **Gramática**: passato prossimo ampliado con participios irregulares frecuentes (vissuto, aperto,
  messo, detto, scelto, vinto, nato; chiuso, perso, rotto como apoyo); _non… mai_, _ti è mai capitato
  di…?_, _già_ / _non… ancora_, _più volte_; _è la prima volta che_ + presente (en español: «es la primera
  vez que» + presente o pretérito). Contraste: en italiano el passato prossimo sirve para la experiencia
  y para el pasado con fecha (_nel 2023 sono stato a Napoli_ = «en 2023 estuve en Nápoles»).
- **Objetivo**: hablar de experiencias de vida, preguntar a alguien si alguna vez hizo algo y contar
  cuándo pasó.
- **Palabras**: esperienza · experiencia; per la prima volta · por primera vez; più volte · varias
  veces; ti è mai capitato? · ¿alguna vez te pasó?; nella mia vita · en mi vida; ho vissuto · viví; ho
  aperto · abrí; ho messo · puse; ho detto · dije; ho scelto · elegí; ho vinto · gané; sono nato · nací;
  indimenticabile · inolvidable; lingua · idioma; realizzare un sogno · cumplir un sueño; mi ha sorpreso ·
  me sorprendió; è la prima volta che · es la primera vez que.
- **Estímulos**: entrevista de radio a una viajera de Bari (audio); publicación «Cose che ho fatto prima
  dei 30 anni» (lectura); conversación en una fiesta en Bologna con una estudiante de Erasmus (audio);
  correo a una amiga desde Napoli (lectura).
- **Escritura**: «Una experiencia inolvidable» (passato prossimo con participios irregulares, _mai_,
  _per la prima volta_).

### U2 · Hábitos y pasatiempos («Abitudini e passatempi») 🎨

- **Gramática**: verbos + preposición + infinitivo: _cominciare a_, _continuare a_, _smettere di_,
  _tornare a_ (= volver a), _imparare a_; _da quanto tempo?_ + presente (_studio italiano da due anni_);
  _ci vuole_ / _ci vogliono_ + tiempo (se necesita, se tarda); _stare per_ + infinitivo (estar a punto de).
- **Objetivo**: hablar de costumbres y pasatiempos, decir desde cuándo haces algo y qué dejaste o
  empezaste a hacer.
- **Palabras**: passatempo · pasatiempo; ho cominciato a · empecé a; ho smesso di · dejé de; continuo a ·
  sigo (+ gerundio); da quanto tempo? · ¿desde hace cuánto?; ci vuole · se necesita (se tarda); ci
  vogliono · se necesitan; allenarsi · entrenar; palestra · gimnasio; correre · correr; nuotare · nadar;
  dipingere · pintar; abitudine · costumbre; annoiarsi · aburrirse; rilassarsi · relajarse; squadra ·
  equipo; iscriversi · inscribirse.
- **Estímulos**: dos amigos de Torino hablan del gimnasio (audio); cartel de un centro cultural en
  Perugia (lectura); entrevista a una corredora de la maratón de Roma (audio); foro «Che passatempo hai
  cominciato quest'anno?» (lectura).
- **Escritura**: «Mi pasatiempo» (da + tiempo, ho cominciato a, ci vuole).

### U3 · Anécdotas («Aneddoti») 😅

- **Gramática**: trapassato prossimo (_avevo dimenticato_, _ero già uscito_) con la misma elección de
  auxiliar que el passato prossimo; narración con passato prossimo (hechos) e imperfetto (escena);
  conectores de relato: _in quel momento_, _finalmente_, _alla fine_, _appena_, _poi_, _all'improvviso_
  (repaso); _accorgersi di_.
- **Objetivo**: contar una anécdota en orden, decir qué ya había pasado antes y reaccionar a la historia
  de otra persona.
- **Palabras**: aneddoto · anécdota; raccontare · contar; storia · historia; dimenticare · olvidar; avevo
  dimenticato · había olvidado; ero già uscito · ya había salido; mi sono accorto · me di cuenta; in quel
  momento · en ese momento; finalmente · por fin; alla fine · al final; appena · en cuanto (apenas);
  sbagliare · equivocarse; per sbaglio · por error; spavento · susto; ridere · reír; fare una figuraccia ·
  hacer el ridículo; vergognarsi · darle vergüenza a uno.
- **Estímulos**: anécdota en la metro de Milano (audio); mensaje «Non ci crederai…» (lectura); dos
  colegas en Genova se cuentan un susto (audio); relato de una boda en Lecce (lectura).
- **Escritura**: «Una anécdota divertida» (trapassato prossimo + conectores).

### U4 · Planes y metas («Progetti e obiettivi») 🎯

- **Gramática**: futuro semplice ampliado (avrò, potrò, dovrò, saprò, vivrò; repaso andrò, farò, sarà,
  verrò); _quando_ / _appena_ + futuro (en español, subjuntivo: _quando avrò tempo_ = «cuando tenga
  tiempo»); futuro anteriore como apoyo (_quando avrò finito_); _entro_ + fecha, _tra_ + tiempo (repaso);
  _ho intenzione di_, _spero di_ + infinitivo.
- **Objetivo**: hablar de metas y planes a futuro, decir qué harás cuando algo pase y para cuándo.
- **Palabras**: obiettivo · objetivo; progetto · proyecto; riuscire a · lograr; risparmiare · ahorrar;
  trasferirsi · mudarse; avrò · tendré; potrò · podré; dovrò · tendré que; saprò · sabré; vivrò · viviré;
  quando avrò finito · cuando haya terminado; entro · para (antes de); un giorno · algún día; in futuro ·
  en el futuro; spero di · espero (+ infinitivo); ho intenzione di · tengo la intención de; cambiare
  vita · cambiar de vida.
- **Estímulos**: una pareja de Firenze planea mudarse a Trieste (audio); lista de propósitos de año
  nuevo (lectura); orientadora y estudiante de la maturità hablan de metas (audio); publicación «Tra
  cinque anni…» (lectura).
- **Escritura**: «Tus metas» (futuro + quando + futuro). Libre al final de la unidad: «Tu vida dentro de
  diez años».

### U5 · Trabajo y estudios («Lavoro e studio») 💼

- **Gramática**: congiuntivo presente (regular: _parli_, _scriva_, _finisca_; irregulares frecuentes:
  _sia_, _abbia_, _faccia_, _vada_, _possa_, _venga_) con deseo y necesidad: _voglio che_, _spero che_,
  _è importante che_, _bisogna che_; el mismo sujeto va con infinitivo (_spero di_ vs. _spero che tu_);
  correo formal (_Gentile…_, _Le scrivo per…_, _Cordiali saluti_), _Lei_ en el trabajo.
- **Objetivo**: postularse a un puesto, presentarse en una entrevista y escribir un correo formal.
- **Palabras**: voglio che · quiero que; spero che · espero que; è importante che · es importante que;
  bisogna che · hace falta que; azienda · empresa; posto di lavoro · puesto de trabajo; candidarsi ·
  postularse; assumere · contratar; riunione · reunión; corso di laurea · carrera (universitaria); borsa
  di studio · beca; tirocinio · pasantía; scadenza · fecha límite; gentile · estimado (en cartas);
  cordiali saluti · saludos cordiales; dimettersi · renunciar; promozione · ascenso.
- **Estímulos**: aviso de trabajo en Milano (lectura); entrevista de trabajo (audio); correo de una
  jefa al equipo (lectura); dos estudiantes de Bologna hablan de una beca Erasmus (audio).
- **Escritura**: «Un correo formal para postularte» (Gentile…, Le scrivo per…, Cordiali saluti).

### U6 · Viajes y cultura («Viaggi e cultura») 🧳

- **Gramática**: aconsejar: _ti consiglio di_ + infinitivo, _è meglio che_ + congiuntivo; imperativo con
  pronombres (_provalo_, _dimmi_, _fammi sapere_, _non perderlo_); _se_ + presente + futuro o imperativo
  (_se vai a Matera, visita…_).
- **Objetivo**: recomendar lugares y costumbres a un visitante, resolver un retraso o una cancelación y
  comportarse de forma educada en otra cultura.
- **Palabras**: ti consiglio di · te aconsejo; è meglio che · es mejor que; tradizione · tradición; meta ·
  destino (del viaje); alloggio · alojamiento; giro · recorrido; ritardo · retraso; cancellare ·
  cancelar; prenotazione · reserva; in anticipo · con anticipación; artigianato · artesanía; affollato ·
  lleno de gente; educato · cortés; maleducato · maleducado; salutare · saludar; provalo · pruébalo;
  dimmi · dime.
- **Estímulos**: guía de Matera para visitantes (lectura); en la estación de Firenze: un Frecciarossa
  con retraso (audio); amigos de Palermo y de Buenos Aires comparan costumbres (audio); publicación
  «Cinque cose da non fare in Italia» (lectura).
- **Escritura**: «Consejos para un visitante» (ti consiglio di, è meglio che, se + presente).

### U7 · Salud y bienestar («Salute e benessere») 🧘

- **Gramática**: condizionale para aconsejar (_al posto tuo_, _io farei_, _potresti_, _dovresti_ y
  _sarebbe meglio_ en repaso); congiuntivo con emociones (_sono contento che_, _mi preoccupa che_, _mi
  dispiace che_ + congiuntivo); _più… più_ (cuanto más… más).
- **Objetivo**: dar y pedir consejos de salud, hablar del estrés y de hábitos sanos y reaccionar con
  emoción a lo que cuenta otra persona.
- **Palabras**: al posto tuo · en tu lugar; io farei · yo haría; potresti · podrías; sono contento che ·
  me alegra que; mi preoccupa che · me preocupa que; salute · salud; stress · estrés; alimentazione ·
  alimentación; in forma · en forma; fare movimento · hacer ejercicio; prendersi cura di sé · cuidarse;
  dimagrire · adelgazar; fumare · fumar; esausto · agotado; benessere · bienestar; sonno · sueño (ganas
  de dormir); più… più · cuanto más… más.
- **Estímulos**: consulta con una nutricionista en Torino (audio); artículo «Come dormire meglio»
  (lectura); amigas hablan del estrés en el trabajo (audio); mensaje de ánimo a un amigo (lectura).
- **Escritura**: «Consejos para un amigo estresado» (condizionale + congiuntivo).

### U8 · Tecnología y comunicación («Tecnologia e comunicazione») 📱

- **Gramática**: pronombres relativos (_che_; _cui_ con preposición: _con cui_, _in cui_, _di cui_;
  _quello che_ / _ciò che_); pronombres combinados (_me lo_, _te lo_, _glielo_, _ce lo_): el indirecto
  va primero y _mi / ti / ci_ pasan a _me / te / ce_; _gli / le_ + _lo_ = _glielo_ (en español, «se lo»).
- **Objetivo**: describir apps y aparatos, pedir ayuda técnica y hablar de las redes sociales.
- **Palabras**: quello che · lo que; con cui · con el que; in cui · en el que; di cui · del que; utente ·
  usuario; i social · las redes sociales; pubblicare · publicar; condividere · compartir; allegato ·
  archivo adjunto; aggiornare · actualizar; eliminare · borrar; collegamento · enlace; commento ·
  comentario; salvare · guardar; password · contraseña; te lo mando · te lo envío; glielo dico · se lo
  digo.
- **Estímulos**: asistencia técnica por teléfono (audio); reseña de una app para aprender idiomas
  (lectura); dos hermanos discuten sobre las redes (audio); instrucciones para una videollamada con la
  abuela (lectura).
- **Escritura**: «Recomienda una app» (relativos y pronombres combinados). Libre al final de la unidad:
  «La tecnología en tu vida».

### U9 · Medio ambiente y sociedad («Ambiente e società») ♻️

- **Gramática**: _si_ impersonal y pasivo (_si ricicla_, _si vendono_, _si usa_); voz pasiva con _essere_
  - participio (_è stato costruito_) y _venire_ como apoyo; _penso che_ / _credo che_ / _non credo che_ +
    congiuntivo (en español, _creo que_ + indicativo y _no creo que_ + subjuntivo).
- **Objetivo**: hablar de problemas del medio ambiente y de la comunidad, explicar qué se hace para
  resolverlos y dar una opinión matizada.
- **Palabras**: ambiente · medio ambiente; natura · naturaleza; riciclare · reciclar; rifiuti · residuos;
  raccolta differenziata · separación de residuos; inquinamento · contaminación; inquinare · contaminar;
  proteggere · proteger; plastica · plástico; bosco · bosque; cambiamento climatico · cambio climático;
  sprecare · desperdiciar; volontariato · voluntariado; comunità · comunidad; penso che · creo que;
  non credo che · no creo que; è stato costruito · fue construido.
- **Estímulos**: programa de radio sobre la raccolta differenziata en Napoli (audio); cartel de una
  jornada de voluntariado en un bosque de los Apeninos (lectura); vecinos de Bari discuten la
  contaminación (audio); artículo sobre un mercado sin plástico en Torino (lectura).
- **Escritura**: «Tu barrio y el medio ambiente» (si + verbo, penso che + congiuntivo).

### U10 · Noticias y medios («Notizie e media») 📰

- **Gramática**: discurso indirecto: _ha detto che_ / _ha spiegato che_ / _ha raccontato che_ + cambio de
  tiempo (_è_ → _era_, _andrà_ → _sarebbe andato_ como apoyo); _mi ha chiesto se_; _mi ha chiesto di_ +
  infinitivo (en español, «me pidió que» + subjuntivo); _secondo_ + fuente.
- **Objetivo**: contar una noticia, transmitir lo que dijo o preguntó otra persona y hablar de los medios
  que consultas.
- **Palabras**: notizia · noticia; giornale · diario (periódico); articolo · artículo; giornalista ·
  periodista; titolo · titular; telegiornale · noticiero; ha spiegato che · explicó que; ha raccontato
  che · contó que; mi ha chiesto se · me preguntó si; mi ha chiesto di · me pidió que; secondo · según;
  accadere · ocurrir; annunciare · anunciar; alluvione · inundación; temporale · tormenta; governo ·
  gobierno; testimone · testigo.
- **Estímulos**: noticia de radio sobre un temporal en Liguria (audio); titulares del día (lectura); una
  testigo habla con un periodista en Cagliari (audio); mensaje que resume una reunión de condominio
  (lectura).
- **Escritura**: «Lo que te contaron» (discurso indirecto).

### U11 · Opiniones y relaciones («Opinioni e relazioni») 💬

- **Gramática**: periodo ipotetico della possibilità: _se_ + congiuntivo imperfetto + condizionale (_se
  avessi_, _se potessi_, _se fossi_ + _andrei_, _comprerei_, _farei_) con las formas más frecuentes; opinar,
  acordar y discrepar (_sono contrario_, _da un lato… dall'altro_, _invece_ en repaso).
- **Objetivo**: dar una opinión con argumentos, aceptar o rechazar la de otro con cortesía e imaginar
  situaciones hipotéticas.
- **Palabras**: opinione · opinión; discutere · discutir; litigare · pelearse; convincere · convencer;
  vantaggio · ventaja; svantaggio · desventaja; sono contrario · estoy en contra; da un lato · por un
  lado; dall'altro · por otro lado; se avessi · si tuviera; se potessi · si pudiera; se fossi · si fuera;
  andrei · iría; comprerei · compraría; amicizia · amistad; fidarsi · confiar; rispetto · respeto.
- **Estímulos**: debate en clase sobre trabajar desde casa (audio); carta a una columna de consejos
  (lectura); amigos imaginan qué harían si ganaran la lotería (audio); foro «Vivere in città o in
  campagna?» (lectura).
- **Escritura**: «Tu opinión» (da un lato / dall'altro, se avessi…).

### U12 · Problemas y soluciones («Problemi e soluzioni») 🛠️

- **Gramática**: conectores de causa, consecuencia y concesión (_dato che_, _perciò_, _anche se_ +
  indicativo, _nonostante_ como «a pesar de»); probabilidad (_forse_, _probabilmente_, _magari_ en
  repaso); _ci_ y _ne_ ampliados (_ci penso io_, _ne ho parlato_); el reclamo formal (_Le scrivo per
  segnalare…_, _chiedo il rimborso_).
- **Objetivo**: explicar un problema, presentar un reclamo formal y negociar una solución.
- **Palabras**: anche se · aunque; perciò · por eso; dato che · ya que; nonostante · a pesar de; forse ·
  quizás; probabilmente · probablemente; lamentela · queja; lamentarsi · quejarse; segnalare · avisar
  (de un problema); guasto · avería; danneggiato · dañado; garanzia · garantía; riparare · arreglar;
  risolvere · resolver; assistenza clienti · servicio al cliente; ci penso io · yo me encargo; ne ho
  parlato · hablé de eso. (Al escribirla, _guasto_ quedó como «averiado», con «avería» y
  «descompuesto» aceptadas.)
- **Estímulos**: mensajes entre vecinos; llamada a asistencia clienti por una lavadora averiada
  (audio); correo de queja a un hotel de la costa amalfitana (lectura); vecinos buscan una solución al
  ruido (audio); respuesta de una tienda con un reembolso (lectura).
- **Escritura**: «Un reclamo formal» (conectores + registro formal). Libre al final de la unidad: «Un
  problema que resolviste».

## 4. Resultado

- 12 unidades, 120 lecciones (60 escritas + 60 generadas), 204 palabras, 1197 ejercicios (597
  escritos: 146 `fill_blank`, 131 `context_choice`, 81 `translation_choice`, 60 `listen_choice`, 60
  `translate_write`, 60 `short_answer`, 38 `match_pairs`, 21 `order_words`), 49 estímulos con 131
  preguntas de comprensión, 15 tareas de escritura (12 guiadas + 3 libres) y 457 formas de apoyo.
- Registro de ids: 964 ítems nuevos (597 escritos sorteados y 367 generados; `npm run content:ids`).
  Publicación: 833 ítems activos y 131 `context_choice` en draft (D4).
- Carga `supabase/migrations/20270128120000_it_b1.sql` (`npm run content:it-b1 -- <archivo>`; SHA-256
  `19266fb1…ad07621d`) y publicación `supabase/pending/20270128120100_publish_it_b1.sql`
  (`npm run content:it-b1-publish -- <archivo>`; SHA-256 `4d715789…dacbeedd5`). Misma plantilla
  _add-only_ que el español B1; sin cambios de esquema; sólo enlaza palabras propias del B1.
  **No aplicadas.**
- Validación: `content/it-checks.ts` da 0 problemas en A1 U13–U16, A2 y B1 y en la escritura. Para el
  B1 exige además 8–10 ejercicios por lección, 4–5 estímulos por unidad con 2–3 preguntas cada uno y
  audio hasta 1.0. `content/__tests__/itB1.test.ts` (8, con un control de español neutro sin voseo);
  `supabase/tests/itB1Content.test.mjs` (PGlite) 8/8: add-only, reaplicable, nada visible antes de
  publicar, publicación idempotente y las 120 lecciones jugadas con la corrección del servidor.
- Redacción en paralelo (2 unidades por redactor) y una pasada de integración (apoyo repetido entre
  unidades, vocabulario de los modelos de escritura).
- Sin cambios en la app ni en `shared/languages.ts`: el italiano sigue ofreciendo los niveles de
  siempre hasta publicar el B1. Pendiente para publicar: aplicar la carga, mover la publicación a
  `migrations/`, sumar B1 a los niveles del italiano, incluir `IT_B1_PATH` en `scripts/build-tts.ts`
  y generar los audios. Ranked y la nivelación siguen igual.
- Sin revisión de hablantes nativos: las dudas de cada unidad están en su `review.notes`.
