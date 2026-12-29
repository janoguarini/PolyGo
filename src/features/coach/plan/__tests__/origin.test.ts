import type { SessionItem } from '@shared/coachPlan';

import { stringsFor } from '@/i18n';
import { coachPlanStrings } from '@/i18n/screens/coachPlan';

import { originLabel } from '../origin';

const item = (over: Partial<SessionItem>) => ({ key: 'k', ...over }) as SessionItem;

describe.each([
  ['es', 'Se te escapó con el Coach', 'De las 6 preguntas de hoy'],
  ['en', 'You missed this with your Coach', 'From today’s 6 questions'],
  ['pt-BR', 'Você errou esta com o Coach', 'Das 6 perguntas de hoje'],
  ['it', 'L’hai sbagliata con il Coach', 'Dalle 6 domande di oggi'],
  ['fr', 'Tu l’as ratée avec le Coach', 'Des 6 questions d’aujourd’hui'],
] as const)('de dónde salió, en %s', (lang, coach, quiz) => {
  const t = stringsFor(coachPlanStrings, lang);
  const label = (over: Partial<SessionItem>) => originLabel(t, item(over), null, '2026-12-29');
  const failed_at = '2026-12-28T12:00:00Z';

  it('una frase del Coach o una palabra que falló con él', () => {
    expect(label({ origin: 'coach', failed_at })).toBe(coach);
    expect(label({ origin: 'coach', failed_at, by_coach: true, fix: true, given: 'x' })).toBe(
      coach,
    );
    expect(label({ origin: 'word', failed_at, by_coach: true })).toBe(coach);
  });
  it('las 6 preguntas, sólo si la falló en ellas', () => {
    expect(label({ origin: 'coach', failed_at, quiz: true })).toBe(quiz);
  });
  it('una palabra que falló en una lección sigue siendo de una lección', () => {
    expect(label({ origin: 'word', failed_at })).toBe(t.fromLesson);
  });
});
