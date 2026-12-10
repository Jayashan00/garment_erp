import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useStore } from '../store';
import { useT } from '../i18n';
import { useCan } from '../hooks';
import { LangSwitch } from '../components/Layout';
import { Badge, Btn, Card, Field, Grid, Input, Num, PageHeader } from '../components/ui';

export default function SettingsPage() {
  const s = useStore();
  const t = useT();
  const edit = useCan('settings');
  const [f, setF] = useState(s.settings);
  const [saved, setSaved] = useState(false);
  const set = (p: Partial<typeof f>) => { setSaved(false); setF({ ...f, ...p }); };

  return (
    <>
      <PageHeader help="settings" title={t('m_settings')} actions={!edit ? <Badge>{t('view_only')}</Badge> : undefined} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title={t('set_company')}>
          <Field label={t('set_company')}><Input value={f.company} disabled={!edit} onChange={(e) => set({ company: e.target.value })} /></Field>
          <p className="mb-1 mt-4 text-xs font-semibold text-stone-600">{t('language')}</p>
          <div className="inline-block"><LangSwitch /></div>
        </Card>
        <Card title={t('set_payroll_rules')}>
          <Grid>
            <Field label={t('set_work_hours')}><Num value={f.workHours} disabled={!edit} onChange={(n) => set({ workHours: n })} /></Field>
            <Field label={t('set_break')}><Num value={f.breakMins} disabled={!edit} onChange={(n) => set({ breakMins: n })} /></Field>
            <Field label={t('set_ot_mult')}><Num value={f.otMultiplier} disabled={!edit} onChange={(n) => set({ otMultiplier: n })} /></Field>
            <Field label={t('set_epf_emp')}><Num value={f.epfEmp} disabled={!edit} onChange={(n) => set({ epfEmp: n })} /></Field>
            <Field label={t('set_epf_co')}><Num value={f.epfCo} disabled={!edit} onChange={(n) => set({ epfCo: n })} /></Field>
            <Field label={t('set_etf')}><Num value={f.etf} disabled={!edit} onChange={(n) => set({ etf: n })} /></Field>
          </Grid>
        </Card>
      </div>
      {edit && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Btn onClick={() => { s.setSettings({ ...f, workHours: f.workHours || 8 }); setSaved(true); }}>{t('save')}</Btn>
          {saved && <span className="text-sm font-semibold text-emerald-700">{t('set_saved')}</span>}
          <Btn variant="danger" className="sm:ml-auto" onClick={() => { if (confirm(t('set_reset_confirm'))) { s.reset(); setF(useStore.getState().settings); } }}><RotateCcw size={15} />{t('set_reset')}</Btn>
        </div>
      )}
    </>
  );
}
