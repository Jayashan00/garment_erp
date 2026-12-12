import type { DB } from '../types';

type Coll = keyof DB;
type Mode = 'add' | 'update' | 'delete';
export interface LogInfo { area: string; action: string; detail: string }

/**
 * Turns a data change into one line for the activity log:
 * which area it belongs to, what was done, and a short description.
 * `area` is a module name and `action` is a translation key, so the log reads in all three languages.
 */
export function describe(k: Coll, item: any, db: Omit<DB, 'logs'>, mode: Mode, patch?: any): LogInfo | null {
  const style = (id: string) => db.styles.find((x) => x.id === id)?.styleNo || '';
  const emp = (id: string) => db.employees.find((x) => x.id === id)?.name || '';
  const generic = mode === 'add' ? 'log_add' : mode === 'update' ? 'log_update' : 'log_delete';
  const out = (area: string, detail: string, action = generic): LogInfo => ({ area, action: mode === 'delete' ? 'log_delete' : action, detail });

  switch (k) {
    case 'txns': {
      const it = (item.kind === 'fabric' ? db.fabrics : db.accessories).find((x) => x.id === item.itemId);
      const act = ({ in: 'inv_in', out: 'inv_out_t', return: 'inv_return', adjust: 'inv_adjust_t' } as Record<string, string>)[item.type];
      const sign = item.type === 'out' ? '−' : item.qty < 0 ? '' : '+';
      return out(item.kind === 'fabric' ? 'fabric' : 'accessories', `${it?.name || ''} · ${sign}${item.qty} ${it?.unit || ''}${item.styleId ? ' · ' + style(item.styleId) : ''}`, act);
    }
    case 'fabrics': return out('fabric', `${item.code} · ${item.name}`);
    case 'accessories': return out('accessories', `${item.code} · ${item.name}`);
    case 'styles': return out('styles', `${item.styleNo} · ${item.name}`);
    case 'cuts': return out('cutting', `${item.no} · ${style(item.styleId)} · ${item.cutQty}`);
    case 'moves':
      if (mode === 'update') {
        if (!patch || !('received' in patch)) return null;
        return out(item.to, `${style(item.styleId)} · ${item.received} / ${item.qty}`, 'sb_confirm');
      }
      return out(item.from, `${style(item.styleId)} · ${item.qty}${item.line ? ' · ' + item.line : ''}`, 'sent');
    case 'rejects': return out(item.stage, `${style(item.styleId)} · ${item.qty}${item.reason ? ' · ' + item.reason : ''}`, 'rejects');
    case 'customers': return out('delivery', item.name);
    case 'deliveries': {
      const c = db.customers.find((x) => x.id === item.customerId);
      const delivered = mode === 'update' && patch?.status === 'delivered';
      return out('delivery', `${item.no} · ${style(item.styleId)} · ${item.qty} → ${c?.name || ''}`, delivered ? 'del_delivered' : mode === 'add' ? 'del_dispatched' : generic);
    }
    case 'employees': return out('employees', `${item.empNo} · ${item.name}`);
    case 'attendance': return out('attendance', `${emp(item.empId)} · ${item.date} · ${item.in}${item.out ? '–' + item.out : ''}`);
    case 'leaves': {
      const act = mode === 'update' && patch?.status ? 'lv_' + patch.status : generic;
      return out('leave', `${emp(item.empId)} · ${item.from} → ${item.to}`, act);
    }
    case 'holidays': return out('leave', `${item.date} · ${item.name}`);
    case 'advances': return out('payroll', `${emp(item.empId)} · Rs. ${item.amount}`);
    case 'users': return out('users', `${item.name} · ${item.username}`);
    case 'suppliers': return out('suppliers', `${item.code} · ${item.name}`);
    case 'outJobs': {
      const sp = db.suppliers.find((x) => x.id === item.supplierId);
      return out('outwork', `${item.no} · ${style(item.styleId)} · ${item.color} · ${item.qty} → ${sp?.name || ''}`, 'ow_given');
    }
    case 'outReturns': {
      const j = db.outJobs.find((x) => x.id === item.jobId);
      return out('outwork', `${j?.no || ''} · ${j ? style(j.styleId) : ''} · ✓ ${item.good}${item.damaged ? ' · ✗ ' + item.damaged : ''}${item.remark ? ' · ' + item.remark : ''}`, 'ow_completed');
    }
    default: return null;
  }
}
