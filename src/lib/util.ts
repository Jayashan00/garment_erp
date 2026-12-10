export const uid = () => Math.random().toString(36).slice(2, 10);

export const iso = (d: Date) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
};
export const today = () => iso(new Date());
export const daysAgo = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return iso(d);
};
export const nowHM = () => new Date().toTimeString().slice(0, 5);
export const toMin = (hm: string) => {
  const [h, m] = hm.split(':').map(Number);
  return h * 60 + (m || 0);
};

export const num = (n: number, d = 0) =>
  (Number.isFinite(n) ? n : 0).toLocaleString('en-LK', { minimumFractionDigits: d, maximumFractionDigits: d });
/** Quantity with up to 2 decimals, trailing zeros dropped. */
export const q = (n: number) =>
  (Number.isFinite(n) ? n : 0).toLocaleString('en-LK', { maximumFractionDigits: 2 });
export const money = (n: number) => 'Rs. ' + num(n, 2);

export function sum<T>(a: T[], f: (x: T) => number) {
  return a.reduce((s, x) => s + (f(x) || 0), 0);
}

export function downloadCsv(name: string, rows: (string | number)[][]) {
  const csv = rows
    .map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name + '.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}

/** Read an image file and shrink it so photos stay small in browser storage. */
export function fileToDataUrl(file: File, max = 640): Promise<string> {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onerror = reject;
    fr.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k);
        c.height = Math.round(img.height * k);
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', 0.8));
      };
      img.src = fr.result as string;
    };
    fr.readAsDataURL(file);
  });
}
