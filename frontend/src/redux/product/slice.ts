import { createSlice } from '@reduxjs/toolkit';
import { fetchProducts, createProduct, deleteProduct } from './thunk';
import type { ProductState } from './types';

const initialState: ProductState = {
  items: [],
  total: 0,
  page: 1,
  limit: 5,
  search: '',
  categories: [],
  loading: false,
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setFilterCategories: (state, action) => {
      state.categories = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      // Fetch
      .addCase(fetchProducts.pending, state => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data.results;
        state.total = action.payload.data.totalCount;
      })
      .addCase(fetchProducts.rejected, state => {
        state.loading = false;
      })

      // Add
      .addCase(createProduct.fulfilled, (state) => {
        state.loading = false;
      })

      // Delete
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter(p => p.id !== action.payload);
      });
  },
});

export const { setPage, setSearch, setFilterCategories } = productSlice.actions;
export default productSlice.reducer;
