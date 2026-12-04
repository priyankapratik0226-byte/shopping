import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { selectBillingSummary } from '../features/billing/billingSelectors';
import { clearCart, selectCartItems } from '../features/cart/cartSlice';
import { saveOrder } from '../firebase/config';
import { formatCurrency } from '../utils/offers';

interface CheckoutStatus {
  message: string;
  isError?: boolean;
}

export function BillSummary() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const { subtotal, offers, totalSavings, finalTotal } =
    useAppSelector(selectBillingSummary);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<CheckoutStatus | null>(null);

  const isEmpty = cartItems.length === 0;

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(null), 4000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const handleCheckout = async () => {
    if (isEmpty || isSubmitting) return;

    setIsSubmitting(true);
    setStatus(null);
    try {
      await saveOrder({
        subtotal,
        discount: totalSavings,
        total: finalTotal,
      });

      dispatch(clearCart());
      setStatus({
        message: `Order placed! Total paid ${formatCurrency(finalTotal)}.`,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to place order';
      setStatus({
        message: `Checkout failed: ${msg}`,
        isError: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <h2 className="border-b border-slate-200 pb-3 text-lg font-semibold text-slate-900 dark:border-slate-800 dark:text-slate-100">
        Bill Summary
      </h2>

      <div className="mt-4 space-y-3 text-sm">
        <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
          <span>Subtotal</span>
          <span className="font-medium tabular-nums">
            {formatCurrency(subtotal)}
          </span>
        </div>

        <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
          <p className="mb-2 text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Offers
          </p>
          {offers.length === 0 ? (
            <p className="text-xs text-slate-400 dark:text-slate-500">
              No offers applied yet
            </p>
          ) : (
            <ul className="space-y-1.5">
              {offers.map((offer) => (
                <li
                  key={offer.name}
                  className="flex items-center justify-between text-emerald-700 dark:text-emerald-400"
                >
                  <span>{offer.name}</span>
                  <span className="font-medium tabular-nums">
                    -{formatCurrency(offer.saving)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
          <span>Total</span>
          <span className="tabular-nums">{formatCurrency(finalTotal)}</span>
        </div>

        {totalSavings > 0 && (
          <p className="rounded-lg bg-emerald-50 px-3 py-2 text-center text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            You saved {formatCurrency(totalSavings)} on this order
          </p>
        )}
      </div>

      <button
        type="button"
        disabled={isEmpty || isSubmitting}
        onClick={handleCheckout}
        className="mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
      >
        {isSubmitting && (
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        )}
        {isSubmitting ? 'Placing Order...' : 'Checkout'}
      </button>

      {status && (
        <p
          role="status"
          className={`mt-3 rounded-lg px-3 py-2 text-center text-xs font-medium ${
            status.isError
              ? 'bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
              : 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
          }`}
        >
          {status.message}
        </p>
      )}
    </section>
  );
}
