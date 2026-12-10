import { useCallback } from 'react';
import type { Lang } from '../types';
import { useStore } from '../store';
import en from './en';
import si from './si';
import ta from './ta';

export type K = keyof typeof en;
const DICT: Record<Lang, Record<K, string>> = { en, si, ta };

export const LANGS: { id: Lang; label: string }[] = [
  { id: 'en', label: 'EN' },
  { id: 'si', label: 'සිං' },
  { id: 'ta', label: 'த' },
];

/** t('key') or t('key', { n: 5 }) – replaces {n} in the text. */
export function useT() {
  const lang = useStore((s) => s.lang);
  return useCallback(
    (k: K, vars?: Record<string, string | number>) => {
      let x = DICT[lang][k] ?? en[k] ?? String(k);
      if (vars) for (const [a, b] of Object.entries(vars)) x = x.replace(`{${a}}`, String(b));
      return x;
    },
    [lang],
  );
}
