import { memo, useEffect, useMemo, useState, type ComponentRef, type Ref } from 'react';
import { Image, PixelRatio, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

import { RankEmblem } from '@/design-system';

import { STORY_IMAGES } from './images';
import { STORY_HEIGHT, STORY_WIDTH, storyScene, type StoryContent, type StoryLayer } from './scene';

type PathLayer = Extract<StoryLayer, { type: 'path' }>;
type Block = PathLayer[] | Exclude<StoryLayer, PathLayer>;

/** Los trazos seguidos van en un mismo dibujo. */
function blocks(layers: StoryLayer[]): Block[] {
  const out: Block[] = [];
  for (const layer of layers) {
    const last = out[out.length - 1];
    if (layer.type !== 'path') out.push(layer);
    else if (Array.isArray(last)) last.push(layer);
    else out.push([layer]);
  }
  return out;
}

/** Cuánto mide la historia en la pantalla sin achicar: justo 1080x1920 píxeles reales del teléfono. */
export const storySize = () => {
  const unit = 1 / PixelRatio.get();
  return { unit, width: STORY_WIDTH * unit, height: STORY_HEIGHT * unit };
};

/**
 * La historia de un logro. Todo lo que se ve acá sale en la foto. `onReady` avisa cuando ya cargaron las
 * imágenes: recién ahí conviene sacarla.
 */
function StoryCanvasBase({
  content,
  label,
  onReady,
  ref,
}: {
  content: StoryContent;
  label: string;
  onReady?: () => void;
  ref?: Ref<ComponentRef<typeof View>>;
}) {
  const { unit: u, width, height } = storySize();
  const scene = useMemo(() => storyScene(content), [content]);
  const drawn = useMemo(() => blocks(scene.layers), [scene]);
  const pending = scene.layers.filter((l) => l.type === 'image').length;
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());
  const ready = loaded.size >= pending;
  useEffect(() => {
    if (ready) onReady?.();
  }, [ready, onReady]);

  const viewBox = `0 0 ${STORY_WIDTH} ${STORY_HEIGHT}`;
  return (
    <View
      ref={ref}
      collapsable={false}
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      style={{ width, height, backgroundColor: scene.background[1] }}
    >
      <Svg width={width} height={height} viewBox={viewBox} style={styles.layer}>
        <Defs>
          <RadialGradient id="story-bg" gradientUnits="userSpaceOnUse" cx={540} cy={820} r={1250}>
            <Stop offset="0" stopColor={scene.background[0]} />
            <Stop offset="1" stopColor={scene.background[1]} />
          </RadialGradient>
        </Defs>
        <Rect width={STORY_WIDTH} height={STORY_HEIGHT} fill="url(#story-bg)" />
      </Svg>
      {drawn.map((block, i) => {
        if (Array.isArray(block)) {
          return (
            <Svg key={i} width={width} height={height} viewBox={viewBox} style={styles.layer}>
              {block.map((p, j) => (
                <Path
                  key={j}
                  d={p.d}
                  fill={p.fill ?? 'none'}
                  opacity={p.opacity ?? 1}
                  stroke={p.stroke}
                  strokeWidth={p.strokeWidth}
                  strokeLinejoin="round"
                  transform={p.transform}
                />
              ))}
            </Svg>
          );
        }
        if (block.type === 'image') {
          return (
            // La de React Native y no la de expo: la foto se saca con un lienzo común de Android, que no
            // puede dibujar las imágenes guardadas en la placa de video.
            <Image
              key={i}
              source={STORY_IMAGES[block.name]}
              onLoad={() => setLoaded((s) => (s.has(block.name) ? s : new Set(s).add(block.name)))}
              testID="story-image"
              fadeDuration={0}
              resizeMode="stretch"
              accessible={false}
              style={[
                styles.layer,
                {
                  left: block.x * u,
                  top: block.y * u,
                  width: block.width * u,
                  height: block.height * u,
                },
              ]}
            />
          );
        }
        if (block.type === 'emblem') {
          // RankEmblem mide 104 unidades de alto y su centro queda 2 más arriba que el del escudo.
          const k = block.size / 92;
          const side = 104 * k;
          const a = (block.angle * Math.PI) / 180;
          return (
            <View
              key={i}
              style={[
                styles.layer,
                {
                  left: (block.cx + 2 * k * Math.sin(a) - side / 2) * u,
                  top: (block.cy - 2 * k * Math.cos(a) - side / 2) * u,
                  transform: [{ rotate: `${block.angle}deg` }],
                },
              ]}
            >
              <RankEmblem tier={block.tier} division={null} size={side * u} />
            </View>
          );
        }
        return (
          <Text
            key={i}
            allowFontScaling={false}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.2}
            style={[
              styles.layer,
              styles.name,
              {
                left: (block.right - block.maxWidth) * u,
                width: block.maxWidth * u,
                top: (block.y - block.size) * u,
                fontSize: block.size * u,
                color: block.color,
              },
            ]}
          >
            {block.text}
          </Text>
        );
      })}
    </View>
  );
}

export const StoryCanvas = memo(StoryCanvasBase);

const styles = StyleSheet.create({
  layer: { position: 'absolute', left: 0, top: 0 },
  name: { fontWeight: '700', textAlign: 'right', includeFontPadding: false },
});
