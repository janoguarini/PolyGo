import { LinearGradient } from 'expo-linear-gradient';
import { Check } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import type { PlusPlanId } from '../store';

import { PLAN_NAME, PLAN_NOTE, planHeight, unitFits, type PlusSizes } from './layout';
import { C, Pop, T, tall, type Fit } from './look';

export interface PlanView {
  id: PlusPlanId;
  name: string;
  /** Lo que se cobra: el importe más grande (Apple 3.1.2). */
  price: string;
  unit: string;
  /** El anual, por mes: chico y debajo. */
  note: string;
  badge?: string;
}

const GAP = 9;
/** El anual es un poco más ancho. */
const SHARE: Record<PlusPlanId, number> = { annual: 1.1, monthly: 1 };

/** ¿Algún importe no entra en un renglón con su «/año»? Entonces «/año» va debajo en los dos. */
export function unitsBelow(plans: PlanView[], sizes: PlusSizes, width: number, grow: number) {
  const all = plans.reduce((sum, p) => sum + SHARE[p.id], 0);
  const free = width - GAP * (plans.length - 1);
  return plans.some(
    (p) => !unitFits(p.price, p.unit, sizes, ((free * SHARE[p.id]) / all - 24) / grow),
  );
}

/** Los planes, uno al lado del otro. `plans` null: los precios están llegando y se guarda el lugar. */
export function Plans({
  plans,
  chosen,
  below,
  fit,
  still,
  onChoose,
}: {
  plans: PlanView[] | null;
  chosen: PlusPlanId | null;
  below: boolean;
  fit: Fit;
  still: boolean;
  onChoose: (id: PlusPlanId) => void;
}) {
  const { sizes: s } = fit;
  const height = tall(fit, planHeight(s, below));
  if (!plans)
    return (
      <View style={styles.plans} testID="plans-loading">
        <View style={[styles.waiting, height, { flex: SHARE.annual }]} />
        <View style={[styles.waiting, height, { flex: SHARE.monthly }]} />
      </View>
    );
  return (
    <View style={styles.plans} accessibilityRole="radiogroup">
      {plans.map((p) => {
        const on = p.id === chosen;
        const tone = on ? '#EFE9FF' : C.muted;
        return (
          <Pressable
            key={p.id}
            accessibilityRole="radio"
            accessibilityState={{ checked: on, selected: on }}
            accessibilityLabel={[p.name, `${p.price}${p.unit}`, p.note, p.badge]
              .filter(Boolean)
              .join(', ')}
            onPress={() => onChoose(p.id)}
            style={({ pressed }) => [
              { flex: SHARE[p.id] },
              pressed && { transform: [{ scale: 0.98 }] },
            ]}
          >
            <View
              style={[
                styles.plan,
                height,
                { paddingVertical: s.planPad, borderRadius: s.buttonRadius - 2 },
                on && styles.planOn,
              ]}
            >
              {on ? (
                <LinearGradient
                  colors={['#8B5CF6', '#5B21B6']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[StyleSheet.absoluteFill, { borderRadius: s.buttonRadius - 4 }]}
                />
              ) : null}
              <View style={styles.name}>
                <View style={[styles.radio, on && styles.radioOn]}>
                  {on ? <Check color={C.ink} size={10} strokeWidth={4.5} /> : null}
                </View>
                <T size={14} line={PLAN_NAME} tone={C.text}>
                  {p.name}
                </T>
              </View>
              <Pop on={on} still={still} to={1.06} style={styles.start}>
                <T size={s.price} line={s.priceLine} weight="900" style={styles.price}>
                  {p.price}
                  {below ? null : (
                    <T size={13} line={s.priceLine}>
                      {p.unit}
                    </T>
                  )}
                </T>
              </Pop>
              {below ? (
                <T size={13} line={PLAN_NOTE}>
                  {p.unit}
                </T>
              ) : null}
              {s.note ? (
                <T size={13} line={PLAN_NOTE} weight="400" tone={tone}>
                  {p.note}
                </T>
              ) : null}
            </View>
            {p.badge ? (
              <View style={[styles.badge, { top: -11 - 18 * (fit.grow - 1) }]} pointerEvents="none">
                <T size={12} line={18} weight="800" tone={C.ink}>
                  {p.badge}
                </T>
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  plans: { flexDirection: 'row', gap: GAP },
  waiting: {
    borderRadius: 16,
    borderWidth: 2,
    borderColor: C.line,
    backgroundColor: C.raised,
    opacity: 0.6,
  },
  plan: {
    paddingHorizontal: 10,
    borderWidth: 2,
    borderColor: C.line,
    backgroundColor: C.raised,
  },
  planOn: { borderColor: C.gold, boxShadow: '0 0 16px rgba(255,201,74,0.2)' },
  name: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  start: { alignSelf: 'flex-start' },
  price: { letterSpacing: -0.4 },
  radio: {
    width: 17,
    height: 17,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: C.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: { borderColor: C.gold, backgroundColor: C.gold },
  badge: {
    position: 'absolute',
    right: 8,
    paddingHorizontal: 7,
    borderRadius: 99,
    backgroundColor: C.gold,
  },
});
