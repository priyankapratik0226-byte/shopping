import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  clearCart,
  decreaseQty,
  increaseQty,
  removeItem,
  selectCartItems,
} from '../features/cart/cartSlice';
import { selectProducts } from '../features/products/productsSlice';
import { formatCurrency } from '../utils/offers';

export function Cart() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const products = useAppSelector(selectProducts);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Cart
        </h2>
        {cartItems.length > 0 && (
          <button
            type="button"
            onClick={() => dispatch(clearCart())}
            className="cursor-pointer text-xs font-medium text-rose-600 transition hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300"
          >
            Clear cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
          Your cart is empty. Add items from the store to see offers.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {cartItems.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            if (!product) return null;

            const lineTotal = product.price * item.quantity;

            return (
              <li
                key={item.productId}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    {product.name}{' '}
                    <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                      × {item.quantity}
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {formatCurrency(product.price)} each ·{' '}
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {formatCurrency(lineTotal)}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => dispatch(decreaseQty(item.productId))}
                    aria-label={`Decrease ${product.name} quantity`}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-slate-200 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    -
                  </button>
                  <span className="w-6 text-center text-sm font-semibold tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => dispatch(increaseQty(item.productId))}
                    aria-label={`Increase ${product.name} quantity`}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-slate-200 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch(removeItem(item.productId))}
                    aria-label={`Remove ${product.name} from cart`}
                    className="ml-1 inline-flex h-8 cursor-pointer items-center justify-center rounded-md px-2 text-xs font-medium text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
                  >
                    Remove
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
