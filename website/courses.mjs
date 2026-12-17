// Páginas de curso: una por idioma que se aprende, en el idioma de quien aprende (español, inglés y
// francés), más un índice por idioma: /cursos/, /en/courses/ y /fr/cours/. Portugués e italiano no
// tienen índice: sólo aprenden inglés, y su portada (/pt/, /it/) ya es la página de ese curso.
//
// El temario sale de src/courses/catalog.json, una foto de producción (unidades publicadas de los
// cursos con status available). Para actualizarlo, correr CATALOG_SQL (abajo) en producción y guardar
// el resultado con la forma { "<curso>": { lessons, words, units: [{ level, emoji, title, native }] } }.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const CATALOG_SQL = `select u.course_code c,
  (select count(*) from lessons l join curriculum_units x on x.id = l.unit_id
    where x.course_code = u.course_code and x.is_published) lessons,
  (select count(distinct w.id) from words w join curriculum_units x on x.id = w.unit_id
    where x.course_code = u.course_code and x.is_published) words,
  json_agg(json_build_array(u.level, u.emoji, u.title_es, u.title_en) order by u.level, u.position) units
from curriculum_units u
where u.is_published and u.course_code in (select code from courses where coalesce(status, 'available') = 'available')
group by u.course_code order by 1`;

// Idiomas sin Ranked (languages.ranked_available = false en producción, 2026-12-16).
const NO_RANKED = new Set(['de', 'ja']);

const FLAG = { en: '🇬🇧', es: '🇪🇸', fr: '🇫🇷', it: '🇮🇹', pt: '🇧🇷', zh: '🇨🇳', de: '🇩🇪', ja: '🇯🇵' };
const FOX = { en: 'wave', es: 'wave', fr: 'point-up', it: 'celebrate', pt: 'victory', zh: 'thinking', de: 'challenge', ja: 'point-down' };
const ORDER = ['en', 'es', 'fr', 'it', 'pt', 'zh', 'de', 'ja'];

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
/** Francés: espacio fino antes de ? ! ; : y duro dentro de « » (lo revisa check.mjs). */
const frTypo = (s) =>
  s
    .replace(/ ([?!:;])/g, ' $1')
    .replace(/« /g, '« ')
    .replace(/ »/g, ' »');

// ---------------------------------------------------------------------------------------------
// Textos de interfaz por idioma de quien aprende.
// ---------------------------------------------------------------------------------------------
const UI = {
  es: {
    lang: 'es',
    base: '/cursos/',
    home: '/',
    homeName: 'Inicio',
    courses: 'Cursos',
    names: { en: 'inglés', fr: 'francés', it: 'italiano', pt: 'portugués', zh: 'chino mandarín', de: 'alemán', ja: 'japonés' },
    slugs: { en: 'ingles', fr: 'frances', it: 'italiano', pt: 'portugues', zh: 'chino', de: 'aleman', ja: 'japones' },
    cap: (s) => s[0].toUpperCase() + s.slice(1),
    title: (n, lv) => `Curso de ${n} gratis desde cero (${lv}) · Aprende jugando · PolyGo`,
    h1: (n) => `Curso de ${n} gratis, desde cero y jugando`,
    description: (n, c, lv) =>
      `Aprende ${n} desde cero hasta ${lv.split('–')[1]} con todo explicado en español: ${c.units.length} unidades, ${c.lessons} lecciones de 5 minutos, audio en cada frase y repaso inteligente. Gratis en iPhone y Android.`,
    stats: (c) => [`${c.units.length} unidades`, `${c.lessons} lecciones`, `más de ${hundreds(c.words)} palabras`],
    how: (n) => `Cómo se aprende ${n} en PolyGo`,
    howItems: (n, ranked) => [
      'Lecciones de unos 5 minutos: elegir, escuchar, escribir, ordenar frases y unir parejas.',
      'Repaso con repetición espaciada: cada palabra vuelve justo antes de que la olvides.',
      'Audio con voces naturales en cada palabra y cada frase.',
      ranked
        ? `Partidas Ranked 1 contra 1 de 60 segundos en ${n}, con ELO, rangos de Bronce a Gran Maestro y rivales de todo el mundo.`
        : `Las partidas Ranked todavía no están disponibles en ${n}: por ahora el curso es de lecciones y repaso.`,
      'Racha diaria, misiones y logros para que no lo dejes.',
    ],
    special: (n) => `Lo que hace distinto al ${n} (y cómo te ayuda PolyGo)`,
    syllabus: (c, lv) => `Temario completo: ${c.units.length} unidades de ${lv.replace('–', ' a ')}`,
    levelName: { A1: 'Principiante', A2: 'Básico', B1: 'Intermedio', B2: 'Intermedio alto' },
    levelDesc: {
      A1: 'Saludar, presentarte, los números, la familia, la comida, tu día y la ciudad.',
      A2: 'Contar lo que hiciste, viajes, restaurante y hotel, salud, planes y opiniones.',
      B1: 'Experiencias de vida, anécdotas, dar tu opinión y resolver problemas.',
      B2: 'Matices, trabajo y negociación, sociedad y actualidad.',
    },
    unitsWord: (k) => `${k} ${k === 1 ? 'unidad' : 'unidades'}`,
    faq: 'Preguntas frecuentes',
    faqs: (n, c, lv, ranked) => [
      [
        `¿El curso de ${n} es gratis?`,
        `Sí. Puedes hacer todo el curso gratis: lecciones, repaso${ranked ? ' y partidas Ranked' : ''}. PolyGo Plus es opcional y suma extras como el Coach, que entrena tus errores.`,
      ],
      [
        `¿Hasta qué nivel de ${n} llega?`,
        `Desde cero (A1) hasta ${lv.split('–')[1]} del Marco Común Europeo: ${c.units.length} unidades y ${c.lessons} lecciones, con todo explicado en español.`,
      ],
      [
        '¿Cuánto tiempo por día necesito?',
        'Con una lección de 5 minutos por día ya avanzas. Lo que más ayuda es la constancia, y la racha diaria te lo recuerda.',
      ],
    ],
    cta: 'Empieza gratis',
    ctaBody: (n) => `El curso de ${n} completo, en tu teléfono. En iPhone y Android.`,
    indexTitle: 'Cursos de idiomas gratis para hispanohablantes · PolyGo',
    indexH1: 'Cursos de idiomas <span class="grad">gratis</span>, jugando',
    indexLead:
      'Inglés, francés, italiano, portugués, chino mandarín, alemán y japonés desde cero, con todo explicado en español. Lecciones de 5 minutos, audio en cada frase, repaso inteligente y partidas en vivo.',
    indexDescription:
      'Cursos gratis de inglés (A1 a B2), francés, italiano, portugués, chino mandarín, alemán y japonés (A1 a B1) para hispanohablantes. Lecciones de 5 minutos y partidas en vivo. Gratis en iPhone y Android.',
    indexCard: (c) => `${c.units.length} unidades · ${c.lessons} lecciones`,
    other: '¿Hablas otro idioma?',
    otherLinks: [
      ['/en/courses/', 'English speakers: Spanish, French, Italian, Portuguese, Chinese, German and Japanese'],
      ['/fr/cours/', 'Francophones : anglais, espagnol, italien, portugais, chinois, allemand et japonais'],
      ['/pt/', 'Falantes de português: inglês do A1 ao B2'],
      ['/it/', 'Chi parla italiano: inglese dall’A1 al B2'],
    ],
  },
  en: {
    lang: 'en',
    base: '/en/courses/',
    home: '/en/',
    homeName: 'Home',
    courses: 'Courses',
    names: { es: 'Spanish', fr: 'French', it: 'Italian', pt: 'Portuguese', zh: 'Mandarin Chinese', de: 'German', ja: 'Japanese' },
    slugs: { es: 'spanish', fr: 'french', it: 'italian', pt: 'portuguese', zh: 'chinese', de: 'german', ja: 'japanese' },
    cap: (s) => s,
    title: (n, lv) => `Free ${n} Course for Beginners (${lv}) · Learn by Playing · PolyGo`,
    h1: (n) => `Learn ${n} for free, from zero, by playing`,
    description: (n, c, lv) =>
      `Learn ${n} from zero to ${lv.split('–')[1]}, explained in English: ${c.units.length} units, ${c.lessons} five-minute lessons, audio for every sentence and smart review. Free on iPhone and Android.`,
    stats: (c) => [`${c.units.length} units`, `${c.lessons} lessons`, `${hundreds(c.words)}+ words`],
    how: (n) => `How you learn ${n} on PolyGo`,
    howItems: (n, ranked) => [
      'Five-minute lessons: pick, listen, type, put sentences in order and match pairs.',
      'Spaced-repetition review: every word comes back right before you forget it.',
      'Natural-sounding audio for every word and every sentence.',
      ranked
        ? `60-second 1v1 Ranked matches in ${n}, with ELO, ranks from Bronze to Grandmaster and opponents from all over the world.`
        : `Ranked matches aren’t available in ${n} yet: for now the course is lessons and review.`,
      'Daily streak, missions and achievements to keep you going.',
    ],
    special: (n) => `What makes ${n} different (and how PolyGo helps)`,
    syllabus: (c, lv) => `Full syllabus: ${c.units.length} units from ${lv.replace('–', ' to ')}`,
    levelName: { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper intermediate' },
    levelDesc: {
      A1: 'Greetings, introducing yourself, numbers, family, food, your day and the city.',
      A2: 'Saying what you did, trips, restaurants and hotels, health, plans and opinions.',
      B1: 'Life experiences, anecdotes, giving your opinion and solving problems.',
      B2: 'Nuance, work and negotiation, society and current affairs.',
    },
    unitsWord: (k) => `${k} ${k === 1 ? 'unit' : 'units'}`,
    faq: 'FAQ',
    faqs: (n, c, lv, ranked) => [
      [
        `Is the ${n} course free?`,
        `Yes. You can do the whole course for free: lessons, review${ranked ? ' and Ranked matches' : ''}. PolyGo Plus is optional and adds extras like the Coach, which trains your mistakes.`,
      ],
      [
        `What level of ${n} does it reach?`,
        `From zero (A1) to ${lv.split('–')[1]} on the CEFR scale: ${c.units.length} units and ${c.lessons} lessons, all explained in English.`,
      ],
      [
        'How much time do I need each day?',
        'One five-minute lesson a day is enough to make progress. Consistency matters most, and your daily streak reminds you.',
      ],
    ],
    cta: 'Start for free',
    ctaBody: (n) => `The full ${n} course on your phone. On iPhone and Android.`,
    indexTitle: 'Free Language Courses for English Speakers · PolyGo',
    indexH1: 'Free language courses, <span class="grad">by playing</span>',
    indexLead:
      'Spanish, French, Italian, Portuguese, Mandarin Chinese, German and Japanese from zero, explained in English. Five-minute lessons, audio for every sentence, smart review and live matches.',
    indexDescription:
      'Free Spanish, French, Italian, Portuguese, Mandarin Chinese, German and Japanese courses (A1 to B1) for English speakers. Five-minute lessons and live matches. Free on iPhone and Android.',
    indexCard: (c) => `${c.units.length} units · ${c.lessons} lessons`,
    other: 'Do you speak another language?',
    otherLinks: [
      ['/cursos/', 'Hispanohablantes: inglés, francés, italiano, portugués, chino, alemán y japonés'],
      ['/fr/cours/', 'Francophones : anglais, espagnol, italien, portugais, chinois, allemand et japonais'],
      ['/pt/', 'Falantes de português: inglês do A1 ao B2'],
      ['/it/', 'Chi parla italiano: inglese dall’A1 al B2'],
    ],
  },
  fr: {
    lang: 'fr',
    base: '/fr/cours/',
    home: '/fr/',
    homeName: 'Accueil',
    courses: 'Cours',
    names: { en: 'anglais', es: 'espagnol', it: 'italien', pt: 'portugais', zh: 'chinois mandarin', de: 'allemand', ja: 'japonais' },
    slugs: { en: 'anglais', es: 'espagnol', it: 'italien', pt: 'portugais', zh: 'chinois', de: 'allemand', ja: 'japonais' },
    cap: (s) => s[0].toUpperCase() + s.slice(1),
    h1: (n) => `${de(n)} gratuit, depuis zéro, en jouant`,
    stats: (c) => [`${c.units.length} unités`, `${c.lessons} leçons`, `plus de ${hundreds(c.words)} mots`],
    how: (n) => `Comment on apprend ${le(n)} avec PolyGo`,
    howItems: (n, ranked) => [
      'Des leçons d’environ 5 minutes : choisir, écouter, écrire, remettre des phrases dans l’ordre et associer des paires.',
      'Une révision par répétition espacée : chaque mot revient juste avant que tu l’oublies.',
      'De l’audio avec des voix naturelles pour chaque mot et chaque phrase.',
      ranked
        ? `Des parties Ranked en 1 contre 1 de 60 secondes en ${n}, avec ELO, des rangs de Bronze à Grand Maître et des adversaires du monde entier.`
        : `Les parties Ranked ne sont pas encore disponibles en ${n} : pour l’instant, le cours se compose de leçons et de révisions.`,
      'Série quotidienne, missions et succès pour ne pas lâcher.',
    ],
    special: (n) => `Ce qui rend ${le(n)} différent (et comment PolyGo t’aide)`,
    syllabus: (c, lv) => `Programme complet : ${c.units.length} unités, de ${lv.replace('–', ' à ')}`,
    levelName: { A1: 'Débutant', A2: 'Élémentaire', B1: 'Intermédiaire', B2: 'Intermédiaire avancé' },
    levelDesc: {
      A1: 'Saluer, te présenter, les nombres, la famille, la nourriture, ta journée et la ville.',
      A2: 'Raconter ce que tu as fait, les voyages, le restaurant et l’hôtel, la santé, les projets et les opinions.',
      B1: 'Expériences de vie, anecdotes, donner ton avis et résoudre des problèmes.',
      B2: 'Nuances, travail et négociation, société et actualité.',
    },
    unitsWord: (k) => `${k} ${k === 1 ? 'unité' : 'unités'}`,
    faq: 'Questions fréquentes',
    faqs: (n, c, lv, ranked) => [
      [
        `Le cours ${du(n)} est-il gratuit ?`,
        `Oui. Tu peux faire tout le cours gratuitement : leçons, révision${ranked ? ' et parties Ranked' : ''}. PolyGo Plus est optionnel et ajoute des extras comme le Coach, qui entraîne tes erreurs.`,
      ],
      [
        `Jusqu’à quel niveau va le cours ${du(n)} ?`,
        `De zéro (A1) jusqu’au ${lv.split('–')[1]} du Cadre européen commun : ${c.units.length} unités et ${c.lessons} leçons, tout expliqué en français.`,
      ],
      [
        'Combien de temps par jour faut-il ?',
        'Une leçon de 5 minutes par jour suffit pour progresser. Le plus important, c’est la régularité, et ta série quotidienne te le rappelle.',
      ],
    ],
    cta: 'Commence gratuitement',
    ctaBody: (n) => `Le cours ${du(n)} complet, sur ton téléphone. Sur iPhone et Android.`,
    indexTitle: 'Cours de langues gratuits pour francophones · PolyGo',
    indexH1: 'Des cours de langues <span class="grad">gratuits</span>, en jouant',
    indexLead:
      'Anglais, espagnol, italien, portugais, chinois mandarin, allemand et japonais depuis zéro, expliqués en français. Des leçons de 5 minutes, de l’audio pour chaque phrase, une révision intelligente et des parties en direct.',
    indexDescription:
      'Cours gratuits d’anglais (A1 à B2), d’espagnol, d’italien, de portugais, de chinois mandarin, d’allemand et de japonais (A1 à B1) pour francophones. Leçons de 5 minutes et parties en direct. Gratuit sur iPhone et Android.',
    indexCard: (c) => `${c.units.length} unités · ${c.lessons} leçons`,
    other: 'Tu parles une autre langue ?',
    otherLinks: [
      ['/cursos/', 'Hispanohablantes: inglés, francés, italiano, portugués, chino, alemán y japonés'],
      ['/en/courses/', 'English speakers: Spanish, French, Italian, Portuguese, Chinese, German and Japanese'],
      ['/pt/', 'Falantes de português: inglês do A1 ao B2'],
      ['/it/', 'Chi parla italiano: inglese dall’A1 al B2'],
    ],
  },
};

// Francés: artículos y preposiciones delante del nombre del idioma.
const VOWEL = /^[aeiouéèêh]/i;
function le(n) {
  return VOWEL.test(n) ? `l’${n}` : `le ${n}`;
}
function du(n) {
  return VOWEL.test(n) ? `d’${n}` : `de ${n}`;
}
function de(n) {
  return `Cours ${du(n)}`;
}
UI.fr.title = (n, lv) => `${de(n)} gratuit pour débutants (${lv}) · Apprendre en jouant · PolyGo`;
UI.fr.description = (n, c, lv) =>
  `Apprends ${le(n)} depuis zéro jusqu’au ${lv.split('–')[1]}, expliqué en français : ${c.units.length} unités, ${c.lessons} leçons de 5 minutes, de l’audio pour chaque phrase et une révision intelligente. Gratuit sur iPhone et Android.`;

function hundreds(n) {
  return Math.floor(n / 100) * 100;
}

// ---------------------------------------------------------------------------------------------
// Lo propio de cada idioma, escrito para cada idioma de quien aprende: introducción, lo que lo
// hace distinto y una pregunta frecuente. Sólo cosas ciertas del curso y de la app.
// ---------------------------------------------------------------------------------------------
const TEXT = {
  es: {
    en: {
      intro:
        'El inglés es el idioma que más puertas abre: trabajo, viajes, series e internet. En PolyGo lo aprendes desde cero hasta B2, con todo explicado en español y en ratos de 5 minutos.',
      special: [
        ['Lo más usado, primero', 'Con to be, el presente simple y can ya armas casi todo el A1. El curso arranca por ahí y suma lo demás de a poco.'],
        ['Mucho oído', 'En inglés la escritura no dice cómo suena una palabra. Por eso cada palabra y cada frase tiene audio, y hay ejercicios de escuchar y escribir.'],
        ['Hasta B2', 'El último nivel trabaja matices, trabajo, negociación y temas de actualidad, para usar el inglés en serio.'],
      ],
      faq: ['¿Necesito saber algo de inglés para empezar?', 'No. El curso empieza en A1 con saludos, el verbo to be y los números, y cada consigna está en español.'],
    },
    fr: {
      intro:
        'El francés comparte miles de palabras con el español; lo difícil es cómo suena. En PolyGo lo aprendes desde cero hasta B1, con audio en cada ejercicio y todo explicado en español.',
      special: [
        ['Se escribe de una forma y suena de otra', 'Las consonantes finales casi nunca se pronuncian y la liaison une palabras. Escuchar cada frase antes de leerla es lo que más ayuda, y cada ejercicio trae su audio.'],
        ['être y avoir desde el principio', 'Son la base de casi todo, incluso del pasado (passé composé), así que aparecen desde las primeras unidades.'],
        ['Falsos amigos', 'Quitter es irse, rester es quedarse y constipé no es resfriado. El curso los marca para que no te confundas.'],
      ],
      faq: ['¿El francés es difícil para hispanohablantes?', 'El vocabulario y la gramática son cercanos al español. Lo más difícil es la pronunciación, y se aprende escuchando mucho.'],
    },
    it: {
      intro:
        'El italiano es de los idiomas más rápidos para hispanohablantes: gran parte del vocabulario se parece y se pronuncia casi como se escribe. En PolyGo lo aprendes desde cero hasta B1.',
      special: [
        ['Dobles consonantes', 'Pala y palla no son lo mismo. Con el audio de cada palabra aprendes a oír y a decir la diferencia.'],
        ['El pasado con essere o avere', 'El passato prossimo usa dos auxiliares distintos según el verbo. El curso lo practica con frases de todos los días.'],
        ['Falsos amigos', 'Burro es mantequilla y salire es salir, pero también subir. Parecerse al español ayuda, siempre que no te confíes.'],
      ],
      faq: ['¿Es fácil el italiano si hablo español?', 'Sí, es de los más cercanos: entiendes mucho desde el principio. Lo que más hay que practicar son las dobles consonantes y los falsos amigos.'],
    },
    pt: {
      intro:
        'El portugués de Brasil se entiende bastante leyendo, pero al oírlo cambia mucho. En PolyGo lo aprendes desde cero hasta B1, con audio en cada frase y todo explicado en español.',
      special: [
        ['Vocales nasales', 'Não, mãe y bem tienen sonidos que el español no tiene. Escucharlos una y otra vez es la forma de aprenderlos.'],
        ['Falsos amigos', 'Esquisito es raro, polvo es pulpo y exquisito se dice gostoso. El curso los marca para que no te confundas.'],
        ['Mucho en común', 'Los verbos y la gramática son parecidos al español, así que avanzas rápido y puedes concentrarte en la pronunciación.'],
      ],
      faq: ['¿Qué portugués enseña PolyGo?', 'Portugués de Brasil, el que más se habla en el mundo, con voces brasileñas en el audio.'],
    },
    zh: {
      intro:
        'El chino mandarín parece imposible hasta que lo empiezas: no tiene conjugaciones ni géneros, y los tonos se aprenden escuchando. En PolyGo lo aprendes desde cero hasta B1, con caracteres simplificados y pinyin.',
      special: [
        ['Tonos desde la primera unidad', 'En chino el tono cambia el significado de la palabra. Por eso la primera unidad es de tonos y saludos, y cada palabra trae su audio.'],
        ['Pinyin encima de los caracteres', 'Puedes ver cómo se lee cada carácter mientras aprendes, y ocultarlo cuando ya lo reconoces.'],
        ['Escribir sin teclado chino', 'Escribes en pinyin, sin tonos, y eliges el carácter en una barra sobre el teclado, como en un teléfono chino.'],
      ],
      faq: ['¿Tengo que saber escribir caracteres chinos?', 'No para empezar. Lees con ayuda del pinyin y escribes en pinyin eligiendo el carácter. Los caracteres se van reconociendo con la práctica.'],
    },
    de: {
      intro:
        'El alemán tiene fama de difícil, pero se pronuncia como se escribe y se ordena con reglas claras. En PolyGo lo aprendes desde cero hasta B1, con todo explicado en español.',
      special: [
        ['der, die, das', 'Cada sustantivo tiene género y conviene aprenderlo junto con la palabra. El curso siempre te muestra el artículo.'],
        ['Los casos, de a poco', 'La gramática alemana llega por partes, siempre dentro de frases de todos los días y no con tablas para memorizar.'],
        ['Sin teclado alemán', 'Puedes escribir ss en lugar de ß, y ae, oe o ue en lugar de ä, ö o ü: las respuestas cuentan como correctas.'],
      ],
      faq: ['¿Puedo escribir en alemán sin teclado alemán?', 'Sí. PolyGo acepta ss por ß y ae, oe o ue por ä, ö y ü, así que no necesitas cambiar el teclado.'],
    },
    ja: {
      intro:
        'El japonés suena más familiar de lo que parece para un hispanohablante: sus vocales son casi las mismas. En PolyGo lo aprendes desde cero hasta B1, con japonés real y ayuda en romaji.',
      special: [
        ['Japonés de verdad', 'Hiragana, katakana y kanji en las palabras del vocabulario, con espacios entre palabras para que leer al principio no sea un muro.'],
        ['Romaji encima', 'Puedes mostrar cómo se lee cada palabra en letras latinas y ocultarlo cuando ya lees solo.'],
        ['Escribir en romaji', 'Escribes con tu teclado normal y eliges la palabra en kana o kanji en una barra sobre el teclado.'],
      ],
      faq: ['¿Necesito saber hiragana para empezar?', 'No. Puedes activar el romaji y leer con él desde la primera lección; el hiragana se va aprendiendo con la práctica.'],
    },
  },
  en: {
    es: {
      intro:
        'Spanish is one of the most useful languages an English speaker can learn, and one of the most approachable: it’s spoken the way it’s written. On PolyGo you learn it from zero to B1, explained in English.',
      special: [
        ['Ser vs. estar', 'Two verbs for “to be” is the classic beginner trap. The course practices both with everyday sentences so you get a feel for when to use each.'],
        ['Gender and conjugation', 'Every noun is masculine or feminine and verbs change with the person. You learn them in small steps, always inside real sentences.'],
        ['False friends', 'Embarazada means pregnant and éxito means success. The course flags them so they don’t catch you out.'],
      ],
      faq: ['Is Spanish hard for English speakers?', 'It’s one of the easier languages for English speakers: pronunciation is regular and lots of vocabulary looks familiar. Verb conjugation and ser vs. estar take the most practice.'],
    },
    fr: {
      intro:
        'English already borrows thousands of words from French, so you recognize more than you think. The hard part is how it sounds. On PolyGo you learn French from zero to B1, with audio in every exercise.',
      special: [
        ['Written one way, said another', 'Final consonants are usually silent and liaison links words together. Hearing each sentence before reading it helps most, and every exercise has audio.'],
        ['être and avoir from the start', 'They’re the base of almost everything, including the past tense (passé composé), so they show up in the first units.'],
        ['Gender everywhere', 'Le or la, un or une: you learn each noun with its article from day one.'],
      ],
      faq: ['Is French hard for English speakers?', 'Vocabulary is surprisingly familiar. Pronunciation and gender are the tricky parts, and both get easier by listening a lot.'],
    },
    it: {
      intro:
        'Italian is pronounced almost exactly as it’s written, which makes it one of the friendliest languages to start. On PolyGo you learn it from zero to B1, explained in English.',
      special: [
        ['Double consonants', 'Pala and palla are different words. Audio for every word trains you to hear and say the difference.'],
        ['The past with essere or avere', 'The passato prossimo uses two different helpers depending on the verb. The course practices it with everyday sentences.'],
        ['Familiar vocabulary', 'Lots of Italian words share Latin roots with English ones, so reading comes quickly.'],
      ],
      faq: ['Is Italian a good first language to learn?', 'Yes: spelling matches pronunciation, and much of the vocabulary looks familiar. Gender and verb endings take the most practice.'],
    },
    pt: {
      intro:
        'Brazilian Portuguese is warm, musical and spoken by more than 200 million people. On PolyGo you learn it from zero to B1, with Brazilian voices and everything explained in English.',
      special: [
        ['Nasal vowels', 'Não, mãe and bem have sounds English doesn’t have. Hearing them again and again is how you learn them.'],
        ['Gender and conjugation', 'Nouns are masculine or feminine and verbs change with the person. You learn them in small steps, inside real sentences.'],
        ['Brazilian, not European', 'The course teaches the Portuguese of Brazil, the most widely spoken variety.'],
      ],
      faq: ['Which Portuguese does PolyGo teach?', 'Brazilian Portuguese, with Brazilian voices in the audio.'],
    },
    zh: {
      intro:
        'Mandarin looks impossible until you start: there are no verb conjugations, no genders and no plurals, and the tones are learned by ear. On PolyGo you learn it from zero to B1, with simplified characters and pinyin.',
      special: [
        ['Tones from the first unit', 'In Mandarin the tone changes the meaning of a word. That’s why the first unit is tones and greetings, and every word has audio.'],
        ['Pinyin above the characters', 'You can see how each character is read while you learn, and hide it once you recognize it.'],
        ['Typing without a Chinese keyboard', 'You type pinyin, without tone marks, and pick the character from a bar above the keyboard, just like on a Chinese phone.'],
      ],
      faq: ['Do I need to know how to write Chinese characters?', 'Not to start. You read with pinyin help and type in pinyin, picking the character. You learn to recognize characters as you practice.'],
    },
    de: {
      intro:
        'German and English are close relatives, so a lot of basic vocabulary is familiar: Haus, Hand, Wasser. On PolyGo you learn German from zero to B1, explained in English.',
      special: [
        ['der, die, das', 'Every noun has a gender, and it’s best learned together with the word. The course always shows you the article.'],
        ['Grammar, step by step', 'German grammar comes in small pieces, always inside everyday sentences rather than tables to memorize.'],
        ['No German keyboard needed', 'You can type ss instead of ß, and ae, oe or ue instead of ä, ö or ü: answers still count as correct.'],
      ],
      faq: ['Can I type German without a German keyboard?', 'Yes. PolyGo accepts ss for ß and ae, oe or ue for ä, ö and ü, so you don’t need to switch keyboards.'],
    },
    ja: {
      intro:
        'Japanese has just five vowels and very regular pronunciation, so speaking it is easier than it looks. On PolyGo you learn it from zero to B1, with real Japanese and romaji help.',
      special: [
        ['Real Japanese', 'Hiragana, katakana and kanji for vocabulary words, with spaces between words so reading isn’t a wall at the beginning.'],
        ['Romaji on top', 'You can show how each word is read in Latin letters and hide it once you can read on your own.'],
        ['Type in romaji', 'You type with your normal keyboard and pick the word in kana or kanji from a bar above the keyboard.'],
      ],
      faq: ['Do I need to know hiragana before I start?', 'No. You can turn on romaji and read with it from the first lesson; hiragana comes with practice.'],
    },
  },
  fr: {
    en: {
      intro:
        'Tu connais déjà des centaines de mots anglais venus du français. Ce qui demande du travail, c’est la prononciation et l’usage. Avec PolyGo, tu apprends l’anglais depuis zéro jusqu’au B2, tout expliqué en français.',
      special: [
        ['L’essentiel d’abord', 'Avec to be, le présent simple et can, tu construis presque tout le A1. Le cours commence par là et ajoute le reste petit à petit.'],
        ['Beaucoup d’écoute', 'En anglais, l’écriture ne dit pas comment un mot se prononce. Chaque mot et chaque phrase ont donc leur audio.'],
        ['Jusqu’au B2', 'Le dernier niveau travaille les nuances, le travail, la négociation et l’actualité, pour utiliser l’anglais pour de vrai.'],
      ],
      faq: ['Faut-il déjà savoir un peu d’anglais pour commencer ?', 'Non. Le cours commence au A1 avec les salutations, le verbe to be et les nombres, et chaque consigne est en français.'],
    },
    es: {
      intro:
        'L’espagnol est l’une des langues les plus proches du français : beaucoup de mots se ressemblent et il se prononce comme il s’écrit. Avec PolyGo, tu l’apprends depuis zéro jusqu’au B1, tout expliqué en français.',
      special: [
        ['Ser ou estar', 'Deux verbes pour « être », c’est le piège classique des débutants. Le cours les fait pratiquer avec des phrases du quotidien pour que tu sentes quand utiliser chacun.'],
        ['La jota et le r roulé', 'Les sons qui n’existent pas en français s’apprennent à l’oreille, et chaque mot a son audio.'],
        ['Faux amis', 'Embarazada veut dire enceinte et constipado, enrhumé. Le cours te les signale pour éviter les surprises.'],
      ],
      faq: ['L’espagnol est-il facile pour un francophone ?', 'C’est l’une des langues les plus accessibles : la grammaire ressemble au français et la prononciation est régulière. Ser et estar demandent le plus de pratique.'],
    },
    it: {
      intro:
        'L’italien est un cousin proche du français : tu comprends beaucoup dès le début, et il se prononce presque comme il s’écrit. Avec PolyGo, tu l’apprends depuis zéro jusqu’au B1.',
      special: [
        ['Les consonnes doubles', 'Pala et palla, ce n’est pas la même chose. L’audio de chaque mot t’apprend à entendre et à dire la différence.'],
        ['Le passé avec essere ou avere', 'Comme le passé composé, le passato prossimo change d’auxiliaire selon le verbe. Tu as déjà une longueur d’avance.'],
        ['Faux amis', 'Burro veut dire beurre et la camera, la chambre. Le cours te les signale.'],
      ],
      faq: ['L’italien est-il facile pour un francophone ?', 'Oui, c’est l’une des langues les plus proches du français. Les consonnes doubles et quelques faux amis demandent le plus de pratique.'],
    },
    pt: {
      intro:
        'Le portugais du Brésil partage avec le français ses sons nasaux et beaucoup de vocabulaire. Avec PolyGo, tu l’apprends depuis zéro jusqu’au B1, avec des voix brésiliennes et tout expliqué en français.',
      special: [
        ['Les voyelles nasales', 'Não, mãe, bem : un francophone a déjà l’oreille pour ces sons, il reste à les placer au bon endroit.'],
        ['Genre et conjugaison', 'Comme en français, les noms sont masculins ou féminins et les verbes changent selon la personne. Tu apprends tout dans de vraies phrases.'],
        ['Brésilien, pas européen', 'Le cours enseigne le portugais du Brésil, la variante la plus parlée.'],
      ],
      faq: ['Quel portugais enseigne PolyGo ?', 'Le portugais du Brésil, avec des voix brésiliennes pour l’audio.'],
    },
    zh: {
      intro:
        'Le chinois mandarin semble impossible jusqu’à ce que tu commences : pas de conjugaison, pas de genre, et les tons s’apprennent à l’oreille. Avec PolyGo, tu l’apprends depuis zéro jusqu’au B1, avec les caractères simplifiés et le pinyin.',
      special: [
        ['Les tons dès la première unité', 'En chinois, le ton change le sens du mot. C’est pour ça que la première unité porte sur les tons et les salutations, et chaque mot a son audio.'],
        ['Le pinyin au-dessus des caractères', 'Tu peux voir comment se lit chaque caractère pendant que tu apprends, et le masquer quand tu le reconnais.'],
        ['Écrire sans clavier chinois', 'Tu tapes en pinyin, sans les tons, et tu choisis le caractère dans une barre au-dessus du clavier, comme sur un téléphone chinois.'],
      ],
      faq: ['Faut-il savoir écrire les caractères chinois ?', 'Pas pour commencer. Tu lis avec l’aide du pinyin et tu écris en pinyin en choisissant le caractère. Les caractères se reconnaissent avec la pratique.'],
    },
    de: {
      intro:
        'L’allemand a la réputation d’être difficile, mais il se prononce comme il s’écrit et suit des règles claires. Avec PolyGo, tu l’apprends depuis zéro jusqu’au B1, tout expliqué en français.',
      special: [
        ['der, die, das', 'Chaque nom a un genre, souvent différent du français, et il vaut mieux l’apprendre avec le mot. Le cours te montre toujours l’article.'],
        ['La grammaire, pas à pas', 'La grammaire allemande arrive par petites étapes, toujours dans des phrases du quotidien plutôt que dans des tableaux à apprendre par cœur.'],
        ['Pas besoin de clavier allemand', 'Tu peux écrire ss au lieu de ß, et ae, oe ou ue au lieu de ä, ö ou ü : les réponses comptent comme correctes.'],
      ],
      faq: ['Puis-je écrire en allemand sans clavier allemand ?', 'Oui. PolyGo accepte ss pour ß et ae, oe ou ue pour ä, ö et ü, donc pas besoin de changer de clavier.'],
    },
    ja: {
      intro:
        'Le japonais n’a que cinq voyelles et une prononciation très régulière : le parler est plus simple qu’il n’y paraît. Avec PolyGo, tu l’apprends depuis zéro jusqu’au B1, en vrai japonais avec l’aide du romaji.',
      special: [
        ['Du vrai japonais', 'Hiragana, katakana et kanji pour les mots du vocabulaire, avec des espaces entre les mots pour que la lecture ne soit pas un mur au début.'],
        ['Le romaji au-dessus', 'Tu peux afficher la lecture de chaque mot en lettres latines et la masquer quand tu lis seul.'],
        ['Écrire en romaji', 'Tu tapes avec ton clavier habituel et tu choisis le mot en kana ou en kanji dans une barre au-dessus du clavier.'],
      ],
      faq: ['Faut-il connaître les hiragana pour commencer ?', 'Non. Tu peux activer le romaji et lire avec dès la première leçon ; les hiragana s’apprennent avec la pratique.'],
    },
  },
};

// ---------------------------------------------------------------------------------------------

/** Cursos que tienen página: los del catálogo con idioma de apoyo es, en o fr. */
export function loadCourses(src) {
  const catalog = JSON.parse(readFileSync(join(src, 'courses', 'catalog.json'), 'utf8'));
  const list = [];
  for (const [code, data] of Object.entries(catalog)) {
    const [target, , source] = code.split('-');
    const ui = UI[source];
    if (!ui || !TEXT[source]?.[target]) continue;
    const levels = [...new Set(data.units.map((u) => u.level))].sort();
    list.push({
      code,
      target,
      source,
      ...data,
      ranked: !NO_RANKED.has(target),
      levelRange: `${levels[0]}–${levels.at(-1)}`,
      levels,
      name: ui.names[target],
      path: `${ui.base}${ui.slugs[target]}`,
      out: `${ui.base.slice(1)}${ui.slugs[target]}.html`,
    });
  }
  list.sort((a, b) => ORDER.indexOf(a.target) - ORDER.indexOf(b.target));
  return list;
}

/** Título de unidad en el idioma meta, sin la traducción latina que traen algunas (你好！Tones…). */
function nativeTitle(c, u) {
  let n = (u.native || '').trim();
  if (c.target === 'zh' || c.target === 'ja') n = n.replace(/\s+[A-Za-z][A-Za-z ,'’&-]*$/, '').trim();
  return n && n.toLowerCase() !== u.title.toLowerCase() ? n : '';
}

const TARGET_LANG = { en: 'en', es: 'es', fr: 'fr', it: 'it', pt: 'pt-BR', zh: 'zh-Hans', de: 'de', ja: 'ja' };

function pageHtml(c, all) {
  const ui = UI[c.source];
  const tx = TEXT[c.source][c.target];
  const fix = c.source === 'fr' ? frTypo : (s) => s;
  const T = (s) => fix(esc(s));
  const n = c.name;
  const N = ui.cap(n);
  const siblings = all.filter((x) => x.source === c.source && x !== c);
  const levels = c.levels
    .map((lv) => {
      const units = c.units.filter((u) => u.level === lv);
      return `<h3>${lv} · ${T(ui.levelName[lv])} <small>(${T(ui.unitsWord(units.length))})</small></h3>
            <p>${T(ui.levelDesc[lv])}</p>
            <ol class="units">
              ${units
                .map((u) => {
                  const nt = nativeTitle(c, u);
                  return `<li><span class="u-emoji" aria-hidden="true">${esc(u.emoji || '•')}</span><span class="u-t">${T(u.title)}</span>${nt ? `<span class="u-n" lang="${TARGET_LANG[c.target]}">${esc(nt)}</span>` : ''}</li>`;
                })
                .join('\n              ')}
            </ol>`;
    })
    .join('\n            ');
  const faqs = [tx.faq, ...ui.faqs(n, c, c.levelRange, c.ranked)];
  return `<!doctype html>
