import { useState } from 'react';
import { Eye, Pencil, Plus } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { useCan } from '../hooks';
import { jobStats } from '../lib/calc';
import { money, q, sum } from '../lib/util';
import type { Supplier } from '../types';
import { Badge, Btn, Card, ErrorMsg, Field, Grid, Input, Modal, PageHeader, Select, Stat, StatGrid, Table } from '../components/ui';

export const SUP_TYPES: Supplier['type'][] = ['fabric', 'accessory', 'outwork', 'other'];

/** Supplier list with contact details, what each one has supplied and any outside work they hold. */
export default function Suppliers() {
  const s = useStore();
  const t = useT();
  const edit = useCan('suppliers');
  const [search, setSearch] = useState('');
  const [f, setF] = useState<Partial<Supplier> | null>(null);
  const [detail, setDetail] = useState<Supplier | null>(null);
  const [err, setErr] = useState('');

  const info = (sp: Supplier) => {
    const tx = s.txns.filter((x) => x.supplierId === sp.id && x.type === 'in');
    const jobs = s.outJobs.filter((j) => j.supplierId === sp.id);
    const js = jobs.map((j) => ({ j, ...jobStats(s, j) }));
    return {
      tx, js,
      value: sum(tx, (x) => x.qty * (x.unitPrice || 0)),
      withThem: sum(js, (x) => x.bal),
      payable: sum(js, (x) => x.good * x.j.rate),
    };
  };
  const rows = s.suppliers
    .filter((x) => `${x.code} ${x.name} ${x.contact} ${x.phone}`.toLowerCase().includes(search.toLowerCase()))
    .map((sp) => ({ sp, ...info(sp) }));

  const save = () => {
    if (!f) return;
    if (!f.name) return setErr(t('required_err'));
    const data = { code: '', type: 'fabric', contact: '', phone: '', address: '', note: '', active: true, ...f };
    if (f.id) s.update('suppliers', f.id, data);
    else s.add('suppliers', data);
    setF(null);
  };
  const itemName = (kind: string, id: string) => (kind === 'fabric' ? s.fabrics : s.accessories).find((x) => x.id === id);
  const d = detail ? info(detail) : null;

  return (
    <>
      <PageHeader
        help="suppliers" title={t('m_suppliers')} sub={t('sup_sub')}
        actions={edit ? <Btn onClick={() => { setErr(''); setF({ type: 'fabric', active: true, code: 'SUP-' + String(s.suppliers.length + 1).padStart(3, '0') }); }}><Plus size={19} />{t('sup_add')}</Btn> : <Badge>{t('view_only')}</Badge>}
      />
      <StatGrid>
        <Stat label={t('m_suppliers')} value={s.suppliers.filter((x) => x.active).length} />
        <Stat label={t('sup_t_outwork')} value={s.suppliers.filter((x) => x.active && x.type === 'outwork').length} />
        <Stat label={t('sup_total_value')} value={money(sum(rows, (r) => r.value))} />
        <Stat label={t('ow_with')} value={`${q(sum(rows, (r) => r.withThem))} ${t('pcs')}`} tone="amber" />
      </StatGrid>
      <Input placeholder={t('search')} value={search} onChange={(e) => setSearch(e.target.value)} className="mb-3 sm:max-w-xs" />
      <Table
        rows={rows} empty={t('no_data')}
        cols={[
          { h: t('name'), r: (r) => <div><p className="font-bold text-ink-900">{r.sp.name}</p><p className="text-sm text-stone-600">{r.sp.code}{r.sp.active ? '' : ` · ${t('inactive')}`}</p></div> },
          { h: t('sup_type'), r: (r) => <Badge tone={r.sp.type === 'outwork' ? 'amber' : 'blue'}>{t(('sup_t_' + r.sp.type) as K)}</Badge> },
          { h: t('sup_contact'), r: (r) => <div><p>{r.sp.contact}</p><p className="text-sm text-stone-600">{r.sp.phone}</p></div> },
          { h: t('sup_address'), r: (r) => r.sp.address, cls: '!whitespace-normal' },
          { h: t('sup_total_value'), right: true, r: (r) => (r.value ? money(r.value) : '') },
          { h: t('ow_with'), right: true, r: (r) => (r.js.length ? <b>{q(r.withThem)} {t('pcs')}</b> : '') },
          {
            h: '', r: (r) => (
              <div className="flex flex-wrap gap-2">
                <Btn small variant="soft" onClick={() => setDetail(r.sp)}><Eye size={15} />{t('details')}</Btn>
                {edit && <Btn small variant="ghost" onClick={() => { setErr(''); setF(r.sp); }}><Pencil size={15} />{t('edit')}</Btn>}
              </div>
            ),
          },
        ]}
      />

      <Modal
        open={!!f} onClose={() => setF(null)} title={f?.id ? t('edit') : t('sup_add')}
        footer={<><Btn variant="ghost" onClick={() => setF(null)}>{t('cancel')}</Btn><Btn onClick={save}>{t('save')}</Btn></>}
      >
        {f && (
          <Grid>
            <Field label={t('code')}><Input value={f.code || ''} onChange={(e) => setF({ ...f, code: e.target.value })} /></Field>
            <Field label={t('name')}><Input value={f.name || ''} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
            <Field label={t('sup_type')}>
              <Select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value as Supplier['type'] })}>
                {SUP_TYPES.map((x) => <option key={x} value={x}>{t(('sup_t_' + x) as K)}</option>)}
              </Select>
            </Field>
            <Field label={t('status')}>
              <Select value={f.active ? '1' : '0'} onChange={(e) => setF({ ...f, active: e.target.value === '1' })}>
                <option value="1">{t('active')}</option>
                <option value="0">{t('inactive')}</option>
              </Select>
            </Field>
            <Field label={t('sup_contact')}><Input value={f.contact || ''} onChange={(e) => setF({ ...f, contact: e.target.value })} /></Field>
            <Field label={t('phone')}><Input value={f.phone || ''} onChange={(e) => setF({ ...f, phone: e.target.value })} /></Field>
            <Field label={t('sup_address')} className="sm:col-span-2"><Input value={f.address || ''} onChange={(e) => setF({ ...f, address: e.target.value })} /></Field>
            <Field label={t('remark')} className="sm:col-span-2"><Input value={f.note || ''} onChange={(e) => setF({ ...f, note: e.target.value })} /></Field>
          </Grid>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>

      <Modal open={!!detail} onClose={() => setDetail(null)} wide title={detail ? `${detail.name} · ${t(('sup_t_' + detail.type) as K)}` : ''}>
        {detail && d && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-x-4 gap-y-1 text-base sm:grid-cols-2">
              <p><span className="text-stone-600">{t('sup_contact')}:</span> <b>{detail.contact}</b></p>
              <p><span className="text-stone-600">{t('phone')}:</span> <b>{detail.phone}</b></p>
              <p className="sm:col-span-2"><span className="text-stone-600">{t('sup_address')}:</span> <b>{detail.address}</b></p>
              {detail.note && <p className="sm:col-span-2"><span className="text-stone-600">{t('remark')}:</span> {detail.note}</p>}
            </div>
            {d.tx.length > 0 && (
              <Card title={`${t('sup_supplied')} · ${money(d.value)}`}>
                <Table
                  rows={[...d.tx].sort((a, b) => b.date.localeCompare(a.date))}
                  cols={[
                    { h: t('name'), r: (x) => <span className="font-bold text-ink-900">{itemName(x.kind, x.itemId)?.name}</span> },
                    { h: t('date'), r: (x) => x.date },
                    { h: t('qty'), right: true, r: (x) => `${q(x.qty)} ${itemName(x.kind, x.itemId)?.unit || ''}` },
                    { h: t('rolls'), right: true, r: (x) => (x.rolls ? q(x.rolls) : '') },
                    { h: t('inv_amount'), right: true, r: (x) => (x.unitPrice ? money(x.qty * x.unitPrice) : '') },
                    { h: t('inv_invoice'), r: (x) => x.ref || '' },
                  ]}
                />
              </Card>
            )}
            {d.js.length > 0 && (
              <Card title={`${t('m_outwork')} · ${t('ow_payable')} ${money(d.payable)}`}>
                <Table
                  rows={d.js}
                  cols={[
                    { h: t('style'), r: (x) => { const st = s.styles.find((y) => y.id === x.j.styleId); return <div><p className="font-bold text-ink-900">{st?.styleNo} · {st?.name}</p><p className="text-sm text-stone-600">{x.j.no} · {x.j.date}</p></div>; } },
                    { h: t('color'), r: (x) => x.j.color },
                    { h: t('ow_given'), right: true, r: (x) => q(x.j.qty) },
                    { h: t('ow_completed'), right: true, r: (x) => q(x.good) },
                    { h: t('ow_damaged'), right: true, r: (x) => q(x.damaged) },
                    { h: t('ow_with'), right: true, r: (x) => <b>{q(x.bal)}</b> },
                  ]}
                />
              </Card>
            )}
            {!d.tx.length && !d.js.length && <p className="text-base text-stone-500">{t('no_data')}</p>}
          </div>
        )}
      </Modal>
    </>
  );
}
