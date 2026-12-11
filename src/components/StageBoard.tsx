import { useMemo, useState } from 'react';
import { AlertTriangle, Check, Send, XCircle } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { useCan, useUser } from '../hooks';
import { nextStage, stageStats } from '../lib/calc';
import { q, today } from '../lib/util';
import type { Move, Stage } from '../types';
import { Badge, Btn, Card, ErrorMsg, Field, Grid, Input, Modal, Num, Select, Stat, StatGrid, Table } from './ui';

/**
 * One board per production stage. Pieces arrive from the previous stage (and must be
 * confirmed by count), leave to the next stage, and rejects are written off here.
 * Balance = received − sent − rejects, so nothing can go missing without showing up.
 */
export default function StageBoard({ stage }: { stage: Stage }) {
  const s = useStore();
  const t = useT();
  const user = useUser();
  const edit = useCan(stage);
  const nxt = nextStage(stage);
  const canSend = edit && !!nxt;
  const canReceive = edit && stage !== 'cutting';

  const [send, setSend] = useState<{ styleId: string; qty: number; date: string; line: string; note: string } | null>(null);
  const [rej, setRej] = useState<{ styleId: string; qty: number; date: string; reason: string } | null>(null);
  const [conf, setConf] = useState<{ m: Move; qty: number } | null>(null);
  const [err, setErr] = useState('');

  const tot = stageStats(s, stage);
  const rows = s.styles.map((st) => ({ st, ...stageStats(s, stage, st.id) })).filter((r) => r.inQ > 0 || r.pending > 0);
  const pend = s.moves.filter((m) => m.to === stage && m.received == null);
  const style = (id: string) => s.styles.find((x) => x.id === id);
  const label = (id: string) => { const st = style(id); return st ? `${st.styleNo} · ${st.name}` : ''; };
  const balOf = (id: string) => stageStats(s, stage, id).bal;

  // Outgoing log (oldest first to work out the balance left after each entry)
  const log = useMemo(() => {
    const run: Record<string, number> = {};
    return s.moves
      .filter((m) => m.from === stage)
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((m) => {
        if (run[m.styleId] == null) {
          const x = stageStats(s, stage, m.styleId);
          run[m.styleId] = x.inQ - x.rej;
        }
        run[m.styleId] -= m.qty;
        return { m, after: run[m.styleId] };
      })
      .reverse();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.moves, s.rejects, s.cuts, stage]);

  const doSend = () => {
    if (!send || !nxt) return;
    if (!send.styleId || !send.qty) return setErr(t('required_err'));
    if (send.qty > balOf(send.styleId)) return setErr(t('sb_exceeds'));
    s.add('moves', { date: send.date, styleId: send.styleId, from: stage, to: nxt, qty: send.qty, received: null, line: send.line || undefined, note: send.note || undefined, by: user.name });
    setSend(null);
  };
  const doRej = () => {
    if (!rej) return;
    if (!rej.styleId || !rej.qty) return setErr(t('required_err'));
    if (rej.qty > balOf(rej.styleId)) return setErr(t('sb_exceeds'));
    s.add('rejects', { ...rej, stage, by: user.name });
    setRej(null);
  };
  const withBal = rows.filter((r) => r.bal > 0);
  const openSend = (styleId = '') => { setErr(''); setSend({ styleId, qty: styleId ? balOf(styleId) : 0, date: today(), line: stage === 'line' ? 'Line 1' : '', note: '' }); };

  return (
    <>
      <StatGrid>
        <Stat label={t('sb_in_total')} value={q(tot.inQ)} hint={tot.pending ? `+${q(tot.pending)} ${t('sb_awaiting')}` : undefined} />
        <Stat label={stage === 'store' ? t('del_total_delivered') : t('sb_out_total')} value={q(tot.outQ)} />
        <Stat label={t('rejects')} value={q(tot.rej)} tone="red" />
        <Stat label={t('balance')} value={`${q(tot.bal)} ${t('pcs')}`} tone="green" />
      </StatGrid>

      {(canSend || edit) && stage !== 'store' && (
        <div className="mb-4 flex flex-wrap gap-2">
          {canSend && nxt && <Btn onClick={() => openSend()} disabled={!withBal.length}><Send size={15} />{t('sb_send_to', { stage: t(('st_' + nxt) as K) })}</Btn>}
          {edit && <Btn variant="ghost" onClick={() => { setErr(''); setRej({ styleId: '', qty: 0, date: today(), reason: '' }); }} disabled={!withBal.length}><XCircle size={15} />{t('sb_reject_add')}</Btn>}
        </div>
      )}

      {stage !== 'cutting' && (
        <Card title={t('sb_incoming')} className="mb-4">
          {!pend.length && <p className="text-sm text-stone-500">{t('sb_no_incoming')}</p>}
          <ul className="divide-y divide-stone-100">
            {pend.map((m) => (
              <li key={m.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-base">
                <div>
                  <p className="font-semibold text-ink-900">{label(m.styleId)}</p>
                  <p className="text-sm text-stone-600">{m.date} · {t(('st_' + m.from) as K)} · {m.by}{m.line ? ` · ${m.line}` : ''}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold">{q(m.qty)} {t('pcs')}</span>
                  {canReceive ? (
                    <Btn small onClick={() => setConf({ m, qty: m.qty })}><Check size={15} />{t('sb_confirm')}</Btn>
                  ) : (
                    <Badge tone="amber">{t('pending')}</Badge>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <h3 className="mb-3 text-lg font-extrabold text-ink-900">{t('sb_by_style')}</h3>
      <Table
        rows={rows} empty={t('no_data')}
        cols={[
          { h: t('style'), r: (r) => <span className="font-semibold text-ink-900">{r.st.styleNo} · {r.st.name}</span> },
          { h: t('received'), right: true, r: (r) => q(r.inQ) },
          { h: stage === 'store' ? t('del_delivered') : t('sent'), right: true, r: (r) => q(r.outQ) },
          { h: t('rejects'), right: true, r: (r) => q(r.rej) },
          { h: t('pending'), right: true, r: (r) => (r.pending ? <Badge tone="amber">{q(r.pending)}</Badge> : '') },
          { h: t('balance'), right: true, r: (r) => <b className={r.bal > 0 ? 'text-ink-900' : 'text-stone-400'}>{q(r.bal)}</b> },
          {
            h: '', r: (r) =>
              canSend && r.bal > 0 && stage !== 'store' ? <Btn small variant="soft" onClick={() => openSend(r.st.id)}><Send size={15} />{nxt ? t('sb_send_to', { stage: t(('st_' + nxt) as K) }) : ''}</Btn> : null,
          },
        ]}
      />
      {stage === 'store' && <p className="mt-2 text-xs text-stone-500">{t('sb_fg_hint')}</p>}

      {stage !== 'store' && (
        <>
          <h3 className="mb-3 mt-8 text-lg font-extrabold text-ink-900">{stage === 'line' ? t('sb_daily_output') : t('sb_log')}</h3>
          <Table
            rows={log} empty={t('no_data')}
            cols={[
              { h: t('date'), r: (r) => r.m.date },
              { h: t('style'), r: (r) => label(r.m.styleId) },
              ...(stage === 'line' || stage === 'cutting' ? [{ h: t('line'), r: (r: (typeof log)[number]) => r.m.line || '' }] : []),
              { h: t('sent'), right: true, r: (r) => <b>{q(r.m.qty)}</b> },
              {
                h: t('received'), right: true,
                r: (r) =>
                  r.m.received == null ? <Badge tone="amber">{t('pending')}</Badge>
                  : r.m.received !== r.m.qty ? <Badge tone="red"><AlertTriangle size={11} className="mr-1" />{q(r.m.received)} ({q(r.m.received - r.m.qty)})</Badge>
                  : <Badge tone="green">{q(r.m.received)} · {t('sb_matched')}</Badge>,
              },
              { h: t('sb_bal_after'), right: true, r: (r) => q(r.after) },
              { h: t('by'), r: (r) => <div><p>{r.m.by}</p>{r.m.receivedBy && <p className="text-sm text-stone-600">{t('received')}: {r.m.receivedBy}</p>}</div> },
              {
                h: '', r: (r) =>
                  edit && r.m.received == null ? <Btn small variant="danger" onClick={() => confirm(t('confirm_delete')) && s.remove('moves', r.m.id)}>{t('delete')}</Btn> : null,
              },
            ]}
          />
        </>
      )}

      {/* Send to next stage */}
      <Modal
        open={!!send} onClose={() => setSend(null)} title={nxt ? t('sb_send_to', { stage: t(('st_' + nxt) as K) }) : ''}
        footer={<><Btn variant="ghost" onClick={() => setSend(null)}>{t('cancel')}</Btn><Btn onClick={doSend}>{t('save')}</Btn></>}
      >
        {send && (
          <Grid>
            <Field label={t('style')} className="sm:col-span-2">
              <Select value={send.styleId} onChange={(e) => setSend({ ...send, styleId: e.target.value, qty: e.target.value ? balOf(e.target.value) : 0 })}>
                <option value="">{t('select')}</option>
                {withBal.map((r) => <option key={r.st.id} value={r.st.id}>{r.st.styleNo} · {r.st.name} ({q(r.bal)})</option>)}
              </Select>
            </Field>
            <Field label={t('qty')} hint={send.styleId ? `${t('balance')}: ${q(balOf(send.styleId))} → ${q(balOf(send.styleId) - send.qty)}` : undefined}>
              <Num value={send.qty} onChange={(n) => setSend({ ...send, qty: n })} />
            </Field>
            <Field label={t('date')}><Input type="date" value={send.date} onChange={(e) => setSend({ ...send, date: e.target.value })} /></Field>
            {(stage === 'line' || stage === 'cutting') && <Field label={t('sb_line_no')}><Input value={send.line} onChange={(e) => setSend({ ...send, line: e.target.value })} placeholder="Line 1" /></Field>}
            <Field label={t('note')}><Input value={send.note} onChange={(e) => setSend({ ...send, note: e.target.value })} /></Field>
          </Grid>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>

      {/* Reject */}
      <Modal
        open={!!rej} onClose={() => setRej(null)} title={t('sb_reject_add')}
        footer={<><Btn variant="ghost" onClick={() => setRej(null)}>{t('cancel')}</Btn><Btn onClick={doRej}>{t('save')}</Btn></>}
      >
        {rej && (
          <Grid>
            <Field label={t('style')} className="sm:col-span-2">
              <Select value={rej.styleId} onChange={(e) => setRej({ ...rej, styleId: e.target.value })}>
                <option value="">{t('select')}</option>
                {withBal.map((r) => <option key={r.st.id} value={r.st.id}>{r.st.styleNo} · {r.st.name} ({q(r.bal)})</option>)}
              </Select>
            </Field>
            <Field label={t('qty')}><Num value={rej.qty} onChange={(n) => setRej({ ...rej, qty: n })} /></Field>
            <Field label={t('date')}><Input type="date" value={rej.date} onChange={(e) => setRej({ ...rej, date: e.target.value })} /></Field>
            <Field label={t('reason')} className="sm:col-span-2"><Input value={rej.reason} onChange={(e) => setRej({ ...rej, reason: e.target.value })} /></Field>
          </Grid>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>

      {/* Confirm receipt */}
      <Modal
        open={!!conf} onClose={() => setConf(null)} title={t('sb_confirm')}
        footer={<><Btn variant="ghost" onClick={() => setConf(null)}>{t('cancel')}</Btn><Btn onClick={() => { if (conf) { s.update('moves', conf.m.id, { received: conf.qty, receivedBy: user.name }); setConf(null); } }}>{t('confirm')}</Btn></>}
      >
        {conf && (
          <>
            <p className="text-sm text-stone-600">{label(conf.m.styleId)} · {t('sent')}: <b className="text-ink-900">{q(conf.m.qty)} {t('pcs')}</b></p>
            <Field label={t('sb_qty_received')} className="mt-3"><Num value={conf.qty} onChange={(n) => setConf({ ...conf, qty: n })} /></Field>
            {conf.qty !== conf.m.qty && (
              <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
                <AlertTriangle size={15} /> {t('sb_shortage')}: {q(conf.m.qty - conf.qty)} {t('pcs')}
              </p>
            )}
          </>
        )}
      </Modal>
    </>
  );
}
