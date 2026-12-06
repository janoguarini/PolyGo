import { useEffect, useState } from 'react';
import { Keyboard, Platform } from 'react-native';

/**
 * Si el teclado está abierto. En iOS cambia cuando el teclado EMPIEZA a moverse (will*), así el
 * layout se ajusta junto con la animación; Android sólo avisa al terminar (did*).
 */
export function useKeyboardVisible(): boolean {
  const [visible, setVisible] = useState(() => Keyboard.isVisible());
  useEffect(() => {
    const show = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hide = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const subs = [
      Keyboard.addListener(show, () => setVisible(true)),
      Keyboard.addListener(hide, () => setVisible(false)),
    ];
    return () => subs.forEach((s) => s.remove());
  }, []);
  return visible;
}
