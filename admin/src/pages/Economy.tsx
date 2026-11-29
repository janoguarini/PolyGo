import { BarChart, HBars, LineChart } from '../components/charts.tsx';
import { Async, Card, Kpi, PageHead } from '../components/ui.tsx';
import { fmtDateTime, fmtDec, fmtInt, fmtPct } from '../lib/format.ts';
import { aggregate } from '../lib/period.ts';
import { useRpc } from '../lib/rpc.ts';
import { GrainToggle, Note, SectionTitle, useGrain, usePeriodArgs, type Json } from './shared.tsx';

const PROFILE: Record<string, string> = {
  lessons_only: 'Sólo lecciones',
  ranked_only: 'Sólo Ranked',
  both: 'Lecciones + Ranked',
  missions_only: 'Sólo misiones',
};

const REASON: Record<string, string> = {
  lesson: 'Lección nueva',
  review: 'Repaso',
  ranked_match: 'Partida Ranked',
  mission: 'Misión',
  chest: 'Cofre del día',
  weekly: 'Semanal (protector)',
  unit: 'Unidad',
  rank: 'Rango',
  streak: 'Racha',
  achievement: 'Logro',
  share: 'Compartir',
  referral: 'Invitaciones',
  welcome: 'Bienvenida',
  welcome_week: 'Calendario de bienvenida',
  friend_challenge: 'Retos de Amigos',
  lesson_perfect: 'Lección 3★ (v1)',
  ranked_win: 'Victoria ranked (v1)',
  shop_freeze: 'Compra: protector',
  shop_item: 'Compra: cosmético',
  streak_repair: 'Compra: recuperar racha',
};

/**
 * Economía de Polys v2 (50 / 50 / 50): cuánto se gana por usuario y día, quién llega a los topes,
 * cuánto se gasta y cómo evoluciona el saldo. Fórmulas: docs/POLYS_ECONOMY_V2_DESIGN.md §9.
 */
