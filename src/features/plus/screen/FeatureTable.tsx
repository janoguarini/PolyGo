import { LinearGradient } from 'expo-linear-gradient';
import {
  Ban,
  Check,
  LayoutPanelTop,
  ListCheck,
  Swords,
  Target,
  Users,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react-native';
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { ENERGY } from '@shared/energy';
import { FREE_LIMITS } from '@shared/plus';
import { PARTY } from '@shared/protocol';

import { useStrings } from '@/i18n';
import { plusScreenStrings } from '@/i18n/screens/plusScreen';

import type { Feature } from './hero';
import { C, MAX_CELL_FONT, Reveal, T, tall, type Fit } from './look';

const LOOK: Record<Feature, { Icon: LucideIcon; color: string }> = {
  coach: { Icon: Target, color: '#7C3AED' },
  match: { Icon: Swords, color: '#DB2777' },
  energy: { Icon: Zap, color: '#EA580C' },
  ads: { Icon: Ban, color: '#DC2626' },
  rooms: { Icon: Users, color: '#0891B2' },
  widget: { Icon: LayoutPanelTop, color: '#2563EB' },
  topic: { Icon: ListCheck, color: '#0D9488' },
};

/** Qué trae gratis (false: nada) y qué con Plus ('∞', un texto o true). Ver docs/PLUS.md. */
function useValues(): Record<Feature, { free: string | false; plus: string | true }> {
  const t = useStrings(plusScreenStrings);
  return {
    coach: { free: t.coachFree(FREE_LIMITS.coachTrialSessions), plus: '∞' },
    energy: { free: String(ENERGY.max), plus: '∞' },
    match: { free: t.daily, plus: '∞' },
    ads: { free: false, plus: true },
    rooms: { free: false, plus: true },
    topic: { free: false, plus: true },
    widget: { free: t.daily, plus: t.hourly },
  };
}

/** Gratis y Plus, fila por fila. La primera es lo que vino a buscar; `lit`: cuántas ya se encendieron. */
export function FeatureTable({
  rows,
  lit,
  fit,
  still,
}: {
  rows: Feature[];
  lit: number;
  fit: Fit;
  still: boolean;
}) {
  const t = useStrings(plusScreenStrings);
  const values = useValues();
  const { sizes: s, grow } = fit;
  const slim = useWindowDimensions().width <= 350;
  const wider = Math.min(grow, MAX_CELL_FONT);
  const free = { width: (slim ? 62 : 70) * wider };
  const plus = { width: (slim ? 72 : 82) * wider };
  const name = (f: Feature) => (f === 'rooms' ? t.rows.rooms(PARTY.maxPlayers) : t.rows[f]);
  return (
    <View>
      <LinearGradient colors={['#6D3BE0', '#3B1A94']} style={[styles.column, plus]} />
      <View
        style={[styles.row, tall(fit, s.head)]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <View style={styles.fill} />
        <T size={13} line={16} weight="800" tone={C.muted} align="center" style={free}>
          {t.free}
        </T>
        <T size={14} line={17} weight="800" align="center" style={plus}>
          Plus
        </T>
      </View>
      {rows.map((f, i) => {
        const { Icon, color } = LOOK[f];
        const v = values[f];
        const mine = i === 0;
        return (
          <View
            key={f}
            style={[styles.row, tall(fit, s.row), i < rows.length - 1 && styles.line]}
            accessible
            accessibilityLabel={t.rowA11y(name(f), v.free, v.plus === '∞' ? t.unlimited : v.plus)}
            testID={`plus-row-${f}`}
          >
            <View style={styles.name}>
              <View
                style={[
                  styles.icon,
                  { width: s.icon, height: s.icon, borderRadius: s.icon / 3.2 },
                  { backgroundColor: color },
                ]}
              >
                <Icon color="#FFFFFF" size={s.iconArt} strokeWidth={2.6} />
              </View>
              <T
                size={slim ? 13 : s.name}
                line={s.name + 3}
                weight={mine ? '800' : '700'}
                tone={mine ? C.gold : '#FFFFFF'}
                style={styles.fill}
              >
                {name(f)}
              </T>
            </View>
            <View style={[styles.cell, free]}>
              {v.free ? (
                <T
                  size={13}
                  line={15}
                  tone={C.muted}
                  align="center"
                  maxFontSizeMultiplier={MAX_CELL_FONT}
                >
                  {v.free}
                </T>
              ) : (
                <X color="#8A84B3" size={15} strokeWidth={2.6} />
              )}
            </View>
            <View style={[styles.cell, plus]}>
              <Reveal on={i < lit} still={still}>
                {v.plus === '∞' ? (
                  <T
                    size={s.inf}
                    line={s.inf - 2}
                    weight="900"
                    tone={C.gold}
                    allowFontScaling={false}
                  >
                    ∞
                  </T>
                ) : v.plus === true ? (
                  <Check color={C.gold} size={s.tick} strokeWidth={3.6} />
                ) : (
                  <T
                    size={13}
                    line={15}
                    weight="800"
                    tone={C.gold}
                    align="center"
                    maxFontSizeMultiplier={MAX_CELL_FONT}
                  >
                    {v.plus}
                  </T>
                )}
              </Reveal>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  column: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: -2,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: C.gold,
    boxShadow: '0 0 18px rgba(255,201,74,0.22)',
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  line: { borderBottomWidth: 1, borderBottomColor: 'rgba(167,139,250,0.18)' },
  name: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 9, paddingRight: 4 },
  icon: { alignItems: 'center', justifyContent: 'center' },
  cell: { alignItems: 'center', justifyContent: 'center' },
});
