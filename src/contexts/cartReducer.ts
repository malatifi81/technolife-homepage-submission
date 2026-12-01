import type { CartLine } from '@/types';

export const MAX_QTY = 10;

export interface CartState {
  lines: CartLine[];
  hydrated: boolean;
}
export type CartAction =
  | { type: 'ADD'; id: string }
  | { type: 'INC'; id: string }
  | { type: 'DEC'; id: string }
  | { type: 'REMOVE'; id: string }
  | { type: 'CLEAR' }
  | { type: 'HYDRATE'; raw: unknown };

export const initialCart: CartState = { lines: [], hydrated: false };

/** محدودیت تعداد هر کالا: min(موجودی، ۱۰)؛ کالای ناشناس یا ناموجود = ۰ */
export type StockLimit = (id: string) => number;

/** داده‌ی ذخیره‌شده را اعتبارسنجی می‌کند: شناسه‌ی ناشناس، تعداد نامعتبر و تکراری حذف می‌شود */
export function sanitizeLines(raw: unknown, limitOf: StockLimit): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: CartLine[] = [];
  for (const item of raw) {
    if (typeof item !== 'object' || item === null) continue;
    const { id, qty } = item as Record<string, unknown>;
    if (typeof id !== 'string' || seen.has(id)) continue;
    if (typeof qty !== 'number' || !Number.isInteger(qty) || qty < 1) continue;
    const max = limitOf(id);
    if (max < 1) continue;
    seen.add(id);
    out.push({ id, qty: Math.min(qty, max) });
  }
  return out;
}

export function createCartReducer(limitOf: StockLimit) {
  return function cartReducer(state: CartState, action: CartAction): CartState {
    const set = (lines: CartLine[]): CartState => ({ ...state, lines });
    switch (action.type) {
      case 'ADD': {
        const max = limitOf(action.id);
        if (max < 1) return state;
        const found = state.lines.find((l) => l.id === action.id);
        if (!found) return set([...state.lines, { id: action.id, qty: 1 }]);
        return set(state.lines.map((l) => (l === found ? { ...l, qty: Math.min(max, l.qty + 1) } : l)));
      }
      case 'INC':
        return set(
          state.lines.map((l) => (l.id === action.id ? { ...l, qty: Math.min(limitOf(l.id), l.qty + 1) } : l)),
        );
      case 'DEC':
        return set(
          state.lines.flatMap((l) => (l.id !== action.id ? [l] : l.qty <= 1 ? [] : [{ ...l, qty: l.qty - 1 }])),
        );
      case 'REMOVE':
        return set(state.lines.filter((l) => l.id !== action.id));
      case 'CLEAR':
        return set([]);
      case 'HYDRATE':
        return { lines: sanitizeLines(action.raw, limitOf), hydrated: true };
      default:
        return state;
    }
  };
}
