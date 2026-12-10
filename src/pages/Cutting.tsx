import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../store';
import { useT } from '../i18n';
import { useCan, useUser } from '../hooks';
import { cutWastage, stock } from '../lib/calc';
import { q, sum, today, uid } from '../lib/util';
import type { CutOrder } from '../types';
import StageBoard from '../components/StageBoard';
import { Badge, Btn, ErrorMsg, Field, Grid, Input, Modal, Num, PageHeader, Select, Stat, StatGrid, Table, Tabs } from '../components/ui';

export default function Cutting() {
  const s = useStore();
  const t = useT();
  const user = useUser();
  const edit = useCan('cutting');
  const [tab, setTab] = useState<'orders' | 'send'>('orders');
  const [f, setF] = useState<CutOrder | null>(null);
  const [isNew, setIsNew] = useState(true);
  const [err, setErr] = useState('');

  const style = (id: string) => s.styles.find((x) => x.id === id);
  const fab = (id: string) => s.fabrics.find((x) => x.id === id);

  const openNew = () => {
    const n = Math.max(0, ...s.cuts.map((c) => parseInt(c.no.replace(/\D/g, '')) || 0)) + 1;
    setErr(''); setIsNew(true);
    setF({ id: uid(), no: 'CUT-' + String(n).padStart(4, '0'), date: today(), styleId: '', fabricId: '', rollsIssued: 0, fabricIssued: 0, markerLength: 0, piecesPerMarker: 0, plies: 0, cutQty: 0, fabricUsed: 0, returned: 0, colors: [], note: '', by: user.name });
  };
  // Marker length × plies = fabric used; pieces per marker × plies = cut quantity.
  const patch = (p: Partial<CutOrder>) =>
    setF((cur) => {
      if (!cur) return cur;
      const n = { ...cur, ...p };
      if ('markerLength' in p || 'plies' in p || 'piecesPerMarker' in p) {
        n.cutQty = n.piecesPerMarker * n.plies;
        n.fabricUsed = +(n.markerLength * n.plies).toFixed(2);
      }
      return n;
    });
  const pickStyle = (id: string) => {
    const st = style(id);
    patch({ styleId: id, fabricId: st?.fabricId || '', colors: (st?.colors || []).map((c) => ({ color: c, qty: 0 })) });
  };

  // Fabric available = store stock, plus what this same order already took when editing it
  const old = f ? s.cuts.find((c) => c.id === f.id) : undefined;
  const avail = f?.fabricId ? stock(s.txns, 'fabric', f.fabricId).qty + (old && old.fabricId === f.fabricId ? old.fabricIssued - old.returned : 0) : 0;
  const waste = f ? cutWastage(f) : 0;
  const colorSum = f ? sum(f.colors, (c) => c.qty) : 0;
  const unit = f ? fab(f.fabricId)?.unit || '' : '';

  const save = () => {
    if (!f) return;
    if (!f.styleId || !f.fabricId || !f.fabricIssued || !f.cutQty) return setErr(t('required_err'));
    if (f.fabricIssued - f.returned > avail) return setErr(t('inv_exceeds'));
    if (waste < 0) return setErr(t('cut_over_err'));
    s.saveCut(f);
    setF(null);
  };

  const totIssued = sum(s.cuts, (c) => c.fabricIssued - c.returned);
  const totWaste = sum(s.cuts, cutWastage);

  return (
    <>
      <PageHeader
        title={t('m_cutting')} sub={t('sub_cutting')}
        actions={edit ? <Btn onClick={openNew}><Plus size={16} />{t('cut_new')}</Btn> : <Badge>{t('view_only')}</Badge>}
      />
      <Tabs tabs={[{ id: 'orders', label: t('cut_orders') }, { id: 'send', label: t('cut_send') }]} value={tab} onChange={setTab} />

      {tab === 'send' ? (
        <StageBoard stage="cutting" />
      ) : (
        <>
          <StatGrid>
            <Stat label={t('cut_orders')} value={s.cuts.length} />
            <Stat label={t('cut_total_cut')} value={`${q(sum(s.cuts, (c) => c.cutQty))} ${t('pcs')}`} tone="green" />
            <Stat label={t('cut_fab_used')} value={q(sum(s.cuts, (c) => c.fabricUsed))} />
            <Stat label={t('cut_wastage')} value={q(totWaste)} hint={totIssued ? `${((totWaste / totIssued) * 100).toFixed(1)}%` : undefined} tone="red" />
          </StatGrid>
          <Table
            rows={[...s.cuts].sort((a, b) => b.no.localeCompare(a.no))} empty={t('no_data')}
            cols={[
              { h: t('cut_no'), r: (c) => <span className="font-mono text-xs font-bold text-ink-900">{c.no}</span> },
              { h: t('date'), r: (c) => c.date },
              { h: t('style'), r: (c) => <span className="font-semibold text-ink-900">{style(c.styleId)?.styleNo} · {style(c.styleId)?.name}</span> },
              { h: t('fabric'), r: (c) => `${fab(c.fabricId)?.name || ''} · ${fab(c.fabricId)?.color || ''}` },
              { h: t('issued'), right: true, r: (c) => <div><p>{q(c.fabricIssued)} {fab(c.fabricId)?.unit}</p><p className="text-xs text-stone-500">{q(c.rollsIssued)} {t('rolls')}</p></div> },
              { h: t('cut_marker'), right: true, r: (c) => <div><p>{q(c.markerLength)} {fab(c.fabricId)?.unit} × {c.piecesPerMarker} {t('pcs')}</p><p className="text-xs text-stone-500">{c.plies} {t('cut_plies')}</p></div> },
              { h: t('cut_qty'), right: true, r: (c) => <b className="text-ink-900">{q(c.cutQty)}</b> },
              { h: t('cut_fab_used'), right: true, r: (c) => q(c.fabricUsed) },
              { h: t('cut_returned'), right: true, r: (c) => q(c.returned) },
              {
                h: t('cut_wastage'), right: true,
                r: (c) => { const w = cutWastage(c); const base = c.fabricIssued - c.returned; return <Badge tone={base && w / base > 0.03 ? 'red' : 'gray'}>{q(w)} ({base ? ((w / base) * 100).toFixed(1) : 0}%)</Badge>; },
              },
              {
                h: t('cut_actual_cons'), right: true,
                r: (c) => { const a = c.cutQty ? c.fabricUsed / c.cutQty : 0; const std = style(c.styleId)?.consumption || 0; return <div><p className={a > std ? 'font-semibold text-red-600' : 'font-semibold text-emerald-700'}>{a.toFixed(2)}</p><p className="text-xs text-stone-500">{t('cut_std_cons')} {std}</p></div>; },
              },
              {
                h: '', r: (c) => edit ? (
                  <div className="flex gap-1.5">
                    <Btn small variant="ghost" onClick={() => { setErr(''); setIsNew(false); setF(c); }} aria-label={t('edit')}><Pencil size={13} /></Btn>
                    <Btn small variant="danger" onClick={() => confirm(t('confirm_delete')) && s.removeCut(c.id)} aria-label={t('delete')}><Trash2 size={13} /></Btn>
                  </div>
                ) : null,
              },
            ]}
          />
        </>
      )}

      <Modal
        open={!!f} onClose={() => setF(null)} wide title={f ? `${isNew ? t('cut_new') : t('edit')} · ${f.no}` : ''}
        footer={<><Btn variant="ghost" onClick={() => setF(null)}>{t('cancel')}</Btn><Btn onClick={save}>{t('save')}</Btn></>}
      >
        {f && (
          <>
            <Grid>
              <Field label={t('style')}>
                <Select value={f.styleId} onChange={(e) => pickStyle(e.target.value)}>
                  <option value="">{t('select')}</option>
                  {s.styles.map((st) => <option key={st.id} value={st.id}>{st.styleNo} · {st.name}</option>)}
                </Select>
              </Field>
              <Field label={t('date')}><Input type="date" value={f.date} onChange={(e) => patch({ date: e.target.value })} /></Field>
              <Field label={t('fabric')} hint={f.fabricId ? `${t('cut_available')}: ${q(avail)} ${unit}` : undefined}>
                <Select value={f.fabricId} onChange={(e) => patch({ fabricId: e.target.value })}>
                  <option value="">{t('select')}</option>
                  {s.fabrics.map((x) => <option key={x.id} value={x.id}>{x.name} · {x.color}</option>)}
                </Select>
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label={t('cut_rolls_issued')}><Num value={f.rollsIssued} onChange={(n) => patch({ rollsIssued: n })} /></Field>
                <Field label={`${t('cut_fab_issued')} (${unit})`}><Num value={f.fabricIssued} onChange={(n) => patch({ fabricIssued: n })} /></Field>
              </div>
            </Grid>

            <p className="mb-2 mt-4 text-xs font-bold text-ink-900">{t('cut_marker')}</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Field label={`${t('cut_marker_len')} (${unit})`}><Num value={f.markerLength} onChange={(n) => patch({ markerLength: n })} /></Field>
              <Field label={t('cut_pcs_marker')}><Num value={f.piecesPerMarker} onChange={(n) => patch({ piecesPerMarker: n })} /></Field>
              <Field label={t('cut_plies')}><Num value={f.plies} onChange={(n) => patch({ plies: n })} /></Field>
            </div>
            <p className="mt-1 text-xs text-stone-500">{t('cut_auto_hint')}</p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Field label={t('cut_qty')}><Num value={f.cutQty} onChange={(n) => patch({ cutQty: n })} /></Field>
              <Field label={`${t('cut_fab_used')} (${unit})`}><Num value={f.fabricUsed} onChange={(n) => patch({ fabricUsed: n })} /></Field>
              <Field label={`${t('cut_returned')} (${unit})`}><Num value={f.returned} onChange={(n) => patch({ returned: n })} /></Field>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2 rounded-lg bg-stone-100 sm:grid-cols-2 p-3 text-sm">
              <p>{t('cut_wastage')}: <b className={waste < 0 ? 'text-red-600' : 'text-ink-900'}>{q(waste)} {unit}</b></p>
              <p>{t('cut_actual_cons')}: <b className="text-ink-900">{f.cutQty ? (f.fabricUsed / f.cutQty).toFixed(2) : '0'} {unit}</b> <span className="text-xs text-stone-500">({t('cut_std_cons')} {style(f.styleId)?.consumption || 0})</span></p>
            </div>

            {f.colors.length > 0 && (
              <>
                <p className="mb-2 mt-4 text-xs font-bold text-ink-900">{t('cut_color_break')}</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {f.colors.map((c, i) => (
                    <Field key={c.color} label={c.color}>
                      <Num value={c.qty} onChange={(n) => patch({ colors: f.colors.map((x, j) => (j === i ? { ...x, qty: n } : x)) })} />
                    </Field>
                  ))}
                </div>
                {colorSum > 0 && colorSum !== f.cutQty && <p className="mt-2 text-xs font-medium text-amber-700">{t('cut_color_mismatch')} ({q(colorSum)} / {q(f.cutQty)})</p>}
              </>
            )}
            <Field label={t('note')} className="mt-3"><Input value={f.note} onChange={(e) => patch({ note: e.target.value })} /></Field>
          </>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>
    </>
  );
}
