import { Link } from 'react-router-dom';
import {
  AlertTriangle, ArrowDownToLine, CheckCircle2, ChevronRight, ClipboardCheck, Factory, Fingerprint, Package,
  Ruler, Scissors, Shirt, Truck, Wallet, Warehouse, Calculator, BarChart3,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { useUser } from '../hooks';
import { stageStats, stock, stockLevel } from '../lib/calc';
import { canEdit, canView, type Module } from '../lib/perm';
import { daysAgo, q, sum, today } from '../lib/util';
import { Badge, Card, PageHeader, cx } from '../components/ui';

const ACTIONS: { m: Module; k: K; icon: LucideIcon; view?: boolean }[] = [
  { m: 'fabric', k: 'qa_receive_fabric', icon: ArrowDownToLine },
  { m: 'styles', k: 'sty_add', icon: Shirt },
  { m: 'cutting', k: 'cut_new', icon: Scissors },
  { m: 'line', k: 'qa_line_output', icon: Factory },
  { m: 'finishing', k: 'm_finishing', icon: ClipboardCheck },
  { m: 'packing', k: 'm_packing', icon: Package },
  { m: 'delivery', k: 'del_new', icon: Truck },
  { m: 'attendance', k: 'qa_attendance', icon: Fingerprint },
  { m: 'payroll', k: 'm_payroll', icon: Wallet },
  { m: 'costing', k: 'm_costing', icon: Calculator },
  { m: 'reports', k: 'm_reports', icon: BarChart3, view: true },
];

export default function Dashboard() {
  const s = useStore();
  const t = useT();
  const user = useUser();

  const items = [
    ...s.fabrics.map((f) => ({ name: `${f.name} · ${f.color}`, unit: f.unit, reorder: f.reorderLevel, st: stock(s.txns, 'fabric', f.id), kind: 'fabric' })),
    ...s.accessories.map((a) => ({ name: a.name, unit: a.unit, reorder: a.reorderLevel, st: stock(s.txns, 'accessory', a.id), kind: 'accessory' })),
  ].map((x) => ({ ...x, lvl: stockLevel(x.st.qty, x.reorder) }));
  const alerts = items.filter((x) => x.lvl !== 'ok');
  const fabricRolls = sum(items.filter((x) => x.kind === 'fabric'), (x) => x.st.rolls);
  const month = today().slice(0, 7);

  const flow: { m: Module; icon: LucideIcon; label: string; value: number; unit: string; done?: boolean }[] = [
    { m: 'fabric', icon: Ruler, label: t('m_fabric'), value: fabricRolls, unit: t('rolls') },
    { m: 'cutting', icon: Scissors, label: t('st_cutting'), value: stageStats(s, 'cutting').bal, unit: t('pcs') },
    { m: 'line', icon: Factory, label: t('st_line'), value: stageStats(s, 'line').bal, unit: t('pcs') },
    { m: 'finishing', icon: ClipboardCheck, label: t('st_finishing'), value: stageStats(s, 'finishing').bal, unit: t('pcs') },
    { m: 'packing', icon: Package, label: t('st_packing'), value: stageStats(s, 'packing').bal, unit: t('pcs') },
    { m: 'store', icon: Warehouse, label: t('st_store'), value: stageStats(s, 'store').bal, unit: t('pcs') },
    { m: 'delivery', icon: Truck, label: t('d_delivered_month'), value: sum(s.deliveries.filter((d) => d.date.startsWith(month)), (d) => d.qty), unit: t('pcs'), done: true },
  ];
  const actions = ACTIONS.filter((a) => (a.view ? canView(user.role, a.m) : canEdit(user.role, a.m)));

  const out7 = Array.from({ length: 7 }, (_, i) => {
    const d = daysAgo(6 - i);
    return { day: d.slice(5), value: sum(s.moves.filter((m) => m.from === 'line' && m.date === d), (m) => m.qty) };
  });
  const maxOut = Math.max(1, ...out7.map((x) => x.value));
  const pending = s.moves.filter((m) => m.received == null);
  const styleNo = (id: string) => s.styles.find((x) => x.id === id)?.styleNo || '';
  const present = s.attendance.filter((a) => a.date === today()).length;

  return (
    <>
      <PageHeader help="dashboard" title={`${t('d_welcome')}, ${user.name}`} sub={`${t('d_present_today')}: ${present} / ${s.employees.filter((e) => e.active).length}`} />

      <h2 className="mb-3 text-lg font-extrabold text-ink-900">{t('d_flow')}</h2>
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
        {flow.map((f, i) => {
          const inner = (
            <>
              <div className="flex items-center justify-between">
                <span className={cx('flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-white', f.done ? 'bg-emerald-600' : 'bg-ink-900')}>{i + 1}</span>
                <f.icon size={22} className={f.done ? 'text-emerald-600' : 'text-brand-500'} />
              </div>
              <p className="mt-3 text-sm font-bold leading-tight text-stone-700">{f.label}</p>
              <p className="mt-1 text-3xl font-extrabold text-ink-900">{q(f.value)}</p>
              <p className="text-sm text-stone-600">{f.unit}</p>
            </>
          );
          const cls = cx('block rounded-2xl border-2 bg-white p-4 text-left', f.done ? 'border-emerald-200' : 'border-stone-200');
          return canView(user.role, f.m) ? (
            <Link key={f.m} to={'/' + f.m} className={cx(cls, 'transition hover:border-brand-500 hover:shadow-md')}>{inner}</Link>
          ) : (
            <div key={f.m} className={cls}>{inner}</div>
          );
        })}
      </div>

      {actions.length > 0 && (
        <>
          <h2 className="mb-3 text-lg font-extrabold text-ink-900">{t('d_quick')}</h2>
          <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {actions.map((a) => (
              <Link
                key={a.m} to={'/' + a.m}
                className="flex min-h-[4.5rem] items-center gap-3 rounded-2xl border-2 border-stone-200 bg-white p-4 transition hover:border-brand-500 hover:bg-brand-50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><a.icon size={22} /></span>
                <span className="min-w-0 flex-1 text-base font-bold leading-tight text-ink-900">{t(a.k)}</span>
                <ChevronRight size={18} className="hidden shrink-0 text-stone-400 sm:block" />
              </Link>
            ))}
          </div>
        </>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title={<span className="flex items-center gap-2"><AlertTriangle size={18} className="text-amber-600" />{t('d_alerts')}</span>}>
          {!alerts.length && <p className="flex items-center gap-2 text-base text-emerald-700"><CheckCircle2 size={18} />{t('d_no_alerts')}</p>}
          <ul className="divide-y divide-stone-100">
            {alerts.map((a, i) => (
              <li key={i} className="flex items-center justify-between gap-2 py-3">
                <span className="min-w-0">
                  <span className="block truncate text-base font-semibold text-ink-900">{a.name}</span>
                  <span className="text-sm text-stone-600">{t('in_stock')}: {q(a.st.qty)} {a.unit}</span>
                </span>
                <Badge tone={a.lvl === 'out' ? 'red' : 'amber'}>{t(a.lvl === 'out' ? 'inv_out' : 'inv_low')}</Badge>
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-4">
          <Card title={t('d_pending_receipts')}>
            {!pending.length && <p className="flex items-center gap-2 text-base text-emerald-700"><CheckCircle2 size={18} />{t('sb_no_incoming')}</p>}
            <ul className="divide-y divide-stone-100">
              {pending.map((m) => {
                const row = (
                  <>
                    <span>
                      <span className="block text-base font-semibold text-ink-900">{t('style_no')} {styleNo(m.styleId)}</span>
                      <span className="text-sm text-stone-600">{t(('st_' + m.from) as K)} → {t(('st_' + m.to) as K)}</span>
                    </span>
                    <span className="flex items-center gap-1 text-base font-bold text-ink-900">{q(m.qty)} {t('pcs')}<ChevronRight size={18} className="text-stone-400" /></span>
                  </>
                );
                return (
                  <li key={m.id}>
                    {canView(user.role, m.to) ? (
                      <Link to={'/' + m.to} className="flex items-center justify-between gap-2 py-3 hover:bg-stone-50">{row}</Link>
                    ) : (
                      <div className="flex items-center justify-between gap-2 py-3">{row}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Card>

          <Card title={t('d_line_output')}>
            <div className="flex h-40 items-end gap-2">
              {out7.map((d) => (
                <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <span className="text-sm font-bold text-ink-900">{d.value || ''}</span>
                  <div className="w-full rounded-t-lg bg-brand-500" style={{ height: `${(d.value / maxOut) * 70}%`, minHeight: d.value ? 6 : 2, opacity: d.value ? 1 : 0.25 }} />
                  <span className="text-xs text-stone-600">{d.day}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
