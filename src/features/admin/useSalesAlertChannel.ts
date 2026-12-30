import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { SALES_CHANNEL_ID, SALES_SOUND } from '@shared/salesAlert';

import { pushSupported } from '@/features/push/permission';

import { useIsSuperadminAccount } from './api';

/**
 * Avisos de venta «¡ka-ching!» (shared/salesAlert.ts, los manda plus-store): en Android el sonido lo
 * decide el canal, así que se crea el canal de ventas con kching.wav. Sólo en la cuenta de janitogap:
 * el resto de los usuarios no ve un canal «Ventas» en sus ajustes. En iOS el sonido viaja en la push.
 */
export function useSalesAlertChannel() {
  const isOwner = useIsSuperadminAccount();
  useEffect(() => {
    if (!isOwner || !pushSupported || Platform.OS !== 'android') return;
    void Notifications.setNotificationChannelAsync(SALES_CHANNEL_ID, {
      name: 'Ventas',
      description: 'Suscripciones y compras de Polys (¡ka-ching!)',
      importance: AndroidImportance.HIGH,
      sound: SALES_SOUND,
      vibrationPattern: [0, 120, 60, 120],
    }).catch(() => undefined);
  }, [isOwner]);
}
