import { requireOptionalNativeModule } from 'expo';
import { ClipboardPaste } from 'lucide-react-native';
import { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { findInviteCode } from '@shared/referrals';

import { Button, colors, spacing } from '@/design-system';
import { FormMessage } from '@/features/auth/FormMessage';
import { useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';

/**
 * expo-clipboard falla al importarse si la app no lo trae por dentro (builds anteriores a la 1.1.0): se
 * carga recién acá y, sin él, el botón no se ofrece. En la web no hace falta.
 */
function loadClipboard(): typeof import('expo-clipboard') | null {
  if (Platform.OS === 'web') return null;
  try {
    if (requireOptionalNativeModule('ExpoClipboard') == null) return null;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('expo-clipboard') as typeof import('expo-clipboard');
  } catch {
    return null;
  }
}
const Clipboard = loadClipboard();

export const canPasteCode = Clipboard !== null;

/**
 * «Pegar código»: en iPhone, quien instala desde un enlace trae el código copiado de la web. Ahí es el botón
 * de Apple (UIPasteControl), que pega sin pedir permiso; el texto («Pegar») lo pone el sistema. Nunca se
 * lee el portapapeles sin que la persona toque.
 */
export function PasteCodeButton({ onCode }: { onCode: (code: string) => void }) {
  const s = useStrings(inviteFriendsStrings);
  const [empty, setEmpty] = useState(false);
  if (!Clipboard) return null;

  const paste = (text: string) => {
    const code = findInviteCode(text);
    setEmpty(!code);
    if (code) onCode(code);
  };
  return (
    <View style={styles.wrap}>
      {empty ? <FormMessage tone="error" message={s.pasteEmpty} /> : null}
      {Clipboard.isPasteButtonAvailable ? (
        <Clipboard.ClipboardPasteButton
          style={styles.native}
          acceptedContentTypes={['plain-text', 'url']}
          backgroundColor={colors.primary}
          foregroundColor={colors.onPrimary}
          cornerStyle="capsule"
          onPress={(data) => paste(data.type === 'text' ? data.text : '')}
        />
      ) : (
        <Button
          label={s.pasteCode}
          variant="secondary"
          icon={<ClipboardPaste color={colors.textStrong} size={18} />}
          onPress={() =>
            void Clipboard.getStringAsync().then(paste, () => {
              setEmpty(true);
            })
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  native: { width: '100%', height: 50 },
});
