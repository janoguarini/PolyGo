import type { ShareAchievement } from '@shared/share';

import { tierNames } from '@/features/ranked/strings';
import { LOCALES, stringsFor, type InterfaceLanguage } from '@/i18n';
import { languageName } from '@/i18n/languages';

import type { StoryContent } from './scene';
import { storyStrings } from './strings';

/** Los logros que se comparten como historia. El nivel completo sigue con su tarjeta (ShareCard). */
export type StoryAchievement = Exclude<ShareAchievement, { kind: 'level' }>;

type Phrases = Record<number, string>;

/** Pasados los dos años: cada año, la frase de los dos años; cada 50 días vuelven, en orden, las de 400 a 700. */
export function streakPhrase(days: number, phrases: Phrases, years: (n: number) => string): string {
  const own = phrases[days];
  if (own) return own;
  if (days % 365 === 0) return years(days / 365);
  return phrases[400 + (((((days - 750) / 50) % 7) + 7) % 7) * 50] ?? phrases[400]!;
}

/** Los textos de la historia, en el idioma de la app y con el idioma que la persona aprende. */
export function storyContent(
  a: StoryAchievement,
  ui: InterfaceLanguage,
  username: string | null,
): StoryContent {
  const t = stringsFor(storyStrings, ui);
  const name = languageName(a.language, ui);
  // Dentro de la frase el idioma va en minúscula, salvo en inglés (igual que en useShareTexts).
  const language = ui === 'en' ? name : name.toLocaleLowerCase(LOCALES[ui]);
  switch (a.kind) {
    case 'streak':
      return {
        kind: 'streak',
        username,
        days: a.days,
        rows: t.streakRows(language),
        phrase: streakPhrase(a.days, t.streakPhrases, t.years),
        dare: t.streakDare,
      };
    case 'win':
      return {
        kind: 'win',
        username,
        title: t.winTitle,
        sub: t.winSub(language),
        phrase: t.winPhrase,
        dare: t.winDare,
      };
    case 'rank':
      return {
        kind: 'rank',
        username,
        tier: a.tier,
        intro: t.rankIntro(language),
        name: stringsFor(tierNames, ui)[a.tier].toLocaleUpperCase(LOCALES[ui]),
        phrase: a.tier === 'bronze' ? '' : t.rankPhrases[a.tier],
        dare: t.rankDare,
      };
  }
}
