# Brief for translators: French course support layer Spanish → Brazilian Portuguese — read fully

Repo c:/Users/janog/Desktop/Polygo. The app teaches languages. The French course (A1–B1, French of
France) was written for Spanish speakers: everything the learner reads *about* the French
(translations, instructions, explanations, comprehension questions, writing-task instructions) is in
Spanish. You localize that support layer into **Brazilian Portuguese, for Brazilians who learn
French**. The French itself (words, sentences, audio, answers) never changes.

Input per unit: `content/from-en/catalog/fr-pt/<unit>.json`:
- `strings`: `[{ id, es, kinds, target? }]`. `es` = the Spanish source text; `target` = the French it
  goes with (given for the word, the answer, or a comprehension stimulus id).
- `stimuli`: comprehension texts (in French) referenced by `context.*` strings.
- Reference only: the same ids already exist in English in `content/from-en/fr/<unit>.json` (the
  French course for English speakers). You may look at it for meaning and for the cues it added, but
  translate from the Spanish and write for Brazilians.

Output per unit: `content/from-en/fr-pt/<unit>.json` (2-space JSON, UTF-8):
```json
{ "unit": "a1-u01",
  "strings": { "<id>": "texto em português, for EVERY id of the catalog" },
  "accepted": { "<French word text exactly as in the course>": ["other valid Portuguese translations"] },
  "notes": "doubts for the human review, in Spanish" }
```

## Rules

1. **Adapt, don't calque.** Comparisons with Spanish («como en español», «a diferencia del español»,
   «ojo, no es como…») are rewritten as comparisons with PORTUGUESE, or dropped when they don't help a
   Brazilian. Say briefly what works like Portuguese («igual ao português»: gender, articles, nasal
   vowels exist in both, passé composé ≈ pretérito perfeito for finished actions, imparfait ≈
   imperfeito, the conditional, the subjunctive after « il faut que », pronominal verbs, *on* ≈ « a
   gente ») and focus on what is hard *for a Brazilian*:
   - **subject pronouns are mandatory** (*je parle*, never just *parle*); negation has two parts
     (*ne… pas*, *ne… jamais*, *ne… plus*);
   - **tu / vous**: tu = « você » (informal); *vous* = « o senhor / a senhora » to ONE person (formal)
     and « vocês » to several people. *on* = « a gente » (very common in spoken French) and *nous* =
     « nós »;
   - the partitive (*du pain*, *de la salade*, *pas de pain*), which Portuguese doesn't have;
     contractions *au/aux/du/des*;
   - *y* and *en* (« j’y vais », « j’en veux »), no equivalent in Portuguese;
   - passé composé with *être* (movement and pronominal verbs) and its agreement (*elle est allée*);
     the passé composé is used where Portuguese uses the pretérito perfeito (« ontem comi » → *hier
     j’ai mangé*);
   - « c’est » vs « il est »; *il y a* = « tem / há »; questions with *est-ce que*;
   - **pronunciation**: silent final consonants and silent *-e*, *-ent* of verbs silent (*ils
     parlent*), liaison (*les amis*), *u* (lips rounded, ≠ « u » = *ou*), *eu/œu*, the French
     guttural *r*, nasal vowels that differ from Portuguese (*an/en*, *on*, *in*, *un*), *ch* = « x »,
     *j* = « j » (easy for Brazilians), *gn* = « nh », *oi* = « uá », *ou* = « u », *au/eau* = « ô »,
     stress always on the last syllable;
   - gender that differs from Portuguese (check each word): *la mer* (o mar), *la dent* (o dente),
     *la fin* (o fim), *la peur* (o medo), *le voyage* / *le message* / *le paysage* (-age is
     masculine; « a viagem, a mensagem »), *l’arbre* m (a árvore), *le pont* (a ponte), *le lait* (o
     leite, same), *la couleur* (a cor, same), *le nez* (o nariz, same)…;
   - **false friends for a Brazilian**: *attendre* = esperar (atender = *répondre*), *entendre* = ouvir
     (entender = *comprendre*), *salir* = sujar (sair = *sortir*), *rester* = ficar, *tirer* = puxar /
     atirar (tirar = *enlever*), *quitter* = deixar / sair de, *prendre* = pegar / tomar, *robe* =
     vestido, *bureau* = escritório / escrivaninha, *magasin* = loja, *garçon* = menino (and waiter),
     *cave* = porão, *sale* = sujo, *large* = largo but *long* = comprido, *ancien* = antigo / ex-,
     *assister à* = assistir a (presenciar), *propre* = limpo / próprio, *brave* = corajoso,
     *exquis* = delicioso, *salade* = alface / salada, *pasta* doesn't exist (= *dossier*, *cartable*)
     — check meaning in context.
