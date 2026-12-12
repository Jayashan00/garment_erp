import { useState } from 'react';
import { Download } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { STAGES, cutWastage, jobStats, shortage, stageStats, stock, stockLevel } from '../lib/calc';
import { downloadCsv, q, sum } from '../lib/util';
import { Badge, Btn, PageHeader, Table, Tabs } from '../components/ui';

export default function Reports() {
  const s = useStore();
  const t = useT();
  const [tab, setTab] = useState<'tracker' | 'fabric' | 'stock'>('tracker');

  const tracker = s.styles.map((st) => {
    const b = STAGES.map((x) => stageStats(s, x, st.id));
    const js = s.outJobs.filter((j) => j.styleId === st.id).map((j) => jobStats(s, j));
    return { st, cut: b[0].inQ, bal: b.map((x) => x.bal), delivered: b[4].outQ, rej: sum(b, (x) => x.rej) + sum(js, (x) => x.damaged), short: shortage(s, st.id), outside: sum(js, (x) => x.bal) };
  });
  const fabric = s.styles
    .map((st) => {
      const cuts = s.cuts.filter((c) => c.styleId === st.id);
      const f = s.fabrics.find((x) => x.id === st.fabricId);
      const issued = sum(cuts, (c) => c.fabricIssued), used = sum(cuts, (c) => c.fabricUsed), ret = sum(cuts, (c) => c.returned);
      const cutQty = sum(cuts, (c) => c.cutQty), waste = sum(cuts, cutWastage);
      return { st, f, issued, used, ret, cutQty, waste, pct: issued - ret ? (waste / (issued - ret)) * 100 : 0, cons: cutQty ? used / cutQty : 0 };
    })
    .filter((r) => r.issued > 0);
  const stockRows = [
    ...s.fabrics.map((f) => ({ kind: t('fabric'), code: f.code, name: `${f.name} · ${f.color}`, unit: f.unit, reorder: f.reorderLevel, st: stock(s.txns, 'fabric', f.id) })),
    ...s.accessories.map((a) => ({ kind: t('m_accessories'), code: a.code, name: a.name, unit: a.unit, reorder: a.reorderLevel, st: stock(s.txns, 'accessory', a.id) })),
  ];

  const csv = () => {
    if (tab === 'tracker')
      downloadCsv('style-tracker', [
        [t('style_no'), t('name'), t('cut_total_cut'), ...STAGES.map((x) => t(('st_' + x) as K)), t('st_delivered'), t('rejects'), t('sb_shortage'), t('ow_outside')],
        ...tracker.map((r) => [r.st.styleNo, r.st.name, r.cut, ...r.bal, r.delivered, r.rej, r.short, r.outside]),
      ]);
    else if (tab === 'fabric')
      downloadCsv('fabric-consumption', [
        [t('style_no'), t('fabric'), t('unit'), t('issued'), t('cut_fab_used'), t('cut_returned'), t('cut_wastage'), t('rep_wastage_pct'), t('cut_qty'), t('cut_std_cons'), t('cut_actual_cons')],
        ...fabric.map((r) => [r.st.styleNo, r.f?.name || '', r.f?.unit || '', r.issued, r.used, r.ret, r.waste, r.pct.toFixed(1), r.cutQty, r.st.consumption, r.cons.toFixed(2)]),
      ]);
    else
      downloadCsv('stock', [
        [t('type'), t('code'), t('name'), t('unit'), t('inv_total_in'), t('inv_total_issued'), t('in_stock'), t('inv_reorder')],
        ...stockRows.map((r) => [r.kind, r.code, r.name, r.unit, r.st.inQ, r.st.outQ - r.st.retQ, r.st.qty, r.reorder]),
      ]);
  };

  return (
    <>
      <PageHeader help="reports" title={t('m_reports')} actions={<Btn variant="ghost" onClick={csv}><Download size={19} />{t('export_csv')}</Btn>} />
      <Tabs
        tabs={[{ id: 'tracker', label: t('rep_tracker') }, { id: 'fabric', label: t('rep_fabric') }, { id: 'stock', label: t('rep_stock') }]}
        value={tab} onChange={setTab}
      />
      {tab === 'tracker' && (
        <Table
          rows={tracker} empty={t('no_data')}
          cols={[
            { h: t('style'), r: (r) => <span className="font-semibold text-ink-900">{r.st.styleNo} · {r.st.name}</span> },
            { h: t('cut_total_cut'), right: true, r: (r) => <b>{q(r.cut)}</b> },
            ...STAGES.map((x, i) => ({ h: t(('st_' + x) as K), right: true, r: (r: (typeof tracker)[number]) => q(r.bal[i]) })),
            { h: t('st_delivered'), right: true, r: (r) => <b className="text-emerald-700">{q(r.delivered)}</b> },
            { h: t('rejects'), right: true, r: (r) => q(r.rej) },
            { h: t('sb_shortage'), right: true, r: (r) => (r.short ? <Badge tone="red">{q(r.short)}</Badge> : '0') },
            { h: t('ow_outside'), right: true, r: (r) => (r.outside ? <Badge tone="amber">{q(r.outside)}</Badge> : '0') },
          ]}
        />
      )}
      {tab === 'fabric' && (
        <Table
          rows={fabric} empty={t('no_data')}
          cols={[
            { h: t('style'), r: (r) => <span className="font-semibold text-ink-900">{r.st.styleNo} · {r.st.name}</span> },
            { h: t('fabric'), r: (r) => `${r.f?.name} (${r.f?.unit})` },
            { h: t('issued'), right: true, r: (r) => q(r.issued) },
            { h: t('cut_fab_used'), right: true, r: (r) => q(r.used) },
            { h: t('cut_returned'), right: true, r: (r) => q(r.ret) },
            { h: t('cut_wastage'), right: true, r: (r) => <Badge tone={r.pct > 3 ? 'red' : 'gray'}>{q(r.waste)} ({r.pct.toFixed(1)}%)</Badge> },
            { h: t('cut_qty'), right: true, r: (r) => q(r.cutQty) },
            { h: t('cut_std_cons'), right: true, r: (r) => r.st.consumption },
            { h: t('cut_actual_cons'), right: true, r: (r) => <b className={r.cons > r.st.consumption ? 'text-red-600' : 'text-emerald-700'}>{r.cons.toFixed(2)}</b> },
          ]}
        />
      )}
      {tab === 'stock' && (
        <Table
          rows={stockRows} empty={t('no_data')}
          cols={[
            { h: t('name'), r: (r) => <div><p className="font-bold text-ink-900">{r.name}</p><p className="text-sm text-stone-600">{r.code} · {r.kind}</p></div> },
            { h: t('inv_total_in'), right: true, r: (r) => q(r.st.inQ) },
            { h: t('inv_total_issued'), right: true, r: (r) => q(r.st.outQ - r.st.retQ) },
            { h: t('in_stock'), right: true, r: (r) => <b>{q(r.st.qty)} {r.unit}</b> },
            { h: t('status'), r: (r) => { const l = stockLevel(r.st.qty, r.reorder); return <Badge tone={l === 'ok' ? 'green' : l === 'low' ? 'amber' : 'red'}>{t(('inv_' + l) as K)}</Badge>; } },
          ]}
        />
      )}
    </>
  );
}
