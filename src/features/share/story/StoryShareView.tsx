import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Ellipsis, Link as LinkIcon, Share2 } from 'lucide-react-native';
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SHARE_REWARD_POLYS, achievementLinkToken } from '@shared/share';
import { generateAchievementLink } from '@shared/smartLinks';

import { calmEnter, PolyCoin } from '@/design-system';
import { useMyProfile } from '@/features/profile/hooks';
import { recordShared } from '@/features/push/ask';
import { useReferralStatus } from '@/features/referrals/api';
import { trackSmartLinkCreated } from '@/features/referrals/smartLinks';
import { useInterfaceLanguage, useStrings } from '@/i18n';
import { playSound } from '@/lib/sounds';

import { shareRewardOpen, useClaimShareReward } from '../api';
import { failureReason, trackShare, type ShareChannel } from '../events';
import {
  canCopyText,
  canShareImages,
  canShareToInstagram,
  capture,
  copyText,
  openShareMenu,
  shareToInstagram,
} from '../native';
import { shareStrings } from '../strings';
import { storyContent, type StoryAchievement } from './content';
import { StoryCanvas, storySize } from './StoryCanvas';

/** Alto que ocupan el título y los botones, con las letras en su tamaño normal. */
const CONTROLS = 330;

/**
 * Compartir un logro como historia: la imagen de 1080x1920 achicada y, abajo, «Compartir en Instagram» (abre
 * la historia con la imagen puesta), «Otras opciones» (el menú del teléfono, sólo con la imagen) y «Copiar mi
 * link», la única forma en que viajan el enlace y el código. Sin Instagram, el botón principal es el menú; si
 * Instagram no se abre, también se abre el menú. Los Polys los decide la base, una vez por logro.
 */
