import { Link } from 'react-router-dom';
import {
  AlertTriangle, ArrowDownToLine, ArrowLeftRight, Building2, CheckCircle2, ChevronRight, ClipboardCheck, Factory, Fingerprint, Package,
  Ruler, Scissors, Shirt, Truck, Wallet, Warehouse, Calculator, BarChart3, Tag, CalendarDays, Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { useNow, useUser } from '../hooks';
import { costOf, earnOf, payroll, stageStats, stock, stockLevel, workOf } from '../lib/calc';
import { canEdit, canView, type Module } from '../lib/perm';
import { ROLE_LOOK, tasksFor } from '../lib/roleHome';
import { daysAgo, iso, money, q, sum, today } from '../lib/util';
import { Badge, Card, PageHeader, Stat, StatGrid, cx } from '../components/ui';

/** Big buttons on the home page. Each role only sees the ones for pages it can enter data on. */
const ACTIONS: { m: Module; k: K; icon: LucideIcon; view?: boolean }[] = [
  { m: 'fabric', k: 'qa_receive_fabric', icon: ArrowDownToLine },
  { m: 'accessories', k: 'qa_issue_acc', icon: Tag },
  { m: 'styles', k: 'sty_add', icon: Shirt },
  { m: 'cutting', k: 'cut_new', icon: Scissors },
  { m: 'line', k: 'qa_line_output', icon: Factory },
  { m: 'finishing', k: 'm_finishing', icon: ClipboardCheck },
  { m: 'packing', k: 'm_packing', icon: Package },
  { m: 'store', k: 'm_store', icon: Warehouse },
  { m: 'delivery', k: 'del_new', icon: Truck },
  { m: 'attendance', k: 'qa_attendance', icon: Fingerprint },
  { m: 'leave', k: 'lv_request', icon: CalendarDays },
  { m: 'payroll', k: 'm_payroll', icon: Wallet },
  { m: 'employees', k: 'emp_add', icon: Users },
  { m: 'costing', k: 'm_costing', icon: Calculator },
  { m: 'outwork', k: 'm_outwork', icon: ArrowLeftRight, view: true },
  { m: 'suppliers', k: 'm_suppliers', icon: Building2 },
  { m: 'reports', k: 'm_reports', icon: BarChart3, view: true },
];
const TASK_TONE = {
  red: 'border-red-200 bg-red-50 text-red-800',
  amber: 'border-amber-200 bg-amber-50 text-amber-900',
  blue: 'border-sky-200 bg-sky-50 text-sky-900',
  green: 'border-emerald-200 bg-emerald-50 text-emerald-900',
};
const TASK_NUM = { red: 'bg-red-600', amber: 'bg-amber-600', blue: 'bg-sky-600', green: 'bg-emerald-600' };

/** Home page. The content is built for the signed-in role: its tasks first, then its buttons and numbers. */
export default function Dashboard() {
  const s = useStore();
  const t = useT();
  const user = useUser();
  const now = useNow();
  const role = user.role;
  const look = ROLE_LOOK[role];
  const see = (m: Module) => canView(role, m);

  const tasks = tasksFor(role, s, user.supplierId);
  const actions = ACTIONS.filter((a) => (a.view ? see(a.m) : canEdit(role, a.m))).slice(0, 8);

  // Where everything is (only the stages this role may see)
  const month = today().slice(0, 7);
  const fabricRolls = sum(s.fabrics, (f) => stock(s.txns, 'fabric', f.id).rolls);
  const flow = ([
    { m: 'fabric', icon: Ruler, label: t('m_fabric'), value: fabricRolls, unit: t('rolls') },
    { m: 'cutting', icon: Scissors, label: t('st_cutting'), value: stageStats(s, 'cutting').bal, unit: t('pcs') },
    { m: 'line', icon: Factory, label: t('st_line'), value: stageStats(s, 'line').bal, unit: t('pcs') },
    { m: 'finishing', icon: ClipboardCheck, label: t('st_finishing'), value: stageStats(s, 'finishing').bal, unit: t('pcs') },
    { m: 'packing', icon: Package, label: t('st_packing'), value: stageStats(s, 'packing').bal, unit: t('pcs') },
    { m: 'store', icon: Warehouse, label: t('st_store'), value: stageStats(s, 'store').bal, unit: t('pcs') },
    { m: 'delivery', icon: Truck, label: t('d_delivered_month'), value: sum(s.deliveries.filter((d) => d.date.startsWith(month)), (d) => d.qty), unit: t('pcs'), done: true },
  ] as { m: Module; icon: LucideIcon; label: string; value: number; unit: string; done?: boolean }[]).filter((f) => see(f.m));

  // Stock alerts (roles that see the stores)
  const alerts = !see('fabric') ? [] : [
    ...s.fabrics.map((f) => ({ name: `${f.name} · ${f.color}`, unit: f.unit, m: 'fabric' as Module, qty: stock(s.txns, 'fabric', f.id).qty, reorder: f.reorderLevel })),
    ...s.accessories.map((a) => ({ name: a.name, unit: a.unit, m: 'accessories' as Module, qty: stock(s.txns, 'accessory', a.id).qty, reorder: a.reorderLevel })),
  ].map((x) => ({ ...x, lvl: stockLevel(x.qty, x.reorder) })).filter((x) => x.lvl !== 'ok');

  // HR numbers
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const todayAtt = s.attendance.filter((a) => a.date === today());
  const activeEmp = s.employees.filter((e) => e.active);
  const wagesToday = sum(todayAtt, (a) => {
    const e = s.employees.find((x) => x.id === a.empId);
    return e ? earnOf(e, workOf(a, s.settings, nowMin), s.settings).total : 0;
  });
  // Money numbers
  const delivered = s.styles.map((st) => ({ c: costOf(st, s), n: stageStats(s, 'store', st.id).outQ }));
  const netPayroll = see('payroll') ? sum(activeEmp, (e) => payroll(e, month, s, s.settings, nowMin).net) : 0;

  const out7 = Array.from({ length: 7 }, (_, i) => {
    const d = daysAgo(6 - i);
    return { day: d.slice(5), value: sum(s.moves.filter((m) => m.from === 'line' && m.date === d), (m) => m.qty) };
  });
  const maxOut = Math.max(1, ...out7.map((x) => x.value));
  const recent = role === 'owner' ? [...s.logs].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 6) : [];

  return (
    <>
      <div className={cx('mb-4 flex items-center gap-3 rounded-2xl border p-4', look.soft)}>
        <span className={cx('flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white', look.bg)}><look.icon size={30} /></span>
        <div className="min-w-0">
          <p className={cx('text-sm font-bold', look.text)}>{t(('role_' + role) as K)}</p>
          <h1 className="text-2xl font-extrabold leading-tight text-ink-900 sm:text-3xl">{t('d_welcome')}, {user.name}</h1>
          <p className="mt-0.5 text-base text-stone-700">{t(('job_' + role) as K)}</p>
        </div>
      </div>
      <PageHeader help="dashboard" title="" />

      {/* 1. What is waiting for this role */}
      <h2 className="mb-3 text-xl font-extrabold text-ink-900">{t('home_tasks')}{tasks.length > 0 && <span className="ml-2 rounded-full bg-red-600 px-2.5 py-0.5 text-base text-white">{tasks.length}</span>}</h2>
      {tasks.length === 0 ? (
        <div className="mb-8 flex items-center gap-3 rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-5 text-lg font-bold text-emerald-800">
          <CheckCircle2 size={28} />{t('home_all_done')}
        </div>
      ) : (
        <div className="mb-8 grid gap-3 md:grid-cols-2" data-tasks>
          {tasks.map((k) => {
            const vars = k.vars ? Object.fromEntries(Object.entries(k.vars).map(([a, b]) => [a, t(b)])) : undefined;
            return (
              <Link key={k.id} to={'/' + k.m} className={cx('flex min-h-[5rem] items-center gap-4 rounded-2xl border-2 p-4 transition hover:shadow-md', TASK_TONE[k.tone])}>
                <span className={cx('flex h-14 min-w-[3.5rem] shrink-0 flex-col items-center justify-center rounded-2xl px-2 text-white', TASK_NUM[k.tone])}>
                  <span className="text-xl font-extrabold leading-none">{q(k.n)}</span>
                  {k.pcs && <span className="text-[11px] font-semibold leading-tight">{t('pcs')}</span>}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold leading-snug">{t(k.k, vars)}</span>
                  <span className="mt-0.5 flex items-center gap-1 text-sm font-semibold opacity-80"><k.icon size={15} />{t(('m_' + k.m) as K)}</span>
                </span>
                <ChevronRight size={24} className="shrink-0 opacity-60" />
              </Link>
            );
          })}
        </div>
      )}

      {/* 2. This role's main buttons */}
      {actions.length > 0 && (
        <>
          <h2 className="mb-3 text-xl font-extrabold text-ink-900">{t('d_quick')}</h2>
          <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {actions.map((a) => (
              <Link
                key={a.m} to={'/' + a.m}
                className="flex min-h-[4.5rem] items-center gap-3 rounded-2xl border-2 border-stone-200 bg-white p-4 transition hover:border-stone-400 hover:shadow-md"
              >
                <span className={cx('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white', look.bg)}><a.icon size={22} /></span>
                <span className="min-w-0 flex-1 text-base font-bold leading-tight text-ink-900">{t(a.k)}</span>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* 3. Numbers that matter to this role */}
      {see('attendance') && (
        <>
          <h2 className="mb-3 text-xl font-extrabold text-ink-900">{t('m_attendance')} · {t('att_live')}</h2>
          <StatGrid>
            <Stat label={t('att_present')} value={`${todayAtt.length} / ${activeEmp.length}`} tone="green" />
            <Stat label={t('att_working')} value={todayAtt.filter((a) => !a.out).length} tone="blue" />
            <Stat label={t('att_ot')} value={sum(todayAtt, (a) => workOf(a, s.settings, nowMin).otH).toFixed(1)} tone="amber" />
            <Stat label={t('att_live_cost')} value={money(wagesToday)} />
          </StatGrid>
        </>
      )}
      {(see('costing') || see('payroll')) && (
        <StatGrid>
          {see('costing') && <Stat label={t('cos_delivered_value')} value={money(sum(delivered, (d) => d.n * d.c.sell))} />}
          {see('costing') && <Stat label={t('cos_total_profit')} value={money(sum(delivered, (d) => d.n * d.c.profit))} tone="green" />}
          {see('payroll') && <Stat label={t('pay_total_net')} value={money(netPayroll)} hint={month} />}
        </StatGrid>
      )}

      {flow.length > 0 && (
        <>
          <h2 className="mb-3 text-xl font-extrabold text-ink-900">{t('d_flow')}</h2>
          <div className={cx('mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4', flow.length > 4 && 'xl:grid-cols-7')}>
            {flow.map((f, i) => (
              <Link key={f.m} to={'/' + f.m} className={cx('block rounded-2xl border-2 bg-white p-4 text-left transition hover:shadow-md', f.done ? 'border-emerald-200' : 'border-stone-200', canEdit(role, f.m) && role !== 'owner' && 'ring-2 ring-offset-2 ring-stone-300')}>
                <div className="flex items-center justify-between">
                  <span className={cx('flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-white', f.done ? 'bg-emerald-600' : 'bg-ink-900')}>{i + 1}</span>
                  <f.icon size={22} className={f.done ? 'text-emerald-600' : 'text-stone-500'} />
                </div>
                <p className="mt-3 text-sm font-bold leading-tight text-stone-700">{f.label}</p>
                <p className="mt-1 text-3xl font-extrabold text-ink-900">{q(f.value)}</p>
                <p className="text-sm text-stone-600">{f.unit}</p>
              </Link>
            ))}
          </div>
        </>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {see('fabric') && (
          <Card title={<span className="flex items-center gap-2"><AlertTriangle size={18} className="text-amber-600" />{t('d_alerts')}</span>}>
            {!alerts.length && <p className="flex items-center gap-2 text-base text-emerald-700"><CheckCircle2 size={18} />{t('d_no_alerts')}</p>}
            <ul className="divide-y divide-stone-100">
              {alerts.map((a, i) => (
                <li key={i}>
                  <Link to={'/' + a.m} className="flex items-center justify-between gap-2 py-3 hover:bg-stone-50">
                    <span className="min-w-0">
                      <span className="block truncate text-base font-semibold text-ink-900">{a.name}</span>
                      <span className="text-sm text-stone-600">{t('in_stock')}: {q(a.qty)} {a.unit}</span>
                    </span>
                    <Badge tone={a.lvl === 'out' ? 'red' : 'amber'}>{t(a.lvl === 'out' ? 'inv_out' : 'inv_low')}</Badge>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        )}
        {see('line') && (
          <Card title={t('d_line_output')}>
            <div className="flex h-40 items-end gap-2">
              {out7.map((d) => (
                <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <span className="text-sm font-bold text-ink-900">{d.value || ''}</span>
                  <div className={cx('w-full rounded-t-lg', look.bg)} style={{ height: `${(d.value / maxOut) * 70}%`, minHeight: d.value ? 6 : 2, opacity: d.value ? 1 : 0.25 }} />
                  <span className="text-xs text-stone-600">{d.day}</span>
                </div>
              ))}
            </div>
          </Card>
        )}
        {recent.length > 0 && (
          <Card title={t('m_activity')} action={<Link to="/activity" className="text-sm font-bold text-brand-600">{t('view')}</Link>} className="lg:col-span-2">
            <ul className="divide-y divide-stone-100">
              {recent.map((l) => {
                const d = new Date(l.at);
                return (
                  <li key={l.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5">
                    <span className="min-w-0">
                      <span className="text-base font-bold text-ink-900">{l.user}</span>
                      <span className="text-sm text-stone-600"> · {t(('role_' + l.role) as K)}</span>
                      <span className="block text-sm text-stone-700">{t(('m_' + l.area) as K)} · {t(l.action as K)} · {l.detail}</span>
                    </span>
                    <span className="text-sm text-stone-600">{iso(d)} {d.toTimeString().slice(0, 5)}</span>
                  </li>
                );
              })}
            </ul>
          </Card>
        )}
      </div>
    </>
  );
}
