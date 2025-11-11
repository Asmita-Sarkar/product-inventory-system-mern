import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import type { RootState } from '../store';

const API_URL = 'http://localhost:3000/api/product';

export const fetchProducts = createAsyncThunk(
  'product/fetch',
  async (_, { getState }) => {
    const state = getState() as RootState;
    const { page, limit, search, categories } = state.product;
    
    const params: any = { page, limit, search };
    if (categories.length) params.categories = categories.join(',');

    const res = await axios.get(`${API_URL}/list`, { params });
    return res.data;
  }
);

export const createProduct = createAsyncThunk(
  'product/createProduct',
  async (data: { name: string; description?: string; quantity: number; categories: number[] }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/create`, data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || 'Something went wrong');
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'product/delete',
  async (id: number) => {
    await axios.delete(`${API_URL}/delete/${id}`);
    return id;
  }
);
