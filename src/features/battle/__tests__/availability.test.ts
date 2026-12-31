import type { MyProfile } from '@/features/profile/api';

import { rankedOpen } from '../availability';

const rating = { rating: 100 } as MyProfile['rating'];

it('Ranked abierto: el idioma lo tiene y la base ya le creó el rating', () => {
  for (const target_language of ['en', 'de', 'ja'] as const) {
    expect(rankedOpen({ profile: { target_language }, rating })).toBe(true);
    // La app salió antes que la migración: «llega pronto», no un error.
    expect(rankedOpen({ profile: { target_language }, rating: null })).toBe(false);
  }
});
