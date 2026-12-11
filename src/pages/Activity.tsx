import { useState } from 'react';
import { Download } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { downloadCsv, iso } from '../lib/util';
import { Badge, Btn, Input, PageHeader, Select, Table, type Tone } from '../components/ui';

const fmt = (at: string) => {
  const d = new Date(at);
  return `${iso(d)} ${d.toTimeString().slice(0, 5)}`;
};
const tone = (a: string): Tone =>
  a === 'log_delete' || a === 'rejects' || a === 'lv_rejected' ? 'red'
  : a === 'inv_in' || a === 'sb_confirm' || a === 'del_delivered' || a === 'lv_approved' ? 'green'
  : a === 'inv_out_t' || a === 'sent' || a === 'del_dispatched' ? 'amber' : 'blue';

/** Who did what and when. Every stock entry, cut order, transfer, delivery and HR change is listed here. */
export default function Activity() {
  const s = useStore();
  const t = useT();
  const [user, setUser] = useState('');
  const [area, setArea] = useState('');
  const [search, setSearch] = useState('');

  const users = Array.from(new Set(s.logs.map((l) => l.user))).sort();
  const areas = Array.from(new Set(s.logs.map((l) => l.area)));
  const rows = [...s.logs]
    .sort((a, b) => b.at.localeCompare(a.at))
    .filter((l) => (!user || l.user === user) && (!area || l.area === area) && l.detail.toLowerCase().includes(search.toLowerCase()))
    .slice(0, 300);

  return (
    <>
      <PageHeader
        help="activity" title={t('m_activity')} sub={t('log_sub')}
        actions={
          <Btn variant="ghost" onClick={() => downloadCsv('activity-log', [
            [t('log_time'), t('by'), t('role'), t('log_area'), t('log_action'), t('details')],
            ...rows.map((l) => [fmt(l.at), l.user, t(('role_' + l.role) as K), t(('m_' + l.area) as K), t(l.action as K), l.detail]),
          ])}><Download size={19} />{t('export_csv')}</Btn>
        }
      />
      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Select value={user} onChange={(e) => setUser(e.target.value)}>
          <option value="">{t('by')}: {t('all')}</option>
          {users.map((u) => <option key={u}>{u}</option>)}
        </Select>
        <Select value={area} onChange={(e) => setArea(e.target.value)}>
          <option value="">{t('log_area')}: {t('all')}</option>
          {areas.map((a) => <option key={a} value={a}>{t(('m_' + a) as K)}</option>)}
        </Select>
        <Input placeholder={t('search')} value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <Table
        rows={rows} empty={t('no_data')}
        cols={[
          { h: t('by'), r: (l) => <div><p className="font-bold text-ink-900">{l.user}</p><p className="text-sm text-stone-600">{t(('role_' + l.role) as K)}</p></div> },
          { h: t('log_time'), r: (l) => fmt(l.at) },
          { h: t('log_area'), r: (l) => t(('m_' + l.area) as K) },
          { h: t('log_action'), r: (l) => <Badge tone={tone(l.action)}>{t(l.action as K)}</Badge> },
          { h: t('details'), r: (l) => l.detail, cls: '!whitespace-normal' },
        ]}
      />
    </>
  );
}
