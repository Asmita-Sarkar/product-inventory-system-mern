import { createSlice } from '@reduxjs/toolkit';
import { fetchCategories } from './thunk';
import type { CategoryState } from '../product/types';

const initialState: CategoryState = {
  items: [],
  loading: false,
};

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {
  },
  extraReducers: builder => {
    builder
      // Fetch
      .addCase(fetchCategories.pending, state => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data.results;
      })
      .addCase(fetchCategories.rejected, state => {
        state.loading = false;
      })
  },
});

export default categorySlice.reducer;
