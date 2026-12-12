import { useState } from 'react';
import { ArrowDownToLine, History, Plus, Printer, Trash2 } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { useCan, useUser } from '../hooks';
import { jobStats, stageStats } from '../lib/calc';
import { money, q, sum, today } from '../lib/util';
import type { OutJob, Stage } from '../types';
import { Badge, Btn, ErrorMsg, Field, Grid, Input, Modal, Num, PageHeader, Select, Stat, StatGrid, Table, Tabs } from '../components/ui';

const FROM: Stage[] = ['cutting', 'line', 'finishing'];
const TO: Stage[] = ['line', 'finishing', 'packing'];

/**
 * Work given to outside suppliers (sewing, embroidery, washing and so on).
 * For every order: style number, colour, quantity we gave, quantity completed and returned,
 * damaged pieces, remarks, and the balance still with the supplier.
 * A supplier who signs in sees only their own orders and cannot change anything.
 */
export default function OutWork() {
  const s = useStore();
  const t = useT();
  const user = useUser();
  const isSupplier = user.role === 'supplier';
  const edit = useCan('outwork');
  const [tab, setTab] = useState<'orders' | 'materials'>('orders');
  const [f, setF] = useState<Omit<OutJob, 'id' | 'no' | 'by'> | null>(null);
  const [rec, setRec] = useState<{ job: OutJob; date: string; good: number; damaged: number; remark: string } | null>(null);
  const [hist, setHist] = useState<OutJob | null>(null);
  const [slip, setSlip] = useState<OutJob | null>(null);
  const [err, setErr] = useState('');

  const style = (id: string) => s.styles.find((x) => x.id === id);
  const sup = (id: string) => s.suppliers.find((x) => x.id === id);
  const jobs = s.outJobs.filter((j) => !isSupplier || j.supplierId === user.supplierId);
  const rows = [...jobs].sort((a, b) => b.no.localeCompare(a.no)).map((j) => {
    const st = jobStats(s, j);
    const status = st.bal <= 0 ? 'done' : j.dueDate && j.dueDate < today() ? 'overdue' : 'open';
    return { j, ...st, status };
  });
  const balAt = (stage: Stage, styleId: string) => stageStats(s, stage, styleId).bal;
  const materials = s.txns.filter((x) => x.type === 'in' && x.supplierId && x.supplierId === user.supplierId);

  const save = () => {
    if (!f) return;
    if (!f.supplierId || !f.styleId || !f.qty) return setErr(t('required_err'));
    if (f.qty > balAt(f.fromStage, f.styleId)) return setErr(t('sb_exceeds'));
    const n = Math.max(0, ...s.outJobs.map((j) => parseInt(j.no.replace(/\D/g, '')) || 0)) + 1;
    s.add('outJobs', { ...f, no: 'OW-' + String(n).padStart(4, '0'), by: user.name });
    setF(null);
  };
  const saveRec = () => {
    if (!rec) return;
    if (!rec.good && !rec.damaged) return setErr(t('required_err'));
    if (rec.good + rec.damaged > jobStats(s, rec.job).bal) return setErr(t('ow_exceeds'));
    s.add('outReturns', { jobId: rec.job.id, date: rec.date, good: rec.good, damaged: rec.damaged, remark: rec.remark, by: user.name });
    setRec(null);
  };
  const fStyle = f ? style(f.styleId) : undefined;
  const stylesAt = f ? s.styles.filter((st) => balAt(f.fromStage, st.id) > 0) : [];

  return (
    <>
      <PageHeader
        help="outwork" title={isSupplier ? sup(user.supplierId || '')?.name || t('m_outwork') : t('m_outwork')} sub={t('ow_sub')}
        actions={edit ? <Btn onClick={() => { setErr(''); setF({ date: today(), supplierId: '', styleId: '', color: '', work: '', fromStage: 'cutting', toStage: 'finishing', qty: 0, rate: 0, dueDate: '', remark: '' }); }}><Plus size={19} />{t('ow_new')}</Btn> : <Badge>{t('view_only')}</Badge>}
      />
      <StatGrid>
        <Stat label={t('ow_given')} value={`${q(sum(rows, (r) => r.j.qty))} ${t('pcs')}`} />
        <Stat label={t('ow_completed')} value={`${q(sum(rows, (r) => r.good))} ${t('pcs')}`} tone="green" />
        <Stat label={t('ow_damaged')} value={`${q(sum(rows, (r) => r.damaged))} ${t('pcs')}`} tone="red" />
        <Stat label={t('ow_with')} value={`${q(sum(rows, (r) => r.bal))} ${t('pcs')}`} hint={`${rows.filter((r) => r.status === 'overdue').length} ${t('ow_overdue')}`} tone="amber" />
      </StatGrid>
      {isSupplier && <Tabs tabs={[{ id: 'orders', label: t('ow_orders') }, { id: 'materials', label: t('sup_supplied') }]} value={tab} onChange={setTab} />}

      {tab === 'materials' ? (
        <Table
          rows={[...materials].sort((a, b) => b.date.localeCompare(a.date))} empty={t('no_data')}
          cols={[
            { h: t('name'), r: (x) => <span className="font-bold text-ink-900">{(x.kind === 'fabric' ? s.fabrics : s.accessories).find((i) => i.id === x.itemId)?.name}</span> },
            { h: t('date'), r: (x) => x.date },
            { h: t('qty'), right: true, r: (x) => q(x.qty) },
            { h: t('rolls'), right: true, r: (x) => (x.rolls ? q(x.rolls) : '') },
            { h: t('inv_invoice'), r: (x) => x.ref || '' },
          ]}
        />
      ) : (
        <Table
          rows={rows} empty={t('no_data')}
          cols={[
            { h: t('style'), r: (r) => <div><p className="font-extrabold text-ink-900">{t('style_no')} {style(r.j.styleId)?.styleNo} · {style(r.j.styleId)?.name}</p><p className="text-sm text-stone-600">{r.j.no} · {r.j.date}{isSupplier ? '' : ` · ${sup(r.j.supplierId)?.name}`}</p></div> },
            { h: t('color'), r: (r) => r.j.color },
            { h: t('ow_work'), r: (r) => r.j.work },
            { h: t('ow_given'), r: (r) => `${q(r.j.qty)} ${t('pcs')}` },
            { h: t('ow_completed'), r: (r) => <span className="text-emerald-700">{q(r.good)} {t('pcs')}</span> },
            { h: t('ow_damaged'), r: (r) => (r.damaged ? <span className="text-red-700">{q(r.damaged)} {t('pcs')}</span> : '0') },
            { h: t('ow_with'), r: (r) => <b>{q(r.bal)} {t('pcs')}</b> },
            { h: t('ow_due'), r: (r) => r.j.dueDate },
            { h: t('status'), r: (r) => <Badge tone={r.status === 'done' ? 'green' : r.status === 'overdue' ? 'red' : 'amber'}>{t(('ow_' + r.status) as K)}</Badge> },
            { h: t('ow_payable'), r: (r) => (r.j.rate ? money(r.good * r.j.rate) : '') },
            { h: t('remark'), r: (r) => r.j.remark },
            { h: t('by'), r: (r) => (isSupplier ? '' : r.j.by) },
            {
              h: '', r: (r) => (
                <div className="flex flex-wrap gap-2">
                  {edit && r.bal > 0 && <Btn small onClick={() => { setErr(''); setRec({ job: r.j, date: today(), good: 0, damaged: 0, remark: '' }); }}><ArrowDownToLine size={15} />{t('ow_receive')}</Btn>}
                  <Btn small variant="ghost" onClick={() => setHist(r.j)}><History size={15} />{t('ow_returns')}</Btn>
                  {!isSupplier && <Btn small variant="ghost" onClick={() => setSlip(r.j)}><Printer size={15} />{t('print')}</Btn>}
                  {edit && r.good + r.damaged === 0 && <Btn small variant="danger" onClick={() => confirm(t('confirm_delete')) && s.remove('outJobs', r.j.id)}><Trash2 size={15} />{t('delete')}</Btn>}
                </div>
              ),
            },
          ]}
        />
      )}

      {/* Give work out */}
      <Modal
        open={!!f} onClose={() => setF(null)} wide title={t('ow_new')}
        footer={<><Btn variant="ghost" onClick={() => setF(null)}>{t('cancel')}</Btn><Btn onClick={save}>{t('save')}</Btn></>}
      >
        {f && (
          <Grid>
            <Field label={t('supplier')}>
              <Select value={f.supplierId} onChange={(e) => setF({ ...f, supplierId: e.target.value })}>
                <option value="">{t('select')}</option>
                {s.suppliers.filter((x) => x.active && x.type === 'outwork').map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
              </Select>
            </Field>
            <Field label={t('ow_work')}><Input value={f.work} placeholder="Sewing" onChange={(e) => setF({ ...f, work: e.target.value })} /></Field>
            <Field label={t('ow_from')}>
              <Select value={f.fromStage} onChange={(e) => setF({ ...f, fromStage: e.target.value as Stage, styleId: '', qty: 0 })}>
                {FROM.map((x) => <option key={x} value={x}>{t(('st_' + x) as K)}</option>)}
              </Select>
            </Field>
            <Field label={t('ow_to')}>
              <Select value={f.toStage} onChange={(e) => setF({ ...f, toStage: e.target.value as Stage })}>
                {TO.map((x) => <option key={x} value={x}>{t(('st_' + x) as K)}</option>)}
              </Select>
            </Field>
            <Field label={t('style_no')}>
              <Select value={f.styleId} onChange={(e) => { const st = style(e.target.value); setF({ ...f, styleId: e.target.value, color: st?.colors[0] || '', qty: e.target.value ? balAt(f.fromStage, e.target.value) : 0 }); }}>
                <option value="">{t('select')}</option>
                {stylesAt.map((st) => <option key={st.id} value={st.id}>{st.styleNo} · {st.name} ({q(balAt(f.fromStage, st.id))})</option>)}
              </Select>
            </Field>
            <Field label={t('color')}>
              <Select value={f.color} onChange={(e) => setF({ ...f, color: e.target.value })}>
                {(fStyle?.colors.length ? fStyle.colors : ['']).map((c) => <option key={c}>{c}</option>)}
              </Select>
            </Field>
            <Field label={t('qty')} hint={f.styleId ? `${t('balance')}: ${q(balAt(f.fromStage, f.styleId))} → ${q(balAt(f.fromStage, f.styleId) - f.qty)}` : undefined}>
              <Num value={f.qty} onChange={(n) => setF({ ...f, qty: n })} />
            </Field>
            <Field label={t('ow_rate')}><Num value={f.rate} onChange={(n) => setF({ ...f, rate: n })} /></Field>
            <Field label={t('date')}><Input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field>
            <Field label={t('ow_due')}><Input type="date" value={f.dueDate} onChange={(e) => setF({ ...f, dueDate: e.target.value })} /></Field>
            <Field label={t('remark')} className="sm:col-span-2"><Input value={f.remark} onChange={(e) => setF({ ...f, remark: e.target.value })} /></Field>
          </Grid>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>

      {/* Receive completed / damaged pieces back */}
      <Modal
        open={!!rec} onClose={() => setRec(null)} title={rec ? `${t('ow_receive')} · ${rec.job.no}` : ''}
        footer={<><Btn variant="ghost" onClick={() => setRec(null)}>{t('cancel')}</Btn><Btn onClick={saveRec}>{t('save')}</Btn></>}
      >
        {rec && (
          <>
            <div className="mb-4 rounded-xl bg-stone-100 px-4 py-3 text-base">
              <p className="font-bold text-ink-900">{style(rec.job.styleId)?.styleNo} · {style(rec.job.styleId)?.name} · {rec.job.color}</p>
              <p className="text-stone-700">{sup(rec.job.supplierId)?.name} · {t('ow_with')}: <b>{q(jobStats(s, rec.job).bal)} {t('pcs')}</b></p>
            </div>
            <Grid>
              <Field label={t('ow_completed')}><Num value={rec.good} onChange={(n) => setRec({ ...rec, good: n })} /></Field>
              <Field label={t('ow_damaged')}><Num value={rec.damaged} onChange={(n) => setRec({ ...rec, damaged: n })} /></Field>
              <Field label={t('date')}><Input type="date" value={rec.date} onChange={(e) => setRec({ ...rec, date: e.target.value })} /></Field>
              <Field label={t('remark')}><Input value={rec.remark} onChange={(e) => setRec({ ...rec, remark: e.target.value })} /></Field>
            </Grid>
            <p className="mt-3 text-sm text-stone-600">{t('ow_to')}: <b className="text-ink-900">{t(('st_' + rec.job.toStage) as K)}</b></p>
          </>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>

      {/* Receipts for one order */}
      <Modal open={!!hist} onClose={() => setHist(null)} wide title={hist ? `${t('ow_returns')} · ${hist.no}` : ''}>
        {hist && (
          <Table
            rows={s.outReturns.filter((r) => r.jobId === hist.id).sort((a, b) => b.date.localeCompare(a.date))} empty={t('no_data')}
            cols={[
              { h: t('date'), r: (r) => <b className="text-ink-900">{r.date}</b> },
              { h: t('ow_completed'), right: true, r: (r) => q(r.good) },
              { h: t('ow_damaged'), right: true, r: (r) => (r.damaged ? <Badge tone="red">{q(r.damaged)}</Badge> : '0') },
              { h: t('remark'), r: (r) => r.remark, cls: '!whitespace-normal' },
              { h: t('by'), r: (r) => (isSupplier ? '' : r.by) },
              { h: '', r: (r) => (edit ? <Btn small variant="danger" onClick={() => confirm(t('confirm_delete')) && s.remove('outReturns', r.id)}>{t('delete')}</Btn> : null) },
            ]}
          />
        )}
      </Modal>

      {/* Printable issue note for the supplier */}
      <Modal open={!!slip} onClose={() => setSlip(null)} title={`${t('m_outwork')} · ${slip?.no || ''}`} footer={<Btn onClick={() => window.print()}><Printer size={15} />{t('print')}</Btn>}>
        {slip && (
          <div className="print-area text-sm">
            <div className="flex items-start justify-between border-b border-stone-300 pb-3">
              <div><p className="text-lg font-extrabold text-ink-900">{s.settings.company}</p><p className="text-stone-500">{t('m_outwork')}</p></div>
              <div className="text-right"><p className="font-mono font-bold">{slip.no}</p><p className="text-stone-500">{slip.date}</p></div>
            </div>
            <div className="py-3">
              <p className="text-xs text-stone-500">{t('supplier')}</p>
              <p className="font-bold">{sup(slip.supplierId)?.name}</p>
              <p>{sup(slip.supplierId)?.address} · {sup(slip.supplierId)?.phone}</p>
            </div>
            <table className="w-full border-y border-stone-300">
              <thead><tr className="text-left text-xs text-stone-500"><th className="py-2">{t('style_no')}</th><th>{t('color')}</th><th>{t('ow_work')}</th><th className="text-right">{t('qty')}</th></tr></thead>
              <tbody><tr className="border-t border-stone-200"><td className="py-2 font-bold">{style(slip.styleId)?.styleNo} · {style(slip.styleId)?.name}</td><td>{slip.color}</td><td>{slip.work}</td><td className="text-right font-bold">{q(slip.qty)} {t('pcs')}</td></tr></tbody>
            </table>
            <p className="mt-2">{t('ow_due')}: <b>{slip.dueDate}</b>{slip.remark ? ` · ${t('remark')}: ${slip.remark}` : ''}</p>
            <div className="mt-12 grid grid-cols-2 gap-6 text-center text-xs text-stone-500">
              <p className="border-t border-stone-400 pt-1">{t('del_issued_by')} ({slip.by})</p>
              <p className="border-t border-stone-400 pt-1">{t('del_received_by')}</p>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
