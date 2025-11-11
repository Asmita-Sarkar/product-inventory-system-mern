import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api/product';

export const fetchProducts = createAsyncThunk(
  'product/fetch',
  async (params: { page: number; limit: number; search: string; categories: number[] }, {}) => {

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
