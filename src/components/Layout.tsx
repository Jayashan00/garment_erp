import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BarChart3, Boxes, CalendarDays, Calculator, ClipboardCheck, Fingerprint, Home, LogOut, Menu,
  History, Package, Ruler, Scissors, Settings as Cog, Shirt, Truck, UserCog, Users, Wallet, Warehouse, Factory, Tag,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useStore } from '../store';
import { LANGS, useT, type K } from '../i18n';
import { canView, type Module } from '../lib/perm';
import { useUser } from '../hooks';
import { cx } from './ui';

export const NAV: { group: K; items: { m: Module; to: string; icon: LucideIcon }[] }[] = [
  { group: 'g_overview', items: [{ m: 'dashboard', to: '/', icon: Home }] },
  { group: 'g_inventory', items: [
    { m: 'fabric', to: '/fabric', icon: Ruler },
    { m: 'accessories', to: '/accessories', icon: Tag },
  ] },
  { group: 'g_production', items: [
    { m: 'styles', to: '/styles', icon: Shirt },
    { m: 'cutting', to: '/cutting', icon: Scissors },
    { m: 'line', to: '/line', icon: Factory },
    { m: 'finishing', to: '/finishing', icon: ClipboardCheck },
    { m: 'packing', to: '/packing', icon: Package },
    { m: 'store', to: '/store', icon: Warehouse },
  ] },
  { group: 'g_sales', items: [
    { m: 'delivery', to: '/delivery', icon: Truck },
    { m: 'costing', to: '/costing', icon: Calculator },
  ] },
  { group: 'g_hr', items: [
    { m: 'employees', to: '/employees', icon: Users },
    { m: 'attendance', to: '/attendance', icon: Fingerprint },
    { m: 'leave', to: '/leave', icon: CalendarDays },
    { m: 'payroll', to: '/payroll', icon: Wallet },
  ] },
  { group: 'g_admin', items: [
    { m: 'reports', to: '/reports', icon: BarChart3 },
    { m: 'activity', to: '/activity', icon: History },
    { m: 'users', to: '/users', icon: UserCog },
    { m: 'settings', to: '/settings', icon: Cog },
  ] },
];

export function LangSwitch({ dark }: { dark?: boolean }) {
  const lang = useStore((s) => s.lang);
  const setLang = useStore((s) => s.setLang);
  return (
    <div className={cx('flex rounded-xl p-1', dark ? 'bg-white/10' : 'bg-stone-200/70')}>
      {LANGS.map((l) => (
        <button
          key={l.id} onClick={() => setLang(l.id)}
          className={cx(
            'min-h-[2.25rem] rounded-lg px-3 py-1 text-sm font-bold transition',
            lang === l.id ? 'bg-white text-ink-900 shadow-sm' : dark ? 'text-white/70' : 'text-stone-600',
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

export function Logo() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white"><Boxes size={20} /></span>
  );
}

export default function Layout() {
  const s = useStore();
  const t = useT();
  const user = useUser();
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);

  return (
    <div className="min-h-screen lg:pl-72">
      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}
      <aside
        className={cx(
          'no-print fixed inset-y-0 left-0 z-40 flex w-72 max-w-[85vw] flex-col bg-ink-900 text-white transition-transform lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center gap-2.5 px-4 py-4">
          <Logo />
          <div className="min-w-0">
            <p className="text-sm font-extrabold leading-tight">{t('app_name')}</p>
            <p className="truncate text-xs text-white/60">{s.settings.company}</p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-2 pb-4">
          {NAV.map((g) => {
            const items = g.items.filter((i) => canView(user.role, i.m));
            if (!items.length) return null;
            return (
              <div key={g.group} className="mt-3">
                <p className="px-3 pb-1 text-xs font-bold uppercase tracking-wide text-white/50">{t(g.group)}</p>
                {items.map((i) => (
                  <NavLink
                    key={i.to} to={i.to} end={i.to === '/'}
                    className={({ isActive }) =>
                      cx('flex min-h-[2.9rem] items-center gap-3 rounded-xl px-3 py-2.5 text-base font-semibold transition', isActive ? 'bg-brand-500 text-white' : 'text-white/90 hover:bg-white/10')
                    }
                  >
                    <i.icon size={20} />
                    {t(('m_' + i.m) as K)}
                  </NavLink>
                ))}
              </div>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-3">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="text-xs text-white/60">{t(('role_' + user.role) as K)}</p>
          <button onClick={s.logout} className="mt-2 flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-base font-bold hover:bg-white/20">
            <LogOut size={15} /> {t('logout')}
          </button>
        </div>
      </aside>

      <header className="no-print sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-stone-200 bg-paper/95 px-3 py-2.5 backdrop-blur sm:px-6">
        <div className="flex items-center gap-2">
          <button onClick={() => setOpen(true)} data-menu className="flex min-h-[2.75rem] items-center gap-2 rounded-xl bg-ink-900 px-3.5 text-base font-bold text-white lg:hidden"><Menu size={20} />{t('menu')}</button>
        </div>
        <div className="flex items-center gap-3">
          <LangSwitch />
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold leading-tight text-ink-900">{user.name}</p>
            <p className="text-xs text-stone-500">{t(('role_' + user.role) as K)}</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-4 pb-20 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}
