import { getAdvertisingId } from 'expo-tracking-transparency';
import { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';

import { Button, Text, spacing } from '@/design-system';
import {
  adsCanServe,
  adsEnabled,
  adsStore,
  openAdInspector,
  rewardedEnergyAd,
  useAdsState,
} from '@/features/ads';
import { ADS_MODE, AD_UNITS } from '@/features/ads/config';

import { Section } from './components';
import { fmtDateTime } from './format';

/** Qué quiere decir cada código de error de Google, en criollo. */
function explain(code: string | null): string {
  if (!code) return '—';
  const c = code.toLowerCase();
  if (c.includes('no-fill'))
    return 'Google no tiene anuncios para dar. Normal con apps nuevas o sin vincular a la tienda: no es un error de la app.';
  if (c.includes('invalid-request'))
    return 'Pedido inválido: revisar el ID del bloque de anuncios o que la app esté bien creada en AdMob.';
  if (c.includes('network-error')) return 'Sin conexión al pedir el anuncio.';
  if (c.includes('app-id-missing')) return 'Falta el App ID de AdMob en la build.';
  if (c.includes('internal-error')) return 'Error interno de Google. Suele pasar solo.';
  return 'Código no reconocido: anotarlo y buscarlo en la ayuda de AdMob.';
}

const when = (t: number | null) => (t ? fmtDateTime(new Date(t).toISOString()) : '—');

function Line({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md }}>
      <Text variant="caption" color="textMuted">
        {label}
      </Text>
      <Text variant="caption" color="textStrong" selectable style={{ flexShrink: 1 }}>
        {value}
      </Text>
    </View>
  );
}

/**
 * Anuncios en ESTE teléfono (no hay RPC: lee el estado del SDK en memoria). Para saber por qué el
 * video de energía no aparece sin tener que adivinar: estado del SDK, cargas y el último error de
 * Google. Se refresca cada segundo mientras está a la vista.
 */
export function AdsDiagnostics() {
  const state = useAdsState((s) => s);
  const [, setTick] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const d = rewardedEnergyAd.diagnostics();
  const canServe = adsCanServe(adsStore.getState());
  let adId: string | null = null;
  try {
    adId = Platform.OS === 'ios' ? getAdvertisingId() : null;
  } catch {
    adId = null;
  }

  return (
    <Section
      title="Anuncios en este teléfono"
      hint="Video de energía. No toques anuncios reales propios: AdMob puede suspender la cuenta."
    >
      <Line label="Modo" value={`${ADS_MODE} · ${Platform.OS}`} />
      <Line label="Bloque de energía" value={AD_UNITS?.rewardedEnergy ?? '—'} />
      <Line label="SDK" value={adsEnabled ? state.status : 'sin SDK en esta build'} />
      <Line label="Elegible" value={state.eligibility} />
      <Line
        label="Consentimiento"
        value={`${state.consentStatus ?? '—'} · pedir: ${state.canRequestAds ? 'sí' : 'no'}`}
      />
      <Line label="Puede mostrar" value={canServe ? 'sí' : 'no'} />
      {state.lastError ? <Line label="Error del SDK" value={state.lastError} /> : null}

      <Text variant="bodyStrong" style={{ marginTop: spacing.sm }}>
        {d.ready
          ? '✅ Hay un video listo'
          : d.loading
            ? '⏳ Pidiendo un video…'
            : '⚪ Sin video cargado'}
      </Text>
      <Line
        label="Pedidos / cargados / fallidos"
        value={`${d.requests} / ${d.loaded} / ${d.failed}`}
      />
      <Line label="Último cargado" value={when(d.lastLoadedAt)} />
      <Line label="Último error" value={d.lastError ?? '—'} />
      {d.lastMessage ? <Line label="Mensaje de Google" value={d.lastMessage} /> : null}
      <Line label="Cuándo" value={when(d.lastErrorAt)} />
      {d.lastError ? (
        <Text variant="caption" color="textMuted">
          {explain(d.lastError)}
        </Text>
      ) : null}
      {Platform.OS === 'ios' ? (
        <Line label="IDFA (dispositivo de prueba)" value={adId ?? 'sin permiso de rastreo'} />
      ) : null}

      <Button
        label="Pedir un video ahora"
        variant="secondary"
        disabled={!canServe || d.loading || d.ready}
        onPress={() => rewardedEnergyAd.preload()}
      />
      <Button
        label="Abrir Ad Inspector"
        variant="ghost"
        onPress={() => {
          setNote(null);
          openAdInspector().catch((e: unknown) =>
            setNote(
              `No abrió (${e instanceof Error ? e.message : 'error'}). Sólo funciona si este teléfono está agregado como dispositivo de prueba en AdMob.`,
            ),
          );
        }}
      />
      {note ? (
        <Text variant="caption" color="textMuted">
          {note}
        </Text>
      ) : null}
    </Section>
  );
}
