import { createSelector } from '@reduxjs/toolkit';
import { calculateOffers } from '../../utils/offers';
import { selectCartItems } from '../cart/cartSlice';
import { selectProducts } from '../products/productsSlice';

export const selectBillingSummary = createSelector(
  [selectCartItems, selectProducts],
  (cart, products) => calculateOffers(cart, products),
);
