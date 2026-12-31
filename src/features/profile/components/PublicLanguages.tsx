import { useQuery } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import { Globe2 } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { languageConfig } from '@shared/languages';

import { BrandCard, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { useLanguageName } from '@/i18n/languages';
import { callPendingRpc, isMissingRpc } from '@/lib/pendingRpc';

import { levelColor } from '../levelColor';
import { sectionsStrings } from '../strings';
import { LanguageRankBadge, sortByStanding, useLanguageRankText } from './LanguageRank';
import { SectionTitle } from './ProfileSections';

/** Un curso del jugador, como lo devuelve get_public_languages. */
export interface PublicLanguage {
  course_code: string;
  language_code: string;
  source_language: string;
  start_level: string;
  current: boolean;
  /** ELO en ese idioma (null si nunca jugó). Falta en bases sin 20270404120000. */
  rating?: number | null;
  /** Ganó al menos una partida en ese idioma. */
  placed?: boolean;
}

/**
 * Idiomas que estudia otro jugador. El servidor aplica la misma visibilidad que el perfil (si no
 * puede verse, lista vacía). Si la función no existiera (base vieja), no se muestra nada.
 */
export function usePublicLanguages(userId: string | undefined) {
  return useQuery({
    queryKey: ['profile', 'public-languages', userId ?? 'none'],
    enabled: Boolean(userId),
    queryFn: async (): Promise<PublicLanguage[]> => {
      try {
        const r = await callPendingRpc<PublicLanguage[] | null>('get_public_languages', {
          p_user_id: userId,
        });
        return Array.isArray(r) ? r : [];
      } catch (error) {
        if (isMissingRpc(error)) return [];
        throw error;
      }
    },
  });
}

/**
 * Tarjeta «Idiomas que estudia»: bandera grande, idioma, cuál estudia ahora y el rango Ranked de cada
 * idioma, de mayor a menor ELO. Con una base vieja (sin rating) muestra el nivel como antes.
 */
export function PublicLanguagesCard({ userId }: { userId: string }) {
  const styles = useStyles();
  const t = useStrings(sectionsStrings);
  const languageName = useLanguageName();
  const rankText = useLanguageRankText();
  const { data, isPending } = usePublicLanguages(userId);
  const title = (
    <SectionTitle icon={<Globe2 color={colors.primarySoft} size={20} />} title={t.theirLanguages} />
  );
  // Todos estudian al menos uno: mientras carga se reserva esa fila y lo de abajo no se corre.
  if (isPending)
    return (
      <BrandCard>
        {title}
        <View style={styles.slot} />
      </BrandCard>
    );
  if (!data || data.length === 0) return null;
  const hasRank = data.some((l) => l.rating !== undefined);
  const standing = (l: PublicLanguage) => ({ rating: l.rating ?? null, placed: l.placed ?? false });
  const rows = hasRank ? sortByStanding(data, standing) : data;
  return (
    <BrandCard>
      {title}
      <View style={styles.list}>
        {rows.map((l) => {
          const language = languageConfig(l.language_code);
          return (
            <View
              key={l.course_code}
              style={[styles.row, l.current && styles.rowCurrent]}
              accessible
              accessibilityLabel={`${languageName(l.language_code)} ${hasRank ? rankText(standing(l)) : l.start_level}${l.current ? `, ${t.nowStudying}` : ''}`}
            >
              {l.current ? (
                <LinearGradient
                  colors={['rgba(139, 92, 246, 0.32)', 'rgba(139, 92, 246, 0.06)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={StyleSheet.absoluteFill}
                />
              ) : null}
              <View style={styles.flagBubble}>
                <Text style={styles.flag}>{language.flag}</Text>
              </View>
              <View style={styles.name}>
                <Text variant="bodyStrong" color="textStrong" numberOfLines={1}>
                  {languageName(l.language_code)}
                </Text>
                {l.current ? (
                  <Text variant="caption" color="primarySoft" style={styles.now}>
                    🔥 {t.nowStudying}
                  </Text>
                ) : null}
              </View>
              {hasRank ? (
                <LanguageRankBadge {...standing(l)} />
              ) : (
                <View style={[styles.level, { backgroundColor: levelColor(l.start_level) }]}>
                  <Text variant="caption" color="onPrimary" style={styles.levelText}>
                    {l.start_level}
                  </Text>
                </View>
              )}
            </View>
          );
        })}
      </View>
    </BrandCard>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    list: { gap: spacing.xs },
    slot: { height: 60 },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.sm,
      borderRadius: radii.lg,
      overflow: 'hidden',
    },
    rowCurrent: { borderWidth: 1, borderColor: 'rgba(167, 139, 250, 0.55)' },
    flagBubble: {
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceRaised,
    },
    flag: { fontSize: 26, lineHeight: 32 },
    name: { flex: 1, gap: 2 },
    now: { fontWeight: '800' },
    level: { paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radii.pill },
    levelText: { fontWeight: '900' },
  }),
);
