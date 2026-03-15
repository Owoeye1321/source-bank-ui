import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '@/features/auth';
import { walletReducer } from '@/features/wallet';
import { transactionReducer } from '@/features/transaction';
import { themeReducer } from '@/features/theme';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    wallet: walletReducer,
    transactions: transactionReducer,
    theme: themeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
