import { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppStore';
import {
  TransactionFilters,
  TransactionList,
  Pagination,
  fetchTransactions,
  setFilter,
  setPage,
} from '@/features/transaction';

export function TransactionsPage() {
  const dispatch = useAppDispatch();
  const { transactions, meta, filter, loading } = useAppSelector((s) => s.transactions);

  const loadTransactions = useCallback(() => {
    dispatch(
      fetchTransactions({
        ...(filter !== 'ALL' && { transactionType: filter }),
        page: meta.page,
        limit: 20,
      }),
    );
  }, [dispatch, filter, meta.page]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const handleFilterChange = (newFilter: 'ALL' | 'CREDIT' | 'DEBIT') => {
    dispatch(setFilter(newFilter));
    dispatch(setPage(1));
  };

  const handlePageChange = (page: number) => {
    dispatch(setPage(page));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Transaction History
        </h1>
      </div>

      <TransactionFilters filter={filter} onFilterChange={handleFilterChange} />
      <TransactionList transactions={transactions} loading={loading} />
      <Pagination meta={meta} onPageChange={handlePageChange} />
    </div>
  );
}