export function Economy() {
  const { args, refreshKey } = usePeriodArgs();
  const state = useRpc<Json>('admin_economy', args, refreshKey);
  const [grain, setGrain] = useGrain();
  return (
    <>
      <PageHead title="Economía">
        Polys de lecciones, Ranked y misiones (tope 150 por día), lo que queda fuera de los topes y lo que se gasta.
      </PageHead>
      <Async state={state} rows={6}>
        {(d) => {
          const s = d.summary;
          const f = d.flow;
          const caps = d.caps;
          const daily = aggregate(d.daily, grain, {
            lessons: 'sum',
            ranked: 'sum',
            missions: 'sum',
            outside_budgets: 'sum',
            spent: 'sum',
            avg_per_user: 'avg',
            users: 'avg',
          });
          const balance = aggregate(d.balance.series, grain, { median: 'avg', mean: 'avg' });
          return (
            <>
              {!d.active ? (
                <Note>
                  La economía v2 está {d.v2_from ? `programada para ${fmtDateTime(d.v2_from)}` : 'apagada'}: los
                  presupuestos todavía no se usan y las métricas de topes quedan vacías.
                </Note>
              ) : null}
              <div className="grid kpis">
                <Kpi label="Polys por usuario y día" value={s.avg_per_user_day} format={(v) => fmtDec(v)} formula="Promedio de (lecciones + Ranked + misiones) por usuario y día económico con actividad. Sin cofre ni hitos." foot={<span>mediana {fmtDec(s.median_per_user_day)}</span>} />
                <Kpi label="Usuarios-día activos" value={s.user_days} formula="Pares (usuario, día económico) con alguna fila con presupuesto: lección, repaso o Ranked válida (aunque no haya entrado en el tope)." foot={<span>{fmtInt(s.users)} usuarios</span>} />
                <Kpi label="Llegan a 50 de lecciones" value={s.pct_cap.lessons} format={fmtPct} formula={`Usuarios-día con lecciones ≥ ${caps.lessons} / usuarios-día activos.`} />
                <Kpi label="Llegan a 50 de Ranked" value={s.pct_cap.ranked} format={fmtPct} formula={`Usuarios-día con Ranked ≥ ${caps.ranked} / usuarios-día activos.`} />
                <Kpi label="Llegan a 50 de misiones" value={s.pct_cap.missions} format={fmtPct} formula={`Usuarios-día con misiones ≥ ${caps.missions} / usuarios-día activos.`} />
                <Kpi label="Llegan a 150" value={s.pct_cap.total} format={fmtPct} formula={`Usuarios-día con total ≥ ${caps.total} / usuarios-día activos.`} />
                <Kpi label="Usan ambos modos" value={s.pct_both_modes} format={fmtPct} formula="Usuarios-día con lección o repaso y una Ranked válida / usuarios-día activos." />
                <Kpi label="Combinada cumplida" value={s.pct_combo_done} format={fmtPct} formula="Usuarios-día que cobraron la misión combinada / usuarios-día activos." />
                <Kpi label="Gastado / generado" value={f.spent_over_generated} format={(v) => fmtDec(v, 2)} formula="Polys gastadas / Polys generadas en el período (todas las fuentes). Objetivo: 0,6–0,9." foot={<span>{fmtInt(f.spent)} de {fmtInt(f.generated)}</span>} />
                <Kpi label="Fuera de los topes" value={f.generated_outside} formula="Polys de cofre, hitos, bienvenida e invitaciones en el período (no se muestran al usuario como parte del 150)." />
                <Kpi label="Recortadas por tope" value={s.clipped_polys} formula="Σ (lo que correspondía − lo acreditado) en filas con presupuesto." />
                <Kpi label="Saldo mediano" value={d.balance.now.median} format={(v) => fmtInt(v)} formula="Mediana de poly_wallets.balance hoy (usuarios con filtros)." foot={<span>p90 {fmtInt(d.balance.now.p90)} · p99 {fmtInt(d.balance.now.p99)}</span>} />
              </div>

              <Card title="Polys generadas por día" sub="con presupuesto (día económico) y fuera de los topes" actions={<GrainToggle grain={grain} setGrain={setGrain} />}>
                <LineChart
                  data={daily}
                  series={[
                    { key: 'lessons', label: 'Lecciones' },
                    { key: 'ranked', label: 'Ranked' },
                    { key: 'missions', label: 'Misiones' },
                    { key: 'outside_budgets', label: 'Fuera de topes' },
                  ]}
                  csvName="polys-generadas"
                />
              </Card>
              <div className="grid cols-2">
                <Card title="Polys por usuario activo" sub="promedio por día">
                  <LineChart data={daily} series={[{ key: 'avg_per_user', label: 'Polys' }]} yFormat={(v) => fmtDec(v)} csvName="polys-por-usuario" />
                </Card>
                <Card title="Gastado por día">
                  <LineChart data={daily} series={[{ key: 'spent', label: 'Gastado' }]} csvName="polys-gastadas" />
                </Card>
              </div>

              <SectionTitle>Perfiles</SectionTitle>
              <Card title="Promedio por usuario-día según lo que hizo" info="Cada usuario-día se clasifica por su actividad con presupuesto ese día.">
                <BarChart
                  label="Polys por usuario-día"
                  data={(d.profiles as Json[]).map((p) => ({
                    label: PROFILE[p.profile] ?? p.profile,
                    value: Number(p.avg_total),
                    hint: `${fmtInt(p.user_days)} usuarios-día · L ${fmtDec(p.avg_lessons)} · R ${fmtDec(p.avg_ranked)} · M ${fmtDec(p.avg_missions)}`,
                  }))}
                  yFormat={(v) => fmtDec(v)}
                  csvName="perfiles"
                />
              </Card>
              <div className="grid kpis">
                <Kpi label="Polys por minuto: lecciones" value={d.per_minute.lessons} format={(v) => fmtDec(v, 2)} formula="Polys del presupuesto de lecciones / minutos de lecciones y repasos (desde la activación)." foot={<span>{fmtDec(d.per_minute.lesson_minutes)} min</span>} />
                <Kpi label="Polys por minuto: Ranked" value={d.per_minute.ranked} format={(v) => fmtDec(v, 2)} formula="Polys del presupuesto de Ranked / minutos de partidas Ranked (desde la activación)." foot={<span>{fmtDec(d.per_minute.ranked_minutes)} min</span>} />
              </div>

              <SectionTitle>Saldo y movimientos</SectionTitle>
              <div className="grid cols-2">
                <Card title="Evolución del saldo" sub="al cierre de cada día">
                  <LineChart
                    data={balance}
                    series={[
                      { key: 'median', label: 'Mediana' },
                      { key: 'mean', label: 'Promedio' },
                    ]}
                    csvName="saldo"
                  />
                </Card>
                <Card title="Por motivo" sub="Polys netas en el período">
                  <HBars
                    showShare={false}
                    items={(f.by_reason as Json[]).map((r) => ({
                      key: r.reason,
                      label: REASON[r.reason] ?? r.reason,
                      value: Number(r.polys),
                    }))}
                    format={(v) => fmtInt(v)}
                  />
                </Card>
              </div>
              <Note>
                {Object.values(d.notes as Record<string, string>).map((n) => (
                  <div key={n}>{n}</div>
                ))}
              </Note>
            </>
          );
        }}
      </Async>
    </>
  );
}
