import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { POLY_PACKS } from '../polyPacks';
import { SALES_ALERT_USER_IDS, SALES_SOUND, saleAlertFromWebhook } from '../salesAlert';

const hook = (event: Record<string, unknown>) => ({ api_version: '1.0', event });

describe('aviso de venta (¡ka-ching!)', () => {
  it('compra de Polys: cantidad, monto en la moneda pagada y bandera', () => {
    expect(
      saleAlertFromWebhook(
        hook({
          type: 'NON_RENEWING_PURCHASE',
          product_id: 'polygo_polys_1150',
          price_in_purchased_currency: 4.99,
          currency: 'USD',
          country_code: 'AR',
          environment: 'PRODUCTION',
        }),
      ),
    ).toEqual({
      kind: 'polys',
      title: '💸 Compra de Polys',
      body: '1.150 Polys · USD 4,99 · 🇦🇷',
    });
  });

  it('todos los packs de Polys se reconocen', () => {
    for (const p of POLY_PACKS) {
      expect(
        saleAlertFromWebhook(hook({ type: 'NON_RENEWING_PURCHASE', product_id: p.productId }))
          ?.kind,
      ).toBe('polys');
    }
  });

  it('suscripción nueva (Android manda producto:plan base); sandbox marcado', () => {
    expect(
      saleAlertFromWebhook(
        hook({
          type: 'INITIAL_PURCHASE',
          product_id: 'polygo_plus_annual:annual-base',
          price_in_purchased_currency: 29999,
          currency: 'ars',
          country_code: 'mx',
          environment: 'SANDBOX',
        }),
      ),
    ).toEqual({
      kind: 'subscription',
      title: '💸 Nueva suscripción',
      body: '🧪 Sandbox · PolyGo Plus anual · ARS 29.999,00 · 🇲🇽',
    });
  });

  it('empieza una prueba gratis: avisa, pero no dice que es una venta', () => {
    expect(
      saleAlertFromWebhook(
        hook({
          type: 'INITIAL_PURCHASE',
          product_id: 'polygo_plus_monthly',
          period_type: 'TRIAL',
          price: 0,
          country_code: 'US',
        }),
      ),
    ).toEqual({
      kind: 'trial',
      title: '🎁 Empezó una prueba gratis',
      body: 'PolyGo Plus mensual · Todavía no se cobró nada · 🇺🇸',
    });
  });

  it('la prueba se cobra por primera vez: es una venta, con su monto', () => {
    expect(
      saleAlertFromWebhook(
        hook({
          type: 'RENEWAL',
          is_trial_conversion: true,
          period_type: 'NORMAL',
          product_id: 'polygo_plus_monthly',
          price_in_purchased_currency: 4.99,
          currency: 'USD',
          country_code: 'US',
        }),
      ),
    ).toEqual({
      kind: 'subscription',
      title: '💸 Una prueba pasó a pago',
      body: 'PolyGo Plus mensual · USD 4,99 · 🇺🇸',
    });
  });

  it('«Sin publicidad» y el evento de prueba de RevenueCat', () => {
    expect(
      saleAlertFromWebhook(
        hook({ type: 'NON_RENEWING_PURCHASE', product_id: 'polygo_remove_ads', price: 2.99 }),
      )?.kind,
    ).toBe('remove_ads');
    expect(saleAlertFromWebhook(hook({ type: 'TEST' }))?.kind).toBe('test');
  });

  it('renovaciones, cancelaciones, vencimientos y cuerpos raros no suenan', () => {
    for (const type of [
      'RENEWAL',
      'CANCELLATION',
      'EXPIRATION',
      'BILLING_ISSUE',
      'UNCANCELLATION',
    ]) {
      expect(saleAlertFromWebhook(hook({ type, product_id: 'polygo_plus_monthly' }))).toBeNull();
    }
    expect(saleAlertFromWebhook(null)).toBeNull();
    expect(saleAlertFromWebhook({})).toBeNull();
    expect(saleAlertFromWebhook({ event: 'x' })).toBeNull();
  });

  it('sólo le llega a janitogap (el mismo UID que el panel de superadmin)', () => {
    const adminApi = readFileSync(join(__dirname, '../../src/features/admin/api.ts'), 'utf8');
    const uid = adminApi.match(/SUPERADMIN_UID = '([0-9a-f-]{36})'/)?.[1];
    expect(SALES_ALERT_USER_IDS).toEqual([uid]);
  });

  it('el sonido está en la app (expo-notifications → sounds)', () => {
    const app = JSON.parse(readFileSync(join(__dirname, '../../app.json'), 'utf8'));
    const plugin = app.expo.plugins.find(
      (p: unknown) => Array.isArray(p) && p[0] === 'expo-notifications',
    );
    expect(plugin[1].sounds).toContain(`./assets/sounds/${SALES_SOUND}`);
  });
});
