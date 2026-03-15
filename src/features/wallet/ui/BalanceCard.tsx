import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppStore';
import { fetchWallet } from '../model/walletSlice';
import { formatCurrency } from '@/shared/lib/formatCurrency';

function BalanceSkeleton() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 p-6 text-white shadow-lg">
      <div className="mb-1 h-4 w-40 animate-pulse rounded bg-white/20" />
      <div className="mb-4 mt-3 h-3 w-24 animate-pulse rounded bg-white/20" />
      <div className="mb-4 h-10 w-52 animate-pulse rounded bg-white/20" />
      <div className="flex items-center gap-2">
        <div className="h-4 w-4 animate-pulse rounded bg-white/20" />
        <div className="h-4 w-32 animate-pulse rounded bg-white/20" />
      </div>
    </div>
  );
}

export function BalanceCard() {
  const dispatch = useAppDispatch();
  const { accountBalance, accountNumber, loading } = useAppSelector((s) => s.wallet);
  const user = useAppSelector((s) => s.auth.user);

  useEffect(() => {
    dispatch(fetchWallet());
  }, [dispatch]);

  if (loading && !accountNumber) {
    return <BalanceSkeleton />;
  }

  return (
    <div className="rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 p-6 text-white shadow-lg">
      <div className="mb-1 text-sm font-medium text-primary-100">
        Welcome back, {user?.email}
      </div>
      <div className="mb-4 text-sm text-primary-200">
        Total Balance
      </div>
      <div className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
        {formatCurrency(accountBalance)}
      </div>
      <div className="flex items-center gap-2 text-sm text-primary-200">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
        <span className="font-mono tracking-wider">{accountNumber || '----------'}</span>
      </div>
    </div>
  );
}