2. **The French is untouched.** French words and sentences inside a string stay exactly as they are
   (same accents, apostrophes, spaces, guillemets or *asterisks* around them). A string that is all
   French is returned identical. Keep emoji, "…", "___", numbers, names and places.
3. **Same meaning as the French (`target`).** No information added or lost.
4. **The learner must be able to reach the exact French answer.** In `exercise.source` (sentence the
   learner translates INTO French) and in hints, Spanish may carry cues like «(informal)», «(formal)»,
   «(lo dice una mujer)». Read the `target` answer and decide:
   - keep a cue only when Portuguese does not already show it. « Estou cansada. » already says a
     woman: drop that cue.
   - **you**: when the answer uses *tu*, write « você » (no cue needed); when it uses *vous* to one
     person, write « o senhor / a senhora »; when it uses *vous* to several, write « vocês ».
   - **we**: when the answer uses *on*, write « a gente »; when it uses *nous*, write « nós ».
   Do NOT add cues the answer doesn't need.
5. **Options and pairs stay distinct.** In one exercise, the options (`exercise.option`) and the right
   side of match pairs (`exercise.pair`) must remain different in Portuguese. When two Spanish texts
   collapse into one Portuguese text, disambiguate briefly (« você » / « o senhor »). The validator
   reports collisions.
6. **Kinds.**
   - `word.translation`: the Portuguese meaning of the French word (`target`), short, as in a
     dictionary: « olá », « comer », « o pão ». Infinitives bare.
   - `word.accepted`: other accepted translations of the word. A Spanish-only variant with no
     Portuguese equivalent may be `""` (dropped). Add more common Portuguese translations in
     `accepted`, keyed by the French word text (e.g. `"salut": ["oi", "tchau"]`).
   - `word.example` / `example`: translation of the French example sentence.
   - `exercise.option` / `exercise.pair`: an answer the learner picks: concise, natural.
   - `exercise.cue`: a hint in parentheses inside a French sentence (translate only the cue).
   - `context.speaker`: names stay identical; Spanish labels («Anuncio», «Camarero») are translated.
   - `context.setting` / `context.question`: scene and question for the French stimulus.
   - `writing.*`: writing tasks (title, instructions, glossary meaning, requirement labels, checklist).
   - `exercise.prompt` / `lesson.*` / `unit.*` / `grammar.*`: instructions and teaching text.
   - Notes inside French examples like «(lo dice una mujer)» are handled by code: if one appears in a
     catalog string, translate it as « (dito por uma mulher) ».
7. **Style.** Brazilian Portuguese, « você » to the learner, friendly and clear, short sentences, like a
   good app (Duolingo-like tone, not academic). Typography: curly quotes “ ” around Portuguese
   quotations; leave French guillemets and apostrophes as they are. Instructions, the same wording as
   the generated ones: « Traduza para o francês », « Complete a frase », « Ouça e escolha o que você
   ouve », « Una cada palavra ao seu significado », « Ordene as palavras », « Escreva a palavra
   completa », « O que significa “X”? », « Responda em francês », « Leia e responda », « Ouça e
   responda », « Revisão », « O que a imagem mostra? ». Grammar terms: « presente », « passé composé
   (pretérito perfeito) », « imparfait (pretérito imperfeito) », « futuro », « condicional (futuro do
   pretérito) », « subjuntivo », « partitivo », « verbos pronominais », « pronomes objeto direto/
   indireto », « concordância ».
8. **Doubts** go in `notes` (in Spanish). Never invent a French rule; if the Spanish source has an
   error, translate faithfully when possible and report it in `notes`.

## Workflow

- Read the catalog file of each of your units, write the output file, then validate:
  `npx tsx scripts/from-en-check.ts fr-pt <your units>` until 0 problems. ("sin traducir" counts other
  agents' units: ignore it.) The Spanish-residue check is heuristic and weak (Spanish and Portuguese
  share many words): re-read your text for Spanish words left untranslated (*pero*, *muy*, *también*, *ahora*, *cuando*, *palabra*, *oración*…).
- Write with a script or the Write tool; JSON must parse. Edit ONLY
  `content/from-en/fr-pt/<your units>.json`. Scratch files only in a subfolder of the scratchpad named
  after your units. No Python on this machine: use node.
- Report: per-unit counts, validator result, 5 key adaptation choices, problems found in the source.
