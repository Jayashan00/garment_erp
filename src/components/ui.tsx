import { useEffect } from 'react';
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react';
import { X } from 'lucide-react';

export const cx = (...a: (string | false | undefined | null)[]) => a.filter(Boolean).join(' ');

const BV = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600',
  dark: 'bg-ink-900 text-white hover:bg-ink-800',
  ghost: 'bg-white text-ink-900 border border-stone-300 hover:bg-stone-50',
  danger: 'bg-white text-red-600 border border-red-200 hover:bg-red-50',
  soft: 'bg-brand-50 text-brand-700 hover:bg-brand-100',
};
export function Btn({
  variant = 'primary', small, className, ...p
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof BV; small?: boolean }) {
  return (
    <button
      type="button"
      {...p}
      className={cx(
        'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg font-semibold transition disabled:cursor-not-allowed disabled:opacity-40',
        small ? 'px-2.5 py-1.5 text-xs' : 'px-4 py-2.5 text-sm',
        BV[variant], className,
      )}
    />
  );
}

export function Card({ className, children, title, action }: { className?: string; children: ReactNode; title?: ReactNode; action?: ReactNode }) {
  return (
    <div className={cx('rounded-xl border border-stone-200 bg-white p-4', className)}>
      {(title || action) && (
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-ink-900">{title}</h3>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function PageHeader({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight text-ink-900 sm:text-2xl">{title}</h1>
        {sub && <p className="mt-0.5 text-sm text-stone-500">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

const TONE = {
  green: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-700',
  red: 'bg-red-50 text-red-700',
  blue: 'bg-sky-50 text-sky-700',
  gray: 'bg-stone-100 text-stone-600',
};
export type Tone = keyof typeof TONE;
export function Badge({ tone = 'gray', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cx('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap', TONE[tone])}>{children}</span>;
}

export function Stat({ label, value, hint, icon, tone = 'gray' }: { label: string; value: ReactNode; hint?: ReactNode; icon?: ReactNode; tone?: Tone }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold text-stone-500">{label}</p>
        {icon && <span className={cx('rounded-lg p-1.5', TONE[tone])}>{icon}</span>}
      </div>
      <p className="mt-1 text-xl font-extrabold text-ink-900 sm:text-2xl">{value}</p>
      {hint && <p className="mt-0.5 text-xs text-stone-500">{hint}</p>}
    </div>
  );
}
export const StatGrid = ({ children }: { children: ReactNode }) => (
  <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">{children}</div>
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
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-4" onMouseDown={onClose}>
      <div
        className={cx('flex max-h-[92vh] w-full flex-col rounded-t-2xl bg-white shadow-xl sm:rounded-2xl', wide ? 'sm:max-w-3xl' : 'sm:max-w-lg')}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="no-print flex items-center justify-between border-b border-stone-200 px-4 py-3">
          <h2 className="text-base font-bold text-ink-900">{title}</h2>
          <button onClick={onClose} className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100" aria-label="Close"><X size={18} /></button>
        </div>
        <div className="overflow-y-auto p-4">{children}</div>
        {footer && <div className="no-print flex flex-wrap justify-end gap-2 border-t border-stone-200 px-4 py-3">{footer}</div>}
      </div>
    </div>
  );
}

export function Field({ label, hint, children, className }: { label: string; hint?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <label className={cx('block', className)}>
      <span className="mb-1 block text-xs font-semibold text-stone-600">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-stone-500">{hint}</span>}
    </label>
  );
}
export const inputCls =
  'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-ink-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 disabled:bg-stone-100';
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
export const Grid = ({ children }: { children: ReactNode }) => <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{children}</div>;
export const ErrorMsg = ({ children }: { children: ReactNode }) =>
  children ? <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{children}</p> : null;

export interface Col<T> { h: ReactNode; r: (row: T, i: number) => ReactNode; right?: boolean; cls?: string }
export function Table<T>({ cols, rows, empty }: { cols: Col<T>[]; rows: T[]; empty?: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-stone-50 text-left text-xs text-stone-500">
            {cols.map((c, i) => (
              <th key={i} className={cx('whitespace-nowrap px-3 py-2.5 font-semibold', c.right && 'text-right')}>{c.h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-stone-100 hover:bg-stone-50/70">
              {cols.map((c, j) => (
                <td key={j} className={cx('whitespace-nowrap px-3 py-2.5', c.right && 'text-right', c.cls)}>{c.r(r, i)}</td>
              ))}
            </tr>
          ))}
          {!rows.length && (
            <tr><td colSpan={cols.length} className="px-3 py-8 text-center text-stone-400">{empty || '—'}</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="mb-4 flex gap-1 overflow-x-auto rounded-xl bg-stone-200/60 p-1">
      {tabs.map((t) => (
        <button
          key={t.id} onClick={() => onChange(t.id)}
          className={cx('whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition', value === t.id ? 'bg-white text-ink-900 shadow-sm' : 'text-stone-600 hover:text-ink-900')}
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
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
      <div className={cx('h-full rounded-full', tone)} style={{ width: pct + '%' }} />
    </div>
  );
}
