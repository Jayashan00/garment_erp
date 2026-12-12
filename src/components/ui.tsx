import { useEffect, useState } from 'react';
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react';
import { HelpCircle, X } from 'lucide-react';
import { useStore } from '../store';
import { useT } from '../i18n';
import { HELP } from '../i18n/help';
import type { Module } from '../lib/perm';

export const cx = (...a: (string | false | undefined | null)[]) => a.filter(Boolean).join(' ');

const BV = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600 shadow-sm',
  dark: 'bg-ink-900 text-white hover:bg-ink-800',
  ghost: 'bg-white text-ink-900 border border-stone-300 hover:bg-stone-50',
  danger: 'bg-white text-red-700 border border-red-200 hover:bg-red-50',
  soft: 'bg-brand-50 text-brand-700 border border-brand-100 hover:bg-brand-100',
};
export function Btn({
  variant = 'primary', small, className, ...p
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof BV; small?: boolean }) {
  return (
    <button
      type="button"
      {...p}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-xl font-bold transition disabled:cursor-not-allowed disabled:opacity-40',
        small ? 'min-h-[2.4rem] px-3.5 py-2 text-sm' : 'min-h-[3rem] px-5 py-3 text-base',
        BV[variant], className,
      )}
    />
  );
}

export function Card({ className, children, title, action }: { className?: string; children: ReactNode; title?: ReactNode; action?: ReactNode }) {
  return (
    <div className={cx('rounded-2xl border border-stone-200 bg-white p-4 sm:p-5', className)}>
      {(title || action) && (
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-base font-bold text-ink-900">{title}</h3>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

/** Page title, main buttons, and the "How this page works" guide. */
export function PageHeader({ title, sub, actions, help }: { title: string; sub?: string; actions?: ReactNode; help?: Module }) {
  const t = useT();
  const lang = useStore((s) => s.lang);
  const show = useStore((s) => s.showHelp);
  const setShow = useStore((s) => s.setShowHelp);
  const steps = help ? HELP[lang][help] : null;
  return (
    <div className="mb-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        {title ? (
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">{title}</h1>
            {sub && <p className="mt-1 text-base text-stone-600">{sub}</p>}
          </div>
        ) : <span />}
        <div className="flex flex-wrap items-center gap-2">
          {steps && !show && (
            <Btn variant="ghost" onClick={() => setShow(true)}><HelpCircle size={18} />{t('help_show')}</Btn>
          )}
          {actions}
        </div>
      </div>
      {steps && show && (
        <div className="no-print mt-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-base font-bold text-sky-900"><HelpCircle size={20} />{t('help_title')}</p>
            <button onClick={() => setShow(false)} className="rounded-lg px-2.5 py-1 text-sm font-semibold text-sky-800 hover:bg-sky-100">{t('help_hide')}</button>
          </div>
          <ol className="mt-3 space-y-2.5">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-3 text-base leading-snug text-sky-950">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-700 text-sm font-bold text-white">{i + 1}</span>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

const TONE = {
  green: 'bg-emerald-100 text-emerald-800',
  amber: 'bg-amber-100 text-amber-900',
  red: 'bg-red-100 text-red-800',
  blue: 'bg-sky-100 text-sky-800',
  gray: 'bg-stone-100 text-stone-700',
};
export type Tone = keyof typeof TONE;
export function Badge({ tone = 'gray', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cx('inline-flex items-center rounded-full px-2.5 py-1 text-sm font-bold', TONE[tone])}>{children}</span>;
}

export function Stat({ label, value, hint, icon, tone = 'gray' }: { label: string; value: ReactNode; hint?: ReactNode; icon?: ReactNode; tone?: Tone }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-semibold text-stone-600">{label}</p>
        {icon && <span className={cx('rounded-lg p-1.5', TONE[tone])}>{icon}</span>}
      </div>
      <p className={cx('mt-1 text-2xl font-extrabold', tone === 'red' ? 'text-red-700' : tone === 'green' ? 'text-emerald-700' : 'text-ink-900')}>{value}</p>
      {hint && <p className="mt-0.5 text-sm text-stone-600">{hint}</p>}
    </div>
  );
}
export const StatGrid = ({ children }: { children: ReactNode }) => (
  <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">{children}</div>
);

export function Modal({ open, title, onClose, children, footer, wide }: { open: boolean; title: ReactNode; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4" onMouseDown={onClose}>
      <div
        className={cx('flex max-h-[94vh] w-full flex-col rounded-t-3xl bg-white shadow-xl sm:rounded-3xl', wide ? 'sm:max-w-3xl' : 'sm:max-w-xl')}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="no-print flex items-center justify-between gap-3 border-b border-stone-200 px-5 py-4">
          <h2 className="text-lg font-extrabold text-ink-900">{title}</h2>
          <button onClick={onClose} className="rounded-xl bg-stone-100 p-2.5 text-stone-700 hover:bg-stone-200" aria-label="Close"><X size={20} /></button>
        </div>
        <div className="overflow-y-auto p-5">{children}</div>
        {footer && <div className="no-print flex flex-wrap justify-end gap-2 border-t border-stone-200 px-5 py-4">{footer}</div>}
      </div>
    </div>
  );
}

export function Field({ label, hint, children, className }: { label: string; hint?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <label className={cx('block', className)}>
      <span className="mb-1.5 block text-sm font-bold text-stone-700">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-sm text-stone-600">{hint}</span>}
    </label>
  );
}
export const inputCls =
  'w-full min-h-[3rem] rounded-xl border-2 border-stone-300 bg-white px-3.5 py-2.5 text-base text-ink-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 disabled:bg-stone-100';
export const Input = (p: InputHTMLAttributes<HTMLInputElement>) => <input {...p} className={cx(inputCls, p.className)} />;
export function Num({ value, onChange, ...p }: Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> & { value: number; onChange: (n: number) => void }) {
  return (
    <input
      type="number" inputMode="decimal" min={0} step="any" {...p}
      value={value || ''} onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
      className={cx(inputCls, p.className)}
    />
  );
}
export const Select = (p: SelectHTMLAttributes<HTMLSelectElement>) => <select {...p} className={cx(inputCls, p.className)} />;
export const Grid = ({ children }: { children: ReactNode }) => <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>;
export const ErrorMsg = ({ children }: { children: ReactNode }) =>
  children ? <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-base font-semibold text-red-700">{children}</p> : null;

function useMedia(query: string) {
  const [ok, setOk] = useState(() => (typeof window !== 'undefined' ? window.matchMedia(query).matches : true));
  useEffect(() => {
    const m = window.matchMedia(query);
    const h = () => setOk(m.matches);
    h();
    m.addEventListener('change', h);
    return () => m.removeEventListener('change', h);
  }, [query]);
  return ok;
}

export interface Col<T> { h: ReactNode; r: (row: T, i: number) => ReactNode; right?: boolean; cls?: string }
/**
 * Shows rows as a normal table on wide screens and as simple cards on phones.
 * Lists with many columns are always shown as cards, so nobody has to scroll sideways.
 * The first column is the card title; columns with an empty heading are the buttons.
 */
export function Table<T>({ cols, rows, empty }: { cols: Col<T>[]; rows: T[]; empty?: string }) {
  const wide = useMedia(cols.length > 7 ? '(min-width: 1500px)' : '(min-width: 768px)');
  const asTable = cols.length <= 11 && wide;
  const isEmpty = (v: ReactNode) => v === '' || v == null || v === false;

  if (!rows.length)
    return <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-4 py-10 text-center text-base text-stone-500">{empty || '—'}</div>;

  if (!asTable) {
    const [first, ...rest] = cols;
    return (
      <div className="space-y-3">
        {rows.map((r, i) => {
          const body = rest.filter((c) => c.h !== '').map((c) => ({ h: c.h, v: c.r(r, i) })).filter((x) => !isEmpty(x.v));
          const acts = rest.filter((c) => c.h === '').map((c) => c.r(r, i)).filter((v) => !isEmpty(v));
          return (
            <div key={i} className="rounded-2xl border border-stone-200 bg-white p-4" data-row>
              <div className="text-lg">{first.r(r, i)}</div>
              {body.length > 0 && (
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
                  {body.map((x, j) => (
                    <div key={j} className="min-w-0">
                      <dt className="text-sm text-stone-600">{x.h}</dt>
                      <dd className="mt-0.5 break-words text-base font-semibold text-ink-900">{x.v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {acts.length > 0 && <div className="mt-4 flex flex-wrap gap-2 border-t border-stone-100 pt-3">{acts.map((a, j) => <span key={j} className="contents">{a}</span>)}</div>}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
      <table className="min-w-full text-base">
        <thead>
          <tr className="bg-stone-100 text-left text-sm text-stone-700">
            {cols.map((c, i) => (
              <th key={i} className={cx('whitespace-nowrap px-4 py-3 font-bold', c.right && 'text-right')}>{c.h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-stone-100 hover:bg-stone-50" data-row>
              {cols.map((c, j) => (
                <td key={j} className={cx('whitespace-nowrap px-4 py-3.5', c.right && 'text-right', c.cls)}>{c.r(r, i)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="mb-5 flex gap-1.5 overflow-x-auto rounded-2xl bg-stone-200/70 p-1.5">
      {tabs.map((t) => (
        <button
          key={t.id} onClick={() => onChange(t.id)}
          className={cx('min-h-[2.75rem] whitespace-nowrap rounded-xl px-4 py-2 text-base font-bold transition', value === t.id ? 'bg-white text-ink-900 shadow-sm' : 'text-stone-600 hover:text-ink-900')}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function Progress({ value, max, tone = 'bg-brand-500' }: { value: number; max: number; tone?: string }) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200">
      <div className={cx('h-full rounded-full', tone)} style={{ width: pct + '%' }} />
    </div>
  );
}
