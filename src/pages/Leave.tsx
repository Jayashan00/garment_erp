import { useState } from 'react';
import { Check, Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { useCan, useUser } from '../hooks';
import { today } from '../lib/util';
import type { Holiday, Leave } from '../types';
import { Badge, Btn, ErrorMsg, Field, Grid, Input, Modal, PageHeader, Select, Table, Tabs } from '../components/ui';

const LTYPES: Leave['type'][] = ['annual', 'casual', 'sick', 'nopay'];
const HTYPES: Holiday['type'][] = ['public', 'poya', 'mercantile', 'company'];

export default function LeavePage() {
  const s = useStore();
  const t = useT();
  const edit = useCan('leave');
  const user = useUser();
  const [tab, setTab] = useState<'leave' | 'holidays'>('leave');
  const [lf, setLf] = useState<Omit<Leave, 'id' | 'status'> | null>(null);
  const [hf, setHf] = useState<Omit<Holiday, 'id'> | null>(null);
  const [err, setErr] = useState('');
  const emp = (id: string) => s.employees.find((e) => e.id === id);

  return (
    <>
      <PageHeader help="leave"
        title={t('m_leave')}
        actions={
          edit ? (
            <>
              <Btn variant="ghost" onClick={() => { setErr(''); setHf({ date: today(), name: '', type: 'public' }); }}><Plus size={19} />{t('lv_add_holiday')}</Btn>
              <Btn onClick={() => { setErr(''); setLf({ empId: '', from: today(), to: today(), type: 'casual', reason: '' }); }}><Plus size={19} />{t('lv_request')}</Btn>
            </>
          ) : <Badge>{t('view_only')}</Badge>
        }
      />
      <Tabs tabs={[{ id: 'leave', label: t('lv_requests') }, { id: 'holidays', label: t('lv_holidays') }]} value={tab} onChange={setTab} />

      {tab === 'leave' ? (
        <Table
          rows={[...s.leaves].sort((a, b) => b.from.localeCompare(a.from))} empty={t('no_data')}
          cols={[
            { h: t('name'), r: (l) => <span className="font-semibold text-ink-900">{emp(l.empId)?.name}</span> },
            { h: t('from'), r: (l) => l.from },
            { h: t('to'), r: (l) => l.to },
            { h: t('type'), r: (l) => t(('lv_' + l.type) as K) },
            { h: t('reason'), r: (l) => l.reason },
            { h: t('status'), r: (l) => <Badge tone={l.status === 'approved' ? 'green' : l.status === 'rejected' ? 'red' : 'amber'}>{t(('lv_' + l.status) as K)}</Badge> },
            { h: t('by'), r: (l) => l.decidedBy || '' },
            {
              h: '', r: (l) => edit && l.status === 'pending' ? (
                <div className="flex gap-1.5">
                  <Btn small variant="soft" onClick={() => s.update('leaves', l.id, { status: 'approved', decidedBy: user.name })}><Check size={15} />{t('lv_approve')}</Btn>
                  <Btn small variant="danger" onClick={() => s.update('leaves', l.id, { status: 'rejected', decidedBy: user.name })}><X size={15} />{t('lv_reject')}</Btn>
                </div>
              ) : null,
            },
          ]}
        />
      ) : (
        <Table
          rows={[...s.holidays].sort((a, b) => a.date.localeCompare(b.date))} empty={t('no_data')}
          cols={[
            { h: t('date'), r: (h) => <b className="text-ink-900">{h.date}</b> },
            { h: t('name'), r: (h) => h.name },
            { h: t('type'), r: (h) => <Badge tone={h.type === 'poya' ? 'amber' : 'blue'}>{t(('lv_' + h.type) as K)}</Badge> },
            { h: '', r: (h) => (edit ? <Btn small variant="danger" onClick={() => confirm(t('confirm_delete')) && s.remove('holidays', h.id)} ><Trash2 size={15} />{t('delete')}</Btn> : null) },
          ]}
        />
      )}

      <Modal
        open={!!lf} onClose={() => setLf(null)} title={t('lv_request')}
        footer={<><Btn variant="ghost" onClick={() => setLf(null)}>{t('cancel')}</Btn><Btn onClick={() => { if (!lf?.empId || lf.to < lf.from) return setErr(t('required_err')); s.add('leaves', { ...lf, status: 'pending' }); setLf(null); }}>{t('save')}</Btn></>}
      >
        {lf && (
          <Grid>
            <Field label={t('name')} className="sm:col-span-2">
              <Select value={lf.empId} onChange={(e) => setLf({ ...lf, empId: e.target.value })}>
                <option value="">{t('select')}</option>
                {s.employees.filter((e) => e.active).map((e) => <option key={e.id} value={e.id}>{e.empNo} · {e.name}</option>)}
              </Select>
            </Field>
            <Field label={t('from')}><Input type="date" value={lf.from} onChange={(e) => setLf({ ...lf, from: e.target.value })} /></Field>
            <Field label={t('to')}><Input type="date" value={lf.to} onChange={(e) => setLf({ ...lf, to: e.target.value })} /></Field>
            <Field label={t('type')}>
              <Select value={lf.type} onChange={(e) => setLf({ ...lf, type: e.target.value as Leave['type'] })}>
                {LTYPES.map((x) => <option key={x} value={x}>{t(('lv_' + x) as K)}</option>)}
              </Select>
            </Field>
            <Field label={t('reason')}><Input value={lf.reason} onChange={(e) => setLf({ ...lf, reason: e.target.value })} /></Field>
          </Grid>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>

      <Modal
        open={!!hf} onClose={() => setHf(null)} title={t('lv_add_holiday')}
        footer={<><Btn variant="ghost" onClick={() => setHf(null)}>{t('cancel')}</Btn><Btn onClick={() => { if (!hf?.name) return setErr(t('required_err')); s.add('holidays', hf); setHf(null); setTab('holidays'); }}>{t('save')}</Btn></>}
      >
        {hf && (
          <Grid>
            <Field label={t('date')}><Input type="date" value={hf.date} onChange={(e) => setHf({ ...hf, date: e.target.value })} /></Field>
            <Field label={t('type')}>
              <Select value={hf.type} onChange={(e) => setHf({ ...hf, type: e.target.value as Holiday['type'] })}>
                {HTYPES.map((x) => <option key={x} value={x}>{t(('lv_' + x) as K)}</option>)}
              </Select>
            </Field>
            <Field label={t('name')} className="sm:col-span-2"><Input value={hf.name} onChange={(e) => setHf({ ...hf, name: e.target.value })} /></Field>
          </Grid>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>
    </>
  );
}