<html lang="${ui.lang}">
  <head>
{{> head}}
  </head>
  <body class="home blog course">
{{> nav}}
    <main>
      <article class="post">
        <header class="post-hero">
          <div class="aurora soft" aria-hidden="true"><span class="blob b1"></span><span class="blob b2"></span></div>
          <div class="wrap post-hero-grid">
            <div>
              <nav class="crumbs" aria-label="breadcrumb"><a href="${ui.home}">${T(ui.homeName)}</a><span>›</span><a href="${ui.base}">${T(ui.courses)}</a><span>›</span><span>${T(N)}</span></nav>
              <h1>${T(ui.h1(n))}</h1>
              <p class="lead">${T(tx.intro)}</p>
              <p class="course-stats">${ui.stats(c).map((s) => `<span>${T(s)}</span>`).join('')}<span>${c.levelRange}</span></p>
            </div>
            <img class="post-fox" src="/assets/img/fox/${FOX[c.target]}.webp" alt="" width="220" height="255" />
          </div>
        </header>
        <div class="wrap post-layout">
          <div class="prose">
            <h2>${T(ui.how(n))}</h2>
            <ul class="cards">
              ${ui.howItems(n, c.ranked).map((s) => `<li>${T(s)}</li>`).join('\n              ')}
            </ul>

            <h2>${T(ui.special(n))}</h2>
            <ul class="cards">
              ${tx.special.map(([h, b]) => `<li><strong>${T(h)}.</strong> ${T(b)}</li>`).join('\n              ')}
            </ul>

            <h2>${T(ui.syllabus(c, c.levelRange))}</h2>
            ${levels}

            <h2>${T(ui.faq)}</h2>
            <div class="faq">
              ${faqs
                .map(
                  ([q, a]) => `<details class="faq-item">
                <summary>${T(q)}</summary>
                <p>${T(a)}</p>
              </details>`,
                )
                .join('\n              ')}
            </div>
          </div>
          <aside class="post-cta">
            <img src="/assets/img/icon-192.png" alt="" width="72" height="72" />
            <strong>${T(ui.cta)}</strong>
            <p>${T(ui.ctaBody(n))}</p>
            {{stores}}
          </aside>
        </div>
      </article>
      <section class="wrap related" aria-label="${T(ui.courses)}">
        <h2>${T(ui.courses)}</h2>
        <div class="post-grid">
          ${siblings.map((s) => card(s, T)).join('\n          ')}
        </div>
      </section>
    </main>
{{> footer}}
  </body>
