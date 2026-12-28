import { useRef } from 'react';
import { StyleSheet, View, type ScrollViewInstance } from 'react-native';

import { ErrorState, LoadingState, Screen, Text, spacing, useTheme } from '@/design-system';
import { LearningStats } from '@/features/learning/components/LearningStats';
import { useLearningSummary } from '@/features/learning/hooks';
import { usePrefetchLanguagePaths } from '@/features/profile/components/LanguagesRow';
import { CompetitiveHistory } from '@/features/profile/components/CompetitiveHistory';
import { MyPlayerCard } from '@/features/profile/components/MyPlayerCard';
import { RankSummaryCard } from '@/features/profile/components/ProfileHeader';
import {
  AchievementsCard,
  LanguagesCard,
  PlusCard,
  ProfileTopBar,
  StatsRow,
} from '@/features/profile/components/ProfileSections';
import { PeriodStats } from '@/features/profile/components/ProfileStats';
import { useMyProfile } from '@/features/profile/hooks';
import { useXp } from '@/features/xp/api';
import { xpPreview } from '@/features/xp/previewGate';
import { useLanguageStartLevel } from '@/features/courses/hooks';
import { useStrings } from '@/i18n';
import { profileScreenStrings } from '@/i18n/screens/profile';
import { useTabPressScroll } from '@/lib/useTabPressScroll';

/**
 * Perfil propio (Perfil 2.0), en orden de prioridad: encabezado en una fila (marca, racha, Polys y
 * Ajustes); tarjeta del jugador (MyPlayerCard: avatar, marco y fondo equipados y, debajo del dibujo,
 * el nivel global con la barra de XP y lo que falta); liga y ELO con lo que falta para el
 * próximo escalón; estadísticas de ranked; idiomas; logros; Plus. Debajo, el detalle de aprendizaje y el historial competitivo.
 * Todo con datos del servidor: el XP lo otorga la base (sync_xp) y es independiente del ELO.
 */
export default function ProfileScreen() {
  useTheme();
  const t = useStrings(profileScreenStrings);
  const { data, isPending, isError, refetch, isRefetching } = useMyProfile();
  const xp = useXp();
  const scrollRef = useRef<ScrollViewInstance>(null);
  useTabPressScroll(scrollRef);
  usePrefetchLanguagePaths(data?.profile.target_language);
  // Nivel del curso que estudia (modelo de cursos; sin él, profiles.start_level).
  const courseLevel = useLanguageStartLevel();
  // Racha actual (la misma del encabezado): también como 4.ª columna de la franja, junto al % de victorias.
  const streak = useLearningSummary().data?.streak_days;

  if (isPending) return <LoadingState />;
  if (isError || !data) return <ErrorState onRetry={() => void refetch()} />;
  const { profile, rating } = data;
  const startLevel = courseLevel ?? profile.start_level;

  return (
    <Screen
      scrollRef={scrollRef}
      onRefresh={() => {
        void refetch();
        void xp.refetch();
      }}
      refreshing={isRefetching}
      contentStyle={styles.content}
    >
      <ProfileTopBar />
      {xpPreview ? <xpPreview.XpPreviewPanel /> : null}
      <MyPlayerCard profile={profile} rating={rating} />
      {rating ? <RankSummaryCard rating={rating} interactive /> : null}
      <StatsRow rating={rating} streak={streak ?? 0} />
      <LanguagesCard current={profile.target_language} startLevel={startLevel} />
      <AchievementsCard />
      <PlusCard />

      <PeriodStats />

      <SectionHeader title={t.learning} />
      <LearningStats />

      {rating ? (
        <>
          <SectionHeader title={t.competitiveHistory} />
          <CompetitiveHistory />
        </>
      ) : null}
    </Screen>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.section}>
      <Text variant="heading">{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // Un poco menos de aire entre secciones que el resto de la app: más información sin desplazarse.
  content: { paddingTop: spacing.xs, gap: spacing.md },
  section: { marginTop: spacing.sm },
});
