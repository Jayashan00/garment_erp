export type Lang = 'en' | 'si' | 'ta';

export type Role =
  | 'owner'
  | 'store_keeper'
  | 'cutting_manager'
  | 'production_manager'
  | 'line_supervisor'
  | 'finishing_officer'
  | 'delivery_officer'
  | 'hr_officer'
  | 'accountant'
  | 'supplier';

export interface User { id: string; name: string; username: string; role: Role; active: boolean; supplierId?: string }

export interface Supplier {
  id: string; code: string; name: string; type: 'fabric' | 'accessory' | 'outwork' | 'other';
  contact: string; phone: string; address: string; note: string; active: boolean;
}

export interface Fabric {
  id: string; code: string; name: string; color: string; widthIn: number;
  unit: string; supplier: string; costPerUnit: number; reorderLevel: number;
}
export interface Accessory {
  id: string; code: string; name: string; category: string;
  unit: string; costPerUnit: number; reorderLevel: number;
}
/** One ledger for fabric and accessory stock. Stock = in - out + return + adjust. */
export interface StockTxn {
  id: string; kind: 'fabric' | 'accessory'; itemId: string;
  type: 'in' | 'out' | 'return' | 'adjust';
  qty: number; rolls?: number; date: string; ref?: string; source?: string;
  styleId?: string; note?: string; by: string; auto?: boolean;
  supplierId?: string; unitPrice?: number; rollQtys?: number[];
}
export interface Style {
  id: string; styleNo: string; name: string; category: string; photos: string[];
  colors: string[]; sizes: string[]; lengthIn: number; widthIn: number;
  fabricId: string; consumption: number; bom: { accessoryId: string; qty: number }[];
  labour: number; overhead: number; other: number; profitPct: number;
  createdBy: string; createdAt: string;
}
export interface CutOrder {
  id: string; no: string; date: string; styleId: string; fabricId: string;
  rollsIssued: number; fabricIssued: number; markerLength: number; piecesPerMarker: number;
  plies: number; cutQty: number; fabricUsed: number; returned: number;
  colors: { color: string; qty: number }[]; note: string; by: string;
}
export type Stage = 'cutting' | 'line' | 'finishing' | 'packing' | 'store';
/** Pieces given to an outside supplier. They leave `fromStage`; completed pieces come back into `toStage`. */
export interface OutJob {
  id: string; no: string; date: string; supplierId: string; styleId: string; color: string; work: string;
  fromStage: Stage; toStage: Stage; qty: number; rate: number; dueDate: string; remark: string; by: string;
}
export interface OutReturn { id: string; jobId: string; date: string; good: number; damaged: number; remark: string; by: string }
/** Pieces sent from one stage to the next. `received` is confirmed by the receiving stage. */
export interface Move {
  id: string; date: string; styleId: string; from: Stage; to: Stage;
  qty: number; received: number | null; receivedBy?: string; line?: string; note?: string; by: string;
}
export interface Reject { id: string; date: string; styleId: string; stage: Stage; qty: number; reason: string; by?: string }
export interface Customer { id: string; name: string; location: string; phone: string }
export interface Delivery {
  id: string; no: string; date: string; styleId: string; customerId: string; qty: number;
  vehicle: string; driver: string; status: 'dispatched' | 'delivered'; by?: string;
}
export interface Employee {
  id: string; empNo: string; name: string; designation: string; department: string;
  payType: 'daily' | 'monthly'; rate: number; phone: string; joinDate: string;
  fingerId: string; active: boolean;
}
export interface Attendance { id: string; empId: string; date: string; in: string; out: string | null; source: 'fingerprint' | 'manual' }
export interface Leave {
  id: string; empId: string; from: string; to: string;
  type: 'annual' | 'casual' | 'sick' | 'nopay'; reason: string;
  status: 'pending' | 'approved' | 'rejected'; decidedBy?: string;
}
export interface Holiday { id: string; date: string; name: string; type: 'public' | 'poya' | 'mercantile' | 'company' }
export interface Advance { id: string; empId: string; date: string; amount: number; note: string; by?: string }
/** One line of the activity log: who did what, and when. */
export interface LogEntry { id: string; at: string; user: string; role: Role; area: string; action: string; detail: string }
export interface Settings {
  company: string; workHours: number; breakMins: number; otMultiplier: number;
  epfEmp: number; epfCo: number; etf: number;
}

export interface DB {
  users: User[]; fabrics: Fabric[]; accessories: Accessory[]; txns: StockTxn[];
  styles: Style[]; cuts: CutOrder[]; moves: Move[]; rejects: Reject[];
  customers: Customer[]; deliveries: Delivery[]; employees: Employee[];
  attendance: Attendance[]; leaves: Leave[]; holidays: Holiday[]; advances: Advance[];
  logs: LogEntry[];
  suppliers: Supplier[]; outJobs: OutJob[]; outReturns: OutReturn[];
}
