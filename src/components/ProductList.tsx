import { useAppDispatch, useAppSelector } from '../app/hooks';
import type { Product } from '../data/products';
import { addItem, selectCartItems } from '../features/cart/cartSlice';
import { selectProducts } from '../features/products/productsSlice';
import { ProductCard } from './ProductCard';

const OFFER_HINTS: Record<string, string> = {
  apple: 'Buy 2, get 1 free',
  milk: '10% off on 3 or more',
};

export function ProductList() {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectProducts);
  const cartItems = useAppSelector(selectCartItems);

  const getQty = (productId: string) =>
    cartItems.find((item) => item.productId === productId)?.quantity ?? 0;

  const handleAdd = (product: Product) => {
    dispatch(addItem(product.id));
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Products
        </h2>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {products.length} items
        </span>
      </div>

      <div className="space-y-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            quantityInCart={getQty(product.id)}
            offerHint={OFFER_HINTS[product.name.toLowerCase()]}
            onAdd={handleAdd}
          />
        ))}
      </div>

      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-100/70 p-4 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-400">
        <p className="font-semibold text-slate-800 dark:text-slate-200">
          Active Store Offers
        </p>
        <ul className="mt-1.5 list-disc space-y-1 pl-4">
          <li>Buy 2 Apples, get 1 free (save ₹30 per 3)</li>
          <li>Buy 3+ Milk for 10% off Milk</li>
          <li>Spend over ₹500 for an extra ₹50 flat discount</li>
        </ul>
      </div>
    </section>
  );
}
