import { useLayoutEffect, useRef, type ComponentRef } from 'react';
import {
  Platform,
  StyleSheet,
  Text as RNText,
  type TextProps as RNTextProps,
  type TextStyle,
} from 'react-native';

import { useTheme } from '../theme';
import { colors, typography, type TypographyVariant } from '../tokens';

type ColorToken = keyof typeof colors;

export interface TextProps extends RNTextProps {
  variant?: TypographyVariant;
  color?: ColorToken;
  align?: TextStyle['textAlign'];
}

const defaultColor: Partial<Record<TypographyVariant, ColorToken>> = {
  display: 'textStrong',
  title: 'textStrong',
  heading: 'textStrong',
  stat: 'textStrong',
  caption: 'textMuted',
  overline: 'textMuted',
};

export function Text({ variant = 'body', color, align, style, ...rest }: TextProps) {
  useTheme();
  const resolved = colors[color ?? defaultColor[variant] ?? 'text'];
  const fitRef = useWebFontFit(
    rest.adjustsFontSizeToFit === true,
    StyleSheet.flatten(style)?.fontSize ?? typography[variant].fontSize,
    rest.minimumFontScale,
  );
  return (
    <RNText
      maxFontSizeMultiplier={1.6}
      style={[typography[variant], { color: resolved, textAlign: align }, style]}
      {...rest}
      {...(fitRef ? { ref: fitRef } : null)}
    />
  );
}

/**
 * `adjustsFontSizeToFit` en la web: React Native Web no lo implementa (corta con «…»). Igual que en
 * el teléfono, si el texto no entra se achica la letra de a poco (hasta `minimumFontScale`, 0,5 por
 * defecto). Sólo web; en iOS y Android lo hace el sistema.
 */
function useWebFontFit(enabled: boolean, fontSize: number, minimumFontScale?: number) {
  const ref = useRef<ComponentRef<typeof RNText>>(null);
  const active = Platform.OS === 'web' && enabled;
  useLayoutEffect(() => {
    if (!active) return;
    const el = ref.current as unknown as HTMLElement | null;
    if (!el || typeof el.scrollWidth !== 'number') return;
    el.style.fontSize = `${fontSize}px`;
    const base = parseFloat(globalThis.getComputedStyle(el).fontSize);
    if (!Number.isFinite(base)) return;
    const min = minimumFontScale ?? 0.5;
    for (let scale = 1; el.scrollWidth > el.clientWidth && scale - 0.04 >= min; ) {
      scale -= 0.04;
      el.style.fontSize = `${base * scale}px`;
    }
  });
  return active ? ref : null;
}
