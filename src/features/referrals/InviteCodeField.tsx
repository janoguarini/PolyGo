import { CircleCheck, Gift } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { parseInviteCode } from '@shared/referrals';

import { Button, Text, TextField, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';

import {
  readPendingReferral,
  referralErrorMessage,
  savePendingInviteCode,
  useClaimReferral,
} from './api';
import { PasteCodeButton, canPasteCode } from './PasteCodeButton';

/**
 * «¿Te invitó alguien?» en el registro (opcional). En iPhone el código no sobrevive a la instalación, así
 * que hay que escribirlo: acá se ve, en vez de quedar escondido en Amigos. Si llegó por un enlace, aparece
 * ya cargado. El estado vive en la pantalla para no perderse mientras se escribe el nombre.
 */
export function useInviteCode() {
  const claim = useClaimReferral();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void readPendingReferral().then((pending) => {
      if (cancelled || !pending) return;
      setValue((current) => (current === '' ? pending.code : current));
      setOpen(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const code = parseInviteCode(value);
  /** Rechazado por el servidor (no un corte de red): no tiene sentido volver a mandarlo. */
  const rejected = claim.isError && Boolean((claim.error as { code?: string } | null)?.code);

  return {
    claim,
    open,
    setOpen,
    value,
    code,
    focused,
    setFocused,
    change: (text: string) => {
      setValue(text);
      if (claim.isError) claim.reset();
    },
    /**
     * Al terminar el registro: un código escrito sin tocar «Usar código» queda guardado y lo canjea
     * ReferralBootstrap. Uno que ya venía de un enlace sigue guardado como estaba.
     */
    keepForLater: async () => {
      if (!code || claim.isSuccess || claim.isPending || rejected) return;
      if ((await readPendingReferral())?.code === code) return;
      await savePendingInviteCode(code, { kind: 'invite', source: 'manual' });
    },
  };
}

export function InviteCodeField({ invite }: { invite: ReturnType<typeof useInviteCode> }) {
  const styles = useStyles();
  const s = useStrings(inviteFriendsStrings);
  const { claim, code } = invite;

  if (claim.isSuccess) {
    return (
      <View style={styles.done} accessibilityLiveRegion="polite">
        <CircleCheck color={colors.success} size={20} />
        <Text variant="caption" color="success" style={styles.flex}>
          {s.claimed(claim.data.referrer_username, claim.data.friends)}
        </Text>
      </View>
    );
  }
  if (!invite.open) {
    return (
      <Pressable
        accessibilityRole="button"
        hitSlop={8}
        onPress={() => invite.setOpen(true)}
        style={({ pressed }) => [styles.link, pressed && styles.pressed]}
      >
        <Gift color={colors.primarySoft} size={18} />
        <Text variant="bodyStrong" color="primarySoft">
          {s.invitedBySomeone}
        </Text>
      </Pressable>
    );
  }
  return (
    <View style={styles.form}>
      <TextField
        label={s.inviteCodeOptional}
        value={invite.value}
        onChangeText={invite.change}
        onFocus={() => invite.setFocused(true)}
        onBlur={() => invite.setFocused(false)}
        autoCapitalize="characters"
        autoCorrect={false}
        placeholder="PG-ABC123"
        error={claim.isError ? referralErrorMessage(claim.error) : undefined}
      />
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
            invite.change(pasted);
            claim.mutate(pasted);
          }}
        />
      )}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    pressed: { opacity: 0.75 },
    link: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'center',
      gap: spacing.xs,
      minHeight: 44,
      paddingHorizontal: spacing.md,
    },
    form: { gap: spacing.sm },
    done: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      padding: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
    },
  }),
);