</html>
`;
}

function card(c, T) {
  const ui = UI[c.source];
  return `<a class="post-card course-card" href="${c.path}">
            <span class="course-flag" aria-hidden="true">${FLAG[c.target]}</span>
            <span class="post-card-cat">${c.levelRange}</span>
            <strong>${T(ui.cap(c.name))}</strong>
            <span class="post-card-ex">${T(TEXT[c.source][c.target].intro.split(/(?<=\.)\s/)[0])}</span>
            <span class="post-card-meta">${T(ui.indexCard(c))}</span>
          </a>`;
}

function indexHtml(source, courses) {
  const ui = UI[source];
  const fix = source === 'fr' ? frTypo : (s) => s;
  const T = (s) => fix(esc(s));
  return `<!doctype html>
<html lang="${ui.lang}">
  <head>
{{> head}}
  </head>
  <body class="home blog course">
{{> nav}}
    <main>
      <header class="post-hero blog-hero">
        <div class="aurora soft" aria-hidden="true"><span class="blob b1"></span><span class="blob b2"></span></div>
        <div class="wrap post-hero-grid">
          <div>
            <nav class="crumbs" aria-label="breadcrumb"><a href="${ui.home}">${T(ui.homeName)}</a><span>›</span><span>${T(ui.courses)}</span></nav>
            <h1>${fix(ui.indexH1)}</h1>
            <p class="lead">${T(ui.indexLead)}</p>
          </div>
          <img class="post-fox" src="/assets/img/fox/wave.webp" alt="" width="220" height="255" />
        </div>
      </header>
      <section class="wrap blog-group">
        <div class="post-grid">
          ${courses.map((c) => card(c, T)).join('\n          ')}
        </div>
      </section>
      <section class="wrap blog-group">
        <h2>${T(ui.other)}</h2>
        <ul class="course-other">
          ${ui.otherLinks.map(([href, text]) => `<li><a href="${href}">${esc(source === 'fr' || href.startsWith('/fr') ? frTypo(text) : text)}</a></li>`).join('\n          ')}
        </ul>
      </section>
    </main>
{{> footer}}
  </body>
