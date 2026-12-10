import { useState } from 'react';
import { Pencil } from 'lucide-react';
import { useStore } from '../store';
import { useT } from '../i18n';
import { useCan } from '../hooks';
import { costOf, stageStats } from '../lib/calc';
import { money, q, sum } from '../lib/util';
import type { Style } from '../types';
import { Badge, Btn, Field, Grid, Modal, Num, PageHeader, Stat, StatGrid, Table, cx } from '../components/ui';

export default function Costing() {
  const s = useStore();
  const t = useT();
  const edit = useCan('costing');
  const [f, setF] = useState<Style | null>(null);

  const rows = s.styles.map((st) => {
    const c = costOf(st, s);
    const delivered = stageStats(s, 'store', st.id).outQ;
    const cuts = s.cuts.filter((x) => x.styleId === st.id);
    const cutQty = sum(cuts, (x) => x.cutQty);
    const actualCons = cutQty ? sum(cuts, (x) => x.fabricUsed) / cutQty : 0;
    return { st, c, delivered, actualCons };
  });
  const live = f ? costOf(f, s) : null;

  return (
    <>
      <PageHeader help="costing" title={t('m_costing')} sub={t('cos_note')} actions={!edit ? <Badge>{t('view_only')}</Badge> : undefined} />
      <StatGrid>
        <Stat label={t('m_styles')} value={rows.length} />
        <Stat label={t('del_total_delivered')} value={`${q(sum(rows, (r) => r.delivered))} ${t('pcs')}`} />
        <Stat label={t('cos_delivered_value')} value={money(sum(rows, (r) => r.delivered * r.c.sell))} />
        <Stat label={t('cos_total_profit')} value={money(sum(rows, (r) => r.delivered * r.c.profit))} tone="green" />
      </StatGrid>
      <Table
        rows={rows} empty={t('no_data')}
        cols={[
          { h: t('style'), r: (r) => <span className="font-semibold text-ink-900">{r.st.styleNo} · {r.st.name}</span> },
          {
            h: t('cos_fabric'), right: true,
            r: (r) => (
              <div>
                <p>{money(r.c.fabric)}</p>
                <p className="text-xs text-stone-500">{t('cos_std')} {r.st.consumption}{r.actualCons ? ` · ${t('cos_actual')} ${r.actualCons.toFixed(2)}` : ''}</p>
              </div>
            ),
          },
          { h: t('cos_acc'), right: true, r: (r) => money(r.c.acc) },
          { h: t('cos_labour'), right: true, r: (r) => money(r.st.labour) },
          { h: t('cos_overhead'), right: true, r: (r) => money(r.st.overhead + r.st.other) },
          { h: t('total_cost'), right: true, r: (r) => <b>{money(r.c.total)}</b> },
          { h: t('cos_profit_pct'), right: true, r: (r) => <Badge tone="green">{r.st.profitPct}%</Badge> },
          { h: t('cos_sell'), right: true, r: (r) => <b className="text-ink-900">{money(r.c.sell)}</b> },
          { h: t('cos_profit_pc'), right: true, r: (r) => money(r.c.profit) },
          { h: t('cos_total_profit'), right: true, r: (r) => <div><p className="font-semibold text-emerald-700">{money(r.delivered * r.c.profit)}</p><p className="text-xs text-stone-500">{q(r.delivered)} {t('pcs')}</p></div> },
          { h: '', r: (r) => (edit ? <Btn small variant="ghost" onClick={() => setF(r.st)}><Pencil size={15} />{t('edit')}</Btn> : null) },
        ]}
      />

      <Modal
        open={!!f} onClose={() => setF(null)} title={f ? `${t('cos_edit')} · ${f.styleNo}` : ''}
        footer={<><Btn variant="ghost" onClick={() => setF(null)}>{t('cancel')}</Btn><Btn onClick={() => { if (f) { s.update('styles', f.id, { consumption: f.consumption, labour: f.labour, overhead: f.overhead, other: f.other, profitPct: f.profitPct }); setF(null); } }}>{t('save')}</Btn></>}
      >
        {f && live && (
          <>
            <Grid>
              <Field label={t('sty_cons')}><Num value={f.consumption} onChange={(n) => setF({ ...f, consumption: n })} /></Field>
              <Field label={t('cos_labour')}><Num value={f.labour} onChange={(n) => setF({ ...f, labour: n })} /></Field>
              <Field label={t('cos_overhead')}><Num value={f.overhead} onChange={(n) => setF({ ...f, overhead: n })} /></Field>
              <Field label={t('cos_other')}><Num value={f.other} onChange={(n) => setF({ ...f, other: n })} /></Field>
            </Grid>
            <p className="mb-1 mt-4 text-xs font-semibold text-stone-600">{t('cos_profit_pct')}</p>
            <div className="flex flex-wrap items-center gap-2">
              {[10, 15, 20, 25, 30].map((p) => (
                <button key={p} onClick={() => setF({ ...f, profitPct: p })} className={cx('rounded-lg border px-3 py-2 text-sm font-bold', f.profitPct === p ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-stone-300 text-stone-600')}>{p}%</button>
              ))}
              <Num className="!w-24" value={f.profitPct} onChange={(n) => setF({ ...f, profitPct: n })} />
            </div>
            <dl className="mt-4 space-y-1.5 rounded-lg bg-stone-100 p-3 text-sm">
              {[
                [t('cos_fabric'), live.fabric], [t('cos_acc'), live.acc], [t('cos_labour'), f.labour],
                [t('cos_overhead'), f.overhead], [t('cos_other'), f.other],
              ].map(([l, v]) => <div key={l as string} className="flex justify-between"><dt className="text-stone-600">{l}</dt><dd>{money(v as number)}</dd></div>)}
              <div className="flex justify-between border-t border-stone-300 pt-1.5 font-bold"><dt>{t('total_cost')}</dt><dd>{money(live.total)}</dd></div>
              <div className="flex justify-between text-emerald-700"><dt>{t('cos_profit_pc')} ({f.profitPct}%)</dt><dd>{money(live.profit)}</dd></div>
              <div className="flex justify-between text-base font-extrabold text-ink-900"><dt>{t('cos_sell')}</dt><dd>{money(live.sell)}</dd></div>
            </dl>
          </>
        )}
      </Modal>
    </>
  );
}
