import { useQueryClient } from '@tanstack/react-query';
import { router, type Href } from 'expo-router';
import {
  Activity,
  Bell,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  LayoutDashboard,
  Megaphone,
  MessageSquare,
  Repeat,
  ShieldCheck,
  Swords,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  LoadingState,
  Screen,
  ScreenHeader,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
  useTheme,
} from '@/design-system';
import { useAdmin, usePeriodArgs, type Json } from '@/features/admin/api';
import { HeroStat, Meter, SERIES, StatusBanner } from '@/features/admin/charts';
import { PeriodBar } from '@/features/admin/components';
import { compactSeries, fmtDec, fmtInt, num } from '@/features/admin/format';
import { MODULES, type ModuleId } from '@/features/admin/modules';

/** Ícono y color de cada módulo (el color sigue a la métrica principal del módulo). */
const MODULE_LOOK: Record<ModuleId, { Icon: LucideIcon; color: string }> = {
  overview: { Icon: LayoutDashboard, color: SERIES.active },
  users: { Icon: Users, color: SERIES.active },
  feedback: { Icon: MessageSquare, color: SERIES.lessons },
  growth: { Icon: TrendingUp, color: SERIES.signups },
  learning: { Icon: GraduationCap, color: SERIES.lessons },
  ranked: { Icon: Swords, color: SERIES.battles },
  retention: { Icon: Repeat, color: SERIES.active },
  social: { Icon: HeartHandshake, color: SERIES.battles },
  monetization: { Icon: Wallet, color: SERIES.lessons },
  marketing: { Icon: Megaphone, color: SERIES.signups },
  notifications: { Icon: Bell, color: SERIES.signups },
  health: { Icon: Activity, color: SERIES.active },
  content: { Icon: BookOpen, color: SERIES.lessons },
  admin: { Icon: ShieldCheck, color: SERIES.active },
};

const open = (id: ModuleId) => router.push(`/admin/${id}` as Href);

/**
 * Inicio del panel, pensado para leerse en un segundo: arriba el estado (verde / naranja / rojo),
 * después las 4 métricas clave con su tendencia y la variación contra el período anterior, la base de
 * usuarios con medidores y, al final, los 14 módulos.
 */
export default function AdminHome() {
  useTheme();
  const styles = useStyles();
  const qc = useQueryClient();
  const overview = useAdmin('admin_overview', usePeriodArgs());
  const d = overview.data as Json | undefined;
  const s = d?.snapshot;
  const c = d?.current;
  const p = d?.previous;
  const series = (d?.series ?? []) as Json[];

  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.content}
      onRefresh={() => void qc.invalidateQueries({ queryKey: ['admin'] })}
      refreshing={overview.isRefetching}
    >
      <ScreenHeader title="Administración" onBack={() => router.back()} />
      <PeriodBar />

      {overview.isPending ? (
        <LoadingState />
      ) : d ? (
        <>
          <StatusBanner alerts={(d.alerts ?? []) as Json[]} onPress={() => open('overview')} />

          <Text variant="overline" color="textMuted">
            EL PERÍODO VS EL ANTERIOR
          </Text>
          <View style={styles.grid}>
            <HeroStat
              label="Activos por día"
              value={c?.avg_daily_active}
              previous={p?.avg_daily_active}
              format={fmtDec}
              series={compactSeries(series, 'active', 'avg')}
              color={SERIES.active}
              onPress={() => open('overview')}
            />
            <HeroStat
              label="Registros"
              value={c?.signups}
              previous={p?.signups}
              series={compactSeries(series, 'signups')}
              color={SERIES.signups}
              onPress={() => open('growth')}
            />
            <HeroStat
              label="Lecciones"
              value={c?.lessons_completed}
              previous={p?.lessons_completed}
              series={compactSeries(series, 'lessons')}
              color={SERIES.lessons}
              onPress={() => open('learning')}
            />
            <HeroStat
              label="Partidas"
              value={c?.battles}
              previous={p?.battles}
              series={compactSeries(series, 'battles')}
              color={SERIES.battles}
              onPress={() => open('ranked')}
            />
          </View>

          <Text variant="overline" color="textMuted">
            BASE DE USUARIOS (HOY)
          </Text>
          <View style={styles.panel}>
            <View style={styles.bigRow}>
              <Big label="Registrados" value={s?.total_users} />
              <Big label="DAU" value={s?.dau} />
              <Big label="MAU" value={s?.mau} />
            </View>
            <Meter
              label="Enganche (DAU / MAU)"
              value={num(s?.dau)}
              total={num(s?.mau)}
              color={SERIES.active}
              detail="Qué parte de los activos del mes volvió hoy. 20 % o más es bueno."
            />
            <Meter
              label="Activos del mes (MAU / registrados)"
              value={num(s?.mau)}
              total={num(s?.total_users)}
              color={SERIES.signups}
            />
            <Meter
              label="Plus pagos / registrados"
              value={num(s?.paid_plus_users)}
              total={num(s?.total_users)}
              color={SERIES.lessons}
              detail={`${fmtInt(s?.paid_plus_users)} pagos · ${fmtInt(s?.plus_users)} Plus en total`}
            />
          </View>
        </>
      ) : (
        <Text variant="caption" color="danger">
          No se pudo cargar el resumen. Desliza hacia abajo para reintentar.
        </Text>
      )}

      <Text variant="overline" color="textMuted">
        MÓDULOS
      </Text>
      <View style={styles.grid}>
        {MODULES.map((m) => {
          const { Icon, color } = MODULE_LOOK[m.id];
          return (
            <Pressable
              key={m.id}
              accessibilityRole="button"
              accessibilityLabel={`${m.label}. ${m.hint}`}
              onPress={() => open(m.id)}
              style={({ pressed }) => [styles.module, pressed && { opacity: 0.8 }]}
            >
              <View style={[styles.moduleIcon, { backgroundColor: `${color}26` }]}>
                <Icon color={color} size={20} strokeWidth={2.4} />
              </View>
              <Text variant="bodyStrong" numberOfLines={1}>
                {m.label}
              </Text>
              <Text variant="caption" numberOfLines={2}>
                {m.hint}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Text variant="caption" align="center">
        Sólo lectura. Cada consulta queda auditada.
      </Text>
    </Screen>
  );
}

function Big({ label, value }: { label: string; value: unknown }) {
  return (
    <View style={{ flex: 1, gap: 2 }}>
      <Text variant="caption" color="textMuted">
        {label}
      </Text>
      <Text
        variant="title"
        numberOfLines={1}
        adjustsFontSizeToFit
        style={{ fontVariant: ['tabular-nums'] }}
      >
        {value === null || value === undefined ? '—' : fmtInt(value)}
      </Text>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    content: { gap: spacing.md },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    panel: {
      gap: spacing.md,
      padding: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    bigRow: { flexDirection: 'row', gap: spacing.sm },
    module: {
      flexGrow: 1,
      flexBasis: '45%',
      minWidth: 150,
      gap: 4,
      padding: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    moduleIcon: {
      width: 36,
      height: 36,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 4,
    },
  }),
);
