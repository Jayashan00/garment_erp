import { useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { LangSwitch, Logo } from '../components/Layout';
import { Btn, ErrorMsg, Field, Input } from '../components/ui';

const FLOW: K[] = ['m_fabric', 'm_cutting', 'm_line', 'm_finishing', 'm_packing', 'm_store', 'm_delivery'];

export default function Login() {
  const s = useStore();
  const t = useT();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const submit = () => {
    const u = s.users.find((x) => x.active && x.username === username.trim().toLowerCase());
    if (!u || password !== 'demo') return setErr(t('login_err'));
    s.login(u.id);
  };

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-2">
      <div className="flex flex-col justify-between bg-ink-900 p-6 text-white sm:p-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Logo />
            <span className="text-lg font-extrabold">{t('app_name')}</span>
          </div>
          <LangSwitch dark />
        </div>
        <div className="py-8 lg:py-0">
          <h1 className="max-w-md text-2xl font-extrabold leading-snug sm:text-4xl">{t('login_title')}</h1>
          <p className="mt-3 max-w-md text-sm text-white/70 sm:text-base">{t('login_sub')}</p>
          <div className="mt-6 flex flex-wrap items-center gap-1.5">
            {FLOW.map((k, i) => (
              <span key={k} className="flex items-center gap-1.5">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">{t(k)}</span>
                {i < FLOW.length - 1 && <ChevronRight size={14} className="text-brand-500" />}
              </span>
            ))}
          </div>
        </div>
        <p className="hidden text-xs text-white/40 lg:block">{s.settings.company}</p>
      </div>

      <div className="flex items-center justify-center p-4 sm:p-10">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-stone-200 bg-white p-5">
            <h2 className="text-lg font-bold text-ink-900">{t('sign_in')}</h2>
            <div className="mt-3 space-y-3">
              <Field label={t('username')}><Input value={username} onChange={(e) => setUsername(e.target.value)} autoCapitalize="none" /></Field>
              <Field label={t('password')}>
                <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submit()} />
              </Field>
            </div>
            <ErrorMsg>{err}</ErrorMsg>
            <Btn className="mt-4 w-full" onClick={submit}>{t('sign_in')} <ArrowRight size={19} /></Btn>
          </div>

          <p className="mb-2 mt-6 text-sm font-bold text-ink-900">{t('login_pick')}</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {s.users.filter((u) => u.active).map((u) => (
              <button
                key={u.id} onClick={() => s.login(u.id)}
                className="rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-left transition hover:border-brand-500 hover:bg-brand-50"
              >
                <p className="text-sm font-bold text-ink-900">{t(('role_' + u.role) as K)}</p>
                <p className="text-xs text-stone-500">{u.name} · {u.username}</p>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-stone-500">{t('login_demo_note')}</p>
        </div>
      </div>
    </div>
  );
}
