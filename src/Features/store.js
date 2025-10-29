import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../Features/productsSlice.js';
import cartReducer from '../Features/cartSlice.js';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
});
