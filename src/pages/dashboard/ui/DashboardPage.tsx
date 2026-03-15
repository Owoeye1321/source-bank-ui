import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppStore';
import { BalanceCard, QuickActions } from '@/features/wallet';
import { TransactionList, fetchTransactions } from '@/features/transaction';

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const { transactions, loading } = useAppSelector((s) => s.transactions);

  useEffect(() => {
    dispatch(fetchTransactions({ limit: 5 }));
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <BalanceCard />
      <QuickActions />

      <div>
        <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
          Recent Transactions
        </h2>
        <TransactionList transactions={transactions} loading={loading} />
      </div>
    </div>
  );
}
