import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/** Si hay un lector de pantalla encendido (VoiceOver, TalkBack): nada tiene que irse solo mientras lee. */
export function useScreenReader(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isScreenReaderEnabled()
      .then((v) => alive && setOn(v))
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener('screenReaderChanged', setOn);
    return () => {
      alive = false;
      sub.remove();
    };
  }, []);
  return on;
}
