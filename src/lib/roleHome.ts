import {
  AlertTriangle, ArrowLeftRight, BarChart3, Building2, Clock, Handshake, Calculator, CalendarDays, ClipboardCheck, Crown, Factory, Fingerprint, History, Home,
  Package, PackageCheck, Ruler, Scissors, Send, Settings as Cog, Shirt, Tag, Truck, UserCog, UserX, Users, Wallet, Warehouse,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { DB, Role, Stage } from '../types';
import type { K } from '../i18n';
import { jobStats, shortage, stageStats, stock, stockLevel } from './calc';
import { MODULES, canEdit, canView, type Module } from './perm';
import { sum, today } from './util';

export const MODULE_ICON: Record<Module, LucideIcon> = {
  dashboard: Home, fabric: Ruler, accessories: Tag, styles: Shirt, cutting: Scissors, line: Factory,
  finishing: ClipboardCheck, packing: Package, store: Warehouse, delivery: Truck, costing: Calculator,
  employees: Users, attendance: Fingerprint, leave: CalendarDays, payroll: Wallet, reports: BarChart3,
  activity: History, users: UserCog, settings: Cog, suppliers: Building2, outwork: ArrowLeftRight,
};

/** Each role gets its own colour and icon, so a worker can see at a glance whose workspace is open. */
export const ROLE_LOOK: Record<Role, { icon: LucideIcon; bg: string; soft: string; text: string }> = {
  owner: { icon: Crown, bg: 'bg-brand-500', soft: 'bg-brand-50 border-brand-100', text: 'text-brand-700' },
  store_keeper: { icon: Warehouse, bg: 'bg-sky-600', soft: 'bg-sky-50 border-sky-200', text: 'text-sky-800' },
  cutting_manager: { icon: Scissors, bg: 'bg-violet-600', soft: 'bg-violet-50 border-violet-200', text: 'text-violet-800' },
  production_manager: { icon: Factory, bg: 'bg-emerald-600', soft: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-800' },
  line_supervisor: { icon: Factory, bg: 'bg-amber-600', soft: 'bg-amber-50 border-amber-200', text: 'text-amber-900' },
  finishing_officer: { icon: ClipboardCheck, bg: 'bg-pink-600', soft: 'bg-pink-50 border-pink-200', text: 'text-pink-800' },
  delivery_officer: { icon: Truck, bg: 'bg-cyan-700', soft: 'bg-cyan-50 border-cyan-200', text: 'text-cyan-800' },
  hr_officer: { icon: Users, bg: 'bg-rose-600', soft: 'bg-rose-50 border-rose-200', text: 'text-rose-800' },
  accountant: { icon: Calculator, bg: 'bg-indigo-600', soft: 'bg-indigo-50 border-indigo-200', text: 'text-indigo-800' },
  supplier: { icon: Handshake, bg: 'bg-teal-600', soft: 'bg-teal-50 border-teal-200', text: 'text-teal-800' },
};

/**
 * The menu each role sees, in the order that role works.
 * `own` = pages where the role enters data. `view` = other pages it may only look at.
 */
const OWN_ORDER: Record<Role, Module[]> = {
  owner: [],
  store_keeper: ['fabric', 'accessories', 'suppliers', 'store', 'delivery'],
  cutting_manager: ['cutting', 'outwork', 'styles'],
  production_manager: ['line', 'finishing', 'packing', 'outwork', 'cutting', 'styles'],
  line_supervisor: ['line'],
  finishing_officer: ['finishing', 'packing'],
  delivery_officer: ['delivery'],
  hr_officer: ['attendance', 'leave', 'payroll', 'employees'],
  accountant: ['costing'],
  supplier: ['outwork'],
};
export function menuFor(role: Role): { own: Module[]; view: Module[] } {
  const own = OWN_ORDER[role].filter((m) => canView(role, m));
  const view = MODULES.filter((m) => m !== 'dashboard' && canView(role, m) && !own.includes(m));
  return { own, view };
}

/* ---------- Things waiting for this role ---------- */
export interface Task { id: string; m: Module; icon: LucideIcon; k: K; vars?: Record<string, K>; n: number; pcs?: boolean; tone: 'red' | 'amber' | 'blue' | 'green' }

export function facts(s: DB, supplierId?: string) {
  const td = today();
  const open = s.outJobs.map((j) => ({ j, bal: jobStats(s, j).bal })).filter((x) => x.bal > 0);
  const low = (kind: 'fabric' | 'accessory') =>
    (kind === 'fabric' ? s.fabrics : s.accessories).filter((x) => stockLevel(stock(s.txns, kind, x.id).qty, x.reorderLevel) !== 'ok').length;
  const pendIn = (st: Stage) => s.moves.filter((m) => m.to === st && m.received == null);
  let accToIssue = 0;
  for (const st of s.styles) {
    const cut = sum(s.cuts.filter((c) => c.styleId === st.id), (c) => c.cutQty);
    if (!cut) continue;
    for (const b of st.bom) {
      const given = sum(s.txns.filter((x) => x.kind === 'accessory' && x.itemId === b.accessoryId && x.styleId === st.id && x.type === 'out'), (x) => x.qty);
      if (cut * b.qty - given > 0.001) accToIssue++;
    }
  }
  const holiday = s.holidays.some((h) => h.date === td) || new Date().getDay() === 0;
  const absent = holiday ? 0 : s.employees.filter((e) =>
    e.active && !s.attendance.some((a) => a.empId === e.id && a.date === td) &&
    !s.leaves.some((l) => l.empId === e.id && l.status === 'approved' && l.from <= td && l.to >= td)).length;
  return {
    lowFabric: low('fabric'), lowAcc: low('accessory'), accToIssue,
    pend: { line: pendIn('line'), finishing: pendIn('finishing'), packing: pendIn('packing'), store: pendIn('store') },
    bal: { cutting: stageStats(s, 'cutting').bal, line: stageStats(s, 'line').bal, finishing: stageStats(s, 'finishing').bal, packing: stageStats(s, 'packing').bal, store: stageStats(s, 'store').bal },
    dispatched: s.deliveries.filter((d) => d.status === 'dispatched').length,
    notCut: s.styles.filter((st) => !s.cuts.some((c) => c.styleId === st.id)).length,
    shortage: shortage(s),
    absent,
    missingOut: s.attendance.filter((a) => !a.out && a.date < td).length,
    leavePending: s.leaves.filter((l) => l.status === 'pending').length,
    noCosting: s.styles.filter((st) => !st.labour).length,
    outBal: sum(open, (x) => x.bal),
    outOverdue: open.filter((x) => x.j.dueDate && x.j.dueDate < td).length,
    myWork: sum(open.filter((x) => x.j.supplierId === supplierId), (x) => x.bal),
  };
}

export function tasksFor(role: Role, s: DB, supplierId?: string): Task[] {
  const f = facts(s, supplierId);
  const T: Record<string, Task> = {
    lowFabric: { id: 'lowFabric', m: 'fabric', icon: AlertTriangle, k: 'tk_low_fabric', n: f.lowFabric, tone: 'red' },
    lowAcc: { id: 'lowAcc', m: 'accessories', icon: AlertTriangle, k: 'tk_low_acc', n: f.lowAcc, tone: 'red' },
    accToIssue: { id: 'accToIssue', m: 'accessories', icon: Tag, k: 'tk_acc_issue', n: f.accToIssue, tone: 'amber' },
    inStore: { id: 'inStore', m: 'store', icon: PackageCheck, k: 'tk_confirm_in', vars: { stage: 'st_store' }, n: sum(f.pend.store, (m) => m.qty), pcs: true, tone: 'blue' },
    inLine: { id: 'inLine', m: 'line', icon: PackageCheck, k: 'tk_confirm_in', vars: { stage: 'st_line' }, n: sum(f.pend.line, (m) => m.qty), pcs: true, tone: 'blue' },
    inFinishing: { id: 'inFinishing', m: 'finishing', icon: PackageCheck, k: 'tk_confirm_in', vars: { stage: 'st_finishing' }, n: sum(f.pend.finishing, (m) => m.qty), pcs: true, tone: 'blue' },
    inPacking: { id: 'inPacking', m: 'packing', icon: PackageCheck, k: 'tk_confirm_in', vars: { stage: 'st_packing' }, n: sum(f.pend.packing, (m) => m.qty), pcs: true, tone: 'blue' },
    deliver: { id: 'deliver', m: 'delivery', icon: Truck, k: 'tk_ready_deliver', n: f.bal.store, pcs: true, tone: 'green' },
    markDelivered: { id: 'markDelivered', m: 'delivery', icon: Truck, k: 'tk_mark_delivered', n: f.dispatched, tone: 'amber' },
    notCut: { id: 'notCut', m: 'cutting', icon: Scissors, k: 'tk_to_cut', n: f.notCut, tone: 'amber' },
    sendLine: { id: 'sendLine', m: 'cutting', icon: Send, k: 'tk_send_line', n: f.bal.cutting, pcs: true, tone: 'green' },
    lineOut: { id: 'lineOut', m: 'line', icon: Factory, k: 'tk_line_output', n: f.bal.line, pcs: true, tone: 'green' },
    sendPacking: { id: 'sendPacking', m: 'finishing', icon: Send, k: 'tk_send_next', vars: { stage: 'st_finishing', next: 'st_packing' }, n: f.bal.finishing, pcs: true, tone: 'green' },
    sendStore: { id: 'sendStore', m: 'packing', icon: Send, k: 'tk_send_next', vars: { stage: 'st_packing', next: 'st_store' }, n: f.bal.packing, pcs: true, tone: 'green' },
    shortage: { id: 'shortage', m: 'reports', icon: AlertTriangle, k: 'tk_shortage', n: f.shortage, pcs: true, tone: 'red' },
    absent: { id: 'absent', m: 'attendance', icon: UserX, k: 'tk_absent', n: f.absent, tone: 'amber' },
    missingOut: { id: 'missingOut', m: 'attendance', icon: Fingerprint, k: 'tk_missing_out', n: f.missingOut, tone: 'red' },
    leave: { id: 'leave', m: 'leave', icon: CalendarDays, k: 'tk_leave_pending', n: f.leavePending, tone: 'blue' },
    noCosting: { id: 'noCosting', m: 'costing', icon: Calculator, k: 'tk_costing_missing', n: f.noCosting, tone: 'amber' },
    outOverdue: { id: 'outOverdue', m: 'outwork', icon: Clock, k: 'tk_out_overdue', n: f.outOverdue, tone: 'red' },
    outBal: { id: 'outBal', m: 'outwork', icon: ArrowLeftRight, k: 'tk_out_pending', n: f.outBal, pcs: true, tone: 'amber' },
    myWork: { id: 'myWork', m: 'outwork', icon: ArrowLeftRight, k: 'tk_my_work', n: f.myWork, pcs: true, tone: 'blue' },
  };
  const LIST: Record<Role, string[]> = {
    owner: ['lowFabric', 'lowAcc', 'shortage', 'outOverdue', 'outBal', 'inLine', 'inFinishing', 'inPacking', 'inStore', 'deliver', 'leave', 'noCosting'],
    store_keeper: ['lowFabric', 'lowAcc', 'inStore', 'accToIssue', 'deliver', 'markDelivered'],
    cutting_manager: ['notCut', 'sendLine', 'outOverdue', 'outBal'],
    production_manager: ['inLine', 'inFinishing', 'inPacking', 'lineOut', 'sendPacking', 'sendStore', 'outOverdue', 'outBal', 'notCut', 'sendLine', 'shortage'],
    line_supervisor: ['inLine', 'lineOut'],
    finishing_officer: ['inFinishing', 'sendPacking', 'inPacking', 'sendStore'],
    delivery_officer: ['deliver', 'markDelivered'],
    hr_officer: ['missingOut', 'absent', 'leave'],
    accountant: ['noCosting'],
    supplier: ['myWork'],
  };
  return LIST[role].map((id) => T[id]).filter((x) => x.n > 0 && canView(role, x.m));
}

/** Small red numbers on the menu: how many things are waiting on each of this role's own pages. */
export function badgesFor(role: Role, s: DB): Partial<Record<Module, number>> {
  const f = facts(s);
  const all: Partial<Record<Module, number>> = {
    fabric: f.lowFabric, accessories: f.lowAcc,
    line: f.pend.line.length, finishing: f.pend.finishing.length, packing: f.pend.packing.length, store: f.pend.store.length,
    delivery: f.dispatched, leave: f.leavePending, attendance: f.missingOut, outwork: f.outOverdue,
  };
  const out: Partial<Record<Module, number>> = {};
  for (const [m, n] of Object.entries(all) as [Module, number][]) if (n > 0 && canEdit(role, m)) out[m] = n;
  return out;
}
