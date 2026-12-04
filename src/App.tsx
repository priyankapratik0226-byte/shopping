import { useEffect, useState } from 'react';
import { useAppSelector } from './app/hooks';
import { BillSummary } from './components/BillSummary';
import { Cart } from './components/Cart';
import { ProductList } from './components/ProductList';
import { ShopShutter } from './components/ShopShutter';
import { selectCartTotalCount } from './features/cart/cartSlice';
import { loadTheme, saveTheme, type Theme } from './utils/storage';

export function App() {
  const totalCount = useAppSelector(selectCartTotalCount);
  const [theme, setTheme] = useState<Theme>(loadTheme);
  const [isShutterOpen, setIsShutterOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <ShopShutter
        isOpen={isShutterOpen}
        onOpen={() => setIsShutterOpen(true)}
      />

      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight">Shopping Store</h1>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {totalCount} {totalCount === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsShutterOpen(false)}
              className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Close Shutter
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? '☀ Light' : '☾ Dark'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProductList />
        </div>

        <div className="space-y-6 lg:col-span-5">
          <Cart />
          <BillSummary />
        </div>
      </main>
    </div>
  );
}

export default App;
