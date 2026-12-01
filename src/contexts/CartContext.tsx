import { createContext, useCallback, useContext, useMemo, useReducer, useState, type ReactNode } from 'react';
import type { Product } from '@/types';
import { maxQtyFor, productById } from '@/data';
import { createCartReducer, initialCart } from './cartReducer';
import { usePersistence } from './usePersistentReducer';
import { useNow } from './ClockContext';
import { effectivePrice } from '@/utils/promo';

export interface CartEntry {
  product: Product;
  qty: number;
}
interface CartCtx {
  entries: CartEntry[];
  count: number;
  subtotal: number;
  qtyOf: (id: string) => number;
  /** آخرین کالای افزوده‌شده؛ برای اعلان صفحه‌خوان */
  lastAdded: { name: string; qty: number } | null;
  add: (id: string) => void;
  remove: (id: string) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  clear: () => void;
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = 'technolife-homepage:cart:v2';
const reducer = createCartReducer(maxQtyFor);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialCart);
  const now = useNow();
  const [lastAdded, setLastAdded] = useState<{ name: string; qty: number } | null>(null);
  usePersistence(KEY, state.hydrated, state.lines, (raw) => dispatch({ type: 'HYDRATE', raw }));

  const entries = useMemo<CartEntry[]>(
    () =>
      state.lines.flatMap((l) => {
        const product = productById(l.id);
        return product ? [{ product, qty: l.qty }] : [];
      }),
    [state.lines],
  );
  const subtotal = useMemo(
    () => entries.reduce((s, e) => s + effectivePrice(e.product, now) * e.qty, 0),
    [entries, now],
  );
  const qtyOf = useCallback((id: string) => state.lines.find((l) => l.id === id)?.qty ?? 0, [state.lines]);

  const value = useMemo<CartCtx>(
    () => ({
      entries,
      count: entries.reduce((n, e) => n + e.qty, 0),
      subtotal,
      qtyOf,
      lastAdded,
      add: (id) => {
        const p = productById(id);
        if (!p || qtyOf(id) >= maxQtyFor(id)) return;
        dispatch({ type: 'ADD', id });
        setLastAdded({ name: p.name, qty: qtyOf(id) + 1 });
      },
      remove: (id) => dispatch({ type: 'REMOVE', id }),
      inc: (id) => dispatch({ type: 'INC', id }),
      dec: (id) => dispatch({ type: 'DEC', id }),
      clear: () => dispatch({ type: 'CLEAR' }),
    }),
    [entries, subtotal, qtyOf, lastAdded],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart(): CartCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart must be used inside CartProvider');
  return c;
}
