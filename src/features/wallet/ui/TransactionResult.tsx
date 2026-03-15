import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppStore';
import { clearLastTransaction } from '../model/walletSlice';
import { formatCurrency } from '@/shared/lib/formatCurrency';
import { Button } from '@/shared/ui/Button';
import { useNavigate } from 'react-router-dom';

export function TransactionResult() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { lastTransaction } = useAppSelector((s) => s.wallet);

  if (!lastTransaction) return null;

  return (
    <div className="space-y-4">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
        <svg className="h-8 w-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h3 className="text-center text-lg font-semibold text-gray-900 dark:text-white">
        Transaction Successful!
      </h3>

      <div className="space-y-3 rounded-xl bg-gray-50 p-4 dark:bg-gray-700/50">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500 dark:text-gray-400">Amount</span>
          <span className="font-semibold text-gray-900 dark:text-white">
            {formatCurrency(lastTransaction.amount)}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500 dark:text-gray-400">Previous Balance</span>
          <span className="text-gray-700 dark:text-gray-300">
            {formatCurrency(lastTransaction.previousBalance)}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500 dark:text-gray-400">New Balance</span>
          <span className="font-semibold text-gray-900 dark:text-white">
            {formatCurrency(lastTransaction.currentBalance)}
          </span>
        </div>
        {lastTransaction.recipient && (
          <div className="border-t border-gray-200 pt-3 dark:border-gray-600">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Recipient</span>
              <span className="text-gray-700 dark:text-gray-300">
                {lastTransaction.recipient.email}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Account</span>
              <span className="font-mono text-gray-700 dark:text-gray-300">
                {lastTransaction.recipient.accountNumber}
              </span>
            </div>
          </div>
        )}
        <div className="border-t border-gray-200 pt-3 dark:border-gray-600">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">Reference</span>
            <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
              {lastTransaction.reference.slice(0, 8)}...
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          variant="secondary"
          fullWidth
          onClick={() => dispatch(clearLastTransaction())}
        >
          Make Another
        </Button>
        <Button fullWidth onClick={() => { dispatch(clearLastTransaction()); navigate('/dashboard'); }}>
          Dashboard
        </Button>
      </div>
    </div>
  );
}
