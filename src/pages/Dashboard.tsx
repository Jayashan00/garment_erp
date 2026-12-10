import { Link } from 'react-router-dom';
import { AlertTriangle, Factory, Ruler, Truck, Users, Warehouse } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { useUser } from '../hooks';
import { STAGES, stageStats, stock, stockLevel } from '../lib/calc';
import { canView } from '../lib/perm';
import { daysAgo, q, sum, today } from '../lib/util';
import { Badge, Card, PageHeader, Stat, StatGrid } from '../components/ui';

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

  const pipeline = STAGES.map((st) => ({ name: t(('st_' + st) as K), value: stageStats(s, st).bal }));
  const wip = sum(STAGES.slice(0, 4), (st) => stageStats(s, st).bal);
  const fg = stageStats(s, 'store').bal;
  const month = today().slice(0, 7);
  const delMonth = sum(s.deliveries.filter((d) => d.date.startsWith(month)), (d) => d.qty);
  const present = s.attendance.filter((a) => a.date === today()).length;
  const activeEmp = s.employees.filter((e) => e.active).length;

  const out7 = Array.from({ length: 7 }, (_, i) => {
    const d = daysAgo(6 - i);
    return { name: d.slice(5), value: sum(s.moves.filter((m) => m.from === 'line' && m.date === d), (m) => m.qty) };
  });
  const pending = s.moves.filter((m) => m.received == null);
  const styleNo = (id: string) => s.styles.find((x) => x.id === id)?.styleNo || '';

  return (
    <>
      <PageHeader title={t('m_dashboard')} sub={`${t('d_welcome')}, ${user.name}`} />
      <StatGrid>
        <Stat label={t('d_fabric_stock')} value={`${q(fabricRolls)} ${t('rolls')}`} hint={`${s.fabrics.length} ${t('inv_items')}`} icon={<Ruler size={16} />} tone="blue" />
        <Stat label={t('d_low_stock')} value={alerts.length} hint={`${alerts.filter((a) => a.lvl === 'out').length} ${t('inv_out')}`} icon={<AlertTriangle size={16} />} tone={alerts.length ? 'red' : 'green'} />
        <Stat label={t('d_wip')} value={`${q(wip)} ${t('pcs')}`} icon={<Factory size={16} />} tone="amber" />
        <Stat label={t('d_fg_store')} value={`${q(fg)} ${t('pcs')}`} icon={<Warehouse size={16} />} tone="green" />
        <Stat label={t('d_delivered_month')} value={`${q(delMonth)} ${t('pcs')}`} icon={<Truck size={16} />} tone="blue" />
        <Stat label={t('d_present_today')} value={`${present} / ${activeEmp}`} icon={<Users size={16} />} tone="gray" />
      </StatGrid>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title={t('d_pipeline')}>
          <div className="h-56">
            <ResponsiveContainer>
              <BarChart data={pipeline} margin={{ left: -20, right: 4, top: 4 }}>
                <CartesianGrid vertical={false} stroke="#eee" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip cursor={{ fill: '#f5f3ee' }} />
                <Bar dataKey="value" name={t('balance')} fill="#16302B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card title={t('d_line_output')}>
          <div className="h-56">
            <ResponsiveContainer>
              <BarChart data={out7} margin={{ left: -20, right: 4, top: 4 }}>
                <CartesianGrid vertical={false} stroke="#eee" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip cursor={{ fill: '#f5f3ee' }} />
                <Bar dataKey="value" name={t('pcs')} fill="#D9641E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title={t('d_alerts')}>
          {!alerts.length && <p className="text-sm text-stone-500">{t('d_no_alerts')}</p>}
          <ul className="divide-y divide-stone-100">
            {alerts.map((a, i) => (
              <li key={i} className="flex items-center justify-between gap-2 py-2 text-sm">
                <span className="min-w-0 truncate font-medium text-ink-900">{a.name}</span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="text-stone-500">{q(a.st.qty)} {a.unit}</span>
                  <Badge tone={a.lvl === 'out' ? 'red' : 'amber'}>{t(a.lvl === 'out' ? 'inv_out' : 'inv_low')}</Badge>
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title={t('d_pending_receipts')}>
          {!pending.length && <p className="text-sm text-stone-500">{t('sb_no_incoming')}</p>}
          <ul className="divide-y divide-stone-100">
            {pending.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-2 py-2 text-sm">
                <span className="font-medium text-ink-900">{styleNo(m.styleId)} · {t(('st_' + m.from) as K)} → {t(('st_' + m.to) as K)}</span>
                <span className="flex items-center gap-2">
                  <span className="text-stone-500">{q(m.qty)} {t('pcs')}</span>
                  {canView(user.role, m.to) && <Link to={'/' + m.to} className="text-xs font-bold text-brand-600">{t('view')}</Link>}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
