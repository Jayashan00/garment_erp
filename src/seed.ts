import type { Attendance, CutOrder, DB, LogEntry, Settings } from './types';
import { describe } from './lib/log';
import { cutTxns } from './lib/calc';
import { daysAgo, today } from './lib/util';

const photo = (bg: string, fg: string, label: string) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${bg}"/><path d="M160 50 L200 72 L240 50 L275 85 L252 108 L240 96 L262 235 L138 235 L160 96 L148 108 L125 85 Z" fill="${fg}"/><text x="200" y="278" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="20" fill="${fg}">${label}</text></svg>`,
  );

export const defaultSettings: Settings = {
  company: 'Demo Garments (Pvt) Ltd',
  workHours: 8, breakMins: 60, otMultiplier: 1.5, epfEmp: 8, epfCo: 12, etf: 3,
};

/** Demo data. Dates are relative to the day the app is first opened. */
export function makeSeed(): DB {
  const y = new Date().getFullYear();
  const cuts: CutOrder[] = [
    { id: 'c1', no: 'CUT-0001', date: daysAgo(14), styleId: 's1', fabricId: 'f1', rollsIssued: 5, fabricIssued: 500, markerLength: 19, piecesPerMarker: 8, plies: 25, cutQty: 200, fabricUsed: 475, returned: 15, colors: [{ color: 'Blue', qty: 200 }], note: '', by: 'Sunil Fernando' },
    { id: 'c2', no: 'CUT-0002', date: daysAgo(7), styleId: 's2', fabricId: 'f2', rollsIssued: 3, fabricIssued: 300, markerLength: 17.5, piecesPerMarker: 10, plies: 16, cutQty: 160, fabricUsed: 280, returned: 12, colors: [{ color: 'Beige', qty: 160 }], note: '', by: 'Sunil Fernando' },
    { id: 'c3', no: 'CUT-0003', date: daysAgo(1), styleId: 's3', fabricId: 'f3', rollsIssued: 2, fabricIssued: 160, markerLength: 12, piecesPerMarker: 8, plies: 12, cutQty: 96, fabricUsed: 144, returned: 10, colors: [{ color: 'Maroon', qty: 96 }], note: '', by: 'Sunil Fernando' },
  ];

  const attendance: Attendance[] = [];
  const empIds = Array.from({ length: 12 }, (_, i) => 'e' + (i + 1));
  const ins = ['07:45', '07:50', '07:55', '08:00'];
  for (let i = 13; i >= 1; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    if (d.getDay() === 0) continue;
    empIds.forEach((empId, j) => {
      if ((i * 7 + j * 3) % 11 === 0) return;
      const out = (i + j) % 3 === 0 ? '18:30' : (i * (j + 1)) % 5 === 0 ? '18:00' : '17:00';
      attendance.push({ id: `a${i}_${j}`, empId, date: daysAgo(i), in: ins[(i + j) % 4], out, source: 'fingerprint' });
    });
  }
  const nowD = new Date();
  if (nowD.getDay() !== 0 && nowD.getHours() >= 8) {
    empIds.slice(0, 10).forEach((empId, j) =>
      attendance.push({ id: `a0_${j}`, empId, date: today(), in: ins[j % 4], out: null, source: 'fingerprint' }),
    );
  }

  const db: Omit<DB, 'logs'> = {
    users: [
      { id: 'u1', name: 'Nimal Perera', username: 'owner', role: 'owner', active: true },
      { id: 'u2', name: 'Kamal Silva', username: 'stores', role: 'store_keeper', active: true },
      { id: 'u3', name: 'Sunil Fernando', username: 'cutting', role: 'cutting_manager', active: true },
      { id: 'u4', name: 'Dilani Jayasinghe', username: 'production', role: 'production_manager', active: true },
      { id: 'u5', name: 'Tharshini Rajan', username: 'line1', role: 'line_supervisor', active: true },
      { id: 'u6', name: 'Fathima Rizna', username: 'finishing', role: 'finishing_officer', active: true },
      { id: 'u7', name: 'Ruwan Bandara', username: 'delivery', role: 'delivery_officer', active: true },
      { id: 'u8', name: 'Anusha Kumari', username: 'hr', role: 'hr_officer', active: true },
      { id: 'u9', name: 'Mohamed Farook', username: 'accounts', role: 'accountant', active: true },
      { id: 'u10', name: 'Nimali Sewing Centre', username: 'supplier', role: 'supplier', active: true, supplierId: 'p5' },
    ],
    fabrics: [
      { id: 'f1', code: 'FAB-001', name: 'Cotton Poplin Floral', color: 'Blue', widthIn: 58, unit: 'yd', supplier: 'Pettah Textiles', costPerUnit: 480, reorderLevel: 200 },
      { id: 'f2', code: 'FAB-002', name: 'Linen Blend', color: 'Beige', widthIn: 44, unit: 'yd', supplier: 'Pettah Textiles', costPerUnit: 650, reorderLevel: 150 },
      { id: 'f3', code: 'FAB-003', name: 'Rayon Viscose', color: 'Maroon', widthIn: 60, unit: 'm', supplier: 'Lanka Fabric House', costPerUnit: 520, reorderLevel: 150 },
      { id: 'f4', code: 'FAB-004', name: 'Denim 8oz', color: 'Indigo', widthIn: 58, unit: 'yd', supplier: 'Lanka Fabric House', costPerUnit: 890, reorderLevel: 400 },
      { id: 'f5', code: 'FAB-005', name: 'Chiffon', color: 'Black', widthIn: 44, unit: 'm', supplier: 'Kandy Fabric Centre', costPerUnit: 450, reorderLevel: 100 },
    ],
    accessories: [
      { id: 'x1', code: 'ACC-001', name: 'Zipper 7"', category: 'Zippers', unit: 'pcs', costPerUnit: 28, reorderLevel: 300 },
      { id: 'x2', code: 'ACC-002', name: 'Elastic 1"', category: 'Elastics', unit: 'm', costPerUnit: 18, reorderLevel: 150 },
      { id: 'x3', code: 'ACC-003', name: 'Button 15mm', category: 'Buttons', unit: 'pcs', costPerUnit: 4, reorderLevel: 1000 },
      { id: 'x4', code: 'ACC-004', name: 'Thread Cone 5000m', category: 'Thread', unit: 'cones', costPerUnit: 420, reorderLevel: 40 },
      { id: 'x5', code: 'ACC-005', name: 'Size Label', category: 'Labels', unit: 'pcs', costPerUnit: 2.5, reorderLevel: 500 },
      { id: 'x6', code: 'ACC-006', name: 'Hook & Eye', category: 'Fasteners', unit: 'pcs', costPerUnit: 3, reorderLevel: 200 },
      { id: 'x7', code: 'ACC-007', name: 'Polybag 12x16', category: 'Packing', unit: 'pcs', costPerUnit: 6, reorderLevel: 500 },
    ],
    txns: [
      { id: 't1', kind: 'fabric', itemId: 'f1', type: 'in', qty: 1000, rolls: 10, rollQtys: [100, 100, 102, 98, 100, 100, 101, 99, 100, 100], date: daysAgo(20), ref: 'INV-4471', source: 'Colombo', supplierId: 'p1', unitPrice: 480, by: 'Kamal Silva' },
      { id: 't2', kind: 'fabric', itemId: 'f2', type: 'in', qty: 600, rolls: 6, date: daysAgo(18), ref: 'INV-4480', source: 'Colombo', supplierId: 'p1', unitPrice: 650, by: 'Kamal Silva' },
      { id: 't3', kind: 'fabric', itemId: 'f3', type: 'in', qty: 500, rolls: 5, date: daysAgo(12), ref: 'LFH-2209', source: 'Colombo 11', supplierId: 'p2', unitPrice: 520, by: 'Kamal Silva' },
      { id: 't4', kind: 'fabric', itemId: 'f4', type: 'in', qty: 300, rolls: 3, date: daysAgo(10), ref: 'LFH-2231', source: 'Colombo 11', supplierId: 'p2', unitPrice: 890, by: 'Kamal Silva' },
      { id: 't5', kind: 'fabric', itemId: 'f5', type: 'in', qty: 150, rolls: 2, date: daysAgo(30), ref: 'KFC-118', source: 'Kandy', supplierId: 'p3', unitPrice: 450, by: 'Kamal Silva' },
      { id: 't6', kind: 'fabric', itemId: 'f5', type: 'out', qty: 150, rolls: 2, date: daysAgo(22), note: 'Sample order', by: 'Kamal Silva' },
      ...cuts.flatMap(cutTxns),
      { id: 't10', kind: 'accessory', itemId: 'x1', type: 'in', qty: 1000, date: daysAgo(20), source: 'Colombo', supplierId: 'p4', by: 'Kamal Silva' },
      { id: 't11', kind: 'accessory', itemId: 'x1', type: 'out', qty: 200, date: daysAgo(12), styleId: 's1', by: 'Kamal Silva' },
      { id: 't12', kind: 'accessory', itemId: 'x2', type: 'in', qty: 500, date: daysAgo(20), source: 'Colombo', supplierId: 'p4', by: 'Kamal Silva' },
      { id: 't13', kind: 'accessory', itemId: 'x2', type: 'out', qty: 120, date: daysAgo(12), styleId: 's1', by: 'Kamal Silva' },
      { id: 't14', kind: 'accessory', itemId: 'x3', type: 'in', qty: 5000, date: daysAgo(18), source: 'Colombo', supplierId: 'p4', by: 'Kamal Silva' },
      { id: 't15', kind: 'accessory', itemId: 'x3', type: 'out', qty: 1280, date: daysAgo(6), styleId: 's2', by: 'Kamal Silva' },
      { id: 't16', kind: 'accessory', itemId: 'x4', type: 'in', qty: 60, date: daysAgo(25), source: 'Colombo', supplierId: 'p4', by: 'Kamal Silva' },
      { id: 't17', kind: 'accessory', itemId: 'x4', type: 'out', qty: 22, date: daysAgo(8), by: 'Kamal Silva' },
      { id: 't18', kind: 'accessory', itemId: 'x5', type: 'in', qty: 3000, date: daysAgo(25), source: 'Colombo', supplierId: 'p4', by: 'Kamal Silva' },
      { id: 't19', kind: 'accessory', itemId: 'x5', type: 'out', qty: 360, date: daysAgo(6), by: 'Kamal Silva' },
      { id: 't20', kind: 'accessory', itemId: 'x6', type: 'in', qty: 800, date: daysAgo(25), source: 'Colombo', supplierId: 'p4', by: 'Kamal Silva' },
      { id: 't21', kind: 'accessory', itemId: 'x7', type: 'in', qty: 2000, date: daysAgo(25), source: 'Colombo', supplierId: 'p4', by: 'Kamal Silva' },
      { id: 't22', kind: 'accessory', itemId: 'x7', type: 'out', qty: 160, date: daysAgo(5), styleId: 's1', by: 'Kamal Silva' },
    ],
    styles: [
      { id: 's1', styleNo: '1027', name: 'Floral Frock', category: 'Frock', photos: [photo('#DCE7F5', '#2F5C9E', '1027')], colors: ['Blue'], sizes: ['S', 'M', 'L', 'XL'], lengthIn: 38, widthIn: 20, fabricId: 'f1', consumption: 2.4, bom: [{ accessoryId: 'x1', qty: 1 }, { accessoryId: 'x2', qty: 0.6 }, { accessoryId: 'x5', qty: 1 }, { accessoryId: 'x7', qty: 1 }], labour: 320, overhead: 90, other: 40, profitPct: 20, createdBy: 'Dilani Jayasinghe', createdAt: daysAgo(21) },
      { id: 's2', styleNo: '1028', name: 'Linen Shirt', category: 'Shirt', photos: [photo('#F1E9D8', '#8A6A3B', '1028')], colors: ['Beige'], sizes: ['M', 'L', 'XL'], lengthIn: 28, widthIn: 22, fabricId: 'f2', consumption: 1.8, bom: [{ accessoryId: 'x3', qty: 8 }, { accessoryId: 'x5', qty: 1 }, { accessoryId: 'x7', qty: 1 }], labour: 280, overhead: 80, other: 35, profitPct: 15, createdBy: 'Dilani Jayasinghe', createdAt: daysAgo(15) },
      { id: 's3', styleNo: '1029', name: 'Flared Skirt', category: 'Skirt', photos: [photo('#F3DDE0', '#8E2F3F', '1029')], colors: ['Maroon'], sizes: ['S', 'M', 'L'], lengthIn: 26, widthIn: 16, fabricId: 'f3', consumption: 1.5, bom: [{ accessoryId: 'x1', qty: 1 }, { accessoryId: 'x6', qty: 1 }, { accessoryId: 'x5', qty: 1 }], labour: 220, overhead: 70, other: 30, profitPct: 20, createdBy: 'Sunil Fernando', createdAt: daysAgo(5) },
      { id: 's4', styleNo: '1030', name: 'Denim Skirt', category: 'Skirt', photos: [photo('#DDE2EE', '#2B3A67', '1030')], colors: ['Indigo'], sizes: ['S', 'M', 'L'], lengthIn: 20, widthIn: 16, fabricId: 'f4', consumption: 1.2, bom: [{ accessoryId: 'x1', qty: 1 }, { accessoryId: 'x3', qty: 1 }], labour: 260, overhead: 80, other: 30, profitPct: 25, createdBy: 'Sunil Fernando', createdAt: daysAgo(3) },
    ],
    cuts,
    moves: [
      { id: 'm1', date: daysAgo(12), styleId: 's1', from: 'cutting', to: 'line', qty: 200, received: 200, line: 'Line 1', by: 'Sunil Fernando' },
      { id: 'm2', date: daysAgo(10), styleId: 's1', from: 'line', to: 'finishing', qty: 60, received: 60, line: 'Line 1', by: 'Tharshini Rajan' },
      { id: 'm3', date: daysAgo(9), styleId: 's1', from: 'line', to: 'finishing', qty: 70, received: 70, line: 'Line 1', by: 'Tharshini Rajan' },
      { id: 'm4', date: daysAgo(8), styleId: 's1', from: 'line', to: 'finishing', qty: 50, received: 50, line: 'Line 1', by: 'Tharshini Rajan' },
      { id: 'm5', date: daysAgo(7), styleId: 's1', from: 'finishing', to: 'packing', qty: 100, received: 100, by: 'Fathima Rizna' },
      { id: 'm6', date: daysAgo(6), styleId: 's1', from: 'finishing', to: 'packing', qty: 70, received: 70, by: 'Fathima Rizna' },
      { id: 'm7', date: daysAgo(5), styleId: 's1', from: 'packing', to: 'store', qty: 160, received: 160, by: 'Fathima Rizna' },
      { id: 'm8', date: daysAgo(6), styleId: 's2', from: 'cutting', to: 'line', qty: 160, received: 158, line: 'Line 2', note: '2 pcs short on count', by: 'Sunil Fernando' },
      { id: 'm9', date: daysAgo(4), styleId: 's2', from: 'line', to: 'finishing', qty: 40, received: 40, line: 'Line 2', by: 'Tharshini Rajan' },
      { id: 'm10', date: daysAgo(3), styleId: 's2', from: 'line', to: 'finishing', qty: 45, received: 45, line: 'Line 2', by: 'Tharshini Rajan' },
      { id: 'm11', date: daysAgo(1), styleId: 's2', from: 'line', to: 'finishing', qty: 30, received: null, line: 'Line 2', by: 'Tharshini Rajan' },
      { id: 'm12', date: daysAgo(2), styleId: 's2', from: 'finishing', to: 'packing', qty: 60, received: 60, by: 'Fathima Rizna' },
      { id: 'm13', date: daysAgo(1), styleId: 's2', from: 'packing', to: 'store', qty: 40, received: null, by: 'Fathima Rizna' },
    ],
    rejects: [
      { id: 'r1', date: daysAgo(9), styleId: 's1', stage: 'line', qty: 4, reason: 'Stitching defect', by: 'Tharshini Rajan' },
      { id: 'r2', date: daysAgo(6), styleId: 's1', stage: 'finishing', qty: 3, reason: 'Stain', by: 'Fathima Rizna' },
    ],
    customers: [
      { id: 'k1', name: 'Kotuwa Kade', location: 'Colombo Fort', phone: '011 234 5678' },
      { id: 'k2', name: 'Pettah Wholesale', location: 'Colombo 11', phone: '011 243 1122' },
      { id: 'k3', name: 'Kandy City Fashion', location: 'Kandy', phone: '081 222 3344' },
      { id: 'k4', name: 'Galle Textile House', location: 'Galle', phone: '091 224 5566' },
      { id: 'k5', name: 'Jaffna Style Mart', location: 'Jaffna', phone: '021 222 7788' },
    ],
    deliveries: [
      { id: 'd1', no: 'DN-0001', date: daysAgo(4), styleId: 's1', customerId: 'k1', qty: 100, vehicle: 'WP CAB-4521', driver: 'Rajendran Kumar', status: 'delivered', by: 'Kamal Silva' },
      { id: 'd2', no: 'DN-0002', date: daysAgo(2), styleId: 's1', customerId: 'k2', qty: 40, vehicle: 'WP CAB-4521', driver: 'Rajendran Kumar', status: 'dispatched', by: 'Kamal Silva' },
    ],
    employees: [
      { id: 'e1', empNo: 'E001', name: 'Chamari Dilrukshi', designation: 'Machine Operator', department: 'Sewing', payType: 'daily', rate: 1800, phone: '077 123 4501', joinDate: `${y - 3}-03-01`, fingerId: '101', active: true },
      { id: 'e2', empNo: 'E002', name: 'Sanduni Madushani', designation: 'Machine Operator', department: 'Sewing', payType: 'daily', rate: 1800, phone: '077 123 4502', joinDate: `${y - 2}-06-15`, fingerId: '102', active: true },
      { id: 'e3', empNo: 'E003', name: 'Kavitha Selvarajah', designation: 'Machine Operator', department: 'Sewing', payType: 'daily', rate: 1800, phone: '077 123 4503', joinDate: `${y - 2}-01-10`, fingerId: '103', active: true },
      { id: 'e4', empNo: 'E004', name: 'Fathima Nusra', designation: 'Machine Operator', department: 'Sewing', payType: 'daily', rate: 1750, phone: '077 123 4504', joinDate: `${y - 1}-02-01`, fingerId: '104', active: true },
      { id: 'e5', empNo: 'E005', name: 'Priyanka Kumari', designation: 'Helper', department: 'Sewing', payType: 'daily', rate: 1400, phone: '077 123 4505', joinDate: `${y - 1}-08-20`, fingerId: '105', active: true },
      { id: 'e6', empNo: 'E006', name: 'Saman Kumara', designation: 'Cutter', department: 'Cutting', payType: 'daily', rate: 2200, phone: '077 123 4506', joinDate: `${y - 4}-05-05`, fingerId: '106', active: true },
      { id: 'e7', empNo: 'E007', name: 'Mohamed Rilwan', designation: 'Cutter', department: 'Cutting', payType: 'daily', rate: 2200, phone: '077 123 4507', joinDate: `${y - 2}-09-12`, fingerId: '107', active: true },
      { id: 'e8', empNo: 'E008', name: 'Nadeeka Sewwandi', designation: 'QC Checker', department: 'Finishing', payType: 'daily', rate: 1700, phone: '077 123 4508', joinDate: `${y - 2}-11-01`, fingerId: '108', active: true },
      { id: 'e9', empNo: 'E009', name: 'Thushara Pradeep', designation: 'Ironer', department: 'Finishing', payType: 'daily', rate: 1600, phone: '077 123 4509', joinDate: `${y - 1}-04-18`, fingerId: '109', active: true },
      { id: 'e10', empNo: 'E010', name: 'Vijitha Kanthi', designation: 'Packer', department: 'Packing', payType: 'daily', rate: 1500, phone: '077 123 4510', joinDate: `${y - 1}-07-07`, fingerId: '110', active: true },
      { id: 'e11', empNo: 'E011', name: 'Rajendran Kumar', designation: 'Driver', department: 'Delivery', payType: 'monthly', rate: 55000, phone: '077 123 4511', joinDate: `${y - 3}-10-01`, fingerId: '111', active: true },
      { id: 'e12', empNo: 'E012', name: 'Anusha Kumari', designation: 'HR Officer', department: 'Admin', payType: 'monthly', rate: 65000, phone: '077 123 4512', joinDate: `${y - 3}-01-15`, fingerId: '112', active: true },
    ],
    attendance,
    leaves: [
      { id: 'l1', empId: 'e5', from: daysAgo(3), to: daysAgo(3), type: 'sick', reason: 'Fever', status: 'approved' },
      { id: 'l2', empId: 'e9', from: daysAgo(-2), to: daysAgo(-3), type: 'casual', reason: 'Family function', status: 'pending' },
    ],
    holidays: [
      { id: 'h1', date: `${y}-02-04`, name: 'Independence Day', type: 'public' },
      { id: 'h2', date: `${y}-04-13`, name: 'Day prior to Sinhala & Tamil New Year', type: 'public' },
      { id: 'h3', date: `${y}-04-14`, name: 'Sinhala & Tamil New Year', type: 'public' },
      { id: 'h4', date: `${y}-05-01`, name: 'May Day', type: 'public' },
      { id: 'h5', date: `${y}-12-25`, name: 'Christmas Day', type: 'public' },
    ],
    suppliers: [
      { id: 'p1', code: 'SUP-001', name: 'Pettah Textiles', type: 'fabric', contact: 'Mr. Faizal', phone: '011 243 5566', address: '112 Main Street, Colombo 11', note: '', active: true },
      { id: 'p2', code: 'SUP-002', name: 'Lanka Fabric House', type: 'fabric', contact: 'Mr. Jayantha', phone: '011 232 7788', address: '45 Keyzer Street, Colombo 11', note: '', active: true },
      { id: 'p3', code: 'SUP-003', name: 'Kandy Fabric Centre', type: 'fabric', contact: 'Mrs. Kumari', phone: '081 223 4455', address: '18 Colombo Street, Kandy', note: '', active: true },
      { id: 'p4', code: 'SUP-004', name: 'Colombo Button & Zip Centre', type: 'accessory', contact: 'Mr. Rizvi', phone: '011 244 9900', address: '27 Second Cross Street, Colombo 11', note: '', active: true },
      { id: 'p5', code: 'SUP-005', name: 'Nimali Sewing Centre', type: 'outwork', contact: 'Mrs. Nimali', phone: '077 456 7812', address: 'Kandy Road, Kadawatha', note: 'Sewing', active: true },
      { id: 'p6', code: 'SUP-006', name: 'Ruwan Embroidery Works', type: 'outwork', contact: 'Mr. Ruwan', phone: '071 334 2290', address: 'High Level Road, Maharagama', note: 'Embroidery', active: true },
    ],
    outJobs: [
      { id: 'o1', no: 'OW-0001', date: daysAgo(3), supplierId: 'p6', styleId: 's2', color: 'Beige', work: 'Embroidery', fromStage: 'line', toStage: 'line', qty: 20, rate: 45, dueDate: daysAgo(1), remark: 'Pocket logo', by: 'Dilani Jayasinghe' },
      { id: 'o2', no: 'OW-0002', date: daysAgo(1), supplierId: 'p5', styleId: 's3', color: 'Maroon', work: 'Sewing', fromStage: 'cutting', toStage: 'finishing', qty: 40, rate: 180, dueDate: daysAgo(-4), remark: '', by: 'Sunil Fernando' },
    ],
    outReturns: [
      { id: 'q1', jobId: 'o1', date: daysAgo(1), good: 12, damaged: 1, remark: '1 piece needle damage', by: 'Dilani Jayasinghe' },
    ],
    advances: [{ id: 'v1', empId: 'e6', date: daysAgo(5), amount: 5000, note: 'Salary advance', by: 'Anusha Kumari' }],
  };

  // Activity log for the demo entries above, so the "who did it" page is not empty.
  const logs: LogEntry[] = [];
  const push = (by: string | undefined, date: string, time: string, k: keyof DB, item: any, mode: 'add' | 'update' = 'add', patch?: any) => {
    const u = db.users.find((x) => x.name === by);
    const d = u && describe(k, item, db, mode, patch);
    if (u && d) logs.push({ id: 'g' + logs.length, at: new Date(`${date}T${time}:00`).toISOString(), user: u.name, role: u.role, ...d });
  };
  db.txns.filter((t) => !t.auto).forEach((t) => push(t.by, t.date, '09:10', 'txns', t));
  db.styles.forEach((s) => push(s.createdBy, s.createdAt, '10:00', 'styles', s));
  db.cuts.forEach((c) => push(c.by, c.date, '11:30', 'cuts', c));
  db.moves.forEach((m) => {
    push(m.by, m.date, '16:30', 'moves', m);
    const receiver = { line: 'Tharshini Rajan', finishing: 'Fathima Rizna', packing: 'Fathima Rizna', store: 'Kamal Silva', cutting: '' }[m.to];
    if (m.received != null) { m.receivedBy = receiver; push(receiver, m.date, '16:50', 'moves', m, 'update', { received: m.received }); }
  });
  db.rejects.forEach((r) => push(r.by, r.date, '15:00', 'rejects', r));
  db.deliveries.forEach((d) => push(d.by, d.date, '08:40', 'deliveries', d));
  db.advances.forEach((a) => push(a.by, a.date, '12:15', 'advances', a));
  db.outJobs.forEach((j) => push(j.by, j.date, '14:00', 'outJobs', j));
  db.outReturns.forEach((r) => push(r.by, r.date, '14:30', 'outReturns', r));
  logs.sort((a, b) => a.at.localeCompare(b.at));

  return { ...db, logs };
}