export function StoryShareView({
  achievement,
  preview = false,
  onClose,
}: {
  achievement: StoryAchievement;
  /** Panel de pruebas: comparte de verdad, pero no mide, no paga ni calla los avisos del día. */
  preview?: boolean;
  onClose: () => void;
}) {
  const t = useStrings(shareStrings);
  const ui = useInterfaceLanguage();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const reduceMotion = useReducedMotion();
  const username = useMyProfile().data?.profile.username ?? null;
  const code = useReferralStatus().data?.code ?? null;
  const claim = useClaimShareReward();
  const measure: typeof trackShare = (...args) => {
    if (!preview) trackShare(...args);
  };
  const story = useRef<ComponentRef<typeof View>>(null);
  const [ready, setReady] = useState(false);
  const [instagram, setInstagram] = useState(false);
  const [pays, setPays] = useState(false);
  const [busy, setBusy] = useState<ShareChannel | null>(null);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const content = useMemo(
    () => storyContent(achievement, ui, username),
    [achievement, ui, username],
  );

  useEffect(() => {
    let alive = true;
    void canShareToInstagram().then((yes) => alive && setInstagram(yes));
    if (!preview) {
      void shareRewardOpen(achievement).then((yes) => alive && setPays(yes));
      trackShare('share_opened', achievement);
    }
    return () => {
      alive = false;
    };
  }, [achievement, preview]);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    playSound('complete');
  }, []);

  const onReady = useCallback(() => setReady(true), []);

  // En la pantalla se ve achicada; la foto sale siempre de 1080x1920.
  const full = storySize();
  const scale = Math.min(
    1,
    (width - 48) / full.width,
    Math.max(200, height - insets.top - insets.bottom - CONTROLS) / full.height,
  );

  const finish = async (channel: ShareChannel, confirmed: boolean) => {
    if (!preview) {
      trackShare('share_completed', achievement, { channel, confirmed });
      await recordShared();
      await claim(achievement);
    }
    onClose();
  };
  const fail = (channel: ShareChannel, e: unknown) =>
    measure('share_failed', achievement, { channel, reason: failureReason(e) });

  const share = async (channel: 'instagram' | 'system') => {
    if (busy || !ready) return;
    setBusy(channel);
    setError(false);
    measure('share_tapped', achievement, { channel });
    let step: ShareChannel = channel;
    try {
      const uri = await capture(story, true);
      if (channel === 'instagram') {
        const opened = await shareToInstagram(uri).then(
          () => true,
          (e) => {
            fail('instagram', e);
            return false;
          },
        );
        if (opened) return await finish('instagram', false);
        // No se pierde nada: sigue con el menú.
        setInstagram(false);
        step = 'system';
      }
      const { shared, confirmed } = await openShareMenu(uri, t.shareDialogTitle);
      if (shared) await finish('system', confirmed);
    } catch (e) {
      fail(step, e);
      setError(true);
    } finally {
      setBusy(null);
    }
  };

  const copy = async () => {
    measure('share_tapped', achievement, { channel: 'link' });
    try {
      await copyText(generateAchievementLink(achievementLinkToken(achievement), code));
      if (!preview) trackSmartLinkCreated('achievement', Boolean(code));
      setCopied(true);
    } catch (e) {
      fail('link', e);
      setError(true);
    }
  };

  const waiting = !ready || busy !== null;
  const main = instagram ? 'instagram' : 'system';
  const mainLabel = instagram ? t.instagram : t.shareButtonDone;

  return (
    <View style={[styles.root, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 8 }]}>
      <Animated.View entering={FadeIn.duration(250)} style={StyleSheet.absoluteFill}>
        <LinearGradient
          colors={['#1A0B3DF7', '#0B0618FA']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View
        entering={reduceMotion ? undefined : FadeIn.duration(250)}
        style={[styles.preview, { width: full.width * scale, height: full.height * scale }]}
      >
        <View
          style={{
            width: full.width,
            height: full.height,
            transform: [
              { translateX: (full.width * (scale - 1)) / 2 },
              { translateY: (full.height * (scale - 1)) / 2 },
              { scale },
            ],
          }}
        >
          <StoryCanvas
            ref={story}
            content={content}
            label={t.cardA11y(...a11yLabel(content))}
            onReady={onReady}
          />
        </View>
      </Animated.View>

      <Animated.View entering={reduceMotion ? undefined : calmEnter(200)} style={styles.actions}>
        <Text style={styles.title} maxFontSizeMultiplier={1.3}>
          {t.shareTitle}
        </Text>
        <Text style={styles.body} maxFontSizeMultiplier={1.3} accessibilityLiveRegion="polite">
          {error
            ? t.shareError
            : copied
              ? t.linkCopied
              : pays
                ? t.shareBody(SHARE_REWARD_POLYS)
                : t.shareBodyDone}
        </Text>
        {canShareImages ? (
          <>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={mainLabel}
              accessibilityState={{ disabled: waiting, busy: busy === main }}
              disabled={waiting}
              onPress={() => void share(main)}
              style={({ pressed }) => [
                styles.button,
                waiting && styles.waiting,
                pressed && styles.pressed,
              ]}
            >
              {busy === main ? (
                <ActivityIndicator color="#1A1033" />
              ) : (
                <>
                  <Share2 color="#1A1033" size={20} strokeWidth={2.6} />
                  <Text
                    style={styles.buttonText}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    maxFontSizeMultiplier={1.3}
                  >
                    {mainLabel}
                  </Text>
                  {pays ? <PolyCoin size={22} /> : null}
                </>
              )}
            </Pressable>
            {instagram ? (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: waiting, busy: busy === 'system' }}
                disabled={waiting}
                onPress={() => void share('system')}
                style={({ pressed }) => [
                  styles.second,
                  waiting && styles.waiting,
                  pressed && styles.pressed,
                ]}
              >
                {busy === 'system' ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <>
                    <Ellipsis color="#FFFFFF" size={20} strokeWidth={2.6} />
                    <Text style={styles.secondText} maxFontSizeMultiplier={1.3}>
                      {t.moreOptions}
                    </Text>
                  </>
                )}
              </Pressable>
            ) : null}
          </>
        ) : null}
        <View style={styles.links}>
          {canCopyText() ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => void copy()}
              style={({ pressed }) => [styles.link, pressed && styles.pressed]}
            >
              <LinkIcon color="#B9A9E0" size={16} strokeWidth={2.6} />
              <Text style={styles.linkText} maxFontSizeMultiplier={1.3}>
                {t.copyLink}
              </Text>
            </Pressable>
          ) : null}
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            style={({ pressed }) => [styles.link, pressed && styles.pressed]}
          >
            <Text style={styles.linkText} maxFontSizeMultiplier={1.3}>
              {t.notNow}
            </Text>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
}

/** Lo que lee el lector de pantalla en lugar de la imagen. */
function a11yLabel(c: ReturnType<typeof storyContent>): [string, string] {
  const phrase = c.phrase.replace(/\|/g, ' ');
  if (c.kind === 'streak') return [`${c.days} ${c.rows.join(' ')}.`, phrase];
  return c.kind === 'rank' ? [`${c.intro} ${c.name}.`, phrase] : [`${c.title} ${c.sub}.`, phrase];
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, paddingHorizontal: 24 },
  preview: { borderRadius: 20, overflow: 'hidden' },
  actions: { alignItems: 'center', gap: 6, alignSelf: 'stretch' },
  title: { color: '#FFFFFF', fontSize: 21, fontWeight: '900', textAlign: 'center' },
  body: { color: '#C9BCEB', fontSize: 15, fontWeight: '600', textAlign: 'center' },
  button: {
    marginTop: 6,
    alignSelf: 'stretch',
    minHeight: 56,
    borderRadius: 999,
    backgroundColor: '#FFC83D',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 24,
  },
  buttonText: { flexShrink: 1, color: '#1A1033', fontSize: 18, fontWeight: '900' },
  second: {
    alignSelf: 'stretch',
    minHeight: 50,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: '#6D54B8',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 24,
  },
  secondText: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
  waiting: { opacity: 0.6 },
  links: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  link: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
  },
  linkText: { color: '#B9A9E0', fontSize: 15, fontWeight: '800' },
  pressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },
});
