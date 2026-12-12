import { useState } from 'react';
import { ArrowDownToLine, ArrowUpFromLine, History, Pencil, Plus, SlidersHorizontal } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { useCan, useUser } from '../hooks';
import { stock, stockLevel } from '../lib/calc';
import { money, q, sum, today } from '../lib/util';
import { Badge, Btn, ErrorMsg, Field, Grid, Input, Modal, Num, PageHeader, Select, Stat, StatGrid, Table, type Col } from '../components/ui';

type Kind = 'fabric' | 'accessory';
interface Item {
  id: string; code: string; name: string; unit: string; costPerUnit: number; reorderLevel: number;
  color?: string; widthIn?: number; supplier?: string; category?: string;
}
type TxnType = 'in' | 'out' | 'adjust';
const UNITS = { fabric: ['yd', 'm'], accessory: ['pcs', 'm', 'yd', 'cones', 'rolls', 'box'] };
const TXN_LABEL: Record<string, K> = { in: 'inv_in', out: 'inv_out_t', return: 'inv_return', adjust: 'inv_adjust_t' };

export default function Inventory({ kind }: { kind: Kind }) {
  const s = useStore();
  const t = useT();
  const user = useUser();
  const edit = useCan(kind === 'fabric' ? 'fabric' : 'accessories');
  const coll = kind === 'fabric' ? 'fabrics' : 'accessories';
  const items = (kind === 'fabric' ? s.fabrics : s.accessories) as Item[];

  const [search, setSearch] = useState('');
  const [flt, setFlt] = useState<'all' | 'low' | 'out'>('all');
  const [itemM, setItemM] = useState<Partial<Item> | null>(null);
  const [txnM, setTxnM] = useState<{ item: Item; type: TxnType } | null>(null);
  const [tx, setTx] = useState({ date: today(), qty: 0, rolls: 0, source: '', ref: '', styleId: '', note: '', supplierId: '', unitPrice: 0, perRoll: false, rollQtys: [] as number[] });
  const [hist, setHist] = useState<Item | null>(null);
  const [err, setErr] = useState('');

  const all = items.map((it) => {
    const st = stock(s.txns, kind, it.id);
    return { it, st, lvl: stockLevel(st.qty, it.reorderLevel) };
  });
  const rows = all.filter(
    (r) =>
      (flt === 'all' || r.lvl === flt) &&
      `${r.it.code} ${r.it.name} ${r.it.color || ''} ${r.it.category || ''}`.toLowerCase().includes(search.toLowerCase()),
  );

  const openTxn = (item: Item, type: TxnType) => {
    setErr('');
    setTx({ ...{ date: today(), qty: 0, rolls: 0, source: '', ref: '', styleId: '', note: '', supplierId: '', unitPrice: 0, perRoll: false, rollQtys: [] as number[] }, unitPrice: type === 'in' ? item.costPerUnit : 0, supplierId: (type === 'in' && s.suppliers.find((x) => x.name === item.supplier)?.id) || '' });
    setTxnM({ item, type });
  };
  const avail = txnM ? stock(s.txns, kind, txnM.item.id).qty : 0;
  const saveTxn = () => {
    if (!txnM) return;
    if (!tx.qty) return setErr(t('required_err'));
    if (txnM.type === 'out' && tx.qty > avail) return setErr(t('inv_exceeds'));
    s.add('txns', {
      kind, itemId: txnM.item.id, type: txnM.type, qty: tx.qty, rolls: tx.rolls || undefined, date: tx.date,
      source: tx.source || undefined, ref: tx.ref || undefined, styleId: tx.styleId || undefined, note: tx.note || undefined, by: user.name,
      ...(txnM.type === 'in' ? { supplierId: tx.supplierId || undefined, unitPrice: tx.unitPrice || undefined, rollQtys: tx.perRoll ? tx.rollQtys.slice(0, tx.rolls) : undefined } : {}),
    });
    setTxnM(null);
  };
  const saveItem = () => {
    if (!itemM) return;
    if (!itemM.code || !itemM.name) return setErr(t('required_err'));
    const data = { unit: UNITS[kind][0], costPerUnit: 0, reorderLevel: 0, ...itemM };
    if (itemM.id) s.update(coll, itemM.id, data);
    else s.add(coll, data);
    setItemM(null);
  };

  const cols: Col<(typeof rows)[number]>[] = [
    {
      h: t('name'),
      r: (r) => (
        <div>
          <p className="font-bold text-ink-900">{r.it.name}</p>
          <p className="text-sm text-stone-600">
            {r.it.code} · {kind === 'fabric' ? `${r.it.color} · ${r.it.widthIn}"` : r.it.category}
          </p>
        </div>
      ),
    },
    {
      h: t('in_stock'), right: true,
      r: (r) => (
        <div>
          <p className="font-bold text-ink-900">{q(r.st.qty)} {r.it.unit}</p>
        </div>
      ),
    },
    ...(kind === 'fabric' ? [{ h: t('inv_rolls_in_store'), right: true, r: (r: (typeof rows)[number]) => <b className="text-ink-900">{q(r.st.rolls)}</b> }] : []),
    { h: t('inv_total_in'), right: true, r: (r) => q(r.st.inQ) },
    { h: t('inv_total_issued'), right: true, r: (r) => q(r.st.outQ - r.st.retQ) },
    { h: t('status'), r: (r) => <Badge tone={r.lvl === 'ok' ? 'green' : r.lvl === 'low' ? 'amber' : 'red'}>{t(('inv_' + r.lvl) as K)}</Badge> },
    { h: t('value'), right: true, r: (r) => money(Math.max(0, r.st.qty) * r.it.costPerUnit) },
    {
      h: '',
      r: (r) => (
        <div className="flex flex-wrap gap-2">
          {edit && (
            <>
              <Btn small variant="soft" onClick={() => openTxn(r.it, 'in')}><ArrowDownToLine size={15} />{t('inv_receive')}</Btn>
              <Btn small variant="ghost" onClick={() => openTxn(r.it, 'out')}><ArrowUpFromLine size={15} />{t('inv_issue')}</Btn>
              <Btn small variant="ghost" onClick={() => openTxn(r.it, 'adjust')} ><SlidersHorizontal size={15} />{t('inv_adjust')}</Btn>
              <Btn small variant="ghost" onClick={() => { setErr(''); setItemM(r.it); }} ><Pencil size={15} />{t('edit')}</Btn>
            </>
          )}
          <Btn small variant="ghost" onClick={() => setHist(r.it)}><History size={15} />{t('history')}</Btn>
        </div>
      ),
    },
  ];

  // History ledger with a running balance
  let run = 0;
  const ledger = hist
    ? s.txns
        .filter((x) => x.kind === kind && x.itemId === hist.id)
        .sort((a, b) => a.date.localeCompare(b.date))
        .map((x) => {
          run += x.type === 'out' ? -x.qty : x.qty;
          return { x, bal: run };
        })
        .reverse()
    : [];

  return (
    <>
      <PageHeader help={kind === 'fabric' ? 'fabric' : 'accessories'}
        title={t(kind === 'fabric' ? 'm_fabric' : 'm_accessories')}
        sub={t(kind === 'fabric' ? 'inv_sub_fabric' : 'inv_sub_acc')}
        actions={edit ? <Btn onClick={() => { setErr(''); setItemM({ unit: UNITS[kind][0] }); }}><Plus size={19} />{t(kind === 'fabric' ? 'inv_add_fabric' : 'inv_add_acc')}</Btn> : <Badge>{t('view_only')}</Badge>}
      />
      <StatGrid>
        {kind === 'fabric'
          ? <Stat label={t('inv_rolls_in_store')} value={q(sum(all, (r) => r.st.rolls))} hint={`${all.length} ${t('inv_items')}`} tone="blue" />
          : <Stat label={t('inv_items')} value={all.length} />}
        <Stat label={t('inv_low')} value={all.filter((r) => r.lvl === 'low').length} tone="amber" />
        <Stat label={t('inv_out')} value={all.filter((r) => r.lvl === 'out').length} tone="red" />
        <Stat label={t('inv_value')} value={money(sum(all, (r) => Math.max(0, r.st.qty) * r.it.costPerUnit))} />
      </StatGrid>
      <div className="mb-3 flex flex-col gap-2 sm:flex-row">
        <Input placeholder={t('search')} value={search} onChange={(e) => setSearch(e.target.value)} className="sm:max-w-xs" />
        <Select value={flt} onChange={(e) => setFlt(e.target.value as typeof flt)} className="sm:max-w-[12rem]">
          <option value="all">{t('all')}</option>
          <option value="low">{t('inv_low')}</option>
          <option value="out">{t('inv_out')}</option>
        </Select>
      </div>
      <Table cols={cols} rows={rows} empty={t('no_data')} />

      {/* Add / edit item */}
      <Modal
        open={!!itemM} onClose={() => setItemM(null)}
        title={itemM?.id ? t('edit') : t(kind === 'fabric' ? 'inv_add_fabric' : 'inv_add_acc')}
        footer={<><Btn variant="ghost" onClick={() => setItemM(null)}>{t('cancel')}</Btn><Btn onClick={saveItem}>{t('save')}</Btn></>}
      >
        {itemM && (
          <Grid>
            <Field label={t('code')}><Input value={itemM.code || ''} onChange={(e) => setItemM({ ...itemM, code: e.target.value })} /></Field>
            <Field label={t('name')}><Input value={itemM.name || ''} onChange={(e) => setItemM({ ...itemM, name: e.target.value })} /></Field>
            {kind === 'fabric' ? (
              <>
                <Field label={t('color')}><Input value={itemM.color || ''} onChange={(e) => setItemM({ ...itemM, color: e.target.value })} /></Field>
                <Field label={t('inv_width')}><Num value={itemM.widthIn || 0} onChange={(n) => setItemM({ ...itemM, widthIn: n })} /></Field>
                <Field label={t('supplier')} className="sm:col-span-2"><Input list="sup-names" value={itemM.supplier || ''} onChange={(e) => setItemM({ ...itemM, supplier: e.target.value })} /><datalist id="sup-names">{s.suppliers.filter((x) => x.active && x.type !== 'outwork').map((x) => <option key={x.id} value={x.name} />)}</datalist></Field>
              </>
            ) : (
              <Field label={t('category')} className="sm:col-span-2"><Input value={itemM.category || ''} onChange={(e) => setItemM({ ...itemM, category: e.target.value })} /></Field>
            )}
            <Field label={t('unit')}>
              <Select value={itemM.unit} onChange={(e) => setItemM({ ...itemM, unit: e.target.value })}>
                {UNITS[kind].map((u) => <option key={u}>{u}</option>)}
              </Select>
            </Field>
            <Field label={t('inv_cost_per')}><Num value={itemM.costPerUnit || 0} onChange={(n) => setItemM({ ...itemM, costPerUnit: n })} /></Field>
            <Field label={t('inv_reorder')}><Num value={itemM.reorderLevel || 0} onChange={(n) => setItemM({ ...itemM, reorderLevel: n })} /></Field>
          </Grid>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>

      {/* Receive / issue / adjust */}
      <Modal
        open={!!txnM} onClose={() => setTxnM(null)}
        title={txnM ? `${t(txnM.type === 'in' ? 'inv_receive' : txnM.type === 'out' ? 'inv_issue' : 'inv_adjust')} · ${txnM.item.name}` : ''}
        footer={<><Btn variant="ghost" onClick={() => setTxnM(null)}>{t('cancel')}</Btn><Btn onClick={saveTxn}>{t('save')}</Btn></>}
      >
        {txnM && (
          <>
            <div className="mb-3 flex items-center justify-between rounded-lg bg-stone-100 px-3 py-2 text-sm">
              <span className="text-stone-600">{t('in_stock')}</span>
              <span className="font-bold text-ink-900">{q(avail)} {txnM.item.unit}</span>
            </div>
            <Grid>
              <Field label={t('date')}><Input type="date" value={tx.date} onChange={(e) => setTx({ ...tx, date: e.target.value })} /></Field>
              {kind === 'fabric' && txnM.type !== 'adjust' && (
                <Field label={t('rolls')}><Num value={tx.rolls} step={1} onChange={(n) => setTx({ ...tx, rolls: Math.min(200, Math.round(n)) })} /></Field>
              )}
              <Field label={`${t('qty')} (${txnM.item.unit})`} hint={txnM.type === 'adjust' ? t('inv_adj_hint') : undefined}>
                <Input type="number" step="any" disabled={tx.perRoll} value={tx.qty || ''} onChange={(e) => setTx({ ...tx, qty: parseFloat(e.target.value) || 0 })} />
              </Field>
              {kind === 'fabric' && txnM.type === 'in' && tx.rolls > 0 && tx.rolls <= 60 && (
                <div className="sm:col-span-2">
                  <label className="flex min-h-[2.75rem] cursor-pointer items-center gap-3 rounded-xl bg-stone-100 px-3.5 text-base font-bold text-ink-900">
                    <input type="checkbox" className="h-5 w-5" checked={tx.perRoll} onChange={(e) => setTx({ ...tx, perRoll: e.target.checked, rollQtys: e.target.checked ? Array.from({ length: tx.rolls }, (_, i) => tx.rollQtys[i] || 0) : tx.rollQtys })} />
                    {t('inv_roll_each')}
                  </label>
                  {tx.perRoll && (
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4" data-rolls>
                      {Array.from({ length: tx.rolls }, (_, i) => (
                        <Field key={i} label={t('inv_roll_n', { n: i + 1 })}>
                          <Num value={tx.rollQtys[i] || 0} onChange={(n) => { const rq = Array.from({ length: tx.rolls }, (_, j) => (j === i ? n : tx.rollQtys[j] || 0)); setTx({ ...tx, rollQtys: rq, qty: +sum(rq, (x) => x).toFixed(2) }); }} />
                        </Field>
                      ))}
                    </div>
                  )}
                </div>
              )}
              {txnM.type === 'in' && (
                <>
                  <Field label={t('supplier')}>
                    <Select value={tx.supplierId} onChange={(e) => setTx({ ...tx, supplierId: e.target.value })}>
                      <option value="">{t('select')}</option>
                      {s.suppliers.filter((x) => x.active && (x.type === kind || x.type === 'other')).map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                    </Select>
                  </Field>
                  <Field label={t('inv_unit_price')} hint={tx.qty && tx.unitPrice ? `${t('inv_amount')}: ${money(tx.qty * tx.unitPrice)}` : undefined}>
                    <Num value={tx.unitPrice} onChange={(n) => setTx({ ...tx, unitPrice: n })} />
                  </Field>
                  <Field label={t('inv_source')}><Input value={tx.source} placeholder="Colombo" onChange={(e) => setTx({ ...tx, source: e.target.value })} /></Field>
                  <Field label={t('inv_invoice')}><Input value={tx.ref} onChange={(e) => setTx({ ...tx, ref: e.target.value })} /></Field>
                </>
              )}
              {txnM.type === 'out' && (
                <Field label={t('inv_issue_to_style')}>
                  <Select value={tx.styleId} onChange={(e) => setTx({ ...tx, styleId: e.target.value })}>
                    <option value="">—</option>
                    {s.styles.map((st) => <option key={st.id} value={st.id}>{st.styleNo} · {st.name}</option>)}
                  </Select>
                </Field>
              )}
              <Field label={t('note')} className="sm:col-span-2"><Input value={tx.note} onChange={(e) => setTx({ ...tx, note: e.target.value })} /></Field>
            </Grid>
            {txnM.type === 'out' && tx.qty > 0 && (
              <p className="mt-3 text-sm text-stone-600">{t('inv_after')}: <b className={avail - tx.qty < 0 ? 'text-red-600' : 'text-ink-900'}>{q(avail - tx.qty)} {txnM.item.unit}</b></p>
            )}
            {kind === 'fabric' && txnM.type === 'out' && <p className="mt-2 text-xs text-stone-500">{t('inv_cut_hint')}</p>}
          </>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>

      {/* History */}
      <Modal open={!!hist} onClose={() => setHist(null)} wide title={hist ? `${t('inv_ledger')} · ${hist.name}` : ''}>
        <Table
          rows={ledger} empty={t('no_data')}
          cols={[
            { h: t('date'), r: (r) => r.x.date },
            { h: t('type'), r: (r) => <Badge tone={r.x.type === 'in' ? 'green' : r.x.type === 'out' ? 'amber' : 'blue'}>{t(TXN_LABEL[r.x.type])}</Badge> },
            { h: t('qty'), right: true, r: (r) => `${r.x.type === 'out' ? '−' : '+'}${q(r.x.qty)}` },
            ...(kind === 'fabric' ? [{ h: t('rolls'), right: true, r: (r: (typeof ledger)[number]) => (r.x.rolls ? q(r.x.rolls) : '') }] : []),
            { h: t('balance'), right: true, r: (r) => <b>{q(r.bal)}</b> },
            { h: t('style'), r: (r) => s.styles.find((st) => st.id === r.x.styleId)?.styleNo || '' },
            { h: t('supplier'), r: (r) => s.suppliers.find((x) => x.id === r.x.supplierId)?.name || '' },
            { h: t('inv_amount'), right: true, r: (r) => (r.x.unitPrice ? money(r.x.qty * r.x.unitPrice) : '') },
            { h: t('details'), cls: '!whitespace-normal', r: (r) => [r.x.ref, r.x.source, r.x.note, r.x.rollQtys?.length ? `${t('inv_roll_list')}: ${r.x.rollQtys.map((n) => q(n)).join(', ')}` : ''].filter(Boolean).join(' · ') },
            { h: t('by'), r: (r) => { const u = s.users.find((x) => x.name === r.x.by); return <div><p>{r.x.by}</p>{u && <p className="text-sm text-stone-600">{t(('role_' + u.role) as K)}</p>}</div>; } },
            { h: '', r: (r) => (edit && !r.x.auto ? <Btn small variant="danger" onClick={() => confirm(t('confirm_delete')) && s.remove('txns', r.x.id)}>{t('delete')}</Btn> : null) },
          ]}
        />
      </Modal>
    </>
  );
}
