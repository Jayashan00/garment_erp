import { useState } from 'react';
import { Fingerprint, Pencil } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { useCan, useNow } from '../hooks';
import { earnOf, workOf } from '../lib/calc';
import { money, nowHM, sum, today } from '../lib/util';
import type { Employee } from '../types';
import { Badge, Btn, Field, Grid, Input, Modal, PageHeader, Select, Stat, StatGrid, Table, cx, type Tone } from '../components/ui';

const STATUS: Record<string, { k: K; tone: Tone }> = {
  present: { k: 'att_present', tone: 'green' },
  working: { k: 'att_working', tone: 'blue' },
  missing: { k: 'att_missing_out', tone: 'red' },
  leave: { k: 'att_on_leave', tone: 'amber' },
  holiday: { k: 'att_holiday', tone: 'gray' },
  absent: { k: 'att_absent', tone: 'red' },
};
const hrs = (min: number) => (min / 60).toFixed(1);

export default function AttendancePage() {
  const s = useStore();
  const t = useT();
  const edit = useCan('attendance');
  const now = useNow();
  const [date, setDate] = useState(today());
  const [term, setTerm] = useState(false);
  const [empId, setEmpId] = useState('');
  const [phase, setPhase] = useState<'idle' | 'scanning' | 'done'>('idle');
  const [msg, setMsg] = useState('');
  const [man, setMan] = useState<{ e: Employee; id?: string; in: string; out: string } | null>(null);

  const nowMin = now.getHours() * 60 + now.getMinutes();
  const isToday = date === today();
  const hol = s.holidays.find((h) => h.date === date);

  const rows = s.employees.filter((e) => e.active).map((e) => {
    const a = s.attendance.find((x) => x.empId === e.id && x.date === date);
    const lv = s.leaves.find((l) => l.empId === e.id && l.status === 'approved' && l.from <= date && l.to >= date);
    const w = a ? workOf(a, s.settings, isToday ? nowMin : undefined) : null;
    const earn = w ? earnOf(e, w, s.settings) : null;
    const status = a ? (a.out ? 'present' : isToday ? 'working' : 'missing') : lv ? 'leave' : hol ? 'holiday' : 'absent';
    return { e, a, w, earn, status };
  });
  const presentN = rows.filter((r) => r.a).length;

  // Simulated fingerprint terminal: first scan of the day = check in, second = check out.
  const scan = () => {
    const e = s.employees.find((x) => x.id === empId);
    if (!e) return;
    setPhase('scanning');
    setTimeout(() => {
      const rec = useStore.getState().attendance.find((x) => x.empId === e.id && x.date === today());
      const time = nowHM();
      if (!rec) {
        s.add('attendance', { empId: e.id, date: today(), in: time, out: null, source: 'fingerprint' });
        setMsg(`${e.name} · ${t('att_checked_in')} ${time}`);
      } else if (!rec.out) {
        s.update('attendance', rec.id, { out: time });
        setMsg(`${e.name} · ${t('att_checked_out')} ${time}`);
      } else setMsg(`${e.name} · ${t('att_already_done')}`);
      setPhase('done');
    }, 1200);
  };
  const saveMan = () => {
    if (!man || !man.in) return;
    if (man.id) s.update('attendance', man.id, { in: man.in, out: man.out || null, source: 'manual' });
    else s.add('attendance', { empId: man.e.id, date, in: man.in, out: man.out || null, source: 'manual' });
    setMan(null);
  };

  return (
    <>
      <PageHeader help="attendance"
        title={t('m_attendance')}
        sub={hol ? `${t('att_holiday')}: ${hol.name}` : `${now.toTimeString().slice(0, 5)} · ${t('att_live')}`}
        actions={edit ? <Btn onClick={() => { setTerm(true); setPhase('idle'); setMsg(''); }}><Fingerprint size={19} />{t('att_terminal')}</Btn> : <Badge>{t('view_only')}</Badge>}
      />
      <StatGrid>
        <Stat label={t('att_present')} value={`${presentN} / ${rows.length}`} tone="green" />
        <Stat label={t('att_absent')} value={rows.filter((r) => r.status === 'absent').length} tone="red" />
        <Stat label={t('att_ot')} value={sum(rows, (r) => r.w?.otH || 0).toFixed(1)} tone="amber" />
        <Stat label={t('att_live_cost')} value={money(sum(rows, (r) => r.earn?.total || 0))} hint={isToday ? t('att_live') : undefined} tone="blue" />
      </StatGrid>
      <Input type="date" value={date} max={today()} onChange={(e) => setDate(e.target.value)} className="mb-3 sm:max-w-[12rem]" />
      <Table
        rows={rows} empty={t('no_data')}
        cols={[
          { h: t('name'), r: (r) => <div><p className="font-semibold text-ink-900">{r.e.name}</p><p className="text-xs text-stone-500">{r.e.empNo} · {r.e.department}</p></div> },
          { h: t('att_in'), r: (r) => r.a?.in || '—' },
          { h: t('att_out'), r: (r) => r.a?.out || '—' },
          { h: t('att_worked'), right: true, r: (r) => (r.w ? hrs(r.w.worked) : '') },
          { h: t('att_ot'), right: true, r: (r) => (r.w?.otH ? <Badge tone="amber">{r.w.otH.toFixed(1)}</Badge> : '') },
          { h: t('att_earned'), right: true, r: (r) => (r.earn ? <b className="text-ink-900">{money(r.earn.total)}</b> : '') },
          { h: t('status'), r: (r) => <Badge tone={STATUS[r.status].tone}>{t(STATUS[r.status].k)}</Badge> },
          { h: t('att_source'), r: (r) => (r.a ? t(r.a.source === 'fingerprint' ? 'att_fingerprint' : 'att_manual') : '') },
          { h: '', r: (r) => (edit ? <Btn small variant="ghost" onClick={() => setMan({ e: r.e, id: r.a?.id, in: r.a?.in || '08:00', out: r.a?.out || '' })} ><Pencil size={15} />{t('edit')}</Btn> : null) },
        ]}
      />

      <Modal open={term} onClose={() => setTerm(false)} title={t('att_terminal')}>
        <div className="flex flex-col items-center">
          <div className={cx('relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-3xl border-2', phase === 'done' ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : 'border-stone-300 bg-stone-100 text-ink-900')}>
            <Fingerprint size={84} strokeWidth={1.2} />
            {phase === 'scanning' && <span className="scan-line absolute left-2 right-2 h-0.5 bg-brand-500" />}
          </div>
          <p className="mt-3 min-h-[1.5rem] text-center text-sm font-semibold text-ink-900">{phase === 'scanning' ? t('att_scanning') : msg}</p>
          <Field label={t('att_select_emp')} className="mt-2 w-full">
            <Select value={empId} onChange={(e) => { setEmpId(e.target.value); setPhase('idle'); setMsg(''); }}>
              <option value="">{t('select')}</option>
              {s.employees.filter((e) => e.active).map((e) => <option key={e.id} value={e.id}>{e.fingerId} · {e.name}</option>)}
            </Select>
          </Field>
          <Btn className="mt-3 w-full" disabled={!empId || phase === 'scanning'} onClick={scan}><Fingerprint size={19} />{t('att_scan')}</Btn>
          <p className="mt-3 text-center text-xs text-stone-500">{t('att_scan_hint')}</p>
        </div>
      </Modal>

      <Modal
        open={!!man} onClose={() => setMan(null)} title={man ? `${man.e.name} · ${date}` : ''}
        footer={
          <>
            {man?.id && <Btn variant="danger" className="mr-auto" onClick={() => { s.remove('attendance', man.id!); setMan(null); }}>{t('delete')}</Btn>}
            <Btn variant="ghost" onClick={() => setMan(null)}>{t('cancel')}</Btn>
            <Btn onClick={saveMan}>{t('save')}</Btn>
          </>
        }
      >
        {man && (
          <Grid>
            <Field label={t('att_in')}><Input type="time" value={man.in} onChange={(e) => setMan({ ...man, in: e.target.value })} /></Field>
            <Field label={t('att_out')}><Input type="time" value={man.out} onChange={(e) => setMan({ ...man, out: e.target.value })} /></Field>
          </Grid>
        )}
      </Modal>
    </>
  );
}
