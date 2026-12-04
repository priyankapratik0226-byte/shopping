import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../features/cart/cartSlice';
import productsReducer from '../features/products/productsSlice';
import { saveCartItems } from '../utils/storage';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
});

let previousCart = store.getState().cart.items;
store.subscribe(() => {
  const currentCart = store.getState().cart.items;
  if (currentCart !== previousCart) {
    previousCart = currentCart;
    saveCartItems(currentCart);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
