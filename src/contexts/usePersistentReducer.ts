import { useEffect } from 'react';

/** خواندن یک‌باره‌ی امن از localStorage (خطا یا JSON خراب ← undefined) */
export function readStorage(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}

export function writeStorage(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* حافظه غیرفعال یا پر است؛ نادیده گرفته می‌شود */
  }
}

/**
 * hydrate را یک بار اجرا می‌کند و تا زمانی که hydrated=true نشده چیزی نمی‌نویسد.
 * این الگو در StrictMode هم داده‌ی ذخیره‌شده را پاک نمی‌کند.
 */
export function usePersistence(key: string, hydrated: boolean, value: unknown, onLoad: (raw: unknown) => void): void {
  useEffect(() => {
    onLoad(readStorage(key));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  useEffect(() => {
    if (hydrated) writeStorage(key, value);
  }, [key, hydrated, value]);
}
