import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '../api/authApi';
import { storage } from '@/shared/lib/storage';
import type { AuthState, LoginRequest, RegisterRequest, User } from './types';
import { AxiosError } from 'axios';
import type { ApiResponse } from '@/shared/types/api';

const storedToken = storage.getToken();
const storedUser = storage.getUser<User>();

const initialState: AuthState = {
  user: storedUser,
  token: storedToken,
  isAuthenticated: !!storedToken && !!storedUser,
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk(
  'auth/login',
  async (data: LoginRequest, { rejectWithValue }) => {
    try {
      const response = await authApi.login(data);
      return response.data.data!;
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      const message =
        error.response?.data?.errors?.[0] ||
        error.response?.data?.message ||
        'Login failed';
      return rejectWithValue(message);
    }
  },
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (data: RegisterRequest, { rejectWithValue }) => {
    try {
      const response = await authApi.register(data);
      return response.data.data!;
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      const message =
        error.response?.data?.errors?.[0] ||
        error.response?.data?.message ||
        'Registration failed';
      return rejectWithValue(message);
    }
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      storage.clear();
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = {
          id: action.payload.id,
          email: action.payload.email,
          accountNumber: action.payload.accountNumber,
        };
        state.token = action.payload.token;
        state.isAuthenticated = true;
        storage.setToken(action.payload.token);
        storage.setUser(state.user);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = {
          id: action.payload.id,
          email: action.payload.email,
          accountNumber: action.payload.accountNumber,
        };
        state.token = action.payload.token;
        state.isAuthenticated = true;
        storage.setToken(action.payload.token);
        storage.setUser(state.user);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
