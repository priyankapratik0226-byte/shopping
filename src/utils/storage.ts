import type { CartItem } from './offers';

const CART_KEY = 'shopping_store_cart_v1';
const THEME_KEY = 'shopping_store_theme_v1';

export type Theme = 'light' | 'dark';

function getStorage(): Storage | null {
  return typeof window === 'undefined' ? null : window.localStorage;
}

export function loadCartItems(): CartItem[] {
  const storage = getStorage();
  if (!storage) return [];

  try {
    const raw = storage.getItem(CART_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];

    return data.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.productId === 'string' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0,
    );
  } catch {
    return [];
  }
}

export function saveCartItems(items: CartItem[]): void {
  try {
    getStorage()?.setItem(CART_KEY, JSON.stringify(items));
  } catch {
    // ignore quota / private mode errors
  }
}

export function loadTheme(): Theme {
  const storage = getStorage();
  if (!storage) return 'light';

  try {
    const saved = storage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: Theme): void {
  try {
    getStorage()?.setItem(THEME_KEY, theme);
  } catch {
    // ignore storage errors
  }
}
