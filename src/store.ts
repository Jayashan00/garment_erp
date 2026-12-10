import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CutOrder, DB, Lang, Settings } from './types';
import { cutTxns } from './lib/calc';
import { uid } from './lib/util';
import { defaultSettings, makeSeed } from './seed';

/**
 * Single data layer for the whole frontend. Everything is kept in the browser
 * (localStorage) so the demo works without a server. When the backend is built,
 * replace the bodies of add / update / remove / saveCut with API calls.
 */
type Coll = keyof DB;

interface Store extends DB {
  settings: Settings;
  userId: string | null;
  lang: Lang;
  showHelp: boolean;
  setShowHelp: (v: boolean) => void;
  add: (k: Coll, item: any) => string;
  update: (k: Coll, id: string, patch: any) => void;
  remove: (k: Coll, id: string) => void;
  saveCut: (c: CutOrder) => void;
  removeCut: (id: string) => void;
  login: (id: string) => void;
  logout: () => void;
  setLang: (l: Lang) => void;
  setSettings: (s: Partial<Settings>) => void;
  reset: () => void;
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      ...makeSeed(),
      settings: defaultSettings,
      userId: null,
      lang: 'en',
      showHelp: true,
      setShowHelp: (showHelp) => set({ showHelp }),
      add: (k, item) => {
        const id = item.id || uid();
        set((s) => ({ [k]: [...(s[k] as any[]), { ...item, id }] }) as any);
        return id;
      },
      update: (k, id, patch) =>
        set((s) => ({ [k]: (s[k] as any[]).map((x) => (x.id === id ? { ...x, ...patch } : x)) }) as any),
      remove: (k, id) => set((s) => ({ [k]: (s[k] as any[]).filter((x) => x.id !== id) }) as any),
      saveCut: (c) =>
        set((s) => ({
          cuts: s.cuts.some((x) => x.id === c.id) ? s.cuts.map((x) => (x.id === c.id ? c : x)) : [...s.cuts, c],
          txns: [...s.txns.filter((t) => !(t.auto && t.ref === c.no)), ...cutTxns(c)],
        })),
      removeCut: (id) => {
        const c = get().cuts.find((x) => x.id === id);
        if (!c) return;
        set((s) => ({
          cuts: s.cuts.filter((x) => x.id !== id),
          txns: s.txns.filter((t) => !(t.auto && t.ref === c.no)),
        }));
      },
      login: (id) => set({ userId: id }),
      logout: () => set({ userId: null }),
      setLang: (lang) => set({ lang }),
      setSettings: (p) => set((s) => ({ settings: { ...s.settings, ...p } })),
      reset: () => set({ ...makeSeed(), settings: defaultSettings }),
    }),
    { name: 'garment-erp-v1' },
  ),
);
