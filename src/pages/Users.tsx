import { useState } from 'react';
import { Eye, Pencil, PencilLine, Plus } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { useCan } from '../hooks';
import { MODULES, ROLES, canEdit, canView } from '../lib/perm';
import type { Role, User } from '../types';
import { Badge, Btn, ErrorMsg, Field, Grid, Input, Modal, PageHeader, Select, Table } from '../components/ui';

export default function UsersPage() {
  const s = useStore();
  const t = useT();
  const edit = useCan('users');
  const [f, setF] = useState<Partial<User> | null>(null);
  const [err, setErr] = useState('');

  const save = () => {
    if (!f) return;
    const username = (f.username || '').trim().toLowerCase();
    if (!f.name || !username || (f.role === 'supplier' && !f.supplierId)) return setErr(t('required_err'));
    if (s.users.some((u) => u.username === username && u.id !== f.id)) return setErr(t('usr_dup'));
    const data = { role: 'line_supervisor', active: true, ...f, username };
    if (f.id) s.update('users', f.id, data);
    else s.add('users', data);
    setF(null);
  };

  return (
    <>
      <PageHeader help="users"
        title={t('m_users')} sub={t('usr_demo_note')}
        actions={edit ? <Btn onClick={() => { setErr(''); setF({ role: 'line_supervisor', active: true }); }}><Plus size={19} />{t('usr_add')}</Btn> : <Badge>{t('view_only')}</Badge>}
      />
      <Table
        rows={s.users} empty={t('no_data')}
        cols={[
          { h: t('name'), r: (u) => <span className="font-semibold text-ink-900">{u.name}</span> },
          { h: t('username'), r: (u) => <span className="font-mono text-xs">{u.username}</span> },
          { h: t('role'), r: (u) => <Badge tone="blue">{t(('role_' + u.role) as K)}</Badge> },
          { h: t('status'), r: (u) => <Badge tone={u.active ? 'green' : 'gray'}>{t(u.active ? 'active' : 'inactive')}</Badge> },
          { h: '', r: (u) => (edit ? <Btn small variant="ghost" onClick={() => { setErr(''); setF(u); }}><Pencil size={15} />{t('edit')}</Btn> : null) },
        ]}
      />

      <h3 className="mb-1 mt-8 text-lg font-extrabold text-ink-900">{t('usr_matrix')}</h3>
      <p className="mb-2 flex flex-wrap items-center gap-3 text-xs text-stone-500">
        <span className="flex items-center gap-1"><Eye size={15} /> {t('usr_can_view')}</span>
        <span className="flex items-center gap-1 text-brand-600"><PencilLine size={15} /> {t('usr_can_edit')}</span>
      </p>
      <div className="w-full max-w-[calc(100vw-2rem)] overflow-x-auto rounded-2xl border border-stone-200 bg-white lg:max-w-none">
        <table className="min-w-full text-xs">
          <thead>
            <tr className="bg-stone-50 text-stone-500">
              <th className="sticky left-0 bg-stone-50 px-3 py-2 text-left font-semibold">{t('role')}</th>
              {MODULES.map((m) => <th key={m} className="whitespace-nowrap px-2 py-2 font-semibold">{t(('m_' + m) as K)}</th>)}
            </tr>
          </thead>
          <tbody>
            {ROLES.map((r) => (
              <tr key={r} className="border-t border-stone-100">
                <td className="sticky left-0 whitespace-nowrap bg-white px-3 py-2 font-semibold text-ink-900">{t(('role_' + r) as K)}</td>
                {MODULES.map((m) => (
                  <td key={m} className="px-2 py-2 text-center">
                    {canEdit(r, m) ? <PencilLine size={14} className="mx-auto text-brand-600" /> : canView(r, m) ? <Eye size={14} className="mx-auto text-stone-400" /> : <span className="text-stone-300">–</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={!!f} onClose={() => setF(null)} title={f?.id ? t('edit') : t('usr_add')}
        footer={<><Btn variant="ghost" onClick={() => setF(null)}>{t('cancel')}</Btn><Btn onClick={save}>{t('save')}</Btn></>}
      >
        {f && (
          <Grid>
            <Field label={t('name')}><Input value={f.name || ''} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
            <Field label={t('username')}><Input value={f.username || ''} autoCapitalize="none" onChange={(e) => setF({ ...f, username: e.target.value })} /></Field>
            <Field label={t('role')}>
              <Select value={f.role} onChange={(e) => setF({ ...f, role: e.target.value as Role })}>
                {ROLES.map((r) => <option key={r} value={r}>{t(('role_' + r) as K)}</option>)}
              </Select>
            </Field>
            {f.role === 'supplier' && (
              <Field label={t('supplier')}>
                <Select value={f.supplierId || ''} onChange={(e) => setF({ ...f, supplierId: e.target.value })}>
                  <option value="">{t('select')}</option>
                  {s.suppliers.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                </Select>
              </Field>
            )}
            <Field label={t('status')}>
              <Select value={f.active ? '1' : '0'} onChange={(e) => setF({ ...f, active: e.target.value === '1' })} disabled={f.id === s.userId}>
                <option value="1">{t('active')}</option>
                <option value="0">{t('inactive')}</option>
              </Select>
            </Field>
          </Grid>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>
    </>
  );
}
