/**
 * Lo que el Coach le dice a la persona sobre cada patrón (español neutro, con «tú»). Las
 * explicaciones las escribimos nosotros una vez; el ejemplo es siempre el error REAL de la persona,
 * de ahí sale la sensación de que el Coach «te lee».
 *
 * Fase 1: sólo español (inglés para hispanohablantes). Al sumar cursos, cada texto pasa a i18n.
 */
import type { PatternSummary } from './errorPatterns';
import { falseFriendSource } from './errorPatternsEnEs';

export interface PatternCopy {
  /** Lo que detectó, en una línea: «Confundes «was» con «were»». */
  title: string;
  /** La regla en una o dos frases. */
  explain: string;
}

const q = (w: string) => `«${w}»`;

type Copy = (s: PatternSummary) => PatternCopy;

const pairOf = (s: PatternSummary): [string, string] => {
  const ex = s.examples[0];
  return [ex?.given ?? s.pair?.[0] ?? '', ex?.expected ?? s.pair?.[1] ?? ''];
};

const CATALOG: Record<string, Copy> = {
  'en.perfect_participle': (s) => {
    const [g, e] = pairOf(s);
    // Con verbos distintos («has went», «have taking») el título es la regla, no un solo caso.
    const varied = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied
        ? 'Con have/has no usas el participio'
        : g
          ? `Con have/has usas ${q(g)} en lugar de ${q(e)}`
          : 'Te falta el have/has del present perfect',
      explain:
        'Después de have, has o had va el participio: «has gone», «have taken», «have written». No el pasado («went») ni la forma con -ing.',
    };
  },
  'en.perfect_time': (s) => {
    const [g] = pairOf(s);
    // Eligió la expresión de tiempo («ago») o el verbo en present perfect («have gone… ago»).
    const verb = /^(have|has|had)\b/.test(g);
    return {
      title:
        g && !verb
          ? `Usas ${q(g)} con el present perfect`
          : 'Mezclas el present perfect con un tiempo terminado',
      explain:
        'El present perfect («I have visited») habla de algo sin un momento terminado. Con «ago», «yesterday» o «last year» va el pasado simple: «I visited… two years ago».',
    };
  },
  'en.past_tense': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Te quedas en presente: ${q(g)} en lugar de ${q(e)}`,
      explain:
        'Si en español dices «escribí», «fui», «tomé», en inglés el verbo cambia a pasado: wrote, went, took.',
    };
  },
  'en.verb_form': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Cambias la forma del verbo: ${q(g)} en lugar de ${q(e)}`,
      explain:
        'Es el verbo correcto, pero no en la forma que pide la frase. Fíjate en lo que va antes (he/she, have, to…).',
    };
  },
  'en.was_were': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Confundes ${q(g)} con ${q(e)}`,
      explain: 'I/he/she/it → was. You/we/they → were. «She was happy», «They were happy».',
    };
  },
  'en.be_agreement': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Confundes ${q(g)} con ${q(e)}`,
      explain: 'I → am. He/she/it → is. You/we/they → are.',
    };
  },
  'en.third_person_s': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Se te escapa la -s: ${q(g)} en lugar de ${q(e)}`,
      explain:
        'Con he, she o it el verbo lleva -s en presente: «she plays», «he works», «it rains».',
    };
  },
  'en.false_friend': (s) => {
    const [g, e] = pairOf(s);
    const spanish = falseFriendSource(g);
    return {
      title: `Falso amigo: ${q(g)} no es ${spanish ? q(spanish) : 'lo que parece'}`,
      explain: `${q(g)} se parece al español, pero significa otra cosa. Lo que buscabas es ${q(e)}.`,
    };
  },
  'en.spanish_leak': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e
        ? `Se te cuela el español: ${q(g)} en lugar de ${q(e)}`
        : `Se te cuela el español: ${q(g)}`,
      explain:
        'Pasa cuando escribes rápido pensando en español. Lee la frase en voz baja antes de enviarla.',
    };
  },
  'en.twice': () => ({
    title: 'Traduces «dos veces» palabra por palabra',
    explain: 'En inglés se dice «once» (una vez) y «twice» (dos veces). Desde tres: «three times».',
  }),
  'en.article': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Te falta el artículo ${q(e)}` : `Pones el artículo ${q(g)} de más`,
      explain:
        'En inglés el artículo no siempre coincide con el español: «I am a teacher» (lleva «a»), pero «I like music» (sin «the»).',
    };
  },
  'en.a_an': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Usas ${q(g)} en lugar de ${q(e)}`,
      explain:
        '«An» va antes de un sonido de vocal: «an apple», «an hour». Si no, «a»: «a car», «a university».',
    };
  },
  'en.too': () => ({
    title: 'Te falta el «too» al devolver un saludo',
    explain: 'Para devolver lo mismo se agrega «too»: «Nice to meet you too», «You too».',
  }),
  confusion: (s) => {
    const [a, b] = s.pair ?? pairOf(s);
    return {
      title: `Confundes ${q(a)} con ${q(b)}`,
      explain:
        'Son parecidas, pero no significan lo mismo. Vamos a practicarlas una al lado de la otra.',
    };
  },
  sound_alike: (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Al escuchar confundes ${q(e)} con ${q(g)}`,
      explain: 'Suenan parecido. Fíjate en la sílaba fuerte y en cómo termina cada una.',
    };
  },
  vocab_meaning: (s) => {
    const [word, chosen] = s.pair ?? ['', ''];
    const right = s.examples[0]?.expected ?? '';
    return {
      title: `${q(word)} no es ${q(chosen)}`,
      explain: `${q(word)} significa ${q(right)}.`,
    };
  },
  spelling: (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Escribes ${q(g)} en lugar de ${q(e)}`,
      explain:
        'Es la palabra correcta con alguna letra cambiada. Vamos a escribirla un par de veces.',
    };
  },
  missing_word: (s) => {
    const [, e] = pairOf(s);
    return {
      title: `Te olvidas de ${q(e)}`,
      explain: 'La frase necesita esa palabra para estar completa.',
    };
  },
  word_order: () => ({
    title: 'El orden de las palabras',
    explain: 'En inglés el orden base es quién + verbo + lo demás: «I play the guitar every day».',
  }),
};

export function describePattern(s: PatternSummary): PatternCopy {
  const copy = CATALOG[s.pattern];
  return copy ? copy(s) : { title: 'Un error que se repite', explain: '' };
}

/** «Lo fallaste 1 vez» / «3 veces». */
export const timesLabel = (n: number) => (n === 1 ? 'Te pasó 1 vez' : `Te pasó ${n} veces`);
