import { router } from 'expo-router';
import type { ComponentProps } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { useXp } from '@/features/xp/api';
import { PlayerTitle } from '@/features/xp/PlayerTitle';
import { PlayerXpPanel } from '@/features/xp/PlayerXpPanel';
import { xpOrStart } from '@/features/xp/startingXp';
import { useTitleChoice } from '@/features/xp/titles';

import { ProfileHeader } from './ProfileHeader';

/**
 * Tu tarjeta de jugador, con tu título y tu nivel. La usan el Perfil y la Tienda (`preview`, con el
 * ítem que estás probando), así lo que ves al elegir es exactamente lo que vas a tener puesto.
 */
export function MyPlayerCard(
  props: Pick<ComponentProps<typeof ProfileHeader>, 'profile' | 'rating' | 'preview'>,
) {
  const xp = useXp();
  const titleChoice = useTitleChoice(useAuth().session?.user.id);
  // Sin XP en el servidor todavía, nivel 0.
  const state = xpOrStart(xp.data);
  return (
    <ProfileHeader
      {...props}
      // La liga va en su propia tarjeta (en el Perfil, justo debajo).
      showRank={false}
      subtitle={xp.isError ? null : <PlayerTitle xp={state} choice={titleChoice} />}
      footer={
        xp.isError ? null : (
          // Probándote algo en la Tienda no se toca.
          <PlayerXpPanel
            xp={state}
            onPress={props.preview ? undefined : () => router.push('/levels')}
          />
        )
      }
    />
  );
}
