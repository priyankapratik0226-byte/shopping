import type { Product } from '../data/products';
import { formatCurrency } from '../utils/offers';

interface ProductCardProps {
  product: Product;
  quantityInCart: number;
  offerHint?: string;
  onAdd: (product: Product) => void;
}

export function ProductCard({
  product,
  quantityInCart,
  offerHint,
  onAdd,
}: ProductCardProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {product.name}
          </h3>
          {quantityInCart > 0 && (
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              {quantityInCart} in cart
            </span>
          )}
        </div>
        <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-300">
          {formatCurrency(product.price)}
        </p>
        {offerHint && (
          <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-400">
            {offerHint}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onAdd(product)}
        aria-label={`Add ${product.name} to cart`}
        className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-slate-800 active:scale-[0.98] dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
      >
        + Add
      </button>
    </div>
  );
}
