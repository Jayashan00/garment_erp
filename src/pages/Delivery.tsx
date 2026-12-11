import { useState } from 'react';
import { Check, Pencil, Plus, Printer, Truck } from 'lucide-react';
import { useStore } from '../store';
import { useT } from '../i18n';
import { useCan, useUser } from '../hooks';
import { stageStats } from '../lib/calc';
import { q, sum, today } from '../lib/util';
import type { Customer, Delivery as Del } from '../types';
import { Badge, Btn, ErrorMsg, Field, Grid, Input, Modal, Num, PageHeader, Select, Stat, StatGrid, Table, Tabs } from '../components/ui';

export default function Delivery() {
  const s = useStore();
  const t = useT();
  const user = useUser();
  const edit = useCan('delivery');
  const [tab, setTab] = useState<'notes' | 'styles' | 'customers'>('notes');
  const [f, setF] = useState<Omit<Del, 'id' | 'no' | 'status'> | null>(null);
  const [cust, setCust] = useState<Partial<Customer> | null>(null);
  const [note, setNote] = useState<Del | null>(null);
  const [err, setErr] = useState('');

  const style = (id: string) => s.styles.find((x) => x.id === id);
  const customer = (id: string) => s.customers.find((x) => x.id === id);
  const balOf = (id: string) => stageStats(s, 'store', id).bal;
  const stockRows = s.styles.map((st) => ({ st, ...stageStats(s, 'store', st.id) })).filter((r) => r.inQ > 0);

  const save = () => {
    if (!f) return;
    if (!f.styleId || !f.customerId || !f.qty) return setErr(t('required_err'));
    if (f.qty > balOf(f.styleId)) return setErr(t('sb_exceeds'));
    const n = Math.max(0, ...s.deliveries.map((d) => parseInt(d.no.replace(/\D/g, '')) || 0)) + 1;
    s.add('deliveries', { ...f, no: 'DN-' + String(n).padStart(4, '0'), status: 'dispatched', by: user.name });
    setF(null);
  };
  const saveCust = () => {
    if (!cust?.name) return setErr(t('required_err'));
    const data = { location: '', phone: '', ...cust };
    if (cust.id) s.update('customers', cust.id, data);
    else s.add('customers', data);
    setCust(null);
  };

  return (
    <>
      <PageHeader help="delivery"
        title={t('m_delivery')} sub={t('sub_delivery')}
        actions={
          edit ? (
            <>
              <Btn variant="ghost" onClick={() => { setErr(''); setCust({}); }}><Plus size={19} />{t('del_add_customer')}</Btn>
              <Btn onClick={() => { setErr(''); setF({ date: today(), styleId: '', customerId: '', qty: 0, vehicle: '', driver: '' }); }}><Truck size={19} />{t('del_new')}</Btn>
            </>
          ) : <Badge>{t('view_only')}</Badge>
        }
      />
      <StatGrid>
        <Stat label={t('del_in_store')} value={`${q(stageStats(s, 'store').bal)} ${t('pcs')}`} tone="green" />
        <Stat label={t('del_total_delivered')} value={`${q(sum(s.deliveries, (d) => d.qty))} ${t('pcs')}`} />
        <Stat label={t('del_dispatched')} value={s.deliveries.filter((d) => d.status === 'dispatched').length} tone="amber" />
        <Stat label={t('del_customers')} value={s.customers.length} />
      </StatGrid>
      <Tabs
        tabs={[{ id: 'notes', label: t('del_notes') }, { id: 'styles', label: t('del_by_style') }, { id: 'customers', label: t('del_customers') }]}
        value={tab} onChange={setTab}
      />

      {tab === 'notes' && (
        <Table
          rows={[...s.deliveries].sort((a, b) => b.no.localeCompare(a.no))} empty={t('no_data')}
          cols={[
            { h: t('style'), r: (d) => <div><p className="font-bold text-ink-900">{style(d.styleId)?.styleNo} · {style(d.styleId)?.name}</p><p className="text-sm text-stone-600">{d.no} · {d.date}</p></div> },
            { h: t('del_deliver_to'), r: (d) => <div><p className="font-medium">{customer(d.customerId)?.name}</p><p className="text-xs text-stone-500">{customer(d.customerId)?.location}</p></div> },
            { h: t('qty'), right: true, r: (d) => <b>{q(d.qty)}</b> },
            { h: t('del_vehicle'), r: (d) => <div><p>{d.vehicle}</p><p className="text-xs text-stone-500">{d.driver}</p></div> },
            { h: t('by'), r: (d) => d.by || '' },
            { h: t('status'), r: (d) => <Badge tone={d.status === 'delivered' ? 'green' : 'amber'}>{t(d.status === 'delivered' ? 'del_delivered' : 'del_dispatched')}</Badge> },
            {
              h: '', r: (d) => (
                <div className="flex gap-1.5">
                  {edit && d.status === 'dispatched' && <Btn small variant="soft" onClick={() => s.update('deliveries', d.id, { status: 'delivered' })}><Check size={15} />{t('del_mark')}</Btn>}
                  <Btn small variant="ghost" onClick={() => setNote(d)}><Printer size={15} />{t('print')}</Btn>
                  {edit && d.status === 'dispatched' && <Btn small variant="danger" onClick={() => confirm(t('confirm_delete')) && s.remove('deliveries', d.id)}>{t('delete')}</Btn>}
                </div>
              ),
            },
          ]}
        />
      )}

      {tab === 'styles' && (
        <Table
          rows={stockRows} empty={t('no_data')}
          cols={[
            { h: t('style'), r: (r) => <span className="font-semibold text-ink-900">{r.st.styleNo} · {r.st.name}</span> },
            { h: t('received'), right: true, r: (r) => q(r.inQ) },
            { h: t('del_delivered'), right: true, r: (r) => q(r.outQ) },
            { h: t('del_store_bal'), right: true, r: (r) => <b className="text-ink-900">{q(r.bal)}</b> },
            {
              h: t('del_deliver_to'),
              r: (r) => {
                const by: Record<string, number> = {};
                s.deliveries.filter((d) => d.styleId === r.st.id).forEach((d) => (by[d.customerId] = (by[d.customerId] || 0) + d.qty));
                return Object.entries(by).map(([id, n]) => `${customer(id)?.name} (${q(n)})`).join(', ');
              },
            },
          ]}
        />
      )}

      {tab === 'customers' && (
        <Table
          rows={s.customers} empty={t('no_data')}
          cols={[
            { h: t('name'), r: (c) => <span className="font-semibold text-ink-900">{c.name}</span> },
            { h: t('location'), r: (c) => c.location },
            { h: t('phone'), r: (c) => c.phone },
            { h: t('del_total_delivered'), right: true, r: (c) => q(sum(s.deliveries.filter((d) => d.customerId === c.id), (d) => d.qty)) },
            { h: '', r: (c) => (edit ? <Btn small variant="ghost" onClick={() => { setErr(''); setCust(c); }}><Pencil size={15} />{t('edit')}</Btn> : null) },
          ]}
        />
      )}

      <Modal
        open={!!f} onClose={() => setF(null)} title={t('del_new')}
        footer={<><Btn variant="ghost" onClick={() => setF(null)}>{t('cancel')}</Btn><Btn onClick={save}>{t('save')}</Btn></>}
      >
        {f && (
          <Grid>
            <Field label={t('style')} className="sm:col-span-2">
              <Select value={f.styleId} onChange={(e) => setF({ ...f, styleId: e.target.value })}>
                <option value="">{t('select')}</option>
                {stockRows.filter((r) => r.bal > 0).map((r) => <option key={r.st.id} value={r.st.id}>{r.st.styleNo} · {r.st.name} ({q(r.bal)})</option>)}
              </Select>
            </Field>
            <Field label={t('del_deliver_to')} className="sm:col-span-2">
              <Select value={f.customerId} onChange={(e) => setF({ ...f, customerId: e.target.value })}>
                <option value="">{t('select')}</option>
                {s.customers.map((c) => <option key={c.id} value={c.id}>{c.name} – {c.location}</option>)}
              </Select>
            </Field>
            <Field label={t('qty')} hint={f.styleId ? `${t('del_store_bal')}: ${q(balOf(f.styleId))} → ${q(balOf(f.styleId) - f.qty)}` : undefined}>
              <Num value={f.qty} onChange={(n) => setF({ ...f, qty: n })} />
            </Field>
            <Field label={t('date')}><Input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field>
            <Field label={t('del_vehicle')}><Input value={f.vehicle} onChange={(e) => setF({ ...f, vehicle: e.target.value })} /></Field>
            <Field label={t('del_driver')}><Input value={f.driver} onChange={(e) => setF({ ...f, driver: e.target.value })} /></Field>
          </Grid>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>

      <Modal
        open={!!cust} onClose={() => setCust(null)} title={cust?.id ? t('edit') : t('del_add_customer')}
        footer={<><Btn variant="ghost" onClick={() => setCust(null)}>{t('cancel')}</Btn><Btn onClick={saveCust}>{t('save')}</Btn></>}
      >
        {cust && (
          <Grid>
            <Field label={t('name')} className="sm:col-span-2"><Input value={cust.name || ''} onChange={(e) => setCust({ ...cust, name: e.target.value })} /></Field>
            <Field label={t('location')}><Input value={cust.location || ''} onChange={(e) => setCust({ ...cust, location: e.target.value })} /></Field>
            <Field label={t('phone')}><Input value={cust.phone || ''} onChange={(e) => setCust({ ...cust, phone: e.target.value })} /></Field>
          </Grid>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>

      <Modal
        open={!!note} onClose={() => setNote(null)} title={t('del_note_title')}
        footer={<Btn onClick={() => window.print()}><Printer size={15} />{t('print')}</Btn>}
      >
        {note && (
          <div className="print-area text-sm">
            <div className="flex items-start justify-between border-b border-stone-300 pb-3">
              <div>
                <p className="text-lg font-extrabold text-ink-900">{s.settings.company}</p>
                <p className="text-stone-500">{t('del_note_title')}</p>
              </div>
              <div className="text-right">
                <p className="font-mono font-bold">{note.no}</p>
                <p className="text-stone-500">{note.date}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 py-3">
              <div>
                <p className="text-xs text-stone-500">{t('del_deliver_to')}</p>
                <p className="font-bold">{customer(note.customerId)?.name}</p>
                <p>{customer(note.customerId)?.location}</p>
                <p>{customer(note.customerId)?.phone}</p>
              </div>
              <div>
                <p className="text-xs text-stone-500">{t('del_vehicle')} / {t('del_driver')}</p>
                <p>{note.vehicle}</p>
                <p>{note.driver}</p>
              </div>
            </div>
            <table className="w-full border-y border-stone-300">
              <thead><tr className="text-left text-xs text-stone-500"><th className="py-2">{t('style_no')}</th><th>{t('name')}</th><th className="text-right">{t('qty')}</th></tr></thead>
              <tbody><tr className="border-t border-stone-200"><td className="py-2 font-bold">{style(note.styleId)?.styleNo}</td><td>{style(note.styleId)?.name}</td><td className="text-right font-bold">{q(note.qty)} {t('pcs')}</td></tr></tbody>
            </table>
            <div className="mt-12 grid grid-cols-2 gap-6 text-center text-xs text-stone-500">
              <p className="border-t border-stone-400 pt-1">{t('del_issued_by')} ({note.by || user.name})</p>
              <p className="border-t border-stone-400 pt-1">{t('del_received_by')}</p>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
