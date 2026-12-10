import { useEffect, useState } from 'react';
import { useStore } from './store';
import { canEdit, type Module } from './lib/perm';

export function useUser() {
  const s = useStore();
  return s.users.find((u) => u.id === s.userId)!;
}
/** True when the signed-in role may add / change records in this module. */
export function useCan(m: Module) {
  const u = useUser();
  return u ? canEdit(u.role, m) : false;
}
/** Re-renders on a timer so live figures (wages earned so far today) keep moving. */
export function useNow(ms = 30000) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}
export function useForm<T>(init: T) {
  const [v, setV] = useState<T>(init);
  const set = <F extends keyof T>(k: F, val: T[F]) => setV((p) => ({ ...p, [k]: val }));
  return { v, set, setV };
}
