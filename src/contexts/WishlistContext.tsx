import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import { productById } from '@/data';
import { usePersistence } from './usePersistentReducer';

interface State {
  ids: string[];
  hydrated: boolean;
}
type Action = { type: 'TOGGLE'; id: string } | { type: 'HYDRATE'; raw: unknown };

export function wishlistReducer(state: State, action: Action): State {
  if (action.type === 'HYDRATE') {
    const ids = Array.isArray(action.raw)
      ? [...new Set(action.raw.filter((x): x is string => typeof x === 'string' && !!productById(x)))]
      : [];
    return { ids, hydrated: true };
  }
  return state.ids.includes(action.id)
    ? { ...state, ids: state.ids.filter((i) => i !== action.id) }
    : { ...state, ids: [...state.ids, action.id] };
}

interface Ctx {
  count: number;
  has: (id: string) => boolean;
  toggle: (id: string) => void;
}
const WishCtx = createContext<Ctx | null>(null);
const KEY = 'technolife-homepage:wishlist:v1';

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(wishlistReducer, { ids: [], hydrated: false });
  usePersistence(KEY, state.hydrated, state.ids, (raw) => dispatch({ type: 'HYDRATE', raw }));
  const value = useMemo<Ctx>(
    () => ({
      count: state.ids.length,
      has: (id) => state.ids.includes(id),
      toggle: (id) => dispatch({ type: 'TOGGLE', id }),
    }),
    [state.ids],
  );
  return <WishCtx.Provider value={value}>{children}</WishCtx.Provider>;
}
export function useWishlist(): Ctx {
  const c = useContext(WishCtx);
  if (!c) throw new Error('useWishlist must be used inside WishlistProvider');
  return c;
}
