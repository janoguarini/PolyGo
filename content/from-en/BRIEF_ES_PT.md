# Brief for translators: Spanish course support layer English → Brazilian Portuguese — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The Spanish course (A1–B1, neutral Latin
American Spanish) was written for English speakers: everything the learner reads *about* the Spanish
(translations, instructions, explanations, comprehension questions, writing-task instructions) is in
English. You localize that support layer into **Brazilian Portuguese, for Brazilians who learn
Spanish** (Portuguese speakers from Portugal should understand it too, but write pt-BR). The Spanish
itself (words, sentences, audio, answers) never changes.

Input per unit: `content/from-en/catalog/es-pt/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. **Careful: the field is called `es` but here it holds the
  ENGLISH source text.** `target` = the Spanish it goes with (given for the word, the answer, or a
  comprehension stimulus id).
- `stimuli`: comprehension texts (in Spanish) referenced by `context.*` strings.

Output per unit: `content/from-en/es-pt/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "texto em português, for EVERY id of the catalog" },
  "accepted": { "<Spanish word text exactly as in the course>": ["other valid Portuguese translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

The French version of the same course already exists (`content/from-en/es-fr/<unit>.json`, same ids):
you may look at it to see how a comparison with English was adapted, but translate from the English,
and adapt to what is hard **for a Brazilian**, which is often different from what is hard for a French
speaker.

## Rules

1. **Adapt, don't calque.** Comparisons with English ("unlike English", "English has one 'you'",
   "like the English -ing") are rewritten as comparisons with PORTUGUESE, or dropped when they don't
   help. Spanish is very close to Portuguese: many things that are hard for an English speaker are
   easy for a Brazilian (gender, ser/estar, reflexive verbs, the subjunctive, the imperfect, double
   negation, dropped subject pronouns). Say so briefly ("igual ao português") and focus on what is
   hard *for a Brazilian*, where the closeness misleads:
   - **tú / usted / ustedes**: in Brazil « você » is informal, so **tú = você** (informal), **usted =
     o senhor / a senhora** (formal), **ustedes = vocês** (formal or informal; in Latin America there
     is no vosotros). Spanish conjugates tú in the 2nd person (*tú hablas*), not like « você fala ».
   - **No article before possessives**: « o meu livro » → *mi libro*; « a minha casa » → *mi casa*.
   - **Future subjunctive doesn't exist in Spanish**: « quando você chegar » → *cuando llegues*
     (present subjunctive); « se eu tiver tempo » → *si tengo tiempo*; « se eu tivesse » → *si
     tuviera*.
   - **gustar** (« eu gosto de café » → *me gusta el café*: the thing liked is the subject, no *de*);
     the personal *a* (*veo a Juan*); *muy* vs *mucho* (« muito » covers both: *muy bueno*, *mucho
     dinero*, *me gusta mucho*); the neuter *lo* (*lo bueno*); *hay* = « tem / há ».
   - Verb tenses: the pretérito indefinido (*hablé*) is like the pretérito perfeito (« falei »): easy.
     The Spanish *he hablado* is NOT « tenho falado » (it's a recent/finished past, rare in Latin
     America). Indefinido vs imperfecto works like perfeito vs imperfeito.
   - Contractions differ: *a + el = al*, *de + el = del*; but « no, na, pelo, num… » don't exist
     (*en el*, *por el*, *en un*).
   - **Gender that differs from Portuguese**: *el viaje*, *el mensaje*, *el paisaje*, *el garaje* (-aje
     is masculine; « a viagem, a mensagem »), *la leche* (o leite), *la nariz* (o nariz), *la sangre*
     (o sangue), *la sal* (o sal), *la miel* (o mel), *la señal* (o sinal), *la costumbre* (o
     costume), *el color* (a cor), *el dolor* (a dor), *el árbol* (a árvore), *el puente* (a ponte),
     *el equipo* (a equipe), *el origen* (a origem), *el estreno*…
   - Pronunciation: no nasal vowels (*bien*, *son*, *un* are not nasal), final *-o* is « o » not « u »
     and final *-e* is « e » not « i », *de* / *te* never « dji » / « tchi », *j* and *g* (before e/i) =
     a raspy h (never like Portuguese « j »), *ll* / *y* = « i » (or « j/ch » in Argentina), *rr* and
     initial *r* rolled (not the Brazilian guttural « r »), *z* and *c* (before e/i) = « s » in Latin
     America, *v* = *b*, *h* silent, *ñ* = « nh », *l* at the end of a syllable is « l » (not « u »:
     *Brasil*, *sol*). Written accent: Spanish only uses the acute (´), no ^ ~ (except *ñ*).
   - **False friends** (heterosemánticos) — the core of Spanish for Brazilians: *embarazada* =
     grávida, *exquisito* = delicioso, *oficina* = escritório, *escritorio* = escrivaninha, *rato* =
     momento (rato = *ratón*), *polvo* = pó (polvo = *pulpo*), *borrar* = apagar (texto), *apagar* =
     desligar, *salsa* = molho, *pelado* = careca, *largo* = comprido, *ancho* = largo, *sitio* =
     lugar, *pronto* = logo / em breve, *cola* = fila, *taza* = xícara, *vaso* = copo, *copa* = taça,
     *cena* = jantar, *acordarse* = lembrar (acordar = *despertarse*), *aceite* = óleo / azeite,
     *tirar* = jogar fora, *jugar* = brincar / jogar, *carpeta* = pasta, *apellido* = sobrenome,
     *rubio* = loiro, *zurdo* = canhoto, *berro* = agrião,
     *presunto* = suposto (presunto = *jamón*), *cachorro* = filhote (cachorro = *perro*), *crianza* =
     criação (criança = *niño*), *propina* = gorjeta, *firmar* = assinar, *luego*
     = depois, *todavía* = ainda, *quitar* = tirar, *contestar* = responder, *enojarse* = ficar
     bravo, *rojo* = vermelho (roxo = *morado*), *competencia* =
     concorrência / competição…
2. **The Spanish is untouched.** Spanish words and sentences inside a string stay exactly as they are
   (same accents, ¿ ¡, ñ, spaces, *asterisks* or quotes around them). A string that is all Spanish is
   returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the Spanish (`target`).** No information added or lost.
4. **The learner must be able to reach the exact Spanish answer.** In `exercise.source` (sentence the
   learner translates INTO Spanish) and in hints, the English has cues in parentheses like
   "(informal)", "(formal)", "(said by a woman)", "(you all)". Read the `target` answer and decide:
   - keep a cue only when Portuguese does not already show it. « Estou cansada. » already says a
     woman: drop that cue.
   - **you**: when the answer uses *tú*, write « você » (no cue needed, it's the default); when it uses
     *usted*, write « o senhor / a senhora » (or « você (formal) » when that reads badly); when it
     uses *ustedes*, write « vocês ».
   - « a gente » is ambiguous: write what the Spanish says (nosotros → « nós »; impersonal *se* →
     « se » / « a gente » only if natural).
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different from each other in Portuguese. When two
   English texts collapse into one Portuguese text, disambiguate briefly: « você (formal) » /
   « vocês ». The validator reports collisions.
6. **Kinds.**
   - `word.translation`: the Portuguese meaning of the Spanish word (`target`), short, as in a
     dictionary: « olá », « comer », « o pão ». Infinitives bare (« comer », not « to eat »). Nouns
     with the Portuguese article when the English had "the".
   - `word.accepted`: other accepted translations of the word. An English-only variant with no
     Portuguese equivalent may be `""` (dropped). Add more common Portuguese translations in
     `accepted`, keyed by the Spanish word text (e.g. `"hola": ["oi"]`).
   - `word.example` / `example`: translation of the Spanish example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a Spanish sentence ("Yo ___ (to be) estudiante" →
     translate only the cue: « ser »).
   - `context.speaker`: names stay identical; labels ("Announcement", "Waiter") are translated.
   - `context.setting` / `context.question`: scene and question for the Spanish stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
7. **Style.** Brazilian Portuguese, « você » to the learner, friendly and clear, short sentences, like a
   good app (Duolingo-like tone, not academic). Typography: curly quotes “ ” around words, apostrophe ’.
   Instructions, the same wording as the generated ones: « Traduza para o espanhol », « Complete a
   frase », « Ouça e escolha o que você ouve », « Una cada palavra ao seu significado », « Ordene as
   palavras », « Escreva a palavra completa », « O que significa “X”? », « Responda em espanhol »,
   « Leia e responda », « Ouça e responda », « Revisão », « O que a imagem mostra? ». Grammar terms:
   « presente », « pretérito indefinido (= pretérito perfeito) », « pretérito imperfeito »,
   « subjuntivo », « condicional (futuro do pretérito) », « futuro próximo (ir a + infinitivo) »,
   « verbos pronominais », « pronomes objeto direto/indireto », « concordância ».
8. **Doubts** go in `notes` (in Spanish). Never invent a Spanish rule; if the English source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts es-pt <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The English-residue check is heuristic: if it flags something that is
  correct (e.g. a Spanish word), reword if possible; otherwise report it.
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/es-pt/<your units>.json`. Scratch files only in a subfolder of the scratchpad named
  after your units. No Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