</html>
`;
}

function jsonLd(c, siteUrl) {
  const ui = UI[c.source];
  const tx = TEXT[c.source][c.target];
  const url = `${siteUrl}${c.path}`;
  const org = { '@type': 'Organization', name: 'PolyGo', url: `${siteUrl}/`, logo: `${siteUrl}/assets/img/icon-512.png` };
  const faqs = [tx.faq, ...ui.faqs(c.name, c, c.levelRange, c.ranked)];
  const fix = c.source === 'fr' ? frTypo : (s) => s;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: fix(ui.h1(c.name)),
      description: fix(ui.description(c.name, c, c.levelRange)),
      url,
      inLanguage: ui.lang,
      teaches: ui.cap(c.name),
      educationalLevel: `${c.levelRange} (CEFR)`,
      numberOfLessons: c.lessons,
      provider: org,
      offers: [{ '@type': 'Offer', category: 'Free', price: 0, priceCurrency: 'USD' }],
      hasCourseInstance: [{ '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: 'PT5M' }],
      syllabusSections: c.levels.map((lv) => ({
        '@type': 'Syllabus',
        name: `${lv} · ${ui.levelName[lv]}`,
        description: c.units.filter((u) => u.level === lv).map((u) => u.title).join(', '),
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ui.homeName, item: `${siteUrl}${ui.home}` },
        { '@type': 'ListItem', position: 2, name: ui.courses, item: `${siteUrl}${ui.base}` },
        { '@type': 'ListItem', position: 3, name: ui.cap(c.name), item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({
        '@type': 'Question',
        name: fix(q),
        acceptedAnswer: { '@type': 'Answer', text: fix(a) },
      })),
    },
  ];
}

/** Páginas para build.mjs: índices y cursos, cada una con su HTML y sus datos estructurados. */
export function coursePages(courses, siteUrl) {
  const pages = [];
  for (const source of Object.keys(UI)) {
    const ui = UI[source];
    const list = courses.filter((c) => c.source === source);
    if (!list.length) continue;
    const fix = source === 'fr' ? frTypo : (s) => s;
    pages.push({
      out: `${ui.base.slice(1)}index.html`,
      source: indexHtml(source, list),
      path: ui.base,
      lang: ui.lang,
      title: fix(ui.indexTitle),
      description: fix(ui.indexDescription),
      priority: '0.8',
      jsonLdDocs: [
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: fix(ui.indexTitle),
          itemListElement: list.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${siteUrl}${c.path}`,
            name: fix(ui.h1(c.name)),
          })),
        },
      ],
    });
    for (const c of list) {
      pages.push({
        out: c.out,
        source: pageHtml(c, courses),
        path: c.path,
        lang: ui.lang,
        title: fix(ui.title(c.name, c.levelRange)),
        description: fix(ui.description(c.name, c, c.levelRange)),
        priority: '0.8',
        ogImage: `${siteUrl}/assets/img/og/${c.code}.jpg`,
        jsonLdDocs: jsonLd(c, siteUrl),
      });
    }
  }
  return pages;
}

