import { useState } from 'react';
import { ChevronRight, ImagePlus, Pencil, Plus, Shirt, Trash2, X } from 'lucide-react';
import { useStore } from '../store';
import { useT, type K } from '../i18n';
import { useCan, useUser } from '../hooks';
import { STAGES, cutWastage, jobStats, shortage, stageStats, stock } from '../lib/calc';
import { fileToDataUrl, q, sum, today } from '../lib/util';
import type { Style } from '../types';
import { Badge, Btn, Card, ErrorMsg, Field, Grid, Input, Modal, Num, PageHeader, Select } from '../components/ui';

const blank = (): Style => ({
  id: '', styleNo: '', name: '', category: '', photos: [], colors: [], sizes: [], lengthIn: 0, widthIn: 0,
  fabricId: '', consumption: 0, bom: [], labour: 0, overhead: 0, other: 0, profitPct: 20, createdBy: '', createdAt: today(),
});
const list = (v: string) => v.split(',').map((x) => x.trim()).filter(Boolean);

/** End-to-end view of one style: where every cut piece is right now. */
export function StyleTracker({ styleId }: { styleId: string }) {
  const s = useStore();
  const t = useT();
  const cut = stageStats(s, 'cutting', styleId).inQ;
  const delivered = stageStats(s, 'store', styleId).outQ;
  const cells = [...STAGES.map((st) => ({ k: ('st_' + st) as K, v: stageStats(s, st, styleId).bal })), { k: 'st_delivered' as K, v: delivered }];
  const short = shortage(s, styleId);
  const js = s.outJobs.filter((j) => j.styleId === styleId).map((j) => jobStats(s, j));
  const rej = sum(STAGES, (st) => stageStats(s, st, styleId).rej) + sum(js, (x) => x.damaged);
  const outside = sum(js, (x) => x.bal);
  return (
    <div>
      <div className="flex items-stretch gap-1 overflow-x-auto pb-1">
        {cells.map((c, i) => (
          <div key={c.k} className="flex items-center gap-1">
            <div className={`min-w-[5.5rem] rounded-lg px-2.5 py-2 text-center ${i === cells.length - 1 ? 'bg-emerald-50' : 'bg-stone-100'}`}>
              <p className="text-[11px] font-semibold text-stone-500">{t(c.k)}</p>
              <p className="text-lg font-extrabold text-ink-900">{q(c.v)}</p>
            </div>
            {i < cells.length - 1 && <ChevronRight size={14} className="shrink-0 text-stone-400" />}
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-stone-500">
        {t('cut_total_cut')}: <b className="text-ink-900">{q(cut)}</b> · {t('rejects')}: <b className="text-ink-900">{q(rej)}</b> · {t('sb_shortage')}:{' '}
        <b className={short ? 'text-red-600' : 'text-ink-900'}>{q(short)}</b>
        {js.length > 0 && <> · {t('ow_with')}: <b className="text-ink-900">{q(outside)}</b></>}
      </p>
    </div>
  );
}

export default function Styles() {
  const s = useStore();
  const t = useT();
  const user = useUser();
  const edit = useCan('styles');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState<Style | null>(null);
  const [colorsTxt, setColorsTxt] = useState('');
  const [sizesTxt, setSizesTxt] = useState('');
  const [detail, setDetail] = useState<Style | null>(null);
  const [err, setErr] = useState('');

  const open = (st: Style) => {
    setErr('');
    setForm(st);
    setColorsTxt(st.colors.join(', '));
    setSizesTxt(st.sizes.join(', '));
  };
  const save = () => {
    if (!form) return;
    const styleNo = form.styleNo.trim();
    if (!styleNo || !form.name || !form.fabricId) return setErr(t('required_err'));
    if (s.styles.some((x) => x.styleNo === styleNo && x.id !== form.id)) return setErr(t('sty_dup'));
    const data = { ...form, styleNo, colors: list(colorsTxt), sizes: list(sizesTxt) };
    if (form.id) s.update('styles', form.id, data);
    else s.add('styles', { ...data, id: undefined, createdBy: user.name, createdAt: today() });
    setForm(null);
  };
  const addPhotos = async (files: FileList | null) => {
    if (!files || !form) return;
    const urls = await Promise.all(Array.from(files).slice(0, 4).map((f) => fileToDataUrl(f)));
    setForm((f) => (f ? { ...f, photos: [...f.photos, ...urls].slice(0, 6) } : f));
  };

  const rows = s.styles.filter((x) => `${x.styleNo} ${x.name} ${x.category}`.toLowerCase().includes(search.toLowerCase()));
  const fab = (id: string) => s.fabrics.find((f) => f.id === id);

  // Fabric summary for the style shown in the detail popup
  const dCuts = detail ? s.cuts.filter((c) => c.styleId === detail.id) : [];
  const dFab = detail ? fab(detail.fabricId) : undefined;

  return (
    <>
      <PageHeader help="styles"
        title={t('m_styles')} sub={t('sty_one_design')}
        actions={edit ? <Btn onClick={() => open(blank())}><Plus size={19} />{t('sty_add')}</Btn> : <Badge>{t('sty_no_perm')}</Badge>}
      />
      <Input placeholder={t('search')} value={search} onChange={(e) => setSearch(e.target.value)} className="mb-4 sm:max-w-xs" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rows.map((st) => {
          const f = fab(st.fabricId);
          return (
            <div key={st.id} className="overflow-hidden rounded-xl border border-stone-200 bg-white">
              <button className="block w-full" onClick={() => setDetail(st)}>
                {st.photos[0] ? (
                  <img src={st.photos[0]} alt={st.name} className="h-40 w-full object-cover" />
                ) : (
                  <div className="flex h-40 items-center justify-center bg-stone-100 text-stone-300"><Shirt size={48} /></div>
                )}
              </button>
              <div className="p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-brand-600">{t('style_no')} {st.styleNo}</p>
                    <p className="font-bold text-ink-900">{st.name}</p>
                  </div>
                  <Badge>{st.category}</Badge>
                </div>
                <p className="mt-1 text-xs text-stone-500">{f ? `${f.name} · ${st.consumption} ${f.unit}/${t('pcs')}` : ''}</p>
                <p className="mt-1 text-xs text-stone-500">{st.colors.join(', ')} · {st.sizes.join(' / ')}</p>
                <div className="mt-3 flex gap-2">
                  <Btn small variant="soft" className="flex-1" onClick={() => setDetail(st)}>{t('sty_tracker')}</Btn>
                  {edit && <Btn small variant="ghost" onClick={() => open(st)}><Pencil size={15} />{t('edit')}</Btn>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {!rows.length && <p className="py-10 text-center text-stone-400">{t('no_data')}</p>}

      {/* Add / edit style */}
      <Modal
        open={!!form} onClose={() => setForm(null)} wide title={form?.id ? t('sty_edit') : t('sty_add')}
        footer={
          <>
            {form?.id && !s.cuts.some((c) => c.styleId === form.id) && (
              <Btn variant="danger" className="mr-auto" onClick={() => { if (confirm(t('confirm_delete'))) { s.remove('styles', form.id); setForm(null); } }}><Trash2 size={14} />{t('delete')}</Btn>
            )}
            <Btn variant="ghost" onClick={() => setForm(null)}>{t('cancel')}</Btn>
            <Btn onClick={save}>{t('save')}</Btn>
          </>
        }
      >
        {form && (
          <>
            <Grid>
              <Field label={t('style_no')}><Input value={form.styleNo} onChange={(e) => setForm({ ...form, styleNo: e.target.value })} placeholder="1031" /></Field>
              <Field label={t('name')}><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
              <Field label={t('category')}><Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Frock" /></Field>
              <Field label={t('fabric')}>
                <Select value={form.fabricId} onChange={(e) => setForm({ ...form, fabricId: e.target.value })}>
                  <option value="">{t('select')}</option>
                  {s.fabrics.map((f) => <option key={f.id} value={f.id}>{f.name} · {f.color}</option>)}
                </Select>
              </Field>
              <Field label={`${t('sty_cons')} (${fab(form.fabricId)?.unit || 'yd'})`}><Num value={form.consumption} onChange={(n) => setForm({ ...form, consumption: n })} /></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label={t('sty_length')}><Num value={form.lengthIn} onChange={(n) => setForm({ ...form, lengthIn: n })} /></Field>
                <Field label={t('sty_width')}><Num value={form.widthIn} onChange={(n) => setForm({ ...form, widthIn: n })} /></Field>
              </div>
              <Field label={t('colors')} hint={t('sty_colors_hint')}><Input value={colorsTxt} onChange={(e) => setColorsTxt(e.target.value)} placeholder="Blue, White" /></Field>
              <Field label={t('sizes')} hint={t('sty_colors_hint')}><Input value={sizesTxt} onChange={(e) => setSizesTxt(e.target.value)} placeholder="S, M, L, XL" /></Field>
            </Grid>

            <p className="mb-1 mt-4 text-xs font-semibold text-stone-600">{t('sty_photos')}</p>
            <div className="flex flex-wrap gap-2">
              {form.photos.map((p, i) => (
                <div key={i} className="relative">
                  <img src={p} alt="" className="h-20 w-20 rounded-lg border border-stone-200 object-cover" />
                  <button onClick={() => setForm({ ...form, photos: form.photos.filter((_, j) => j !== i) })} className="absolute -right-1.5 -top-1.5 rounded-full bg-ink-900 p-0.5 text-white" aria-label={t('delete')}><X size={15} /></button>
                </div>
              ))}
              <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-stone-300 text-stone-400 hover:border-brand-500 hover:text-brand-500">
                <ImagePlus size={20} />
                <span className="mt-0.5 text-[10px] font-semibold">{t('sty_add_photo')}</span>
                <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => addPhotos(e.target.files)} />
              </label>
            </div>

            <p className="mb-1 mt-4 text-xs font-semibold text-stone-600">{t('sty_bom')}</p>
            <div className="space-y-2">
              {form.bom.map((b, i) => (
                <div key={i} className="flex gap-2">
                  <Select value={b.accessoryId} onChange={(e) => setForm({ ...form, bom: form.bom.map((x, j) => (j === i ? { ...x, accessoryId: e.target.value } : x)) })}>
                    <option value="">{t('select')}</option>
                    {s.accessories.map((a) => <option key={a.id} value={a.id}>{a.name} ({a.unit})</option>)}
                  </Select>
                  <Num className="!w-24" value={b.qty} onChange={(n) => setForm({ ...form, bom: form.bom.map((x, j) => (j === i ? { ...x, qty: n } : x)) })} />
                  <Btn variant="ghost" onClick={() => setForm({ ...form, bom: form.bom.filter((_, j) => j !== i) })} aria-label={t('delete')}><X size={14} /></Btn>
                </div>
              ))}
              <Btn small variant="ghost" onClick={() => setForm({ ...form, bom: [...form.bom, { accessoryId: '', qty: 1 }] })}><Plus size={15} />{t('sty_add_bom')}</Btn>
            </div>
          </>
        )}
        <ErrorMsg>{err}</ErrorMsg>
      </Modal>

      {/* Style detail / tracker */}
      <Modal open={!!detail} onClose={() => setDetail(null)} wide title={detail ? `${t('style_no')} ${detail.styleNo} · ${detail.name}` : ''}>
        {detail && (
          <div className="space-y-4">
            {detail.photos.length > 0 && (
              <div className="flex gap-2 overflow-x-auto">
                {detail.photos.map((p, i) => <img key={i} src={p} alt="" className="h-36 rounded-lg border border-stone-200 object-cover" />)}
              </div>
            )}
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:grid-cols-3">
              <p><span className="text-stone-500">{t('category')}:</span> <b>{detail.category}</b></p>
              <p><span className="text-stone-500">{t('colors')}:</span> <b>{detail.colors.join(', ')}</b></p>
              <p><span className="text-stone-500">{t('sizes')}:</span> <b>{detail.sizes.join(', ')}</b></p>
              <p><span className="text-stone-500">{t('sty_length')}:</span> <b>{detail.lengthIn}"</b></p>
              <p><span className="text-stone-500">{t('sty_width')}:</span> <b>{detail.widthIn}"</b></p>
              <p><span className="text-stone-500">{t('sty_created_by')}:</span> <b>{detail.createdBy}</b></p>
            </div>
            <Card title={t('sty_tracker')}><StyleTracker styleId={detail.id} /></Card>
            <Card title={`${t('sty_fabric_summary')}${dFab ? ` · ${dFab.name} (${dFab.color})` : ''}`}>
              <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-5">
                {[
                  [t('sty_fab_issued'), sum(dCuts, (c) => c.fabricIssued)],
                  [t('sty_fab_used'), sum(dCuts, (c) => c.fabricUsed)],
                  [t('sty_fab_returned'), sum(dCuts, (c) => c.returned)],
                  [t('sty_fab_wastage'), sum(dCuts, cutWastage)],
                  [t('sty_fab_store'), dFab ? stock(s.txns, 'fabric', dFab.id).qty : 0],
                ].map(([l, v]) => (
                  <div key={l as string}>
                    <p className="text-xs text-stone-500">{l}</p>
                    <p className="font-bold text-ink-900">{q(v as number)} {dFab?.unit}</p>
                  </div>
                ))}
              </div>
            </Card>
            {detail.bom.length > 0 && (
              <Card title={t('sty_bom')}>
                <ul className="divide-y divide-stone-100 text-sm">
                  {detail.bom.map((b, i) => {
                    const a = s.accessories.find((x) => x.id === b.accessoryId);
                    if (!a) return null;
                    const need = sum(dCuts, (c) => c.cutQty) * b.qty;
                    const given = sum(s.txns.filter((x) => x.kind === 'accessory' && x.itemId === a.id && x.styleId === detail.id && x.type === 'out'), (x) => x.qty);
                    return (
                      <li key={i} className="py-2.5">
                        <p className="font-bold text-ink-900">{a.name} <span className="font-normal text-stone-600">× {b.qty} {a.unit}</span></p>
                        <p className="mt-0.5 flex flex-wrap gap-x-4 text-sm text-stone-600">
                          <span>{t('sty_needed')}: <b className="text-ink-900">{q(need)}</b></span>
                          <span>{t('issued')}: <b className="text-ink-900">{q(given)}</b></span>
                          <span>{t('sty_to_issue')}: <b className={need - given > 0 ? 'text-red-700' : 'text-emerald-700'}>{q(Math.max(0, need - given))}</b></span>
                          <span>{t('in_stock')}: <b className="text-ink-900">{q(stock(s.txns, 'accessory', a.id).qty)} {a.unit}</b></span>
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
