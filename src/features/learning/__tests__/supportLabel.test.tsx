import { render, screen } from '@testing-library/react-native';

import type { Exercise } from '@shared/exercises';
import { languageConfig } from '@shared/languages';

import { ExercisePrompt } from '../components/ExercisePrompt';
import { SessionLanguageContext } from '../readings';

/**
 * La etiqueta sobre la oración a traducir dice el idioma de origen del CURSO, no el del idioma que se
 * aprende: en inglés para brasileños, «EN PORTUGUÉS»; en francés para angloparlantes, «EN INGLÉS».
 */

jest.mock('@/features/learning/speech', () => ({ speak: jest.fn(), stopSpeaking: jest.fn() }));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn(), reapplyAudioMode: jest.fn() }));

const exercise: Exercise = {
  id: 'x',
  lessonId: 'l1',
  position: 1,
  type: 'translate_write',
  skill: 'translation',
  prompt: 'Traduce',
  payload: { type: 'translate_write', source: 'Eu quero um café' },
  answer: 'I want a coffee',
  acceptedAnswers: [],
  explanation: null,
  difficulty: 1,
  recommendedSeconds: 30,
  wordIds: [],
};

const renderWith = (language: string, supportCode?: string) =>
  render(
    <SessionLanguageContext.Provider
      value={{
        language: languageConfig(language),
        supportCode,
        readings: null,
        showReadings: false,
        setShowReadings: () => {},
      }}
    >
      <ExercisePrompt exercise={exercise} />
    </SessionLanguageContext.Provider>,
  );

describe('etiqueta del idioma de apoyo', () => {
  it('inglés desde portugués: EN PORTUGUÉS', async () => {
    await renderWith('en', 'pt');
    expect(screen.getByText('EN PORTUGUÉS')).toBeTruthy();
  });

  it('francés desde inglés: EN INGLÉS', async () => {
    await renderWith('fr', 'en');
    expect(screen.getByText('EN INGLÉS')).toBeTruthy();
  });

  it('sin curso: el apoyo del idioma (español desde inglés) o español', async () => {
    await renderWith('es');
    expect(screen.getByText('EN INGLÉS')).toBeTruthy();
    await renderWith('fr');
    expect(screen.getByText('EN ESPAÑOL')).toBeTruthy();
  });
});
