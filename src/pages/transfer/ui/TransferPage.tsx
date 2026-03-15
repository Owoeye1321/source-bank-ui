import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppStore';
import { TransferForm, TransactionResult, clearLastTransaction } from '@/features/wallet';

export function TransferPage() {
  const dispatch = useAppDispatch();
  const { lastTransaction } = useAppSelector((s) => s.wallet);

  useEffect(() => {
    return () => {
      dispatch(clearLastTransaction());
    };
  }, [dispatch]);

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
        Transfer Funds
      </h1>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        The recipient must be a registered user on Source Bank.
      </p>
      <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
        {lastTransaction ? <TransactionResult /> : <TransferForm />}
      </div>
    </div>
  );
}