/** Sección de llms.txt con los cursos y su página. */
export function coursesLlms(courses, siteUrl) {
  const group = (source, heading) => {
    const ui = UI[source];
    return `### ${heading}\n\n${courses
      .filter((c) => c.source === source)
      .map((c) => `- [${ui.h1(c.name)}](${siteUrl}${c.path}): ${c.levelRange}, ${c.units.length} unidades, ${c.lessons} lecciones${c.ranked ? ', con Ranked' : ', sin Ranked por ahora'}.`)
      .join('\n')}`;
  };
  return `## Cursos

Una página por curso con el temario completo (unidades por nivel) y preguntas frecuentes.

- [Cursos para hispanohablantes](${siteUrl}/cursos/)
- [Courses for English speakers](${siteUrl}/en/courses/)
- [Cours pour francophones](${siteUrl}/fr/cours/)
- Inglés para quienes hablan portugués o italiano: [${siteUrl}/pt/](${siteUrl}/pt/) y [${siteUrl}/it/](${siteUrl}/it/) (A1 a B2).

${group('es', 'Para hispanohablantes (explicado en español)')}

${group('en', 'For English speakers (explained in English)')}

${group('fr', 'Pour francophones (expliqué en français)')}
`;
}

/**
 * Recuadro del blog que lleva al curso del artículo (campo «course» de posts.json): una página de
 * curso, un índice (/cursos/…) o la portada de pt/it (que es su curso de inglés).
 */
