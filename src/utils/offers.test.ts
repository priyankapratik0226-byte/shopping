import { describe, expect, it } from 'vitest';
import { PRODUCTS } from '../data/products';
import { calculateOffers, formatCurrency } from './offers';

describe('calculateOffers', () => {
  it('returns zero totals for an empty cart', () => {
    expect(calculateOffers([], PRODUCTS)).toEqual({
      subtotal: 0,
      offers: [],
      totalSavings: 0,
      finalTotal: 0,
    });
  });

  it('applies Buy 2 Get 1 Apple for every 3 apples', () => {
    expect(calculateOffers([{ productId: '1', quantity: 2 }], PRODUCTS)).toEqual({
      subtotal: 60,
      offers: [],
      totalSavings: 0,
      finalTotal: 60,
    });

    expect(calculateOffers([{ productId: '1', quantity: 3 }], PRODUCTS)).toEqual({
      subtotal: 90,
      offers: [{ name: 'Buy 2 Get 1 Apple', saving: 30 }],
      totalSavings: 30,
      finalTotal: 60,
    });

    expect(calculateOffers([{ productId: '1', quantity: 6 }], PRODUCTS)).toEqual({
      subtotal: 180,
      offers: [{ name: 'Buy 2 Get 1 Apple', saving: 60 }],
      totalSavings: 60,
      finalTotal: 120,
    });
  });

  it('applies 10% Milk Discount when milk quantity is 3 or more', () => {
    expect(calculateOffers([{ productId: '3', quantity: 2 }], PRODUCTS)).toEqual({
      subtotal: 120,
      offers: [],
      totalSavings: 0,
      finalTotal: 120,
    });

    expect(calculateOffers([{ productId: '3', quantity: 3 }], PRODUCTS)).toEqual({
      subtotal: 180,
      offers: [{ name: 'Milk Discount', saving: 18 }],
      totalSavings: 18,
      finalTotal: 162,
    });
  });

  it('matches Apple x3 and Milk x4 billing example', () => {
    const result = calculateOffers(
      [
        { productId: '1', quantity: 3 },
        { productId: '3', quantity: 4 },
      ],
      PRODUCTS,
    );

    expect(result).toEqual({
      subtotal: 330,
      offers: [
        { name: 'Buy 2 Get 1 Apple', saving: 30 },
        { name: 'Milk Discount', saving: 24 },
      ],
      totalSavings: 54,
      finalTotal: 276,
    });
  });

  it('applies flat ₹50 discount only when subtotal is over ₹500', () => {
    // 50 Bananas = ₹500 exact -> no cart threshold discount
    expect(
      calculateOffers([{ productId: '2', quantity: 50 }], PRODUCTS),
    ).toEqual({
      subtotal: 500,
      offers: [],
      totalSavings: 0,
      finalTotal: 500,
    });

    // 51 Bananas = ₹510 -> ₹50 off
    expect(
      calculateOffers([{ productId: '2', quantity: 51 }], PRODUCTS),
    ).toEqual({
      subtotal: 510,
      offers: [{ name: 'Cart Over ₹500', saving: 50 }],
      totalSavings: 50,
      finalTotal: 460,
    });
  });

  it('combines item offers and cart threshold offer when subtotal exceeds ₹500', () => {
    const result = calculateOffers(
      [
        { productId: '1', quantity: 3 }, // ₹90 (-₹30)
        { productId: '3', quantity: 8 }, // ₹480 (-₹48)
      ],
      PRODUCTS,
    );

    expect(result).toEqual({
      subtotal: 570,
      offers: [
        { name: 'Buy 2 Get 1 Apple', saving: 30 },
        { name: 'Milk Discount', saving: 48 },
        { name: 'Cart Over ₹500', saving: 50 },
      ],
      totalSavings: 128,
      finalTotal: 442,
    });
  });

  it('ignores unknown products and non-positive quantities', () => {
    const result = calculateOffers(
      [
        { productId: 'unknown', quantity: 2 },
        { productId: '2', quantity: 0 },
        { productId: '2', quantity: 3 },
      ],
      PRODUCTS,
    );

    expect(result).toEqual({
      subtotal: 30,
      offers: [],
      totalSavings: 0,
      finalTotal: 30,
    });
  });
});

describe('formatCurrency', () => {
  it('formats whole and decimal rupee amounts cleanly', () => {
    expect(formatCurrency(330)).toBe('₹330');
    expect(formatCurrency(18.5)).toBe('₹18.50');
  });
});
