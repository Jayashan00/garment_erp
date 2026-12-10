import { useState } from 'react';
import { Pencil, Plus } from 'lucide-react';
import { useStore } from '../store';
import { useT } from '../i18n';
import { useCan } from '../hooks';
import { money, today } from '../lib/util';
import type { Employee } from '../types';
import { Badge, Btn, ErrorMsg, Field, Grid, Input, Modal, Num, PageHeader, Select, Stat, StatGrid, Table } from '../components/ui';

export default function Employees() {
  const s = useStore();
  const t = useT();
  const edit = useCan('employees');
  const [search, setSearch] = useState('');
  const [f, setF] = useState<Partial<Employee> | null>(null);
  const [err, setErr] = useState('');

  const rows = s.employees.filter((e) => `${e.empNo} ${e.name} ${e.designation} ${e.department}`.toLowerCase().includes(search.toLowerCase()));
  const save = () => {
    if (!f) return;
    if (!f.empNo || !f.name || !f.rate) return setErr(t('required_err'));
    const data = { designation: '', department: '', payType: 'daily', phone: '', joinDate: today(), fingerId: '', active: true, ...f };
    if (f.id) s.update('employees', f.id, data);
    else s.add('employees', data);
    setF(null);
  };
  const depts = Array.from(new Set(s.employees.map((e) => e.department)));

  return (
    <>
      <PageHeader
        title={t('m_employees')}
        actions={edit ? <Btn onClick={() => { setErr(''); setF({ payType: 'daily', active: true, joinDate: today(), empNo: 'E' + String(s.employees.length + 1).padStart(3, '0') }); }}><Plus size={16} />{t('emp_add')}</Btn> : <Badge>{t('view_only')}</Badge>}
      />
      <StatGrid>
        <Stat label={t('emp_count')} value={s.employees.filter((e) => e.active).length} />
        <Stat label={t('emp_daily')} value={s.employees.filter((e) => e.active && e.payType === 'daily').length} />
        <Stat label={t('emp_monthly')} value={s.employees.filter((e) => e.active && e.payType === 'monthly').length} />
        <Stat label={t('department')} value={depts.length} />
      </StatGrid>
      <Input placeholder={t('search')} value={search} onChange={(e) => setSearch(e.target.value)} className="mb-3 sm:max-w-xs" />
      <Table
        rows={rows} empty={t('no_data')}
        cols={[
          { h: t('emp_no'), r: (e) => <span className="font-mono text-xs text-stone-500">{e.empNo}</span> },
          { h: t('name'), r: (e) => <div><p className="font-semibold text-ink-900">{e.name}</p><p className="text-xs text-stone-500">{e.designation}</p></div> },
          { h: t('department'), r: (e) => e.department },
          { h: t('emp_pay_type'), r: (e) => <Badge tone={e.payType === 'daily' ? 'blue' : 'gray'}>{t(e.payType === 'daily' ? 'emp_daily' : 'emp_monthly')}</Badge> },
          { h: t('emp_rate'), right: true, r: (e) => money(e.rate) },
          { h: t('emp_finger'), r: (e) => e.fingerId },
          { h: t('phone'), r: (e) => e.phone },
          { h: t('emp_join'), r: (e) => e.joinDate },
          { h: t('status'), r: (e) => <Badge tone={e.active ? 'green' : 'gray'}>{t(e.active ? 'active' : 'inactive')}</Badge> },
          { h: '', r: (e) => (edit ? <Btn small variant="ghost" onClick={() => { setErr(''); setF(e); }}><Pencil size={13} />{t('edit')}</Btn> : null) },
        ]}
      />

      <Modal
        open={!!f} onClose={() => setF(null)} title={f?.id ? t('edit') : t('emp_add')}
        footer={<><Btn variant="ghost" onClick={() => setF(null)}>{t('cancel')}</Btn><Btn onClick={save}>{t('save')}</Btn></>}
      >
        {f && (
          <Grid>
            <Field label={t('emp_no')}><Input value={f.empNo || ''} onChange={(e) => setF({ ...f, empNo: e.target.value })} /></Field>
            <Field label={t('name')}><Input value={f.name || ''} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
            <Field label={t('emp_designation')}><Input value={f.designation || ''} onChange={(e) => setF({ ...f, designation: e.target.value })} /></Field>
            <Field label={t('department')}><Input value={f.department || ''} list="depts" onChange={(e) => setF({ ...f, department: e.target.value })} /><datalist id="depts">{depts.map((d) => <option key={d} value={d} />)}</datalist></Field>
            <Field label={t('emp_pay_type')}>
              <Select value={f.payType} onChange={(e) => setF({ ...f, payType: e.target.value as Employee['payType'] })}>
                <option value="daily">{t('emp_daily')}</option>
                <option value="monthly">{t('emp_monthly')}</option>
              </Select>
            </Field>
            <Field label={`${t('emp_rate')} (Rs.)`}><Num value={f.rate || 0} onChange={(n) => setF({ ...f, rate: n })} /></Field>
            <Field label={t('phone')}><Input value={f.phone || ''} onChange={(e) => setF({ ...f, phone: e.target.value })} /></Field>
            <Field label={t('emp_finger')}><Input value={f.fingerId || ''} onChange={(e) => setF({ ...f, fingerId: e.target.value })} /></Field>
            <Field label={t('emp_join')}><Input type="date" value={f.joinDate || ''} onChange={(e) => setF({ ...f, joinDate: e.target.value })} /></Field>
            <Field label={t('status')}>
              <Select value={f.active ? '1' : '0'} onChange={(e) => setF({ ...f, active: e.target.value === '1' })}>
                <option value="1">{t('active')}</option>
                <option value="0">{t('inactive')}</option>
              </Select>
            </Field>
          </Grid>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>
    </>
  );
}
