import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Boxes, ChevronDown, Eye, Home, LogOut, Menu } from 'lucide-react';
import { useStore } from '../store';
import { LANGS, useT, type K } from '../i18n';
import { canView, type Module } from '../lib/perm';
import { MODULE_ICON, ROLE_LOOK, badgesFor, menuFor } from '../lib/roleHome';
import { useUser } from '../hooks';
import { cx } from './ui';

/** The owner's full menu, grouped by department. Every other role gets its own menu from menuFor(). */
const OWNER_NAV: { group: K; items: Module[] }[] = [
  { group: 'g_inventory', items: ['fabric', 'accessories', 'suppliers'] },
  { group: 'g_production', items: ['styles', 'cutting', 'line', 'finishing', 'packing', 'outwork', 'store'] },
  { group: 'g_sales', items: ['delivery', 'costing'] },
  { group: 'g_hr', items: ['employees', 'attendance', 'leave', 'payroll'] },
  { group: 'g_admin', items: ['reports', 'activity', 'users', 'settings'] },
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
  const [showView, setShowView] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);

  const look = ROLE_LOOK[user.role];
  const menu = menuFor(user.role);
  const badges = badgesFor(user.role, s);
  const isOwner = user.role === 'owner';
  const here = loc.pathname.split('/')[1] || 'dashboard';
  const viewOpen = showView || menu.view.includes(here as Module);

  const link = (m: Module, opts: { step?: number; viewOnly?: boolean } = {}) => {
    const Icon = MODULE_ICON[m];
    return (
      <NavLink
        key={m} to={m === 'dashboard' ? '/' : '/' + m} end={m === 'dashboard'}
        className={({ isActive }) =>
          cx(
            'flex min-h-[3rem] items-center gap-3 rounded-xl px-3 py-2.5 text-base font-semibold transition',
            isActive ? cx(look.bg, 'text-white shadow') : opts.viewOnly ? 'text-white/60 hover:bg-white/10' : 'text-white/90 hover:bg-white/10',
          )
        }
      >
        {opts.step ? (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-bold">{opts.step}</span>
        ) : (
          <Icon size={20} className="shrink-0" />
        )}
        <span className="min-w-0 flex-1 leading-tight">{m === 'dashboard' ? t('nav_home') : t(('m_' + m) as K)}</span>
        {opts.viewOnly && <Eye size={15} className="shrink-0 opacity-60" />}
        {badges[m] ? <span className="flex h-6 min-w-[1.5rem] shrink-0 items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-bold text-white">{badges[m]}</span> : null}
      </NavLink>
    );
  };
  const groupTitle = (label: string) => <p className="px-3 pb-1 pt-4 text-xs font-bold uppercase tracking-wide text-white/50">{label}</p>;

  // Phone bottom bar: home plus this role's main pages
  const quick: Module[] = isOwner ? ['fabric', 'cutting', 'delivery'] : menu.own.slice(0, 3);

  return (
    <div className="min-h-screen lg:pl-72">
      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}
      <aside
        className={cx(
          'no-print fixed inset-y-0 left-0 z-40 flex w-72 max-w-[85vw] flex-col bg-ink-900 text-white transition-transform lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center gap-2.5 px-4 pt-4">
          <Logo />
          <div className="min-w-0">
            <p className="text-sm font-extrabold leading-tight">{t('app_name')}</p>
            <p className="truncate text-xs text-white/60">{s.settings.company}</p>
          </div>
        </div>

        {/* Whose workspace this is */}
        <div className={cx('mx-3 mt-4 flex items-center gap-3 rounded-2xl p-3', look.bg)}>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20"><look.icon size={24} /></span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white/80">{t('nav_workspace')}</p>
            <p className="text-base font-extrabold leading-tight">{t(('role_' + user.role) as K)}</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 pb-4 pt-3" data-nav>
          {link('dashboard')}
          {isOwner ? (
            OWNER_NAV.map((g) => (
              <div key={g.group}>
                {groupTitle(t(g.group))}
                {g.items.map((m) => link(m))}
              </div>
            ))
          ) : (
            <>
              {menu.own.length > 0 && groupTitle(t('nav_mywork'))}
              {menu.own.map((m, i) => link(m, { step: menu.own.length > 1 ? i + 1 : undefined }))}
              {menu.view.length > 0 && (
                <>
                  <button
                    onClick={() => setShowView(!viewOpen)} data-viewtoggle
                    className="mt-4 flex min-h-[2.75rem] w-full items-center gap-2 rounded-xl px-3 text-left text-sm font-bold text-white/70 hover:bg-white/10"
                  >
                    <Eye size={17} />
                    <span className="flex-1">{t('nav_viewonly')} ({menu.view.length})</span>
                    <ChevronDown size={17} className={cx('transition', viewOpen && 'rotate-180')} />
                  </button>
                  {viewOpen && menu.view.filter((m) => canView(user.role, m)).map((m) => link(m, { viewOnly: true }))}
                </>
              )}
            </>
          )}
        </nav>

        <div className="border-t border-white/10 p-3">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <button onClick={s.logout} className="mt-2 flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-base font-bold hover:bg-white/20">
            <LogOut size={17} /> {t('logout')}
          </button>
        </div>
      </aside>

      <header className="no-print sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-stone-200 bg-paper/95 px-3 py-2.5 backdrop-blur sm:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <button onClick={() => setOpen(true)} data-menu className="flex min-h-[2.75rem] items-center gap-2 rounded-xl bg-ink-900 px-3.5 text-base font-bold text-white lg:hidden"><Menu size={20} />{t('menu')}</button>
          <span className={cx('hidden items-center gap-2 rounded-xl px-3 py-1.5 text-sm font-bold text-white sm:flex', look.bg)}>
            <look.icon size={17} />{t(('role_' + user.role) as K)}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <LangSwitch />
          <p className="hidden text-sm font-semibold text-ink-900 md:block">{user.name}</p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-4 pb-28 sm:p-6 lg:p-8 lg:pb-16">
        <Outlet />
      </main>

      {/* Phone bottom bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-20 flex border-t border-stone-200 bg-white lg:hidden">
        {(['dashboard', ...quick] as Module[]).map((m) => {
          const Icon = m === 'dashboard' ? Home : MODULE_ICON[m];
          return (
            <NavLink
              key={m} to={m === 'dashboard' ? '/' : '/' + m} end={m === 'dashboard'}
              className={({ isActive }) => cx('relative flex min-h-[3.6rem] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-1', isActive ? look.text : 'text-stone-600')}
            >
              <Icon size={22} />
              <span className="w-full truncate text-center text-xs font-bold">{m === 'dashboard' ? t('nav_home') : t(('m_' + m) as K)}</span>
              {badges[m] ? <span className="absolute right-[22%] top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white">{badges[m]}</span> : null}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}