export function courseBox(path, courses, catalog) {
  if (!path) return '';
  const c = courses.find((x) => x.path === path);
  const box = (html) => `<p class="course-box">📚 ${html}</p>`;
  if (c) {
    const ui = UI[c.source];
    const fix = c.source === 'fr' ? frTypo : (s) => s;
    const T = (s) => fix(esc(s));
    const lv = c.levelRange.replace('–', { es: ' a ', en: ' to ', fr: ' à ' }[c.source]);
    const line = {
      es: `<strong>${T(ui.h1(c.name))}</strong>: ${c.units.length} unidades y ${c.lessons} lecciones de ${lv}, con todo explicado en español. <a href="${c.path}">Ver el temario completo</a>`,
      en: `<strong>${T(ui.h1(c.name))}</strong>: ${c.units.length} units and ${c.lessons} lessons from ${lv}, explained in English. <a href="${c.path}">See the full syllabus</a>`,
      fr: `<strong>${T(ui.h1(c.name))}</strong>${fix(' :')} ${c.units.length} unités et ${c.lessons} leçons de ${lv}, expliqué en français. <a href="${c.path}">Voir le programme complet</a>`,
    }[c.source];
    return box(line);
  }
  const index = Object.values(UI).find((ui) => ui.base === path);
  if (index) {
    const fix = index.lang === 'fr' ? frTypo : (s) => s;
    const all = { es: 'Ver todos los cursos', en: 'See all courses', fr: 'Voir tous les cours' }[index.lang];
    return box(`<strong>${fix(esc(index.indexTitle.split(' · ')[0]))}</strong>${fix(index.lang === 'fr' ? ' :' : ':')} ${fix(esc(index.indexLead.split('. ')[0]))}. <a href="${path}">${all}</a>`);
  }
  const en = { '/pt/': ['en-from-pt', 'Curso de inglês grátis no PolyGo', 'unidades e', 'lições do A1 ao B2, explicado em português.', 'Conheça o curso'], '/it/': ['en-from-it', 'Corso di inglese gratis su PolyGo', 'unità e', 'lezioni dall’A1 al B2, spiegato in italiano.', 'Scopri il corso'] }[path];
  if (en && catalog[en[0]]) {
    const k = catalog[en[0]];
    return box(`<strong>${en[1]}</strong>: ${k.units.length} ${en[2]} ${k.lessons} ${en[3]} <a href="${path}">${en[4]}</a>`);
  }
  throw new Error(`posts.json: «course» desconocido ${path}`);
}

