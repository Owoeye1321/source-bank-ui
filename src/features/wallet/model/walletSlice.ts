import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { walletApi } from '../api/walletApi';
import type { WalletState, DepositRequest, TransferRequest } from './types';
import { AxiosError } from 'axios';
import type { ApiResponse } from '@/shared/types/api';

const initialState: WalletState = {
  accountBalance: '0.00',
  accountNumber: '',
  loading: false,
  error: null,
  lastTransaction: null,
};

export const fetchWallet = createAsyncThunk(
  'wallet/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const response = await walletApi.getWallet();
      return response.data.data!;
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      return rejectWithValue(error.response?.data?.message || 'Failed to load wallet');
    }
  },
);

export const depositFunds = createAsyncThunk(
  'wallet/deposit',
  async (data: DepositRequest, { rejectWithValue }) => {
    try {
      const response = await walletApi.deposit(data);
      return response.data.data!;
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      const message =
        error.response?.data?.errors?.[0] ||
        error.response?.data?.message ||
        'Deposit failed';
      return rejectWithValue(message);
    }
  },
);

export const transferFunds = createAsyncThunk(
  'wallet/transfer',
  async (data: TransferRequest, { rejectWithValue }) => {
    try {
      const response = await walletApi.transfer(data);
      return response.data.data!;
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      const message =
        error.response?.data?.errors?.[0] ||
        error.response?.data?.message ||
        'Transfer failed';
      return rejectWithValue(message);
    }
  },
);

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    clearLastTransaction(state) {
      state.lastTransaction = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWallet.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWallet.fulfilled, (state, action) => {
        state.loading = false;
        state.accountBalance = action.payload.accountBalance;
        state.accountNumber = action.payload.accountNumber;
      })
      .addCase(fetchWallet.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(depositFunds.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(depositFunds.fulfilled, (state, action) => {
        state.loading = false;
        state.accountBalance = action.payload.currentBalance;
        state.lastTransaction = action.payload;
      })
      .addCase(depositFunds.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(transferFunds.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(transferFunds.fulfilled, (state, action) => {
        state.loading = false;
        state.accountBalance = action.payload.currentBalance;
        state.lastTransaction = action.payload;
      })
      .addCase(transferFunds.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearLastTransaction } = walletSlice.actions;
export default walletSlice.reducer;
