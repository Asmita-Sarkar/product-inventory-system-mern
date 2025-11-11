export interface Category {
  id?: number;
  name: string;
}

export interface Product {
  id?: number;
  name: string;
  description: string;
  quantity: number;
  categories: Category[];
  createdAt?: string;
}

export interface ProductState {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  search: string;
  categories: number[];
  loading: boolean;
}

export interface CategoryState {
  items: Category[];
  loading: boolean;
}