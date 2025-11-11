import { configureStore } from '@reduxjs/toolkit';
import product from './product/slice';
import category from './category/slice';

export const store = configureStore({
  reducer: {
    product: product,
    category: category
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
