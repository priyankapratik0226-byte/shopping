import { describe, expect, it } from 'vitest';
import cartReducer, {
  addItem,
  clearCart,
  decreaseQty,
  increaseQty,
  removeItem,
} from './cartSlice';

describe('cartSlice', () => {
  it('adds a new item and increments existing items', () => {
    let state = cartReducer({ items: [] }, addItem('1'));
    expect(state.items).toEqual([{ productId: '1', quantity: 1 }]);

    state = cartReducer(state, addItem('1'));
    expect(state.items).toEqual([{ productId: '1', quantity: 2 }]);
  });

  it('increases, decreases, and removes items cleanly', () => {
    let state = cartReducer(
      { items: [{ productId: '1', quantity: 1 }] },
      increaseQty('1'),
    );
    expect(state.items).toEqual([{ productId: '1', quantity: 2 }]);

    state = cartReducer(state, decreaseQty('1'));
    expect(state.items).toEqual([{ productId: '1', quantity: 1 }]);

    // Decreasing at quantity 1 removes the item
    state = cartReducer(state, decreaseQty('1'));
    expect(state.items).toEqual([]);
  });

  it('removes a specific item or clears the entire cart', () => {
    const initial = {
      items: [
        { productId: '1', quantity: 2 },
        { productId: '3', quantity: 4 },
      ],
    };

    const afterRemove = cartReducer(initial, removeItem('1'));
    expect(afterRemove.items).toEqual([{ productId: '3', quantity: 4 }]);

    const afterClear = cartReducer(initial, clearCart());
    expect(afterClear.items).toEqual([]);
  });
});
