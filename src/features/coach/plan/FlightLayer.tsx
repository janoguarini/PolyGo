import { X } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type ViewInstance } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { pathAccents } from '@/design-system';
import { playSound } from '@/lib/sounds';

import { boxOf, land, type Flight, type Tile } from './flight';

/** Los sonidos de esta presentación, al volumen de la muestra. */
export const SOFT = { volume: 0.6 };
export const TILE = 40;
export const TILE_COLORS = [pathAccents[1].fill, pathAccents[3].fill, pathAccents[5].fill] as const;
export const STARS = ['star1', 'star2', 'star3'] as const;

const FLY_MS = 520;
const EACH_MS = 130;

interface Route extends Tile {
  toX: number;
  toY: number;
  toSize: number;
}

/** Cada tema vuela desde donde estaba en la presentación hasta su día en la tira. */
export function FlightLayer({
  flight,
  dayView,
}: {
  flight: Flight;
  dayView: (day: number) => ViewInstance | null | undefined;
}) {
  const root = useRef<ViewInstance>(null);
  const [routes, setRoutes] = useState<Route[] | null>(null);

  const measure = async () => {
    const at = await boxOf(root.current);
    const found = await Promise.all(
      flight.tiles.map(async (tile): Promise<Route | null> => {
        const to = await boxOf(dayView(tile.day));
        if (!at || !to) return null;
        return {
          ...tile,
          x: tile.x - at.x,
          y: tile.y - at.y,
          toX: to.x + to.width / 2 - at.x,
          toY: to.y + to.height / 2 - at.y,
          toSize: to.width,
        };
      }),
    );
    // Sin saber a dónde va, el día aparece y listo.
    found.forEach((r, i) => r ?? land(flight.tiles[i]!.index));
    setRoutes(found.filter((r) => r !== null));
  };

  return (
    <View
      ref={root}
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      onLayout={() => {
        if (!routes) void measure();
      }}
    >
      {routes
        ?.filter((r) => !flight.landed.includes(r.index))
        .map((r) => (
          <Flying key={r.index} route={r} delay={flight.delay + r.index * EACH_MS} />
        ))}
    </View>
  );
}

function Flying({ route, delay }: { route: Route; delay: number }) {
  const at = useSharedValue(0);
  const { index, x, y, size, toX, toY, toSize } = route;
  useEffect(() => {
    at.set(
      withDelay(delay, withTiming(1, { duration: FLY_MS, easing: Easing.bezier(0.5, 0, 0.2, 1) })),
    );
    const timer = setTimeout(() => {
      playSound(STARS[index] ?? 'star3', SOFT);
      land(index);
    }, delay + FLY_MS);
    return () => clearTimeout(timer);
  }, [at, delay, index]);
  const move = useAnimatedStyle(() => {
    const p = at.get();
    return {
      transform: [
        { translateX: (toX - size / 2 - x) * p },
        { translateY: (toY - size / 2 - y) * p },
        { scale: 1 + (toSize / size - 1) * p },
      ],
    };
  });
  return (
    <Animated.View style={[styles.tile, { left: x, top: y }, move]}>
      <TileMark index={index} />
    </Animated.View>
  );
}

/** El redondel de un tema: el mismo en la fila y mientras vuela. */
export function TileMark({ index }: { index: number }) {
  return (
    <View style={[styles.mark, { backgroundColor: TILE_COLORS[index % TILE_COLORS.length] }]}>
      <X color="#FFFFFF" size={22} strokeWidth={2.6} />
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { position: 'absolute', width: TILE, height: TILE },
  mark: {
    width: TILE,
    height: TILE,
    borderRadius: TILE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
