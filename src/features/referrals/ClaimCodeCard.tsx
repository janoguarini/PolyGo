import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { parseInviteCode } from '@shared/referrals';

import { Button, Text, TextField, colors, radii, spacing, themedStyles } from '@/design-system';
import { FormMessage } from '@/features/auth/FormMessage';
import { useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';

import { referralErrorMessage, useClaimReferral, useMyReferral } from './api';
import { PasteCodeButton, canPasteCode } from './PasteCodeButton';

/**
 * Cargar a mano el código de quien te invitó, en Invitar amigos y en Configuración. Sólo existe mientras
 * el servidor lo permita (`can_claim`): cuenta de hasta 7 días y sin invitación, haya llegado por un
 * enlace o escrita. Recién usado, queda la confirmación hasta salir de la pantalla.
 *
 * `collapsed`: lo que se ve antes de tocar (la fila de Configuración); sin eso, el formulario directo.
 */
export function ClaimCodeCard({ collapsed }: { collapsed?: (open: () => void) => ReactNode }) {
  const styles = useStyles();
  const s = useStrings(inviteFriendsStrings);
  const mine = useMyReferral();
  const claim = useClaimReferral();
  const [open, setOpen] = useState(!collapsed);
  const [value, setValue] = useState('');

  if (claim.isSuccess) {
    return (
      <FormMessage
        tone="success"
        message={s.claimed(claim.data.referrer_username, claim.data.friends)}
      />
    );
  }
  if (!mine.data?.can_claim) return null;
  if (!open && collapsed) return collapsed(() => setOpen(true));

  const code = parseInviteCode(value);
  return (
    <View style={styles.card}>
      <Text variant="bodyStrong" color="textStrong">
        {s.invitedBySomeone}
      </Text>
      <TextField
        label={s.inviteCodeLabel}
        value={value}
        onChangeText={(text) => {
          setValue(text);
          if (claim.isError) claim.reset();
        }}
        autoCapitalize="characters"
        autoCorrect={false}
        placeholder="PG-ABC123"
        hint={s.inviteCodeHint}
      />
      {claim.isError ? (
        <FormMessage tone="error" message={referralErrorMessage(claim.error)} />
      ) : null}
      {code || !canPasteCode ? (
        <Button
          label={s.useCode}
          variant="secondary"
          disabled={!code}
          loading={claim.isPending}
          onPress={() => code && claim.mutate(code)}
        />
      ) : (
        <PasteCodeButton
          onCode={(pasted) => {
            setValue(pasted);
            claim.mutate(pasted);
          }}
        />
      )}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: {
      gap: spacing.sm,
      padding: spacing.lg,
      borderRadius: radii.xl,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
  }),
);
