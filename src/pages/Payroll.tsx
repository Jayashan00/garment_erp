import { useState } from 'react';
import { Download, FileText, Plus, Printer } from 'lucide-react';
import { useStore } from '../store';
import { useT } from '../i18n';
import { useCan, useNow, useUser } from '../hooks';
import { payroll } from '../lib/calc';
import { downloadCsv, money, sum, today } from '../lib/util';
import type { Employee } from '../types';
import { Badge, Btn, ErrorMsg, Field, Grid, Input, Modal, Num, PageHeader, Select, Stat, StatGrid, Table, Tabs } from '../components/ui';

export default function Payroll() {
  const s = useStore();
  const t = useT();
  const edit = useCan('payroll');
  const user = useUser();
  const now = useNow();
  const [month, setMonth] = useState(today().slice(0, 7));
  const [tab, setTab] = useState<'payroll' | 'advances'>('payroll');
  const [slip, setSlip] = useState<Employee | null>(null);
  const [adv, setAdv] = useState<{ empId: string; date: string; amount: number; note: string } | null>(null);
  const [err, setErr] = useState('');

  const nowMin = now.getHours() * 60 + now.getMinutes();
  const rows = s.employees.filter((e) => e.active).map((e) => ({ e, p: payroll(e, month, s, s.settings, nowMin) }));
  const sp = slip ? payroll(slip, month, s, s.settings, nowMin) : null;
  const emp = (id: string) => s.employees.find((e) => e.id === id);

  const csv = () =>
    downloadCsv(`payroll-${month}`, [
      [t('emp_no'), t('name'), t('pay_days_worked'), t('pay_ot_hours'), t('pay_basic'), t('pay_ot'), t('pay_leave'), t('pay_gross'), t('pay_epf_emp'), t('pay_advances'), t('pay_net'), t('pay_epf_co'), t('pay_etf')],
      ...rows.map(({ e, p }) => [e.empNo, e.name, p.days.toFixed(2), p.otH, p.basic.toFixed(2), p.otPay.toFixed(2), p.leavePay.toFixed(2), p.gross.toFixed(2), p.epf.toFixed(2), p.adv.toFixed(2), p.net.toFixed(2), p.epfCo.toFixed(2), p.etf.toFixed(2)]),
    ]);

  const line = (l: string, v: number, bold?: boolean) => (
    <div className={`flex justify-between py-1 ${bold ? 'font-bold' : ''}`}><span>{l}</span><span>{money(v)}</span></div>
  );

  return (
    <>
      <PageHeader help="payroll"
        title={t('m_payroll')} sub={month === today().slice(0, 7) ? t('pay_live_note') : undefined}
        actions={
          <>
            <Btn variant="ghost" onClick={csv}><Download size={19} />{t('export_csv')}</Btn>
            {edit && <Btn onClick={() => { setErr(''); setAdv({ empId: '', date: today(), amount: 0, note: '' }); }}><Plus size={19} />{t('pay_add_advance')}</Btn>}
          </>
        }
      />
      <StatGrid>
        <Stat label={t('pay_gross')} value={money(sum(rows, (r) => r.p.gross))} />
        <Stat label={t('pay_ot')} value={money(sum(rows, (r) => r.p.otPay))} hint={`${sum(rows, (r) => r.p.otH).toFixed(1)} ${t('hours')}`} tone="amber" />
        <Stat label={t('pay_total_net')} value={money(sum(rows, (r) => r.p.net))} tone="green" />
        <Stat label={`${t('pay_epf_co')} + ${t('pay_etf')}`} value={money(sum(rows, (r) => r.p.epfCo + r.p.etf))} />
      </StatGrid>
      <Input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="mb-3 sm:max-w-[12rem]" />
      <Tabs tabs={[{ id: 'payroll', label: t('pay_tab_payroll') }, { id: 'advances', label: t('pay_advances') }]} value={tab} onChange={setTab} />

      {tab === 'payroll' ? (
        <Table
          rows={rows} empty={t('no_data')}
          cols={[
            { h: t('name'), r: ({ e }) => <div><p className="font-semibold text-ink-900">{e.name}</p><p className="text-xs text-stone-500">{e.empNo} · {t(e.payType === 'daily' ? 'emp_daily' : 'emp_monthly')} {money(e.rate)}</p></div> },
            { h: t('pay_days_worked'), right: true, r: ({ p }) => p.days.toFixed(1) },
            { h: t('pay_ot_hours'), right: true, r: ({ p }) => p.otH.toFixed(1) },
            { h: t('pay_basic'), right: true, r: ({ p }) => money(p.basic + p.leavePay) },
            { h: t('pay_ot'), right: true, r: ({ p }) => money(p.otPay) },
            { h: t('pay_gross'), right: true, r: ({ p }) => <b>{money(p.gross)}</b> },
            { h: t('pay_epf_emp'), right: true, r: ({ p }) => money(p.epf) },
            { h: t('pay_advances'), right: true, r: ({ p }) => money(p.adv) },
            { h: t('pay_net'), right: true, r: ({ p }) => <b className="text-emerald-700">{money(p.net)}</b> },
            { h: '', r: ({ e }) => <Btn small variant="soft" onClick={() => setSlip(e)}><FileText size={15} />{t('pay_slip')}</Btn> },
          ]}
        />
      ) : (
        <Table
          rows={s.advances.filter((a) => a.date.startsWith(month))} empty={t('no_data')}
          cols={[
            { h: t('date'), r: (a) => a.date },
            { h: t('name'), r: (a) => <span className="font-semibold text-ink-900">{emp(a.empId)?.name}</span> },
            { h: t('amount'), right: true, r: (a) => <b>{money(a.amount)}</b> },
            { h: t('note'), r: (a) => a.note },
            { h: t('by'), r: (a) => a.by || '' },
            { h: '', r: (a) => (edit ? <Btn small variant="danger" onClick={() => confirm(t('confirm_delete')) && s.remove('advances', a.id)}>{t('delete')}</Btn> : null) },
          ]}
        />
      )}

      <Modal open={!!slip} onClose={() => setSlip(null)} title={t('pay_slip')} footer={<Btn onClick={() => window.print()}><Printer size={15} />{t('print')}</Btn>}>
        {slip && sp && (
          <div className="print-area text-sm">
            <div className="border-b border-stone-300 pb-3 text-center">
              <p className="text-lg font-extrabold text-ink-900">{s.settings.company}</p>
              <p className="text-stone-500">{t('pay_slip')} · {month}</p>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 py-3">
              <p><span className="text-stone-500">{t('name')}:</span> <b>{slip.name}</b></p>
              <p><span className="text-stone-500">{t('emp_no')}:</span> <b>{slip.empNo}</b></p>
              <p><span className="text-stone-500">{t('emp_designation')}:</span> {slip.designation}</p>
              <p><span className="text-stone-500">{t('department')}:</span> {slip.department}</p>
              <p><span className="text-stone-500">{t('pay_days_worked')}:</span> {sp.days.toFixed(1)}</p>
              <p><span className="text-stone-500">{t('pay_ot_hours')}:</span> {sp.otH.toFixed(1)}</p>
            </div>
            <p className="border-t border-stone-300 pt-2 text-xs font-bold text-stone-500">{t('pay_earnings')}</p>
            {line(t('pay_basic'), sp.basic)}
            {sp.leavePay > 0 && line(`${t('pay_leave')} (${sp.leaveDays})`, sp.leavePay)}
            {line(t('pay_ot'), sp.otPay)}
            {line(t('pay_gross'), sp.gross, true)}
            <p className="mt-2 border-t border-stone-300 pt-2 text-xs font-bold text-stone-500">{t('pay_deductions')}</p>
            {line(`${t('pay_epf_emp')} (${s.settings.epfEmp}%)`, sp.epf)}
            {line(t('pay_advances'), sp.adv)}
            <div className="mt-2 flex justify-between rounded-lg bg-ink-900 px-3 py-2 text-base font-extrabold text-white"><span>{t('pay_net')}</span><span>{money(sp.net)}</span></div>
            <p className="mt-3 border-t border-stone-300 pt-2 text-xs font-bold text-stone-500">{t('pay_employer')}</p>
            {line(`${t('pay_epf_co')} (${s.settings.epfCo}%)`, sp.epfCo)}
            {line(`${t('pay_etf')} (${s.settings.etf}%)`, sp.etf)}
          </div>
        )}
      </Modal>

      <Modal
        open={!!adv} onClose={() => setAdv(null)} title={t('pay_add_advance')}
        footer={<><Btn variant="ghost" onClick={() => setAdv(null)}>{t('cancel')}</Btn><Btn onClick={() => { if (!adv?.empId || !adv.amount) return setErr(t('required_err')); s.add('advances', { ...adv, by: user.name }); setAdv(null); setTab('advances'); }}>{t('save')}</Btn></>}
      >
        {adv && (
          <Grid>
            <Field label={t('name')} className="sm:col-span-2">
              <Select value={adv.empId} onChange={(e) => setAdv({ ...adv, empId: e.target.value })}>
                <option value="">{t('select')}</option>
                {s.employees.filter((e) => e.active).map((e) => <option key={e.id} value={e.id}>{e.empNo} · {e.name}</option>)}
              </Select>
            </Field>
            <Field label={`${t('amount')} (Rs.)`}><Num value={adv.amount} onChange={(n) => setAdv({ ...adv, amount: n })} /></Field>
            <Field label={t('date')}><Input type="date" value={adv.date} onChange={(e) => setAdv({ ...adv, date: e.target.value })} /></Field>
            <Field label={t('note')} className="sm:col-span-2"><Input value={adv.note} onChange={(e) => setAdv({ ...adv, note: e.target.value })} /></Field>
          </Grid>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>
      {!edit && <div className="mt-3"><Badge>{t('view_only')}</Badge></div>}
    </>
  );
}