export function loadCatalog(src) {
  return JSON.parse(readFileSync(join(src, 'courses', 'catalog.json'), 'utf8'));
}

/** Textos de la imagen para compartir de cada curso (website/tools/og-courses.cjs). */
export function ogText(c) {
  const ui = UI[c.source];
  const fix = c.source === 'fr' ? frTypo : (s) => s;
  const sub = { es: 'Curso gratis desde cero', en: 'Free course from zero', fr: 'Cours gratuit depuis zéro' }[c.source];
  const tag = { es: 'Aprende jugando · Partidas en vivo', en: 'Learn by playing · Live duels', fr: 'Apprends en jouant · Duels en direct' }[c.source];
  const tagNoRanked = { es: 'Aprende jugando · Lecciones de 5 minutos', en: 'Learn by playing · 5-minute lessons', fr: 'Apprends en jouant · Leçons de 5 minutes' }[c.source];
  return {
    title: ui.cap(c.name),
    sub: fix(`${sub} · ${c.levelRange}`),
    stats: fix(ui.stats(c).slice(0, 2).join(' · ')),
    tag: fix(c.ranked ? tag : tagNoRanked),
    fox: FOX[c.target],
    flag: { en: 'gb', es: 'es', fr: 'fr', it: 'it', pt: 'br', zh: 'cn', de: 'de', ja: 'jp' }[c.target],
    lang: ui.lang,
  };
}
