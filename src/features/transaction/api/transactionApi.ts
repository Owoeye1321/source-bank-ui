import axiosInstance from '@/shared/api/axiosInstance';
import type { ApiResponse } from '@/shared/types/api';
import type { FetchTransactionsParams, TransactionsResponse } from '../model/types';

export const transactionApi = {
  getTransactions: (params?: FetchTransactionsParams) =>
    axiosInstance.get<ApiResponse<TransactionsResponse>>('/transactions', { params }),
};
