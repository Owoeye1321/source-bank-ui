import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { transactionApi } from '../api/transactionApi';
import type { TransactionsState, FetchTransactionsParams } from './types';
import { AxiosError } from 'axios';
import type { ApiResponse } from '@/shared/types/api';

const initialState: TransactionsState = {
  transactions: [],
  meta: { page: 1, limit: 20, total: 0, totalPages: 0 },
  filter: 'ALL',
  loading: false,
  error: null,
};

export const fetchTransactions = createAsyncThunk(
  'transactions/fetch',
  async (params: FetchTransactionsParams | undefined, { rejectWithValue }) => {
    try {
      const response = await transactionApi.getTransactions(params);
      return response.data.data!;
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      return rejectWithValue(error.response?.data?.message || 'Failed to load transactions');
    }
  },
);

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<'ALL' | 'CREDIT' | 'DEBIT'>) {
      state.filter = action.payload;
    },
    setPage(state, action: PayloadAction<number>) {
      state.meta.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.transactions = action.payload.transactions;
        state.meta = action.payload.meta;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setFilter, setPage } = transactionSlice.actions;
export default transactionSlice.reducer;
