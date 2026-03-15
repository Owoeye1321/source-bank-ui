export interface Transaction {
  id: number;
  reference: string;
  transactionType: 'CREDIT' | 'DEBIT';
  amount: string;
  previousBalance: string;
  currentBalance: string;
  description: string;
  senderDebitTransRef: string | null;
  receiverCreditTransRef: string | null;
  userId: number;
  createdAt: string;
}

export interface TransactionsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface TransactionsState {
  transactions: Transaction[];
  meta: TransactionsMeta;
  filter: 'ALL' | 'CREDIT' | 'DEBIT';
  loading: boolean;
  error: string | null;
}

export interface FetchTransactionsParams {
  transactionType?: 'CREDIT' | 'DEBIT';
  page?: number;
  limit?: number;
}

export interface TransactionsResponse {
  transactions: Transaction[];
  meta: TransactionsMeta;
}
