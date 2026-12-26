import type PostHog from 'posthog-react-native';

type Flags = Record<string, string | undefined>;

/** Cliente de PostHog falso: flags por cuenta y registro de lo que se manda. */
export function fakePostHog(initial: Flags = {}) {
  const sent: { event: string; props: Record<string, unknown> }[] = [];
  const state = {
    flags: initial,
    distinctId: 'anon',
    optedOut: false,
    reported: new Set<string>(),
  };
  const client = {
    get optedOut() {
      return state.optedOut;
    },
    capture: (event: string, props: Record<string, unknown> = {}) =>
      void sent.push({ event, props }),
    screen: () => {},
    identify: (id: string) => {
      state.distinctId = id;
    },
    reset: () => {
      state.distinctId = 'anon';
      state.reported.clear();
    },
    getDistinctId: () => state.distinctId,
    // Como la red: llega después.
    reloadFeatureFlagsAsync: () =>
      new Promise<Flags>((resolve) => setTimeout(() => resolve(state.flags), 0)),
    getFeatureFlagResult: (key: string, o?: { sendEvent?: boolean }) => {
      const variant = state.flags[key];
      if (o?.sendEvent !== false && !state.reported.has(`${key}:${variant}`)) {
        state.reported.add(`${key}:${variant}`);
        sent.push({
          event: '$feature_flag_called',
          props: { $feature_flag: key, $feature_flag_response: variant },
        });
      }
      return variant ? { key, enabled: true, variant, payload: null } : undefined;
    },
  };
  return {
    client: client as unknown as PostHog,
    state,
    sent,
    /** Avisos de «se leyó el flag»: [nombre, grupo]. */
    exposures: () =>
      sent
        .filter((e) => e.event === '$feature_flag_called')
        .map((e) => [e.props.$feature_flag, e.props.$feature_flag_response]),
    events: (name: string) => sent.filter((e) => e.event === name).map((e) => e.props),
  };
}
