import type { Product } from '../data/products';

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface AppliedOffer {
  name: string;
  saving: number;
}

export interface BillingResult {
  subtotal: number;
  offers: AppliedOffer[];
  totalSavings: number;
  finalTotal: number;
}

const round = (n: number) => Math.round(n * 100) / 100;

export function calculateOffers(
  cart: CartItem[],
  products: Product[],
): BillingResult {
  const byId = new Map(products.map((p) => [p.id, p]));
  let subtotal = 0;
  let appleQty = 0;
  let applePrice = 0;
  let milkQty = 0;
  let milkPrice = 0;

  for (const item of cart) {
    if (item.quantity <= 0) continue;
    const product = byId.get(item.productId);
    if (!product) continue;

    subtotal += product.price * item.quantity;

    const name = product.name.toLowerCase();
    if (name === 'apple') {
      appleQty += item.quantity;
      applePrice = product.price;
    } else if (name === 'milk') {
      milkQty += item.quantity;
      milkPrice = product.price;
    }
  }

  subtotal = round(subtotal);
  const offers: AppliedOffer[] = [];

  const freeApples = Math.floor(appleQty / 3);
  if (freeApples > 0) {
    offers.push({
      name: 'Buy 2 Get 1 Apple',
      saving: round(freeApples * applePrice),
    });
  }

  if (milkQty >= 3) {
    offers.push({
      name: 'Milk Discount',
      saving: round(milkQty * milkPrice * 0.1),
    });
  }

  if (subtotal > 500) {
    offers.push({
      name: 'Cart Over ₹500',
      saving: 50,
    });
  }

  const rawSavings = offers.reduce((sum, offer) => sum + offer.saving, 0);
  const totalSavings = round(Math.min(subtotal, rawSavings));
  const finalTotal = round(Math.max(0, subtotal - totalSavings));

  return {
    subtotal,
    offers,
    totalSavings,
    finalTotal,
  };
}

export function formatCurrency(amount: number): string {
  const formatted = Number.isInteger(amount)
    ? String(amount)
    : amount.toFixed(2).replace(/\.00$/, '');
  return `₹${formatted}`;
}
