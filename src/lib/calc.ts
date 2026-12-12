import type { Attendance, CutOrder, DB, Employee, OutJob, Settings, Stage, StockTxn, Style } from '../types';
import { sum, toMin, today, uid } from './util';

/* ---------- Stock ---------- */
export function stock(txns: StockTxn[], kind: 'fabric' | 'accessory', itemId: string) {
  let qty = 0, rolls = 0, inQ = 0, outQ = 0, retQ = 0;
  for (const t of txns) {
    if (t.kind !== kind || t.itemId !== itemId) continue;
    const sign = t.type === 'out' ? -1 : 1;
    qty += sign * t.qty;
    rolls += sign * (t.rolls || 0);
    if (t.type === 'in') inQ += t.qty;
    if (t.type === 'out') outQ += t.qty;
    if (t.type === 'return') retQ += t.qty;
  }
  return { qty, rolls, inQ, outQ, retQ };
}
export type StockLevel = 'ok' | 'low' | 'out';
export const stockLevel = (qty: number, reorder: number): StockLevel =>
  qty <= 0 ? 'out' : qty <= reorder ? 'low' : 'ok';

/** Stock ledger rows a cut order creates: the fabric issue and any return to store. */
export function cutTxns(c: CutOrder): StockTxn[] {
  const base = { kind: 'fabric' as const, itemId: c.fabricId, date: c.date, ref: c.no, styleId: c.styleId, by: c.by, auto: true };
  const out: StockTxn[] = [{ ...base, id: uid(), type: 'out', qty: c.fabricIssued, rolls: c.rollsIssued }];
  if (c.returned > 0) out.push({ ...base, id: uid(), type: 'return', qty: c.returned, rolls: 0 });
  return out;
}
export const cutWastage = (c: CutOrder) => c.fabricIssued - c.fabricUsed - c.returned;

/* ---------- Production flow ---------- */
export const STAGES: Stage[] = ['cutting', 'line', 'finishing', 'packing', 'store'];
export const nextStage = (s: Stage): Stage | null => STAGES[STAGES.indexOf(s) + 1] ?? null;

type FlowDB = Pick<DB, 'cuts' | 'moves' | 'rejects' | 'deliveries' | 'outJobs' | 'outReturns'>;

/** One outside-work order: completed, damaged and the balance still with the supplier. */
export function jobStats(db: Pick<DB, 'outReturns'>, job: OutJob) {
  const rs = db.outReturns.filter((r) => r.jobId === job.id);
  const good = sum(rs, (r) => r.good);
  const damaged = sum(rs, (r) => r.damaged);
  return { good, damaged, bal: job.qty - good - damaged };
}
export function stageStats(db: FlowDB, stage: Stage, styleId?: string) {
  const ok = (x: { styleId: string }) => !styleId || x.styleId === styleId;
  const inQ =
    stage === 'cutting'
      ? sum(db.cuts.filter(ok), (c) => c.cutQty)
      : sum(db.moves.filter((m) => ok(m) && m.to === stage && m.received != null), (m) => m.received || 0) +
        // completed pieces returned by outside suppliers into this stage
        sum(db.outJobs.filter((j) => ok(j) && j.toStage === stage), (j) => jobStats(db, j).good);
  const pending = sum(db.moves.filter((m) => ok(m) && m.to === stage && m.received == null), (m) => m.qty);
  const outQ =
    stage === 'store'
      ? sum(db.deliveries.filter(ok), (d) => d.qty)
      : sum(db.moves.filter((m) => ok(m) && m.from === stage), (m) => m.qty) +
        // pieces given out to outside suppliers from this stage
        sum(db.outJobs.filter((j) => ok(j) && j.fromStage === stage), (j) => j.qty);
  const rej = sum(db.rejects.filter((r) => ok(r) && r.stage === stage), (r) => r.qty);
  return { inQ, pending, outQ, rej, bal: inQ - outQ - rej };
}
/** Pieces lost between stages: sent minus what the next stage confirmed. */
export const shortage = (db: FlowDB, styleId?: string) =>
  sum(db.moves.filter((m) => (!styleId || m.styleId === styleId) && m.received != null), (m) => m.qty - (m.received || 0));

