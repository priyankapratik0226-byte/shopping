import { createSlice } from '@reduxjs/toolkit';
import { PRODUCTS, type Product } from '../../data/products';

interface ProductsState {
  items: Product[];
}

const initialState: ProductsState = {
  items: PRODUCTS,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
});

export const selectProducts = (state: { products: ProductsState }) =>
  state.products.items;

export default productsSlice.reducer;
