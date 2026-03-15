import axiosInstance from '@/shared/api/axiosInstance';
import type { ApiResponse } from '@/shared/types/api';
import type { WalletData, TransactionResultData, DepositRequest, TransferRequest } from '../model/types';

export const walletApi = {
  getWallet: () =>
    axiosInstance.get<ApiResponse<WalletData>>('/wallet'),

  deposit: (data: DepositRequest) =>
    axiosInstance.post<ApiResponse<TransactionResultData>>('/wallet/deposit', data),

  transfer: (data: TransferRequest) =>
    axiosInstance.post<ApiResponse<TransactionResultData>>('/wallet/transfer', data),
};