/* ---------- Costing ---------- */
export function costOf(st: Style, db: Pick<DB, 'fabrics' | 'accessories'>) {
  const f = db.fabrics.find((x) => x.id === st.fabricId);
  const fabric = (f?.costPerUnit || 0) * st.consumption;
  const acc = sum(st.bom, (b) => (db.accessories.find((a) => a.id === b.accessoryId)?.costPerUnit || 0) * b.qty);
  const total = fabric + acc + st.labour + st.overhead + st.other;
  const sell = total * (1 + st.profitPct / 100);
  return { fabric, acc, total, sell, profit: sell - total };
}

/* ---------- Attendance and payroll ---------- */
export function workOf(a: Attendance, s: Settings, nowMin?: number) {
  const end = a.out ? toMin(a.out) : nowMin;
  if (end == null) return { worked: 0, normal: 0, otH: 0, live: false, missing: true };
  const span = Math.max(0, end - toMin(a.in));
  const worked = span > 300 ? span - s.breakMins : span;
  const normal = Math.min(worked, s.workHours * 60);
  const otH = Math.floor((worked - normal) / 30) * 0.5;
  return { worked, normal, otH, live: !a.out, missing: false };
}
export const dailyRate = (e: Employee) => (e.payType === 'daily' ? e.rate : e.rate / 26);
export const otRate = (e: Employee, s: Settings) => (dailyRate(e) / s.workHours) * s.otMultiplier;
export function earnOf(e: Employee, w: { normal: number; otH: number }, s: Settings) {
  const normalPay = (w.normal / (s.workHours * 60)) * dailyRate(e);
  const otPay = w.otH * otRate(e, s);
  return { normalPay, otPay, total: normalPay + otPay };
}

function paidLeaveDays(db: Pick<DB, 'leaves'>, empId: string, month: string) {
  let n = 0;
  for (const l of db.leaves) {
    if (l.empId !== empId || l.status !== 'approved' || l.type === 'nopay') continue;
    const d = new Date(l.from + 'T00:00:00');
    const end = new Date(l.to + 'T00:00:00');
    for (let i = 0; d <= end && i < 62; d.setDate(d.getDate() + 1), i++) {
      const m = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      if (m === month) n++;
    }
  }
  return n;
}

export function payroll(e: Employee, month: string, db: Pick<DB, 'attendance' | 'leaves' | 'advances'>, s: Settings, nowMin: number) {
  const td = today();
  let days = 0, otH = 0, normalPay = 0, otPay = 0;
  for (const a of db.attendance) {
    if (a.empId !== e.id || !a.date.startsWith(month)) continue;
    const w = workOf(a, s, a.date === td ? nowMin : undefined);
    const en = earnOf(e, w, s);
    days += w.normal / (s.workHours * 60);
    otH += w.otH;
    normalPay += en.normalPay;
    otPay += en.otPay;
  }
  const leaveDays = paidLeaveDays(db, e.id, month);
  const basic = e.payType === 'monthly' ? e.rate : normalPay;
  const leavePay = e.payType === 'daily' ? leaveDays * dailyRate(e) : 0;
  const gross = basic + otPay + leavePay;
  const epfBase = basic + leavePay;
  const epf = (epfBase * s.epfEmp) / 100;
  const adv = sum(db.advances.filter((a) => a.empId === e.id && a.date.startsWith(month)), (a) => a.amount);
  return {
    days, otH, basic, otPay, leaveDays, leavePay, gross, epf, adv,
    net: gross - epf - adv,
    epfCo: (epfBase * s.epfCo) / 100,
    etf: (epfBase * s.etf) / 100,
  };
}
