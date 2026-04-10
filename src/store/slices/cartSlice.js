import { createSlice } from '@reduxjs/toolkit';

const save = (items) => localStorage.setItem('cartItems', JSON.stringify(items));

const initialState = {
  cartItems: localStorage.getItem('cartItems')
    ? JSON.parse(localStorage.getItem('cartItems'))
    : [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.cartItems.find(x => x.product === item.product);
      if (existing) {
        existing.quantity = item.quantity;
      } else {
        state.cartItems.push(item);
      }
      save(state.cartItems);
    },
    updateQuantity: (state, action) => {
      const { product, quantity } = action.payload;
      const item = state.cartItems.find(x => x.product === product);
      if (item) { item.quantity = quantity; }
      save(state.cartItems);
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(x => x.product !== action.payload);
      save(state.cartItems);
    },
    clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem('cartItems');
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
