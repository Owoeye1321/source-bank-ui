export interface WalletState {
  accountBalance: string;
  accountNumber: string;
  loading: boolean;
  error: string | null;
  lastTransaction: TransactionResultData | null;
}

export interface TransactionResultData {
  reference: string;
  amount: string;
  previousBalance: string;
  currentBalance: string;
  recipient?: {
    accountNumber: string;
    email: string;
  };
}

export interface WalletData {
  id: number;
  accountBalance: string;
  accountNumber: string;
}

export interface DepositRequest {
  amount: number;
}

export interface TransferRequest {
  recipientType: 'EMAIL' | 'ACCOUNT_NUMBER';
  recipientEmail?: string;
  recipientAccountNumber?: string;
  amount: number;
}
